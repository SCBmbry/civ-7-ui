message("save-edited", {
  "name": "Edited save",
  "group": "Saves",
  "shown": "The answer to /save edit-save, together with the changed save.",
  "color": "completed",
  "title": "Edited Playable `.Civ7Save` — `{file}`",
  "text": "Re-encoded GameCore Reflection Archive and chunked `Z_SYNC_FLUSH` zlib container; verified via `save.Parse()`.",
  "blocks": [
    {"title": "Applied GameCore Mutations ({change_count})", "text": "{changes}"},
    {"title": "Verified Output Telemetry", "text": "Turn `{turn}` • Save Name: `{save_name}`{grid}", "if": "result"}
  ],
  "parts": {
    "changes": {"text": "{item}", "between": "\n"},
    "grid": {"text": " • Map: `{width}x{height}`"}
  }
});
