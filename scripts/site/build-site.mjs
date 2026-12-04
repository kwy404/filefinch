// Builds the filefinch site in docs/ (the app in docs/app/ is built by
// scripts/build-app.mjs):
//   docs/index.html, docs/pt/, docs/es/, docs/ja/   landing page per language
//   docs/guides/, pt/guias/, es/guias/, ja/guides/  guides from scripts/site/guides/
//   docs/404.html, sitemap.xml, robots.txt, .nojekyll
//   docs/assets/art/, docs/assets/icons/            README and app art (build-art.mjs)
//   docs/assets/og/*.png                            Open Graph images (with --png)
// Strings live in scripts/site/i18n/<lang>.json; the build stops when a
// translation misses a key.
// Usage: node scripts/site/build-site.mjs [--png] [--draft]
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseImages, buildArt, renderPng } from './build-art.mjs';
import { availableShots, homeBody, homeJsonLd } from './home.mjs';
import { guideBody, guideJsonLd, guidePath, indexBody, indexJsonLd } from './guides.mjs';
import { BASE, GUIDE_BASE, LANGS, STR, checkStrings, hreflang } from './i18n.mjs';
import { SITE, UPDATED, esc, page, rel } from './layout.mjs';
import { frontMatter, render } from './md.mjs';
import { assetVersion } from '../asset-version.mjs';
import { lostSVG, ogSVG } from './art/tube.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const docs = join(root, 'docs');
const png = process.argv.includes('--png');
const draft = process.argv.includes('--draft');
const problems = checkStrings();

const frame = () => {
  throw new Error('code samples are not used in the guides');
};

// ---------- Art ----------

buildArt();

// ---------- Guides ----------

const guides = [];
for (const lang of LANGS) {
  const dir = join(root, 'scripts', 'site', 'guides', lang);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const { meta, body } = frontMatter(readFileSync(join(dir, f), 'utf8'));
    if (`${meta.slug}.md` !== f) throw new Error(`${lang}/${f}: slug ${meta.slug} does not match`);
    if (meta.lang !== lang) throw new Error(`${lang}/${f}: lang is ${meta.lang}`);
    guides.push({ meta, body });
  }
}
const ORDER = ['transfer-files-from-phone-to-pc-without-cable', 'send-a-whole-folder', 'sync-folders-between-computers-without-cloud', 'is-webrtc-file-sharing-safe', 'transferir-arquivos-do-celular-para-o-pc-sem-cabo', 'enviar-arquivos-grandes-sem-limite'];
const rank = (x) => (ORDER.includes(x.meta.slug) ? ORDER.indexOf(x.meta.slug) : ORDER.length);
guides.sort((a, b) => rank(a) - rank(b));

/** Translations of a guide, by language (itself included). */
const family = (x) => (x.meta.group ? guides.filter((y) => y.meta.group === x.meta.group) : [x]);
const altFor = (x) => {
  const a = {};
  for (const y of family(x)) a[hreflang(y.meta.lang)] = SITE + guidePath(y.meta.lang, y.meta.slug);
  a['x-default'] = a.en || Object.values(a)[0];
  return a;
};
/** Where the language menu goes from a guide: its translation, or that language's guide index. */
const langLinksFor = (x) => Object.fromEntries(LANGS.map((l) => {
  const t = family(x).find((y) => y.meta.lang === l);
  return [l, t ? guidePath(l, t.meta.slug) : GUIDE_BASE[l]];
}));
const footGuides = (lang) => {
  const mine = guides.filter((x) => x.meta.lang === lang);
  return (mine.length ? mine : guides.filter((x) => x.meta.lang === 'en')).map((x) => [x.meta.topic, guidePath(x.meta.lang, x.meta.slug)]);
};

// ---------- Pages ----------

const out = {};
const shots = availableShots(docs);
const homeAlts = { ...Object.fromEntries(LANGS.map((l) => [hreflang(l), SITE + BASE[l]])), 'x-default': SITE };
const indexAlts = { ...Object.fromEntries(LANGS.map((l) => [hreflang(l), SITE + GUIDE_BASE[l]])), 'x-default': `${SITE}guides/` };

for (const g of guides) {
  const lang = g.meta.lang;
  const R = rel(guidePath(lang, g.meta.slug));
  const link = (h) => {
    if (h.startsWith('guide:')) {
      const slug = h.slice(6);
      if (!guides.find((x) => x.meta.slug === slug && x.meta.lang === lang)) problems.push(`${lang}/${g.meta.slug}: broken guide link ${slug}`);
      return { href: R + guidePath(lang, slug) };
    }
    if (h === 'app:') return { href: `${R}app/` };
    if (h.startsWith('home:')) return { href: `${R}${BASE[lang]}${h.slice(5)}` };
    return { href: h, external: /^https?:/.test(h) };
  };
  Object.assign(g, render(g.body, { link, frame }));
  g.link = link;
}

for (const lang of LANGS) {
  const s = STR[lang];
  out[`${BASE[lang]}index.html`] = page(
    {
      lang, path: BASE[lang], home: true, title: s.meta.title, description: s.meta.description, jsonld: homeJsonLd(lang), bodyClass: 'tb-home',
      alternates: homeAlts, guidesPath: GUIDE_BASE[lang], footGuides: footGuides(lang),
      head: `<script type="module" src="${rel(BASE[lang])}assets/site/home.js?v=${assetVersion()}"></script>\n`,
    },
    homeBody(lang, { guides, shots }),
  );
  out[`${GUIDE_BASE[lang]}index.html`] = page(
    {
      lang, path: GUIDE_BASE[lang], nav: 'guides', title: s.guide.indexTag, description: s.guide.indexDesc, jsonld: indexJsonLd(lang, guides),
      alternates: indexAlts, langLinks: GUIDE_BASE, guidesPath: GUIDE_BASE[lang], footGuides: footGuides(lang),
      ogImage: `${SITE}assets/og/guides-${lang}.png`, bodyClass: 'tb-guides',
    },
    indexBody(lang, guides, rel(GUIDE_BASE[lang])),
  );
}

for (const g of guides) {
  const lang = g.meta.lang;
  const path = guidePath(lang, g.meta.slug);
  out[`${path}index.html`] = page(
    {
      lang, path, nav: 'guides', ogType: 'article', title: g.meta.title, description: g.meta.description, jsonld: guideJsonLd(g),
      alternates: altFor(g), langLinks: langLinksFor(g), guidesPath: GUIDE_BASE[lang], footGuides: footGuides(lang),
      ogImage: `${SITE}assets/og/${g.meta.slug}.png`, ogAlt: g.meta.alt, bodyClass: 'tb-guide-page',
    },
    guideBody(g, guides, rel(path), { link: g.link }),
  );
}

// The 404 page is served for any missing path, so its links are absolute.
const rootLinks = (html) => html.replace(/\b(href|src)="(?![a-z]+:|#|\/)([^"]*)"/g, (_, a, v) => `${a}="/filefinch/${v.replace(/^(\.\.?\/)+/, '')}"`);
const nf = STR.en.notfound;
out['404.html'] = rootLinks(page(
  { lang: 'en', path: '', title: nf.title, description: nf.description, noindex: true, footGuides: footGuides('en'), bodyClass: 'tb-404' },
  `<section class="tb-wrap tb-notfound"><figure class="tb-art">${lostSVG(esc(nf.alt))}</figure><div><p class="tb-plate"><span>${nf.kicker}</span></p><h1>${nf.h1}</h1><p class="tb-lede">${nf.lede}</p><p class="tb-cta-row"><a class="tb-btn tb-btn-coral" href="./">${nf.home}</a><a class="tb-btn tb-btn-line" href="guides/">${nf.guides}</a><a class="tb-btn tb-btn-line" href="app/">${nf.app}</a></p><ul class="tb-nf-langs">${LANGS.slice(1).map((l) => `<li><a href="${BASE[l]}" hreflang="${hreflang(l)}" lang="${hreflang(l)}">${STR[l].notfound.home}</a></li>`).join('')}</ul></div></section>`,
));

// ---------- Sitemap and robots ----------

const urls = [
  ...LANGS.map((l) => ({ loc: BASE[l], alt: homeAlts })),
  { loc: 'app/' },
  ...LANGS.map((l) => ({ loc: GUIDE_BASE[l], alt: indexAlts })),
  ...guides.map((g) => ({ loc: guidePath(g.meta.lang, g.meta.slug), alt: family(g).length > 1 ? altFor(g) : null })),
];
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${UPDATED}</lastmod>${u.alt ? Object.entries(u.alt).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('') : ''}</url>`).join('\n')}
</urlset>
`;
out['robots.txt'] = `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE}sitemap.xml\n`;
out['.nojekyll'] = '';

// ---------- Checks ----------

const dash = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
const titles = new Set();
const descs = new Set();
for (const [name, content] of Object.entries(out)) {
  if (dash.test(content)) problems.push(`${name}: contains an en or em dash`);
  if (/\p{Extended_Pictographic}/u.test(content.replace(/[©®™]/g, ''))) problems.push(`${name}: contains an emoji`);
  if (!name.endsWith('.html')) continue;
  const text = content.replace(/<(script|style|pre|code|svg|template)\b[\s\S]*?<\/\1>/g, '').replace(/<[a-z!/](?:[^>"']|"[^"]*"|'[^']*')*>/gi, '');
  const brace = /.{0,40}[{}].{0,40}/.exec(text);
  if (brace) problems.push(`${name}: braces outside code would be read by Voodoo: ${brace[0]}`);
  if ((content.match(/<h1[ >]/g) || []).length !== 1) problems.push(`${name}: needs exactly one h1`);
  const title = /<title>([^<]*)<\/title>/.exec(content)[1];
  if (titles.has(title)) problems.push(`${name}: duplicate title ${title}`);
  titles.add(title);
  if (title.length > 60 && name !== '404.html') problems.push(`${name}: title is ${title.length} characters`);
  const desc = /<meta name="description" content="([^"]*)"/.exec(content)[1];
  if (descs.has(desc)) problems.push(`${name}: duplicate description`);
  descs.add(desc);
  if (desc.length > 160) problems.push(`${name}: description is ${desc.length} characters`);
  const ids = [...content.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.find((id, i) => ids.indexOf(id) !== i);
  if (dup) problems.push(`${name}: duplicate id ${dup}`);
}
for (const g of guides) {
  const min = g.meta.lang === 'en' ? 800 : 700;
  if (g.words < min) problems.push(`${g.meta.lang}/${g.meta.slug}: only ${g.words} words`);
  for (const slug of g.meta.related || []) if (!guides.find((x) => x.meta.slug === slug && x.meta.lang === g.meta.lang)) problems.push(`${g.meta.lang}/${g.meta.slug}: related guide ${slug} is missing`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  if (!draft) process.exit(1);
}

for (const [name, content] of Object.entries(out)) {
  mkdirSync(dirname(join(docs, name)), { recursive: true });
  writeFileSync(join(docs, name), content);
}

if (png) {
  const font = (l) => (l === 'ja' ? "'BIZ UDPGothic', 'Yu Gothic', 'Meiryo', sans-serif" : undefined);
  await renderPng([
    ...baseImages().filter((j) => j.out !== 'docs/og.png'),
    ...LANGS.map((l) => ({ svg: ogSVG({ title: `${STR[l].hero.h1a} ${STR[l].hero.h1b}`, kicker: STR[l].hero.eyebrow, sub: STR[l].hero.tags.slice(0, 3).join('  /  '), font: font(l) }), width: 1200, height: 630, out: `docs/assets/og/home-${l}.png` })),
    { svg: ogSVG({ title: `${STR.en.hero.h1a} ${STR.en.hero.h1b}`, kicker: STR.en.hero.eyebrow, sub: STR.en.hero.tags.slice(0, 3).join('  /  ') }), width: 1200, height: 630, out: 'docs/og.png' },
    ...LANGS.map((l) => ({ svg: ogSVG({ title: STR[l].guide.indexTitle, kicker: STR[l].guide.indexKicker, sub: 'filefinch', font: font(l) }), width: 1200, height: 630, out: `docs/assets/og/guides-${l}.png` })),
    ...guides.map((g) => ({ svg: ogSVG({ title: g.meta.h1, kicker: `${STR[g.meta.lang].guide.guide}: ${g.meta.topic}`, sub: '', font: font(g.meta.lang) }), width: 1200, height: 630, out: `docs/assets/og/${g.meta.slug}.png` })),
  ]);
}

console.log(`build-site: ${Object.keys(out).filter((n) => n.endsWith('.html')).length} pages in ${LANGS.length} languages, ${guides.length} guides (${guides.map((g) => `${g.meta.lang}/${g.meta.slug} ${g.words}`).join(', ')})`);
