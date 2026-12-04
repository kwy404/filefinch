// Guide pages, guide indexes and their structured data, in every language
// that has guides. Guides that translate each other share a "group" in their
// front matter and link to each other through hreflang and the language menu.
import { AUTHOR, SITE, UPDATED, esc } from './layout.mjs';
import { GUIDE_BASE, STR } from './i18n.mjs';
import { inline } from './md.mjs';
import { g } from './glyphs.mjs';
import { ART_FOR, finnSVG, uniq } from './art/tube.mjs';

export const guidePath = (lang, slug) => `${GUIDE_BASE[lang]}${slug}/`;

/** The illustration of a guide, inline so it follows the theme. */
export function art(name, alt) {
  const draw = ART_FOR[name] || ART_FOR['phone-to-pc'];
  return `<span class="tb-art">${uniq(draw(alt ? esc(alt) : ''))}</span>`;
}

export function guideJsonLd(g0) {
  const t = STR[g0.meta.lang].guide;
  const url = SITE + guidePath(g0.meta.lang, g0.meta.slug);
  const lang = STR[g0.meta.lang].meta.htmlLang;
  const image = `${SITE}assets/og/${g0.meta.slug}.png`;
  const graph = [
    {
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: g0.meta.h1,
      description: g0.meta.description,
      image,
      inLanguage: lang,
      datePublished: '2026-10-14',
      dateModified: UPDATED,
      wordCount: g0.words,
      author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.github },
      publisher: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.github },
      mainEntityOfPage: url,
      about: { '@type': 'WebApplication', name: 'filefinch', url: SITE },
    },
  ];
  if (g0.meta.steps) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: g0.meta.howto,
      description: g0.meta.description,
      image,
      inLanguage: lang,
      totalTime: g0.meta.time,
      estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
      tool: [{ '@type': 'HowToTool', name: 'filefinch' }],
      step: g0.meta.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text, url: `${url}#step-${i + 1}` })),
    });
  }
  graph.push(
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: g0.meta.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: SITE + (g0.meta.lang === 'en' ? '' : `${g0.meta.lang}/`) },
        { '@type': 'ListItem', position: 2, name: t.guides, item: SITE + GUIDE_BASE[g0.meta.lang] },
        { '@type': 'ListItem', position: 3, name: g0.meta.h1, item: url },
      ],
    },
  );
  return graph;
}

const crumbs = (t, items) => `<nav class="tb-crumbs" aria-label="${esc(t.breadcrumb)}"><ol>${items.map(([text, href]) => (href ? `<li><a href="${href}">${esc(text)}</a></li>` : `<li aria-current="page">${esc(text)}</li>`)).join('')}</ol></nav>`;

export function guideBody(g0, all, R, ctx) {
  const lang = g0.meta.lang;
  const t = STR[lang].guide;
  const home = R + (lang === 'en' ? '' : `${lang}/`);
  const mins = Math.max(3, Math.round(g0.words / (lang === 'ja' ? 500 : 220)));
  let related = (g0.meta.related || []).map((slug) => all.find((x) => x.meta.slug === slug && x.meta.lang === lang)).filter(Boolean);
  if (!related.length) related = all.filter((x) => x.meta.lang === 'en' && x.meta.group !== g0.meta.group).slice(0, 3);
  const link = ctx.link;
  const steps = g0.meta.steps
    ? `<section id="steps" class="prose-sec tb-steps-sec"><h2>${t.steps}</h2><ol class="tb-gsteps">${g0.meta.steps.map((s, i) => `<li id="step-${i + 1}"><span class="tb-stop" aria-hidden="true">${i + 1}</span><div><h3>${esc(s.name)}</h3><p>${inline(s.text, link)}</p></div></li>`).join('')}</ol></section>`
    : '';
  return `<div class="tb-wrap tb-guide">
${crumbs(t, [[t.home, home || './'], [t.guides, R + GUIDE_BASE[lang]], [g0.meta.h1]])}
<header class="tb-guide-head">
  <div>
    <p class="tb-plate"><span>${t.guide}: ${esc(g0.meta.topic)}</span></p>
    <h1>${esc(g0.meta.h1)}</h1>
    <p class="tb-lede">${esc(g0.meta.description)}</p>
    <p class="tb-guide-meta"><span>${mins} ${t.min}</span><span>${t.updated} <time datetime="${UPDATED}">${UPDATED}</time></span></p>
  </div>
  <figure class="tb-guide-art">${art(g0.meta.art, g0.meta.alt)}</figure>
</header>
<div class="tb-guide-grid">
  <aside class="tb-guide-side" aria-label="${esc(t.toc)}">
    <div class="tb-toc"><p class="tb-toc-h">${t.toc}</p><ol>${g0.toc.map((h) => `<li><a href="#${h.id}">${inline(h.text, link)}</a></li>`).join('')}${g0.meta.steps ? `<li><a href="#steps">${t.steps}</a></li>` : ''}<li><a href="#faq">${t.faq}</a></li></ol></div>
    <div class="tb-try">${finnSVG()}<p class="tb-try-h">${t.tryTitle}</p><p>${t.tryText}</p><a class="tb-btn tb-btn-coral tb-btn-sm" href="${R}app/">${g('send')}<span>${t.tryBtn}</span></a><a class="tb-btn tb-btn-line tb-btn-sm" href="${home || './'}#how"><span>${t.howBtn}</span></a></div>
  </aside>
  <article class="prose tb-prose" id="article">
${g0.html}
    ${steps}
    <section id="faq" class="prose-sec"><h2>${t.faq}</h2><div class="tb-drawers">${g0.meta.faq.map((f, i) => `<div class="tb-drawer" v-data="{ o: false }" :class="o ? 'is-open' : ''"><h3><button type="button" id="gq${i}" aria-controls="ga${i}" :aria-expanded="o ? 'true' : 'false'" aria-expanded="false" @click="o = !o"><span class="tb-drawer-cap" aria-hidden="true"></span><span class="tb-drawer-q">${esc(f.q)}</span>${g('chevron-down', 'tb-chev')}</button></h3><div class="tb-drawer-body" id="ga${i}" role="region" aria-labelledby="gq${i}"><p>${inline(f.a, link)}</p></div></div>`).join('')}</div></section>
  </article>
</div>
<section class="tb-related" aria-labelledby="related-h"><h2 id="related-h">${t.related}</h2><div class="tb-dockets">${related.map((r) => card(R, r, STR[lang])).join('')}</div></section>
</div>`;
}

/** A guide card: a dispatch docket with the guide's illustration. */
export function card(R, g0, s) {
  const other = g0.meta.lang !== s.meta.htmlLang.slice(0, 2);
  return `<a class="tb-docket" href="${R}${guidePath(g0.meta.lang, g0.meta.slug)}"${other ? ` hreflang="${STR[g0.meta.lang].meta.htmlLang}"` : ''}>${art(g0.meta.art, '')}<span class="tb-docket-k">${esc(g0.meta.topic)}${other ? ` <span class="tb-docket-lang">${STR[g0.meta.lang].meta.short}</span>` : ''}</span><span class="tb-docket-t"${other ? ` lang="${STR[g0.meta.lang].meta.htmlLang}"` : ''}>${esc(g0.meta.h1)}</span><span class="tb-docket-more">${s.guide.read} ${g('arrow-right')}</span></a>`;
}

export function indexBody(lang, guides, R) {
  const s = STR[lang];
  const t = s.guide;
  const list = guides.filter((x) => x.meta.lang === lang);
  const groups = new Set(list.map((x) => x.meta.group).filter(Boolean));
  const others = guides.filter((x) => x.meta.lang === 'en' && lang !== 'en' && !groups.has(x.meta.group));
  const home = R + (lang === 'en' ? '' : `${lang}/`);
  return `<div class="tb-wrap tb-guide">
${crumbs(t, [[t.home, home || './'], [t.guides]])}
<header class="tb-index-head"><span class="tb-index-finn">${finnSVG()}</span><div><p class="tb-plate"><span>${t.indexKicker}</span></p><h1>${t.indexTitle}</h1><p class="tb-lede">${t.indexLede}</p></div></header>
<div class="tb-dockets">${list.map((x) => card(R, x, s)).join('')}</div>
${others.length ? `<h2 class="tb-sub">${t.otherLang}</h2><div class="tb-dockets">${others.map((x) => card(R, x, s)).join('')}</div>` : ''}
</div>`;
}

export function indexJsonLd(lang, guides) {
  const t = STR[lang].guide;
  const list = guides.filter((x) => x.meta.lang === lang);
  return [
    {
      '@type': 'CollectionPage',
      name: t.indexTitle,
      url: SITE + GUIDE_BASE[lang],
      inLanguage: STR[lang].meta.htmlLang,
      hasPart: list.map((x) => ({ '@type': 'TechArticle', headline: x.meta.h1, url: SITE + guidePath(lang, x.meta.slug) })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: SITE + (lang === 'en' ? '' : `${lang}/`) },
        { '@type': 'ListItem', position: 2, name: t.guides, item: SITE + GUIDE_BASE[lang] },
      ],
    },
  ];
}
