// The page behind index.html: shows every message and page with example data and changes the message
// files. It runs in the browser alone and writes nothing until "Save" is pressed.
(() => {
  'use strict';
  const { render, tidy, hex, isIcon, bare, NAME } = Render;

  /* ------------------------------------------------------------------ reading the files */

  const COLORS = 'messages/colors.js', SHARED = 'messages/shared.js';
  const fileOf = id => `messages/${id}.js`, idOf = file => file.slice(9, -3);
  const kindOf = file => (file === COLORS ? 'colors' : file === SHARED ? 'shared' : 'message');
  const textOf = (file, v) => tidy(kindOf(file), kindOf(file) === 'message' ? idOf(file) : '', v);

  const onDisk = {}, examples = {}, pages = {};
  let names;
  window.message = (id, v) => { onDisk[fileOf(id)] = v; };
  window.colors = v => { onDisk[COLORS] = v; };
  window.shared = v => { onDisk[SHARED] = v; };
  window.example = (id, v) => { (document.currentScript.src.includes('/examples/pages/') ? pages : examples)[id] = v; };
  window.list = async all => {
    names = all;
    const load = src => new Promise(done => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = s.onerror = done;
      document.head.append(s);
    });
    const files = [COLORS, SHARED, ...names.messages.map(fileOf)];
    await Promise.all([...files, ...names.messages.map(id => `examples/${id}.js`), ...names.pages.map(id => `examples/pages/${id}.js`)].map(load));
    const broken = [...files.filter(f => !onDisk[f]), ...names.messages.filter(id => !examples[id]).map(id => `examples/${id}.js`)];
    if (broken.length) return void document.body.append(h('div', { class: 'broken' }, h('h1', {}, 'A file can\'t be read'),
      h('p', {}, 'There is a typing mistake in it, or it is missing: '), broken.map(f => h('p', {}, h('code', {}, f)))));
    state.files = state.saved = { ...onDisk };
    readAddress();
    build();
  };

  /* ------------------------------------------------------------------ what is open, and what was changed */

  const state = {
    files: null, saved: null, undo: [], redo: [],
    view: 'board', id: '', at: {}, picked: null, lit: '', open: new Set(),
    dark: true, size: 'computer', before: false,
  };
  const now = () => state.at[state.id] || 0;
  const theMessage = (id = state.id) => state.files[fileOf(id)];
  const isChanged = f => state.files[f] !== state.saved[f] && textOf(f, state.files[f]) !== textOf(f, state.saved[f]);
  const changedFiles = () => Object.keys(state.files).filter(isChanged);

  const sets = new WeakMap();
  function setOf(files) {
    if (!sets.has(files)) sets.set(files, { colors: files[COLORS], shared: files[SHARED], messages: Object.fromEntries(names.messages.map(id => [id, files[fileOf(id)]])) });
    return sets.get(files);
  }

  // Changes one file. Typing in one field counts as one step to undo; step says which field that is.
  let last = {};
  function edit(file, change, step) {
    const next = structuredClone(state.files[file]);
    change(next);
    if (textOf(file, next) === textOf(file, state.files[file])) return;
    if (!step || step !== last.step || Date.now() - last.time > 1500) state.undo.push(here());
    last = { step, time: Date.now() };
    state.redo = [];
    state.files = { ...state.files, [file]: next };
    state.before = false;
    if (step) refreshPreview(); else refresh();
  }
  const here = () => ({ files: state.files, view: state.view, id: state.id, at: now(), picked: state.picked });
  function travel(from, to) {
    if (!from.length) return;
    to.push(here());
    const s = from.pop();
    last = {};
    state.files = s.files;
    if (s.id !== state.id || s.view !== state.view) Object.assign(state, { view: s.view, id: s.id });
    if (s.id) state.at[s.id] = s.at;
    if (!changedFiles().length) state.before = false;
    state.picked = s.picked;
    refresh();
  }

  /* ------------------------------------------------------------------ small helpers for the page */

  function h(tag, props, ...children) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'class') e.className = v;
      else if (k === 'value') e.value = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    fill(e, children, true);
    return e;
  }
  function fill(e, children, more) {
    const list = children.flat(Infinity).filter(c => c != null && c !== false);
    if (more) e.append(...list); else e.replaceChildren(...list);
  }
  const SHAPES = {
    back: 'M10 3 5 8l5 5', left: 'M10 3 5 8l5 5', right: 'M6 3l5 5-5 5', up: 'M3 10l5-5 5 5', down: 'M3 6l5 5 5-5',
    eye: 'M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
    hidden: 'M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM2.5 13.5l11-11',
    trash: 'M3 4.5h10M6.5 4.5v-2h3v2M4.5 4.5l.5 9h6l.5-9', plus: 'M8 3v10M3 8h10', undo: 'M6 3 3 6l3 3M3 6h6.5a3.5 3.5 0 0 1 0 7H6',
    redo: 'M10 3l3 3-3 3M13 6H6.5a3.5 3.5 0 0 0 0 7H10', warn: 'M8 2.5 14.5 13.5h-13ZM8 6.5v3.5M8 11.8v.2', grip: 'M6 4v.01M10 4v.01M6 8v.01M10 8v.01M6 12v.01M10 12v.01',
  };
  function icon(name) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path');
    s.setAttribute('viewBox', '0 0 16 16');
    s.setAttribute('class', 'icon ' + name);
    p.setAttribute('d', SHAPES[name]);
    s.append(p);
    return s;
  }
  const tool = (name, title, onclick, disabled) => h('button', { type: 'button', class: 'tool', title, 'aria-label': title, onclick, disabled }, icon(name));
  const words = name => name.replaceAll('_', ' ');
  const short = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
  const clean = s => (s || '').replace(/[*`]|<(?=[@#])|(?<=[@#][^<>\s]*)>/g, '').replace(/\s+/g, ' ').trim();
  const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

  function toast(...content) {
    document.querySelector('.toast')?.remove();
    const t = h('div', { class: 'toast', role: 'status' }, content);
    document.body.append(t);
    setTimeout(() => t.remove(), 7000);
  }

  // Asks something and returns the answer, or undefined if the person closes the window.
  function ask(title, text, ...answers) {
    return new Promise(done => {
      const d = h('dialog', { onclose: () => { d.remove(); done(d.returnValue || undefined); } }, h('form', { method: 'dialog' }, h('h2', {}, title), text,
        h('div', { class: 'answers' }, answers.map(([value, label], i) => h('button', { value, class: i ? 'quiet' : 'main' }, label)))));
      document.body.append(d);
      d.showModal();
    });
  }

  /* ------------------------------------------------------------------ what a message uses, and where */

  const examplesOf = id => examples[id];
  const namesIn = text => [...(text || '').matchAll(NAME)].map(m => m[1]);
  const textsOf = p => [p.text, p.none, ...Object.values(p.cases || {})];

  // A piece is the text for a value, such as one line per player. The file calls it a part.
  function pieceOf(id, name) {
    const own = theMessage(id).parts, all = state.files[SHARED].parts;
    if (own && Object.hasOwn(own, name)) return { piece: own[name], file: fileOf(id) };
    return Object.hasOwn(all, name) ? { piece: all[name], file: SHARED } : null;
  }

  function usersOf(name) {
    return names.messages.filter(id => {
      const m = theMessage(id), seen = new Set();
      const look = text => namesIn(text).some(n => {
        const p = pieceOf(id, n);
        if (!p || seen.has(n)) return false;
        seen.add(n);
        return (n === name && p.file === SHARED) || textsOf(p.piece).some(look);
      });
      return [m.content, m.title, m.text, m.footer, ...(m.blocks || []).flatMap(b => [b.title, b.text]), ...(m.buttons || []).flat().flatMap(c => [c.text, c.option, c.hint])].some(look);
    });
  }

  // Goes through all examples of a message: which places are written to, with which values around
  // them, and what goes wrong.
  const surveys = new WeakMap();
  function survey(id) {
    if (!surveys.has(state.files)) surveys.set(state.files, {});
    return surveys.get(state.files)[id] ||= (() => {
      const places = new Map(), problems = new Map(), notes = [], said = new Map(), texts = new Map();
      const write = (where, n, text) => { if (!texts.get(where)?.has(n)) texts.set(where, (texts.get(where) || new Map()).set(n, text)); };
      examplesOf(id).forEach((e, n) => {
        const out = render(setOf(state.files), id, e.data, e.buttons, {
          missing: (name, where) => problems.set(`${where} ${name}`, { where, name }),
          mark(kind, name, slot, text) {
            if (kind === 'value') said.set(name, (said.get(name) || new Set()).add(text));
            return text;
          },
          place(where, scope, slot, v) {
            let p = places.get(where);
            if (!p) places.set(where, p = { scopes: [], examples: new Set(), slots: new Map(), list: false });
            p.examples.add(n);
            if (p.scopes.filter(s => s.n === n).length < 3) p.scopes.push({ n, scope });
            if (Array.isArray(v)) p.list = true;
            if (v && typeof v === 'object') p.more = true;
            if (slot) p.slots.set(slot, (p.slots.get(slot) || new Set()).add(n));
          },
        });
        notes[n] = out.notes;
        out.embed?.blocks.forEach(b => write('block ' + b.at, n, b.title));
        out.rows.flat().forEach(c => write(`button ${c.row} ${c.at}`, n, `${c.icon ? c.icon + ' ' : ''}${c.text || 'Buy'}`));
      });
      return { places, problems: [...problems.values()], notes, said, texts };
    })();
  }

  // The names that can be used at a place, each with an example of what the bot puts there.
  function valuesAt(id, where) {
    const place = survey(id).places.get(where), n = now(), out = new Map();
    const scopes = place ? [...place.scopes].sort((a, b) => (b.n === n) - (a.n === n)).slice(0, 12) : examplesOf(id).map(e => ({ scope: { values: e.data, parent: null } }));
    for (const { scope } of scopes) {
      const all = {}, depth = {};
      let d = 0;
      for (let s = scope; s; s = s.parent, d++) for (const k in s.values) if (!(k in all)) [all[k], depth[k]] = [s.values[k], d];
      for (const [k, v] of Object.entries(all)) {
        if (out.get(k)?.sample || !/^[a-z][a-z0-9_]*$/.test(k)) continue;
        const simple = v === null || typeof v !== 'object' || (Array.isArray(v) && v.every(x => typeof x === 'string'));
        const set = { colors: {}, shared: state.files[SHARED], messages: { x: { content: `{${k}}`, parts: theMessage(id).parts } } };
        const text = simple || pieceOf(id, k) ? render(set, 'x', all).content : null;
        out.set(k, { sample: text === '…' ? '' : text, usable: text !== null, depth: depth[k] });
      }
    }
    return { known: !!place, names: out };
  }

  const isShown = where => !!survey(state.id).places.get(where)?.examples.has(now());

  // Makes sure that what is about to be changed can be seen.
  function showExampleOf(set) {
    if (!set?.size || set.has(now())) return;
    state.at[state.id] = Math.min(...set);
    toast(`Now showing the example “${examplesOf(state.id)[now()].name}”, because this isn't part of the other one.`);
  }

  // What a block or button says, in this example or else in one that has it.
  function saying(where) {
    const seen = survey(state.id).texts.get(where), [kind, a, b] = where.split(' '), m = theMessage();
    const text = seen ? seen.get(now()) ?? seen.values().next().value : kind === 'block' ? m.blocks[a]?.title : m.buttons[a]?.[b]?.text;
    return (text || '').replace('\u200b', '').trim() || (kind === 'block' ? 'Without a title' : 'Without a text');
  }
  function called(where) {
    const [kind, a, b] = where.split(' ');
    if (kind === 'block') return `Block “${short(saying(where), 40)}”`;
    if (kind === 'button') return `${theMessage().buttons[a]?.[b]?.menu ? 'Menu' : 'Button'} “${short(saying(where), 40)}”`;
    return { content: 'Text', title: 'Title', text: 'Text below the title', footer: 'Last line' }[kind];
  }

  /* ------------------------------------------------------------------ the frame of the page */

  const nav = h('nav', { 'aria-label': 'Messages and pages' }), main = h('main'), side = h('aside', { 'aria-label': 'What you can change' }), bar = h('header', { class: 'bar' });

  function build() {
    document.body.append(bar, nav, main, side);
    addEventListener('hashchange', () => { readAddress(); refresh(); });
    addEventListener('beforeunload', e => { if (changedFiles().length) e.preventDefault(); });
    addEventListener('keydown', e => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === 's') save();
      else if (key === 'z') e.shiftKey ? travel(state.redo, state.undo) : travel(state.undo, state.redo);
      else if (key === 'y') travel(state.redo, state.undo);
      else return;
      e.preventDefault();
    });
    refresh();
  }

  // The address keeps what is open, so reloading the page comes back to it: #match/3, #colors
  function readAddress() {
    const [a, b, c] = decodeURIComponent(location.hash.slice(1)).split('/');
    const go = (view, id = '', n) => {
      if (view !== state.view || id !== state.id) Object.assign(state, { picked: null, before: false });
      Object.assign(state, { view, id });
      if (n >= 0) state.at[id] = Number(n);
    };
    if (names.messages.includes(a)) go('message', a, Math.min(b, examplesOf(a).length - 1));
    else if (a === 'page' && names.pages.includes(b)) go('page', b, Math.min(c, pages[b].length - 1));
    else if (a === 'picture' && names.pictures.includes(b)) go('picture', b);
    else if (a === 'shared') go('shared', state.view === 'shared' ? state.id : '');
    else go(a === 'colors' ? 'colors' : 'board');
  }
  function writeAddress() {
    const at = { message: `${state.id}/${now()}`, page: `page/${state.id}/${now()}`, picture: `picture/${state.id}`, board: '' }[state.view] ?? state.view;
    if (location.hash.slice(1) !== at) history.replaceState(null, '', '#' + at);
  }
  function open(address) {
    if (location.hash.slice(1) === address) refresh();
    location.hash = address;
    main.scrollTop = 0;
  }

  function refresh() {
    const field = document.activeElement?.dataset?.key, spot = document.activeElement?.selectionStart, top = side.scrollTop;
    writeAddress();
    drawBar();
    drawNav();
    drawMain();
    drawSide();
    side.scrollTop = top;
    activate(active);
    const again = field && side.querySelector(`[data-key="${CSS.escape(field)}"]`);
    if (again) {
      again.focus({ preventScroll: true });
      if (again.setSelectionRange && spot != null) again.setSelectionRange(spot, spot);
    }
  }

  // While somebody types, the field itself has to stay as it is.
  let whileTyping = [];
  function refreshPreview() {
    drawBar();
    drawNav();
    drawMain();
    whileTyping.forEach(f => f());
  }

  function drawBar() {
    const changed = changedFiles();
    bar.replaceChildren(
      h('a', { class: 'brand', href: '#' }, h('b', {}, 'Civ VII Match Bot'), ' Look and texts'),
      h('div', { class: 'actions' },
        tool('undo', 'Undo (Ctrl + Z)', () => travel(state.undo, state.redo), !state.undo.length),
        tool('redo', 'Do it again (Ctrl + Y)', () => travel(state.redo, state.undo), !state.redo.length),
        h('span', { class: 'count' }, changed.length ? `${plural(changed.length, 'file')} changed` : 'Everything is saved'),
        h('button', { type: 'button', class: 'compare', 'aria-pressed': String(state.before), disabled: !changed.length, onclick: () => { state.before = !state.before; refresh(); } }, 'Show it as it was'),
        h('button', { type: 'button', class: 'main', onclick: save, disabled: !changed.length }, 'Save')));
  }

  function drawNav() {
    const top = nav.scrollTop, groups = Object.groupBy(names.messages, id => theMessage(id).group);
    const link = (address, label, on, file) => h('a', { href: '#' + address, class: on ? 'on' : null, 'aria-current': on ? 'page' : null }, h('span', {}, label),
      file && kindOf(file) === 'message' && survey(idOf(file)).problems.length ? icon('warn') : null,
      file && isChanged(file) ? h('i', { class: 'dot', title: 'Changed, not saved yet' }) : null);
    nav.replaceChildren(
      link('', 'All at a glance', state.view === 'board'),
      h('h2', {}, 'Discord messages'),
      ...Object.entries(groups).map(([group, ids]) => h('section', {}, h('h3', {}, group), ids.map(id => link(id, theMessage(id).name, state.view === 'message' && id === state.id, fileOf(id))))),
      h('h2', {}, 'For all messages'),
      link('colors', 'Colors', state.view === 'colors', COLORS),
      link('shared', 'Shared texts', state.view === 'shared', SHARED),
      h('h2', {}, 'Web pages and pictures'),
      ...names.pages.map(id => link('page/' + id, pageName(id), state.view === 'page' && id === state.id)),
      ...names.pictures.map(id => link('picture/' + id, pageName(id), state.view === 'picture' && id === state.id)));
    nav.scrollTop = top;
  }
  const pageName = id => ({ overlay: 'Stream overlay', 'steam-link': 'Steam sign-in result' })[id] || (id[0].toUpperCase() + id.slice(1)).replaceAll('-', ' ');

  /* ------------------------------------------------------------------ the middle: previews */

  // A small picture of a message. Being scaled down, it needs its height from outside.
  const sized = new ResizeObserver(all => all.forEach(({ target }) => { target.parentNode.style.height = `${target.offsetHeight * .58}px`; }));
  function mini(id, n) {
    const picture = preview(id, n, { size: state.size });
    sized.observe(picture);
    return h('div', { class: `stage mini ${state.dark ? 'dark' : 'light'}` }, picture);
  }

  function preview(id, n, options) {
    const e = examplesOf(id)[n], m = Discord.marker(), out = render(setOf(state.before ? state.saved : state.files), id, e.data, e.buttons, { mark: m.mark });
    return Discord.draw(out, m.sources, { picture: 'examples/map.png', ...options });
  }

  function choose(label, options, value, onchange) {
    return h('div', { class: 'switch', role: 'group', 'aria-label': label }, options.map(([v, text]) =>
      h('button', { type: 'button', 'aria-pressed': String(v === value), onclick: () => onchange(v) }, text)));
  }

  function exampleTools(list, address) {
    const n = now(), go = i => open(`${address}/${(i + list.length) % list.length}`);
    return h('div', { class: 'example' },
      h('label', {}, 'Example ', h('select', { onchange: e => go(e.target.selectedIndex) }, list.map((e, i) => h('option', { selected: i === n }, e.name)))),
      tool('left', 'Previous example', () => go(n - 1), list.length < 2), tool('right', 'Next example', () => go(n + 1), list.length < 2),
      h('span', { class: 'quiet' }, `${n + 1} of ${list.length}`));
  }

  const lookTools = () => [
    choose('Colors of Discord', [[true, 'Dark'], [false, 'Light']], state.dark, v => { state.dark = v; refresh(); }),
    choose('Device', [['computer', 'Computer'], ['phone', 'Phone']], state.size, v => { state.size = v; refresh(); })];

  function drawMain() {
    const top = main.scrollTop;
    fill(main, ({ board: drawBoard, message: drawMessage, colors: drawColors, shared: drawMessage, page: drawPage, picture: drawPicture })[state.view]());
    main.scrollTop = top;
    light();
    document.body.dataset.view = state.view;
  }

  function drawBoard() {
    const groups = Object.groupBy(names.messages, id => theMessage(id).group);
    return [
      h('div', { class: 'head' }, h('h1', {}, 'All at a glance'), h('p', {}, 'Every message of the bot with made-up data. Click on one to change it.')),
      h('div', { class: 'tools' }, lookTools()),
      ...Object.entries(groups).map(([group, ids]) => h('section', { class: 'board' }, h('h2', {}, group), h('div', { class: 'cards' }, ids.map(id =>
        h('a', { class: 'card', href: '#' + id }, mini(id, 0),
          h('span', {}, theMessage(id).name))))))];
  }

  function drawMessage() {
    if (state.view === 'shared' && !state.id) openShared(Object.keys(state.files[SHARED].parts)[0]);
    const id = state.id, m = theMessage(id), n = now(), list = examplesOf(id), old = state.before;
    const picture = preview(id, n, { size: state.size, open: state.picked?.where });
    const crumbs = h('p', { class: 'crumbs' }, old ? 'This is how it was before your changes.' : 'Click on anything in the message to change it. What the bot fills in has dots below it.');
    if (!old) wire(picture, crumbs);
    const { notes, problems } = survey(id);
    return [
      h('div', { class: 'head' }, h('h1', {}, m.name), h('p', {}, m.shown)),
      h('div', { class: 'tools' }, exampleTools(list, id), lookTools()),
      h('div', { class: `stage ${state.dark ? 'dark' : 'light'} ${state.size}`, onclick: e => { if (e.target === e.currentTarget && !old) pick(null); } }, picture),
      crumbs,
      h('ul', { class: 'notes' },
        problems.map(p => h('li', { class: 'problem' }, icon('warn'), h('button', { type: 'button', onclick: () => pick({ where: base(p.where) }) }, called(base(p.where))),
          ` The bot has nothing called {${p.name}} here, so it can't fill it in.`)),
        notes[n].map(p => h('li', {}, icon('warn'), h('button', { type: 'button', onclick: () => pick({ where: base(p.where) }) }, called(base(p.where))), ' ' + p.text))),
    ];
  }
  const base = where => where.replace(' option', '');

  // Makes the parts of a drawn message clickable and draggable.
  function wire(picture, crumbs) {
    const at = e => {
      const t = e.target.closest('[data-where]');
      if (!t) return null;
      const stack = Discord.sourcesAt(e.target), pieces = stack.filter(x => x.kind === 'part');
      return { where: base(t.dataset.where), field: t.matches('.dc-option-hint') ? 'hint' : t.matches('.dc-option-text') ? 'option' : t.matches('.dc-block-title') ? 'title' : 'text',
        path: pieces.map(x => x.name), slot: pieces.at(-1)?.slot, value: stack.at(-1)?.kind === 'value' ? stack.at(-1).name : '' };
    };
    const hint = crumbs.textContent;
    picture.addEventListener('click', e => { const p = at(e); if (p) pick(p); });
    picture.addEventListener('mouseover', e => {
      const p = at(e);
      crumbs.textContent = p ? [called(p.where), ...p.path.map(n => `{${n}}`)].join(' › ') + (p.value ? ` › {${p.value}} comes from the bot` : '') : hint;
    });
    picture.addEventListener('mouseleave', () => { crumbs.textContent = hint; });
    if (state.picked) picture.querySelectorAll(`.dc-block[data-where="${state.picked.where}"], .dc-body > [data-where="${state.picked.where}"], .dc-card > [data-where="${state.picked.where}"], .dc-row > [data-where="${state.picked.where}"]`).forEach(e => e.classList.add('picked'));
    if (state.view === 'message') picture.querySelectorAll('.dc-block, .dc-row > *').forEach(e => dragging(e, e.dataset.where, !!e.closest('.dc-row')));
  }

  /* ------------------------------------------------------------------ moving things */

  let dragged = null;
  function dragging(e, where, sideways) {
    const kind = where.split(' ')[0], clear = () => document.querySelectorAll('.before, .after').forEach(x => x.classList.remove('before', 'after', 'across'));
    const across = () => sideways || e.offsetWidth < e.parentNode.clientWidth * .7;
    const after = ev => {
      const r = e.getBoundingClientRect();
      return across() ? ev.clientX > r.x + r.width / 2 : ev.clientY > r.y + r.height / 2;
    };
    e.draggable = true;
    e.addEventListener('dragstart', ev => { dragged = where; ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', ''); ev.stopPropagation(); });
    e.addEventListener('dragend', () => { dragged = null; clear(); });
    e.addEventListener('dragover', ev => {
      if (!dragged || dragged === where || !dragged.startsWith(kind)) return;
      ev.preventDefault();
      clear();
      e.classList.add(after(ev) ? 'after' : 'before');
      e.classList.toggle('across', across());
    });
    e.addEventListener('drop', ev => {
      if (!dragged || !dragged.startsWith(kind)) return;
      ev.preventDefault();
      const from = dragged;
      clear();
      if (from !== where) put(from, where, after(ev));
    });
  }

  // Puts a block or button right before or after another one.
  function put(from, to, after) {
    const [kind, a, b] = from.split(' '), [, x, y] = to.split(' ');
    rearrange(m => {
      if (kind === 'block') {
        const thing = m.blocks[a], target = m.blocks[x];
        m.blocks.splice(a, 1);
        m.blocks.splice(m.blocks.indexOf(target) + after, 0, thing);
        return thing;
      }
      const thing = m.buttons[a][b], target = m.buttons[x][y];
      m.buttons[a].splice(b, 1);
      if (thing.menu || target.menu) m.buttons.splice(+x + after, 0, [thing]);
      else m.buttons[x].splice(m.buttons[x].indexOf(target) + after, 0, thing);
      return thing;
    });
  }

  // Runs a change that moves something and keeps hold of the thing that was moved.
  function rearrange(change) {
    edit(fileOf(state.id), m => {
      const thing = change(m);
      if (m.buttons) m.buttons = m.buttons.filter(row => row.length);
      if (thing) state.picked = { where: whereIs(m, thing) };
    });
  }
  function whereIs(m, thing) {
    const b = (m.blocks || []).indexOf(thing);
    if (b >= 0) return 'block ' + b;
    for (const [r, row] of (m.buttons || []).entries()) if (row.includes(thing)) return `button ${r} ${row.indexOf(thing)}`;
    return '';
  }

  // Moves a block or button one step, past what is not part of the example. It returns nothing if
  // there is no way to go.
  function step(m, where, way) {
    const [kind, a, b] = where.split(' ').map((x, i) => (i ? +x : x)), all = !isShown(where);
    const forward = way === 'down' || way === 'right', seen = (r, i) => all || isShown(`button ${r} ${i}`);
    const next = (from, end, ok) => {
      for (let i = from + (forward ? 1 : -1); i >= 0 && i < end; i += forward ? 1 : -1) if (ok(i)) return i;
      return -1;
    };
    if (kind === 'block') {
      const i = next(a, m.blocks.length, i => (all || isShown('block ' + i)));
      if (i < 0) return null;
      const [thing] = m.blocks.splice(a, 1);
      m.blocks.splice(i, 0, thing);
      return thing;
    }
    const thing = m.buttons[a][b], alone = !m.buttons[a].some((c, i) => i !== b && seen(a, i));
    if (way === 'left' || way === 'right') {
      const i = next(b, m.buttons[a].length, i => seen(a, i));
      if (i < 0 || thing.menu) return null;
      m.buttons[a].splice(b, 1);
      m.buttons[a].splice(i, 0, thing);
      return thing;
    }
    if (!alone) {
      m.buttons[a].splice(b, 1);
      m.buttons.splice(a + forward, 0, [thing]);
      return thing;
    }
    const r = next(a, m.buttons.length, r => m.buttons[r].some((c, i) => seen(r, i)));
    if (r < 0) return null;
    const row = m.buttons[r];
    m.buttons[a].splice(b, 1);
    if (thing.menu || row.some(c => c.menu)) m.buttons.splice(r + forward, 0, [thing]);
    else if (forward) row.unshift(thing);
    else row.push(thing);
    return thing;
  }
  function arrows(where, ways) {
    return ways.map(way => tool(way, `Move ${way}`, () => rearrange(m => step(m, where, way)), !step(structuredClone(theMessage()), where, way)));
  }

  /* ------------------------------------------------------------------ the right side: what can be changed */

  function pick(p) {
    state.picked = p;
    if (p) {
      if (state.view === 'shared') state.view = 'message';
      (p.path || []).forEach((_, i) => state.open.add(p.path.slice(0, i + 1).join('/')));
      if (!isShown(p.where)) showExampleOf(survey(state.id).places.get(p.where)?.examples);
    }
    state.lit = '';
    refresh();
    side.scrollTop = 0;
    main.querySelector('.picked')?.scrollIntoView({ block: 'nearest' });
    const key = p && (p.path?.length ? `${p.path.join('/')} ${p.slot}` : p.field && `main ${p.field}`), field = key && side.querySelector(`[data-key="${CSS.escape(key)}"]`);
    if (!field) return;
    field.focus({ preventScroll: true });
    if (field.offsetTop > side.clientHeight - 160) field.scrollIntoView({ block: 'center' });
    field.closest('.field').classList.add('flash');
    const i = p.value ? field.value.indexOf(`{${p.value}}`) : -1;
    if (i >= 0) field.setSelectionRange(i, i + p.value.length + 2);
  }

  // Lights up what a piece wrote in the message, while it is being changed.
  function light(name = state.lit) {
    state.lit = name;
    main.querySelectorAll('.lit').forEach(e => e.classList.remove('lit'));
    if (name) main.querySelectorAll('.dc span').forEach(e => { if (Discord.sourcesAt(e).some(s => s.kind === 'part' && s.name === name)) e.classList.add('lit'); });
  }

  function drawSide() {
    whileTyping = [];
    fields.clear();
    if (state.view === 'message' && state.picked && !exists(state.picked.where)) state.picked = null;
    fill(side, ({ board: drawHelp, colors: drawColorHelp, shared: drawShared, page: drawPageHelp, picture: drawPageHelp, message: () => (state.picked ? drawPicked() : drawParts()) })[state.view]());
  }
  // The buttons on top of the texts. They work on the field that was used last, and stay where they
  // are, so that nothing moves while somebody clicks.
  const fields = new Map();
  let active = '';
  const keep = e => e.preventDefault(); // leaves the cursor in the text
  function bench() {
    const use = run => () => { const f = fields.get(active); if (f) run(f); };
    const b = (f, kind) => h('button', { type: 'button', title: f[3], 'aria-label': f[3], class: `${kind} f-${f[2]}`, onmousedown: keep, onclick: use(x => x.wrap(f)) }, f[2]);
    return h('div', { class: 'bench', role: 'toolbar', 'aria-label': 'For the text you are in' }, FORMATS.simple.map(f => b(f, 'simple')), FORMATS.all.map(f => b(f, 'all')),
      h('button', { type: 'button', class: 'from-bot', title: 'Put in something the bot knows. Typing { does the same.', onmousedown: keep, onclick: use(x => x.offer()) }, icon('plus'), 'From the bot'));
  }
  function activate(key) {
    active = key;
    const b = side.querySelector('.bench');
    if (b) b.dataset.for = fields.has(key) ? fields.get(key).format || 'none' : '';
  }
  function exists(where) {
    const m = theMessage(), [kind, a, b] = where.split(' ');
    return !!(kind === 'block' ? m.blocks?.[a] : kind === 'button' ? m.buttons?.[a]?.[b] : m[kind] !== undefined);
  }

  const drawHelp = () => [
    h('h2', {}, 'How this works'),
    h('ol', { class: 'help' },
      h('li', {}, 'Choose a message on the left or in the middle.'),
      h('li', {}, 'Choose an example. Many messages look different depending on what happens in a match.'),
      h('li', {}, 'Click on what you want to change and change it here on the right.'),
      h('li', {}, 'Press Save. Nothing reaches players before the bot gets your version.')),
    h('p', { class: 'quiet' }, 'Words in braces, such as ', h('code', {}, '{player}'), ', are filled in by the bot. You can move them, leave them out or add others.')];

  // Nothing picked: the whole message as a list.
  function drawParts() {
    const id = state.id, m = theMessage(), card = m.title !== undefined, file = fileOf(id);
    const row = (where, label, text, ...tools) => h('div', { class: `row${isShown(where) ? '' : ' off'}` },
      h('button', { type: 'button', class: 'name', onclick: () => pick({ where }) }, h('span', {}, label), text && h('small', {}, short(text.replaceAll('\n', ' '), 70))),
      tools.length > 0 && h('div', { class: 'row-tools' }, tools));
    const texts = [['content', 'Text'], ['title', 'Title'], ['text', 'Text below the title']].map(([k, label]) => (m[k] !== undefined ? row(k, label, m[k])
      : k === 'text' && card && add('Text below the title', () => { edit(file, x => { x.text = 'New text'; }); pick({ where: 'text', field: 'text' }); })));
    const blocks = (m.blocks || []).map((b, i) => {
      const where = 'block ' + i, e = row(where, saying(where), b.hidden ? 'hidden, nobody sees it' : '', arrows(where, ['up', 'down']), tool(b.hidden ? 'hidden' : 'eye', b.hidden ? 'Show again' : 'Hide', () => edit(file, x => { toggle(x.blocks[i], 'hidden'); })));
      e.prepend(icon('grip'));
      dragging(e, where);
      return e;
    });
    const buttons = (m.buttons || []).map((list, r) => h('div', { class: 'buttons' }, list.map((c, i) => {
      const where = `button ${r} ${i}`, e = h('button', { type: 'button', class: `mini-button ${c.menu ? 'menu' : c.color || 'gray'}${isShown(where) ? '' : ' off'}`, onclick: () => pick({ where }) }, short(saying(where), 34));
      dragging(e, where, true);
      return e;
    })));
    return [
      h('h2', {}, 'What this message has'),
      m.color !== undefined && colorField(),
      h('div', { class: 'rows' }, texts),
      (m.blocks || card) && h('h3', {}, 'Blocks', h('small', {}, 'Drag them into another order. Faded ones are not in this example.')),
      h('div', { class: 'rows' }, blocks),
      card && add('Block', () => { edit(file, x => { (x.blocks ||= []).push({ title: 'New block', text: 'New text' }); }); pick({ where: `block ${theMessage().blocks.length - 1}`, field: 'title' }); }),
      (card || m.footer !== undefined) && h('div', { class: 'rows last' }, m.footer !== undefined ? row('footer', 'Last line', m.footer)
        : add('Last line', () => { edit(file, x => { x.footer = 'New text'; }); pick({ where: 'footer', field: 'text' }); })),
      buttons.length > 0 && h('h3', {}, 'Buttons and menus'),
      ...buttons,
      isChanged(file) && h('button', { type: 'button', class: 'quiet undo-all', onclick: () => edit(file, x => { Object.keys(x).forEach(k => delete x[k]); Object.assign(x, structuredClone(state.saved[file])); }) }, 'Take back all changes to this message'),
    ];
  }
  const add = (label, onclick) => h('button', { type: 'button', class: 'add', onclick }, icon('plus'), label);
  const toggle = (o, key) => { if (o[key]) delete o[key]; else o[key] = true; };

  function colorField() {
    const file = fileOf(state.id), m = theMessage(), used = colorNames(state.id), follows = m.color.includes('{');
    const original = state.saved[file].color || '', can = original.includes('{') ? original : examplesOf(state.id).some(e => typeof e.data.state === 'string') ? '{state}' : '';
    const set = c => edit(file, x => { x.color = c; });
    const swatch = (name, value) => h('button', { type: 'button', class: 'swatch', 'aria-pressed': String(m.color === name), title: name, onclick: () => set(name) }, h('i', { style: `background:${value}` }), name);
    return h('div', { class: 'field' }, h('div', { class: 'label' }, h('span', {}, 'Color of the stripe')),
      can && h('div', { class: 'swatches' }, h('button', { type: 'button', class: 'swatch', 'aria-pressed': String(follows), onclick: () => set(can) },
        [...used].map(c => h('i', { style: `background:${hex(setOf(state.files), c) || 'transparent'}`, title: c })), 'Changes with what happens')),
      h('div', { class: 'swatches' }, Object.entries(state.files[COLORS]).map(([n, v]) => swatch(n, v)),
        h('label', { class: 'swatch' + (/^#/.test(m.color) ? ' on' : '') }, h('input', { type: 'color', 'data-key': 'color', value: hex(setOf(state.files), m.color) || '#888888', onchange: e => set(e.target.value.toUpperCase()) }), 'Own color')),
      h('p', { class: 'quiet' }, 'The named colors are used by several messages. ', h('a', { href: '#colors' }, 'Change them here'), '.'));
  }

  // The names of all colors a message has in its examples.
  function colorNames(id) {
    const m = theMessage(id);
    return new Set(m.color === undefined ? [] : examplesOf(id).map(e => render({ colors: {}, shared: state.files[SHARED], messages: { x: { content: m.color, parts: m.parts } } }, 'x', e.data).content));
  }

  // One thing is picked: everything about it.
  function drawPicked() {
    const { where } = state.picked, file = fileOf(state.id), m = theMessage(), [kind, a, b] = where.split(' ');
    const get = f => (kind === 'block' ? f.blocks[a] : kind === 'button' ? f.buttons[a][b] : f);
    const thing = get(m), change = (key, v, step) => edit(file, f => { const t = get(f); if (v === '' && !['text', 'title', 'content', 'footer', 'option'].includes(key)) delete t[key]; else t[key] = v; }, step);
    const field = (key, label, more = {}) => textField({ key: 'main ' + (kind === 'block' || kind === 'button' ? key : 'text'), label, value: thing[key] || '', where: more.where || where, change: (v, step) => change(key, v, step), ...more });
    const head = (...tools) => h('div', { class: 'side-head' }, h('button', { type: 'button', class: 'to-list', onclick: () => pick(null) }, icon('back'), m.name), h('div', {}, tools), bench());
    const inside = keys => pieces(state.id, () => { const t = get(theMessage()); return keys.map(k => t?.[k]); }, []);

    if (kind === 'block') {
      return [
        head(arrows(where, ['up', 'down']), tool(thing.hidden ? 'hidden' : 'eye', thing.hidden ? 'Show again' : 'Hide', () => edit(file, f => toggle(get(f), 'hidden'))),
          tool('trash', 'Delete', () => { edit(file, f => { f.blocks.splice(a, 1); }); pick(null); toast('Block deleted. ', h('button', { type: 'button', onclick: () => travel(state.undo, state.redo) }, 'Undo')); })),
        h('h2', {}, 'Block'),
        thing.hidden && h('p', { class: 'info' }, 'This block is hidden, so nobody sees it.'),
        thing.if && h('p', { class: 'info' }, 'It only appears when the bot has this: ', h('b', {}, words(thing.if)), '.'),
        thing.each && h('p', { class: 'info' }, 'It appears once for each of the ', h('b', {}, words(thing.each)), '.'),
        field('title', 'Title', { format: 'simple' }), field('text', 'Text', { long: true, format: 'all' }), inside(['title', 'text']),
        h('label', { class: 'check' }, h('input', { type: 'checkbox', 'data-key': 'side', checked: !!thing.side_by_side, onchange: () => edit(file, f => toggle(get(f), 'side_by_side')) }),
          h('span', {}, 'Next to its neighbors', h('small', {}, 'Up to three blocks that have this on share a row. Phones always show them below each other.')))];
    }
    if (kind === 'button') {
      const buy = !thing.menu && examplesOf(state.id).some(e => (e.buttons || []).some(x => x.name === thing.button && x.product));
      const link = !thing.menu && examplesOf(state.id).some(e => (e.buttons || []).some(x => x.name === thing.button && x.link));
      const tools = head(arrows(where, thing.menu ? ['up', 'down'] : ['left', 'right', 'up', 'down']));
      if (thing.menu) {
        const option = where + ' option';
        return [tools, h('h2', {}, 'Menu'), field('text', 'Text on the closed menu'), field('option', 'Each choice', { where: option }), field('hint', 'Small line below each choice', { where: option, empty: 'Nothing' }),
          inside(['text', 'option', 'hint']), h('p', { class: 'quiet' }, 'What there is to choose comes from the bot. Menus can\'t have colors in Discord.')];
      }
      return [tools, h('h2', {}, 'Button'),
        buy ? h('p', { class: 'info' }, 'Discord draws this button itself, with the price on it. You can only move it.') : [
          field('text', 'Text'), iconField(thing.icon || '', v => change('icon', v)), inside(['text']),
          link ? h('p', { class: 'info' }, 'This button opens a web page. Discord always shows those in gray with an arrow.')
            : h('div', { class: 'field' }, h('div', { class: 'label' }, h('span', {}, 'Color')), h('div', { class: 'swatches' }, ['blue', 'gray', 'green', 'red'].map(c =>
              h('button', { type: 'button', class: 'swatch', 'aria-pressed': String((thing.color || 'gray') === c), onclick: () => change('color', c) }, h('i', { class: 'b-' + c }), c)))),
          ],
        h('p', { class: 'quiet' }, 'Buttons can\'t be deleted, because players need them. When one appears is up to the bot.')];
    }
    const own = { content: ['Text', true, 'all'], title: ['Title', false, 'simple'], text: ['Text below the title', true, 'all'], footer: ['Last line', false, ''] }[kind];
    return [head(['text', 'footer'].includes(kind) && m.title !== undefined && tool('trash', 'Delete', () => { edit(file, f => { delete f[kind]; }); pick(null); })), h('h2', {}, own[0]),
      field(kind, own[0], { long: own[1], format: own[2] }), inside([kind]),
      kind === 'footer' && h('p', { class: 'quiet' }, 'Discord shows this line small and without bold or other formatting.')];
  }

  function iconField(value, change) {
    const warn = h('p', { class: 'wrong', hidden: true }, 'That isn\'t a single emoji.');
    return h('div', { class: 'field' }, h('label', { class: 'label', for: 'icon' }, 'Icon'),
      h('input', { id: 'icon', class: 'icon-input', 'data-key': 'main icon', value, placeholder: 'None', autocomplete: 'off', oninput: e => {
        const v = e.target.value.trim();
        warn.hidden = !v || isIcon(v);
        if (warn.hidden) change(v);
      } }), h('span', { class: 'quiet' }, 'One emoji. Windows key + . opens a list, on a Mac Control + Command + Space.'), warn);
  }

  /* ------------------------------------------------------------------ pieces: the texts for a value */

  // One card for each name in the texts that has a text of its own, with the ones inside of it. The
  // others show the bot's own word, until somebody wants to say it differently.
  function pieces(id, texts, above) {
    const box = h('div', { class: 'pieces' });
    let had;
    const update = () => {
      const all = [...new Set(texts().flatMap(namesIn))].filter(n => !above.includes(n)), said = survey(id).said;
      if (all.join() === had) return;
      had = all.join();
      const list = all.filter(n => pieceOf(id, n)), plain = all.filter(n => !pieceOf(id, n) && [...(said.get(n) || [])].some(Boolean));
      const only = list.length === 1 && texts().filter(Boolean).some(t => t.trim() === `{${list[0]}}`);
      fill(box, [list.map(n => pieceCard(id, n, above, only)), plain.length > 0 && h('div', { class: 'plain' }, h('span', { class: 'quiet' }, 'Said the way the bot says it. Click to change:'),
        plain.map(n => h('button', { type: 'button', class: 'chip', onclick: () => sayDifferently(id, n, above) }, h('b', {}, n), h('span', {}, short([...said.get(n)].find(Boolean), 24)))))]);
    };
    update();
    whileTyping.push(update);
    return box;
  }

  // Gives a value a text of its own: one for each word the bot uses, such as "veto", or else one text.
  function sayDifferently(id, name, above) {
    const said = [...survey(id).said.get(name)].filter(Boolean), few = said.length <= 8 && said.every(v => /^[a-z][a-z _-]{0,30}$/i.test(v));
    const piece = few ? { none: `{${name}}`, cases: Object.fromEntries(said.map(v => [v, words(v)])) } : { text: `{${name}}`, none: `{${name}}` };
    const path = [...above, name], at = state.picked;
    state.open.add(path.join('/'));
    edit(fileOf(id), m => { (m.parts ||= {})[name] = piece; });
    if (at) pick({ ...at, field: '', value: '', path, slot: few ? 'case ' + said[0] : 'text' });
  }

  const SEPARATORS = [['\n', 'New line'], ['\n\n', 'Empty line'], [', ', 'Comma'], [' • ', 'Dot •'], [' | ', 'Bar |'], [' / ', 'Slash /'], [' + ', 'Plus +'], [' -> ', 'Arrow ->'], [' ', 'Space'], ['', 'Nothing']];

  function pieceCard(id, name, above, wide) {
    const { piece, file } = pieceOf(id, name), key = [...above, name].join('/');
    const users = file === SHARED ? usersOf(name).filter(u => u !== id) : [], sharedToo = file !== SHARED && Object.hasOwn(state.files[SHARED].parts, name);
    const seen = survey(id).places.get('part ' + name), link = (text, change) => h('button', { type: 'button', onclick: () => edit(fileOf(id), change) }, text);
    const e = h('details', { class: 'piece', open: wide || state.open.has(key), onfocusin: ev => { ev.stopPropagation(); light(name); }, ontoggle: () => { if (e.open) state.open.add(key); else state.open.delete(key); } },
      h('summary', {}, h('code', {}, `{${name}}`), h('span', {}, piece.cases ? 'one text for each case' : seen?.list || piece.between !== undefined ? 'a list' : 'a text'), users.length > 0 && h('small', { class: 'tag' }, 'shared')),
      users.length > 0 && h('p', { class: 'info' }, `Also used in ${users.slice(0, 3).map(u => theMessage(u).name).join(', ')}${users.length > 3 ? ` and ${users.length - 3} more` : ''}. A change here changes them too. `,
        link('Change it only in this message', m => { (m.parts ||= {})[name] = structuredClone(piece); })),
      pieceFields(id, name, above),
      sharedToo ? h('p', { class: 'info' }, 'This message has its own version of a shared text. ', link('Use the shared one', m => { delete m.parts[name]; }))
        : file !== SHARED && seen && !seen.more && h('p', { class: 'info' }, link('Say it the way the bot says it', m => { delete m.parts[name]; })));
    return e;
  }

  function pieceFields(id, name, above) {
    const { piece, file } = pieceOf(id, name), path = [...above, name], key = path.join('/');
    const seen = survey(id).places.get('part ' + name), list = seen?.list || piece.between !== undefined;
    const change = (slot, v, step) => edit(file, f => {
      const p = f.parts[name];
      if (slot.startsWith('case ')) p.cases[slot.slice(5)] = v;
      else if (v === '' && slot !== 'text') delete p[slot];
      else p[slot] = v;
    }, step);
    const slot = (at, label, value, more) => {
      const here = seen?.slots.get(at), state_ = here?.has(now()) ? h('small', { class: 'now' }, 'in this example')
        : here ? h('button', { type: 'button', class: 'show', onclick: () => { showExampleOf(here); refresh(); } }, 'show an example') : h('small', {}, 'in no example');
      return textField({ key: `${key} ${at}`, label, note: state_, value: value || '', where: 'part ' + name, long: true, format: 'all', change: (v, step) => change(at, v, step), ...more });
    };
    const slots = piece.cases ? [
      ...Object.entries(piece.cases).map(([c, t]) => slot('case ' + c, ['When it is ', h('b', {}, words(c))], t)),
      (piece.none !== undefined || seen?.slots.has('none')) && slot('none', 'In all other cases', piece.none, { empty: 'Nothing is shown' }),
    ] : list ? [slot('text', 'For each one', piece.text), between(), slot('none', 'When there are none', piece.none, { empty: 'Nothing is shown' })]
      : [slot('text', 'When there is something', piece.text), slot('none', 'When there is nothing', piece.none, { empty: 'Nothing is shown' })];

    function between() {
      const v = piece.between || '', known = SEPARATORS.some(([s]) => s === v);
      return h('div', { class: 'field' }, h('div', { class: 'label' }, h('label', {}, 'Between two of them')),
        h('select', { 'data-key': key + ' between', onchange: e => (e.target.value === 'other' ? change('between', ' – ') : change('between', SEPARATORS[e.target.value][0])) },
          SEPARATORS.map(([s, t], i) => h('option', { value: i, selected: s === v }, t)), h('option', { value: 'other', selected: !known }, 'Something else')),
        !known && h('input', { class: 'line', 'data-key': key + ' between text', value: v, oninput: e => change('between', e.target.value, key + ' between') }));
    }
    return [slots, pieces(id, () => { const p = pieceOf(id, name); return p ? textsOf(p.piece) : []; }, path)];
  }

  /* ------------------------------------------------------------------ a field for a text with names in it */

  const FORMATS = {
    simple: [['**', '**', 'B', 'Bold'], ['*', '*', 'I', 'Italic'], ['__', '__', 'U', 'Underlined'], ['~~', '~~', 'S', 'Crossed out'], ['`', '`', '‹›', 'Gray box, for codes and names']],
    all: [['\n# ', '', 'H', 'Heading (start of a line)'], ['\n> ', '', '❝', 'Quote (start of a line)'], ['\n- ', '', '•', 'List (start of a line)'], ['\n-# ', '', 'a', 'Small print (start of a line)']],
  };

  function textField({ key, label, note, value, change, where, long, format, empty }) {
    const ink = h('div', { class: 'ink', 'aria-hidden': 'true' }), wrong = h('p', { class: 'wrong', hidden: true }), values = h('ul', { class: 'values' });
    const id = 'f-' + key.replace(/\W/g, '-');
    const area = h('textarea', { id, 'data-key': key, rows: 1, value, placeholder: empty || '', spellcheck: 'true', oninput: () => {
      if (!long && area.value.includes('\n')) area.value = area.value.replace(/\s*\n\s*/g, ' ');
      change(area.value, key);
      paint();
      const m = begun();
      if (m) offer(m[1]); else values.replaceChildren();
    }, onfocus: () => activate(key), onblur: () => values.replaceChildren(), onkeydown: e => {
      const first = begun() && values.querySelector('button');
      if (e.key === 'Escape') values.firstChild ? values.replaceChildren() : pick(null);
      else if (first && (e.key === 'Enter' || e.key === 'Tab')) first.click();
      else if (e.key !== 'Enter' || long) return;
      e.preventDefault();
    } });
    // Somebody started to type a name: "{pla"
    const begun = () => /\{([a-z0-9_]*)$/.exec(area.value.slice(0, area.selectionStart));

    function insert(name) {
      area.focus();
      area.setRangeText(`{${name}}`, area.selectionStart - (begun()?.[0].length || 0), area.selectionEnd, 'end');
      area.dispatchEvent(new Event('input'));
    }
    function wrap([before, after]) {
      const a = area.selectionStart, b = area.selectionEnd, t = area.value;
      area.focus();
      if (before[0] === '\n') { // for a whole line
        const start = t.lastIndexOf('\n', a - 1) + 1, sign = before.slice(1), has = t.startsWith(sign, start);
        area.setRangeText(has ? '' : sign, start, start + (has ? sign.length : 0), 'preserve');
      } else if (t.slice(a - before.length, a) === before && t.slice(b, b + after.length) === after) {
        area.setRangeText(t.slice(a, b), a - before.length, b + after.length, 'select');
      } else {
        area.setRangeText(before + t.slice(a, b) + after, a, b, 'end');
        area.setSelectionRange(a + before.length, b + before.length);
      }
      area.dispatchEvent(new Event('input'));
    }

    // The names get a colored background, from a copy of the text that lies behind the field.
    let known;
    function paint() {
      known = valuesAt(state.id, where);
      const parts = area.value.split(/(\{[a-z][a-z0-9_]*\})/g), unknown = [];
      ink.replaceChildren(...parts.map((p, i) => {
        if (i % 2 === 0) return p;
        const bad = known.known && !known.names.has(p.slice(1, -1));
        if (bad) unknown.push(p);
        return h('mark', { class: bad ? 'unknown' : null }, p);
      }), '\u200b');
      wrong.hidden = !unknown.length;
      wrong.textContent = unknown.length ? `The bot has nothing called ${[...new Set(unknown)].join(', ')} here.` : '';
      area.style.height = 'auto';
      area.style.height = `${Math.max(area.scrollHeight, ink.offsetHeight)}px`;
    }

    // Lists what the bot can put in here. The names of the entry itself come first, then the rest.
    function offer(start) {
      const list = [...valuesAt(state.id, where).names].filter(([n, v]) => v.usable && n.includes(start))
        .sort(([a, x], [b, y]) => b.startsWith(start) - a.startsWith(start) || x.depth - y.depth || a.localeCompare(b));
      fill(values, list.map(([n, v]) => h('li', {}, h('button', { type: 'button', onmousedown: keep, onclick: () => insert(n) }, h('b', {}, n), h('span', {}, clean(v.sample) || 'empty in this example')))));
    }

    const e = h('div', { class: 'field' }, h('div', { class: 'label' }, h('label', { for: id }, label), note), h('div', { class: 'paper' }, ink, area, values), wrong);
    fields.set(key, { format, wrap, offer: () => { area.focus(); if (values.firstChild) values.replaceChildren(); else offer(''); } });
    requestAnimationFrame(paint);
    whileTyping.push(() => { if (document.activeElement !== area) paint(); });
    return e;
  }

  /* ------------------------------------------------------------------ colors, shared texts and pages */

  function drawColors() {
    const users = {};
    for (const id of names.messages) for (const c of colorNames(id)) (users[c] ||= []).push(id);
    return [
      h('div', { class: 'head' }, h('h1', {}, 'Colors'), h('p', {}, 'The colored stripe on the left of a message. Several messages share each color.')),
      h('div', { class: 'tools' }, lookTools()),
      h('div', { class: 'colors' }, Object.entries(state.files[COLORS]).map(([name, value]) => {
        const id = users[name]?.[0], n = id ? examplesOf(id).findIndex(e => (theMessage(id).color.includes('{') ? e.data.state === name : true)) : 0;
        const set = v => edit(COLORS, c => { c[name] = v.toUpperCase(); }, 'color ' + name);
        return h('div', { class: 'color' },
          h('div', { class: 'color-head' }, h('input', { type: 'color', value, 'aria-label': name, oninput: e => set(e.target.value) }), h('div', {}, h('b', {}, name), h('code', {}, value))),
          h('p', { class: 'quiet' }, users[name] ? ['Used by ', users[name].map((u, i) => [i ? ', ' : '', h('a', { href: '#' + u }, theMessage(u).name)])] : 'Not used'),
          id && mini(id, Math.max(n, 0)));
      }))];
  }
  const drawColorHelp = () => [h('h2', {}, 'Good to know'), h('p', { class: 'quiet' }, 'Click on a colored square to change it. Check it in light and dark: people use both.'),
    h('p', { class: 'quiet' }, 'A single message can also have its own color. Open the message to set it.')];

  function openShared(name) {
    const id = usersOf(name)[0] || names.messages[0], seen = survey(id).places.get('part ' + name)?.examples;
    Object.assign(state, { id, piece: name, picked: null, lit: name });
    if (seen?.size && !seen.has(now())) state.at[id] = Math.min(...seen);
  }
  function drawShared() {
    const all = Object.keys(state.files[SHARED].parts);
    return [h('div', { class: 'side-head' }, h('h2', {}, 'Shared texts'), bench()), h('p', { class: 'quiet' }, 'Small texts that appear in more than one message. Changing one here changes it everywhere.'),
      ...all.map(name => {
        const users = usersOf(name), on = name === state.piece;
        const go = id => { openShared(name); state.id = id; const seen = survey(id).places.get('part ' + name)?.examples; if (seen?.size && !seen.has(now())) state.at[id] = Math.min(...seen); refresh(); };
        return h('div', { class: 'shared' + (on ? ' on' : '') },
          h('button', { type: 'button', class: 'name', onclick: () => { openShared(name); refresh(); } }, h('code', {}, `{${name}}`), h('small', {}, users.length ? `in ${plural(users.length, 'message')}` : 'not used')),
          on && h('p', { class: 'quiet' }, 'Seen in ', users.map((u, i) => [i ? ', ' : '', h('button', { type: 'button', class: u === state.id ? 'on' : null, onclick: () => go(u) }, theMessage(u).name)])),
          on && pieceFields(state.id, name, []));
      })];
  }

  const WIDTHS = [[1280, 'Computer'], [768, 'Tablet'], [390, 'Phone']];
  function drawPage() {
    const id = state.id, width = state.width || 1280, list = pages[id];
    const frame = h('iframe', { src: `pages/${id}.html?example=${now() + 1}`, title: pageName(id), style: `width:${width}px` });
    const box = h('div', { class: 'frame' }, frame);
    const fit = () => {
      const z = Math.min(1, box.clientWidth / width);
      frame.style.transform = `scale(${z})`;
      frame.style.height = `${box.clientHeight / z}px`;
    };
    new ResizeObserver(fit).observe(box);
    return [
      h('div', { class: 'head' }, h('h1', {}, pageName(id)), h('p', {}, 'A web page of the bot, with made-up data.')),
      h('div', { class: 'tools' }, exampleTools(list, 'page/' + id), choose('Width', WIDTHS, width, v => { state.width = v; refresh(); }),
        h('a', { href: `pages/${id}.html?example=${now() + 1}`, target: '_blank' }, 'Open it alone')),
      box];
  }
  function drawPicture() {
    return [
      h('div', { class: 'head' }, h('h1', {}, pageName(state.id)), h('p', {}, 'How it looks today. It is built in another repo, so this is only a picture.')),
      h('img', { class: 'today', src: `wireframes/${state.id}/today.png`, alt: pageName(state.id) })];
  }
  const drawPageHelp = () => [h('h2', {}, 'How to change it'),
    h('p', {}, 'Pages and pictures are changed with a drawing instead of here:'),
    h('ol', { class: 'help' }, h('li', {}, 'Read ', h('a', { href: `wireframes/${state.id}/notes.md`, target: '_blank' }, 'the notes'), ': who sees it and what has to be on it.'),
      h('li', {}, 'Draw how it should look. A rough wireframe is enough.'), h('li', {}, 'Save your drawing in the folder ', h('code', {}, `wireframes/${state.id}`), '.'),
      h('li', {}, 'It is built from your drawing, and you look at it here again.')),
    state.view === 'page' && h('p', { class: 'quiet' }, 'Its files are ', h('code', {}, `pages/${state.id}.html`), ' and ', h('code', {}, 'pages/styles/'), '. Colors and fonts of all pages are in ', h('code', {}, 'pages/styles/tokens.css'), '.')];

  /* ------------------------------------------------------------------ saving */

  // The browser remembers the folder once it was chosen, but asks again whether the page may write.
  function store(mode, run) {
    return new Promise((done, fail) => {
      const q = indexedDB.open('civ7-ui', 1);
      q.onupgradeneeded = () => q.result.createObjectStore('folder');
      q.onerror = () => fail(q.error);
      q.onsuccess = () => {
        const t = q.result.transaction('folder', mode), r = run(t.objectStore('folder'));
        t.oncomplete = () => { q.result.close(); done(r.result); };
        t.onerror = () => fail(t.error);
      };
    });
  }
  // Two copies of the folder must not share one memory.
  const place = location.pathname;

  async function readFile(dir, file) {
    const [folder, name] = file.split('/');
    return (await (await (await dir.getDirectoryHandle(folder)).getFileHandle(name)).getFile()).text();
  }
  async function writeFile(dir, file, text) {
    const [folder, name] = file.split('/');
    const out = await (await (await dir.getDirectoryHandle(folder)).getFileHandle(name, { create: true })).createWritable();
    await out.write(text);
    await out.close();
  }
  // Reads what a file holds now, so that nobody's work gets lost if it was changed since this page was opened.
  function parse(file, text) {
    try {
      return textOf(file, JSON.parse(/\(\s*(?:"[^"]*",\s*)?([\s\S]*)\)\s*;?\s*$/.exec(text)[1]));
    } catch {
      return text;
    }
  }

  async function findFolder() {
    let dir = await store('readonly', s => s.get(place)).catch(() => null);
    if (dir && await dir.requestPermission({ mode: 'readwrite' }) !== 'granted') dir = null;
    if (dir) return dir;
    const answer = await ask('Where should it be saved?', h('p', {}, 'Choose the folder ', h('b', {}, 'civ7-ui'), ' in the next window, the one with this page in it. Your browser then asks whether this page may change files there. You only do this once.'),
      ['go', 'Choose the folder'], ['', 'Not now']);
    if (!answer) return null;
    dir = await window.showDirectoryPicker({ id: 'civ7-ui', mode: 'readwrite' });
    try {
      await readFile(dir, COLORS);
    } catch {
      await ask('That is another folder', h('p', {}, `“${dir.name}” has no folder “messages” with the message files in it. Choose the one that index.html is in.`), ['', 'OK']);
      return null;
    }
    await store('readwrite', s => s.put(dir, place)).catch(() => null);
    return dir;
  }

  async function save() {
    const changed = changedFiles();
    if (!changed.length) return;
    if (!window.showDirectoryPicker) return download(changed);
    try {
      const dir = await findFolder();
      if (!dir) return;
      const other = [];
      for (const f of changed) if (parse(f, await readFile(dir, f)) !== textOf(f, state.saved[f])) other.push(f);
      if (other.length && await ask('Changed somewhere else, too', [h('p', {}, 'Since you opened this page, somebody else changed:'), h('ul', {}, other.map(f => h('li', {}, h('code', {}, f)))),
        h('p', {}, 'If you save now, those changes are lost. To keep them, cancel, note down what you did to these files and reload the page.')], ['', 'Cancel'], ['go', 'Save anyway']) !== 'go') return;
      for (const f of changed) await writeFile(dir, f, textOf(f, state.files[f]));
      state.saved = { ...state.saved, ...Object.fromEntries(changed.map(f => [f, state.files[f]])) };
      last = {};
      refresh();
      toast(h('b', {}, 'Saved. '), 'To pass it on, open GitHub Desktop, write a few words about what you changed, press Commit and then Push.');
    } catch (err) {
      if (err.name !== 'AbortError') await ask('That did not work', h('p', {}, `The browser says: ${err.message}. Your changes are still here; try again.`), ['', 'OK']);
    }
  }

  async function download(changed) {
    const answer = await ask('This browser can\'t save into a folder', [h('p', {}, 'It is easier in Chrome or Edge. You can also download the changed files and put them into the folder ', h('b', {}, 'messages'), ' yourself:'),
      h('ul', {}, changed.map(f => h('li', {}, h('code', {}, f.slice(9)))))], ['go', 'Download'], ['', 'Cancel']);
    if (!answer) return;
    for (const f of changed) {
      const url = URL.createObjectURL(new Blob([textOf(f, state.files[f])], { type: 'text/javascript' }));
      h('a', { href: url, download: f.slice(9) }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  }
})();
