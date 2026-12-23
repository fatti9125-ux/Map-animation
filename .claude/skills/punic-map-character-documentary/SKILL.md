---
name: punic-map-character-documentary
description: Produce original map-led historical animated documentaries in the user's own Punic reference-derived 2D visual language, with real geographic maps, compact hand-drawn expressive historical characters, thin attached stick arms, anatomy-led animals, dialogue and calibrated camera/graphics/audio. Use for character or map asset packs, storyboards, scene animation, camera or acting repairs, style tests and film production based on the supplied Second Punic War Part 3 clips.
---

# Map + character documentary — Punic production skill

> **Repo note (Map-animation, 23 Dec 2026):** this is the channel's **current house style** for characters, animals
> and sets; it replaces the ink-puppet look. Build it with this repo's canvas engine (`engine/src/cartoon.js`), not the
> sample SVG player in `assets/film/` (a demo only; the skill itself says no renderer is mandatory). Maps keep the
> mapline cartoon atlas (`.claude/skills/mapline/SKILL.md`, HOUSE STYLE), which already matches `references/maps.md`.
> The comparison board `references/pictures/character-animal-comparison.jpg` contains frames of the reference video,
> so it is kept local and not committed (this repo is public). The user's standing rules in mapline (no parchment/paper
> cards, no slate tags, flags at every faction mention, nothing still > 3 s, no overlaps) still apply.

This is the user's own map and character style. The Ink Puppet package is a **format and workflow example only**. Do not adopt paper cut-outs, 3D theatre sets, pen-hatching on every shadow, jointed realistic arms, slate tags, a continuous painterly scroll, generic vector-avatar faces, or a one-model-for-everyone engine. Keep the map-first reference, hand-drawn characters and authentic expressions, original scene art, and separate editable animation layers.

## The non-negotiable visual system
- **Geography is primary.** Use actual geography and verified dated political boundaries, not generated geography or relabeled modern borders. Map scenes are not capped at 2–3. Vary overview, regional and local extents, pin reveals, thematic region changes, inset/map-board, comparison and matched cuts. Every map answers a new spatial question. Preserve registration.
- **Draw each person as an identity.** Approximate head height near half the standing figure at ordinary range is a useful reference, not a fixed ratio. Ordinary people have small dot eyes and sparse facial marks; dramatic leaders may have drawn narrow lids, stronger brows and unique jaw/beard contours. Fine imperfect lines, localized material shading, clean readable shapes, period-appropriate detailed costumes, thin curved visibly attached stick arms and small appropriate grips. Some costumes end at a grounded hem; do not force long legs. No heavy sticker strokes, glossy vector faces, universal nose, identical eyebrows or recolored templates.
- **Animals are animals, not human faces pasted to shapes.** Real quadruped anatomy, species-specific eyes, weight-bearing foot contact, differently posed bodies and near/far parts. Horse: long muzzle/neck, placed hooves, offset expressive whites. Elephant: irregular broad skull and ears, long hanging tapered trunk, heavy curved legs, paired tusks where visible, small hooded expressive eyes, subtly shaded gray body. Use only animals required by the story.
- **Act with few clear poses.** Neutral hold, anticipation/gaze, distinct accent, reaction, settle. Blink naturally where it reads; vary timing. Never flap a character's mouth to off-screen narration. On-screen dialogue uses the actual speaker's audio and registered mouth/brow/arm pose variants. A quiet listener or a silent stare can be the payoff. Feet and object contacts stay grounded. 
- **Build actual settings.** Place ground, layout, perspective and foreground/background before actors. Use wall, pillars, furniture, irregular terrain, shrubs or town shapes appropriate to the place. No over-detailed sterile or repetitive generic plate. Some scenes are fully colored; no mandatory parchment or continuous camera travel. Cut to maps and back, hold camera for acting, and use measured focal point changes where justified.
- **Own the style, not the reference assets.** Use project typography and original character art and graphics; respect channel-approved mascot if present but do not invent one. Do not reproduce sponsor branding, source voices, music or artwork. Historical conflict can be explained with broad geography and outcomes; avoid operational action details or graphic harm.

## What to read and when

| Task | Required reference |
|---|---|
| Any style look / generation prompt | [style.md](references/style.md) |
| Draw a named cast, face, costumes, crowd, rig, expressions | [characters.md](references/characters.md) |
| Animals, domestic or historical species | [animals.md](references/animals.md) |
| Map shots, precise real geography, icon motion, cue transitions | [maps.md](references/maps.md) |
| Clean backgrounds, props, camera staging | [sets.md](references/sets.md) and [shots.md](references/shots.md) |
| Script, cue sheet and project fact/asset index | [script.md](references/script.md), [originality.md](references/originality.md) |
| Sound and actual speech cue timing | [sound.md](references/sound.md) |
| Existing project repair, first test, final QC | [review.md](references/review.md) |
| Source reference timing and clip-by-clip details | [clip-atlas.md](references/clip-atlas.md), [source-master.md](references/source-master.md) |
| Optional runnable local sample and folder structure | [setup.md](references/setup.md) |

The latest 22 December model revision is in characters.md and animals.md. source-master.md preserves the existing master in full. clip-atlas.md preserves the earlier 326-excerpt chronology; historical reference observations are not commands to reproduce the footage. Current model revision overrides earlier generic art recommendations. Both remain evidence; no need to load the whole atlas for every cue.

## Workflow

### 1. Preserve the current project
For a continuation, inspect the editable timeline, supplied script/VO, already approved assets and most recent skill before changing anything. Do not replace approved characters or voice. If starting new, create a fresh folder and record style source/date. Optional local starter:
```sh
python scripts/new_film.py my-film --title "My title" --project "My history channel"
```
Use `--blank` for a clean project. The included browser/SVG starter demonstrates registration, deterministic cue timing and independent pose changes, not final reference-quality illustrations. It is not required if using Adobe Animate, After Effects or Remotion.

### 2. Research and cue the script
Use the supplied script unchanged unless editing requested. Establish period, place, participants and provenance; create fact/map geometry ledger and identify actual words and speaker. Generate scene-wise asset index before building. Keep map question and human emotional beat explicit. See script.md.

### 3. Design and lock the world
For every map, source physical base and dated overlay, project once, keep world-space markers together and screen-space labels legible. For each principal person, make neutral views and individualized expressions; contrast two leads with labels off. Draw costume, animal and props independently and set pivots/contact. Use the structural check script and actor review as complements, not substitutes for visual judgment. No generator-generated coastlines.

### 4. Approve one look test before scaling
Show a representative map still with real coast/pin and a two-character neutral + reaction sheet; include one animal only if present. Test at phone playback size and compare with same-size reference crop. Then make a 6–12 s registered map test and 8–12 s speaker/listener test. Model art must pass before long expensive production. See review.md. Do not silently claim the style matches because code or preview runs.

### 5. Build shots in chapters
Choose overview/regional/local map when it answers a new geographic question; cut to illustrated location for people and reactions. Create one job per shot and anchor motion to the actual VO. Record x/y, apparent head size and camera anchors; a cut and a pan are not interchangeable. Place feet and hand/prop contact in the scene; animate only the current beat. Use camera/graphic changes and eye movements with purpose. Chapter checkpoints prevent repeating work after interruption.

### 6. Sound and graphics
Separate narrator, on-screen dialogue, music, ambience, SFX and graphics tracks. Use original approved voiceover and source rights; don't substitute a voice without permission. Sync on-screen mouth shapes to the correct line and add small sound accents only where the picture calls for them. No metronomic sound on each blink or map keyframe. Keep text clear of map anchors and expressions; own font/style.

### 7. Review and export
Inspect actual rendered frames at transitions, phone size and playback speed. Check each real map for geographic and temporal correctness, every face/outline style and limb contact, all speaking shots against actual audio, graphics and scene progression, audio clarity and timing. Re-render only failed shots when possible. Output requested format/resolution only when requested; preserve the editable project, cue and source index. A preview/check report is not a final film.

## Folder contract
 
```text
film/
  film.json, script.txt, sources.md, cue_sheet.csv
  cast.js, map_data.js, shots.js, sound.json
  art/        # independent approved SVG/PNG characters, poses and map layers
  sets/       # clean background declarations
  engine/     # deterministic 2D preview player
  tools/      # structural validation
  index.html  # scrub/step the demonstration
```

The sample contains original schematic model art for a disposable test plus public-domain physical geography. Replace sample assets with project-specific approved art. No voice recording, paid request, upload, or publishing happens from running these files.

## Source review scope
49:05.55 reference at 854×480, 29.97 fps; 88,275 decoded frames compared by machine pass, sampled chronology and selected dense visual inspections. Earlier 326 numbered excerpts and 3,260 sampled images; latest Alpine Customs critique reviewed all 1,200 frames by machine comparison and selected native/close samples. No claim of manually inspecting each source frame at full size or identifying exact original audio samples, fonts or lens parameters. See attached references for full evidence and exact time ranges.
