shared({
  "parts": {
    "team_players": {"text": "{player}{captain}{steam}", "between": ", ", "none": "*Open*"},
    "captain": {"text": " (C)"},
    "steam": {"text": " (Steam: {steam_name}{verified})"},
    "steam_name": {"text": "**{steam_name}**", "none": "`{steam_id}`"},
    "verified": {"text": " ✓"},
    "ranked": {"text": "Ranked", "none": "Unranked"},
    "no_mementos": {"text": " • No Mementos"},
    "crises": {"text": " • Crises: {crises}"},
    "sea_level": {"text": " • Sea Level: {sea_level}"},
    "settings": {"text": " • {settings}"},
    "sea": {
      "cases": {
        "unknown": "Unknown",
        "connected": "Connected (No Deep Ocean split{seed_tries})",
        "even_split": "Even split {split} across Deep Ocean (no same-side seed found)",
        "split": "Split across {landmasses} landmasses by Deep Ocean"
      }
    },
    "seed_tries": {"text": "; auto-rerolled {seed_tries}x"},
    "chosen_mementos": {"text": "\n  • {memento_role}`{memento}`{about}", "none": "*(none)*"},
    "memento_role": {"cases": {"major": "**Major:** ", "minor": "**Minor:** "}},
    "about": {"text": " *({origin})* — {effect}"},
    "one_more": {"text": "\n  • **Minor:** *(pick 1 more)*"},
    "filter_note": {
      "cases": {
        "tip": "\n• Tip: *{pool_size} mementos — filter by category or click **Search Mementos** to search by yield, effect, or leader.*",
        "search": "\n• Filter: **🔍 Search {search}** ({found} matches)",
        "search_empty": "\n• Filter: **🔍 Search {search}** — *0 matches found (showing All). Click **Search Mementos** or **Reset Filter**.*",
        "category": "\n• Filter: **{category}** ({found} available)"
      }
    },
    "filter": {
      "cases": {
        "all": "Filter by category or jump page ({pool_size} total)",
        "pages": "Filter category or page (All — Page {page}/{pages})",
        "category": "Filter: {category}",
        "search": "Filter: 🔍 Search {search}"
      }
    },
    "filter_option": {
      "cases": {
        "all_page": "All — Page {page}/{pages}: {first} – {last}",
        "category": "{category} ({found})",
        "category_page": "{category} — Page {page}/{pages}",
        "search": "🔍 Search {search} ({found})",
        "search_page": "🔍 {search} — Page {page}/{pages} ({found})",
        "search_empty": "🔍 Search {search} (0 matches)"
      }
    },
    "filter_hint": {
      "cases": {
        "all_page": "{on_page} mementos (#{from}–#{to})",
        "category": "{category_about}",
        "search": "{first} – {last}",
        "search_empty": "No matches — click Reset Filter or pick a category below",
        "chosen": "Selected: {chosen_here}"
      }
    },
    "menu_part": {"cases": {"page": " (Page {page}/{pages})", "filtered": " ({shown} shown)"}},
    "assigned": {"text": "{assigned_picks}", "none": "Not yet assigned"},
    "assigned_picks": {"text": "{item}", "between": " + "}
  }
});
