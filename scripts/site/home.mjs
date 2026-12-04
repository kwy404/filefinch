// The filefinch landing page, in four languages: the dispatch office. A hero
// with two stations joined by one glass tube, the dispatch counter demo, the
// six word slip, the route of five stations, the features with real product
// shots, privacy with gauges, device scenarios, mail room or private tube,
// the rules of the tube, capsule drawer FAQ, guides and the closing band.
// Every claim here must match the app in docs/app/.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AUTHOR, REPO, SITE, UPDATED, VERSION, esc } from './layout.mjs';
import { BASE, GUIDE_BASE, LANGS, STR } from './i18n.mjs';
import { g } from './glyphs.mjs';
import { PLATFORMS, platformMark } from './art/platforms.mjs';
import { capsule, finnSVG, gauge, heroSVG, sealedSVG, stationsSVG } from './art/tube.mjs';
import { card } from './guides.mjs';

const FEATURE_ICONS = ['key', 'clipboard', 'monitor', 'qr-code', 'folder', 'rotate-ccw', 'refresh', 'shield', 'fingerprint', 'lock', 'eye', 'library', 'download', 'route'];
const SHOW = [['transfer', 'gauge'], ['resume', 'rotate-ccw'], ['sync', 'folder'], ['library', 'eye']];
const SHOT_SIZE = { connect: [2200, 1400], transfer: [2200, 1400], sync: [2200, 1400], library: [2200, 1400], resume: [780, 1688], confirm: [780, 1688] };
const SCENE_ART = [['phone', 'desktop'], ['laptop', 'desktop'], ['phone', 'phone']];
const SCENE_IDS = ['phone-pc', 'pc-pc', 'android-iphone'];
const GAUGE_VALUES = [0, 0, 600000, 2048];
const NUM = { en: 'en-US', pt: 'pt-BR', es: 'es-ES', ja: 'ja-JP' };

/** Which product screenshots exist on disk. */
export function availableShots(docs) {
  const out = new Set();
  for (const n of Object.keys(SHOT_SIZE)) if (existsSync(join(docs, 'assets', 'shots', `${n}.png`))) out.add(n);
  return out;
}

function shot(R, shots, name, alt) {
  if (!shots.has(name)) return '';
  const [w, h] = SHOT_SIZE[name];
  return `<img src="${R}assets/shots/${name}.png" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
}

const plate = (t) => `<p class="tb-plate"><span>${t}</span></p>`;
const head = (id, s, extra = '') => `<header class="tb-head${extra}">${plate(s.eyebrow)}<h2 id="${id}">${s.title}</h2>${s.lede ? `<p class="tb-lede">${s.lede}</p>` : ''}</header>`;

function hero(R, s) {
  const h = s.hero;
  return `<section class="tb-hero" aria-labelledby="hero-h" data-hero>
  <div class="tb-hero-bg" aria-hidden="true" data-season-slot="accent" data-season-fx></div>
  <div class="tb-wrap tb-hero-grid">
    <div class="tb-hero-copy">
      ${plate(h.eyebrow)}
      <h1 id="hero-h">${h.h1a} <span class="tb-hl">${h.h1b}</span></h1>
      <p class="tb-lede">${h.lede}</p>
      <div class="tb-cta-row">
        <a class="tb-btn tb-btn-coral tb-btn-lg" href="${R}app/">${g('send')}<span>${h.cta}</span></a>
        <a class="tb-btn tb-btn-line tb-btn-lg" href="#how"><span>${h.how}</span>${g('arrow-right')}</a>
      </div>
      <ul class="tb-tags">${h.tags.map((t) => `<li>${g('check')}<span>${t}</span></li>`).join('')}</ul>
    </div>
    <figure class="tb-hero-art">
      ${heroSVG(esc(h.sceneAlt))}
      <span class="tb-hero-finn" data-season-slot="finn"></span>
      <figcaption class="tb-slip tb-hero-slip"><span class="tb-slip-k">${h.slip}</span><span class="tb-slip-words">${s.words.list.map((w) => `<b>${w}</b>`).join(' ')}</span></figcaption>
    </figure>
  </div>
  <div class="tb-wrap tb-strip" aria-label="${esc(s.platforms.aria)}" role="group">
    <p class="tb-strip-k">${s.platforms.label}</p>
    <ul class="tb-plats">${PLATFORMS.map(platformMark).join('')}</ul>
  </div>
</section>`;
}

function demo(s) {
  const d = s.demo;
  const S = { items: d.items.map((i) => i.name), idle: d.idle, flying: d.flying, done: d.done };
  const opt = (it, i) => `<li role="option" id="dm-opt-${i}" :aria-selected="item === ${i} ? 'true' : 'false'" aria-selected="${i === 0}" :class="active === ${i} ? 'is-active' : ''" @click="pick(${i})" @mousemove="active = ${i}"><span class="tb-opt-name">${it.name}</span><span class="tb-opt-size">${it.size}</span>${g('check', 'tb-opt-check')}</li>`;
  const sizes = d.items.map((it, i) => `<span v-show="item === ${i}"${i ? ' style="display:none"' : ''}>${it.size}, ${it.detail}</span>`).join('');
  const dirs = d.dirs.map((t, i) => `<button type="button" role="radio" :aria-checked="dir === ${i} ? 'true' : 'false'" aria-checked="${i === 0}" :tabindex="dir === ${i} ? '0' : '-1'" tabindex="${i ? -1 : 0}" @click="setDir(${i})" @keydown="dirKey($event)">${g(i ? 'smartphone' : 'laptop')}<span>${t}</span></button>`).join('');
  return `<section id="counter" class="tb-sec tb-console" aria-labelledby="counter-h">
  <div class="tb-wrap">
    ${head('counter-h', d)}
    <div class="tb-counter" v-data="ffDemo(${esc(JSON.stringify(S))})" :class="'is-' + phase + (sealed ? ' is-sealed' : '') + (dir ? ' is-back' : '')">
      <div class="tb-counter-controls">
        <div class="tb-field">
          <span class="tb-label" id="dm-what-l">${d.what}</span>
          <div class="tb-select" @keydown.escape.stop="close(true)" @click.outside="close(false)">
            <button type="button" id="dm-what" class="tb-select-btn" aria-haspopup="listbox" aria-controls="dm-list" aria-labelledby="dm-what-l dm-what" :aria-expanded="open ? 'true' : 'false'" aria-expanded="false" @click="toggle()" @keydown="btnKey($event)" :disabled="phase === 'flying'"><span class="tb-select-val" v-text="S.items[item]">${d.items[0].name}</span>${g('chevron-down', 'tb-chev')}</button>
            <ul id="dm-list" role="listbox" tabindex="-1" aria-labelledby="dm-what-l" :aria-activedescendant="'dm-opt-' + active" v-show="open" style="display:none" @keydown="listKey($event)">${d.items.map(opt).join('')}</ul>
          </div>
          <p class="tb-hint">${sizes}</p>
        </div>
        <div class="tb-field">
          <span class="tb-label" id="dm-dir-l">${d.dir}</span>
          <div class="tb-seg" role="radiogroup" aria-labelledby="dm-dir-l">${dirs}</div>
        </div>
        <div class="tb-field tb-field-row">
          <button type="button" class="tb-switch" role="switch" id="dm-seal" :aria-checked="sealed ? 'true' : 'false'" aria-checked="false" aria-describedby="dm-seal-h" @click="sealed = !sealed" :disabled="phase === 'flying'"><span class="tb-switch-track" aria-hidden="true"><span class="tb-switch-knob"></span></span><span>${d.seal}</span></button>
          <p class="tb-hint" id="dm-seal-h">${d.sealHint}</p>
        </div>
        <button type="button" class="tb-btn tb-btn-coral tb-btn-lg tb-dispatch" @click="phase === 'done' ? reset() : send()" :disabled="phase === 'flying'">${g('send')}<span v-show="phase !== 'done'">${d.send}</span><span v-show="phase === 'done'" style="display:none">${d.again}</span></button>
      </div>
      <div class="tb-counter-stage">
        <div class="tb-mini" aria-hidden="true">
          <span class="tb-mini-st tb-mini-a">${g('laptop')}<small>${d.laptop}</small></span>
          <span class="tb-mini-tube"><span class="tb-mini-cap">${`<svg viewBox="-34 -16 68 32" width="68" height="32">${capsule(64, 13, { band: false })}<g class="tb-mini-band"><rect x="-5" y="-15" width="10" height="30" rx="2" fill="var(--tb-ink)"/><circle r="2.4" fill="var(--tb-lamp)"/></g></svg>`}</span></span>
          <span class="tb-mini-st tb-mini-b">${g('smartphone')}<small>${d.phone}</small></span>
        </div>
        <div class="tb-counter-gauge" aria-hidden="true"><svg viewBox="0 0 120 120" width="120" height="120">${gauge(60, 60, 46, { id: 'demo', angle: -120 }).replace('style="transform-origin:60px 60px;transform:rotate(-120deg)"', ':style="\'transform-origin:60px 60px;transform:rotate(\' + needle + \'deg)\'" style="transform-origin:60px 60px;transform:rotate(-120deg)"')}</svg><span class="tb-gauge-k">${d.gauge}</span><span class="tb-gauge-v"><span v-text="pct">0</span>%</span></div>
        <p class="tb-status" role="status" v-text="S[phase]">${d.idle}</p>
        <div class="tb-receipt" v-show="phase === 'done'" style="display:none">
          <p class="tb-receipt-h">${d.slipTitle}</p>
          <dl>
            <div><dt>${d.slipFrom}</dt><dd><span v-show="!dir">${d.laptop}</span><span v-show="dir" style="display:none">${d.phone}</span></dd></div>
            <div><dt>${d.slipTo}</dt><dd><span v-show="!dir">${d.phone}</span><span v-show="dir" style="display:none">${d.laptop}</span></dd></div>
            <div><dt>${d.slipContents}</dt><dd>${d.items.map((it, i) => `<span v-show="item === ${i}"${i ? ' style="display:none"' : ''}>${it.name}, ${it.size}</span>`).join('')}</dd></div>
          </dl>
          <ul>
            <li>${g('check')}<span>${d.slipCheck}</span></li>
            <li>${g('lock')}<span v-show="sealed">${d.slipSealed}</span><span v-show="!sealed">${d.slipPlain}</span></li>
            <li>${g('cloud')}<span>${d.slipStored}</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function words(s) {
  const w = s.words;
  return `<section id="words" class="tb-sec" aria-labelledby="words-h">
  <div class="tb-wrap tb-words-grid" v-data="ffPunch(${esc(JSON.stringify(w.list))})">
    ${head('words-h', w)}
    <div class="tb-tape">
      <ol class="tb-tape-words" aria-hidden="true">${w.list.map((word, i) => `<li :class="state(${i})"><span class="tb-tape-n">${i + 1}</span><span class="tb-tape-holes">${[...word].map((ch, k) => `<span :class="hit(${i}, ${k}) ? 'is-punched' : ''">${ch}</span>`).join('')}</span></li>`).join('')}</ol>
      <label class="tb-label" for="tb-punch">${w.label}</label>
      <input id="tb-punch" class="tb-input" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${esc(w.placeholder)}" aria-describedby="tb-punch-h tb-punch-s" @input="typed = $event.target.value">
      <p class="tb-hint" id="tb-punch-h">${w.hint}</p>
      <p class="tb-punch-status" id="tb-punch-s" aria-live="polite"><span><b v-text="count()">0</b>/6 ${w.progress}</span> <span class="tb-punch-done" v-show="count() === 6" style="display:none">${g('check')}${w.done}</span></p>
    </div>
  </div>
</section>`;
}

function how(s) {
  const h = s.how;
  return `<section id="how" class="tb-sec tb-console" aria-labelledby="how-h">
  <div class="tb-wrap">
    ${head('how-h', h)}
    <ol class="tb-route">${h.steps.map(([t, d], i) => `<li><span class="tb-stop" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
    <p class="tb-note">${g('route')}<span>${h.note}</span></p>
  </div>
</section>`;
}

function features(R, s, shots) {
  const f = s.features;
  return `<section id="features" class="tb-sec" aria-labelledby="features-h">
  <div class="tb-wrap">
    ${head('features-h', f)}
    <div class="tb-shows">${f.show.map((x, i) => {
    const [name, icon] = SHOW[i];
    const img = shot(R, shots, name, x.alt);
    return `<article class="tb-show${i % 2 ? ' tb-show-flip' : ''}${name === 'resume' ? ' tb-show-phone' : ''}" data-reveal>
        <div class="tb-show-copy"><p class="tb-show-k"><span class="tb-port">${g(icon)}</span>${x.kicker}</p><h3>${x.h}</h3><p>${x.p}</p></div>
        <figure class="tb-window">${img}<span class="tb-rivets" aria-hidden="true"><i></i><i></i><i></i><i></i></span></figure>
      </article>`;
  }).join('\n      ')}</div>
    <h3 class="tb-sub">${f.listTitle}</h3>
    <ul class="tb-capsules">${f.list.map(([t, d], i) => `<li><span class="tb-port">${g(FEATURE_ICONS[i])}</span><div><h4>${t}</h4><p>${d}</p></div></li>`).join('')}</ul>
  </div>
</section>`;
}

function privacy(s, lang) {
  const p = s.privacy;
  const fmt = (n) => n.toLocaleString(NUM[lang]);
  return `<section id="privacy" class="tb-sec tb-console" aria-labelledby="privacy-h">
  <div class="tb-wrap">
    <div class="tb-privacy">
      <div>
        ${plate(p.eyebrow)}
        <h2 id="privacy-h">${p.title}</h2>
        <p class="tb-lede">${p.lede}</p>
        <ul class="tb-ticks">${p.items.map(([b, t]) => `<li>${g('check')}<span><strong>${b}</strong> ${t}</span></li>`).join('')}</ul>
      </div>
      <figure class="tb-art">${sealedSVG(esc(p.artAlt))}</figure>
    </div>
    <aside class="tb-memo" aria-label="${esc(p.memo)}"><p class="tb-memo-k">${p.memo}</p><p><strong>${p.honestTitle}</strong> ${p.honest}</p></aside>
    <dl class="tb-gauges">${p.gauges.map((label, i) => {
    const val = GAUGE_VALUES[i];
    const angle = val === 0 ? -120 : i === 2 ? 96 : 58;
    return `<div data-reveal><dt>${label}</dt><dd><svg viewBox="0 0 100 100" width="100" height="100" aria-hidden="true">${gauge(50, 52, 38, { id: `p${i}`, angle: -120 }).replace('class="tb-needle"', `class="tb-needle" data-angle="${angle}"`)}</svg><span class="tb-gauge-num" data-count="${val}" data-locale="${NUM[lang]}">${fmt(val)}</span></dd></div>`;
  }).join('')}</dl>
  </div>
</section>`;
}

function scenes(R, s) {
  const c = s.scenes;
  return `<section id="devices" class="tb-sec" aria-labelledby="devices-h" v-data="{ tab: 0 }">
  <div class="tb-wrap">
    ${head('devices-h', c)}
    <div class="tb-keys" role="tablist" aria-label="${esc(c.tablist)}">${c.items.map((x, i) => `<button type="button" role="tab" id="tab-${SCENE_IDS[i]}" aria-controls="panel-${SCENE_IDS[i]}" :aria-selected="tab === ${i} ? 'true' : 'false'" aria-selected="${i === 0}" :tabindex="tab === ${i} ? '0' : '-1'" tabindex="${i ? -1 : 0}" @click="tab = ${i}"><span class="tb-key-n">${i + 1}</span>${x.tab}</button>`).join('')}</div>
    ${c.items.map((x, i) => `<div class="tb-scene" role="tabpanel" id="panel-${SCENE_IDS[i]}" aria-labelledby="tab-${SCENE_IDS[i]}" tabindex="0" v-show="tab === ${i}"${i ? ' style="display:none"' : ''}>
      <figure class="tb-art">${stationsSVG(esc(x.alt), SCENE_ART[i][0], SCENE_ART[i][1], `sc${i}`)}</figure>
      <div class="tb-scene-copy"><h3>${x.title}</h3><ol class="tb-scene-steps">${x.steps.map((t) => `<li>${t}</li>`).join('')}</ol><p class="tb-scene-note">${x.note}</p><a class="tb-btn tb-btn-coral" href="${R}app/">${g('send')}<span>${c.cta}</span></a></div>
    </div>`).join('\n    ')}
  </div>
</section>`;
}

function compare(s) {
  const c = s.compare;
  return `<section id="compare" class="tb-sec tb-console" aria-labelledby="compare-h">
  <div class="tb-wrap">
    ${head('compare-h', c)}
    <div class="tb-table-wrap" tabindex="0" role="region" aria-labelledby="compare-h"><table class="tb-vs"><caption class="sr-only">${c.caption}</caption><thead><tr><td></td><th scope="col">${g('cloud')}<span>${c.colCloud}</span></th><th scope="col" class="tb-vs-us">${g('route')}<span>${c.colDirect}</span></th></tr></thead><tbody>${c.rows.map(([a, b, d]) => `<tr><th scope="row">${a}</th><td data-h="${esc(c.colCloud)}">${b}</td><td class="tb-vs-us" data-h="${esc(c.colDirect)}">${d}</td></tr>`).join('')}</tbody></table></div>
  </div>
</section>`;
}

function limits(s) {
  const l = s.limits;
  return `<section id="limits" class="tb-sec" aria-labelledby="limits-h">
  <div class="tb-wrap">
    ${head('limits-h', l)}
    <ol class="tb-signs">${l.items.map(([t, d], i) => `<li><span class="tb-sign-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
  </div>
</section>`;
}

function faq(s) {
  const f = s.faq;
  return `<section id="faq" class="tb-sec tb-console" aria-labelledby="faq-h">
  <div class="tb-wrap tb-faq-grid">
    ${head('faq-h', f)}
    <div class="tb-drawers">${f.items.map(([q, a], i) => `<div class="tb-drawer" v-data="{ o: false }" :class="o ? 'is-open' : ''"><h3><button type="button" id="faq-q${i}" aria-controls="faq-a${i}" :aria-expanded="o ? 'true' : 'false'" aria-expanded="false" @click="o = !o"><span class="tb-drawer-cap" aria-hidden="true"></span><span class="tb-drawer-q">${q}</span>${g('chevron-down', 'tb-chev')}</button></h3><div class="tb-drawer-body" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><p>${a}</p></div></div>`).join('')}</div>
  </div>
</section>`;
}

function dial(s) {
  const items = [['how', s.ui.nav.how], ['features', s.ui.nav.features], ['privacy', s.ui.nav.privacy], ['devices', s.scenes.eyebrow], ['compare', s.compare.eyebrow], ['faq', s.ui.nav.faq]];
  return `<nav class="tb-dial" aria-label="${esc(s.ui.dial)}"><span class="tb-dial-face" aria-hidden="true"><span class="tb-dial-needle"></span></span><ol>${items.map(([id, t], i) => `<li style="--k:${i}"><a href="#${id}" data-dial="${i}"><span class="tb-dial-n">${i + 1}</span><span class="tb-dial-t">${t}</span></a></li>`).join('')}</ol></nav>`;
}

export function homeBody(lang, { guides, shots }) {
  const s = STR[lang];
  const R = '../'.repeat(BASE[lang] ? 1 : 0);
  const mine = guides.filter((x) => x.meta.lang === lang);
  const featured = (mine.length ? mine : guides.filter((x) => x.meta.lang === 'en')).slice(0, 4);
  return `${hero(R, s)}

${demo(s)}

${words(s)}

${how(s)}

${features(R, s, shots)}

${privacy(s, lang)}

${scenes(R, s)}

${compare(s)}

${limits(s)}

${faq(s)}

<section id="guides" class="tb-sec" aria-labelledby="guides-h">
  <div class="tb-wrap">
    <header class="tb-head tb-head-row"><div>${plate(s.guidesSec.eyebrow)}<h2 id="guides-h">${s.guidesSec.title}</h2><p class="tb-lede">${s.guidesSec.lede}</p></div><a class="tb-btn tb-btn-line" href="${R}${GUIDE_BASE[lang]}"><span>${s.guidesSec.all}</span>${g('arrow-right')}</a></header>
    <div class="tb-dockets">${featured.map((x) => card(R, x, s)).join('')}</div>
  </div>
</section>

<section class="tb-close" aria-labelledby="close-h">
  <div class="tb-wrap tb-close-in">
    <span class="tb-close-finn">${finnSVG({ wave: true, alt: esc(s.close.finnAlt) })}</span>
    <div>
      <h2 id="close-h">${s.close.title}</h2>
      <p>${s.close.text}</p>
      <p class="tb-cta-row"><a class="tb-btn tb-btn-coral tb-btn-lg" href="${R}app/">${g('send')}<span>${s.close.cta}</span></a><a class="tb-btn tb-btn-line tb-btn-lg" href="${REPO}" rel="noopener">${g('brand-github')}<span>${s.close.source}</span></a></p>
    </div>
  </div>
</section>
${dial(s)}`;
}

export function homeJsonLd(lang) {
  const s = STR[lang];
  const url = SITE + BASE[lang];
  return [
    {
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: 'filefinch',
      url: `${SITE}app/`,
      inLanguage: s.meta.htmlLang,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Peer to peer file transfer',
      operatingSystem: 'Any device with a modern web browser',
      browserRequirements: 'Requires WebRTC and JavaScript',
      softwareVersion: VERSION,
      dateModified: UPDATED,
      description: s.meta.description,
      image: `${SITE}assets/og/home-${lang}.png`,
      screenshot: `${SITE}assets/shots/connect.png`,
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: s.features.list.map(([t]) => t),
      author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.github, sameAs: [AUTHOR.github, AUTHOR.linkedin] },
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${SITE}#code`,
      name: 'filefinch',
      codeRepository: REPO,
      programmingLanguage: 'JavaScript',
      runtimePlatform: 'Web browser',
      license: 'https://opensource.org/licenses/MIT',
      version: VERSION,
      author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.github },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: s.meta.htmlLang,
      mainEntity: s.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}#site`,
      name: 'filefinch',
      url: SITE,
      inLanguage: LANGS.map((l) => STR[l].meta.htmlLang),
    },
  ];
}
