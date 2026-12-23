# Sound

`python3 tools/mix.py` lays `sound.json` under the voice and writes `audio/mix.wav` at −14 LUFS, which is the level YouTube plays at. Everything goes down by itself while somebody speaks.

```json
{ "beds":  [ ["wind", "start", "end", -33], ["crowd", "#Forty torches", "#The gate stays shut", -30] ],
  "hits":  [ ["drum", "#He counts", -27], ["horn", "To the wall> +0.1", -25] ],
  "music": [ { "file": "audio/src/slow_drums.mp3", "from": "#The army", "to": "#The cost", "level": -28 } ] }
```

**Times:** `start`, `end`, seconds, words from the script (`"To the wall"`), or `#` and a shot name. `>` means the end of it, `+0.1` or `-0.2` shifts. Shot names come from `data/shots.json`, which `node tools/check.js` writes, so run the check before the mix.

**Built in** (made by the program, free of any licence; `mix.py sounds` lists them, `mix.py hear wind` lets you listen):

- Beds: `wind, fire, crowd, battle, march, hooves, gallop, river, rain, night, birds, drone`
- Single: `roar, horn, drum, thud, heartbeat, clash, whoosh, gate, bell, thunder, arrows, paper`

They are simple, and good enough for drafts and quiet beds. A few real recordings make a large difference for the sounds that are in front, such as a gate or a sword.

## How much

- **One or two beds at a time.** Wind or night as the floor, and one that belongs to the scene. Start at about −33 for the floor and −29 for the other one. A steady sound (crowd, march, river) covers a voice sooner than wind does.
- **Few single sounds,** each on something that is visible: about one every 5 to 10 seconds, −28 to −21. A whoosh on every cut is tiring.
- **Change the sound with the place.** The cut from a loud battle to wind alone is stronger than any effect.
- **Silence is a sound.** Let a bed end before the decisive sentence.
- **Music is optional.** Low (−30 to −25), and not from the first to the last second.

The tool prints how far the voice stands above the rest. Aim for 12 to 18 dB. If it says 25, the film sounds empty: raise the beds by 5. Below 9, words get lost on a telephone. Then listen once on headphones and once on a telephone.

## Files from elsewhere

Put them in `audio/src/`; the file name without its ending is the name in `sound.json`. For every file write in `sources.md`: title, maker, page, licence, and the credit line it asks for. "Free to download" is not a licence. Use only files whose terms allow a monetised YouTube video, and keep a copy of the terms. Never take sound or music from another video.
