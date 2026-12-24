message("upgrade", {
  "name": "Upgrade needed",
  "group": "Plans",
  "shown": "When a server uses something its plan doesn't include. Discord draws the two buy buttons itself.",
  "color": "rating",
  "title": "Upgrade Required — {feature}",
  "text": "**{feature}** requires **{plan_needed}**.\n{pitch}",
  "blocks": [
    {"title": "Current Server Plan", "text": "{plan}", "side_by_side": true},
    {"title": "Layer 1: Free Core (Always Free)", "text": "Lobbies, drafts, ready-checks/queues, match recording, and leaderboards remain 100% free."},
    {"title": "Layer 2: Native Discord Subscriptions", "text": "Upgrade in two clicks using Discord's built-in Guild or User App Subscriptions."},
    {
      "title": "Layer 3: League, Creator & Bounties",
      "text": "Leagues ($50–$200/mo: white-label branding & custom rules), Creators ($50–$150/mo: sub-only queues & OBS overlays), or Bounties ($75–$300 flat)."
    }
  ],
  "buttons": [
    [{"button": "buy_for_server"}, {"button": "buy_for_me"}, {"button": "website", "text": "View Public Meta & Plans"}]
  ]
});
