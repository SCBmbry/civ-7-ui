message("rating-settings", {
  "name": "Rating settings",
  "group": "Ratings",
  "shown": "The answer to /rating config.",
  "color": "rating",
  "title": "OpenSkill / TrueSkill Rating Configuration",
  "blocks": [
    {"title": "Model", "text": "`{model}`", "side_by_side": true},
    {"title": "Initial μ / σ", "text": "`{first_mu}` / `{first_sigma}`", "side_by_side": true},
    {"title": "Beta (β)", "text": "`{beta}`", "side_by_side": true},
    {"title": "Tau (τ)", "text": "`{tau}`", "side_by_side": true},
    {"title": "Draw Margin (ε)", "text": "`{draw_margin}`", "side_by_side": true},
    {"title": "Ordinal Z", "text": "`{z}`", "side_by_side": true},
    {"title": "MMR Scaling", "text": "`{offset} + {scale} * Ordinal`"}
  ]
});
