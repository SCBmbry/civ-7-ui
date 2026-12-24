message("save-minors", {
  "name": "Save: city-states",
  "group": "Saves",
  "shown": "The city-state view of /save inspect.",
  "color": "draft",
  "title": "City-States & Independents ({power_count}) — `{file}`",
  "blocks": [
    {"title": "Minor Civilizations", "text": "{powers}"}
  ],
  "parts": {
    "powers": {
      "text": "• Slot `{slot}` ({power_kind}, T{team}): **{power}** (`{leader_tag}` / `{civ_tag}`){power_place} [{defeated}]",
      "between": "\n",
      "none": "*No City-States or Independent Powers found.*"
    },
    "power_place": {"text": " @({x},{y})"},
    "defeated": {"text": "Defeated", "none": "Alive"}
  }
});
