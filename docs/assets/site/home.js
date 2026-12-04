// Motion of the filefinch home page, in small vanilla JavaScript: sections
// rise in as they scroll into view, the privacy gauges swing to their value
// while the numbers count up, and the station dial follows the section in
// view. Under prefers-reduced-motion everything shows its final state and
// the capsules in the hero tube stand still.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function countUp(el) {
  const end = Number(el.dataset.count);
  const fmt = (n) => Math.round(n).toLocaleString(el.dataset.locale || 'en-US');
  if (reduced || !end) {
    el.textContent = fmt(end);
    return;
  }
  const t0 = performance.now();
  const frame = (now) => {
    const t = clamp((now - t0) / 1400);
    el.textContent = fmt(end * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(frame);
  };
  el.textContent = fmt(0);
  requestAnimationFrame(frame);
}

function reveals() {
  const show = (el) => {
    el.classList.add('is-in');
    const needle = el.querySelector('.tb-needle[data-angle]');
    if (needle) needle.style.transform = `rotate(${needle.dataset.angle}deg)`;
    const num = el.querySelector('[data-count]');
    if (num) countUp(num);
  };
  const items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return items.forEach(show);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      show(e.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => io.observe(el));
}

function dial() {
  const nav = document.querySelector('.tb-dial');
  if (!nav || !('IntersectionObserver' in window)) return;
  const links = [...nav.querySelectorAll('a[data-dial]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const seen = new Map();
  const update = () => {
    let best = -1;
    let top = Infinity;
    sections.forEach((s, i) => {
      const r = seen.get(s);
      if (r && r.top < top) {
        top = r.top;
        best = i;
      }
    });
    links.forEach((a, i) => (i === best ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    nav.style.setProperty('--dial', String(Math.max(0, best)));
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) seen.set(e.target, e.boundingClientRect);
      else seen.delete(e.target);
    }
    update();
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((s) => s && io.observe(s));
}

function stillHero() {
  if (!reduced) return;
  for (const svg of document.querySelectorAll('.tb-hero-svg')) {
    svg.pauseAnimations?.();
    svg.setCurrentTime?.(1.2);
  }
}

reveals();
dial();
stillHero();
