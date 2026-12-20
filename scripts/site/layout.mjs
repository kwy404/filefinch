// Page shell of the filefinch site: head, the station nameplate header with
// the language menu and the theme lever, the footer and the icon sprite.
// Strings come from i18n/<lang>.json.
import { readFileSync } from 'node:fs';
import { BASE, LANGS, STR, hreflang } from './i18n.mjs';
import { g, sprite } from './glyphs.mjs';
import { toneVars } from './art/tube.mjs';
import { assetVersion } from '../asset-version.mjs';

export const SITE = 'https://kwy404.github.io/filefinch/';
export const REPO = 'https://github.com/kwy404/filefinch';
export const VERSION = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).version;
export const UPDATED = '2026-12-04';
export const MONSOON = 'https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.min.css';
export const VOODOO = 'https://cdn.jsdelivr.net/npm/voodoojs@1.1.1/dist/voodoo.full.min.js';
export const AUTHOR = { name: 'Alexandre Kohler', github: 'https://github.com/kwy404', linkedin: 'https://www.linkedin.com/in/alexandre-silva-173687256/' };
export const LIBS = { monsoon: 'https://github.com/kwy404/monsoon', voodoo: 'https://github.com/kwy404/Voodoo.js', glyphfox: 'https://github.com/kwy404/glyphfox' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MORE = [
  ['Monsoon', 'https://kwy404.github.io/monsoon/', 'monsoon'],
  ['Voodoo.js', 'https://kwy404.github.io/Voodoo.js/', 'voodoo'],
  ['glyphfox', 'https://kwy404.github.io/glyphfox/', 'glyphfox'],
  ['howlden', 'https://kwy404.github.io/howlden/', 'howlden'],
  ['installkite', 'https://kwy404.github.io/installkite/', 'installkite'],
  ['kastor', 'https://kwy404.github.io/kastor/', 'kastor'],
];

const FONTS = 'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Michroma&family=Reddit+Mono:wght@400;600&family=Young+Serif&display=swap';
const FONTS_JA = 'https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap';

/** Relative prefix from a page path (like 'guides/x/') to the site root. */
export const rel = (path) => '../'.repeat((path.match(/\//g) || []).length);

// Forced dark browsers (Opera GX, Chromium auto dark): the resolved theme is
// always written as "only light" or "only dark", in the meta tag, the inline
// style and an !important rule, so the browser does not repaint the page.
const CS_FORCE = `<script>/*cs-force*/(function(){var r=document.documentElement,q=matchMedia('(prefers-color-scheme: light)');function t(){var a=r.getAttribute('data-theme');if(a==='light'||a==='dark')return a;return q.matches?'light':'dark'}function p(){var c='only '+t(),m=document.querySelectorAll('meta[name=color-scheme]'),i;if(r.style.colorScheme!==c)r.style.colorScheme=c;if(!m.length&&document.head){var n=document.createElement('meta');n.name='color-scheme';document.head.appendChild(n);m=[n]}for(i=0;i<m.length;i++)if(m[i].content!==c)m[i].content=c}var z=document.createElement('style');z.textContent=':root[data-theme=light],:root.light{color-scheme:only light!important}:root[data-theme=dark],:root.dark{color-scheme:only dark!important}';(document.head||r).appendChild(z);p();new MutationObserver(p).observe(r,{attributes:true,attributeFilter:['data-theme','style']});if(q.addEventListener)q.addEventListener('change',p);document.addEventListener('DOMContentLoaded',p)})();</script>`;

const THEME_EARLY = '<script>(function(){try{var t=localStorage.getItem("voodoo:theme");if(t&&t.charAt(0)===\'"\')t=JSON.parse(t);if(t==="light"||t==="dark"){var r=document.documentElement;r.setAttribute("data-theme",t);r.style.colorScheme="only "+t}}catch(e){}})();</script>';

const THEME_COLOR = '<script>(function(){var r=document.documentElement,m=document.querySelectorAll(\'meta[name="theme-color"]\'),c=[],d,l,i;for(i=0;i<m.length;i++){c.push(m[i].content);var q=m[i].media||"";if(/dark/.test(q))d=m[i].content;else if(/light/.test(q))l=m[i].content}function s(){var t=r.getAttribute("data-theme");for(var j=0;j<m.length;j++)m[j].content=t==="dark"&&d?d:t==="light"&&l?l:c[j]}s();new MutationObserver(s).observe(r,{attributes:true,attributeFilter:["data-theme"]})})();</script>';

// First visit to the English home: go to the visitor's language when it is
// pt, es or ja. The choice is remembered, and picking a language in the menu
// overrides it.
const LANG_REDIRECT = '<script>(function(){try{var k="filefinch:lang",l=localStorage.getItem(k);if(!l){l=((navigator.languages&&navigator.languages[0])||navigator.language||"").toLowerCase().slice(0,2);if(!/^(pt|es|ja)$/.test(l))l="en";localStorage.setItem(k,l)}if(/^(pt|es|ja)$/.test(l))location.replace(l+"/"+location.hash)}catch(e){}})();</script>';

/**
 * @param {object} o
 * @param {string} o.lang en, pt, es or ja
 * @param {string} o.path page path relative to the site root ('' for home)
 * @param {string} o.title
 * @param {string} o.description
 * @param {object[]} [o.jsonld]
 * @param {string} [o.ogImage] absolute URL
 * @param {string} [o.ogAlt]
 * @param {string} [o.ogType]
 * @param {Record<string,string>} [o.alternates] hreflang to absolute URL
 * @param {Record<string,string>} [o.langLinks] language to page path, for the menu
 * @param {string} [o.nav] active nav id
 * @param {boolean} [o.noindex]
 * @param {boolean} [o.home] the landing page of a language
 * @param {string} [o.head] extra head markup
 * @param {string} [o.bodyClass]
 * @param {string} body
 */
export function page(o, body) {
  const s = STR[o.lang];
  const R = rel(o.path);
  const url = SITE + o.path;
  const og = o.ogImage || `${SITE}assets/og/home-${o.lang}.png`;
  const alts = o.alternates || {};
  const homeOf = R + BASE[o.lang];
  const sec = (h) => (o.home ? h : `${homeOf || './'}${h}`);
  const nav = [['how', '#how'], ['privacy', '#privacy'], ['features', '#features'], ['faq', '#faq'], ['guides', null]];
  const guidesHref = R + (o.guidesPath || 'guides/');
  const links = o.langLinks || Object.fromEntries(LANGS.map((l) => [l, BASE[l]]));
  const footLinks = [`${R}app/`, sec('#how'), guidesHref, REPO, `${REPO}/blob/main/SECURITY.md`, `${REPO}/blob/main/CHANGELOG.md`];
  return `<!doctype html>
<html lang="${s.meta.htmlLang}">
<head>${CS_FORCE}
<script>document.documentElement.classList.add('tb-js')</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
${THEME_EARLY}
${o.lang === 'en' && o.home ? `${LANG_REDIRECT}\n` : ''}<script src="${R}assets/site/seasons.js?v=${assetVersion()}"></script>
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
${o.noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${url}">
${Object.entries(alts).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('\n')}
<meta name="author" content="${AUTHOR.name}">
<meta name="theme-color" content="#e9efe4" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0c1613" media="(prefers-color-scheme: dark)">
${THEME_COLOR}
<meta property="og:type" content="${o.ogType || 'website'}">
<meta property="og:site_name" content="filefinch">
<meta property="og:locale" content="${s.meta.ogLocale}">
${LANGS.filter((l) => l !== o.lang).map((l) => `<meta property="og:locale:alternate" content="${STR[l].meta.ogLocale}">`).join('\n')}
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(o.ogAlt || s.meta.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.description)}">
<meta name="twitter:image" content="${og}">
<meta name="twitter:image:alt" content="${esc(o.ogAlt || s.meta.ogAlt)}">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="${FONTS}">
${o.lang === 'ja' ? `<link rel="stylesheet" href="${FONTS_JA}">\n` : ''}<link rel="stylesheet" href="${MONSOON}">
<style>:root{${toneVars('light')}}:root[data-theme=dark]{${toneVars('dark')}}@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${toneVars('dark')}}}</style>
<link rel="stylesheet" href="${R}assets/site/site.css?v=${assetVersion()}">
<script src="${VOODOO}" data-manual defer></script>
<script type="module" src="${R}assets/site/site.js?v=${assetVersion()}"></script>
<script type="module" src="${R}assets/site/season-fx.js?v=${assetVersion()}"></script>
${o.head || ''}${(o.jsonld || []).length ? `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': o.jsonld }, null, 1)}\n</script>` : ''}
</head>
<body class="tb-body ${o.bodyClass || ''}" data-copied="${esc(s.ui.copied)}" data-season-mode="${esc(s.season.mode)}" data-season-off="${esc(s.season.off)}" data-season-off-label="${esc(s.season.offLabel)}">
${sprite()}
<a class="tb-skip" href="#main">${s.ui.skip}</a>
<header class="tb-top" v-data="{ open: false }" @keydown.escape="open = false">
  <div class="tb-top-in">
    <a class="tb-brand" href="${homeOf || './'}" aria-label="${esc(s.ui.home)}"><img src="${R}favicon.svg" width="34" height="34" alt=""><span>filefinch</span></a>
    <nav id="tb-nav" class="tb-nav" :class="open ? 'is-open' : ''" aria-label="${esc(s.ui.navLabel)}">
      ${nav.map(([id, h]) => `<a href="${h ? sec(h) : guidesHref}"${o.nav === id ? ' aria-current="page"' : ''}>${s.ui.nav[id]}</a>`).join('\n      ')}
      <a class="tb-btn tb-btn-coral tb-btn-sm tb-nav-cta" href="${R}app/">${g('send')}<span>${s.ui.cta}</span></a>
    </nav>
    <div class="tb-tools">
      <div class="tb-lang" v-data="{ open: false }" v-langmenu @keydown.escape.stop="open = false; $refs.btn.focus()" @click.outside="open = false">
        <button type="button" class="tb-tool tb-lang-btn" v-ref="btn" aria-haspopup="true" aria-controls="tb-lang-list" :aria-expanded="open ? 'true' : 'false'" aria-expanded="false" @click="open = !open" aria-label="${esc(s.ui.lang)}: ${esc(s.meta.name)}">${g('globe')}<span>${s.meta.short}</span>${g('chevron-down', 'tb-chev')}</button>
        <ul id="tb-lang-list" class="tb-lang-list" v-show="open" style="display:none">
          ${LANGS.map((l) => `<li><a href="${R}${links[l] ?? BASE[l]}" hreflang="${hreflang(l)}" lang="${hreflang(l)}" data-lang="${l}"${l === o.lang ? ' aria-current="true"' : ''}><span class="tb-lang-code">${STR[l].meta.short}</span><span>${STR[l].meta.name}</span>${l === o.lang ? g('check') : ''}</a></li>`).join('')}
        </ul>
      </div>
      <button type="button" class="tb-lever" role="switch" aria-checked="false" aria-label="${esc(s.ui.theme)}" title="${esc(s.ui.theme)}"><span class="tb-lever-track" aria-hidden="true">${g('sun', 'tb-lever-sun')}${g('moon', 'tb-lever-moon')}<span class="tb-lever-knob"></span></span></button>
      <a class="tb-tool" href="https://github.com/sponsors/kwy404" rel="noopener" aria-label="Sponsor" title="Sponsor"><svg class="tb-ic" viewBox="0 0 24 24" style="fill:#ea4aaa;stroke:none" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 4 1.2 5.4 3.1 1.4-1.9 3.2-3.1 5.4-3.1 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></a><a class="tb-tool" href="${REPO}" rel="noopener" aria-label="${esc(s.ui.github)}">${g('brand-github')}</a>
      <button type="button" class="tb-tool tb-menu-btn" aria-controls="tb-nav" :aria-expanded="open ? 'true' : 'false'" aria-expanded="false" @click="open = !open" aria-label="${esc(s.ui.menu)}">${g('menu')}</button>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="tb-foot">
  <div class="tb-foot-in">
    <div class="tb-foot-brand">
      <a class="tb-brand" href="${homeOf || './'}"><img src="${R}favicon.svg" width="34" height="34" alt=""><span>filefinch</span></a>
      <p>${s.foot.blurb}</p>
      <p class="tb-foot-made">${s.foot.made} <strong>${AUTHOR.name}</strong> (<a href="${AUTHOR.github}" rel="me noopener">GitHub</a> ${s.foot.and} <a href="${AUTHOR.linkedin}" rel="me noopener">LinkedIn</a>).</p>
      <p class="tb-foot-built">${s.foot.built} <a href="${LIBS.monsoon}" rel="noopener">Monsoon</a>, <a href="${LIBS.voodoo}" rel="noopener">Voodoo.js</a> ${s.foot.and} <a href="${LIBS.glyphfox}" rel="noopener">glyphfox</a>.</p>
    </div>
    <div>
      <h2 class="tb-foot-h">${s.foot.product}</h2>
      <ul class="tb-foot-list">${s.foot.links.map((t, i) => `<li><a href="${footLinks[i]}"${/^https/.test(footLinks[i]) ? ' rel="noopener"' : ''}>${t}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="tb-foot-h">${s.foot.guides}</h2>
      <ul class="tb-foot-list">${(o.footGuides || []).map(([t, h]) => `<li><a href="${R}${h}">${esc(t)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="tb-foot-h">${s.foot.more}</h2>
      <ul class="tb-foot-list tb-foot-more">${MORE.map(([n, u, k]) => `<li><a href="${u}" rel="noopener">${n}</a><small>${s.foot.moreDesc[k]}</small></li>`).join('')}</ul>
    </div>
  </div>
  <p class="tb-foot-legal"><span>${s.foot.license}</span> <span>filefinch ${VERSION}</span></p>
</footer>
</body>
</html>
`;
}
