// Puts the data into a page. A page that the bot serves gets it from the address in data-from; a page
// that is opened as a file shows the made-up data from examples/pages. A new look needs no change here.
//
//   {rank}                 a value; {totals.players} is "players" inside of "totals"
//   {mmr:0}                a number with that many digits after the point
//   {current_map|—}        what to write if there is nothing
//   data-each="entries"    repeats the element for every entry of a list
//   data-if="invite_url"   leaves the element out if there is nothing; "a or b" needs one of the two
//   data-unless="entries"  the other way around
//   data-from, on <body>   where the data is; {address} is the address of the page itself
//   data-every="5"         asks again after that many seconds
(() => {
  const page = document.documentElement;
  page.style.visibility = 'hidden'; // until there is something to see

  const isEmpty = v => v == null || v === '' || v === false || v === 0 || (Array.isArray(v) && !v.length);

  // Looks in the entry of a list first and then in everything around it.
  function get(scopes, path) {
    const [first, ...rest] = path.trim().split('.');
    const scope = scopes.find(s => s && typeof s === 'object' && first in s);
    return rest.reduce((v, key) => v?.[key], scope?.[first]);
  }

  const write = (scopes, text) => text.replace(/\{([\w.]+)(?::(\d))?(?:\|([^{}]*))?\}/g, (_, path, digits, none = '') => {
    const v = get(scopes, path);
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) return none;
    if (digits) return Number(v).toFixed(digits);
    return Array.isArray(v) ? v.join(', ') : String(v);
  });

  function fill(node, scopes) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.data.includes('{')) node.data = write(scopes, node.data);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script, style')) return;
    const { each, if: needs, unless } = node.dataset;
    if (each) {
      node.removeAttribute('data-each');
      node.replaceWith(...(get(scopes, each) || []).map(entry => {
        const copy = node.cloneNode(true);
        fill(copy, [entry, ...scopes]);
        return copy;
      }));
      return;
    }
    if ((needs && needs.split(' or ').every(name => isEmpty(get(scopes, name)))) || (unless && !isEmpty(get(scopes, unless)))) {
      node.remove();
      return;
    }
    for (const { name, value } of [...node.attributes]) {
      if (!value.includes('{') || name === 'data-from') continue;
      const text = write(scopes, value);
      const isLink = name === 'href' || name === 'src';
      node.setAttribute(name, isLink && !/^(https?:|[^:]*$)/i.test(text) ? '#' : text); // no javascript: links
    }
    [...node.childNodes].forEach(child => fill(child, scopes));
  }

  let blank, shown;
  function show(data) {
    const now = JSON.stringify(data);
    if (now === shown) return;
    if (shown === undefined) {
      blank = document.body.cloneNode(true);
      fill(page, [data]);
    } else {
      const body = blank.cloneNode(true);
      fill(body, [data]);
      document.body.replaceWith(body);
    }
    shown = now;
    page.style.visibility = '';
  }

  function fail(text) {
    if (shown !== undefined) return; // better an old score than none
    document.body.replaceChildren(text);
    page.style.visibility = '';
  }

  async function ask(from) {
    try {
      const answer = await fetch(from.replace('{address}', location.pathname + location.search), { cache: 'no-store' });
      if (!answer.ok) throw new Error(answer.status);
      show(await answer.json());
    } catch (err) {
      console.error(err);
      fail('The data could not be loaded. Please try again in a moment.');
    }
  }

  function showExample() {
    const name = location.pathname.split('/').pop().replace(/\.html$/, '');
    const number = Number(new URLSearchParams(location.search).get('example')) || 1;
    window.example = (_, list) => show(list[Math.min(number, list.length) - 1].data);
    const script = document.createElement('script');
    script.src = `../examples/pages/${name}.js`;
    script.onerror = () => fail(`There is no example data for this page yet: examples/pages/${name}.js`);
    document.head.append(script);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const { from, every } = document.body.dataset;
    const given = document.getElementById('data'); // the bot put the data into the page
    if (given) return show(JSON.parse(given.textContent));
    if (!document.querySelector('base')) return showExample(); // the bot adds this line when it serves a page
    ask(from);
    if (every) setInterval(ask, every * 1000, from);
  });
})();
