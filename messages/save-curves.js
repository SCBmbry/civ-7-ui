message("save-curves", {
  "name": "Save: replay data",
  "group": "Saves",
  "shown": "The replay view of /save inspect.",
  "color": "play",
  "title": "Replay Datasets ({curve_count} tables) — `{file}`",
  "blocks": [
    {"title": "Snapshot Curves ({count})", "text": "{curves}", "if": "per_turn"},
    {"title": "Cumulative Empire & Combat Tables ({count}, Part 1)", "text": "{curves}", "if": "totals_1"},
    {"title": "Cumulative Empire & Combat Tables ({count}, Part 2)", "text": "{curves}", "if": "totals_2"},
    {"title": "Datasets", "text": "*No REPLAYDATASET_* tables found.*", "if": "no_data"}
  ],
  "parts": {
    "curves": {"text": "• **{curve}** ({points} pts): {numbers}", "between": "\n"},
    "numbers": {"text": "S{slot}=`{number}`", "between": ", ", "none": "-"}
  }
});
