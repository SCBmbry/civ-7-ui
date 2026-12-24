message("roster-update", {
  "name": "Roster update",
  "group": "Game data",
  "shown": "After the bot read the list of leaders, civs and maps again.",
  "color": "completed",
  "title": "Civ VII Roster Synced",
  "text": "**Source:** `{source}`\n{changes}",
  "blocks": [
    {"title": "Leaders (Personas Separate)", "text": "{leader_count} total ({persona_count} personas)", "side_by_side": true},
    {"title": "Antiquity Civs", "text": "{antiquity_count}", "side_by_side": true},
    {"title": "Exploration Civs", "text": "{exploration_count}", "side_by_side": true},
    {"title": "Modern Civs", "text": "{modern_count}", "side_by_side": true},
    {"title": "Compact Maps", "text": "{maps}"}
  ],
  "parts": {
    "changes": {"text": "**{change}:** {names}", "between": "\n", "none": "No changes — roster is already up to date."},
    "names": {"text": "{item}", "between": ", "}
  }
});
