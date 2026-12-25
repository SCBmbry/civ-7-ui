// Works index.html and the pages in Edge or Chrome without a window: plays a script, or takes pictures of every
// example and says what doesn't fit. For agents; it needs no packages. How to use it is in SKILL.md.
'use strict';
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), { pathToFileURL } = require('url');

const root = path.join(__dirname, '..', '..', '..'), out = path.join(__dirname, 'out');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const local = file => path.relative(root, file).replaceAll('\\', '/');
const help = () => /```text\n([\s\S]*?)```/.exec(fs.readFileSync(path.join(__dirname, 'SKILL.md'), 'utf8'))[1];
fs.mkdirSync(out, { recursive: true });

/* ------------------------------------------------------------------ in the page */

// Runs in every page before its own scripts. files are the ones in messages/.
function inPage(files) {
  const clean = s => (s || '').replace(/\s+/g, ' ').trim();
  const short = (s, n) => (clean(s).length > n ? clean(s).slice(0, n - 1) + '…' : clean(s));
  const shown = e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const front = () => [...document.querySelectorAll('dialog[open]')].pop() || document.body;
  const CONTROLS = 'button, a[href], summary, label.check, select, textarea, input:not([type=checkbox])';
  const name = e => clean(e.getAttribute('aria-label') || (e.labels?.[0] || e.matches('select, textarea, input') && e.closest('.field')?.querySelector('label') || e).innerText?.split('\n')[0] || e.title || e.placeholder);

  // Everything that can be read, line by line as it stands there, without the small pictures of messages.
  function lines() {
    const all = [''], line = () => { if (all.at(-1).trim()) all.push(''); }, add = text => { all[all.length - 1] += text; };
    const walk = e => {
      if (e.nodeType === Node.TEXT_NODE) {
        const kept = getComputedStyle(e.parentElement).whiteSpace.startsWith('pre') ? e.data.split('\n') : [e.data];
        return kept.forEach((text, i) => { if (i) line(); add(text.replace(/\s+/g, ' ')); });
      }
      if (e.nodeType !== Node.ELEMENT_NODE || !shown(e) || e.matches('script, style, svg, .ink, .mini')) return;
      const inside = e.matches('label') && e.control;
      if (e.matches('br')) line();
      else if (e.matches('nav')) [line(), add(`left: ${[...e.querySelectorAll('a')].map(name).join(' | ')}`), line()];
      else if (e.matches('button, summary') && !e.closest('.dc')) add(` [${name(e)}${e.getAttribute('aria-pressed') === 'true' ? ', on' : ''}${e.disabled ? ', off' : ''}]`);
      else if (e.matches('select')) add(` [${name(e)}: ${clean(e.selectedOptions[0]?.text)}, menu of ${e.options.length}]`);
      else if (e.matches('textarea, input')) [line(), add(e.type === 'checkbox' ? `[${e.checked ? 'x' : ' '}] ${clean(e.labels[0]?.innerText)}` : `${name(e)} = ${JSON.stringify(e.value)}`), line()];
      else if (e.matches('iframe')) add(`(${e.getAttribute('src')})`);
      else if (inside) { if (e.contains(inside)) walk(inside); } // The control says its name itself.
      else {
        const block = !getComputedStyle(e).display.startsWith('inline'), cell = e.matches('td, th');
        if (cell) add('  '); else if (block) line();
        e.childNodes.forEach(walk);
        if (block && !cell) line();
      }
    };
    walk(front());
    return { place: location.pathname + location.hash.replace(/\/\d+$/, ''), box: front().tagName, all: all.map(l => l.trim()).filter(Boolean) };
  }

  // One of several things with the same text is chosen by its place: "Ann #2".
  function one(hits, wanted, others) {
    const n = Number(/ #(\d+)$/.exec(wanted)?.[1]);
    if (!hits.length) throw new Error(`nothing has the text "${wanted}"${others.length ? `, only: ${others.join(' | ')}` : ''}`);
    const where = e => `${(e.closest || e.parentElement.closest).call(e.closest ? e : e.parentElement, 'nav, main, aside, dialog, body').tagName.toLowerCase()}: ${short(e.data || name(e), 40)}`;
    if (!hits[n ? n - 1 : 0] || (hits.length > 1 && !n)) throw new Error(`choose one of these by adding its number: ${hits.map((e, i) => `#${i + 1} ${where(e)}`).join(' | ')}`);
    return hits[n ? n - 1 : 0];
  }
  function find(kind, wanted) {
    const low = wanted.replace(/ #\d+$/, '').toLowerCase(), all = [...front().querySelectorAll(kind)].filter(shown);
    const same = all.filter(e => name(e).toLowerCase() === low);
    return { hits: same.length ? same : all.filter(e => name(e).toLowerCase().includes(low)), all: all.map(name) };
  }
  function place(wanted) {
    let { hits } = find(CONTROLS, wanted), spot;
    if (!hits.length) {
      const walk = document.createTreeWalker(front(), NodeFilter.SHOW_TEXT), low = wanted.replace(/ #\d+$/, '').toLowerCase();
      while (walk.nextNode()) if (walk.currentNode.data.toLowerCase().includes(low) && shown(walk.currentNode.parentElement)) hits.push(walk.currentNode);
    }
    const e = one(hits, wanted, []), box = e.nodeType === Node.TEXT_NODE ? e.parentElement : e;
    if (box.disabled) throw new Error(`"${wanted}" is switched off`);
    box.scrollIntoView({ block: 'center', behavior: 'instant' });
    if (box === e) spot = e.getBoundingClientRect();
    else {
      const range = document.createRange(), at = e.data.toLowerCase().indexOf(wanted.replace(/ #\d+$/, '').toLowerCase());
      range.setStart(e, at);
      range.setEnd(e, at + wanted.replace(/ #\d+$/, '').length);
      spot = range.getClientRects()[0];
    }
    const x = spot.x + spot.width / 2, y = spot.y + spot.height / 2, there = document.elementFromPoint(x, y);
    if (!there || !(box.contains(there) || there.contains(box))) throw new Error(`"${wanted}" is ${there ? `behind "${short(there.innerText, 60)}"` : 'outside of the window'}`);
    return { x, y, area: (box.closest('[draggable=true]') || box).getBoundingClientRect().toJSON() };
  }
  function focus(wanted) {
    const { hits, all } = find('textarea, input:not([type=checkbox])', wanted), e = one(hits, wanted, all);
    e.focus();
    if (e.type !== 'color') return e.select();
    return 'color';
  }
  function set(wanted, value) {
    const { hits, all } = find('select, input[type=color]', wanted), e = one(hits, wanted, all);
    const option = e.options && [...e.options].find(o => clean(o.text).toLowerCase().includes(value.toLowerCase()));
    if (e.options && !option) throw new Error(`the menu has no "${value}", only: ${[...e.options].map(o => clean(o.text)).join(' | ')}`);
    e.value = option ? option.value : value.toLowerCase();
    if (option) option.selected = true;
    for (const type of ['input', 'change']) e.dispatchEvent(new Event(type, { bubbles: true }));
  }

  // What people can't read: text beyond the window, cut off by a box around it, or on top of other text.
  function misfits(part) {
    const found = new Map(), all = [], area = part ? document.querySelector(part) : document.body;
    const where = e => [e.parentElement, e].filter(x => x && x !== document.body).map(x => x.tagName.toLowerCase() + [...x.classList].slice(0, 1).map(c => '.' + c).join('')).join(' ');
    const say = (what, e, text) => {
      const f = found.get(what + where(e)) || { what, where: where(e), text: short(text, 50), more: -1 };
      found.set(what + where(e), { ...f, more: f.more + 1 });
    };
    const walk = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const text = walk.currentNode, e = text.parentElement, range = document.createRange();
      if (!text.data.trim() || !shown(e) || e.closest('script, style, option')) continue;
      range.selectNodeContents(text);
      for (const r of range.getClientRects()) {
        if (r.width < 1) continue;
        let what = '';
        for (let box = e; box && box !== document.documentElement && !what; box = box.parentElement) {
          const s = getComputedStyle(box), b = box.getBoundingClientRect(), hides = /hidden|clip/;
          if (s.overflowX !== 'visible' && Math.max(r.right - b.right, b.left - r.left) > 1) what = !hides.test(s.overflowX) ? 'only shows after scrolling sideways' : s.textOverflow === 'ellipsis' ? 'ends in "…"' : 'is cut off';
          else if (hides.test(s.overflowY) && r.bottom - b.bottom > r.height / 4) what = 'is cut off below';
        }
        if (!what && (r.right > innerWidth + 1 || r.left < -1)) what = 'is outside of the window';
        if (what) say(what, e, text.data); else all.push({ r, e, text });
      }
    }
    all.sort((a, b) => a.r.top - b.r.top);
    all.forEach((a, i) => {
      for (const b of all.slice(i + 1)) {
        if (b.r.top >= a.r.bottom) break;
        const wide = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), high = Math.min(a.r.bottom, b.r.bottom) - b.r.top;
        if (a.text !== b.text && wide > 2 && high > Math.min(a.r.height, b.r.height) * .4) say(`is on top of "${short(a.text.data, 30)}"`, b.e, b.text.data);
      }
    });
    const wider = document.documentElement.scrollWidth - innerWidth;
    return [...(wider > 0 ? [`the page is ${wider} px wider than the window`] : []), ...[...found.values()].map(f => `"${f.text}"${f.more ? ` and ${f.more} more` : ''} ${f.what} (${f.where})`)];
  }

  // "Save" gets a folder that only exists here. It is a File for the browser, because the page keeps the folder in
  // its memory (IndexedDB), and only an object of the browser's own comes back from there as it was.
  const disk = { ...files };
  Object.assign(File.prototype, {
    requestPermission: async () => 'granted',
    getDirectoryHandle: async () => ({ getFileHandle: async file => ({
      getFile: async () => new File([disk[file]], file),
      createWritable: async () => ({ write: async text => { disk[file] = text; }, close: async () => {} }),
    }) }),
  });
  window.showDirectoryPicker = async () => new File([], 'civ7-ui');
  window.look = { lines, place, focus, set, misfits, disk };
}

/* ------------------------------------------------------------------ the browser */

function findBrowser() {
  const all = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/microsoft-edge'];
  const found = all.find(f => f && fs.existsSync(f));
  if (!found) throw new Error('this needs Edge or Chrome; set BROWSER_PATH if it is somewhere unusual');
  return found;
}

const page = { width: 1440, height: 900, said: '', trouble: [], notes: [] };

// The browser listens to a pipe, so it ends together with this program, however that ends.
async function start() {
  const isRunning = pid => { try { return process.kill(pid, 0); } catch { return false; } };
  const remove = dir => { try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); } catch { /* The next run does it. */ } };
  fs.readdirSync(out).filter(f => /^browser-\d+$/.test(f) && !isRunning(Number(f.slice(8)))).forEach(f => remove(path.join(out, f)));
  const profile = path.join(out, `browser-${process.pid}`);
  const browser = spawn(findBrowser(), ['--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--disable-sync', '--disable-background-networking', '--disable-component-update', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const waiting = new Map();
  let last = 0, rest = '', session;
  browser.stdio[4].setEncoding('utf8').on('data', text => {
    const all = (rest + text).split('\0');
    rest = all.pop();
    for (const { id, result, error, method, params } of all.map(m => JSON.parse(m))) {
      if (id) error ? waiting.get(id).fail(new Error(error.message)) : waiting.get(id).done(result);
      else if (method === 'Page.loadEventFired') page.loaded?.();
      else if (method === 'Page.javascriptDialogOpening') {
        page.notes.push(`(the browser asked${params.message ? ` "${params.message}"` : ' whether to leave the page'}, and got OK)`);
        page.call('Page.handleJavaScriptDialog', { accept: true });
      } else if (method === 'Runtime.exceptionThrown') page.trouble.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text);
      else if (method === 'Log.entryAdded' && params.entry.level === 'error') page.trouble.push(`${params.entry.text} ${params.entry.url || ''}`);
      else if (method === 'Input.dragIntercepted') page.dragged?.(params.data);
    }
  });
  browser.on('exit', () => waiting.forEach(w => w.fail(new Error('the browser has ended'))));
  page.call = (method, params = {}) => new Promise((done, fail) => {
    waiting.set(++last, { done, fail });
    browser.stdio[3].write(JSON.stringify({ id: last, method, params, sessionId: session }) + '\0');
  });
  page.end = () => new Promise(done => { browser.on('exit', done); browser.stdio[3].end(); }).then(() => remove(profile));

  const { targetInfos } = await page.call('Target.getTargets');
  ({ sessionId: session } = await page.call('Target.attachToTarget', { targetId: targetInfos.find(t => t.type === 'page').targetId, flatten: true }));
  for (const part of ['Page', 'Runtime', 'Log']) await page.call(`${part}.enable`);
  // Where a page is see-through, pictures are green, like the game behind the overlay.
  await page.call('Emulation.setDefaultBackgroundColorOverride', { color: { r: 92, g: 111, b: 82, a: 1 } });
  const files = Object.fromEntries(fs.readdirSync(path.join(root, 'messages')).map(f => [f, read(`messages/${f}`)]));
  await page.call('Page.addScriptToEvaluateOnNewDocument', { source: `(${inPage})(${JSON.stringify(files)})` });
}

async function run(code) {
  const { result, exceptionDetails: wrong } = await page.call('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true, userGesture: true });
  if (wrong) throw new Error((wrong.exception?.description || wrong.text).replace(/^Error: |\n\s+at .*/g, ''));
  return result.value;
}
const look = (what, ...args) => run(`look.${what}(...${JSON.stringify(args)})`);

// Waits until the page hasn't changed for a moment.
const settle = () => run(`new Promise(done => {
  let last = performance.now();
  const start = last, seen = new MutationObserver(() => { last = performance.now(); });
  seen.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  const wait = setInterval(() => {
    if (performance.now() - last < 100 && performance.now() - start < 5000) return;
    clearInterval(wait); seen.disconnect(); document.fonts.ready.then(() => done());
  }, 25);
})`);

async function size(width, height) {
  await page.call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
}

// "match/3" is a place in index.html, "pages/overlay.html?example=2" a page alone.
async function open(address, wide = 1440, high = 900) {
  Object.assign(page, { width: wide, height: high, open: true });
  await size(wide, high);
  const [file, more] = /^pages\/|^index/.test(address) ? address.split(/(?=[?#])/) : ['index.html', `#${address}`];
  if (!fs.existsSync(path.join(root, file))) throw new Error(`there is no ${file}`);
  const loaded = new Promise(done => { page.loaded = done; });
  const { loaderId } = await page.call('Page.navigate', { url: pathToFileURL(path.join(root, file)).href + (more || '') });
  if (loaderId) { // Another place in the same file doesn't load anything.
    await loaded;
    page.shown = null;
  }
  await settle();
  page.files = await run('look.disk'); // What is in the folder before anything gets saved.
}

// A picture of the window, of one part of it, or of the whole page. A bare name goes to out/. If the window is
// too small for it, it grows and stays like that.
async function picture(name, part) {
  const file = name.includes('/') ? path.join(root, name) : path.join(out, name);
  const measure = () => run(`(() => {
    const e = ${JSON.stringify(part || '')}, all = document.documentElement;
    if (!e) return { x: 0, y: 0, width: innerWidth, height: innerHeight };
    const r = e === 'page' ? { x: 0, y: 0, width: innerWidth, height: all.scrollHeight } : document.querySelector(e)?.getBoundingClientRect();
    if (!r) throw new Error('there is no ' + e + ' here');
    return { x: Math.max(0, r.x), y: r.y, width: Math.min(r.width, innerWidth), height: r.height };
  })()`);
  let clip = await measure();
  if (clip.y < 0 || clip.y + clip.height > page.height) {
    await size(page.width, Math.min(4000, Math.ceil(clip.height + (part === 'page' ? 0 : page.height))));
    await settle();
    clip = await measure();
  }
  const { data } = await page.call('Page.captureScreenshot', { format: 'png', clip: { ...clip, height: Math.min(clip.height, 4000), scale: 1 } });
  fs.writeFileSync(file, Buffer.from(data, 'base64'));
  return `${local(file)} (${Math.round(clip.width)}x${Math.round(Math.min(clip.height, 4000))})`;
}

/* ------------------------------------------------------------------ the script */

const KEYS = { enter: [13, '\r'], tab: [9], escape: [27], delete: [46], backspace: [8], arrowup: [38], arrowdown: [40], arrowleft: [37], arrowright: [39] };

async function press(keys) {
  const all = keys.split('+'), key = all.pop(), low = key.toLowerCase(), [code, text] = KEYS[low] || [key.toUpperCase().charCodeAt(0)];
  const modifiers = all.reduce((sum, m) => sum + ({ alt: 1, ctrl: 2, shift: 8 }[m.toLowerCase()] || 0), 0);
  if (!KEYS[low] && key.length > 1) throw new Error(`there is no key "${key}", only letters and ${Object.keys(KEYS).join(', ')}`);
  const what = { key: KEYS[low] ? low.replace(/^arrow|^./g, s => (s === 'arrow' ? 'Arrow' : s.toUpperCase())).replace(/^Arrow(.)/, (_, c) => 'Arrow' + c.toUpperCase()) : key, windowsVirtualKeyCode: code, modifiers };
  await page.call('Input.dispatchKeyEvent', { type: 'keyDown', ...what, text: modifiers & 3 ? undefined : text || (KEYS[low] ? undefined : key) });
  await page.call('Input.dispatchKeyEvent', { type: 'keyUp', ...what });
}
const mouse = (type, x, y) => page.call('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });

const commands = {
  async page(rest) {
    const [, address, wide, high] = /^(.*?)(?:\s+(\d+)x(\d+))?$/.exec(rest);
    await open(address, Number(wide) || undefined, Number(high) || undefined);
  },
  async click(text) {
    const { x, y } = await look('place', text);
    for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await mouse(type, x, y);
  },
  async fill(rest) {
    const [name, text] = split(rest);
    if (await look('focus', name) === 'color') return look('set', name, text);
    if (text) await page.call('Input.insertText', { text }); else await press('Delete');
  },
  choose: rest => look('set', ...split(rest)),
  async drag(rest) {
    const [, from, where, to] = /^(.+) ([<>]) (.+)$/.exec(rest) || [];
    if (!to) throw new Error('drag TEXT > TEXT puts the first behind the second, drag TEXT < TEXT in front of it');
    const a = await look('place', from), caught = new Promise((done, fail) => { page.dragged = done; setTimeout(() => fail(new Error(`"${from}" can't be dragged`)), 2000); });
    await page.call('Input.setInterceptDrags', { enabled: true });
    for (const [type, by] of [['mouseMoved', 0], ['mousePressed', 0], ['mouseMoved', 6], ['mouseMoved', 12]]) await mouse(type, a.x + by, a.y + by);
    const data = await caught, { area } = await look('place', to), part = where === '>' ? .9 : .1;
    const at = { x: area.x + area.width * part, y: area.y + area.height * part };
    for (const type of ['dragEnter', 'dragOver', 'drop']) await page.call('Input.dispatchDragEvent', { type, ...at, data });
    await mouse('mouseReleased', at.x, at.y);
    await page.call('Input.setInterceptDrags', { enabled: false });
  },
  press,
  async picture(rest) {
    const [name, ...part] = rest.split(' '), done = await picture(name, part.join(' '));
    await size(page.width, page.height);
    await settle();
    return [done];
  },
  text: () => { page.shown = null; },
  async misfits(part) {
    const all = await look('misfits', part);
    return all.length ? all : ['everything fits'];
  },
  async js(code) {
    const value = await run(code);
    await settle();
    page.files = await run('look.disk');
    return value === undefined ? [] : [typeof value === 'string' ? value : JSON.stringify(value)];
  },
  expect: text => { if (!page.said.includes(text)) throw new Error('the last command didn\'t print that'); },
  never: text => { if (page.said.includes(text)) throw new Error('the last command did print that'); },
};
function split(rest) {
  const at = `${rest} `.indexOf(' = ');
  if (at < 0) throw new Error('NAME = TEXT');
  return [rest.slice(0, at), rest.slice(at + 3)];
}

// What is on the page now and wasn't before, and what "Save" has written.
async function news() {
  await settle();
  const { place, box, all } = await look('lines'), fresh = [];
  if (page.shown?.place !== place) page.shown = { place, BODY: page.shown?.BODY.filter(l => l.startsWith('left: ')) || [] }; // Only the list on the left is the same everywhere.
  const old = [...page.shown[box] || []];
  for (const l of all) if (old.includes(l)) old.splice(old.indexOf(l), 1); else fresh.push(l);
  page.shown[box] = all;
  for (const [file, text] of Object.entries(await run('look.disk'))) {
    const before = page.files[file] || '';
    if (text === before) continue;
    page.files[file] = text;
    fs.mkdirSync(path.join(out, 'saved'), { recursive: true });
    fs.writeFileSync(path.join(out, 'saved', file), text);
    const only = (a, b, sign) => a.split('\n').filter(l => !b.split('\n').includes(l)).map(l => `  ${sign} ${l.trim()}`);
    fresh.push(`(saved messages/${file}, as ${local(path.join(out, 'saved', file))})`, ...only(before, text, '-'), ...only(text, before, '+'));
  }
  return [...page.notes.splice(0), ...fresh];
}

async function play(text, quiet) {
  let count = 0, before = [];
  for (const [n, line] of text.replace(/^\ufeff/, '').split(/\r?\n/).entries()) {
    const [, word, rest] = /^\s*(\S*)\s*(.*?)\s*$/.exec(line);
    if (!word || word.startsWith('#')) continue;
    count++;
    const lines = [`\n> ${line.trim()}`];
    try {
      if (!Object.hasOwn(commands, word)) throw new Error(`there is no command "${word}", only:\n${help()}`);
      if (!page.open && word !== 'page') await open('');
      const answer = await commands[word](rest);
      if (word !== 'expect' && word !== 'never') {
        lines.push(...(answer || await news()).map(l => `  ${l}`));
        page.said = lines.slice(1).join('\n');
      }
      if (page.trouble.length) throw new Error(`the page reports errors:\n${page.trouble.splice(0).join('\n')}`);
    } catch (err) {
      if (quiet) console.log([...before, ...lines].join('\n'));
      throw new Error(`line ${n + 1}, ${line.trim()}\n${err.message}`);
    }
    if (!quiet) console.log(lines.join('\n'));
    if (word !== 'expect' && word !== 'never') before = lines;
  }
  return `All ${count} commands went well`;
}

/* ------------------------------------------------------------------ pictures of every example */

async function all(names) {
  const listed = JSON.parse(/\(([\s\S]*)\)/.exec(read('studio/list.js'))[1]);
  let count = 0, wrong = 0;
  for (const id of names.length ? names : listed.pages) {
    const isPage = listed.pages.includes(id), file = `examples/${isPage ? 'pages/' : ''}${id}.js`;
    if (!isPage && !listed.messages.includes(id)) throw new Error(`there is no page or message "${id}", only: ${[...listed.pages, ...listed.messages].join(', ')}`);
    const examples = JSON.parse(/\(\s*"[^"]*",\s*([\s\S]*)\)/.exec(read(file))[1]);
    // The overlay is for OBS and not for phones. It is the only page without a line about the viewport.
    const widths = !isPage ? [1440, 390] : read(`pages/${id}.html`).includes('name="viewport"') ? [1440, 768, 390] : [1920, 800];
    for (const [n, { name }] of examples.entries()) {
      console.log(`\n${id}, example ${n + 1} of ${examples.length}: ${name}`);
      for (const width of widths) {
        if (isPage) await open(`pages/${id}.html?example=${n + 1}`, width);
        else {
          await open(`${id}/${n}`, 1440, 3000);
          await commands.click(width < 600 ? 'Phone' : 'Computer');
          await settle();
        }
        console.log(`  ${await picture(`${id}-${n + 1}-${width}.png`, isPage ? 'page' : '.stage')}`);
        for (const l of [...await look('misfits', isPage ? '' : '.stage'), ...page.trouble.splice(0)]) {
          console.log(`    ! ${l}`);
          wrong++;
        }
        count++;
      }
    }
  }
  return `${count} pictures, ${wrong ? `${wrong} things don't fit` : 'everything fits'}`;
}

/* ------------------------------------------------------------------ */

(async () => {
  const args = process.argv.slice(2), quiet = args[0] === '-q' && args.shift(), began = Date.now();
  if (args[0]?.startsWith('-')) return console.log(`node ${local(__filename)} all [NAME ...]\nnode ${local(__filename)} [-q] [SCRIPT ...]    (no file: reads the script from its input)\n\n${help()}`);
  await start();
  const end = args[0] === 'all' ? await all(args.slice(1)) : await play(args.length ? args.map(f => fs.readFileSync(f, 'utf8')).join('\n') : fs.readFileSync(0, 'utf8'), quiet);
  console.log(`\n${end}, in ${((Date.now() - began) / 1000).toFixed(1)} s.`);
})().catch(err => {
  console.log(`FAILED: ${err.message}`);
  process.exitCode = 1;
}).finally(() => page.end?.());
