message("tournament", {
  "name": "Tournament",
  "group": "Queue and tournament",
  "shown": "From the registration of a tournament to its champion.",
  "color": "{state}",
  "title": "Tournament: {name} (`{tournament_id}`)",
  "blocks": [
    {"title": "Format", "text": "{format}", "side_by_side": true},
    {"title": "Status", "text": "{stage}", "side_by_side": true},
    {"title": "Players", "text": "{player_count}", "side_by_side": true},
    {"title": "Registered Entrants", "text": "{entrants}", "if": "registration_open"},
    {"title": "Seeds (by OpenSkill Ordinal)", "text": "{seeds}", "if": "seeds"},
    {"title": "Winners Bracket", "text": "{games}", "if": "winners_bracket"},
    {"title": "Losers Bracket", "text": "{games}", "if": "losers_bracket"},
    {"title": "Grand Finals", "text": "{games}", "if": "grand_finals"},
    {"title": "Champion", "text": "{champion} (Runner-Up: {runner_up})", "if": "champion"}
  ],
  "buttons": [
    [
      {"button": "join", "text": "Join Tournament", "color": "blue"},
      {"button": "leave", "text": "Leave Tournament", "color": "gray"},
      {"button": "start", "text": "Start Bracket", "color": "green"}
    ],
    [{"button": "start_game", "text": "Start {game}", "color": "blue"}]
  ],
  "parts": {
    "format": {"cases": {"single": "Single Elimination", "double": "Double Elimination"}},
    "stage": {"cases": {"registration": "REGISTRATION", "active": "ACTIVE", "completed": "COMPLETED", "cancelled": "CANCELLED"}},
    "entrants": {"text": "{place}. {player} (MMR `{rating}`)", "between": "\n", "none": "*No players registered yet*"},
    "seeds": {"text": "#{seed} {player} (`{rating}`)", "between": " • "},
    "games": {"text": "`{game}`: {player_1} vs {player_2} — *{result}*", "between": "\n"},
    "result": {"cases": {"waiting": "Pending", "ready": "Ready", "live": "Live Match `{match_id}`", "won": "Winner: {winner}", "bye": "BYE → {winner}"}}
  }
});
