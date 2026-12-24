message("save-world", {
  "name": "Save: world",
  "group": "Saves",
  "shown": "The world view of /save inspect.",
  "color": "{state}",
  "title": "World State Catalog — `{file}`",
  "text": "{any_data}",
  "blocks": [
    {"title": "Cities ({cities_count})", "text": "{cities}", "if": "any_data"},
    {"title": "Wonders ({wonders_count})", "text": "{wonders}", "if": "any_data"},
    {"title": "Buildings ({buildings_count})", "text": "{buildings}", "if": "any_data"},
    {"title": "Units ({units_count})", "text": "{units}", "if": "any_data"},
    {"title": "Traditions & Civics ({traditions_count})", "text": "{traditions}", "if": "any_data"},
    {"title": "Resources ({resources_count})", "text": "{resources}", "if": "any_data"},
    {"title": "Improvements ({improvements_count})", "text": "{improvements}", "if": "any_data"},
    {"title": "Legacy Paths ({legacies_count})", "text": "{legacies}", "if": "any_data"},
    {"title": "Victory Trackers ({victories_count})", "text": "{victories}", "if": "any_data"},
    {"title": "Biomes & Terrains ({terrains_count})", "text": "{terrains}", "if": "any_data"},
    {"title": "Features & Natural Wonders ({features_count})", "text": "{features}", "if": "any_data"}
  ],
  "parts": {
    "any_data": {"none": "No decompressed world-state tokens found in this save."},
    "cities": {"text": "{cities}", "none": "*None*"},
    "wonders": {"text": "{wonders}", "none": "*None*"},
    "buildings": {"text": "{buildings}", "none": "*None*"},
    "units": {"text": "{units}", "none": "*None*"},
    "traditions": {"text": "{traditions}", "none": "*None*"},
    "resources": {"text": "{resources}", "none": "*None*"},
    "improvements": {"text": "{improvements}", "none": "*None*"},
    "legacies": {"text": "{legacies}", "none": "*None*"},
    "victories": {"text": "{victories}", "none": "*None*"},
    "terrains": {"text": "{terrains}", "none": "*None*"},
    "features": {"text": "{features}", "none": "*None*"}
  }
});
