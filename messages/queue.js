message("queue", {
  "name": "Queue panel",
  "group": "Queue and tournament",
  "shown": "Stays in the channel of a queue. It changes when someone joins or leaves.",
  "color": "draft",
  "title": "Civ VII {mode} Matchmaking Queue",
  "text": "Use the buttons below to join or leave. This panel updates in-place; a match message is posted only when the lobby fills.",
  "blocks": [
    {"title": "Lobby Type", "text": "{lobby_type}", "side_by_side": true},
    {"title": "Queue Channel", "text": "{channel}", "side_by_side": true},
    {"title": "Creator Queue Gate", "text": "Subscriber Role Required: {role}", "side_by_side": true, "if": "role"},
    {"title": "Queued Players ({waiting} / {size})", "text": "{players}"}
  ],
  "buttons": [
    [{"button": "join", "text": "Join Queue", "color": "blue"}, {"button": "leave", "text": "Leave Queue", "color": "gray"}]
  ],
  "parts": {
    "mode": {"cases": {"duel": "1v1 Bo3", "ffa": "{size}-Player FFA"}},
    "lobby_type": {"cases": {"duel": "1v1 Bo3 Draft", "ffa": "{size}-Player Multi-Standing FFA"}},
    "players": {"text": "{place}. {player} (MMR `{rating}`)", "between": "\n", "none": "*Queue is currently empty*"}
  }
});
