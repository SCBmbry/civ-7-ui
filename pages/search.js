// The search box of the tier list: hides every row whose data-name doesn't fit. "agst" finds Augustus.
document.addEventListener('input', event => {
  const rows = event.target.dataset.search;
  if (!rows) return;
  const letters = [...event.target.value.trim().toLowerCase()];
  for (const row of document.querySelectorAll(rows)) {
    let from = 0;
    row.hidden = !letters.every(letter => (from = row.dataset.name.toLowerCase().indexOf(letter, from) + 1) > 0);
  }
});
