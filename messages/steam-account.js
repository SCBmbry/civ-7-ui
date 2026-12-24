message("steam-account", {
  "name": "Linked Steam account",
  "group": "Match",
  "shown": "The answer to /steam status.",
  "color": "draft",
  "title": "Linked Steam Account",
  "blocks": [
    {"title": "Discord User", "text": "{player}", "side_by_side": true},
    {"title": "Steam Name", "text": "{steam_account}", "side_by_side": true},
    {"title": "Verification", "text": "{checked}", "side_by_side": true},
    {"title": "SteamID64", "text": "`{steam_id}`", "side_by_side": true},
    {"title": "Profile", "text": "{profile_link}"}
  ],
  "parts": {
    "steam_account": {"text": "{steam_account}", "none": "*Not set*"},
    "checked": {
      "cases": {
        "verified": "Verified Discord Connection ✓",
        "connection": "Discord Connection",
        "save": "Unverified (From Save)",
        "manual": "Unverified (Manual)"
      }
    }
  }
});
