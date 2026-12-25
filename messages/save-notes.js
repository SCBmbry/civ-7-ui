message("save-notes", {
  "name": "Notes below a save",
  "group": "Saves",
  "shown": "Blocks and buttons the bot adds below an uploaded save when it belongs to a match.",
  "blocks": [
    {
      "title": "⚠️ Not used for the {next_age} draft",
      "text": "{reason}. Upload the correct save, or press **Skip Save** on the match to draft from the rolled pools.",
      "if": "not_used"
    },
    {"title": "📤 {next_age} draft updated", "text": "{next_age} pools rebuilt from in-game unlocks.{bans_open}\n{unlocks}", "if": "draft_updated"},
    {
      "title": "📤 {next_age} draft",
      "text": "Every civilization is unlocked in this game, so the {next_age} pools stay as they are.{bans_open}",
      "if": "every_civ"
    },
    {"title": "Steam Accounts Linked from Save", "text": "{accounts}", "if": "accounts"},
    {"title": "Suggested Standings (1-Click Confirm)", "text": "{standings}", "if": "standings"}
  ],
  "buttons": [
    [
      {"button": "confirm_standings", "text": "Confirm Save Standings", "color": "green"},
      {"button": "confirm_winner", "text": "Confirm Detected Game Winner", "color": "green"}
    ]
  ],
  "parts": {
    "bans_open": {"text": " Bans are open."},
    "unlocks": {"text": "{player}: {civs}", "between": "\n"},
    "civs": {"text": "{item}", "between": ", ", "none": "no in-game unlocks found, kept the rolled pool"},
    "accounts": {"text": "{player} → {account}", "between": "\n"},
    "account": {"text": "**{account}** (`{account_id}`)", "none": "`{account_id}`"},
    "standings": {"text": "{item}", "between": "\n"}
  }
});
