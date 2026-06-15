import type { Pair } from './formats';

export interface Faq {
  q: string;
  a: string;
}

/* Seeded copy variation so 60 pages don't repeat one sentence verbatim. */
function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
  return h;
}
function pick<T>(options: T[], seed: string): T {
  return options[hash(seed) % options.length];
}

export function titleFor(p: Pair): string {
  return `${p.from.name} to ${p.to.name} Converter (Free, Private, No Upload)`;
}

export function descriptionFor(p: Pair): string {
  const variants = [
    `Convert ${p.from.name} to ${p.to.name} free, right in your browser. Files never leave your device: no upload, no sign-up, no file limits. Batch convert and download as ZIP.`,
    `Free ${p.from.name} to ${p.to.name} converter that runs 100% on your device. No uploads, no servers, no limits. Convert multiple files at once and grab them all as a ZIP.`,
    `Turn ${p.from.name} images into ${p.to.name} instantly and privately. Everything happens in your browser, so your photos are never uploaded anywhere. Free, unlimited, batch-friendly.`,
  ];
  return pick(variants, p.slug);
}

export function introFor(p: Pair): string[] {
  const f = p.from;
  const t = p.to;
  const seed = p.slug;
  const first = pick(
    [
      `Drop your ${f.name} files below and get ${t.name} files back in seconds. Unlike almost every other converter, this one runs entirely in your browser: your images are never uploaded to a server, which makes it private by design and fast even for large batches.`,
      `This free tool converts ${f.name} images to ${t.name} directly on your device. There is no upload step at all; the conversion happens in your browser, so it works offline once the page is loaded and your files stay yours.`,
      `Convert any number of ${f.name} files to ${t.name} without uploading a single byte. The conversion engine runs locally in your browser, so it is private, has no file-size queue, and never asks you to sign up.`,
    ],
    seed,
  );
  return [first, `${f.blurb}`, `${t.why}`];
}

export function stepsFor(p: Pair): string[] {
  return [
    `Add your ${p.from.name} files: drag and drop them, paste them, or click the box to browse. You can add as many as you like.`,
    `Check the output settings. ${p.to.name} is preselected${p.to.id === 'jpg' || p.to.id === 'jpeg' || p.to.id === 'webp' ? ', and you can adjust the quality slider if you want smaller files' : ''}.`,
    `Press Convert. Each file is converted on your device in moments.`,
    `Download files individually, or use "Download all" to get everything in one ZIP.`,
  ];
}

export function faqsFor(p: Pair): Faq[] {
  const f = p.from;
  const t = p.to;
  const seed = p.slug;
  const faqs: Faq[] = [
    {
      q: `Is it safe to convert ${f.name} to ${t.name} here?`,
      a: `Yes, in the strictest sense: your files are never uploaded. The conversion runs entirely in your browser using your own device's processor, so nothing is sent to a server, stored, or seen by anyone. You can disconnect from the internet after the page loads and it will still work.`,
    },
    {
      q: `Can I convert multiple ${f.name} files at once?`,
      a: `Yes. Add as many files as you like in one go; there is no 3-file cap or premium tier. Each file converts on your device, and the "Download all" button packages every converted ${t.name} into a single ZIP.`,
    },
    {
      q: `Is this ${f.name} to ${t.name} converter really free?`,
      a: pick(
        [
          'Completely. There is no premium tier, no file-size gate, no watermark, and no account. The site is supported by a small amount of advertising.',
          'Yes: no sign-up, no watermarks, no per-file fees, and no "first 3 files free" tricks. Advertising keeps the site running.',
        ],
        seed + 'free',
      ),
    },
    {
      q: `Will I lose quality converting ${f.name} to ${t.name}?`,
      a:
        t.id === 'png' || t.id === 'bmp'
          ? `${t.name} is lossless, so no quality is lost in the encoding step itself. The result is a faithful pixel-for-pixel copy of the decoded ${f.name}.`
          : `${t.name} uses lossy compression, so there is a quality setting (default 90%) that balances fidelity against file size. At 90% or above, the difference is invisible for photos in normal use.`,
    },
  ];
  if (f.id === 'heic' || f.id === 'heif') {
    faqs.push({
      q: `Why won't my ${f.name} photos open on Windows or Android?`,
      a: `${f.name} is Apple's default photo format, and support outside Apple devices is inconsistent. Converting to ${t.name} gives you a file that opens everywhere. On iPhone you can also change the camera setting to "Most Compatible" to shoot JPG directly.`,
    });
  }
  if (f.id === 'gif') {
    faqs.push({
      q: 'What happens to the animation?',
      a: `Converting a GIF produces a still ${t.name} of the first frame. ${t.name} does not support animation, so the motion cannot be carried over.`,
    });
  }
  if (t.id === 'ico') {
    faqs.push({
      q: 'What size will my ICO icon be?',
      a: 'The image is fitted into a 256×256 pixel icon, the largest size the ICO format supports and the size modern browsers prefer for favicons. Smaller sources are kept at their native size.',
    });
  }
  return faqs;
}
