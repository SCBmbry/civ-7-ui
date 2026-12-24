message("match-notes", {
  "name": "Notes below a match",
  "group": "Match",
  "shown": "Blocks the bot adds at the end of the match message, one at a time.",
  "blocks": [
    {"title": "🎲 Pool Reroll", "text": "{reroll_note}", "if": "reroll_note"},
    {"title": "↩ Rolled Back {step_count} Step(s)", "text": "Requested by {player}: {steps}", "if": "rolled_back"},
    {"title": "⏩ Fast-Forwarded ({step_count} step(s))", "text": "Target `{target}`: {steps}", "if": "fast_forwarded"},
    {"title": "OBS Browser-Source Overlay", "text": "[Open Live Draft & Win-Rate Overlay]({link})", "if": "overlay"}
  ],
  "parts": {
    "reroll_note": {
      "cases": {
        "vote": "🎲 {player} voted to reroll pools ({votes}/{needed}).",
        "done": "🎲 Pools rerolled for this ban phase (any prior ban selections were cleared)."
      }
    },
    "steps": {"text": "{item}", "between": " -> "}
  }
});
