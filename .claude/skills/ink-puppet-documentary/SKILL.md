---
name: ink-puppet-documentary
description: RETIRED for this channel (23 Dec 2026) - the house style is now mapline maps + punic-map-character-documentary characters. Use this skill only if the user explicitly asks for the "ink puppet" / paper cut-out look, or to inspect or re-render the old films/RubiconTest record. Make narrated history films in the "ink puppet" look - jointed paper cut-out characters and crowds standing in 3D sets with ink outlines and pen hatching, painted maps, slate name plates, a narrator plus characters who speak with moving mouths. Everything is drawn in code, so no footage, stock or image generator is needed. Covers research, script with dialogue, originality check, voices (your own recording, free computer voices or ElevenLabs), shots pinned to spoken words, sound, automatic checks and the final MP4. Use this skill whenever someone wants an animated history video, a battle, siege or "how did they do it" story, a paper cut-out, puppet or illustrated documentary, a YouTube history short or long film without footage, or says "ink puppet style", "paper puppet style" or "make a video in my teacher's style", and also when they want to change, continue or fix a film made with it.
---

# Ink puppet documentary

> **In this repo (Map-animation): RETIRED on 23 Dec 2026.** The user replaced this look with the
> `punic-map-character-documentary` skill (hand-drawn 2D characters, no paper cut-outs or 3D sets). Keep this skill only
> for an explicit "ink puppet" request or the old `films/RubiconTest/` record. In this container set
> `CHROME=/opt/pw-browsers/chromium`; `render.js` was patched to add `--no-sandbox` when running as root.

A film here is a web page that can draw any moment of itself. `renderOut(t)` paints the picture for time `t`, and nothing else is remembered between frames. That is why a film can be scrubbed, checked by a program, changed in one place and rendered in parallel.

The look: paper puppets, seen from the side like figures in a toy theatre, stand in real 3D sets with real light. Every edge gets an ink line and every shadow gets pen hatching. The camera moves in depth; the people stay flat.

## What it needs

Claude Code on the person's own computer (Mac, Windows or Linux) with Node.js, Python 3 with numpy, ffmpeg and Chrome or Edge. It does not work in a chat without a computer behind it. `references/setup.md` has the installation for each system, and `tools/doctor.py` says what is missing.

## The two people in the room

You do the making. The person decides the topic, **approves the script**, chooses the voices and says when to render. Three things are theirs alone, because they carry the consequences:

- **Approving the script.** `render.js` refuses to make the film, and `tools/voice.py eleven` refuses to spend credits, until the exact script has been reviewed and approved. Run `guard.py approve --by "<their name>"` only after they have told you in the chat that they approve it. Never approve for them, edit an audit file, or work around the gate. If it blocks, tell them why.
- **Spending money.** Show the number of characters before any ElevenLabs recording.
- **The final render.** Still pictures and the preview are free to make at any time. Render the MP4 when they ask.

## Workflow

Read the guide named in a step when you reach that step, not before.

### 1. Start the folder

```bash
python3 <this skill>/scripts/new_film.py ~/films/<ShortName> --title "<title>" --project "<their channel>" --blank
```

Then, inside the folder, `npm install` and `python3 tools/doctor.py`. Without `--blank` you get the sample film "One gate" (36 seconds, 12 shots). Its `shots.js` is the best example of how everything fits together, so read `<this skill>/assets/film/shots.js` once in any case.

Films of one channel stay side by side in one parent folder, so the originality check can compare them.

### 2. Research, then script → `references/script.md`

Find the facts first and write each one in `sources.md` with where it comes from. Then write `script.txt`: narration plus a few spoken lines for the people in the story. Never invent a fact, number or quotation to make a line stronger; mark a gap `[NEEDS_RESEARCH: …]` and look it up or cut the line.

If a script-writing or originality skill is installed, use it as well, and follow its rules where they are stricter.

### 3. Originality check and approval → `references/originality.md`

```bash
python3 tools/guard.py audit
```

This finds repeated phrases, unsupported numbers and overlap with the channel's other films. Then do the reading a program cannot do, record it, and show the person the script with your findings. Wait for their decision. Change one word afterwards and the approval no longer counts, which is intended.

### 4. Stand-in voices and timing

```bash
python3 tools/voice.py standin
python3 tools/timeline.py
```

Free computer voices are enough to build the whole film. The pictures are pinned to **words**, not to seconds, so when the real voices arrive every cut and gesture moves along by itself. Recording first and building later costs money each time a line changes.

### 5. Plan the shots, then build them → `references/shots.md`, `references/style.md`

Write a short table first: the words, what is seen, which set, who faces where, how the camera moves. Aim for 3 to 5 seconds a shot, and show what the words say at the moment they are said. Then:

- `cast.js`: who is in the film, their clothes and colours → `references/characters.md`
- `sets/`: six sets are ready (town, castle, river with a bridge, field, room, map); build a new one when the place matters → `references/sets.md`
- `shots.js`: the film itself

### 6. Check, look, repair → `references/review.md`

```bash
node tools/check.js
```

It reports people walking on the spot, sliding, moving backwards, text that covers text or a face or is too short to read, a speaker who is not in the picture, black frames and more. Then **open `check/sheet_1.jpg` and look at every picture yourself**. The program cannot see that a shot is dull, that a spear hides a face or that the picture shows something other than the words. Repeat until both are clean. This step is where a film becomes good, so expect several rounds.

### 7. Sound → `references/sound.md`

`sound.json` holds the wind, crowd, drums and music; `python3 tools/mix.py` builds the mix under the voice.

### 8. Show it

Run `node tools/check.js` once more, then let the person open `index.html` in Chrome: it has a play button, a timeline and arrow keys for single frames. If VideoHub is installed (its tools start with `hub_`), put the film folder where VideoHub keeps its films and open the live preview there instead.

Ask for notes with a time ("0:42, the rider looks the wrong way"). Fix the cause, look at the same moment again with `node tools/check.js at 42`, and answer each note.

### 9. Real voices, if they want them

After approval: their own recordings (`voice.py folder`), or ElevenLabs (`voice.py eleven`, then `--go`). Run `timeline.py`, `mix.py` and `check.js` again, and listen to each line that `timeline.py` marks `LISTEN`, because a voice can say the wrong word while the script is right.

### 10. Render, when asked

```bash
node render.js
```

The film lands in `render/`. The name ends in `_DRAFT` while any stand-in voice is left in it.

## Rules that keep the film alive

Each of these came from a real mistake.

1. **A frame depends only on `t`.** No `Math.random`, no `Date`, no counters that grow. Use `hash(i)` for variety. Otherwise the parallel render shows jumps that the preview does not.
2. **Camera before people.** Which way "left" is depends on where the camera stands, so the engine stops with an error if a crowd is placed first.
3. **People face where they go.** Travelling figures turn by themselves. For everyone who stands, say it: attackers look at the wall, defenders look out, listeners look at the speaker. Use a direction `[dx, dz]` rather than `1` or `-1` when they look at something.
4. **Moving means a moving pose; standing means a standing pose.** A figure that slides or walks on the spot breaks the illusion at once.
5. **Pin moves to words.** `at('the gate')` and `since('the gate')`, never a typed-in second.
6. **A speaker is in the picture**, and only the speaker's mouth and hands move.
7. **When the words speak of deaths, show it with restraint:** still figures on the ground, an empty place, a helmet. No blood, no wounds.
8. **Be honest on screen.** Dialogue that you wrote is marked as adapted or imagined, and a drawing of something nobody recorded is not presented as evidence.

## Files in a film folder

| File | What it is |
|---|---|
| `film.json` | name, title, channel, voices, timing (keys in `references/setup.md`) |
| `script.txt`, `sources.md` | the words, and where each fact comes from |
| `cast.js`, `map_data.js`, `sets/*.js` | people, map, places |
| `shots.js` | the film, shot by shot |
| `sound.json` | background sounds, single sounds, music |
| `engine/` | the drawing engine; rarely needs a change |
| `render.js` | makes the MP4, once the script is approved |
| `tools/` | doctor, guard, voice, timeline, mix, check |
| `check/`, `data/`, `audio/`, `voice/`, `render/` | made by the tools |

## Long films

At 3 to 5 seconds a shot, ten minutes means 120 to 200 shots. Work act by act: build, check and look at one act before starting the next. Split `shots.js` into `shots_1.js`, `shots_2.js` … and list them in `index.html`. Write helper functions for a place you return to, but change the angle, the light or the moment each time, so that no picture appears twice by accident.

## Make it yours

This skill teaches a craft, not a mould. Another palette in `engine/kit.js`, another kind of set, another period in `cast.js` or another way of telling makes a film that belongs to its maker. Several channels with the same look telling the same stories help nobody, and `references/originality.md` explains why it can also hurt a channel.
