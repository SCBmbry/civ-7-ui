message("save-players", {
  "name": "Save: players",
  "group": "Saves",
  "shown": "The players' view of /save inspect.",
  "color": "play",
  "title": "Players, Accounts & Spawns — `{file}`",
  "blocks": [
    {
      "title": "Slot {slot} — {leader} ({civ})",
      "text": "Type: `{type}` • Team: `{team}` • Alive: `{alive}`{accounts}\nLeader: **{leader}** (`{leader_tag}`)\nCiv: **{civ}** (`{civ_tag}`, `{civ_domain}`){mementos}{place}{pool}{unlocked}{progress}{numbers}{live}",
      "each": "players"
    }
  ],
  "parts": {
    "type": {"cases": {"human": "Human", "ai": "AI", "closed": "Closed", "other": "Type({type_number})"}},
    "alive": {"text": "true", "none": "false"},
    "accounts": {"text": "\nAccounts: Nick=`{nickname}` • 2K=`{account_2k}` • Steam=`{steam_account}` (`{account_id}`)"},
    "mementos": {"text": "\nMementos: Major **{major}** (`{major_tag}`) • Minor **{minor}** (`{minor_tag}`)"},
    "place": {"text": "\nCoordinates: `({x}, {y})` • Colors: `{color_1}` / `{color_2}`"},
    "pool": {"text": "\nPool Sizes: `{leader_count}` Leaders, `{civ_count}` Civs"},
    "unlocked": {"text": "\n• **Unlocked Next-Age Civs ({count}):** {civs}{more}"},
    "progress": {"text": "\n• **Unlock Progress ({count}):** {civs}{more}"},
    "civs": {"text": "**{civ}**{how}", "between": ", "},
    "how": {"text": " ({how})"},
    "more": {"text": ", +{more} more"},
    "numbers": {
      "text": "\nLatest Stats: Sci `{science}` • Cul `{culture}` • Gold `{gold}` • Cities `{cities}` • Wonders `{wonders}` • Combats `{combats}` (K:{units_killed}/L:{units_lost})"
    },
    "live": {
      "text": "\nLive GameCore: Gold `{gold}` • Inf `{influence}` • SciOvf `{science_left}` • Explored `{explored}` (Vis `{visible}`) • Cities `{cities}` • Units `{units}` • Modifiers `{modifiers}`"
    }
  }
});
