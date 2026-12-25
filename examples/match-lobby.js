example("match-lobby", [
  {
    "buttons": [
      {
        "disabled": true,
        "name": "join",
        "values": {"filled": 1, "size": 1, "team": "Team 1", "team_players": [{"captain": false, "player": "<@Ann>", "steam": null}]}
      },
      {"name": "join", "values": {"filled": 0, "size": 1, "team": "Team 2", "team_players": null}},
      {"name": "leave"},
      {"disabled": true, "name": "balance"},
      {"disabled": true, "name": "shuffle"},
      {"disabled": true, "name": "start"},
      {"name": "cancel"},
      {"name": "link_steam"},
      {"name": "refresh_steam"}
    ],
    "data": {
      "best_of": 3,
      "crises": "",
      "draft": "per_player",
      "format": "Bo3 1v1",
      "host": "<@Ann>",
      "map_mode": "veto",
      "match_id": "autumn-1v1",
      "no_mementos": false,
      "phase": "Open Lobby (1/2 players)",
      "ranked": true,
      "sea_level": "",
      "settings": "",
      "team_count": 2,
      "teams": [
        {
          "filled": 1,
          "series": {"wins": 0},
          "size": 1,
          "team": "Team 1",
          "team_players": [{"captain": false, "player": "<@Ann>", "steam": {"steam_id": "76561190000000001", "steam_name": "AnnTheGreat", "verified": true}}]
        },
        {"filled": 0, "series": {"wins": 0}, "size": 1, "team": "Team 2", "team_players": null}
      ]
    },
    "name": "Just opened"
  },
  {
    "buttons": [
      {
        "name": "join_menu",
        "options": [
          {"values": {"filled": 1, "size": 1, "team": "Seat 1", "team_players": [{"captain": false, "player": "<@Ann>", "steam": null}]}},
          {"values": {"filled": 1, "size": 1, "team": "Seat 2", "team_players": [{"captain": false, "player": "<@Ben>", "steam": null}]}},
          {"values": {"filled": 1, "size": 1, "team": "Seat 3", "team_players": [{"captain": false, "player": "<@Cleo>", "steam": null}]}},
          {"values": {"filled": 1, "size": 1, "team": "Seat 4", "team_players": [{"captain": false, "player": "<@Dan>", "steam": null}]}},
          {"values": {"filled": 0, "size": 1, "team": "Seat 5", "team_players": null}},
          {"values": {"filled": 0, "size": 1, "team": "Seat 6", "team_players": null}}
        ]
      },
      {"name": "leave"},
      {"name": "balance"},
      {"name": "shuffle"},
      {"disabled": true, "name": "start"},
      {"name": "cancel"},
      {"name": "link_steam"},
      {"name": "refresh_steam"}
    ],
    "data": {
      "best_of": 1,
      "crises": "",
      "draft": "per_player",
      "format": "6P FFA",
      "host": "<@Ann>",
      "map_mode": "vote",
      "match_id": "autumn-ffa",
      "no_mementos": false,
      "phase": "Open Lobby (4/6 players)",
      "ranked": true,
      "sea_level": "",
      "settings": "",
      "team_count": 6,
      "teams": [
        {
          "filled": 1,
          "series": null,
          "size": 1,
          "team": "Seat 1",
          "team_players": [{"captain": false, "player": "<@Ann>", "steam": {"steam_id": "76561190000000001", "steam_name": "AnnTheGreat", "verified": true}}]
        },
        {
          "filled": 1,
          "series": null,
          "size": 1,
          "team": "Seat 2",
          "team_players": [
            {"captain": false, "player": "<@Ben>", "steam": {"steam_id": "76561190000000002", "steam_name": "ben_plays_rome", "verified": false}}
          ]
        },
        {"filled": 1, "series": null, "size": 1, "team": "Seat 3", "team_players": [{"captain": false, "player": "<@Cleo>", "steam": null}]},
        {
          "filled": 1,
          "series": null,
          "size": 1,
          "team": "Seat 4",
          "team_players": [{"captain": false, "player": "<@Dan>", "steam": {"steam_id": "76561190000000004", "steam_name": "", "verified": false}}]
        },
        {"filled": 0, "series": null, "size": 1, "team": "Seat 5", "team_players": null},
        {"filled": 0, "series": null, "size": 1, "team": "Seat 6", "team_players": null}
      ]
    },
    "name": "Free-for-all, waiting for players"
  },
  {
    "buttons": [
      {
        "disabled": true,
        "name": "join",
        "values": {
          "filled": 2,
          "size": 2,
          "team": "Team 1",
          "team_players": [{"captain": true, "player": "<@Ann>", "steam": null}, {"captain": false, "player": "<@Cleo>", "steam": null}]
        }
      },
      {
        "disabled": true,
        "name": "join",
        "values": {
          "filled": 2,
          "size": 2,
          "team": "Team 2",
          "team_players": [{"captain": true, "player": "<@Ben>", "steam": null}, {"captain": false, "player": "<@Dan>", "steam": null}]
        }
      },
      {"name": "leave"},
      {"name": "balance"},
      {"name": "shuffle"},
      {"name": "start"},
      {"name": "cancel"},
      {"name": "link_steam"},
      {"name": "refresh_steam"}
    ],
    "data": {
      "best_of": 3,
      "crises": "",
      "draft": "per_player",
      "format": "2v2 Bo3",
      "host": "<@Ann>",
      "map_mode": "veto",
      "match_id": "autumn-teams",
      "no_mementos": false,
      "phase": "Open Lobby (4/4 players)",
      "ranked": true,
      "sea_level": "",
      "settings": "",
      "team_count": 2,
      "teams": [
        {
          "filled": 2,
          "series": {"wins": 0},
          "size": 2,
          "team": "Team 1",
          "team_players": [
            {"captain": true, "player": "<@Ann>", "steam": {"steam_id": "76561190000000001", "steam_name": "AnnTheGreat", "verified": true}},
            {"captain": false, "player": "<@Cleo>", "steam": null}
          ]
        },
        {
          "filled": 2,
          "series": {"wins": 0},
          "size": 2,
          "team": "Team 2",
          "team_players": [
            {"captain": true, "player": "<@Ben>", "steam": {"steam_id": "76561190000000002", "steam_name": "ben_plays_rome", "verified": false}},
            {"captain": false, "player": "<@Dan>", "steam": {"steam_id": "76561190000000004", "steam_name": "", "verified": false}}
          ]
        }
      ]
    },
    "name": "Teams, everybody is there"
  },
  {
    "buttons": [
      {
        "disabled": true,
        "name": "join",
        "values": {"filled": 1, "size": 1, "team": "Team 1", "team_players": [{"captain": false, "player": "<@Ann>", "steam": null}]}
      },
      {
        "disabled": true,
        "name": "join",
        "values": {"filled": 1, "size": 1, "team": "Team 2", "team_players": [{"captain": false, "player": "<@Ben>", "steam": null}]}
      },
      {"name": "leave"},
      {"name": "balance"},
      {"name": "shuffle"},
      {"name": "start"},
      {"name": "cancel"},
      {"name": "link_steam"},
      {"name": "refresh_steam"}
    ],
    "data": {
      "best_of": 1,
      "crises": "only invasion",
      "draft": "per_player",
      "format": "Bo1 1v1",
      "host": "<@Ann>",
      "map_mode": "veto",
      "match_id": "autumn-fun",
      "no_mementos": true,
      "phase": "Open Lobby (2/2 players)",
      "ranked": false,
      "sea_level": "High",
      "settings": "",
      "team_count": 2,
      "teams": [
        {
          "filled": 1,
          "series": null,
          "size": 1,
          "team": "Team 1",
          "team_players": [{"captain": false, "player": "<@Ann>", "steam": {"steam_id": "76561190000000001", "steam_name": "AnnTheGreat", "verified": true}}]
        },
        {
          "filled": 1,
          "series": null,
          "size": 1,
          "team": "Team 2",
          "team_players": [
            {"captain": false, "player": "<@Ben>", "steam": {"steam_id": "76561190000000002", "steam_name": "ben_plays_rome", "verified": false}}
          ]
        }
      ]
    },
    "name": "Unranked, without mementos, only one crisis, more sea"
  },
  {
    "buttons": [
      {
        "disabled": true,
        "name": "join",
        "values": {"filled": 1, "size": 1, "team": "Team 1", "team_players": [{"captain": false, "player": "<@Ann>", "steam": null}]}
      },
      {"name": "join", "values": {"filled": 0, "size": 1, "team": "Team 2", "team_players": null}},
      {"name": "leave"},
      {"disabled": true, "name": "balance"},
      {"disabled": true, "name": "shuffle"},
      {"disabled": true, "name": "start"},
      {"name": "cancel"},
      {"name": "link_steam"},
      {"name": "refresh_steam"}
    ],
    "data": {
      "best_of": 3,
      "crises": "",
      "draft": "per_player",
      "format": "Bo3 1v1",
      "host": "<@Ann>",
      "map_mode": "veto",
      "match_id": "autumn-long",
      "no_mementos": false,
      "phase": "Open Lobby (1/2 players)",
      "ranked": true,
      "sea_level": "",
      "settings": "Game Speed: Standard • Age Length: Long • Disaster Frequency: Light",
      "team_count": 2,
      "teams": [
        {
          "filled": 1,
          "series": {"wins": 0},
          "size": 1,
          "team": "Team 1",
          "team_players": [{"captain": false, "player": "<@Ann>", "steam": {"steam_id": "76561190000000001", "steam_name": "AnnTheGreat", "verified": true}}]
        },
        {"filled": 0, "series": {"wins": 0}, "size": 1, "team": "Team 2", "team_players": null}
      ]
    },
    "name": "Other settings"
  }
]);
