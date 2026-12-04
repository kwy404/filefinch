// Custom dropdowns for the app's <select> fields. The native select stays in the page, hidden,
// as the source of truth: the rest of the app keeps reading and writing select.value and
// listening for "change". A button and a listbox draw it instead, with the keyboard model of
// a select-only combobox: arrows, Home, End, type to find, Enter or Space to pick, Escape to
// close, Tab to leave.

let seq = 0;

/** Replaces every select.select under root with a custom listbox. Safe to call twice. */
export function enhanceSelects(root = document) {
  for (const select of root.querySelectorAll('select.select:not([data-ff-listbox])')) enhance(select);
}

function enhance(select) {
  const id = select.id || `ff-sel-${++seq}`;
  select.dataset.ffListbox = '1';
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.classList.add('ff-native');

  const wrap = document.createElement('div');
  wrap.className = 'ff-select';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ff-select-btn';
  btn.id = `${id}-btn`;
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  const text = document.createElement('span');
  text.className = 'ff-select-text';
  const chev = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  chev.setAttribute('viewBox', '0 0 24 24');
  chev.setAttribute('aria-hidden', 'true');
  chev.classList.add('ff-select-chev');
  chev.innerHTML = '<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  btn.append(text, chev);
  const list = document.createElement('ul');
  list.className = 'ff-select-list';
  list.id = `${id}-list`;
  list.setAttribute('role', 'listbox');
  list.tabIndex = -1;
  list.hidden = true;
  btn.setAttribute('aria-controls', list.id);
  select.after(wrap);
  wrap.append(select, btn, list);

  // The visible label of the field now names the button.
  const label = select.id && document.querySelector(`label[for="${select.id}"]`);
  if (label) {
    label.id ||= `${id}-label`;
    label.htmlFor = btn.id;
    btn.setAttribute('aria-labelledby', `${label.id} ${btn.id}`);
    list.setAttribute('aria-labelledby', label.id);
  }

  let active = 0;
  let typed = '';
  let typedAt = 0;
  const options = () => [...select.options];

  function render() {
    const opts = options();
    text.textContent = opts[select.selectedIndex]?.textContent ?? '';
    list.replaceChildren(
      ...opts.map((o, i) => {
        const li = document.createElement('li');
        li.id = `${id}-opt-${i}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(i === select.selectedIndex));
        li.className = 'ff-select-opt' + (i === active && !list.hidden ? ' is-active' : '');
        li.textContent = o.textContent;
        li.addEventListener('mousedown', (e) => e.preventDefault());
        li.addEventListener('click', () => pick(i));
        li.addEventListener('mousemove', () => setActive(i));
        return li;
      }),
    );
    if (!list.hidden) list.setAttribute('aria-activedescendant', `${id}-opt-${active}`);
  }

  function setActive(i) {
    active = Math.max(0, Math.min(options().length - 1, i));
    for (const li of list.children) li.classList.toggle('is-active', li.id === `${id}-opt-${active}`);
    list.setAttribute('aria-activedescendant', `${id}-opt-${active}`);
    list.children[active]?.scrollIntoView({ block: 'nearest' });
  }

  function open() {
    if (!list.hidden) return;
    active = Math.max(0, select.selectedIndex);
    list.hidden = false;
    wrap.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    render();
    setActive(active);
    list.focus();
  }

  function close(focusButton = true) {
    if (list.hidden) return;
    list.hidden = true;
    wrap.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    list.removeAttribute('aria-activedescendant');
    if (focusButton) btn.focus();
  }

  function pick(i) {
    const changed = i !== select.selectedIndex;
    select.selectedIndex = i;
    close();
    render();
    if (changed) {
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function find(key) {
    const now = Date.now();
    typed = now - typedAt > 700 ? key : typed + key;
    typedAt = now;
    const opts = options();
    const start = typed.length === 1 ? active + 1 : active;
    for (let k = 0; k < opts.length; k++) {
      const i = (start + k) % opts.length;
      if (opts[i].textContent.trim().toLowerCase().startsWith(typed.toLowerCase())) return i;
    }
    return -1;
  }

  btn.addEventListener('click', () => (list.hidden ? open() : close()));
  btn.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      open();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const i = find(e.key);
      if (i >= 0) pick(i);
      btn.focus();
    }
  });
  list.addEventListener('keydown', (e) => {
    const last = options().length - 1;
    const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: last, PageDown: active + 5, PageUp: active - 5 };
    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(active);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === 'Tab') {
      close(false);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const i = find(e.key);
      if (i >= 0) setActive(i);
    }
  });
  list.addEventListener('blur', () => setTimeout(() => {
    if (!wrap.contains(document.activeElement)) close(false);
  }));
  document.addEventListener('pointerdown', (e) => {
    if (!wrap.contains(e.target)) close(false);
  });

  // Other code sets select.value directly (for example when the settings open), and the
  // language switch rewrites the option text. Both redraw the button.
  for (const prop of ['value', 'selectedIndex']) {
    const desc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, prop);
    Object.defineProperty(select, prop, {
      configurable: true,
      get() {
        return desc.get.call(this);
      },
      set(v) {
        desc.set.call(this, v);
        render();
      },
    });
  }
  select.addEventListener('change', render);
  new MutationObserver(render).observe(select, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'selected'] });
  render();
}
