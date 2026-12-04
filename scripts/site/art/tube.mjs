// Illustrations of the dispatch office site: stations, the glass tube,
// sealed capsules and Finn the finch as the dispatch clerk. Every shape is
// written by hand. Colors are CSS custom properties (--tb-*) so one drawing
// follows the light and the dark theme when it is inlined in the page;
// paint() swaps them for fixed colors for PNG images and standalone files.

export const TONES = {
  light: {
    paper: '#e9efe4', paper2: '#dde6d6', card: '#f7f9f3', ink: '#1c2427', ink2: '#45524f', line: '#c3cfc0',
    brass: '#b07d2b', brass2: '#7d5714', brassHi: '#ecd08e', glass: '#2f9fb0', glassSoft: '#cfecee', glassHi: '#ffffff',
    coral: '#e85f3f', coral2: '#c2452a', cream: '#fbf3e3', beak: '#f2a33a', enamel: '#8fb8a3', enamel2: '#6c9a85', enamel3: '#b9d4c6',
    screen: '#1f2b2c', screenHi: '#2c3d3e', lamp: '#f2b850', lampOff: '#d9d2bd', shadow: 'rgba(28,36,39,.16)', grain: 'rgba(28,36,39,.22)',
  },
  dark: {
    paper: '#0c1613', paper2: '#12201c', card: '#15241f', ink: '#e8efe6', ink2: '#a9bab2', line: '#24352f',
    brass: '#d6a64e', brass2: '#9c7429', brassHi: '#f6d58c', glass: '#72e3ec', glassSoft: '#16353a', glassHi: '#d9fbff',
    coral: '#ff7a59', coral2: '#e05e3e', cream: '#f6ead2', beak: '#f6ae49', enamel: '#2c4a3f', enamel2: '#223a32', enamel3: '#3b6153',
    screen: '#08100e', screenHi: '#163029', lamp: '#f2b850', lampOff: '#3a4a40', shadow: 'rgba(0,0,0,.5)', grain: 'rgba(0,0,0,.35)',
  },
};

const kebab = (k) => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const v = (k) => `var(--tb-${kebab(k)})`;

/** CSS custom properties for one theme, for a :root rule. */
export const toneVars = (theme) => Object.entries(TONES[theme]).map(([k, c]) => `--tb-${kebab(k)}:${c}`).join(';');

/** Replaces the custom properties with the fixed colors of a theme. */
export const paint = (svg, theme) => svg.replace(/var\(--tb-([a-z0-9-]+)\)/g, (_, k) => TONES[theme][k.replace(/-([a-z0-9])/g, (m, c) => c.toUpperCase())] ?? '#f0f');

// ---------- Parts ----------

/** Dot grain inside a shape, for shadows. */
const grain = (id) => `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="${v('grain')}"/><circle cx="4.5" cy="4.5" r=".6" fill="${v('grain')}"/></pattern>`;

const rivet = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${v('brass')}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.4}" fill="${v('brassHi')}"/>`;

/** A glass tube along a path: outer glass, soft fill, a highlight line. */
function tube(d, w = 30) {
  return `<path d="${d}" fill="none" stroke="${v('glass')}" stroke-width="${w + 4}" stroke-linecap="round" opacity=".55"/>
<path d="${d}" fill="none" stroke="${v('glassSoft')}" stroke-width="${w}" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${v('glassHi')}" stroke-width="3" stroke-linecap="round" opacity=".75" transform="translate(0 -${w * 0.28})"/>`;
}

/** A sealed capsule centered on 0,0, horizontal, length l. */
export function capsule(l = 64, r = 13, { band = false, label = '' } = {}) {
  const h = l / 2;
  return `<g class="tb-capsule">
<rect x="${-h}" y="${-r}" width="${l}" height="${r * 2}" rx="${r}" fill="${v('glassSoft')}" stroke="${v('glass')}" stroke-width="2.4"/>
<rect x="${-h + r * 0.9}" y="${-r + 5}" width="${l - r * 1.8}" height="${r * 2 - 10}" rx="3" fill="${v('coral')}" opacity=".9"/>
<path d="M${-h + r * 0.9 + 4} ${-r + 9}h${l - r * 1.8 - 8}" stroke="${v('cream')}" stroke-width="2" opacity=".6"/>
<path d="M${-h} 0a${r} ${r} 0 0 1 ${r} ${-r}h4v${r * 2}h-4a${r} ${r} 0 0 1 ${-r} ${-r}Z" fill="${v('brass')}"/>
<path d="M${h} 0a${r} ${r} 0 0 0 ${-r} ${-r}h-4v${r * 2}h4a${r} ${r} 0 0 0 ${r} ${-r}Z" fill="${v('brass')}"/>
<path d="M${-h + 4} ${-r * 0.45}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.6} ${-r * 0.35}" stroke="${v('brassHi')}" stroke-width="2" fill="none" stroke-linecap="round"/>
${band ? `<rect x="-5" y="${-r - 2}" width="10" height="${r * 2 + 4}" rx="2" fill="${v('ink')}"/><circle cx="0" cy="0" r="2.4" fill="${v('lamp')}"/>` : ''}
<path d="M${-h + r} ${-r + 3}h${l - r * 2}" stroke="${v('glassHi')}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
${label ? `<text x="0" y="${r + 14}" text-anchor="middle" font-family="'Reddit Mono', monospace" font-size="9" fill="${v('ink2')}">${label}</text>` : ''}
</g>`;
}

/** A laptop on a console, bottom center at x,y. */
function laptop(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-120 0h240l-14 -18h-212Z" fill="${v('enamel2')}"/>
<rect x="-112" y="-158" width="224" height="140" rx="10" fill="${v('enamel')}"/>
<rect x="-102" y="-148" width="204" height="120" rx="5" fill="${v('screen')}"/>
<rect x="-94" y="-140" width="96" height="10" rx="3" fill="${v('screenHi')}"/>
<rect x="-94" y="-122" width="188" height="26" rx="5" fill="${v('screenHi')}"/>
<rect x="-86" y="-114" width="28" height="10" rx="3" fill="${v('coral')}"/>
<rect x="-52" y="-114" width="86" height="4" rx="2" fill="${v('glass')}" opacity=".9"/>
<rect x="-52" y="-106" width="56" height="4" rx="2" fill="${v('ink2')}" opacity=".6"/>
<rect x="-94" y="-88" width="188" height="8" rx="4" fill="${v('screenHi')}"/>
<rect x="-94" y="-88" width="124" height="8" rx="4" fill="${v('glass')}"/>
<rect x="-94" y="-72" width="60" height="22" rx="4" fill="${v('screenHi')}"/>
<rect x="-28" y="-72" width="60" height="22" rx="4" fill="${v('screenHi')}"/>
<rect x="38" y="-72" width="56" height="22" rx="4" fill="${v('screenHi')}"/>
<path d="M-112 -18h224" stroke="${v('brass')}" stroke-width="3"/>
<path d="M-20 -6h40" stroke="${v('ink2')}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
</g>`;
}

/** A phone in a brass cradle, bottom center at x,y. */
function phone(x, y, s = 1, { notch = 'pill' } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-54 0h108l-8 -26h-92Z" fill="${v('brass')}"/>
<path d="M-46 -26h92" stroke="${v('brassHi')}" stroke-width="2"/>
<rect x="-38" y="-176" width="76" height="160" rx="14" fill="${v('ink')}"/>
<rect x="-32" y="-168" width="64" height="144" rx="9" fill="${v('screen')}"/>
${notch === 'pill' ? `<rect x="-10" y="-164" width="20" height="5" rx="2.5" fill="${v('ink')}"/>` : `<circle cx="0" cy="-161" r="3" fill="${v('ink')}"/>`}
<rect x="-24" y="-148" width="48" height="48" rx="6" fill="${v('screenHi')}"/>
<path d="M-18 -110l12 -16 8 10 6 -6 12 12Z" fill="${v('glass')}" opacity=".8"/>
<circle cx="10" cy="-136" r="5" fill="${v('lamp')}"/>
<rect x="-24" y="-92" width="48" height="6" rx="3" fill="${v('screenHi')}"/>
<rect x="-24" y="-92" width="30" height="6" rx="3" fill="${v('coral')}"/>
<rect x="-24" y="-78" width="48" height="18" rx="5" fill="${v('glass')}" opacity=".85"/>
<rect x="-24" y="-54" width="48" height="18" rx="5" fill="${v('screenHi')}"/>
</g>`;
}

/** A desktop monitor on a console, bottom center at x,y. */
function desktop(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-70 0h140l-10 -14h-120Z" fill="${v('enamel2')}"/>
<path d="M-14 -14h28l-6 -30h-16Z" fill="${v('brass')}"/>
<rect x="-110" y="-176" width="220" height="134" rx="10" fill="${v('enamel')}"/>
<rect x="-100" y="-166" width="200" height="114" rx="5" fill="${v('screen')}"/>
<rect x="-92" y="-158" width="56" height="98" rx="4" fill="${v('screenHi')}"/>
<rect x="-28" y="-158" width="120" height="44" rx="4" fill="${v('screenHi')}"/>
<path d="M-20 -122l14 -18 10 12 8 -8 16 14Z" fill="${v('glass')}" opacity=".8"/>
<rect x="-28" y="-106" width="120" height="6" rx="3" fill="${v('glass')}"/>
<rect x="-28" y="-94" width="80" height="6" rx="3" fill="${v('ink2')}" opacity=".5"/>
<rect x="-28" y="-80" width="44" height="16" rx="4" fill="${v('coral')}"/>
</g>`;
}

/** A pressure gauge, center x,y radius r. The needle has class tb-needle. */
export function gauge(x, y, r = 34, { angle = -40, id = 'g' } = {}) {
  const ticks = Array.from({ length: 9 }, (_, i) => {
    const a = ((-120 + i * 30) * Math.PI) / 180;
    const r1 = r - 6, r2 = r - (i % 2 ? 10 : 13);
    return `<path d="M${(x + Math.sin(a) * r1).toFixed(1)} ${(y - Math.cos(a) * r1).toFixed(1)}L${(x + Math.sin(a) * r2).toFixed(1)} ${(y - Math.cos(a) * r2).toFixed(1)}" stroke="${v('ink')}" stroke-width="${i % 2 ? 1.2 : 2}"/>`;
  }).join('');
  return `<g class="tb-gauge" data-gauge="${id}">
<circle cx="${x}" cy="${y}" r="${r + 5}" fill="${v('brass')}"/>
<circle cx="${x - 2}" cy="${y - 2}" r="${r + 2}" fill="none" stroke="${v('brassHi')}" stroke-width="1.5" opacity=".8"/>
<circle cx="${x}" cy="${y}" r="${r}" fill="${v('cream')}"/>
<path d="M${x + Math.sin((60 * Math.PI) / 180) * (r - 8)} ${y - Math.cos((60 * Math.PI) / 180) * (r - 8)}A${r - 8} ${r - 8} 0 0 1 ${x + Math.sin((120 * Math.PI) / 180) * (r - 8)} ${y - Math.cos((120 * Math.PI) / 180) * (r - 8)}" fill="none" stroke="${v('coral')}" stroke-width="4"/>
${ticks}
<g class="tb-needle" style="transform-origin:${x}px ${y}px;transform:rotate(${angle}deg)"><path d="M${x - 2.5} ${y}L${x} ${y - r + 9}L${x + 2.5} ${y}Z" fill="${v('coral2')}"/></g>
<circle cx="${x}" cy="${y}" r="4.5" fill="${v('ink')}"/>
</g>`;
}

/** Finn the finch as the dispatch clerk, in a 240 by 250 box. */
export function finnShapes({ wave = false } = {}) {
  return `<g class="tb-finn">
<ellipse cx="120" cy="238" rx="66" ry="8" fill="${v('shadow')}"/>
<path d="M98 214v20M92 236h12M140 214v20M134 236h12" stroke="${v('beak')}" stroke-width="5" stroke-linecap="round"/>
<path d="M58 150c-22 4-40 14-52 26 14 2 26 0 36-4-8 10-12 20-12 30 18-8 32-22 40-38Z" fill="${v('coral2')}"/>
<path d="M120 96c44 0 72 30 72 68s-30 58-72 58-72-22-72-58 28-68 72-68Z" fill="${v('coral')}"/>
<path d="M140 120c30 6 44 30 40 56-4 26-24 40-48 42-22-6-30-28-28-52 2-24 14-42 36-46Z" fill="${v('cream')}"/>
<path d="M96 132l34 18v54l-34-14Z" fill="${v('enamel2')}"/>
<path d="M96 132l34 18" stroke="${v('brass')}" stroke-width="3"/>
<circle cx="112" cy="158" r="3" fill="${v('brass')}"/>
<circle cx="112" cy="174" r="3" fill="${v('brass')}"/>
<path d="M120 22c38 0 62 26 62 58s-26 54-62 54-62-22-62-54 24-58 62-58Z" fill="${v('coral')}"/>
<path d="M150 46c18 6 28 22 28 38" stroke="${v('coral2')}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
<path d="M76 34c2-14 20-24 44-24s42 10 44 24l-4 14H80Z" fill="${v('enamel')}"/>
<path d="M78 46h84" stroke="${v('brass')}" stroke-width="6" stroke-linecap="round"/>
<rect x="112" y="20" width="16" height="14" rx="3" fill="${v('brass')}"/>
<path d="M115 27h10" stroke="${v('brassHi')}" stroke-width="2"/>
<path d="M162 44c14-2 26 2 32 10-10 4-22 4-32 0Z" fill="${v('enamel2')}"/>
<circle cx="142" cy="78" r="9" fill="#1c2427"/>
<circle cx="145" cy="75" r="3" fill="#fff"/>
<path d="M130 64c6-4 14-4 20 0" stroke="#1c2427" stroke-width="3" stroke-linecap="round" fill="none"/>
<path d="M166 84c14 0 26 6 30 14-8 6-20 8-30 6Z" fill="${v('beak')}"/>
<path d="M166 94h26" stroke="${v('brass2')}" stroke-width="2"/>
<circle cx="150" cy="100" r="7" fill="${v('coral2')}" opacity=".45"/>
${wave
    ? '<path d="M182 140c20-14 30-34 32-56" stroke="var(--tb-coral2)" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M206 72l10-14M214 80l14-8M212 90l16 0" stroke="var(--tb-coral2)" stroke-width="6" stroke-linecap="round"/>'
    : `<path d="M70 150c10-24 34-34 56-28 18 6 26 24 20 40-14 12-40 12-60 4-12-4-18-8-16-16Z" fill="${v('coral2')}"/>`}
<g transform="translate(150 150) rotate(-8)"><rect x="0" y="0" width="58" height="40" rx="3" fill="${v('card')}" stroke="${v('ink2')}" stroke-width="1.5"/><path d="M0 8h58" stroke="${v('coral')}" stroke-width="3"/>${[0, 1, 2].map((i) => `<rect x="6" y="${14 + i * 8}" width="${[40, 30, 36][i]}" height="3" rx="1.5" fill="${v('ink2')}" opacity=".6"/>`).join('')}${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${6 + i * 9.2}" cy="37" r="1.4" fill="${v('ink2')}"/>`).join('')}</g>
</g>`;
}

export const finnSVG = (o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 250" width="240" height="250"${o.alt ? ` role="img" aria-label="${o.alt}"` : ' aria-hidden="true"'} class="tb-finn-svg">${finnShapes(o)}</svg>`;

// ---------- Hero ----------

const TUBE = 'M150 300 C150 170 250 130 360 130 C470 130 570 170 570 300';
const bez = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
/** Point on the hero tube, t from 0 to 1. */
const onTube = (t) => (t <= 0.5 ? [bez(t * 2, 150, 150, 250, 360), bez(t * 2, 300, 170, 130, 130)] : [bez(t * 2 - 1, 360, 470, 570, 570), bez(t * 2 - 1, 130, 130, 170, 300)]);

/** The hero scene: two stations, the tube, capsules, a gauge and Finn. */
export function heroSVG(alt) {
  const lamps = [0.12, 0.27, 0.73, 0.88];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540" width="720" height="540" role="img" aria-label="${alt}" class="tb-hero-svg">
<defs>${grain('tbg-h')}<path id="tb-hero-tube" d="${TUBE}"/></defs>
<ellipse cx="360" cy="506" rx="340" ry="22" fill="${v('shadow')}"/>
<rect x="20" y="440" width="680" height="64" rx="10" fill="${v('enamel2')}"/>
<rect x="20" y="440" width="680" height="64" rx="10" fill="url(#tbg-h)"/>
<rect x="20" y="436" width="680" height="12" rx="6" fill="${v('brass')}"/>
<path d="M30 438h660" stroke="${v('brassHi')}" stroke-width="2" opacity=".8"/>
${[60, 200, 520, 660].map((x) => rivet(x, 472)).join('')}
<path d="M90 300v-6h120v6" fill="none"/>
<rect x="96" y="292" width="108" height="20" rx="4" fill="${v('brass')}"/><path d="M100 296h100" stroke="${v('brassHi')}" stroke-width="2"/>
<rect x="516" y="292" width="108" height="20" rx="4" fill="${v('brass')}"/><path d="M520 296h100" stroke="${v('brassHi')}" stroke-width="2"/>
${tube(TUBE, 34)}
<g class="tb-lamps">${lamps.map((t, i) => {
    const [x, y] = onTube(t);
    return `<path d="M${x.toFixed(1)} ${(y - 18).toFixed(1)}v-8" stroke="${v('brass2')}" stroke-width="2"/><circle class="tb-lamp" style="--i:${i}" cx="${x.toFixed(1)}" cy="${(y - 30).toFixed(1)}" r="5" fill="${v('lamp')}"/>`;
  }).join('')}</g>
<g class="tb-flight">
<g class="tb-cap tb-cap-a">${capsule(58, 12)}<animateMotion dur="5.2s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear"><mpath href="#tb-hero-tube"/></animateMotion></g>
<g class="tb-cap tb-cap-b">${capsule(44, 10, { band: true })}<animateMotion dur="5.2s" begin="-2.6s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear"><mpath href="#tb-hero-tube"/></animateMotion></g>
</g>
<path d="M330 112h60v36h-60Z" fill="${v('brass')}"/><path d="M334 118h52" stroke="${v('brassHi')}" stroke-width="2"/>
${rivet(340, 140, 2.6)}${rivet(380, 140, 2.6)}
<g transform="translate(296 -6) scale(.52)">${finnShapes()}</g>
${laptop(150, 440, 0.96)}
${phone(570, 440, 0.96)}
${gauge(360, 386, 38, { id: 'hero' })}
<rect x="318" y="430" width="84" height="8" rx="3" fill="${v('ink')}" opacity=".7"/>
</svg>`;
}

// ---------- Spot illustrations (640 by 400) ----------

const frame = (alt, body, cls = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400"${alt ? ` role="img" aria-label="${alt}"` : ' aria-hidden="true"'} class="tb-spot ${cls}">${body}</svg>`;

const floor = (id) => `<defs>${grain(id)}</defs><ellipse cx="320" cy="372" rx="290" ry="16" fill="${v('shadow')}"/><rect x="40" y="330" width="560" height="36" rx="8" fill="${v('enamel2')}"/><rect x="40" y="330" width="560" height="36" rx="8" fill="url(#${id})"/><rect x="40" y="326" width="560" height="9" rx="4" fill="${v('brass')}"/>`;

/** Two stations of any kind joined by a tube. kinds: laptop, phone, desktop. */
export function stationsSVG(alt, a = 'phone', b = 'desktop', id = 's') {
  const put = (k, x) => (k === 'laptop' ? laptop(x, 330, 0.72) : k === 'desktop' ? desktop(x, 330, 0.78) : phone(x, 330, 0.84, { notch: x > 320 ? 'dot' : 'pill' }));
  const d = 'M150 200 C150 70 230 50 320 50 C410 50 490 70 490 200';
  return frame(alt, `${floor(`tbg-${id}`)}<defs><path id="tbp-${id}" d="${d}"/></defs>
${tube(d, 26)}
<g transform="translate(320 50)">${capsule(52, 11)}</g>
<g transform="translate(206 84) rotate(-38)">${capsule(40, 9, { band: true })}</g>
${put(a, 150)}${put(b, 490)}`, 'tb-spot-stations');
}

/** The sealed capsule with two locks. */
export function sealedSVG(alt) {
  return frame(alt, `${floor('tbg-sealed')}
<g transform="translate(320 200) rotate(-6)">
<rect x="-210" y="-70" width="420" height="140" rx="70" fill="${v('glassSoft')}" stroke="${v('glass')}" stroke-width="5"/>
<rect x="-150" y="-46" width="300" height="92" rx="10" fill="${v('coral')}"/>
<rect x="-136" y="-34" width="120" height="68" rx="6" fill="${v('cream')}"/>
<path d="M-124 -16h96M-124 0h80M-124 16h88" stroke="${v('ink2')}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
<rect x="0" y="-34" width="56" height="68" rx="6" fill="${v('cream')}" opacity=".9"/><path d="M8 20l14 -22 10 14 6 -8 12 16Z" fill="${v('glass')}"/>
<rect x="70" y="-34" width="66" height="68" rx="6" fill="${v('cream')}" opacity=".9"/><path d="M84 -20h38M84 -6h30" stroke="${v('coral2')}" stroke-width="5" stroke-linecap="round"/>
<path d="M-210 0a70 70 0 0 1 70 -70h14v140h-14a70 70 0 0 1 -70 -70Z" fill="${v('brass')}"/>
<path d="M210 0a70 70 0 0 0 -70 -70h-14v140h14a70 70 0 0 0 70 -70Z" fill="${v('brass')}"/>
<path d="M-190 -30a50 50 0 0 1 30 -26" stroke="${v('brassHi')}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-140 -62h280" stroke="${v('glassHi')}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<rect x="-24" y="-82" width="48" height="164" rx="8" fill="${v('ink')}"/>
<path d="M-24 -50h48M-24 50h48" stroke="${v('brass')}" stroke-width="3"/>
<g transform="translate(0 0)"><rect x="-15" y="-10" width="30" height="24" rx="4" fill="${v('lamp')}"/><path d="M-9 -10v-8a9 9 0 0 1 18 0v8" stroke="${v('lamp')}" stroke-width="5" fill="none"/><circle cx="0" cy="2" r="3.5" fill="${v('ink')}"/></g>
</g>
<g transform="translate(110 96)"><circle r="34" fill="${v('card')}" stroke="${v('brass')}" stroke-width="4"/><rect x="-13" y="-6" width="26" height="22" rx="4" fill="${v('glass')}"/><path d="M-8 -6v-6a8 8 0 0 1 16 0v6" stroke="${v('glass')}" stroke-width="4.5" fill="none"/><text y="30" dy="22" text-anchor="middle" font-family="'Michroma', sans-serif" font-size="11" fill="${v('ink2')}">DTLS</text></g>
<g transform="translate(540 300)"><circle r="30" fill="${v('card')}" stroke="${v('brass')}" stroke-width="4"/><path d="M-12 4a12 12 0 1 1 10 -12l14 0 0 8-4 0 0 6-6 0 0 -6" fill="none" stroke="${v('coral2')}" stroke-width="4" stroke-linejoin="round"/></g>`, 'tb-spot-sealed');
}

/** A long train of capsules: any size. */
export function trainSVG(alt) {
  const d = 'M30 230 C180 230 200 120 320 120 C440 120 460 230 610 230';
  return frame(alt, `${floor('tbg-train')}<defs><path id="tbp-train" d="${d}"/></defs>${tube(d, 30)}
${[[88, 228, 6], [168, 204, -24], [244, 140, -30], [320, 120, 0], [396, 140, 30], [472, 204, 24], [552, 228, -6]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})">${capsule(54, 11, { band: i === 3 })}</g>`).join('')}
<g transform="translate(320 290)"><rect x="-110" y="-22" width="220" height="44" rx="8" fill="${v('card')}" stroke="${v('line')}" stroke-width="2"/><text x="0" y="7" text-anchor="middle" font-family="'Reddit Mono', monospace" font-size="18" fill="${v('ink')}">64 KiB x 800,000</text></g>`, 'tb-spot-train');
}

/** A rack of capsules standing in sockets: a whole folder. */
export function rackSVG(alt) {
  const sockets = Array.from({ length: 12 }, (_, i) => [100 + (i % 6) * 88, 150 + Math.floor(i / 6) * 100]);
  return frame(alt, `${floor('tbg-rack')}
<rect x="60" y="60" width="520" height="250" rx="14" fill="${v('enamel')}"/>
<rect x="60" y="60" width="520" height="18" rx="9" fill="${v('brass')}"/>
<rect x="80" y="40" width="200" height="34" rx="6" fill="${v('card')}" stroke="${v('brass')}" stroke-width="3"/>
<path d="M96 52h40l8 8h120" stroke="${v('coral2')}" stroke-width="4" fill="none" stroke-linecap="round"/>
${sockets.map(([x, y], i) => `<g transform="translate(${x} ${y})"><rect x="-30" y="-46" width="60" height="92" rx="8" fill="${v('enamel2')}"/><g transform="rotate(-90)">${capsule(70, 14, { band: i === 4 })}</g></g>`).join('')}
${[80, 560].map((x) => rivet(x, 290, 4)).join('')}`, 'tb-spot-rack');
}

/** Finn looking into an empty tube: the 404 page. */
export function lostSVG(alt) {
  const d = 'M40 180 C200 180 240 260 360 260 C470 260 520 200 600 200';
  return frame(alt, `${floor('tbg-lost')}${tube(d, 34)}
<path d="M560 160 l70 -50" stroke="${v('glass')}" stroke-width="38" stroke-linecap="round" opacity=".5"/>
<circle cx="600" cy="200" r="22" fill="${v('paper2')}" stroke="${v('brass')}" stroke-width="6"/>
<text x="320" y="130" text-anchor="middle" font-family="'Young Serif', serif" font-size="96" fill="${v('brass')}" opacity=".35">404</text>
<g transform="translate(110 122) scale(.86)">${finnShapes()}</g>
<g transform="translate(470 300) rotate(-16)" opacity=".9"><path d="M-34 -6h68" stroke="${v('ink2')}" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round"/></g>`, 'tb-spot-lost');
}

/** Small capsule + station mark used on guide cards and the guides index. */
export const ART_FOR = {
  'phone-to-pc': (alt) => stationsSVG(alt, 'phone', 'desktop', 'pp'),
  'sync-twins': (alt) => stationsSVG(alt, 'laptop', 'desktop', 'pc'),
  'android-iphone': (alt) => stationsSVG(alt, 'phone', 'phone', 'ai'),
  'folder-flock': (alt) => rackSVG(alt),
  'fingerprint-match': (alt) => sealedSVG(alt),
  'big-file': (alt) => trainSVG(alt),
};

/** Open Graph card, 1200 by 630, painted with fixed colors. */
export function ogSVG({ title, kicker, sub = '', theme = 'light', font = "'Young Serif', Georgia, serif" }) {
  const lines = wrap(title, 22);
  const scene = heroSVG('').replace(/<animateMotion[\s\S]*?<\/animateMotion>/g, '').replace('class="tb-cap tb-cap-a"', 'class="tb-cap tb-cap-a" transform="translate(268 92) rotate(-24)"').replace('class="tb-cap tb-cap-b"', 'class="tb-cap tb-cap-b" transform="translate(452 92) rotate(24)"');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<rect width="1200" height="630" fill="${v('paper')}"/>
<rect x="0" y="596" width="1200" height="34" fill="${v('enamel2')}"/><rect x="0" y="590" width="1200" height="8" fill="${v('brass')}"/>
<text x="70" y="110" font-family="'Michroma', 'Segoe UI', sans-serif" font-size="20" letter-spacing="4" fill="${v('brass2')}">${kicker.toUpperCase()}</text>
${lines.map((l, i) => `<text x="68" y="${200 + i * 74}" font-family="${font}" font-size="64" fill="${v('ink')}">${l}</text>`).join('')}
<text x="70" y="${210 + lines.length * 74}" font-family="'Albert Sans', 'Segoe UI', sans-serif" font-size="26" fill="${v('ink2')}">${sub}</text>
<g transform="translate(640 70) scale(.78)">${scene.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>
<text x="70" y="560" font-family="'Young Serif', Georgia, serif" font-size="34" fill="${v('coral2')}">filefinch</text>
</svg>`;
  return paint(svg, theme);
}

function wrap(text, n) {
  if (/[\u3000-\u9fff]/.test(text)) {
    // Japanese has no spaces: wrap on word boundaries so no word is cut in two.
    const out = [''];
    for (const { segment } of new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)) {
      if (out[out.length - 1].length + segment.length > 11 && !/^[、。]$/.test(segment)) out.push(segment);
      else out[out.length - 1] += segment;
    }
    return out.slice(0, 4);
  }
  const words = text.split(' ');
  const out = [''];
  for (const w of words) {
    if ((out[out.length - 1] + ' ' + w).trim().length > n) out.push(w);
    else out[out.length - 1] = (out[out.length - 1] + ' ' + w).trim();
  }
  return out.slice(0, 4);
}

let uid = 0;
/** Makes the ids inside one inlined drawing unique on its page. */
export function uniq(svg) {
  const n = ++uid;
  return svg.replace(/\bid="([^"]+)"/g, `id="$1-u${n}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-u${n})`).replace(/href="#([^"]+)"/g, `href="#$1-u${n}"`);
}
