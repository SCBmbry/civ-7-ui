example("steam-link", [
  {
    "name": "Steam account found",
    "data": {
      "title": "Steam Account Linked",
      "heading": "Steam Account Attached",
      "message": "Your Steam account is now linked to your Discord profile and will be attached automatically to Civ VII lobbies.",
      "steam_name": "ExamplePlayer",
      "steam_id": "76561190000000000",
      "status": "Verified Discord Connection",
      "match_id": "example-match",
      "result": "linked"
    }
  },
  {
    "name": "No Steam account on Discord",
    "data": {
      "title": "No Steam Connection Found",
      "heading": "No Steam Account Linked on Discord",
      "message": "Your Discord profile does not have an active Steam connection. Open Discord -> User Settings -> Connections -> add Steam, then click Link Steam again.",
      "steam_name": "",
      "steam_id": "",
      "status": "",
      "match_id": "",
      "result": "failed"
    }
  }
]);
