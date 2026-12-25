message("map-preview", {
  "name": "Map preview",
  "group": "Lobby and maps",
  "shown": "The answer to /save generate-image, with a picture of the map.",
  "color": "play",
  "title": "{origin} — {map} ({size})",
  "image": "{picture}",
  "blocks": [
    {
      "title": "Map & Connectivity",
      "text": "**Map:** {map} (`{map_script}`)\n**Size:** {size}{sea_level}\n**Age:** {age}\n**Speed:** {speed}\n**Antiquity Sea:** {sea}{settlements}{balance}"
    },
    {"title": "Seeds", "text": "```text\nMap Random Seed : {map_seed}\nGame Random Seed: {game_seed}\n```"},
    {"title": "Player Spawns", "text": "{starts}{other_powers}"}
  ],
  "footer": "{source}",
  "parts": {
    "origin": {"cases": {"seed": "Civ VII Seed Map Preview", "save": "Civ VII Save Map Preview"}},
    "sea_level": {"text": "\n**Sea Level:** {sea_level}"},
    "settlements": {"text": "\n**Settlements:** {settlements}"},
    "balance": {"text": "\n**Start Balance:** {balance} ({balance_gap}% apart{maps_compared})"},
    "maps_compared": {"text": ", the most equal of {maps_compared} maps"},
    "starts": {"text": "**P{slot}** {player}{picked} — {place}{score}", "between": "\n"},
    "picked": {"text": " ({names})"},
    "names": {"text": "{item}", "between": " / "},
    "place": {"text": "`({x}, {y})`", "none": "Seed-estimated region"},
    "score": {"text": " • Start: `{score}`{land}"},
    "land": {"text": " • Land: `{land}`"},
    "other_powers": {"text": "\nMinor Civs / Independents plotted: **{other_powers}**"},
    "source": {
      "cases": {
        "seed": "Generated deterministically from map & seed parameters.",
        "save": "Rendered from .Civ7Save GameCore terrain, borders & settlements.",
        "save_places": "Player markers plotted from .Civ7Save (X, Y) coordinates."
      }
    }
  }
});
