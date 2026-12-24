example("plan", [
  {
    "data": {
      "bounties": null,
      "bounty_count": 0,
      "branding": null,
      "new_bounty": null,
      "overlay": false,
      "plan": "Layer 1 — Free Core",
      "role": "",
      "server_id": "server",
      "state": "draft",
      "website": "https://example.com"
    },
    "name": "Free plan"
  },
  {
    "data": {
      "bounties": null,
      "bounty_count": 0,
      "branding": null,
      "new_bounty": null,
      "overlay": false,
      "plan": "Layer 2 — Pro Subscription",
      "role": "",
      "server_id": "server",
      "state": "rating",
      "website": "https://example.com"
    },
    "name": "Pro plan"
  },
  {
    "data": {
      "bounties": [
        {"bounty": "Overlay with player photos", "budget": 150, "category": "custom_overlay", "number": 3, "status": "requested"},
        {"bounty": "Points for wonders", "budget": 80, "category": "scoring_formula", "number": 4, "status": "funded"}
      ],
      "bounty_count": 2,
      "branding": {"brand_color": "#F1C40F", "brand_footer": "Season 4", "brand_name": "Example League"},
      "new_bounty": null,
      "overlay": true,
      "plan": "Layer 3 — Competitive League Retainer",
      "role": "<@&Supporters>",
      "server_id": "server",
      "state": "completed",
      "website": "https://example.com"
    },
    "name": "League with its own look"
  },
  {
    "data": {
      "bounties": [
        {"bounty": "Overlay with player photos", "budget": 150, "category": "custom_overlay", "number": 3, "status": "requested"},
        {"bounty": "Points for wonders", "budget": 80, "category": "scoring_formula", "number": 4, "status": "funded"}
      ],
      "bounty_count": 2,
      "branding": {"brand_color": "#F1C40F", "brand_footer": "Season 4", "brand_name": "Example League"},
      "new_bounty": {"bounty": "Points for wonders", "budget": 80, "category": "scoring_formula", "number": 4, "player": "Ann"},
      "overlay": true,
      "plan": "Layer 3 — Competitive League Retainer",
      "role": "<@&Supporters>",
      "server_id": "server",
      "state": "completed",
      "website": "https://example.com"
    },
    "name": "A new wish was added"
  }
]);
