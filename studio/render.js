// Turns a message file and the bot's values into the message Discord gets. The bot does the same in
// internal/design of civ7-core, and a test there compares the two, so change both or neither.
const Render = (() => {
  const LIMITS = {
    title: 256, text: 4000, blocks: 25, blockBytes: 1000, footer: 2048, message: 6000, content: 1950,
    rows: 5, perRow: 5, button: 80, menu: 150, option: 100, options: 25,
  };
  const NAME = /\{([a-z][a-z0-9_]*)\}/g;

  // A scope finds a value in the entry of a list first and then in everything around it.
  const inside = (scope, v) => (v && typeof v === 'object' && !Array.isArray(v) ? { values: v, parent: scope } : scope);
  const isEmpty = v => v == null || v === '' || v === 0 || v === false || (Array.isArray(v) && !v.length);

  // Marks tell the preview which text file and value a piece of the message came from (see watch.mark).
  // They are invisible and don't count.
  const MARKS = /[\uE000-\uF8FF]/g, bare = s => s.replace(MARKS, '');
  const count = s => [...bare(s)].length;
  const bytes = s => new TextEncoder().encode(bare(s)).length;
  const trim = s => (bare(s).trim() ? s.replace(/^[\s\uE000-\uF8FF]+|[\s\uE000-\uF8FF]+$/g, ends => ends.replace(/\s/g, '')) : '');

  // Discord refuses a message with a block without title, a button without text or nothing at all, so
  // there is always something.
  const NO_TITLE = '\u200b', NO_TEXT = '…';

  function plain(v) {
    if (typeof v === 'boolean') return v ? 'yes' : 'no';
    if (Array.isArray(v)) return v.every(x => typeof x === 'string') ? v.join(', ') : '';
    return typeof v === 'string' || typeof v === 'number' ? String(v) : '';
  }

  function shorten(s, limit, mark) {
    if (count(s) <= limit) return s;
    let left = limit - count(mark), out = '';
    for (const c of s) {
      left -= count(c);
      if (left < 0) break;
      out += c;
    }
    return out + mark;
  }

  function cut(s, limit) {
    if (bytes(s) <= limit) return s;
    let used = 0, out = '';
    for (const c of s) {
      used += bytes(c);
      if (used > limit - 3) break;
      out += c;
    }
    return out + '...';
  }

  // render(set, id, data, buttons) builds one message. set holds the files: { messages, colors, shared }.
  // watch may hold functions that hear about it:
  //   missing(name, where)          names without a value
  //   text(t)                       every text that was used
  //   place(where, scope, slot, v)  every place that was written to, with the values it could use; for
  //                                 "part ..." also which of its texts was used ("text", "none", "case ...")
  //   mark(kind, name, slot, text)  returns the text of a "part" or "value" with marks around it
  function render(set, id, data, buttons = [], watch = {}) {
    const file = set.messages[id];
    const parts = { ...set.shared.parts, ...file.parts };
    const notes = [];
    const top = { values: data || {}, parent: null };
    const mark = watch.mark || ((kind, name, slot, text) => text);
    let here = '';

    function get(scope, name) {
      for (let s = scope; s; s = s.parent) if (Object.hasOwn(s.values, name)) return s.values[name];
      if (name) watch.missing?.(name, here);
      return undefined;
    }

    // Fills in the names in a text. Inside of a part, the part's own name means the plain value.
    function expand(text, scope, open = []) {
      watch.text?.(text);
      return (text || '').replace(NAME, (_, name) => {
        const v = get(scope, name);
        const part = Object.hasOwn(parts, name) ? parts[name] : null;
        if (!part || open.includes(name)) return mark('value', name, '', plain(v));
        const now = [...open, name];
        const write = (slot, text, scope) => {
          watch.place?.('part ' + name, scope, slot, v);
          return mark('part', name, slot, expand(text, scope, now));
        };
        if (Array.isArray(v) && v.length) {
          return v.map(entry => write('text', part.text, inside(scope, typeof entry === 'string' ? { item: entry } : entry))).join(part.between || '');
        }
        const key = plain(v);
        const known = part.cases ? !Array.isArray(v) && Object.hasOwn(part.cases, key) : !isEmpty(v);
        if (!known) return write('none', part.none, scope);
        return part.cases ? write('case ' + key, part.cases[key], inside(scope, v)) : write('text', part.text, inside(scope, v));
      });
    }

    function line(where, text, scope, limit, end = '...') {
      watch.place?.(here = where, scope);
      const full = expand(text, scope), short = shorten(full, limit, end);
      if (short !== full) notes.push({ where, text: `Longer than the ${limit} characters Discord allows, so the end is cut off.` });
      return short;
    }

    const nothing = where => (notes.push({ where, text: `Nothing would be left of this message, so it says "${NO_TEXT}".` }), NO_TEXT);
    const out = { content: '', embed: null, rows: rows(), notes };
    if (file.content !== undefined) {
      out.content = line('content', file.content, top, LIMITS.content) || nothing('content');
      if (!file.title && !file.text && !file.blocks?.length && !file.footer) return out;
    }

    const embed = out.embed = {
      color: hex(set, bare(expand(file.color, top))),
      title: line('title', file.title, top, LIMITS.title),
      text: line('text', file.text, top, LIMITS.text),
      blocks: blocks(),
      footer: line('footer', file.footer, top, LIMITS.footer),
      image: bare(expand(file.image, top)),
    };
    if (!embed.title && !embed.text && !embed.blocks.length && !embed.footer && !embed.image) embed.text = nothing('text');
    fit(embed);
    return out;

    function blocks() {
      const list = [];
      (file.blocks || []).forEach((b, at) => {
        if (b.hidden) return;
        const add = scope => {
          const where = 'block ' + at;
          watch.place?.(here = where, scope);
          const full = trim(expand(b.text, scope)), text = cut(full, LIMITS.blockBytes);
          if (!text) return; // Discord refuses a block without text
          if (list.length === LIMITS.blocks) return void notes.push({ where, text: `Discord allows ${LIMITS.blocks} blocks, so this one is left out.` });
          if (text !== full) notes.push({ where, text: 'Longer than the 1,000 characters Discord allows for a block, so the end is cut off.' });
          list.push({ at, title: line(where, b.title, scope, LIMITS.title) || NO_TITLE, text, side: !!b.side_by_side });
        };
        if (b.each) {
          const entries = get(top, b.each);
          if (Array.isArray(entries)) entries.forEach(entry => typeof entry === 'object' && add(inside(top, entry)));
        } else {
          const v = b.if ? get(top, b.if) : null;
          if (!b.if || !isEmpty(v)) add(inside(top, v));
        }
      });
      return list;
    }

    // Discord refuses a message that is too long as a whole, so the last blocks go first.
    function fit(embed) {
      let left = LIMITS.message - count(embed.title) - count(embed.footer);
      const text = shorten(embed.text, left, '...');
      if (text !== embed.text) notes.push({ where: 'text', text: `The whole message would be longer than the ${LIMITS.message} characters Discord allows, so the end is cut off.` });
      embed.text = text;
      left -= count(text);
      for (const [i, b] of embed.blocks.entries()) {
        left -= count(b.title);
        const text = left < 3 ? '' : shorten(b.text, left, '...');
        if (text !== b.text) notes.push({ where: 'block ' + b.at, text: 'The whole message is longer than the 6,000 characters Discord allows, so the end is missing.' });
        if (left < 3) return void embed.blocks.splice(i);
        b.text = text;
        left -= count(text);
      }
    }

    // The buttons and menus that are there now, in the rows of the file. A menu has a row of its own.
    function rows() {
      const all = [];
      const add = row => {
        if (!row.length) return;
        if (all.length < LIMITS.rows) all.push(row);
        else notes.push({ where: `button ${row[0].row} ${row[0].at}`, text: `Discord allows ${LIMITS.rows} rows of buttons, so this row is left out.` });
      };
      (file.buttons || []).forEach((list, row) => {
        let now = [];
        const flush = () => { add(now); now = []; };
        list.forEach((c, at) => buttons.forEach(use => {
          if (!use.name) return;
          const where = `button ${row} ${at}`;
          if (use.name === c.menu) {
            flush();
            add([menu(c, use, where, row, at)]);
          } else if (use.name === c.button) {
            if (now.length === LIMITS.perRow) flush();
            now.push(use.product
              ? { row, at, buy: use.product, disabled: !!use.disabled }
              : { row, at, text: line(where, c.text, inside(top, use.values), LIMITS.button, '…') || (c.icon ? '' : NO_TEXT), color: use.link ? 'link' : c.color || 'gray', icon: c.icon || '', link: use.link || '', disabled: !!use.disabled });
          }
        }));
        flush();
      });
      return all;
    }

    function menu(c, use, where, row, at) {
      const scope = inside(top, use.values);
      return {
        row, at, menu: true, disabled: !!use.disabled,
        text: line(where, c.text, scope, LIMITS.menu, '…'),
        min: use.max ? use.min || 0 : 1,
        max: use.max || 1,
        options: (use.options || []).slice(0, LIMITS.options).map(o => ({
          text: line(where + ' option', c.option, inside(scope, o.values), LIMITS.option, '…') || NO_TEXT,
          hint: line(where + ' option', c.hint, inside(scope, o.values), LIMITS.option, '…'),
          chosen: !!o.chosen,
        })),
      };
    }
  }

  // The color of a name from colors.js, or one like #3498DB; nothing if it is neither.
  function hex(set, name) {
    const color = Object.hasOwn(set.colors, name) ? set.colors[name] : name;
    return /^#[0-9a-f]{6}$/i.test(color) ? color.toUpperCase() : '';
  }

  // The keys a file may have, in the order they are written.
  const KEYS = {
    message: ['name', 'group', 'shown', 'color', 'content', 'title', 'text', 'image', 'blocks', 'footer', 'buttons', 'parts'],
    block: ['title', 'text', 'side_by_side', 'if', 'each', 'hidden'],
    button: ['button', 'menu', 'text', 'color', 'icon', 'option', 'hint'],
    part: ['text', 'between', 'none', 'cases'],
  };

  function sorted(kind, o) {
    const keys = [...KEYS[kind].filter(k => k in o), ...Object.keys(o).filter(k => !KEYS[kind].includes(k))];
    return Object.fromEntries(keys.map(k => [k, o[k]]));
  }

  const WIDTH = 160, LONG = ['blocks', 'buttons', 'parts'];

  function one(v) {
    if (Array.isArray(v)) return `[${v.map(one).join(', ')}]`;
    if (!v || typeof v !== 'object') return JSON.stringify(v);
    return `{${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${one(x)}`).join(', ')}}`;
  }

  // Keeps on one line what fits there, so that a change shows as a change of few lines. before is how
  // much is on the line already.
  function json(v, indent, before) {
    const short = one(v);
    if (!v || typeof v !== 'object' || short.length < 3 || before + short.length <= WIDTH) return short;
    const more = indent + '  ', [open, close] = Array.isArray(v) ? '[]' : '{}';
    const lines = Array.isArray(v)
      ? v.map(x => more + json(x, more, more.length))
      : Object.entries(v).map(([k, x]) => {
        const start = `${more}${JSON.stringify(k)}: `;
        return start + json(x, more, LONG.includes(k) ? Infinity : start.length);
      });
    return `${open}\n${lines.join(',\n')}\n${indent}${close}`;
  }

  // The text of a file: tidy('message', 'match', {...}), tidy('colors', '', {...}).
  function tidy(kind, id, value) {
    let v = value;
    if (kind === 'message') {
      v = sorted('message', v);
      if (v.blocks) v.blocks = v.blocks.map(b => sorted('block', b));
      if (v.buttons) v.buttons = v.buttons.map(row => row.map(c => sorted('button', c)));
    }
    if (kind !== 'example' && v.parts) v = { ...v, parts: Object.fromEntries(Object.entries(v.parts).map(([name, p]) => [name, sorted('part', p)])) };
    return `${kind}(${id ? JSON.stringify(id) + ', ' : ''}${json(v, '', Infinity)});\n`;
  }

  // An emoji, or one of a server's own: <:name:id>. Discord refuses a message with any other icon.
  const isIcon = s => /^\p{RGI_Emoji}$/v.test(s) || /^\p{Emoji}\uFE0F?$/u.test(s) && !/^[\d#*]/.test(s) || /^<a?:\w+:\d+>$/.test(s);

  return { render, tidy, hex, plain, isEmpty, inside, isIcon, bare, KEYS, LIMITS, NAME };
})();
if (typeof module === 'object') module.exports = Render;
