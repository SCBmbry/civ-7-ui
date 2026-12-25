example("save-notes", [
  {
    "data": {
      "accounts": null,
      "draft_updated": {
        "bans_open": true,
        "next_age": "Exploration",
        "unlocks": [{"civs": ["Majapahit", "Chola"], "player": "<@Ann>"}, {"civs": null, "player": "<@Ben>"}]
      },
      "every_civ": null,
      "not_used": null,
      "standings": null
    },
    "name": "The save fills the next draft"
  },
  {
    "data": {"accounts": null, "draft_updated": null, "every_civ": {"bans_open": true, "next_age": "Exploration"}, "not_used": null, "standings": null},
    "name": "Every civilization is unlocked"
  },
  {
    "data": {
      "accounts": null,
      "draft_updated": null,
      "every_civ": null,
      "not_used": {"next_age": "Modern", "reason": "the save is from another game"},
      "standings": null
    },
    "name": "The save can't be used"
  },
  {
    "data": {
      "accounts": [
        {"account": "AnnTheGreat", "account_id": "76561190000000001", "player": "<@Ann>"},
        {"account": "", "account_id": "76561190000000004", "player": "<@Dan>"}
      ],
      "draft_updated": null,
      "every_civ": null,
      "not_used": null,
      "standings": null
    },
    "name": "Steam accounts in the save"
  },
  {
    "buttons": [
      {"name": "confirm_winner"}
    ],
    "data": {
      "accounts": [{"account": "AnnTheGreat", "account_id": "76561190000000001", "player": "<@Ann>"}],
      "draft_updated": null,
      "every_civ": null,
      "not_used": null,
      "standings": null
    },
    "name": "The save shows who won"
  },
  {
    "buttons": [
      {"name": "confirm_standings"}
    ],
    "data": {
      "accounts": null,
      "draft_updated": null,
      "every_civ": null,
      "not_used": null,
      "standings": ["#1 Ann — last one alive", "#2 Cleo — defeated on turn 98", "#3 Ben — defeated on turn 61"]
    },
    "name": "The save shows the places"
  }
]);
