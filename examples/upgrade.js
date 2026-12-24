example("upgrade", [
  {
    "buttons": [
      {"name": "buy_for_server", "product": "Pro Server"},
      {"name": "buy_for_me", "product": "Pro Player"},
      {"link": "https://example.com/leaderboard", "name": "website"}
    ],
    "data": {
      "feature": "/tournament create",
      "pitch": "Unlocks turn-by-turn /save inspect analytics, automated brackets, rating tuning, and meta-tier analytics.",
      "plan": "Layer 1 — Free Core",
      "plan_needed": "Layer 2 — Pro Subscription (Discord Guild/User App Sub)"
    },
    "name": "With all buttons"
  },
  {
    "buttons": [
      {"link": "https://example.com/leaderboard", "name": "website"}
    ],
    "data": {
      "feature": "/monetization overlay",
      "pitch": "Unlocks automated subscriber-only lobby queues and live OBS browser-source draft & match overlays.",
      "plan": "Layer 2 — Pro Subscription",
      "plan_needed": "Layer 3 — Streamer & Creator Package ($50–$150/mo)"
    },
    "name": "Without a shop"
  }
]);
