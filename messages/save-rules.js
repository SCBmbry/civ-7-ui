message("save-rules", {
  "name": "Save: rules",
  "group": "Saves",
  "shown": "The rules' view of /save inspect.",
  "color": "draft",
  "title": "Map, Seeds & Lobby Rules — `{file}`",
  "blocks": [
    {
      "title": "Identity & Timestamps",
      "text": "Save: `{save_name}`\nLobby: `{lobby}`\nGUID: `{game_id}`\nCreated: `{created}`\nSaved: `{saved}`\nVersion: `{version}` ({platform})"
    },
    {
      "title": "Map, Seeds & Mechanics",
      "text": "Map: **{map}** (`{map_script}`)\nSize: `{size}` • Sea Level: `{sea_level}`\nSpeed: `{speed}` • Diff: `{difficulty}` • Rules: `{rules}`\nMap Seed: `{map_seed}` • Game Seed: `{game_seed}`\nAge Length: `{age_length}` • Transition: `{transition}` • Countdown: `{countdown}`\nTurn Timer: Base `{timer_base}s` + Per Turn `{timer_turn}s`{settings}"
    }
  ],
  "parts": {
    "lobby": {"text": "{lobby}", "none": "-"},
    "created": {"text": "{created}", "none": "-"},
    "saved": {"text": "{saved}", "none": "-"},
    "map_script": {"text": "{map_script}", "none": "-"},
    "sea_level": {"text": "{sea_level}"},
    "settings": {"text": "\nOther Settings: {settings}"}
  }
});
