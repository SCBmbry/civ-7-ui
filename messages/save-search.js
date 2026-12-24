message("save-search", {
  "name": "Save: search",
  "group": "Saves",
  "shown": "The answer to /save inspect with a search word.",
  "color": "{state}",
  "title": "Save Query `{search}`{found} — `{file}`",
  "text": "{any_found}",
  "blocks": [
    {"title": "{category} ({count})", "text": "{entries}", "each": "categories"}
  ],
  "parts": {
    "found": {"text": " ({found} match(es))"},
    "any_found": {
      "text": "Download the attached `*-inspect.json` for the complete raw JSON dump.",
      "none": "No matching fields, players, replay datasets, world state tokens, mods, or binary chunks found."
    },
    "entries": {"text": "• **{key}:** {value}", "between": "\n"}
  }
});
