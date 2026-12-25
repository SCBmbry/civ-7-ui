message("match-lobby", {
  "name": "Open lobby",
  "group": "Match",
  "shown": "When someone opens a lobby. Players take their seats here until the host starts the match.",
  "color": "draft",
  "title": "Civ VII {format} — Open Lobby `{match_id}`",
  "blocks": [
    {"title": "Status", "text": "{phase}", "side_by_side": true},
    {"title": "Settings", "text": "Draft: `{draft}` • Map: `{map_mode}` • {ranked}{no_mementos}{crises}{sea_level}{settings}", "side_by_side": true},
    {"title": "Teams & Open Seats", "text": "{teams}"},
    {"title": "Host", "text": "{host}", "side_by_side": true, "if": "host"}
  ],
  "buttons": [
    [{"button": "join", "text": "Join {team} ({filled}/{size})", "color": "blue"}],
    [{"menu": "join_menu", "text": "Join a team / seat...", "option": "{team} ({filled}/{size})", "hint": "{team_players}"}],
    [
      {"button": "leave", "text": "Leave", "color": "gray"},
      {"button": "balance", "text": "⚖ Auto-Balance MMR", "color": "gray"},
      {"button": "shuffle", "text": "🔀 Shuffle", "color": "gray"},
      {"button": "start", "text": "▶ Start Match", "color": "green"},
      {"button": "cancel", "text": "✖ Cancel", "color": "red"}
    ],
    [{"button": "link_steam", "text": "🔗 Link Steam (Discord)", "color": "gray"}, {"button": "refresh_steam", "text": "🔄 Refresh Steam", "color": "gray"}]
  ],
  "parts": {
    "teams": {"text": "**{team}** ({filled}/{size}): {team_players}", "between": "\n"}
  }
});
