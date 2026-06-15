/**
 * Image format model. Everything the converter and the pSEO pages know about
 * each format lives here: how to decode it (browser-native vs WASM), whether
 * we can encode it, and the editorial copy used on format pages.
 */

export type Decode = 'native' | 'heic' | 'svg';
export type Encode = 'canvas' | 'bmp' | 'ico';

export interface Format {
  id: string;
  /** Output file extension. */
  ext: string;
  name: string;
  longName: string;
  mime: string;
  decode?: Decode;
  encode?: Encode;
  /** ~60-100 word "what is this format" blurb for SEO pages. */
  blurb: string;
  /** When you'd convert AWAY from / TO this format. */
  why: string;
}

export const FORMATS: Record<string, Format> = {
  jpg: {
    id: 'jpg',
    ext: 'jpg',
    name: 'JPG',
    longName: 'JPEG image',
    mime: 'image/jpeg',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'JPG (or JPEG, for Joint Photographic Experts Group) is the most widely supported image format in the world. It uses lossy compression tuned for photographs, which keeps file sizes small at the cost of some fine detail. Every browser, app, website, and government upload form on the planet accepts it.',
    why: 'Convert to JPG when you need a file that works absolutely everywhere: email attachments, web uploads, office documents, and forms that reject anything else.',
  },
  jpeg: {
    id: 'jpeg',
    ext: 'jpeg',
    name: 'JPEG',
    longName: 'JPEG image',
    mime: 'image/jpeg',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'JPEG and JPG are the exact same format; the three-letter "JPG" spelling survives from old Windows systems that only allowed three-character file extensions. Some upload forms are strict about which spelling of the extension they accept, which is why people still convert between the two.',
    why: 'Convert to a .jpeg extension when a picky upload form demands it. The image data does not need to change, only the encoding container and the file name.',
  },
  png: {
    id: 'png',
    ext: 'png',
    name: 'PNG',
    longName: 'PNG image',
    mime: 'image/png',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'PNG (Portable Network Graphics) is a lossless format with full transparency support. Screenshots, logos, charts, and any image with sharp edges or text stay pixel-perfect in PNG, and the alpha channel makes it the standard for graphics layered over other content.',
    why: 'Convert to PNG when you need transparency, when the image contains text or sharp lines, or when you cannot afford any compression artifacts at all.',
  },
  webp: {
    id: 'webp',
    ext: 'webp',
    name: 'WebP',
    longName: 'WebP image',
    mime: 'image/webp',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'WebP is a modern format developed by Google that compresses 25-35% smaller than JPG at the same visual quality and also supports transparency and animation. The web loves it; older software often does not, which is why "webp to jpg" and "webp to png" are some of the most searched conversions on the internet.',
    why: 'Convert to WebP to make website images dramatically smaller. Convert away from WebP when an app, marketplace, or older program refuses to open it.',
  },
  heic: {
    id: 'heic',
    ext: 'heic',
    name: 'HEIC',
    longName: 'HEIC photo (iPhone)',
    mime: 'image/heic',
    decode: 'heic',
    blurb:
      'HEIC (High Efficiency Image Container) is the format iPhones and iPads have used by default since iOS 11. It stores photos at roughly half the size of an equivalent JPG, but support outside the Apple ecosystem is patchy: many Windows apps, websites, and upload forms simply cannot open it.',
    why: 'Convert HEIC photos whenever you need to share them outside Apple devices: Windows PCs, Android phones, web forms, printing services, and most office software all prefer JPG or PNG.',
  },
  heif: {
    id: 'heif',
    ext: 'heif',
    name: 'HEIF',
    longName: 'HEIF image',
    mime: 'image/heif',
    decode: 'heic',
    blurb:
      'HEIF (High Efficiency Image File Format) is the standard behind Apple’s HEIC files; the two extensions are used almost interchangeably. It packs excellent quality into very small files using HEVC compression, but like HEIC it is poorly supported outside recent Apple and Android devices.',
    why: 'Convert HEIF files to JPG or PNG before uploading them anywhere, sending them to Windows users, or opening them in software released before 2018.',
  },
  avif: {
    id: 'avif',
    ext: 'avif',
    name: 'AVIF',
    longName: 'AVIF image',
    mime: 'image/avif',
    decode: 'native',
    blurb:
      'AVIF is the newest mainstream image format, built on the AV1 video codec. It beats even WebP on compression and supports HDR, wide color, and transparency. Browsers added support between 2020 and 2023, but desktop software and upload forms still routinely reject it.',
    why: 'Convert AVIF to JPG or PNG when a program or website cannot open it; AVIF is excellent for serving images, less so for exchanging them.',
  },
  gif: {
    id: 'gif',
    ext: 'gif',
    name: 'GIF',
    longName: 'GIF image',
    mime: 'image/gif',
    decode: 'native',
    blurb:
      'GIF is a 1987-vintage format limited to 256 colors per frame, kept alive entirely by animation. For still images it is obsolete: PNG is sharper and smaller, and JPG handles photos far better. Converting a GIF extracts its first frame as a still image.',
    why: 'Convert a GIF to PNG or JPG when you want a still frame, a smaller file, or full color depth. (Animation is not preserved; you get the first frame.)',
  },
  bmp: {
    id: 'bmp',
    ext: 'bmp',
    name: 'BMP',
    longName: 'Bitmap image',
    mime: 'image/bmp',
    decode: 'native',
    encode: 'bmp',
    blurb:
      'BMP (Windows Bitmap) stores images with no compression at all, which makes files enormous: a 12-megapixel photo is ~36 MB as BMP versus ~3 MB as JPG. A few legacy Windows programs, embedded systems, and printing workflows still demand it.',
    why: 'Convert to BMP only when a legacy program insists on it. Convert away from BMP to shrink huge files into something practical to store and share.',
  },
  svg: {
    id: 'svg',
    ext: 'svg',
    name: 'SVG',
    longName: 'SVG vector image',
    mime: 'image/svg+xml',
    decode: 'svg',
    blurb:
      'SVG (Scalable Vector Graphics) describes images as shapes and curves instead of pixels, so logos and icons stay perfectly crisp at any size. Many apps and upload forms only accept raster formats, which is when an SVG needs to be rendered out to PNG or JPG at a fixed resolution.',
    why: 'Convert SVG to PNG when you need transparency preserved at a fixed size, or to JPG for photographic contexts. We render at high resolution so the result stays sharp.',
  },
  ico: {
    id: 'ico',
    ext: 'ico',
    name: 'ICO',
    longName: 'ICO icon',
    mime: 'image/x-icon',
    decode: 'native',
    encode: 'ico',
    blurb:
      'ICO is the Windows icon format, best known today as the container for website favicons. An ICO file holds an image at up to 256×256 pixels. Browsers can display ICO files, but almost nothing else edits them, so converting in and out of ICO is a common chore for developers and designers.',
    why: 'Convert to ICO to make a favicon or a Windows app icon from a PNG or JPG. We fit the image into a 256×256 icon automatically.',
  },
};

/** Formats the converter accepts as input. */
export const INPUT_IDS = ['heic', 'heif', 'webp', 'avif', 'png', 'jpg', 'jpeg', 'gif', 'bmp', 'svg', 'ico'];

/** Formats the converter can encode to, in menu order. */
export const TARGET_IDS = ['jpg', 'png', 'webp', 'jpeg', 'bmp', 'ico'];

export interface Pair {
  from: Format;
  to: Format;
  slug: string;
}

/**
 * Every from->to conversion page. Same-format pairs are excluded except
 * jpg<->jpeg, which people genuinely search for (extension renames).
 */
export function allPairs(): Pair[] {
  const pairs: Pair[] = [];
  for (const f of INPUT_IDS) {
    for (const t of TARGET_IDS) {
      if (f === t) continue;
      const from = FORMATS[f];
      const to = FORMATS[t];
      pairs.push({ from, to, slug: `${f}-to-${t}` });
    }
  }
  return pairs;
}

export function pairFor(slug: string): Pair | undefined {
  return allPairs().find((p) => p.slug === slug);
}

/** File-picker accept attribute for a given input format (or all inputs). */
export function acceptFor(from?: Format): string {
  if (!from) {
    return INPUT_IDS.map((id) => `.${id}`).join(',') + ',image/*';
  }
  // HEIC/HEIF browsers often report no mime; extension matching is reliable.
  const twins: Record<string, string[]> = {
    heic: ['.heic', '.heif'],
    heif: ['.heif', '.heic'],
    jpg: ['.jpg', '.jpeg'],
    jpeg: ['.jpeg', '.jpg'],
  };
  return (twins[from.id] ?? [`.${from.ext}`]).join(',');
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
