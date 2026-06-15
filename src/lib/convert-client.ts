/**
 * Client-side conversion engine. Everything runs on the user's device:
 * browser-native decoding where possible, lazy-loaded libheif WASM for
 * HEIC/HEIF, canvas encoding for JPG/PNG/WebP, and hand-rolled encoders for
 * BMP and ICO. No file ever leaves the browser.
 */

export interface TargetSpec {
  id: string;
  ext: string;
  mime: string;
}

export const TARGETS: Record<string, TargetSpec> = {
  jpg: { id: 'jpg', ext: 'jpg', mime: 'image/jpeg' },
  jpeg: { id: 'jpeg', ext: 'jpeg', mime: 'image/jpeg' },
  png: { id: 'png', ext: 'png', mime: 'image/png' },
  webp: { id: 'webp', ext: 'webp', mime: 'image/webp' },
  bmp: { id: 'bmp', ext: 'bmp', mime: 'image/bmp' },
  ico: { id: 'ico', ext: 'ico', mime: 'image/x-icon' },
};

const HEIC_RE = /\.(heic|heif)$/i;
const SVG_RE = /\.svg$/i;

export function isHeicFile(file: File): boolean {
  return HEIC_RE.test(file.name) || /heic|heif/.test(file.type);
}

/** Decode any supported input into an ImageBitmap. */
export async function decodeFile(file: File): Promise<ImageBitmap> {
  if (isHeicFile(file)) {
    // libheif WASM is ~1 MB; load it only when a HEIC file actually shows up.
    const { heicTo } = await import('heic-to');
    const png = await heicTo({ blob: file, type: 'image/png', quality: 1 });
    return createImageBitmap(png);
  }
  if (SVG_RE.test(file.name) || file.type === 'image/svg+xml') {
    return decodeSvg(file);
  }
  try {
    return await createImageBitmap(file);
  } catch {
    // Some formats (older Safari + ICO, etc.) decode via <img> but not
    // createImageBitmap directly.
    const img = await loadImg(URL.createObjectURL(file));
    return createImageBitmap(img);
  }
}

async function decodeSvg(file: File): Promise<ImageBitmap> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    // SVGs without explicit dimensions rasterize tiny; render at a generous
    // size so logos come out crisp.
    let w = img.naturalWidth;
    let h = img.naturalHeight;
    if (!w || !h) {
      w = 1024;
      h = 1024;
    } else if (Math.max(w, h) < 1024) {
      const s = 1024 / Math.max(w, h);
      w = Math.round(w * s);
      h = Math.round(h * s);
    }
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d')!.drawImage(img, 0, 0, w, h);
    return createImageBitmap(canvas);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImg(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode this image.'));
    img.src = url;
  });
}

/** Encode a decoded bitmap to the target format. quality is 0-1 (jpg/webp). */
export async function encodeBitmap(
  bitmap: ImageBitmap,
  targetId: string,
  quality: number,
): Promise<Blob> {
  const target = TARGETS[targetId];
  if (!target) throw new Error(`Unknown target format: ${targetId}`);

  if (target.id === 'ico') return encodeIco(bitmap);

  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d')!;
  if (target.mime === 'image/jpeg' || target.id === 'bmp') {
    // No alpha channel in JPG/BMP: composite transparency onto white.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(bitmap, 0, 0);

  if (target.id === 'bmp') return encodeBmp(ctx.getImageData(0, 0, canvas.width, canvas.height));

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, target.mime, quality),
  );
  if (!blob || (target.mime !== 'image/png' && blob.type !== target.mime)) {
    throw new Error(`Your browser cannot encode ${target.ext.toUpperCase()}.`);
  }
  return blob;
}

/** Uncompressed 24-bit bottom-up Windows bitmap. */
function encodeBmp(image: ImageData): Blob {
  const { width, height, data } = image;
  const rowSize = Math.ceil((width * 3) / 4) * 4;
  const pixelBytes = rowSize * height;
  const fileSize = 54 + pixelBytes;
  const buf = new ArrayBuffer(fileSize);
  const v = new DataView(buf);
  // BITMAPFILEHEADER
  v.setUint8(0, 0x42); // B
  v.setUint8(1, 0x4d); // M
  v.setUint32(2, fileSize, true);
  v.setUint32(10, 54, true); // pixel data offset
  // BITMAPINFOHEADER
  v.setUint32(14, 40, true);
  v.setInt32(18, width, true);
  v.setInt32(22, height, true); // positive = bottom-up
  v.setUint16(26, 1, true); // planes
  v.setUint16(28, 24, true); // bpp
  v.setUint32(34, pixelBytes, true);
  v.setInt32(38, 2835, true); // 72 DPI
  v.setInt32(42, 2835, true);
  const out = new Uint8Array(buf);
  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 4;
    let dst = 54 + y * rowSize;
    for (let x = 0; x < width; x++) {
      const s = srcRow + x * 4;
      out[dst++] = data[s + 2]; // B
      out[dst++] = data[s + 1]; // G
      out[dst++] = data[s]; // R
    }
  }
  return new Blob([buf], { type: 'image/bmp' });
}

/** ICO container with a single PNG-compressed entry (max 256x256). */
async function encodeIco(bitmap: ImageBitmap): Promise<Blob> {
  const max = 256;
  let w = bitmap.width;
  let h = bitmap.height;
  if (Math.max(w, h) > max) {
    const s = max / Math.max(w, h);
    w = Math.max(1, Math.round(w * s));
    h = Math.max(1, Math.round(h * s));
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, w, h);
  const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!png) throw new Error('Your browser cannot encode PNG.');
  const pngBytes = new Uint8Array(await png.arrayBuffer());

  const buf = new ArrayBuffer(22 + pngBytes.length);
  const v = new DataView(buf);
  // ICONDIR
  v.setUint16(0, 0, true); // reserved
  v.setUint16(2, 1, true); // type: icon
  v.setUint16(4, 1, true); // count
  // ICONDIRENTRY
  v.setUint8(6, w === 256 ? 0 : w);
  v.setUint8(7, h === 256 ? 0 : h);
  v.setUint8(8, 0); // palette
  v.setUint8(9, 0); // reserved
  v.setUint16(10, 1, true); // planes
  v.setUint16(12, 32, true); // bpp
  v.setUint32(14, pngBytes.length, true);
  v.setUint32(18, 22, true); // data offset
  new Uint8Array(buf).set(pngBytes, 22);
  return new Blob([buf], { type: 'image/x-icon' });
}

export function outputName(inputName: string, ext: string): string {
  const base = inputName.replace(/\.[^.]+$/, '');
  return `${base || inputName}.${ext}`;
}
