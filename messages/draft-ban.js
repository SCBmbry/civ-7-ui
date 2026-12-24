message("draft-ban", {
  "name": "Ban before the game",
  "group": "Drafting",
  "shown": "Only the person who pressed the button sees this. It fills up as they choose.",
  "content": "**Ban from target's rolled pool**\n• Leader: {leader}\n• Civs ({civs_needed} required): {civs}{with_mementos}\nSelect from {all_menus} below, then click the confirm button.",
  "buttons": [
    [{"menu": "leader", "text": "Ban 1 target Leader", "option": "{option}"}],
    [{"menu": "civs", "text": "Ban {civs_needed} target Civ(s) (any age)", "option": "{option}", "hint": "{civ_age}"}],
    [{"menu": "filter", "text": "{filter}", "option": "{filter_option}", "hint": "{filter_hint}"}],
    [{"menu": "mementos", "text": "{nothing_found}", "option": "{memento}", "hint": "{effect}"}],
    [
      {"button": "confirm", "text": "Confirm Pregame Bans", "color": "red"},
      {"button": "search", "text": "Search Mementos", "color": "gray", "icon": "🔍"},
      {"button": "next_page", "text": "Next Page ▶", "color": "gray"},
      {"button": "reset_filter", "text": "Reset Filter", "color": "gray"},
      {"button": "clear", "text": "Clear Mementos", "color": "gray"}
    ]
  ],
  "parts": {
    "leader": {"text": "`{leader}`", "none": "*(none)*"},
    "civs": {"text": "`{item}`", "between": ", ", "none": "*(none)*"},
    "civ_age": {"text": "{civ_age} Age"},
    "with_mementos": {"text": "\n• Antiquity Mementos ({mementos_needed} required): {chosen_mementos}{one_more}{filter_note}"},
    "all_menus": {"text": "all menus", "none": "the menus"},
    "nothing_found": {"text": "No matches for {search} — All (Page {page}/{pages})", "none": "Ban 1 target Antiquity Memento{menu_part}"}
  }
});
