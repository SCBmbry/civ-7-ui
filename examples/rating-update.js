example("rating-update", [
  {
    "data": {
      "beta": "4.17",
      "match_id": "winter-final",
      "model": "plackett_luce",
      "occasion": "match",
      "players": [
        {"change": "+50", "mu": "34.90", "mu_change": "+0.90", "place": 1, "player": "<@Ann>", "rating": "2060", "sigma": "2.80", "sigma_change": "-0.12"},
        {"change": "-22", "mu": "32.00", "mu_change": "-0.90", "place": 2, "player": "<@Ben>", "rating": "1922", "sigma": "2.98", "sigma_change": "-0.12"}
      ],
      "tau": "0.083",
      "z": "3.0"
    },
    "name": "After a duel"
  },
  {
    "data": {
      "beta": "4.17",
      "match_id": "winter-ffa",
      "model": "plackett_luce",
      "occasion": "standings",
      "players": [
        {"change": "+50", "mu": "34.90", "mu_change": "+0.90", "place": 1, "player": "<@Ann>", "rating": "2060", "sigma": "2.80", "sigma_change": "-0.12"},
        {"change": "+36", "mu": "33.44", "mu_change": "+0.54", "place": 2, "player": "<@Ben>", "rating": "1980", "sigma": "2.98", "sigma_change": "-0.12"},
        {"change": "+22", "mu": "31.98", "mu_change": "+0.18", "place": 3, "player": "<@Cleo>", "rating": "1886", "sigma": "3.27", "sigma_change": "-0.12"},
        {"change": "+7", "mu": "30.52", "mu_change": "-0.18", "place": 4, "player": "<@Dan>", "rating": "1932", "sigma": "2.41", "sigma_change": "-0.12"},
        {"change": "-7", "mu": "29.06", "mu_change": "-0.54", "place": 5, "player": "<@Eva>", "rating": "1839", "sigma": "2.69", "sigma_change": "-0.12"},
        {"change": "-22", "mu": "27.60", "mu_change": "-0.90", "place": 6, "player": "<@Finn>", "rating": "1751", "sigma": "2.94", "sigma_change": "-0.12"}
      ],
      "tau": "0.083",
      "z": "3.0"
    },
    "name": "After a free-for-all"
  },
  {
    "data": {
      "beta": "4.17",
      "match_id": "winter-draw",
      "model": "plackett_luce",
      "occasion": "draw",
      "players": [
        {"change": "+50", "mu": "34.90", "mu_change": "+0.90", "place": 1, "player": "<@Ann>", "rating": "2060", "sigma": "2.80", "sigma_change": "-0.12"},
        {"change": "-22", "mu": "32.00", "mu_change": "-0.90", "place": 2, "player": "<@Ben>", "rating": "1922", "sigma": "2.98", "sigma_change": "-0.12"}
      ],
      "tau": "0.083",
      "z": "3.0"
    },
    "name": "After a draw"
  },
  {
    "data": {
      "beta": "4.17",
      "match_id": "winter-final",
      "model": "plackett_luce",
      "occasion": "test",
      "players": [
        {"change": "+50", "mu": "34.90", "mu_change": "+0.90", "place": 1, "player": "<@Ann>", "rating": "2060", "sigma": "2.80", "sigma_change": "-0.12"},
        {"change": "-22", "mu": "32.00", "mu_change": "-0.90", "place": 2, "player": "<@Ben>", "rating": "1922", "sigma": "2.98", "sigma_change": "-0.12"}
      ],
      "tau": "0.083",
      "z": "3.0"
    },
    "name": "On a test server"
  }
]);
