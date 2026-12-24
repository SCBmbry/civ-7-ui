message("tier-list", {
  "name": "Tier list",
  "group": "Ratings",
  "shown": "The answer to /rating meta.",
  "color": "{state}",
  "title": "{any_data}",
  "text": "{summary}",
  "blocks": [
    {"title": "Top Leaders (S–C Tiers)", "text": "{entries}", "if": "leaders"},
    {"title": "Antiquity Civs", "text": "{entries}", "side_by_side": true, "if": "antiquity"},
    {"title": "Exploration Civs", "text": "{entries}", "side_by_side": true, "if": "exploration"},
    {"title": "Modern Civs", "text": "{entries}", "if": "modern"},
    {"title": "Top Mementos", "text": "{entries}", "if": "mementos"},
    {"title": "Public Meta Funnel", "text": "[Full Civ VII Meta-Tier Page]({website}/meta)", "if": "website"}
  ],
  "parts": {
    "any_data": {"text": "Civ VII Meta-Tier List & Win-Rate Analytics", "none": "Civ VII Meta Tier Analytics"},
    "summary": {
      "text": "Aggregated across **{matches}** completed matches (**{games}** games) and **{rated_players}** rated players.",
      "none": "No completed match history recorded yet."
    },
    "entries": {
      "text": "`[{tier}]` **{name}** — {win_rate}% WR ({wins}W/{picks}P, {bans}B, {contest_rate}% contest)",
      "between": "\n",
      "none": "*No completed data yet*"
    }
  }
});
