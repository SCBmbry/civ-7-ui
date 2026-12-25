message("match-settings", {
  "name": "Match settings",
  "group": "Match",
  "shown": "The answer to /match settings. Everybody sees it after a change, and only the person who asked if nothing changed.",
  "color": "draft",
  "title": "Civ VII Settings — Match `{match_id}`",
  "text": "{all_settings}",
  "footer": "{when}",
  "parts": {
    "all_settings": {"text": "{setting}: **{choice}**{usual}", "between": "\n"},
    "usual": {"text": " *(usually {usual})*"},
    "when": {
      "cases": {
        "before": "The lobby's files will have these settings. Change them with /match settings.",
        "ready": "Get the lobby's files again after a change. A game that is already open keeps its settings.",
        "fixed": "The game is under way, so these can't change any more."
      }
    }
  }
});
