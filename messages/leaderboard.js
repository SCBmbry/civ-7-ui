message("leaderboard", {
  "name": "Leaderboard",
  "group": "Ratings",
  "shown": "The answer to /rating leaderboard.",
  "color": "rating",
  "title": "Civ VII Leaderboard",
  "text": "{players}",
  "footer": "{model}",
  "parts": {
    "players": {
      "text": "**{place}.** {player} — **{rating} MMR** (Ord `{ordinal}`, μ `{mu}`, σ `{sigma}`) • 1v1 `{wins}-{losses}` • FFA `{ffa_wins}/{ffa_played}`",
      "between": "\n",
      "none": "No ranked matches recorded yet."
    },
    "model": {"text": "Model: {model}"}
  }
});
