/**
 * Internationalisation core. The default locale (en) lives at the site root;
 * every other locale lives under /{locale}/ for separate, hreflang-linked URLs.
 *
 * Add a language by: (1) appending its code to LOCALES, (2) creating
 * src/lib/messages/<code>.ts, (3) adding its import to `messages` below, and
 * (4) adding a per-format entry in src/lib/formats.ts FORMAT_I18N. Nothing else
 * needs to change: routing, hreflang, sitemap and the switcher pick it up.
 */
import { url, PROD_ORIGIN } from './path';
import en from './messages/en';
import es from './messages/es';
import fr from './messages/fr';
import de from './messages/de';
import pt from './messages/pt';
import type { Messages } from './messages/en';

export type { Messages };

export const LOCALES = ['en', 'es', 'fr', 'de', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const NON_DEFAULT_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

/** Native-name labels for the language switcher. */
export const LOCALE_LABEL: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
};

export const messages: Record<Locale, Messages> = { en, es, fr, de, pt };

export function t(locale: Locale): Messages {
  return messages[locale] ?? en;
}

/** Locale URL prefix, no base: '' for en, '/es' for es, etc. */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`;
}

/**
 * A localised internal href, base-path aware. `path` is the logical path with
 * a leading slash ('/', '/heic-to-jpg/', ...). Use this for every link.
 */
export function localizedUrl(locale: Locale, path: string): string {
  return url(localePrefix(locale) + path);
}

/** The canonical (production) absolute URL for a logical path in a locale. */
export function canonicalFor(locale: Locale, path: string): string {
  return PROD_ORIGIN + localePrefix(locale) + path;
}

export interface Alternate {
  hreflang: string;
  href: string;
}

/** hreflang alternates (every locale + x-default) for a logical path. */
export function alternatesFor(path: string): Alternate[] {
  const alts: Alternate[] = LOCALES.map((l) => ({
    hreflang: l,
    href: canonicalFor(l, path),
  }));
  alts.push({ hreflang: 'x-default', href: canonicalFor(DEFAULT_LOCALE, path) });
  return alts;
}

/** Localise the "A to B" join word per language: HEIC to JPG / HEIC a JPG ... */
export function pairLabel(locale: Locale, from: string, to: string): string {
  return `${from} ${t(locale).toWord} ${to}`;
}
