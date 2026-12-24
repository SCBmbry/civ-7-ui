message("save-turn", {
  "name": "Save: one turn",
  "group": "Saves",
  "shown": "The turn-by-turn view of /save inspect.",
  "color": "play",
  "title": "Turn {turn} / {last_turn} Snapshot — `{file}`",
  "text": "Game Turn `{turn}` ({age} Age) • Use buttons or dropdowns below to step turn-by-turn.",
  "blocks": [
    {
      "title": "Slot {slot}: {player} — {leader} ({civ})",
      "text": "**Yields:** Sci `{science}` (`{science_change}`) • Cul `{culture}` (`{culture_change}`) • Gold `{gold}` (`{gold_change}`) • Score `{score}` (`{score_change}`)\n**Empire:** Cities `{cities}` (Cap `{cities_captured}` / Lost `{cities_lost}` / Razed `{cities_razed}`) • Wonders `{wonders}` • Bldgs `{buildings}` • Dist `{districts}` • GP `{great_people}`\n**Military & Faith:** Combats `{combats}` • Kills `{units_killed}` • Losses `{units_lost}` • Wars `{wars_declared}`/`{wars_received}` (Won `{wars_won}`) • Pan `{pantheons}` / Rel `{religions}`\n**Turn {turn} Events:** {events}",
      "each": "players"
    },
    {"title": "No Turn Data", "text": "This save does not contain `REPLAYDATASET_*` history curves.", "if": "no_data"},
    {"title": "Turn {turn} Activity Log", "text": "{log}"}
  ],
  "parts": {
    "events": {"text": "{item}", "between": " • ", "none": "*None recorded on this turn*"},
    "log": {"text": "{item}", "between": "\n", "none": "*No major events on this turn.*"}
  }
});
