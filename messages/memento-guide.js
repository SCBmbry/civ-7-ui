message("memento-guide", {
  "name": "Memento guide",
  "group": "Game data",
  "shown": "The answer to /roster mementos.",
  "color": "mementos",
  "title": "{category}{search}",
  "text": "{mementos}{more}",
  "footer": "{found} match(es) out of {total} mementos • Use /roster mementos query:<text> or category:<type>",
  "parts": {
    "category": {"text": "{category} Mementos", "none": "Civ VII Memento Guide"},
    "search": {"text": " — {search}"},
    "mementos": {
      "text": "**{memento}**{about}",
      "between": "\n\n",
      "none": "No mementos matched your filter. Try a broader keyword like `science`, `gold`, `combat`, `scout`, or a leader name."
    },
    "about": {"text": " *({origin})*\n{effect}"},
    "more": {"text": "\n\n*…and {more} more. Narrow down with `query:` or `category:`.*"}
  }
});
