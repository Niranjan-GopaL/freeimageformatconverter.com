import { pick } from '../seed';

export interface FaqT {
  q: string;
  a: string;
}

export interface PairFlags {
  lossyTo: boolean;
  heicFrom: boolean;
  gifFrom: boolean;
  icoTo: boolean;
}

/** The full string surface for one locale. Every other locale implements this. */
export interface Messages {
  htmlLang: string;
  /** Join word for "A to B" (en: to, es: a, fr: en, de: in, pt: para). */
  toWord: string;

  chrome: {
    skip: string;
    allConverters: string;
    universalConverter: string;
    toggleTheme: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    footerWhyHeading: string;
    footerWhy: string[];
    footerPopularHeading: string;
    footerSiteHeading: string;
    about: string;
    privacy: string;
    contact: string;
    legal: string;
    shortcutsBtn: string;
  };

  shortcuts: {
    title: string;
    intro: string;
    close: string;
    rows: { keys: string; label: string }[];
  };

  converter: {
    dropTitle: (label: string) => string;
    dropSub: string;
    imagesLabel: string;
    formatFilesLabel: (name: string) => string;
    lockBadge: string;
    convertTo: string;
    quality: string;
    clear: string;
    convertAll: string;
    reconvert: string;
    downloadZip: string;
    zipping: string;
    download: string;
    removeFile: string;
    queued: string;
    converting: string;
    statusConverting: (name: string) => string;
    allFinished: string;
    errorDecode: string;
    errorEncode: (ext: string) => string;
    proof: string;
    offlineConfirm: string;
    techNote: string;
  };

  home: {
    metaTitle: string;
    metaDescription: string;
    heroH1: string;
    heroSub: string;
    trustHeading: string;
    trust: { h: string; p: string }[];
    popularHeading: string;
    allN: (n: number) => string;
    howHeading: string;
    how: { h: string; p: string }[];
    formatsHeading: string;
    faqHeading: string;
    faqs: FaqT[];
  };

  hub: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: (n: number) => string;
    universalLinkText: string;
    groupHeading: (name: string, longName: string) => string;
  };

  pair: {
    title: (from: string, to: string) => string;
    description: (from: string, to: string, slug: string) => string;
    heroH1: (from: string, to: string) => string;
    heroSub: (from: string) => string;
    introLead: (from: string, to: string, slug: string) => string;
    stepsHeading: (from: string, to: string) => string;
    steps: (from: string, to: string, lossyTo: boolean) => string[];
    faqsHeading: (from: string, to: string) => string;
    faqs: (from: string, to: string, slug: string, flags: PairFlags) => FaqT[];
    relatedHeading: string;
    relatedFrom: (from: string) => string;
    relatedTo: (to: string) => string;
    crumbHome: string;
    crumbConverters: string;
  };
}

const en: Messages = {
  htmlLang: 'en',
  toWord: 'to',

  chrome: {
    skip: 'Skip to content',
    allConverters: 'All converters',
    universalConverter: 'Universal converter',
    toggleTheme: 'Toggle dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    footerWhyHeading: 'Why this converter',
    footerWhy: [
      'Files never leave your device',
      'No sign-up, no file limits, no watermarks',
      'Batch convert and download as ZIP',
      'Works offline once the page is loaded',
    ],
    footerPopularHeading: 'Popular conversions',
    footerSiteHeading: 'Site',
    about: 'About',
    privacy: 'Privacy policy',
    contact: 'Contact',
    legal:
      'All conversions run locally in your browser; we never receive, store, or see your files.',
    shortcutsBtn: 'Keyboard shortcuts',
  },

  shortcuts: {
    title: 'Keyboard shortcuts',
    intro: 'Drive the whole converter from the keyboard. Shortcuts ignore typing in text fields.',
    close: 'Close',
    rows: [
      { keys: 'D', label: 'Toggle dark / light mode' },
      { keys: 'U', label: 'Add files (open the file browser)' },
      { keys: '1 – 6', label: 'Pick the output format (JPG, PNG, WebP, JPEG, BMP, ICO)' },
      { keys: '+ / −', label: 'Raise or lower quality by 5%' },
      { keys: 'C', label: 'Convert all queued files' },
      { keys: 'Z', label: 'Download all as a ZIP' },
      { keys: 'X', label: 'Clear the list' },
      { keys: '?', label: 'Show or hide this help' },
    ],
  },

  converter: {
    dropTitle: (label) => `Drag & drop ${label} here`,
    dropSub: 'or click to browse. Pasting works too. No file limits.',
    imagesLabel: 'images',
    formatFilesLabel: (name) => `${name} files`,
    lockBadge: 'Files never leave your device',
    convertTo: 'Convert to',
    quality: 'Quality',
    clear: 'Clear',
    convertAll: 'Convert all',
    reconvert: 'Re-convert all',
    downloadZip: 'Download all (.zip)',
    zipping: 'Zipping…',
    download: 'Download',
    removeFile: 'Remove file',
    queued: 'queued',
    converting: 'Converting…',
    statusConverting: (name) => `Converting ${name}`,
    allFinished: 'All conversions finished.',
    errorDecode: 'Could not decode this image.',
    errorEncode: (ext) => `Your browser cannot encode ${ext}.`,
    proof:
      'Not just a promise: switch off your internet and convert anyway. It works because there is no server to send anything to.',
    offlineConfirm:
      'You are offline and it still works. That is the proof: these files never touched the internet.',
    techNote: 'Conversions run on your own device with WebAssembly. Don’t thank us, thank your browser.',
  },

  home: {
    metaTitle: 'Free Image Converter: Private, No Upload (HEIC, WebP, PNG, JPG)',
    metaDescription:
      'Convert HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG and ICO free, entirely in your browser. Files never leave your device. Batch convert, no limits, no sign-up.',
    heroH1: 'Convert any image format. Privately.',
    heroSub:
      'HEIC, WebP, AVIF, PNG, JPG and more, converted right in your browser. Your files are never uploaded anywhere.',
    trustHeading: 'Why people use this converter',
    trust: [
      {
        h: 'No upload. Ever.',
        p: 'Other converters send your photos to their servers and promise to delete them later. Here the conversion runs in your browser, so there is nothing to delete: your files never leave your device.',
      },
      {
        h: 'No limits, no sign-up',
        p: 'Convert one file or two hundred. There is no 3-file cap, no premium tier, no watermark, and no account. Everything on this site is free.',
      },
      {
        h: 'Batch + ZIP download',
        p: 'Drop a whole folder of images, convert them all at once, and download every result in a single ZIP. No clicking through files one by one.',
      },
      {
        h: 'Proof, not promises',
        p: 'Every other site says “your files never leave your device.” Test ours: turn off your Wi-Fi and convert anyway. It still works, because there is no server in the loop.',
      },
    ],
    popularHeading: 'Popular conversions',
    allN: (n) => `All ${n} converters`,
    howHeading: 'How it works',
    how: [
      { h: 'Add images', p: 'Drag and drop, paste, or browse. Add as many files as you like, in any mix of formats.' },
      { h: 'Pick a format', p: 'Choose JPG, PNG, WebP, BMP or ICO, and set the quality for lossy formats.' },
      { h: 'Download', p: 'Each file converts on your device in moments. Save them one by one or as a single ZIP.' },
    ],
    formatsHeading: 'Image formats, explained',
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        q: 'How is this different from other image converters?',
        a: 'Almost every converter uploads your files to a server, converts them there, and lets you download the result. This one does the conversion inside your browser using your own device, so your images are never transmitted, stored, or seen by anyone. That is also why there are no file-size queues or daily limits.',
      },
      {
        q: 'Which formats can I convert?',
        a: 'Inputs: HEIC, HEIF, WebP, AVIF, PNG, JPG/JPEG, GIF, BMP, SVG, and ICO. Outputs: JPG, PNG, WebP, BMP, and ICO. That covers the conversions people actually need, including iPhone HEIC photos and modern WebP/AVIF web images.',
      },
      {
        q: 'Is there a file size or file count limit?',
        a: 'No fixed limits. Because conversion happens on your device, the only practical bound is your device’s memory. Hundreds of normal photos in one batch is no problem.',
      },
      {
        q: 'How can I be sure my images are private?',
        a: 'Load the page, then disconnect from the internet and convert a file. It still works, which proves nothing is being uploaded. The site is static, with no server-side processing and no storage.',
      },
      {
        q: 'Does it work on my phone?',
        a: 'Yes. It runs in any modern browser on iPhone, Android, tablets, and desktops. HEIC photos straight from an iPhone convert without any app to install.',
      },
      {
        q: 'Is it really free?',
        a: 'Yes. No premium tier, no trial, no watermarks. The site is supported by a small amount of advertising, which never has access to your files.',
      },
    ],
  },

  hub: {
    metaTitle: 'All Image Converters: Every Format Pair, Free and Private',
    metaDescription:
      'Every image conversion on this site in one place: HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG and ICO. All free, all running privately in your browser with no upload.',
    h1: 'All image converters',
    intro: (n) =>
      `${n} format conversions, all free and all running entirely in your browser: no upload, no sign-up, no limits. Pick a conversion below, or use the`,
    universalLinkText: 'universal converter',
    groupHeading: (name, longName) => `Convert ${name} (${longName})`,
  },

  pair: {
    title: (from, to) => `${from} to ${to} Converter (Free, Private, No Upload)`,
    description: (from, to, slug) =>
      pick(
        [
          `Convert ${from} to ${to} free, right in your browser. Files never leave your device: no upload, no sign-up, no file limits. Batch convert and download as ZIP.`,
          `Free ${from} to ${to} converter that runs 100% on your device. No uploads, no servers, no limits. Convert multiple files at once and grab them all as a ZIP.`,
          `Turn ${from} images into ${to} instantly and privately. Everything happens in your browser, so your photos are never uploaded anywhere. Free, unlimited, batch-friendly.`,
        ],
        slug,
      ),
    heroH1: (from, to) => `Convert ${from} to ${to}`,
    heroSub: (from) =>
      `Free, private, and unlimited. Your ${from} files are converted in your browser and never uploaded.`,
    introLead: (from, to, slug) =>
      pick(
        [
          `Drop your ${from} files below and get ${to} files back in seconds. Unlike almost every other converter, this one runs entirely in your browser: your images are never uploaded to a server, which makes it private by design and fast even for large batches.`,
          `This free tool converts ${from} images to ${to} directly on your device. There is no upload step at all; the conversion happens in your browser, so it works offline once the page is loaded and your files stay yours.`,
          `Convert any number of ${from} files to ${to} without uploading a single byte. The conversion engine runs locally in your browser, so it is private, has no file-size queue, and never asks you to sign up.`,
        ],
        slug,
      ),
    stepsHeading: (from, to) => `How to convert ${from} to ${to}`,
    steps: (from, to, lossyTo) => [
      `Add your ${from} files: drag and drop them, paste them, or click the box to browse. You can add as many as you like.`,
      `Check the output settings. ${to} is preselected${lossyTo ? ', and you can adjust the quality slider if you want smaller files' : ''}.`,
      `Press Convert. Each file is converted on your device in moments.`,
      `Download files individually, or use "Download all" to get everything in one ZIP.`,
    ],
    faqsHeading: (from, to) => `${from} to ${to} FAQs`,
    faqs: (from, to, slug, flags) => {
      const faqs: FaqT[] = [
        {
          q: `Is it safe to convert ${from} to ${to} here?`,
          a: `Yes, in the strictest sense: your files are never uploaded. The conversion runs entirely in your browser using your own device's processor, so nothing is sent to a server, stored, or seen by anyone. You can disconnect from the internet after the page loads and it will still work.`,
        },
        {
          q: `Can I convert multiple ${from} files at once?`,
          a: `Yes. Add as many files as you like in one go; there is no 3-file cap or premium tier. Each file converts on your device, and the "Download all" button packages every converted ${to} into a single ZIP.`,
        },
        {
          q: `Is this ${from} to ${to} converter really free?`,
          a: pick(
            [
              'Completely. There is no premium tier, no file-size gate, no watermark, and no account. The site is supported by a small amount of advertising.',
              'Yes: no sign-up, no watermarks, no per-file fees, and no "first 3 files free" tricks. Advertising keeps the site running.',
            ],
            slug + 'free',
          ),
        },
        {
          q: `Will I lose quality converting ${from} to ${to}?`,
          a: flags.lossyTo
            ? `${to} uses lossy compression, so there is a quality setting (default 90%) that balances fidelity against file size. At 90% or above, the difference is invisible for photos in normal use.`
            : `${to} is lossless, so no quality is lost in the encoding step itself. The result is a faithful pixel-for-pixel copy of the decoded ${from}.`,
        },
      ];
      if (flags.heicFrom) {
        faqs.push({
          q: `Why won't my ${from} photos open on Windows or Android?`,
          a: `${from} is Apple's default photo format, and support outside Apple devices is inconsistent. Converting to ${to} gives you a file that opens everywhere. On iPhone you can also change the camera setting to "Most Compatible" to shoot JPG directly.`,
        });
      }
      if (flags.gifFrom) {
        faqs.push({
          q: 'What happens to the animation?',
          a: `Converting a GIF produces a still ${to} of the first frame. ${to} does not support animation, so the motion cannot be carried over.`,
        });
      }
      if (flags.icoTo) {
        faqs.push({
          q: 'What size will my ICO icon be?',
          a: 'The image is fitted into a 256×256 pixel icon, the largest size the ICO format supports and the size modern browsers prefer for favicons. Smaller sources are kept at their native size.',
        });
      }
      return faqs;
    },
    relatedHeading: 'Related converters',
    relatedFrom: (from) => `Convert ${from} to something else`,
    relatedTo: (to) => `Other ways to get ${to}`,
    crumbHome: 'Home',
    crumbConverters: 'Converters',
  },
};

export default en;
