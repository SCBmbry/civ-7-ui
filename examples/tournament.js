example("tournament", [
  {
    "buttons": [
      {"name": "join"},
      {"name": "leave"},
      {"name": "start"}
    ],
    "data": {
      "champion": "",
      "entrants": null,
      "format": "single",
      "grand_finals": null,
      "losers_bracket": null,
      "name": "Winter Cup",
      "player_count": 0,
      "registration_open": true,
      "runner_up": "",
      "seeds": null,
      "stage": "registration",
      "state": "draft",
      "tournament_id": "winter-cup",
      "winners_bracket": null
    },
    "name": "Just announced"
  },
  {
    "buttons": [
      {"name": "join"},
      {"name": "leave"},
      {"name": "start"}
    ],
    "data": {
      "champion": "",
      "entrants": [
        {"place": 1, "player": "<@Ann>", "rating": "1420", "seed": 0},
        {"place": 2, "player": "<@Ben>", "rating": "1380", "seed": 0},
        {"place": 3, "player": "<@Cleo>", "rating": "1340", "seed": 0},
        {"place": 4, "player": "<@Dan>", "rating": "1300", "seed": 0},
        {"place": 5, "player": "<@Eva>", "rating": "1260", "seed": 0}
      ],
      "format": "single",
      "grand_finals": null,
      "losers_bracket": null,
      "name": "Winter Cup",
      "player_count": 5,
      "registration_open": true,
      "runner_up": "",
      "seeds": null,
      "stage": "registration",
      "state": "draft",
      "tournament_id": "winter-cup",
      "winners_bracket": null
    },
    "name": "Players sign up"
  },
  {
    "buttons": [
      {"name": "start_game", "values": {"game": "W-R1-M4"}},
      {"name": "start_game", "values": {"game": "W-R2-M1"}}
    ],
    "data": {
      "champion": "",
      "entrants": null,
      "format": "single",
      "grand_finals": null,
      "losers_bracket": null,
      "name": "Winter Cup",
      "player_count": 8,
      "registration_open": false,
      "runner_up": "",
      "seeds": [
        {"place": 1, "player": "<@Ann>", "rating": "1420", "seed": 1},
        {"place": 2, "player": "<@Ben>", "rating": "1380", "seed": 2},
        {"place": 3, "player": "<@Cleo>", "rating": "1340", "seed": 3},
        {"place": 4, "player": "<@Dan>", "rating": "1300", "seed": 4},
        {"place": 5, "player": "<@Eva>", "rating": "1260", "seed": 5},
        {"place": 6, "player": "<@Finn>", "rating": "1220", "seed": 6},
        {"place": 7, "player": "<@Gwen>", "rating": "1180", "seed": 7},
        {"place": 8, "player": "<@Hal>", "rating": "1140", "seed": 8}
      ],
      "stage": "active",
      "state": "play",
      "tournament_id": "winter-cup",
      "winners_bracket": {
        "games": [
          {"game": "W-R1-M1", "match_id": "cup-1", "player_1": "<@Ann>", "player_2": "<@Hal>", "result": "won", "winner": "<@Ann>"},
          {"game": "W-R1-M2", "match_id": "cup-2", "player_1": "<@Dan>", "player_2": "<@Eva>", "result": "won", "winner": "<@Dan>"},
          {"game": "W-R1-M3", "match_id": "cup-3", "player_1": "<@Ben>", "player_2": "<@Gwen>", "result": "live", "winner": "TBD"},
          {"game": "W-R1-M4", "match_id": "", "player_1": "<@Cleo>", "player_2": "<@Finn>", "result": "ready", "winner": "TBD"},
          {"game": "W-R2-M1", "match_id": "", "player_1": "<@Ann>", "player_2": "<@Dan>", "result": "ready", "winner": "TBD"},
          {"game": "W-R2-M2", "match_id": "", "player_1": "TBD", "player_2": "TBD", "result": "waiting", "winner": "TBD"},
          {"game": "W-R3-M1", "match_id": "", "player_1": "TBD", "player_2": "TBD", "result": "waiting", "winner": "TBD"}
        ]
      }
    },
    "name": "First round"
  },
  {
    "data": {
      "champion": "<@Ann>",
      "entrants": null,
      "format": "single",
      "grand_finals": null,
      "losers_bracket": null,
      "name": "Winter Cup",
      "player_count": 8,
      "registration_open": false,
      "runner_up": "<@Ben>",
      "seeds": [
        {"place": 1, "player": "<@Ann>", "rating": "1420", "seed": 1},
        {"place": 2, "player": "<@Ben>", "rating": "1380", "seed": 2},
        {"place": 3, "player": "<@Cleo>", "rating": "1340", "seed": 3},
        {"place": 4, "player": "<@Dan>", "rating": "1300", "seed": 4},
        {"place": 5, "player": "<@Eva>", "rating": "1260", "seed": 5},
        {"place": 6, "player": "<@Finn>", "rating": "1220", "seed": 6},
        {"place": 7, "player": "<@Gwen>", "rating": "1180", "seed": 7},
        {"place": 8, "player": "<@Hal>", "rating": "1140", "seed": 8}
      ],
      "stage": "completed",
      "state": "completed",
      "tournament_id": "winter-cup",
      "winners_bracket": {
        "games": [
          {"game": "W-R1-M1", "match_id": "cup-1", "player_1": "<@Ann>", "player_2": "<@Hal>", "result": "won", "winner": "<@Ann>"},
          {"game": "W-R1-M2", "match_id": "cup-2", "player_1": "<@Dan>", "player_2": "<@Eva>", "result": "won", "winner": "<@Dan>"},
          {"game": "W-R1-M3", "match_id": "cup-3", "player_1": "<@Ben>", "player_2": "<@Gwen>", "result": "won", "winner": "<@Ben>"},
          {"game": "W-R1-M4", "match_id": "cup-2", "player_1": "<@Cleo>", "player_2": "<@Finn>", "result": "won", "winner": "<@Cleo>"},
          {"game": "W-R2-M1", "match_id": "cup-3", "player_1": "<@Ann>", "player_2": "<@Dan>", "result": "won", "winner": "<@Ann>"},
          {"game": "W-R2-M2", "match_id": "cup-4", "player_1": "<@Ben>", "player_2": "<@Cleo>", "result": "won", "winner": "<@Ben>"},
          {"game": "W-R3-M1", "match_id": "cup-5", "player_1": "<@Ann>", "player_2": "<@Ben>", "result": "won", "winner": "<@Ann>"}
        ]
      }
    },
    "name": "Somebody won"
  },
  {
    "buttons": [
      {"name": "start_game", "values": {"game": "L-R2-M1"}},
      {"name": "start_game", "values": {"game": "L-R2-M2"}}
    ],
    "data": {
      "champion": "",
      "entrants": null,
      "format": "double",
      "grand_finals": {"games": [{"game": "GF-1", "match_id": "", "player_1": "<@Ann>", "player_2": "TBD", "result": "waiting", "winner": "TBD"}]},
      "losers_bracket": {
        "games": [
          {"game": "L-R1-M1", "match_id": "", "player_1": "BYE", "player_2": "<@Eva>", "result": "bye", "winner": "<@Eva>"},
          {"game": "L-R1-M2", "match_id": "", "player_1": "BYE", "player_2": "<@Finn>", "result": "bye", "winner": "<@Finn>"},
          {"game": "L-R2-M1", "match_id": "", "player_1": "<@Eva>", "player_2": "<@Cleo>", "result": "ready", "winner": "TBD"},
          {"game": "L-R2-M2", "match_id": "", "player_1": "<@Finn>", "player_2": "<@Dan>", "result": "ready", "winner": "TBD"},
          {"game": "L-R3-M1", "match_id": "", "player_1": "TBD", "player_2": "TBD", "result": "waiting", "winner": "TBD"},
          {"game": "L-R4-M1", "match_id": "", "player_1": "TBD", "player_2": "<@Ben>", "result": "waiting", "winner": "TBD"}
        ]
      },
      "name": "Winter Cup",
      "player_count": 6,
      "registration_open": false,
      "runner_up": "",
      "seeds": [
        {"place": 1, "player": "<@Ann>", "rating": "1420", "seed": 1},
        {"place": 2, "player": "<@Ben>", "rating": "1380", "seed": 2},
        {"place": 3, "player": "<@Cleo>", "rating": "1340", "seed": 3},
        {"place": 4, "player": "<@Dan>", "rating": "1300", "seed": 4},
        {"place": 5, "player": "<@Eva>", "rating": "1260", "seed": 5},
        {"place": 6, "player": "<@Finn>", "rating": "1220", "seed": 6}
      ],
      "stage": "active",
      "state": "play",
      "tournament_id": "winter-cup",
      "winners_bracket": {
        "games": [
          {"game": "W-R1-M1", "match_id": "", "player_1": "<@Ann>", "player_2": "BYE", "result": "bye", "winner": "<@Ann>"},
          {"game": "W-R1-M2", "match_id": "cup-1", "player_1": "<@Dan>", "player_2": "<@Eva>", "result": "won", "winner": "<@Dan>"},
          {"game": "W-R1-M3", "match_id": "", "player_1": "<@Ben>", "player_2": "BYE", "result": "bye", "winner": "<@Ben>"},
          {"game": "W-R1-M4", "match_id": "cup-2", "player_1": "<@Cleo>", "player_2": "<@Finn>", "result": "won", "winner": "<@Cleo>"},
          {"game": "W-R2-M1", "match_id": "cup-3", "player_1": "<@Ann>", "player_2": "<@Dan>", "result": "won", "winner": "<@Ann>"},
          {"game": "W-R2-M2", "match_id": "cup-4", "player_1": "<@Ben>", "player_2": "<@Cleo>", "result": "won", "winner": "<@Ben>"},
          {"game": "W-R3-M1", "match_id": "cup-5", "player_1": "<@Ann>", "player_2": "<@Ben>", "result": "won", "winner": "<@Ann>"}
        ]
      }
    },
    "name": "Two brackets"
  },
  {
    "data": {
      "champion": "",
      "entrants": null,
      "format": "single",
      "grand_finals": null,
      "losers_bracket": null,
      "name": "Winter Cup",
      "player_count": 3,
      "registration_open": false,
      "runner_up": "",
      "seeds": [
        {"place": 1, "player": "<@Ann>", "rating": "1420", "seed": 0},
        {"place": 2, "player": "<@Ben>", "rating": "1380", "seed": 0},
        {"place": 3, "player": "<@Cleo>", "rating": "1340", "seed": 0}
      ],
      "stage": "cancelled",
      "state": "cancelled",
      "tournament_id": "winter-cup",
      "winners_bracket": null
    },
    "name": "Cancelled"
  }
]);
