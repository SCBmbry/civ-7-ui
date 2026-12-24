example("match-notes", [
  {
    "data": {
      "fast_forwarded": {"step_count": 3, "steps": ["Maps chosen", "Bans done", "Picks revealed"], "target": "next_game"},
      "overlay": null,
      "reroll_note": null,
      "rolled_back": null
    },
    "name": "The bot played on by itself"
  },
  {
    "data": {
      "fast_forwarded": null,
      "overlay": null,
      "reroll_note": null,
      "rolled_back": {"player": "<@Ann>", "step_count": 2, "steps": ["Picks revealed", "Pick by Ben"]}
    },
    "name": "Steps taken back"
  },
  {
    "data": {"fast_forwarded": null, "overlay": {"link": "https://example.com/overlay/match/winter-final"}, "reroll_note": null, "rolled_back": null},
    "name": "Link to the stream overlay"
  },
  {
    "data": {"fast_forwarded": null, "needed": 2, "overlay": null, "player": "<@Ann>", "reroll_note": "vote", "rolled_back": null, "votes": 1},
    "name": "A vote for other pools"
  },
  {"data": {"fast_forwarded": null, "overlay": null, "reroll_note": "done", "rolled_back": null}, "name": "Other pools"}
]);
