# freeimageformatconverter.com

A free, **100% client-side** image converter. Every conversion runs in the
visitor's browser with WebAssembly and the Canvas API; no file is ever uploaded.
Built with Astro 6 + Tailwind 4, deploys as a static site.

- **Inputs:** HEIC, HEIF, WebP, AVIF, PNG, JPG/JPEG, GIF, BMP, SVG, ICO
- **Outputs:** JPG, PNG, WebP, BMP, ICO
- **Features:** multi-file batch + ZIP download, drag/drop/paste, quality
  control, dark/light theme, full keyboard control, and an offline "proof"
  (turn off Wi-Fi and it still works).
- **SEO:** 60 conversion pages per locale with BreadcrumbList / HowTo / FAQPage
  JSON-LD, a converters hub, sitemap, and a home page.

## Internationalisation

Five locales, each on its own URL path, cross-linked with `hreflang`:

| Locale | Path | | Locale | Path |
| --- | --- | --- | --- | --- |
| English (default) | `/heic-to-jpg/` | | German | `/de/heic-to-jpg/` |
| Spanish | `/es/heic-to-jpg/` | | Portuguese | `/pt/heic-to-jpg/` |
| French | `/fr/heic-to-jpg/` | | | |

**Add a language** in four steps (see `src/lib/i18n.ts`):
1. append the code to `LOCALES`,
2. create `src/lib/messages/<code>.ts` (copy `en.ts` and translate),
3. add a `<code>` block to `FORMAT_I18N` in `src/lib/formats.ts`,
4. import it in `messages` in `i18n.ts`.

Routing, the language switcher, `hreflang`, canonical URLs and the sitemap all
pick it up automatically. About / Privacy / Contact stay English-only by design.

## Architecture

```
src/
  lib/
    path.ts          base-path aware url() + production origin (GitHub Pages)
    i18n.ts          locales, localizedUrl(), canonical/hreflang helpers
    messages/*.ts    one full string dictionary per locale
    formats.ts       format model + decode/encode flags + FORMAT_I18N copy
    copy.ts          locale-aware page-copy orchestrator
    convert-client.ts in-browser decoders/encoders (lazy HEIC WASM, BMP, ICO)
    seed.ts          deterministic copy variation
  components/
    Converter.astro  the converter island (multi-file, ZIP, keyboard events)
    pages/{Home,Hub,Pair}.astro  shared page bodies (rendered per locale)
  layouts/BaseLayout.astro   chrome, hreflang, theme, keyboard shortcuts
  pages/
    index.astro, [pair].astro, image-converters/  (English, root)
    [lang]/...                                     (es, fr, de, pt)
```

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build to `./dist/` (real domain) |
| `GITHUB_PAGES=true npm run build` | Preview build under `/freeimageformatconverter.com/`, noindexed |
| `npm run preview` | Serve the last build locally |

## Deploying

### Now: GitHub Pages preview (temporary)

Push to `main`; `.github/workflows/deploy.yml` builds with `GITHUB_PAGES=true`
and publishes to:

```
https://niranjan-gopal.github.io/freeimageformatconverter.com/
```

This preview **cannot be indexed**, three ways over:
- every page emits `<meta name="robots" content="noindex, nofollow">`,
- the workflow overwrites `robots.txt` with `Disallow: /`,
- canonical + `hreflang` on every page point at the real domain, so any signal
  consolidates there.

### Later: the real domain

Nothing in the code changes. Build without `GITHUB_PAGES` (the default), add
`public/CNAME` containing `freeimageformatconverter.com`, and point DNS at the
host. `url()` becomes a no-op and canonical already targets the real domain.

### Taking the preview down after testing

Not automated (deleting Pages + making the repo private needs an admin token,
which is more setup than it's worth — and the noindex above makes forgetting
harmless). When ready, run:

```sh
gh api -X DELETE repos/niranjan-gopal/freeimageformatconverter.com/pages
gh repo edit niranjan-gopal/freeimageformatconverter.com \
  --visibility private --accept-visibility-change-consequences
```
