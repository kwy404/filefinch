// Strings of the website in four languages, one JSON file per language in
// i18n/. English is the reference: every other file must have the same keys,
// the same array lengths and no empty strings. checkStrings() returns the
// problems; the build and `npm run check:i18n` fail on any of them.
import { readFileSync } from 'node:fs';

export const LANGS = ['en', 'pt', 'es', 'ja'];

/** Where each language lives on the site. */
export const BASE = { en: '', pt: 'pt/', es: 'es/', ja: 'ja/' };
export const GUIDE_BASE = { en: 'guides/', pt: 'pt/guias/', es: 'es/guias/', ja: 'ja/guides/' };

const load = (l) => JSON.parse(readFileSync(new URL(`./i18n/${l}.json`, import.meta.url), 'utf8'));
export const STR = Object.fromEntries(LANGS.map((l) => [l, load(l)]));

/** hreflang value of a language. */
export const hreflang = (l) => STR[l].meta.htmlLang;

function walk(ref, other, path, out) {
  if (Array.isArray(ref)) {
    if (!Array.isArray(other)) return out.push(`${path}: should be a list`);
    if (other.length !== ref.length) out.push(`${path}: has ${other.length} items, English has ${ref.length}`);
    ref.forEach((r, i) => walk(r, other[i], `${path}[${i}]`, out));
    return;
  }
  if (ref && typeof ref === 'object') {
    if (!other || typeof other !== 'object') return out.push(`${path}: missing`);
    for (const k of Object.keys(ref)) {
      if (!(k in other)) out.push(`${path}.${k}: missing`);
      else walk(ref[k], other[k], `${path}.${k}`, out);
    }
    for (const k of Object.keys(other)) if (!(k in ref)) out.push(`${path}.${k}: not in English`);
    return;
  }
  if (typeof other !== 'string' || !other.trim()) out.push(`${path}: empty or missing`);
  else if (/[{}]/.test(other)) out.push(`${path}: braces would be read by Voodoo`);
  else if (/[\u2013\u2014]/.test(other)) out.push(`${path}: en or em dash`);
}

/** Problems in the translations, as readable lines. */
export function checkStrings() {
  const out = [];
  for (const l of LANGS.slice(1)) walk(STR.en, STR[l], l, out);
  for (const l of LANGS) {
    const m = STR[l].meta;
    if (m.title.length > 60) out.push(`${l}.meta.title: ${m.title.length} characters, keep it under 60`);
    if (m.description.length > 155) out.push(`${l}.meta.description: ${m.description.length} characters, keep it under 155`);
    if ((STR[l].season.mode.match(/%s/g) || []).length !== 1) out.push(`${l}.season.mode: needs one %s`);
  }
  return out;
}
