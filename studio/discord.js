// Draws a message from Render.render the way Discord shows it. Every part of it carries data-where
// ("title", "block 3", "button 0 1"), and origins tells for a piece of text which part or value it
// came from, so that a click on it can lead to the right place.
const Discord = (() => {
  const origins = new WeakMap();
  // The sources of the text at an element of a drawn message, from the outside in.
  function sourcesAt(e) {
    while (e && !origins.has(e) && !e.dataset.where) e = e.parentElement;
    return origins.get(e) || [];
  }

  function el(tag, className, ...children) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    e.append(...children.filter(c => c != null));
    return e;
  }

  // A marker notes down where each text comes from. Give its mark function to Render.render.
  function marker() {
    const sources = [], known = new Map();
    return {
      sources,
      mark(kind, name, slot, text) {
        const key = `${kind} ${name} ${slot}`;
        if (!known.has(key)) known.set(key, sources.push({ kind, name, slot }) - 1);
        return `\uE000${String.fromCharCode(0xE100 + known.get(key))}${text}\uE001`;
      },
    };
  }

  // Takes the marks out again: the plain text, and for every character the sources it is inside of.
  function unmark(text, sources) {
    let plain = '', stack = [];
    const from = [];
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      if (c === 0xE000) stack = [...stack, sources[text.charCodeAt(++i) - 0xE100]];
      else if (c === 0xE001) stack = stack.slice(0, -1);
      else {
        plain += text[i];
        from.push(stack);
      }
    }
    return { plain, from };
  }

  function span(out, stack) {
    if (!stack?.length) return out;
    const s = el('span', stack.at(-1).kind === 'value' ? 'dc-value' : '');
    origins.set(s, stack);
    out.append(s);
    return s;
  }

  // Writes characters as they are, with one element for each source.
  function literal(out, t, from, to) {
    for (let i = from, j; i < to; i = j) {
      for (j = i + 1; j < to && t.from[j] === t.from[i];) j++;
      const at = span(out, t.from[i]);
      t.plain.slice(i, j).split('\n').forEach((line, n) => at.append(...(n ? [el('br')] : []), line));
    }
  }

  // Discord's text formatting. In titles only the simple ones work.
  const SIMPLE = [
    [/\*\*((?:\\[\s\S]|[^\\])+?)\*\*(?!\*)/y, 'strong', 2],
    [/__((?:\\[\s\S]|[^\\])+?)__(?!_)/y, 'u', 2],
    [/\*(?=\S)((?:\*\*|\\[\s\S]|\s+(?:\\[\s\S]|[^\s*\\]|\*\*)|[^\s*\\])+?)\*(?!\*)/y, 'em', 1],
    [/\b_((?:__|\\[\s\S]|[^\\_])+?)_\b/y, 'em', 1],
    [/~~((?:\\[\s\S]|[^\\])+?)~~/y, 's', 2],
    [/\|\|((?:\\[\s\S]|[^\\])+?)\|\|/y, 'span', 2, 'dc-spoiler'],
  ];
  const day = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
  const STYLES = {
    t: { timeStyle: 'short' }, T: { timeStyle: 'medium' }, d: { dateStyle: 'short' }, D: { dateStyle: 'long' },
    f: { dateStyle: 'long', timeStyle: 'short' }, F: { ...day, hour: 'numeric', minute: 'numeric' },
  };

  function ago(seconds) {
    const now = Date.now() / 1000, units = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]];
    const [unit, size] = units.find(([, s]) => Math.abs(seconds - now) >= s) || units.at(-1);
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(Math.round((seconds - now) / size), unit);
  }

  function special(s, i) {
    const at = re => { re.lastIndex = i; return re.exec(s); };
    let m;
    if ((m = at(/<(@[!&]?|#)([^<>\n]+)>/y))) return [m, el('span', 'dc-mention', (m[1] === '#' ? '#' : '@') + m[2])];
    if ((m = at(/<t:(-?\d+)(?::([tTdDfFR]))?>/y))) {
      const text = m[2] === 'R' ? ago(+m[1]) : new Date(m[1] * 1000).toLocaleString('en-US', STYLES[m[2]] || STYLES.f);
      return [m, el('span', 'dc-time', text)];
    }
    if ((m = at(/<a?:(\w+):\d+>/y))) return [m, el('span', 'dc-emoji', `:${m[1]}:`)];
    return null;
  }

  function inline(out, t, from, to, inTitle) {
    const s = t.plain.slice(0, to);
    let start = from, i = from;
    const at = re => { re.lastIndex = i; return re.exec(s); };
    const put = (e, end) => {
      literal(out, t, start, i);
      if (e) out.append(e);
      i = start = end;
    };
    while (i < to) {
      const c = s[i];
      let m;
      if (!'\\`*_~|<[h'.includes(c)) i++;
      else if ((m = at(/\\([^\sa-zA-Z0-9])/y))) {
        put(null, i + 1);
        i++;
      } else if ((m = at(/(`+)([\s\S]*?[^`])\1(?!`)/y))) {
        const e = el('code'), d = m[1].length;
        literal(e, t, i + d, i + d + m[2].length);
        put(e, i + m[0].length);
      } else if (!inTitle && (m = at(/\[((?:\\[\s\S]|[^\[\]\\])+)\]\((https?:\/\/[^\s)]+)\)/y))) {
        const e = el('a');
        e.title = m[2];
        inline(e, t, i + 1, i + 1 + m[1].length, true);
        put(e, i + m[0].length);
      } else if (!inTitle && (m = at(/<?(https?:\/\/[^\s<>]*[^\s<>.,:;"')\]])>?/y))) {
        const e = el('a'), a = i + m[0].indexOf(m[1]);
        literal(e, t, a, a + m[1].length);
        put(e, i + m[0].length);
      } else if (!inTitle && c === '<' && (m = special(s, i))) {
        const e = span(el('span'), t.from[i]);
        e.append(m[1]);
        put(e.parentNode || e, i + m[0][0].length);
      } else {
        const rule = SIMPLE.find(r => (m = at(r[0])));
        if (rule) {
          const e = el(rule[1], rule[3]);
          inline(e, t, i + rule[2], i + rule[2] + m[1].length, inTitle);
          put(e, i + m[0].length);
        } else i++;
      }
    }
    literal(out, t, start, to);
  }

  // Everything that starts a line of its own: headings, small print, quotes, lists and code.
  function whole(out, t) {
    const s = t.plain;
    let from = 0;
    for (const m of s.matchAll(/```(?:[a-z0-9_+\-.#]+\n)?\n*([\s\S]*?)\n*```/gi)) {
      lines(out, t, from, m.index);
      const e = el('pre'), a = m.index + m[0].indexOf(m[1], 3);
      literal(e, t, a, a + m[1].length);
      out.append(e);
      from = m.index + m[0].length;
      if (s[from] === '\n') from++;
    }
    lines(out, t, from, s.length);
  }

  function lines(out, t, from, to) {
    let open = from; // plain lines so far, because bold text may go on in the next line
    const flush = end => {
      if (end > open) inline(out, t, open, t.plain[end - 1] === '\n' && end < to ? end - 1 : end);
    };
    for (let i = from; i < to;) {
      const n = t.plain.indexOf('\n', i), end = n < 0 || n > to ? to : n, line = t.plain.slice(i, end);
      const m = /^(?:(#{1,3}|-#) +|(>) |( *)[-*] +)(?=\S)/.exec(line);
      if (m) {
        flush(i);
        const e = el('div', m[1] ? `dc-h${m[1] === '-#' ? 'small' : m[1].length}` : m[2] ? 'dc-quote' : 'dc-item');
        if (m[3]) e.style.marginLeft = `${m[3].length * 8 + 16}px`;
        inline(e, t, i + m[0].length, end);
        out.append(e);
        open = Math.min(end + 1, to);
      }
      i = end + 1;
    }
    flush(to);
  }

  // draw(message, sources, options) returns the element. options: size "computer" or "phone", open
  // (the data-where of a menu to show opened), picture (what stands in for an attached picture).
  function draw(message, sources, { size = 'computer', open = '', picture = '' } = {}) {
    const text = (className, where, value, kind) => {
      const e = el('div', className), t = unmark(value, sources);
      e.dataset.where = where;
      if (kind === 'plain') literal(e, t, 0, t.plain.length);
      else if (kind === 'title') inline(e, t, 0, t.plain.length, true);
      else whole(e, t);
      return e;
    };

    function card({ color, title, text: description, blocks, image, footer }) {
      const e = el('div', 'dc-card');
      if (color) e.style.borderLeftColor = color;
      if (title) e.append(text('dc-title', 'title', title, 'title'));
      if (description) e.append(text('dc-text', 'text', description));
      if (blocks.length) {
        const list = el('div', 'dc-blocks');
        // Neighbors that are side by side share a row, three at most. Phones ignore that.
        for (let i = 0; i < blocks.length;) {
          let n = 1;
          if (blocks[i].side) while (n < 3 && blocks[i + n]?.side) n++;
          for (const b of blocks.slice(i, i + n)) {
            const where = 'block ' + b.at, box = el('div', 'dc-block', text('dc-block-title', where, b.title, 'title'), text('dc-block-text', where, b.text));
            box.dataset.where = where;
            box.style.gridColumn = `span ${size === 'phone' ? 12 : 12 / n}`;
            list.append(box);
          }
          i += n;
        }
        e.append(list);
      }
      if (image) {
        const img = el('img', 'dc-image');
        img.src = /^https?:/.test(image) ? image : picture;
        img.alt = 'Picture from the bot';
        e.append(img);
        e.classList.add('wide');
      }
      if (footer) e.append(text('dc-footer', 'footer', footer, 'plain'));
      return e;
    }

    function control(c) {
      const where = `button ${c.row} ${c.at}`;
      if (c.buy) {
        const e = el('div', 'dc-button premium', 'Buy (Discord\'s own button)');
        e.dataset.where = where;
        return e;
      }
      if (!c.menu) {
        const label = text('dc-label', where, c.text, 'plain');
        const e = el('div', `dc-button ${c.color}${c.disabled ? ' disabled' : ''}`, c.icon ? el('span', 'dc-icon', /^</.test(c.icon) ? `:${c.icon.split(':')[1]}:` : c.icon) : null, label, c.link ? el('span', 'dc-link', '↗') : null);
        e.dataset.where = where;
        return e;
      }
      const chosen = c.options.filter(o => o.chosen);
      const head = text('dc-menu-text' + (chosen.length ? ' chosen' : ''), where, chosen.length ? chosen.map(o => o.text).join(', ') : c.text || 'Make a selection', 'plain');
      const e = el('div', `dc-menu${c.disabled ? ' disabled' : ''}`, el('div', 'dc-menu-head', head, el('span', 'dc-arrow')));
      e.dataset.where = where;
      if (open === where) {
        const list = el('div', 'dc-options');
        for (const o of c.options) {
          const line = el('div', 'dc-option' + (o.chosen ? ' chosen' : ''), text('dc-option-text', where + ' option', o.text, 'plain'));
          if (o.hint) line.append(text('dc-option-hint', where + ' option', o.hint, 'plain'));
          list.append(line);
        }
        e.append(list);
      }
      return e;
    }

    const body = el('div', 'dc-body');
    if (message.content) body.append(text('dc-content', 'content', message.content));
    if (message.embed) body.append(card(message.embed));
    for (const row of message.rows) body.append(el('div', 'dc-row', ...row.map(control)));
    return el('div', `dc ${size}`, el('div', 'dc-avatar', 'VII'), el('div', 'dc-main',
      el('div', 'dc-head', el('span', 'dc-name', 'Civ VII Match Bot'), el('span', 'dc-app', 'APP'), el('span', 'dc-when', 'Today at 8:30 PM')), body));
  }

  return { draw, marker, sourcesAt };
})();
