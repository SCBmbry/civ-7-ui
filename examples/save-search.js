example("save-search", [
  {
    "data": {
      "any_found": true,
      "categories": [
        {"category": "Player Slot 0", "count": 1, "entries": [{"key": "Stats", "value": "Sci=148.0 Cul=96.0 Gold=640 Cities=7 Wonders=3 Combats=14"}]},
        {"category": "Player Slot 1", "count": 1, "entries": [{"key": "Stats", "value": "Sci=127.0 Cul=105.0 Gold=760 Cities=6 Wonders=2 Combats=23"}]},
        {"category": "Player Slot 2", "count": 1, "entries": [{"key": "Stats", "value": "Sci=106.0 Cul=114.0 Gold=880 Cities=5 Wonders=1 Combats=32"}]},
        {"category": "Player Slot 3", "count": 1, "entries": [{"key": "Stats", "value": "Sci=85.0 Cul=123.0 Gold=1000 Cities=4 Wonders=3 Combats=41"}]},
        {
          "category": "Replay Telemetry",
          "count": 1,
          "entries": [
            {"key": "REPLAYDATASET_TOTALWONDERSBUILT", "value": "Wonders Built [cumulative, 10 pts]: S0(Majapahit)=2, S1(Ming)=2, S2(Norman)=3, S3(Abbasid)=3"}
          ]
        },
        {
          "category": "World: Wonders",
          "count": 3,
          "entries": [
            {"key": "Wonders", "value": "WONDER_BOROBUDUR"},
            {"key": "Wonders", "value": "WONDER_NOTRE_DAME"},
            {"key": "Wonders", "value": "WONDER_PETRA"}
          ]
        },
        {
          "category": "World: Natural Wonders & Features",
          "count": 2,
          "entries": [{"key": "Natural Wonders & Features", "value": "FEATURE_GULLFOSS"}, {"key": "Natural Wonders & Features", "value": "FEATURE_ULURU"}]
        }
      ],
      "file": "AutoSave_0112.Civ7Save",
      "found": 10,
      "search": "wonder",
      "state": "completed"
    },
    "name": "Something was found"
  },
  {
    "data": {"any_found": false, "categories": null, "file": "AutoSave_0112.Civ7Save", "found": 0, "search": "bicycle", "state": "cancelled"},
    "name": "Nothing was found"
  }
]);
