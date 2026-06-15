// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
//
// Deployed on GitHub *project* pages while testing:
//   https://niranjan-gopal.github.io/freeimageformatconverter.com/
// `base` puts the whole site under that subpath. Internal links go through
// src/lib/path.ts (`url()` / the i18n `localizedUrl()`) so they include the
// base, and canonical/hreflang URLs always point at the real domain.
//
// 👉 When you buy the domain, nothing here needs editing: just build without
//    GITHUB_PAGES set (the default) and add public/CNAME. `url()` becomes a
//    no-op and canonical already targets freeimageformatconverter.com.
const ghPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: ghPages ? 'https://niranjan-gopal.github.io' : 'https://freeimageformatconverter.com',
  base: ghPages ? '/freeimageformatconverter.com' : '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
