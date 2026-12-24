message("age-ban", {
  "name": "Ban between two ages",
  "group": "Drafting",
  "shown": "Only the person who pressed the button sees this. It fills up as they choose.",
  "content": "**Ban from target's {age} transition pool**\n• Civ (1 required): {civ}{with_mementos}\nSelect from {all_menus} below, then click the confirm button.",
  "buttons": [
    [{"menu": "civs", "text": "Ban 1 target {age} Civ", "option": "{option}"}],
    [{"menu": "filter", "text": "{filter}", "option": "{filter_option}", "hint": "{filter_hint}"}],
    [{"menu": "mementos", "text": "{nothing_found}", "option": "{memento}", "hint": "{effect}"}],
    [
      {"button": "confirm", "text": "Confirm Age Bans", "color": "red"},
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
    "nothing_found": {"text": "No matches for {search} — All (Page {page}/{pages})", "none": "Ban 1 target {age} Memento{menu_part}"}
  }
});
