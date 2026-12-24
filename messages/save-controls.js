message("save-controls", {
  "name": "Buttons below a save",
  "group": "Saves",
  "shown": "Below every view of /save inspect: buttons to step through the turns and a menu to switch the view.",
  "buttons": [
    [
      {"button": "first_turn", "text": "⏮ Turn 1", "color": "gray"},
      {"button": "back_5", "text": "⏪ -5", "color": "gray"},
      {"button": "previous", "text": "◀ Prev", "color": "blue"},
      {"button": "next", "text": "▶ Next", "color": "blue"},
      {"button": "last_turn", "text": "⏭ T{last_turn}", "color": "gray"}
    ],
    [{"menu": "turn", "text": "Jump to Turn (Currently T{turn} / T{last_turn})", "option": "Turn {number}", "hint": "{events}"}],
    [{"menu": "view", "text": "Switch Inspect View...", "option": "{view}", "hint": "{view_about}"}]
  ],
  "parts": {
    "events": {"text": "{item}", "between": " | ", "none": "No major events logged"},
    "view": {
      "cases": {
        "all": "Overview (All Extracted Data)",
        "gamecore": "Live GameCore (Cities/Units/Diplo)",
        "turn": "Turn-by-Turn Snapshot (T{turn})",
        "players": "Players, Accounts & Spawns",
        "telemetry": "All 20 Replay Datasets",
        "world": "World State Catalog",
        "rules": "Map, Seeds & Lobby Rules",
        "minors": "City-States & Independents",
        "raw": "Raw Binary Chunks"
      }
    },
    "view_about": {
      "cases": {
        "all": "Metadata, rules, accounts, telemetry counts & mods",
        "gamecore": "Treasuries, cities, units, diplomacy & GameEffects",
        "turn": "Yields, deltas, empire totals & turn events",
        "players": "Steam64 IDs, 2K tags, spawn coords, colors & pools",
        "telemetry": "Science, Culture, Gold, Combats, Cities, Wonders",
        "world": "Cities, wonders, buildings, units, resources, biomes",
        "rules": "Seeds, age transitions, timers & version",
        "minors": "All minor civs, coordinates & status",
        "raw": "Hex markers and Group 1/3/4 dump"
      }
    }
  }
});
