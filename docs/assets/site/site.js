// Shared behavior of the filefinch site, built with Voodoo.js
// (https://kwy404.github.io/Voodoo.js/). Voodoo is loaded with data-manual:
// this module registers the dispatch counter and the word slip as scope
// factories, adds the language menu directive, and then calls V.start().
// Pages declare their behavior in HTML: v-data, @click, :class, v-show and
// v-text.

const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const $ = (id) => document.getElementById(id);

/** The dispatch counter: a listbox, a direction radio group, a seal switch and a simulated send. */
function ffDemo(S) {
  return {
    S, item: 0, active: 0, open: false, dir: 0, sealed: false, phase: 'idle', pct: 0, needle: -120,
    toggle() {
      if (this.open) this.close(true);
      else this.openList();
    },
    openList() {
      this.active = this.item;
      this.open = true;
      requestAnimationFrame(() => $('dm-list')?.focus());
    },
    close(focusButton) {
      if (!this.open) return;
      this.open = false;
      if (focusButton) $('dm-what')?.focus();
    },
    pick(i) {
      this.item = i;
      this.active = i;
      this.close(true);
    },
    btnKey(e) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        this.openList();
      }
    },
    listKey(e) {
      const last = this.S.items.length - 1;
      const keys = { ArrowDown: Math.min(last, this.active + 1), ArrowUp: Math.max(0, this.active - 1), Home: 0, End: last };
      if (e.key in keys) {
        e.preventDefault();
        this.active = keys[e.key];
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.pick(this.active);
      } else if (e.key === 'Tab') {
        this.pick(this.active);
      } else if (e.key.length === 1 && /\S/.test(e.key)) {
        // Type ahead: the next option that starts with the typed letter.
        const n = this.S.items.length;
        for (let k = 1; k <= n; k++) {
          const i = (this.active + k) % n;
          if (this.S.items[i].toLowerCase().startsWith(e.key.toLowerCase())) {
            this.active = i;
            break;
          }
        }
      }
    },
    setDir(i) {
      if (this.phase === 'flying') return;
      this.dir = i;
      if (this.phase === 'done') this.reset();
    },
    dirKey(e) {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      this.setDir(this.dir ? 0 : 1);
      const group = e.target.closest('[role=radiogroup]');
      requestAnimationFrame(() => group?.children[this.dir]?.focus());
    },
    send() {
      if (this.phase === 'flying') return;
      this.close(false);
      this.phase = 'flying';
      this.pct = 0;
      const finish = () => {
        this.pct = 100;
        this.needle = 60;
        this.phase = 'done';
      };
      if (reduced) return finish();
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / 2400);
        this.pct = Math.round(t * 100);
        this.needle = -120 + 200 * Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.5) + (t < 1 ? Math.sin(now / 60) * 6 : 0);
        if (t < 1) requestAnimationFrame(tick);
        else finish();
      };
      requestAnimationFrame(tick);
    },
    reset() {
      this.phase = 'idle';
      this.pct = 0;
      this.needle = -120;
    },
  };
}

/** The six word slip: four letters of a word lock it, as in the app. */
function ffPunch(words) {
  return {
    words, typed: '',
    tokens() {
      return this.typed.toLowerCase().trim().split(/\s+/).filter(Boolean);
    },
    hit(i, k) {
      const t = this.tokens()[i] || '';
      return t.length > k && this.words[i].startsWith(t.slice(0, k + 1));
    },
    locked(i) {
      const t = this.tokens()[i] || '';
      const w = this.words[i];
      return t.length >= Math.min(4, w.length) && t.length <= w.length && w.startsWith(t);
    },
    state(i) {
      const t = this.tokens()[i];
      if (!t) return '';
      if (this.locked(i)) return 'is-locked';
      return this.words[i].startsWith(t) ? '' : 'is-wrong';
    },
    count() {
      return this.words.filter((_, i) => this.locked(i)).length;
    },
  };
}

function boot() {
  const V = window.V;
  if (!V) return;
  Object.assign(V.config.globals, { ffDemo, ffPunch, REDUCED_MOTION: reduced });
  // Language menu: arrow keys move between the languages, and the choice is
  // remembered so the English home does not send the visitor away again.
  V.directive('langmenu', {
    mounted(el) {
      const btn = el.querySelector('button');
      const links = () => [...el.querySelectorAll('a')];
      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        if (btn.getAttribute('aria-expanded') !== 'true') btn.click();
        requestAnimationFrame(() => (e.key === 'ArrowUp' ? links().at(-1) : links()[0])?.focus());
      });
      el.addEventListener('keydown', (e) => {
        const list = links();
        const i = list.indexOf(document.activeElement);
        if (i < 0) return;
        const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        list[(next + list.length) % list.length].focus();
      });
      el.addEventListener('click', (e) => {
        const a = e.target.closest('a[data-lang]');
        if (!a) return;
        try {
          localStorage.setItem('filefinch:lang', a.dataset.lang);
        } catch {
          // storage blocked: the link still works
        }
      });
    },
  });
  V.start();
}

// Light and dark lever. The choice lives in data-theme on <html> and in
// localStorage under voodoo:theme (shared with the app); without a choice the
// page follows the OS. An inline script in <head> applies it before paint.
function setupTheme() {
  const root = document.documentElement;
  const media = window.matchMedia?.('(prefers-color-scheme: light)');
  const levers = document.querySelectorAll('.tb-lever');
  const current = () => {
    const t = root.getAttribute('data-theme');
    return t === 'light' || t === 'dark' ? t : media?.matches ? 'light' : 'dark';
  };
  const paint = () => {
    const theme = current();
    root.style.colorScheme = `only ${theme}`;
    for (const l of levers) l.setAttribute('aria-checked', String(theme === 'dark'));
  };
  for (const l of levers) {
    l.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('voodoo:theme', next);
      } catch {
        // storage is blocked: the choice lasts for this page view
      }
      paint();
    });
  }
  media?.addEventListener?.('change', paint);
  paint();
}
setupTheme();

// Tabs: arrow keys, Home and End move between the tabs and select them.
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest?.('[role=tab]');
  if (!tab) return;
  const tabs = [...tab.parentElement.querySelectorAll('[role=tab]')];
  const i = tabs.indexOf(tab);
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const t = tabs[(next + tabs.length) % tabs.length];
  t.focus();
  t.click();
});

// Close the mobile menu after following a link in it.
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('.tb-nav a');
  if (!a) return;
  const nav = document.getElementById('tb-nav');
  if (nav?.classList.contains('is-open')) document.querySelector('.tb-menu-btn')?.click();
});

// Voodoo is a deferred classic script and this module runs after it, but
// wait for it anyway in case the CDN is slow.
if (window.V) boot();
else window.addEventListener('load', boot, { once: true });
