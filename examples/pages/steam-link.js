example("steam-link", [
  {
    "data": {
      "heading": "Steam Account Attached",
      "match_id": "example-match",
      "message": "Your Steam account is now linked to your Discord profile and will be attached automatically to Civ VII lobbies.",
      "result": "linked",
      "status": "Verified Discord Connection",
      "steam_id": "76561190000000000",
      "steam_name": "ExamplePlayer",
      "title": "Steam Account Linked"
    },
    "name": "Steam account found"
  },
  {
    "data": {
      "heading": "No Steam Account Linked on Discord",
      "match_id": "",
      "message": "Your Discord profile does not have an active Steam connection. Open Discord -> User Settings -> Connections -> add Steam, then click Link Steam again.",
      "result": "failed",
      "status": "",
      "steam_id": "",
      "steam_name": "",
      "title": "No Steam Connection Found"
    },
    "name": "No Steam account on Discord"
  }
]);
