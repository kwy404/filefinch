// Every icon on the site comes from glyphfox (https://kwy404.github.io/glyphfox/),
// a dev dependency of the site build. The icons are inlined once per page as
// an SVG sprite of <symbol>s, so pages make no icon requests.
import { toSvg } from 'glyphfox';

export const GLYPHS = ['send', 'lock', 'globe', 'sun', 'moon', 'menu', 'copy', 'check', 'arrow-right', 'brand-github', 'brand-linkedin', 'x', 'link', 'external-link', 'folder', 'laptop', 'key', 'shield', 'fingerprint', 'qr-code', 'refresh', 'download', 'cloud', 'eye', 'library', 'clipboard', 'monitor', 'smartphone', 'rotate-ccw', 'route', 'chevron-down', 'gauge', 'user', 'package', 'bird', 'infinity', 'wifi-off', 'book-open'];

/** The sprite: one hidden SVG with a symbol per icon, ids "g-<name>". */
export function sprite() {
  const symbols = GLYPHS.map((n) => {
    const svg = toSvg(n, { size: 24 });
    const inner = svg.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*class="[^"]*"/g, '');
    return `<symbol id="g-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`;
  });
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${symbols.join('')}</svg>`;
}

/** An icon from the sprite. */
export const g = (name, cls = '') => `<svg class="tb-ic${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false"><use href="#g-${name}"/></svg>`;
