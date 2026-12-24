message("plan", {
  "name": "Server plan",
  "group": "Plans",
  "shown": "The answer to /monetization status, and after a change to it.",
  "color": "{state}",
  "title": "Civ VII Match Bot — Plans, Subscriptions & Retainers",
  "text": "{new_bounty}",
  "blocks": [
    {"title": "Active Server Plan", "text": "{plan}", "side_by_side": true},
    {"title": "Guild ID", "text": "`{server_id}`", "side_by_side": true},
    {"title": "White-Label & Custom Rules", "text": "{branding}"},
    {"title": "Creator Queue & Overlay", "text": "Sub Role: {role} • OBS Overlay: `{overlay}`"},
    {
      "title": "3-Layer Plan Breakdown",
      "text": "• **Layer 1 — Free Core:** Lobby creation, drafts, queues, basic match reporting, profiles & leaderboard\n• **Layer 2 — Pro (Discord Sub):** `/save inspect` turn telemetry, `/queue config`, `/tournament`, `/rating config` & `/rating meta`\n• **Layer 3 — League ($50–$200/mo):** White-label branding & custom draft pool/veto rules\n• **Layer 3 — Creator ($50–$150/mo):** Automated sub-only queues & OBS browser-source overlays\n• **Bounties ($75–$300 flat):** Priority custom mod integrations & scoring formulas"
    },
    {"title": "Feature Bounties ({bounty_count})", "text": "{bounties}", "if": "bounties"},
    {
      "title": "Web Leaderboard & OBS Overlay Base",
      "text": "[Leaderboard]({website}/leaderboard) • [Meta Tiers]({website}/meta) • Overlay pattern: `{website}/overlay/match/<id>`",
      "if": "website"
    }
  ],
  "parts": {
    "new_bounty": {"text": "Submitted Feature Bounty **`#{number}`**: **{bounty}** (`{category}`, **${budget} USD**) by {player} (`requested`)."},
    "branding": {"text": "Name: `{brand_name}` • Color: `{brand_color}` • Footer: `{brand_footer}`", "none": "*Default Civ VII Match Bot branding*"},
    "role": {"text": "{role}", "none": "-"},
    "overlay": {"text": "true", "none": "false"},
    "bounties": {"text": "• `#{number}` **{bounty}** (`{category}`, **${budget}**) — *{status}*", "between": "\n"}
  }
});
