message("profile", {
  "name": "Player profile",
  "group": "Ratings",
  "shown": "The answer to /rating profile.",
  "color": "rating",
  "title": "Rating Profile — {name}",
  "blocks": [
    {"title": "Display MMR", "text": "**{rating}**", "side_by_side": true},
    {"title": "Conservative Ordinal", "text": "{ordinal} (μ - {z}σ)", "side_by_side": true},
    {"title": "Skill Parameters", "text": "μ = `{mu}`, σ = `{sigma}`", "side_by_side": true},
    {"title": "1v1 Bo3 Record", "text": "{wins}W - {losses}L ({played} played)", "side_by_side": true},
    {"title": "FFA Record", "text": "{ffa_wins} 1st / {ffa_played} played", "side_by_side": true}
  ],
  "footer": "Active Model: {model}"
});
