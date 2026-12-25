message("match", {
  "name": "Match",
  "group": "Match",
  "shown": "From the start of a match to its result. The message stays in the channel and changes with every step.",
  "color": "{state}",
  "title": "Civ VII {format} — Match `{match_id}`",
  "blocks": [
    {"title": "Teams & Scoreboard (Bo{best_of})", "text": "{teams}"},
    {"title": "Current Phase", "text": "{phase}", "side_by_side": true},
    {"title": "Rules", "text": "Draft: `{draft}` • Map: `{map_mode}` • {ranked}{no_mementos}{crises}{sea_level}{settings}", "side_by_side": true},
    {"title": "Active Game", "text": "Game {game} of {best_of} — **{map}**", "side_by_side": true, "if": "map"},
    {"title": "Map Selection", "text": "{map_choice}", "if": "map_choice"},
    {"title": "Game {game} — Rolled Pools", "text": "{player_pools}", "if": "player_pools"},
    {"title": "Game {game} — Rolled Pools", "text": "{team_pools}", "if": "team_pools"},
    {"title": "Game {game} — Draft Status", "text": "{draft_step}{next_ages}", "if": "draft_step"},
    {
      "title": "Game {game} — Multiplayer Lobby Setup",
      "text": "Code: `{lobby_code}` • Map: **{lobby_map}** (`{lobby_size}`, `{lobby_speed}`) • Age: **{lobby_age}**{time_tested}\nSeeds: Map `{map_seed}` | Game `{game_seed}`{fair_starts}\n{slots}",
      "if": "lobby"
    },
    {
      "title": "Game {game} — Latest Save (`{file}`)",
      "text": "**Turn {turn}** ({age}) • Speed: `{speed}` • Map Size: `{size}` • Draft: **{draft_verified}**\n{summary}",
      "if": "latest_save"
    },
    {"title": "Series Played Lockouts", "text": "{lockouts}", "if": "lockouts"},
    {"title": "⏳ Draw Proposed", "text": "{proposed_by} proposed a match **Draw**. An opposing team can accept below.", "if": "draw_report"},
    {"title": "⏳ Standings Pending Confirmation", "text": "Reported by {reported_by}:\n{places}", "if": "standings_report"},
    {
      "title": "⏳ Winner Report Pending Confirmation",
      "text": "{reported_by} reported **{team} ({team_players})** as winner. Opponent confirmation required below.",
      "if": "winner_report"
    },
    {"title": "Pending Placement Order ({placed} / {team_count})", "text": "{places_so_far}", "if": "places_so_far"},
    {
      "title": "📤 Upload the end-of-{last_age} save",
      "text": "Upload via `/match upload-save` with the save from the {last_age} → {next_age} transition. Each player's {next_age} pool is rebuilt from the civs they unlocked in game, then bans open. No save? Press **Skip Save** to draft from the rolled pools.",
      "if": "save_needed"
    },
    {"title": "📤 {next_age} pools from save", "text": "Built from in-game unlocks in `{file}` (turn {turn}).", "if": "save_used"},
    {"title": "📤 {next_age} save skipped", "text": "{skipped_by} skipped the save, so this draft uses the rolled pools.", "if": "save_skipped"},
    {"title": "🎲 Pool Reroll Votes ({votes}/{needed})", "text": "{voters} voted to reroll this phase's pools ({vote_rule}).", "if": "reroll"},
    {
      "title": "⏳ Post-Reveal Rollback Pending Confirmation",
      "text": "{rollback_by} requested a rollback (re-hiding revealed picks). Another participant or admin must confirm.",
      "if": "rollback_by"
    },
    {"title": "Final Result", "text": "Match concluded in a **Draw**.", "if": "ended_in_draw"},
    {"title": "Final Standings", "text": "{places}", "if": "final_standings"},
    {"title": "Series Winner", "text": "**{team}** ({team_players}) wins!", "if": "winner"}
  ],
  "buttons": [
    [
      {"button": "next_exploration", "text": "Start Exploration Transition", "color": "blue"},
      {"button": "next_modern", "text": "Start Modern Transition", "color": "blue"}
    ],
    [{"button": "ban_map", "text": "Ban: {map}", "color": "red"}, {"button": "pick_map", "text": "Pick: {map}", "color": "blue"}],
    [{"menu": "vote_map", "text": "Vote for a map...", "option": "{map}", "hint": "{map_votes}"}],
    [{"button": "lock_map_vote", "text": "✅ Lock Map Vote ({voted}/{voters_total} voted)", "color": "green"}],
    [
      {"button": "ban_pool", "text": "Ban Opponent Pool", "color": "red"},
      {"button": "ban_exploration", "text": "Ban Opponent Exploration Civ", "color": "red"},
      {"button": "ban_modern", "text": "Ban Opponent Modern Civ", "color": "red"},
      {"button": "pass_bans", "text": "Pass Bans", "color": "gray"},
      {"button": "reroll_used", "text": "🎲 Pool Reroll Used", "color": "gray"},
      {"button": "ask_reroll", "text": "🎲 Reroll Pools (0/{needed})", "color": "gray"},
      {"button": "agree_reroll", "text": "🎲 Agree Reroll ({votes}/{needed})", "color": "blue"},
      {"button": "decline_reroll", "text": "✖ Decline Reroll", "color": "gray"}
    ],
    [
      {"button": "pick_leader", "text": "Blind-Pick Leader, Civ & Mementos", "color": "blue"},
      {"button": "pick_exploration", "text": "Blind-Pick Exploration Civ", "color": "blue"},
      {"button": "pick_modern", "text": "Blind-Pick Modern Civ", "color": "blue"}
    ],
    [{"button": "skip_save", "text": "Skip Save (draft from rolled pools)", "color": "gray"}],
    [{"button": "team_won", "text": "{team} Won Game", "color": "green"}, {"button": "propose_draw", "text": "🤝 Propose Draw", "color": "gray"}],
    [
      {
        "menu": "place_menu",
        "text": "Select finish placement #{next_place}..#{team_count}",
        "option": "{team}",
        "hint": "Assign finish position (#{next_place}+)"
      }
    ],
    [
      {"button": "submit_places", "text": "✅ Submit Standings ({placed}/{team_count})", "color": "green"},
      {"button": "reset_places", "text": "↺ Reset Order", "color": "gray"}
    ],
    [
      {"button": "lobby_setup", "text": "📋 Lobby Setup", "color": "gray"},
      {"button": "rollback", "text": "↩ Rollback Step", "color": "gray"},
      {"button": "fast_forward", "text": "⏩ Fast-Forward", "color": "gray"}
    ],
    [{"button": "accept_draw", "text": "✅ Accept Draw", "color": "green"}, {"button": "decline_draw", "text": "❌ Decline Draw", "color": "red"}],
    [
      {"button": "confirm_standings", "text": "✅ Confirm Reported Standings", "color": "green"},
      {"button": "dispute_standings", "text": "❌ Dispute Standings", "color": "red"}
    ],
    [
      {"button": "confirm_winner", "text": "✅ Confirm Winner Report", "color": "green"},
      {"button": "dispute_winner", "text": "❌ Dispute Winner Report", "color": "red"}
    ],
    [{"button": "confirm_rollback", "text": "↩ Confirm Rollback", "color": "red"}, {"button": "cancel_rollback", "text": "✖ Cancel Rollback", "color": "gray"}]
  ],
  "parts": {
    "teams": {"text": "**{team}:** {team_players}{series}", "between": "\n"},
    "series": {"text": " — **{wins}** win(s)"},
    "map_choice": {
      "cases": {
        "veto": "Turn: {turn_of} — {map_step}\nBanned: {banned_maps} | Selected: {picked_maps}\nRemaining: {maps_left}",
        "vote": "Voting in progress ({voted}/{voters_total} voted). Pool: {maps}",
        "done": "{any_banned}{chosen_maps}"
      }
    },
    "map_step": {"cases": {"ban": "Ban 1 map", "pick": "Pick Game {map_for_game} map"}},
    "banned_maps": {"text": "{item}", "between": ", ", "none": "-"},
    "picked_maps": {"text": "{item}", "between": ", ", "none": "-"},
    "any_banned": {"text": "Banned: {banned_maps}\n"},
    "chosen_maps": {"text": "**G{number}:** `{map}`", "between": " | "},
    "map_votes": {"text": "Currently {map_votes} vote(s)", "none": "Vote for this map"},
    "player_pools": {"text": "{player}: Leaders ({leader_count}): {leaders} • Civs ({civ_count})", "between": "\n"},
    "team_pools": {
      "text": "**{team} Pool:**\n**Leaders ({leader_count}):** {leaders}\n**Antiquity ({antiquity_count}):** {antiquity}\n**Exploration ({exploration_count}):** {exploration}\n**Modern ({modern_count}):** {modern}{all_mementos}{some_mementos}",
      "between": "\n"
    },
    "all_mementos": {"text": "\n**Mementos:** Full Pool ({memento_count} available)"},
    "some_mementos": {"text": "\n**Antiquity Mementos ({memento_count}):** {mementos}"},
    "draft_step": {
      "cases": {
        "bans": "**Pregame Bans:**{rerolled} {ban_list}",
        "picks": "**Pregame Blind Picks:**{rerolled} {pick_list}",
        "revealed": "**Pregame Picks (Revealed):**{rerolled}\n{revealed_picks}"
      }
    },
    "rerolled": {"text": " *(Pools rerolled)*"},
    "ban_list": {"text": "{who} {submitted}", "between": " | "},
    "submitted": {"text": "Submitted", "none": "Waiting..."},
    "pick_list": {"text": "{who} {locked}", "between": " | "},
    "locked": {"text": "Locked In", "none": "Pending..."},
    "revealed_picks": {"text": "• {player}: `{leader}` + `{civ}`{carried}", "between": "\n"},
    "carried": {"text": " (`{major}` / `{minor}`)"},
    "next_ages": {"text": "\n{age_revealed}"},
    "age_revealed": {"text": "**{age} Picks (Revealed):** {age_picks}", "none": "**{age} Transition:** In progress"},
    "age_picks": {"text": "{player}: `{civ}`", "between": " | "},
    "time_tested": {"text": " • **Time-Tested Start**"},
    "fair_starts": {"text": "\nStarts: **{balance}** — best and worst {balance_gap}% apart, the most equal of {maps_compared} maps"},
    "slots": {"text": "• Slot {slot} ({player}): **{leader}** (`{leader_tag}`) + **{civ}** (`{civ_tag}`){slot_mementos}", "between": "\n"},
    "slot_mementos": {"text": " • Mementos: {mementos_used}"},
    "mementos_used": {"text": "`{item}`", "between": " / "},
    "draft_verified": {"text": "Verified", "none": "Unverified"},
    "summary": {"text": "{item}", "between": "\n"},
    "lockouts": {"text": "**{kind}:** {names}", "between": "\n"},
    "places": {"text": "**#{place}** {team} ({team_players})", "between": "\n"},
    "places_so_far": {"text": "**#{place}** {team} ({team_players})", "between": " • "}
  }
});
