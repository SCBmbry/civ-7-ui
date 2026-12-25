message("lobby-setup", {
  "name": "Lobby setup",
  "group": "Lobby and maps",
  "shown": "Everything the host needs to open the game in Civ VII, together with the save to load.",
  "color": "{state}",
  "title": "{occasion} (`{match_id}`)",
  "text": "{note}",
  "blocks": [
    {"title": "Lobby Summary", "text": "**Status:** {ready}\n**Lobby Name:** `{lobby_name}`\n**Join Code:** `{code}` • **Game GUID:** `{game_id}`"},
    {
      "title": "Game & Map Rules",
      "text": "**Map:** {custom_map}\n**Size:** {size} (`{size_tag}`){sea_level} • **Antiquity Sea:** {sea}{balance}\n**Speed:** {speed} (`{speed_tag}`) • **Active Age:** {age} (`{age_tag}`)\n**Turn Timer:** {timer} • **Mementos:** {mementos_allowed}{settings}\n**Time-Tested Mode:** {time_tested}"
    },
    {"title": "{seeds_in_save}", "text": "```text\nMap Random Seed : {map_seed}\nGame Random Seed: {game_seed}\n```", "if": "map_seed"},
    {"title": "Player Slots", "text": "{slots}"},
    {"title": "Host Checklist", "text": "{steps}"}
  ],
  "footer": "{how_to_load}",
  "parts": {
    "occasion": {
      "cases": {
        "setup": "Civ VII Multiplayer Lobby Setup — {game}",
        "custom_map": "Custom Map `.Civ7Save` + Lobby Bundle",
        "new_save": "Generated `.Civ7Save` + Lobby Bundle",
        "changed_save": "Patched Playable `.Civ7Save` + Lobby Bundle"
      }
    },
    "game": {"cases": {"series": "Bo3 Game {game_number}", "ffa": "Free-For-All", "custom": "Custom Lobby"}},
    "ready": {"text": "Ready to Host", "none": "Draft In Progress"},
    "custom_map": {"text": "Custom map{map_name}, made from {map} (`{map_script}`)", "none": "{map} (`{map_tag}` / `{map_script}`)"},
    "map_name": {"text": " \"{map_name}\""},
    "sea_level": {"text": " • **Sea Level:** {sea_level}"},
    "settings": {"text": "\n**Other Settings:** {settings}"},
    "balance": {"text": "\n**Starts:** {balance} ({balance_gap}% apart{maps_compared})"},
    "maps_compared": {"text": ", the most equal of {maps_compared} maps"},
    "mementos_allowed": {"text": "Enabled", "none": "Disabled"},
    "time_tested": {"text": "Enabled (**Time-Tested Cross-Age Start**)", "none": "Standard Antiquity Start"},
    "seeds_in_save": {"text": "RNG Seeds (Already in the Save)", "none": "Deterministic RNG Seeds (Copy into Advanced Setup)"},
    "slots": {"text": "{slot_state}", "between": "\n"},
    "slot_state": {
      "cases": {
        "drafted": "**Slot {slot} ({role}):** {player}{early_start}{steam_account}\n• Leader: {leader}\n• Active Civ ({civ_age}): **{civ}** (`{civ_tag}`){mementos}",
        "partly": "**Slot {slot} ({role}):** {player}{early_start}{steam_account}\n• Leader: {leader}\n• Active Civ: {civ_or_random}{mementos}",
        "pool": "**Slot {slot} ({role}):** {player} — {leader_count} Leaders • {antiquity_count} Ant / {exploration_count} Exp / {modern_count} Mod{steam_account}{mementos}"
      }
    },
    "early_start": {"text": " `[Time-Tested]`"},
    "leader": {"text": "**{leader}** (`{leader_tag}`)", "none": "Random"},
    "civ_or_random": {"text": "{civ_age}: **{civ}** (`{civ_tag}`)", "none": "Random"},
    "steam_account": {"cases": {"both": "\n• Steam: **{account}** (`{account_id}`)", "name": "\n• Steam: **{account}**", "id": "\n• Steam: `{account_id}`"}},
    "mementos": {"text": "\n• Mementos: {carried}"},
    "carried": {"text": "**{memento}** (`{memento_tag}`)", "between": ", "},
    "steps": {"text": "{number}. {step}", "between": "\n"},
    "how_to_load": {
      "cases": {
        "no_map": "The files come with the map, once every pick is in ({version})",
        "config": "Load {file} twice in Multiplayer -> Create Game -> Load Configuration to lock in player count ({version})",
        "save": "Host from {file} with Multiplayer -> Load Game ({version})",
        "lakes": "Host from {file} via Multiplayer -> Load Game — Lakes is a custom script (.Civ7Cfg would generate Pangaea) ({version})"
      }
    }
  }
});
