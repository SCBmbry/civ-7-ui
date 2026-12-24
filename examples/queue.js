example("queue", [
  {
    "buttons": [
      {"name": "join"},
      {"name": "leave"}
    ],
    "data": {"channel": "<#queue>", "lobby_type": "duel", "mode": "duel", "players": null, "role": "", "size": 2, "waiting": 0},
    "name": "Nobody is waiting"
  },
  {
    "buttons": [
      {"name": "join"},
      {"name": "leave"}
    ],
    "data": {
      "channel": "<#ffa-queue>",
      "lobby_type": "ffa",
      "mode": "ffa",
      "players": [
        {"place": 1, "player": "<@Ann>", "rating": "1420"},
        {"place": 2, "player": "<@Ben>", "rating": "1373"},
        {"place": 3, "player": "<@Cleo>", "rating": "1326"},
        {"place": 4, "player": "<@Dan>", "rating": "1279"}
      ],
      "role": "<@&Supporters>",
      "size": 6,
      "waiting": 4
    },
    "name": "Four of six are there"
  }
]);
