window.SHOTS = [
  {
    "id": "S01",
    "cue": "C01",
    "start": 0,
    "end": 3,
    "type": "map",
    "view": {
      "scale_start": 1,
      "scale_end": 1.16,
      "focus": "Rome"
    },
    "pins": [
      "Rome",
      "Carthage"
    ]
  },
  {
    "id": "S02",
    "cue": "C02",
    "start": 3,
    "end": 6,
    "type": "map",
    "view": {
      "scale_start": 1.16,
      "scale_end": 1.16,
      "focus": "Rome"
    },
    "pins": [
      "Rome",
      "Carthage"
    ]
  },
  {
    "id": "S03",
    "cue": "C03",
    "start": 6,
    "end": 12,
    "type": "actors",
    "set": "art/room.svg",
    "actors": [
      {
        "id": "leader",
        "x": 440,
        "y": 625,
        "scale": 1.2
      },
      {
        "id": "listener",
        "x": 820,
        "y": 625,
        "scale": 1.13,
        "mirror": true,
        "reaction_at": 8.2
      }
    ]
  }
];
