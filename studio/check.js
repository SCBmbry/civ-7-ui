// Checks all files the way the bot does before it takes them over, and more: node studio/check.js
// With --fix it also writes every file in the same tidy form and brings studio/list.js up to date.
const fs = require('fs'), path = require('path');
const Render = require('./render.js');

const root = path.join(__dirname, '..'), fix = process.argv.includes('--fix');
const problems = [], hints = [];
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const names = (dir, end) => (fs.existsSync(path.join(root, dir)) ? fs.readdirSync(path.join(root, dir)) : [])
  .filter(f => f.endsWith(end)).map(f => f.slice(0, f.length - end.length)).sort();

// Every file is one call with plain JSON, such as message("queue", {...});
function load(file, kind) {
  const text = read(file);
  const m = /^\s*(?:\/\/[^\n]*\n\s*)*(\w+)\((?:"([a-z0-9-]+)",\s*)?([\[{][\s\S]*[\]}])\s*\);?\s*$/.exec(text);
  if (!m || m[1] !== kind) return void problems.push(`${file}: the file must hold one ${kind}(...); and nothing else.`);
  try {
    const value = JSON.parse(m[3]);
    const good = Render.tidy(kind, m[2], value);
    if (fix && good !== text) fs.writeFileSync(path.join(root, file), good);
    if (!fix && good !== text) hints.push(`${file}: could be tidier; "node studio/check.js --fix" does it.`);
    const id = path.basename(file, '.js');
    if (m[2] && m[2] !== id) problems.push(`${file}: it says "${m[2]}" inside, but the file is called ${id}.`);
    return value;
  } catch (err) {
    const at = /position (\d+)/.exec(err.message);
    const line = at ? text.slice(0, text.indexOf(m[3]) + Number(at[1])).split('\n').length : 0;
    problems.push(`${file}${line ? `, line ${line}` : ''}: ${err.message}`);
  }
}

// The list keeps its order, because the page shows everything in that order. New files go to the end.
const listed = JSON.parse(/\(([\s\S]*)\)/.exec(read('studio/list.js'))[1]), list = {};
for (const [key, found] of Object.entries({ messages: names('messages', '.js').filter(n => n !== 'colors' && n !== 'shared'), pages: names('examples/pages', '.js'),
  pictures: names('wireframes', '').filter(n => !fs.existsSync(path.join(root, `pages/${n}.html`))) })) {
  listed[key] ||= [];
  list[key] = [...listed[key].filter(n => found.includes(n)), ...found.filter(n => !listed[key].includes(n))];
}
if (JSON.stringify(list) !== JSON.stringify(listed)) {
  if (fix) fs.writeFileSync(path.join(__dirname, 'list.js'), `// What index.html shows, in this order. "node studio/check.js --fix" adds new files at the end.\nlist(${JSON.stringify(list, null, 2)});\n`);
  else problems.push('studio/list.js does not list all files; "node studio/check.js --fix" adds them.');
}

const set = { colors: load('messages/colors.js', 'colors') || {}, shared: load('messages/shared.js', 'shared') || {}, messages: {} };
const examples = {};
for (const id of list.messages) {
  set.messages[id] = load(`messages/${id}.js`, 'message');
  if (fs.existsSync(path.join(root, `examples/${id}.js`))) examples[id] = load(`examples/${id}.js`, 'example');
  else problems.push(`examples/${id}.js is missing, so nobody can see what this message looks like.`);
}
for (const id of list.pages) load(`examples/pages/${id}.js`, 'example');
for (const id of [...list.pages, ...list.pictures]) for (const f of ['today.png', 'notes.md']) if (!fs.existsSync(path.join(root, `wireframes/${id}/${f}`))) problems.push(`wireframes/${id}/${f} is missing.`);

for (const [name, color] of Object.entries(set.colors)) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) problems.push(`messages/colors.js: ${name} must be a color like #3498DB, not ${JSON.stringify(color)}.`);
}

const TEXT = 'a text in quotes', YES = 'true or false';
const TYPES = {
  message: { blocks: 'a list', buttons: 'a list', parts: 'an object' },
  block: { side_by_side: YES, hidden: YES },
  button: {}, part: { cases: 'an object' },
};
const is = {
  [TEXT]: v => typeof v === 'string', [YES]: v => typeof v === 'boolean',
  'a list': Array.isArray, 'an object': v => v && typeof v === 'object' && !Array.isArray(v),
};
function keys(where, kind, o) {
  if (!is['an object'](o)) return void problems.push(`${where}: this must be an object in braces.`), false;
  for (const [k, v] of Object.entries(o)) {
    const want = TYPES[kind][k] || TEXT;
    if (!Render.KEYS[kind].includes(k)) problems.push(`${where}: "${k}" means nothing here. Possible: ${Render.KEYS[kind].join(', ')}.`);
    else if (!is[want](v)) problems.push(`${where}: "${k}" must be ${want}.`);
  }
  return true;
}
function parts(where, all = {}) {
  for (const [name, p] of Object.entries(all)) {
    if (!/^[a-z][a-z0-9_]*$/.test(name)) problems.push(`${where}, part "${name}": names have small letters, digits and _ only.`);
    if (keys(`${where}, part "${name}"`, 'part', p)) {
      for (const [k, v] of Object.entries(p.cases || {})) if (typeof v !== 'string') problems.push(`${where}, part "${name}", case "${k}" must be ${TEXT}.`);
    }
  }
}
parts('messages/shared.js', set.shared.parts);
for (const [id, m] of Object.entries(set.messages)) {
  const file = `messages/${id}.js`;
  if (!m || !keys(file, 'message', m)) continue;
  for (const k of ['name', 'group', 'shown']) if (!m[k]) problems.push(`${file}: "${k}" is missing.`);
  if (m.color && !m.color.includes('{') && !Render.hex(set, m.color)) problems.push(`${file}: the color "${m.color}" is neither in colors.js nor one like #3498DB.`);
  (m.blocks || []).forEach((b, i) => keys(`${file}, block ${i + 1}`, 'block', b));
  const seen = new Set();
  (m.buttons || []).forEach((row, i) => {
    if (!Array.isArray(row)) return void problems.push(`${file}, button row ${i + 1}: this must be a list.`);
    row.forEach(c => {
      if (keys(`${file}, button row ${i + 1}`, 'button', c) && !c.button === !c.menu) problems.push(`${file}, button row ${i + 1}: every entry is either a "button" or a "menu".`);
      if (!['', undefined, 'blue', 'gray', 'green', 'red'].includes(c.color)) problems.push(`${file}: buttons can be blue, gray, green or red, not "${c.color}".`);
      if (c.icon && !Render.isIcon(c.icon)) problems.push(`${file}: "${c.icon}" is no emoji, so Discord would refuse the message.`);
      const id = c.button || c.menu;
      if (seen.has(id)) problems.push(`${file}: the button or menu "${id}" is there twice, so Discord would refuse the message.`);
      seen.add(id);
    });
  });
  parts(file, m.parts);
}

if (!problems.length) {
  for (const [id, m] of Object.entries(set.messages)) {
    const file = `messages/${id}.js`, missing = new Set(), used = new Set(), visible = new Set();
    for (const e of examples[id]) {
      const seen = Render.render(set, id, e.data, e.buttons, { missing: name => missing.add(name), text: t => visible.add(t) });
      for (const n of seen.notes) hints.push(`${file}, example "${e.name}", ${n.where}: ${n.text}`);
      for (const b of e.buttons || []) used.add(b.name);
    }
    // What no example shows can't be seen in the preview either.
    const unseen = (what, t) => { if (t && !visible.has(t)) hints.push(`${file}: no example shows ${what}: ${JSON.stringify(t)}`); };
    (m.blocks || []).forEach(b => { if (!b.hidden) unseen('the block', b.text); });
    (m.buttons || []).flat().forEach(c => { if (!used.has(c.button || c.menu)) hints.push(`${file}: no example shows the button or menu ${c.button || c.menu}.`); });
    for (const [name, p] of Object.entries(m.parts || {})) {
      unseen(`"text" of {${name}}`, p.text);
      unseen(`"none" of {${name}}`, p.none);
      for (const [k, t] of Object.entries(p.cases || {})) unseen(`the case "${k}" of {${name}}`, t);
    }
    for (const name of missing) problems.push(`${file}: the bot has no value for {${name}} there, so nothing would be shown.`);
    const own = new Set((m.buttons || []).flat().map(c => c.button || c.menu));
    for (const name of used) if (!own.has(name)) problems.push(`${file}: the button or menu "${name}" is missing, so nobody could use it.`);
  }
}

for (const h of hints) console.log('Note: ' + h);
for (const p of problems) console.error('Problem: ' + p);
console.log(problems.length ? `${problems.length} to fix.` : `${list.messages.length} messages and ${list.pages.length} pages are fine.`);
process.exit(problems.length ? 1 : 0);
