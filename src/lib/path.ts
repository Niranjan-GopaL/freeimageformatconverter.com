/**
 * Base-path aware link helper.
 *
 * On the production domain the site lives at the root, so BASE is ''.
 * While previewing on GitHub *project* pages the whole site is served under a
 * subpath (e.g. /freeimageformatconverter.com/), set via astro.config's `base`.
 * Every internal link must go through `url()` so it keeps working under that
 * subpath. When the real domain is live, BASE becomes '' and `url()` is a no-op.
 */

// import.meta.env.BASE_URL is '/' on prod, '/freeimageformatconverter.com/' on GH Pages.
const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE = RAW_BASE.replace(/\/$/, ''); // '' or '/freeimageformatconverter.com'

/** The canonical production origin. Canonical + hreflang URLs always use this. */
export const PROD_ORIGIN = 'https://freeimageformatconverter.com';

/** True on a GitHub Pages preview build (base path present). */
export const IS_PREVIEW = BASE !== '';

/** Prefix a root-relative path with the deploy base. `path` must start with '/'. */
export function url(path: string): string {
  return BASE + path;
}
