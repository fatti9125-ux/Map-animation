# Ink-puppet look — analysis (Dec 2026)

Source: the user's `ink-puppet-documentary.skill` (installed at `.claude/skills/ink-puppet-documentary/`).
Decision by the user: **keep the cartoon-atlas maps; change characters and backgrounds/sets to the ink-puppet look.**

## What the package is
A complete film kit, separate from this repo's 2D canvas engine:
- A film is a web page (`index.html` + `engine/*.js`, three.js r187, MIT) that can draw any moment `t`.
- `cast.js` (people from parts), `sets/*.js` (3D places), `shots.js` (the film, shot by shot, pinned to script words),
  `script.txt` + `sources.md`, `sound.json`.
- Tools: `doctor.py` (setup check), `guard.py` (originality audit + **user approval gate**), `voice.py` (stand-in /
  own recordings / ElevenLabs), `timeline.py` (word times, whisper), `check.js` (mechanical faults + contact sheets),
  `mix.py` (synth beds/hits, −14 LUFS), `render.js` (MP4, refuses before approval).
- Verified here: the sample "One gate" (45.75 s, 12 shots) builds and passes `check.js` with no faults;
  ~0.6 s a frame on software GL. `espeak-ng` is not installable in this container (stand-in voices are silent).

## The look (measured from the reference sheets)
- **Flat people, deep places.** Side-view paper puppets with round joints, ~1.8 m, standing in lit 3D sets with long
  shadows. The camera moves in depth (1–4 m a shot), never circles a puppet.
- **Ink + hatching.** Dark-brown outlines on every edge, pen hatching in shadow, brush texture on surfaces; vignette.
- **Palette:** muted printing inks — earth, stone, straw, slate blue, one strong red; two sides = two colour families.
- **Light = time:** `late` gold before danger, `dusk` as it nears, `night` blue, `dawn` pale the morning after.
- **People kit:** heads/helmets (`galea`, `cent`, `ghelm`, `kettle`, `nasal`, `crown`, hair styles…), tunics with trim,
  mail, cuirass, cloaks, emblem; weapons and objects in near/far hand; horses with riders; speaking mouths.
- **Crowds:** 3–6 people per army repeated, with actions (Hold, March, Run, Fight, Cheer, Mourn, Fallen…).
- **Sets ready:** walled town (gate, wall walk, square, 26 roof fires), stone castle (ditch, bridge, camp), river with
  timber bridge and boat, open field (road, hill, river, carts, crops), lamp-lit room (plan table / tent / study).
- **Lettering:** little and one at a time — slate plank tags, a speaker's name, parchment ribbon place labels, gold
  rings / measures / routes.
- **Rhythm:** 3–5 s a shot (1.5–2.5 in a fight); change two of distance/height/direction/place/light at each cut;
  wide → who → what is decided → what follows.

## How it fits our rules
| Our rule | In the ink-puppet look |
|---|---|
| Arms properly attached | jointed arms with hands holding props — satisfied |
| Flags at every faction mention | `banner()` in sets in the side's map colour; emblem tiles on the map |
| No off-white paper cards | use slate `tag()`; ribbon `label()` only as a small place label in a set, never a card |
| Nothing static > 3 s | breathing/flags/fire/dust always move, but still check cuts every 3–5 s |
| Text never overlaps | `check.js` reports text over text or faces |
| Original characters only | all puppets built from code parts; no copying of any channel's designs |
| Map style | **kept**: cartoon atlas from mapline, not the package's parchment `map` set |

## Combining the two looks
See mapline `SKILL.md` → "How one film combines the two looks": one script and word timeline, MAP beats rendered by
this repo's engine, SET beats by the ink-puppet film, cut together on the words with ffmpeg, one mix.

## Re-check (23 Dec 2026, second upload)
The user re-sent `ink-puppet-documentary.skill` after a wrong upload (a `punic-map-character-documentary` skill, now
removed). The re-sent package is byte-identical to the installed copy apart from this repo's notes and the
`--no-sandbox` launcher fix, so the analysis above stands. Decision confirmed: **ink-puppet for characters, crowds,
animals and sets; this repo's cartoon-atlas map animation for every map beat** (pins, emblem tags, fills, crash zooms,
year tiles, battle board). Practical joining rules learned from `out/rubicon_ink_test.mp4` are in mapline `SKILL.md`,
"How one film combines the two looks" → "Lessons from the Rubicon hybrid test".
