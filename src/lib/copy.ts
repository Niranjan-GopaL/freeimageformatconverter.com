/**
 * Locale-aware page copy. All strings live in src/lib/messages/<locale>.ts;
 * these helpers just stitch a Pair's format names and per-format copy into the
 * right template for the requested locale.
 */
import type { Pair } from './formats';
import { formatCopy } from './formats';
import { t, type Locale } from './i18n';
import type { FaqT } from './messages/en';

export type { FaqT as Faq };

const LOSSY = new Set(['jpg', 'jpeg', 'webp']);

export function titleFor(p: Pair, locale: Locale): string {
  return t(locale).pair.title(p.from.name, p.to.name);
}

export function descriptionFor(p: Pair, locale: Locale): string {
  return t(locale).pair.description(p.from.name, p.to.name, p.slug);
}

export function introFor(p: Pair, locale: Locale): string[] {
  const lead = t(locale).pair.introLead(p.from.name, p.to.name, p.slug);
  const from = formatCopy(locale, p.from.id);
  const to = formatCopy(locale, p.to.id);
  return [lead, from.blurb, to.why];
}

export function stepsFor(p: Pair, locale: Locale): string[] {
  return t(locale).pair.steps(p.from.name, p.to.name, LOSSY.has(p.to.id));
}

export function faqsFor(p: Pair, locale: Locale): FaqT[] {
  return t(locale).pair.faqs(p.from.name, p.to.name, p.slug, {
    lossyTo: LOSSY.has(p.to.id),
    heicFrom: p.from.id === 'heic' || p.from.id === 'heif',
    gifFrom: p.from.id === 'gif',
    icoTo: p.to.id === 'ico',
  });
}
