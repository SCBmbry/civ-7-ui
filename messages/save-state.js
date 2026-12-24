message("save-state", {
  "name": "Save: live state",
  "group": "Saves",
  "shown": "The live view of /save inspect: cities, units, treasuries and diplomacy.",
  "color": "{state}",
  "title": "Live GameCore State — `{file}`",
  "text": "{any_data}",
  "blocks": [
    {
      "title": "Map Grid & Geography",
      "text": "**Grid:** `{width}x{height}` (WrapX=`{wraps_x}`, WrapY=`{wraps_y}`) • **LandPlots:** `{land}` • **Coast:** `{coast}` • **Ocean:** `{ocean}`\n**Elevation/Rivers:** Flat `{flat}` • Hills `{hills}` • Mountains `{mountains}` • Navigable Rivers `{river_tiles}`\n**Geography:** Continents `{continents}` • Landmasses `{landmasses}` • Named Rivers `{rivers}`",
      "if": "grid"
    },
    {"title": "Empires & Treasuries ({empire_count})", "text": "{empires}", "if": "empires"},
    {"title": "Live Cities ({city_count})", "text": "{cities}", "if": "cities"},
    {"title": "Live Units ({unit_count})", "text": "{units}", "if": "units"},
    {"title": "Diplomatic Relations", "text": "{wars}{alliances}{friendships}{pacts}{met}", "if": "diplomacy"},
    {
      "title": "Active GameEffects & Modifiers",
      "text": "Objects: `{objects}` • ReqSets: `{requirement_sets}` • Definitions: `{definitions}` • Active Instances: `{active} / {instances}`{modifiers}",
      "if": "effects"
    }
  ],
  "parts": {
    "any_data": {
      "text": "Turn `{turn}` (Defs `{definition_count}`) • Decoded cleanly via GameCore Reflection Archive.",
      "none": "No binary GameCore Reflection Archive state present in this save."
    },
    "wraps_x": {"text": "true", "none": "false"},
    "wraps_y": {"text": "true", "none": "false"},
    "empires": {
      "text": "• **Slot {slot}{empire}**{on_turn}: Gold `{gold}` • Inf `{influence}` • SciOvf `{science_left}` • Explored `{explored}` (Vis `{visible}`)",
      "between": "\n"
    },
    "empire": {"text": " ({empire})"},
    "on_turn": {"text": " **[ACTIVE TURN]**"},
    "cities": {"text": "• **{city}**{capital} (Slot {slot}{empire}) @ `({x}, {y})` • Pop `{population}`", "between": "\n"},
    "city": {"text": "{city}", "none": "City #{city_number}"},
    "capital": {"text": " ★"},
    "units": {"text": "• **{unit}** (Slot {slot}{empire}) @ `({x}, {y})` • MV `{moves_left}` • Dmg `{damage}` • XP `{experience}`", "between": "\n"},
    "wars": {"text": "**At War ({count}):** {pairs}{more}\n"},
    "alliances": {"text": "**Alliances ({count}):** {pairs}{more}\n"},
    "friendships": {"text": "**Friendships ({count}):** {pairs}{more}\n"},
    "pacts": {"text": "**Defensive Pacts ({count}):** {pairs}{more}\n"},
    "met": {"text": "**Has Met ({count}):** {pairs}{more}"},
    "pairs": {"text": "S{slot_1}↔S{slot_2}(T{since_turn})", "between": ", "},
    "more": {"text": ", +{more} more"},
    "modifiers": {"text": "\n• `{modifier}` (Slot {slot}{empire}) [{is_active}]"},
    "is_active": {"text": "Active", "none": "Inactive"}
  }
});
