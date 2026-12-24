message("roster", {
  "name": "Roster",
  "group": "Game data",
  "shown": "The answer to /roster list: every leader, civ and map the bot drafts from.",
  "color": "draft",
  "title": "Active Civ VII Match Roster",
  "blocks": [
    {"title": "5-Map Compact Pool", "text": "{maps}"},
    {"title": "Leaders ({leader_count} total, {persona_count} separate personas)", "text": "{leaders}"},
    {"title": "Antiquity ({antiquity_count})", "text": "{antiquity}"},
    {"title": "Exploration ({exploration_count})", "text": "{exploration}"},
    {"title": "Modern ({modern_count})", "text": "{modern}"}
  ],
  "footer": "Source: {source}{synced}",
  "parts": {
    "synced": {"text": " • Synced {synced}"}
  }
});
