example("overlay", [
  {
    "name": "Choosing the map",
    "data": {
      "accent_color_hex": "#F1C40F",
      "best_of": 3,
      "brand_title": "Example League",
      "current_game": 1,
      "format": "bo3_1v1",
      "match_id": "map",
      "phase": "active",
      "phase_label": "Map Selection",
      "player_a": "Finn",
      "player_b": "Eva",
      "pregame_revealed": false,
      "teams": [{"name": "Team 1", "players": ["Finn"], "team_id": 0, "wins": 0}, {"name": "Team 2", "players": ["Eva"], "team_id": 1, "wins": 0}],
      "wins_a": 0,
      "wins_b": 0
    }
  },
  {
    "name": "One pick is in and still hidden",
    "data": {
      "accent_color_hex": "#F1C40F",
      "ban_leader_on_a": "Xerxes, the Achaemenid",
      "ban_leader_on_b": "Pachacuti",
      "best_of": 3,
      "brand_title": "Example League",
      "civ_a": "Hidden",
      "current_game": 1,
      "current_map": "Conts",
      "format": "bo3_1v1",
      "leader_a": "Hidden (Locked In)",
      "match_id": "hidden",
      "phase": "active",
      "phase_label": "Pregame Blind Picks",
      "player_a": "Dan",
      "player_b": "Ann",
      "pregame_revealed": false,
      "teams": [
        {"civs": ["Hidden"], "leaders": ["Hidden (Locked In)"], "name": "Team 1", "players": ["Dan"], "team_id": 0, "wins": 0},
        {"name": "Team 2", "players": ["Ann"], "team_id": 1, "wins": 0}
      ],
      "wins_a": 0,
      "wins_b": 0
    }
  },
  {
    "name": "First game",
    "data": {
      "accent_color_hex": "#F1C40F",
      "ban_leader_on_a": "Ashoka, World Conqueror",
      "ban_leader_on_b": "Simón Bolívar",
      "best_of": 3,
      "brand_title": "Example League",
      "civ_a": "Han",
      "civ_b": "Maya",
      "current_game": 1,
      "current_map": "Conts",
      "format": "bo3_1v1",
      "leader_a": "Edward Teach",
      "leader_b": "Lafayette",
      "match_id": "first",
      "mementos_a": ["All-T'oqapu Tunic", "Altar Set"],
      "mementos_b": ["All-T'oqapu Tunic", "Altar Set"],
      "phase": "active",
      "phase_label": "In Game — Antiquity Age",
      "player_a": "Dan",
      "player_b": "Cleo",
      "pregame_revealed": true,
      "teams": [
        {
          "civs": ["Han"],
          "leaders": ["Edward Teach"],
          "mementos": ["All-T'oqapu Tunic", "Altar Set"],
          "name": "Team 1",
          "players": ["Dan"],
          "team_id": 0,
          "wins": 0
        },
        {
          "civs": ["Maya"],
          "leaders": ["Lafayette"],
          "mementos": ["All-T'oqapu Tunic", "Altar Set"],
          "name": "Team 2",
          "players": ["Cleo"],
          "team_id": 1,
          "wins": 0
        }
      ],
      "wins_a": 0,
      "wins_b": 0
    }
  },
  {
    "name": "Third game, Modern Age",
    "data": {
      "accent_color_hex": "#F1C40F",
      "ban_leader_on_a": "Napoleon, Emperor",
      "ban_leader_on_b": "Xerxes, the Achaemenid",
      "best_of": 3,
      "brand_title": "Example League",
      "civ_a": "Egyptian",
      "civ_b": "Assyrian",
      "current_game": 3,
      "current_map": "Terra",
      "exploration_civ_a": "Pirate",
      "exploration_civ_b": "English",
      "format": "bo3_1v1",
      "leader_a": "Trung Trac",
      "leader_b": "Confucius",
      "match_id": "third",
      "mementos_a": ["Breastplate", "Bridle of Bucephalus"],
      "mementos_b": ["Breastplate", "Bridle of Bucephalus"],
      "modern_civ_a": "Mughal",
      "modern_civ_b": "French Imperial",
      "phase": "active",
      "phase_label": "In Game — Modern Age",
      "player_a": "Ann",
      "player_b": "Gwen",
      "pregame_revealed": true,
      "teams": [
        {
          "civs": ["Egyptian"],
          "leaders": ["Trung Trac"],
          "mementos": ["Breastplate", "Bridle of Bucephalus"],
          "name": "Team 1",
          "players": ["Ann"],
          "team_id": 0,
          "wins": 1
        },
        {
          "civs": ["Assyrian"],
          "leaders": ["Confucius"],
          "mementos": ["Breastplate", "Bridle of Bucephalus"],
          "name": "Team 2",
          "players": ["Gwen"],
          "team_id": 1,
          "wins": 1
        }
      ],
      "wins_a": 1,
      "wins_b": 1
    }
  },
  {
    "name": "Finished",
    "data": {
      "accent_color_hex": "#F1C40F",
      "ban_leader_on_a": "Pachacuti",
      "ban_leader_on_b": "Ibn Battuta",
      "best_of": 3,
      "brand_title": "Example League",
      "civ_a": "Khmer",
      "civ_b": "Maya",
      "current_game": 3,
      "current_map": "Terra",
      "exploration_civ_a": "Majapahit",
      "exploration_civ_b": "Shawnee",
      "format": "bo3_1v1",
      "leader_a": "Harriet Tubman",
      "leader_b": "Xerxes, the Achaemenid",
      "match_id": "done",
      "mementos_a": ["Breastplate", "Bridle of Bucephalus"],
      "mementos_b": ["Breastplate", "Bridle of Bucephalus"],
      "modern_civ_a": "Meiji Japanese",
      "modern_civ_b": "Qing",
      "phase": "completed",
      "phase_label": "Completed",
      "player_a": "Cleo",
      "player_b": "Ann",
      "pregame_revealed": true,
      "teams": [
        {
          "civs": ["Khmer"],
          "leaders": ["Harriet Tubman"],
          "mementos": ["Breastplate", "Bridle of Bucephalus"],
          "name": "Team 1",
          "players": ["Cleo"],
          "team_id": 0,
          "wins": 2
        },
        {
          "civs": ["Maya"],
          "leaders": ["Xerxes, the Achaemenid"],
          "mementos": ["Breastplate", "Bridle of Bucephalus"],
          "name": "Team 2",
          "players": ["Ann"],
          "team_id": 1,
          "wins": 1
        }
      ],
      "winner_id": "Cleo",
      "wins_a": 2,
      "wins_b": 1
    }
  }
]);
