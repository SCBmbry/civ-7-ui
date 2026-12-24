message("rating-update", {
  "name": "Rating update",
  "group": "Ratings",
  "shown": "Below the match message once a match is over and its result counts.",
  "color": "rating",
  "title": "{occasion} (`{match_id}`)",
  "text": "{players}",
  "footer": "Model: {model} | β={beta} τ={tau} z={z}",
  "parts": {
    "occasion": {"cases": {"match": "Match Rating Update", "draw": "Match Draw Rating Update", "standings": "Match Results", "test": "⏩ Test FFA Completed"}},
    "players": {"text": "**#{place}** {player} — MMR: **{rating}** ({change}) | μ: `{mu}` ({mu_change}) | σ: `{sigma}` ({sigma_change})", "between": "\n"}
  }
});
