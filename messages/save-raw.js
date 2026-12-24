message("save-raw", {
  "name": "Save: raw data",
  "group": "Saves",
  "shown": "The raw view of /save inspect.",
  "color": "{state}",
  "title": "Raw Binary {any_data} — `{file}`",
  "text": "{no_data}",
  "blocks": [
    {
      "title": "Group Counts",
      "text": "Group1=`{group_1}` | Group2=`{group_2}` | Group3=`{group_3}` | Interstitial=`{between_groups}` | Group4=`{group_4}` | Group5=`{group_5}`",
      "if": "any_data"
    },
    {"title": "Group 1 Chunks ({count})", "text": "{chunks}", "if": "chunks_1"},
    {"title": "Group 4 Chunks ({count})", "text": "{chunks}", "if": "chunks_4"}
  ],
  "parts": {
    "any_data": {"text": "Chunks", "none": "Summary"},
    "no_data": {"text": "No raw chunk summary available."},
    "chunks": {"text": "`{marker}` (t={type}): {value}", "between": "\n", "none": "-"}
  }
});
