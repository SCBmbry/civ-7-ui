message("save-overview", {
  "name": "Save overview",
  "group": "Saves",
  "shown": "The answer to an uploaded save, and the first view of /save inspect.",
  "color": "{state}",
  "title": "Civ VII Save Telemetry — `{file}`",
  "blocks": [
    {"title": "Turn, Age & Date", "text": "**Turn {turn}**{replay}{age}{date}{created}", "side_by_side": true},
    {"title": "Save Name", "text": "{save_name}", "side_by_side": true},
    {
      "title": "Map, Seeds & Lobby Rules",
      "text": "{lobby}{map_known}Speed: `{speed}` | Size: `{size}` | Diff: `{difficulty}` | Rules: `{rules}`{seeds_known}{options_known}"
    },
    {"title": "Active Turn Player", "text": "{turn_player}", "side_by_side": true, "if": "turn_player"},
    {"title": "Civilizations & Accounts ({player_count})", "text": "{players}"},
    {"title": "City-States & Independent Powers ({power_count})", "text": "{powers}{more_powers}", "if": "powers"},
    {"title": "Decompressed Telemetry & World State", "text": "{curves}{tokens}{chunks}", "if": "telemetry"},
    {"title": "Live GameCore Reflection State", "text": "{grid}{balance}{empires}{diplomacy}{effects}", "if": "live_state"},
    {"title": "Mods & Version", "text": "{mod_count} enabled modules{extras}\nVersion: `{version}` ({platform}) • GUID: `{game_id}` • State: `{state_size} KB`"},
    {"title": "Match Draft Verification — {draft_check}", "text": "{check_notes}{winner}", "if": "check_notes"}
  ],
  "footer": "{saved}",
  "parts": {
    "replay": {"text": " (Replay 1..{replay})"},
    "age": {"text": " — {age} Age"},
    "date": {"text": " (`{date}`)"},
    "created": {"text": "\nCreated: {created}"},
    "lobby": {"text": "Lobby: `{lobby}`\n"},
    "map_known": {"text": "Map: **{map}{map_script}**\n"},
    "map_script": {"text": " (`{map_script}`)"},
    "sea_level": {"text": "{sea_level}"},
    "seeds_known": {"text": "\nSea: `{sea_level}` | MapSeed: `{map_seed}` | GameSeed: `{game_seed}`"},
    "options_known": {
      "text": "\nMementos: `{mementos_allowed}` | AgeLen: `{age_length}` | Transition: `{transition}` | Timer: `{timer_base}s+{timer_turn}s`{settings}"
    },
    "settings": {"text": "\nSettings: {settings}"},
    "mementos_allowed": {"cases": {"yes": "On", "no": "Off", "unknown": "?"}},
    "turn_player": {"cases": {"known": "**{turn_leader}** ({turn_civ}, Slot {turn_slot})", "unknown": "Slot {turn_slot}"}},
    "players": {
      "text": "• Slot `{slot}` ({kind}, T{team}){accounts}: **{leader}** — *{civ}*{place}{mementos}{unlock_count} [{condition}]{numbers}",
      "between": "\n",
      "none": "*No full civilization slots found*"
    },
    "kind": {"cases": {"human": "Human", "ai": "AI"}},
    "accounts": {"text": " [`{handles}`]"},
    "handles": {"text": "{item}", "between": " / "},
    "place": {"text": " @({x},{y})"},
    "mementos": {"text": " | Mementos: {carried}"},
    "unlock_count": {"text": " | Unlocks: {unlock_count}"},
    "condition": {"cases": {"alive": "Alive", "defeated": "Defeated"}},
    "numbers": {
      "text": "\n  └ Sci `{science}` Cul `{culture}` Gold `{gold}` | Cities `{cities}` Wonders `{wonders}` Combats `{combats}` (K:{units_killed}/L:{units_lost})"
    },
    "powers": {"text": "• {power_kind}: **{power}**{power_place}{defeated}", "between": "\n"},
    "power_place": {"text": " ({x},{y})"},
    "defeated": {"text": " [Dead]"},
    "more_powers": {"text": "\n...+{more_powers} more"},
    "curves": {"text": "**Replay Curves:** {curves} datasets (Turns `1..{last_turn}` — use buttons below to step turn-by-turn)\n"},
    "tokens": {
      "text": "**World Tokens:** Cities `{city_count}` | Wonders `{wonder_count}` | Buildings `{building_count}` | Units `{unit_count}` | Resources `{resource_count}` | Traditions `{tradition_count}` | Legacy `{legacy_count}`\n"
    },
    "chunks": {"text": "**Binary Chunks:** G1 `{group_1}` | G2 `{group_2}` | G3 `{group_3}` | G4 `{group_4}` | G5 `{group_5}`"},
    "grid": {
      "text": "**Map Grid:** `{width}x{height}` • Land `{land}` (Flat `{flat}` / Hill `{hills}` / Mtn `{mountains}` / NavRiver `{river_tiles}`) • Coast `{coast}` • Ocean `{ocean}` • Continents `{continents}` • Rivers `{rivers}`\n"
    },
    "balance": {"text": "**Start Balance (start + land):** {start_scores} • **{balance}** ({balance_gap}% apart)\n"},
    "start_scores": {"text": "P{number} `{score}` + `{land}`", "between": " | "},
    "empires": {"text": "**Empires (`{city_count}` Cities, `{unit_count}` Units):** {treasuries}\n"},
    "treasuries": {"text": "S{slot}{empire}: `{gold}`G `{influence}`I {cities}C/{units}U", "between": " • "},
    "empire": {"text": "({empire})"},
    "diplomacy": {"text": "**Diplomacy:** Wars `{wars}` • Alliances `{alliances}` • Friendships `{friendships}` • DefPacts `{pacts}` • Met `{met}`\n"},
    "effects": {"text": "**GameEffects:** Objects `{objects}` • ReqSets `{requirement_sets}` • Defs `{definitions}` • Active Modifiers `{active}/{instances}`"},
    "extras": {"text": " • Custom/DLC: {extra_names}"},
    "draft_check": {"cases": {"matches": "Draft Verified", "differs": "Draft Mismatch / Incomplete"}},
    "check_notes": {"text": "{item}", "between": "\n"},
    "winner": {"text": "\n**Detected Survivor / Winner:** {winner}"},
    "saved": {"text": "Saved {saved}"}
  }
});
