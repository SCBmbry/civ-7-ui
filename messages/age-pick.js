message("age-pick", {
  "name": "Pick between two ages",
  "group": "Drafting",
  "shown": "Only the person who pressed the button sees this. It fills up as they choose.",
  "content": "**Blind-pick {age} Civ & Mementos**\n• Civ (1 required): {civ}{with_mementos}\nSelect from {all_menus} below, then click the confirm button.",
  "buttons": [
    [{"menu": "teammate", "text": "Select teammate to assign...", "option": "Teammate {number} ({player_id})", "hint": "{assigned}"}],
    [{"menu": "civs", "text": "Blind-pick 1 {age} Civ", "option": "{option}"}],
    [{"menu": "filter", "text": "{filter}", "option": "{filter_option}", "hint": "{filter_hint}"}],
    [{"menu": "mementos", "text": "{nothing_found}", "option": "{memento}", "hint": "{effect}"}],
    [
      {"button": "confirm", "text": "Lock In Age Picks", "color": "blue"},
      {"button": "search", "text": "Search Mementos", "color": "gray", "icon": "🔍"},
      {"button": "next_page", "text": "Next Page ▶", "color": "gray"},
      {"button": "reset_filter", "text": "Reset Filter", "color": "gray"},
      {"button": "clear", "text": "Clear Mementos", "color": "gray"}
    ]
  ],
  "parts": {
    "civ": {"text": "`{civ}`", "none": "*(none)*"},
    "with_mementos": {"text": "\n• Mementos ({mementos_needed} required): {chosen_mementos}{one_more}{filter_note}"},
    "all_menus": {"text": "both menus", "none": "the menu"},
    "nothing_found": {"text": "No matches for {search} — All (Page {page}/{pages})", "none": "Blind-pick 2 {age} Mementos (Major + Minor){menu_part}"}
  }
});
