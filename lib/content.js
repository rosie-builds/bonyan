import ar from './ar.js';
import en from './en.js';

export const C = { ar, en };
export const LANGS = ['ar', 'en'];
export const DEFAULT_LANG = 'ar';

export function t(lang) {
  return C[lang] || C[DEFAULT_LANG];
}

export function otherLang(lang) {
  return lang === 'ar' ? 'en' : 'ar';
}

export function serviceBySlug(lang, slug) {
  return t(lang).services.find((s) => s.slug === slug);
}

export function workBySlug(lang, slug) {
  return t(lang).work.find((w) => w.slug === slug);
}

export function articleBySlug(lang, slug) {
  return t(lang).insights.find((a) => a.slug === slug);
}
