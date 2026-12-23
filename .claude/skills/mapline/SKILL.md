---
name: mapline
description: Make map-storytelling explainer videos (16:9 episodes and 9:16 shorts) with this repo's canvas engine. The house style (23 Dec 2026) is the cartoon atlas for maps (flat navy sea, satellite land, flat faction colours with white borders, emblem tags) plus the punic-map-character-documentary look for people, animals and sets (compact hand-drawn 2D characters with individual faces, thin attached stick arms, real animal anatomy, built 2D settings). Use when the user asks for a map animation, a geography/history explainer short, a new sample/episode, or changes to the map style, characters, camera, captions, GFX or SFX.
---

# mapline — map-explainer video skill

The engine lives in this repo: `engine/src/core.js` (camera, tiles, fills, text, transitions), `engine/src/characters.js` (peg-dolls, googly eyes, glove arms, props), `engine/samples/*.js` (one file per video), `scripts/` (data, render, audio). The reference study is in `docs/STYLE_GUIDE.md`, `docs/CHARACTER_STYLE.md` and `docs/analysis/`. Read the relevant doc before changing style; **the numbers below were measured frame by frame and override intuition.**

## HOUSE STYLE (23 Dec 2026): cartoon-atlas maps + Punic hand-drawn 2D characters and sets — read this first, it overrides older look rules

The user changed the map animation style to match their supplied *Second Punic War Part 3* reference. Full measurements
are in `docs/analysis/punic-cartoon-atlas-16x9.md`. The user's own guides are in `reference/punic_master.md` (character and
animal model bible, A/B corrections) and `reference/punic_study.md` (scene atlas of the 326 clips, storyboard functions,
performance and QC). Read the analysis doc before building a new episode.

**Copy construction, proportions, colour roles and timing — never the source's characters, emblems, logos, fonts or
jokes.** Every person, emblem, set and title is an original drawing. No channel branding, no mascot unless the user supplies one.

### Edit rhythm (measured, sponsor parts excluded)
- **Screen time split:** illustrated sets with characters **57 %**, political map **27 %**, ochre battle board **12 %**,
  white cutaway **3 %**.
- **Shots:** median **5.6 s** (sets 5 s, maps 7.5 s, boards 10 s). Dialogue scenes may hold 20–50 s *if* poses, speakers and
  props keep changing.
- **Map visits:** return to the map every ~15 s for a ~7 s visit. Each visit answers one new spatial question.
- **Map camera:** **still 70 % of the time.** A move is 0.5–1 s and ~0.4 zoom levels. Crash zooms (2+ levels in ~0.7 s,
  with zoom blur) and whip-pans (horizontal blur) are rare reveals, ~1 per 6 min.
  - On a still map, *graphics* carry the motion: a fill spreads, a tag pops, an arrow, a counter flips.
  - The 3-second rule still holds: something new arrives at least every 3 s.
- **Cuts:** map ↔ scene is a hard cut on the word. The map also comes back inside scenes, on an easel or in a character's hand.

### Map look (`setMapStyle('cartoon')` — to build in `atlas.js` before the first episode)
- **Sea:** one flat navy **`#0a082d`**. Paint it through the plate water masks (`sat_plates.py … water`). No bathymetry and
  no shelf gradient, only a faint corner vignette.
- **Land:** the satellite plate's natural colours, wherever no faction owns the land.
- **Coastline:** **every coastline gets a white line**, neutral land too.
  - Smooth and simplify it: Chaikin ×2, simplify to ~0.15 % of the frame, round joins. It should look hand-drawn, not GIS-sharp.
  - World-scaled width, `w = 4.5 px@1080 · (zoom/zoomWide)^0.7`. Measured: whole Mediterranean ≈ 4.5 px, one country ≈ 7–10 px,
    a city close-up ≈ 25 px.
  - Add a faint dark halo outside the line.
  - Small unowned islands are drawn as white rings.
- **Faction fills:** flat, alpha ≈ 0.95, with 10–15 % terrain multiply for texture. Borders are the same white line.
  - Every faction keeps one colour for the whole episode.
  - Palette roles: main power A brick `#b63a28`, main power B royal blue `#3c60cb`, B-occupied land inside A periwinkle
    `#7d94be`, third power plum `#745276`, small ally teal `#5fb2a8`, city-state mustard `#cbb620`, minor tribes pale olive
    `#cbd08d`, distant empire slate `#5e6a8e`, Egypt-type green `#5ccf5c`.
  - **Changes happen on a held map:** a fill wipes or grows from the conqueror's side; rebels are round blobs of the other
    colour with a tiny caps aside "(REBELLING CITIES)".
- **Elements, each with its own job:**
  - **City pin:** white disc, thin dark ring, short diagonal white leader, and the name in white hand lettering (mixed case,
    dark outline). Cap height ≈ 4.5 % H in close shots and ≈ 1.7 % H on the widest view.
  - **Commander / army tag** (this is our "flag at every mention"): an original **emblem tile** (the faction's standard on its
    colour, or white for the other side) + the name in condensed white caps with a dark outline. Tags stack when armies meet.
  - **Battle label:** "BATTLE OF X" in condensed caps with the year under it, next to the two sides' emblem tiles.
  - **Year counter:** cream flip tiles, one per digit, heavy black numerals, a small "BC/AD", top-left. Flip digit by digit.
  - **Stat block:** big condensed caps in empty sea ("UP TO 200,000 TROOPS") + small sub-lines and bullets.
  - **Legend:** emblem tile + "=" + caps meaning, bottom-left.
  - **Callout:** a big hand-lettered word with a chunky red block arrow ("SICILY!"); curved caps along a coast for a group of states.
  - **Terrain symbols:** pale blue-white cone mountains in a cluster (a mountain range).
  - **Tokens** sit on land, 4–10 % H: tent clusters (camp), galleys (fleet), coins (money), a small full-colour character
    standing on his own kingdom (a king), and a rare gag such as an explosion fireball or a thumbs-up.
- **Other map looks:**
  - **Regional relief:** green hill-shaded land, blue water, light-blue rivers, white roads, emblem badges for cities.
  - **Local plan:** flat light-green land, blue water, tan hills, white roads, a walled city in plan view, ship and army
    tokens, red arrows.
  - **Battle board:** khaki field `#ded2a2`, blue river, faint hills.
    - Units are flat rectangles (one side solid red, the other white with an X); cavalry and elephants are tiny icons.
    - Count brackets ("~30,000"), red block arrows, zoom-bubbles showing the real troops.
    - Big white black-outlined titles ("BATTLE OF …", one-word theme cards).
    - Keep it non-operational: broad moves and outcomes only.

### Characters, animals and sets: the PUNIC 2D look (user's skill, 23 Dec 2026 — replaces the ink-puppet look)

**The map keeps the cartoon atlas above** (it already matches the new skill's `references/maps.md`: dark navy sea, textured
land, white coasts, restrained fills, white labels; order *coast → neutral extent → active fill → pin/label → one motion →
hold*; map visits are **not** capped). Everything that is not a map follows the **`punic-map-character-documentary`
skill** (`.claude/skills/punic-map-character-documentary/`, analysis in `docs/analysis/punic-map-character-skill.md`).
Read its `SKILL.md`, `references/characters.md`, `animals.md`, `sets.md`, `shots.md` and `review.md` before drawing a cast.
**The ink-puppet look (paper cut-outs, 3D theatre sets, pen hatching, jointed realistic arms, slate tags) is retired**;
`films/RubiconTest/` stays only as a record. Draw everything with this repo's canvas engine (`engine/src/cartoon.js`).

- **People = compact hand-drawn actors.** Big head (≈ half the standing figure at ordinary range), compact body, the
  costume often ends in one planted hem (no long legs unless the action shows them).
  - **Ordinary people:** small black dot eyes, sparse marks, little or no nose, short uneven brows, varied hair patches.
  - **Leaders:** their own head contour (long/angular vs round), narrow white lids under tense brows, a specific jaw,
    beard or hairline. Two leads must be told apart with the labels off. Original designs only, never the source's
    characters (no eye-patch/plumed-helmet or bald lead copies).
  - **Arms:** thin dark curved stick lines starting *inside* the costume at the true shoulder, slight taper, small grip
    mark; the hand really touches a held prop (near fingers over it, far under it). No ball joints, no mittens.
  - **Lines:** hand-drawn, slightly uneven, **thin**: ≈ 1.5–2.5 px for a 140 px wide head at 480p scale (scale to the shown
    size), lighter inner marks, arm one weight lighter. **No thick uniform black sticker outline**, no glossy gradients,
    no blush on every face, no stock hair highlights. Shade locally: armor segments, cloth folds, a cheek plane.
  - **Costume:** real period shapes (segmented cuirass, overlapping shoulder cloth, trim, narrow skirt tabs) in
    restrained colour; side colour = the side's map colour.
  - **Crowds:** 4–8 varied faces/ages/garments, depth rows, never animated in unison.
- **Acting:** few clear poses — neutral hold → anticipation/gaze → one accent → reaction → settle. Brows/eyes lead the
  head. The listener mostly holds; a silent stare can be the payoff. **Mouths move only for an on-screen speaker on real
  audio** (closed / M-B-P / open / E / O / teeth shapes), never to off-screen narration. Exaggerated reactions are
  *separate, character-specific drawings* (big whites only for a deliberate extreme), held, then back to neutral.
- **Animals = anatomy, not human faces on shapes.** Horse: long muzzle and neck, chest, angular knees/hocks, placed
  hooves, irregular mane, offset white eyes high on the head; the rider sits on the saddle. Elephant: irregular broad
  skull, big ragged ears over the cheek, long hanging tapered trunk, two curved tusks near/far, heavy curved legs with
  round feet and pale toenails, small hooded eyes. Only animals the story needs; herds vary size, pose and spacing.
- **Sets:** build the place first (ground, horizon, perspective, foreground/mid/back), then actors. Classes:
  forum/courtyard, chamber/room, landscape/town/camp, plus the in-world **map board on an easel**. Two or three
  high-value details (roof line, pillars, wall trim, shrubs, irregular terrain), lower contrast near heads, fully
  coloured. No repeated clip-art rows, no sterile plate, **no parchment wash, no continuous scroll**.
- **Shots:** cut map ↔ scene on the word; hold the camera for acting; a tighter framing after a held expression is a
  cut, not a zoom. Wide establishing → 3/4 two-shot → expression insert → back to the map.
- **Lettering in scenes:** short speech text above the speaker with a small speaker tick (only where a joke needs it,
  not every sentence; no balloon), place/date tags in our hand-lettered display font. Never cover a face, hand,
  coastline or pin. White-background gag cutaways are rare inserts, not scenery.
- **Sound:** narrator, dialogue, music, ambience and SFX as separate stems; small accents only where the picture calls
  for them (a pin tick, a contact, one mark for a graphic), no whoosh on every keyframe. Proof mix ≈ −16 LUFS,
  ≤ −1 dBTP unless the user gives a spec. Use the user's VO; never swap a voice without permission.
- **Gate before a long film (the skill's own rule):** show one map still + a two-character neutral/reaction model sheet
  (+ one animal if the story has one) at phone size, then a 6–12 s map test and an 8–12 s speaker/listener test. Scale
  up only after the user approves the look.

### What `engine/src/cartoon.js` must change to meet this look (from the 23 Dec audit of `out/cartoon_test.mp4`)
The first cartoon test is already close (round compact heads, dot eyes, hem bodies, stick arms, map-board cut). Fix:
1. **Outlines:** thick uniform black → thin warm-dark, width scaled to the shown head size, with slight variation; lighter
   inner marks.
2. **Heads:** one round template for all → per-character contours (long/angular leader, round soldier, older face with
   gray temples), individual brows, hairlines and noses only where needed.
3. **Horse:** stick legs and toy body → the anatomy above (knees/hocks, hooves, chest, neck, irregular mane).
4. **Costume shading:** flat fills → localized shade on armor segments and folds; real cuirass/tabs/shoulder cloth.
5. **Shock close-up:** keep it as a separate extreme drawing but make it character-specific (helmet/face identity kept),
   not the same eyes scaled up.
6. **Sets:** flat clip-art trees/hills → irregular terrain, overlapping shoulders of hills, varied shrubs.

### Type on the MAP (fonts installed with `npm i @fontsource/<name>` + `@font-face` in `engine/index.html`)
- **Titles and year tiles:** Lilita One. White, **thick black outline**, slight tilt. A red splash goes behind a massacre title.
- **Place names:** Patrick Hand (or Fredoka 600). White with a dark outline. (Speech is voiced in set shots.)
- **Tags, stats, legends:** Oswald 600 caps, white with a dark outline.
- No subtitles in long-form. In 9:16 shorts, keep word captions in the caption lane.

### Still in force from earlier feedback
- Flags (here: emblem tiles) at every faction mention.
- Armies shown when mentioned.
- No text/text or element/element overlaps (run `audit_layout.mjs`).
- Nothing static for more than 3 s (run `pace_check.mjs`).
- Full colour everywhere (no greyed people or flags).
- No act/part heading cards.
- Use each pack element for its own job.
- Shorts are complete stories.

### First build step for a new episode in this style
Follow the gate above: model sheet (two leads neutral + reaction, one animal if needed) and a map still first, then a
~30 s test (one map visit pin → tag → fill change → hold, one two-character scene with a gesture and a reaction insert,
one battle beat on the board). Show stills to the user and get approval before scaling up.
`engine/samples/cartoon_test.js` is the reference for the map part and the starting point for the characters.

## Voice-over-driven episodes (long-form, e.g. `engine/samples/vozrozhdeniya.js`)

Use this path when the user hands you a VO audio file.

1. **Transcribe with word timestamps.** The model downloads from Hugging Face, so the environment must allow `huggingface.co`, `us.aws.cdn.hf.co`, `cdn-lfs.hf.co` and `cas-server.xethub.hf.co`.

   ```bash
   pip install --break-system-packages faster-whisper
   ```

   ```bash
   HF_HUB_DISABLE_XET=1 python3 scripts/transcribe.py VO.mp3 data/vo/NAME.json small.en
   ```

   The script decodes the audio with ffmpeg and writes `words` + `segments`.
2. **Read the transcript** and split it into acts and beats. Pick the render range at a sentence boundary (e.g. the first 5 min ends where a sentence ends).
3. **Cue sheet.** In the scene, load the JSON and resolve every cue with `at('exact phrase', fallbackSeconds)`. It searches forward from the previous cue, so list cues in story order. Check them all with:

   ```bash
   node scripts/render.mjs --sample NAME --cues
   ```

4. **Camera.** Build `KEYS` with the helpers:
   - `shot(t, lon, lat, z, dur)` — hold, then a snap or glide that starts on the word;
   - `drift(t, dz)` — a slow push between shots.

   To follow a moving object (a train or ship), add linear keys along its path (`llAlong`).
5. **Stages.**
   - `wipes` = `[[t, 'sat'|'relief']]` line wipes between eras.
   - `cards` = full-screen title or act cards (dark radial background, yellow "ACT ONE" + serif title).
   - A historic coastline can be restored on satellite (e.g. the 1960 Aral Sea over today's dry bed) with a fill whose level animates.
6. **No subtitles** when a real VO exists; text is diegetic only. Put year rulers in a late pass so fills never tint them.
7. **Render at 1280×720** for multi-minute episodes. It takes about 1 s per frame per worker, with 4 workers. Audio:

   ```bash
   python3 scripts/make_audio.py out/NAME
   ```

   This mixes the VO (from `vo` in the scene object) over the music bed + SFX and loudnorms to −14 LUFS.

## Shot-based episodes (preferred for long-form; see `engine/samples/anthrax.js`)

- **Edit the VO first.**

  ```bash
  python3 scripts/edit_vo.py data/vo/X.json data/vo/X.mp3 data/vo/X_edit
  ```

  It cuts channel branding, "Act one…" headings and outros, keeps a 0.45 s pause at each cut, and shifts the word timestamps to match. **Never add act/part heading cards or another channel's branding.**
- **Build a shot list.** `shot(cue('k', 'phrase', fallback), fmt, spec)`, where `fmt` is `map` | `set` | `doc` | `card` | `info`. Target **≥ 1 new shot per sentence, a new format every 5–10 s, and no composition longer than 6–8 s.**

  Measure the result with ffmpeg `select='gt(scene,0.06)'`; the reference has 4 changes per 10 s.
- **Formats:**
  - map (sat / relief with hold→snap camera, line wipes on style change);
  - illustrated 2.5D **sets** (`engine/src/sets.js`: railNight, wagonIn, office, lab, desert, deck, street{ghost}, clinic, warehouse, space, pitNight, usOffice — cached background, depth-of-field, slow push);
  - **doc** on a desk (paper + title + stamp / highlighter / signature);
  - **card** (satellite polaroid, quote over a set);
  - **info** (grid infographics, cross-sections).
- **Text never overlaps and is never covered.** Queue all text (`title`, `sub`, `num`, `stampQ`, `speech`) and draw it LAST with `halo: true`. Put it in lanes: the top band (0.1–0.3 H) or the bottom band (> 0.75 H). A soft dark scrim is drawn behind any used lane. Keep characters and props out of the lanes; check every still for collisions.
- **People always have stick arms.** Use `actor()` (big, with a prop in hand) or `crowd()` (depth rows, smaller and higher at the back, contact shadows, arms on everyone, some holding props). Never draw bare sprites for people.

## Workflow

1. **Script (VO first).** 30–60 s for a short and 165–200 wpm. Use the hook → gap → setup → chronological body → twist → callback/payoff shape. End without a CTA, on a held payoff that loops. Check every fact.
2. **Captions.** Chunk the script into 1–5 word captions of about 0.8–0.95 s each: `[startSeconds, 'text']`. Every visual cue is timed to the caption that names it (word-locked).
3. **Data.**
   - Add the boundaries you need to `scripts/prepare_geo.py`. These come from Natural Earth admin0/admin1, with a `land` union for the relief map.
   - Add the tile boxes you need to `scripts/fetch_tiles.py`:
     - `gibs`: Blue Marble bathymetry, z2–8, wide views
     - `eox`: Sentinel-2, z7–11, close-ups, water made transparent
     - `relief`: ASTER hillshade, z4–10, historical map
   - Then rebuild `data/tiles/manifest.json` (see README). The hosts `gibs.earthdata.nasa.gov` and `tiles.maps.eox.at` must be allowed in the environment.
4. **Scene file.** Copy `engine/samples/lesotho_short.js` and edit `CAPTIONS`, `KEYS` (camera), `track` (region colour changes), the act functions, and `BASE_SFX`. Whooshes are generated automatically from camera moves.
5. **Preview stills first:**

   ```bash
   node scripts/render.mjs --sample NAME --w 1080 --h 1920 --stills 1,5,9 --outdir out/stills
   ```

   Look at them, fix layout collisions (labels vs captions vs screen edges), then render.
6. **Render and add audio:**

   ```bash
   node scripts/render.mjs --sample NAME --w 1080 --h 1920 --out out/NAME.mp4 --workers 4
   ```

   ```bash
   python3 scripts/make_audio.py out/NAME
   ```

   Use `--w 1920 --h 1080` for 16:9.
7. **Verify the camera against the reference numbers:**

   ```bash
   python3 scripts/analyze_camera.py out/NAME.mp4 out/NAME.cam.json
   ```

   Read the move list and percentiles against the targets below.

## Camera (measured from 8 reference reels with optical flow)

- **Move shape:** velocity ramps up for about 38 % of the move, peaks, then decays in a long tail. Use `ease: 'cam'` (default) — never linear or symmetric snaps.
- **Typical move:** 0.5–1.5 zoom levels over 1.1–1.6 s, peak 1–2.5 levels/s. Pans peak at 0.2–0.5 frame-heights/s.
- **Big move** (2–3.5 levels, peak 4–7 levels/s): only 1–3 per video (opening, a time jump, a reveal).
- **Between moves:** about a third of frames slowly drift (median 0.07 levels/s, keys with `ease: 'linear'` and a tiny dz), and **20–30 % of frames are completely still** (two identical keys). Do not keep the camera always moving.
- A new move roughly every 2.5–4 s. Rotation is rare and small.
- **Motion blur** only on the fastest frames of big moves (light radial blur). Hide hard jumps inside a wipe (two keys 0.02 s apart under the blob).

## 16:9 long-form mode (different from shorts)

Read `docs/analysis/usa-independence-longform-16x9.md` first.
- **Camera: hold → snap → hold.** About 40 % of frames are still. Snaps are 0.25–0.7 s (crash zoom into an object, whip-pan between places) or a 1–2.7 s glide for big context changes. There are about 4 moves per 10 s.
- **No subtitles; text is diegetic** (titles + yellow dates, pin labels, documents, quotes).
- **Alternate looks** every 10–20 s (satellite / parchment / 2.5D set with peg-doll actors).
- **Motion graphics:** use the catalogue there (fill wipe, neon pulse, flag fill, fireworks, timeline ruler, pins, badges, strike-through lists, highlighter, night + torch glow, parallax crowds).
- **Audio:** a music bed + effect SFX.

## Atlas long-form episodes (history, 10–20 min; `engine/src/atlas.js`, e.g. `engine/samples/ottoman_full.js`)

**Superseded (Dec 2026):** new episodes use the **cartoon atlas** at the top of this file. The satellite atlas below
(`setMapStyle('sat')`, Blue Marble bathymetry sea) is the *previous* default (matched to the "How Did America Become
Independent" reference); use it only when the user asks for it or when finishing an episode already made in it. The old grey-relief / near-black-sea look and the teal-sea /
tan-land 'teal' look were both rejected ("so many channels already use the black and orange map").

- **Map:** NASA Blue Marble shaded relief + bathymetry (public domain, no credit needed): deep-blue ocean
  `~#032c46` with lighter shelves near the coasts, natural green/brown land, faint vignette.
  - Build the plates with `python3 -I scripts/sat_plates.py <img_dir> <meta.json> [01 02 … small]`. It writes
    `plate_XX_sat.jpg`. Colour comes from GIBS tiles (z7). The coastline and fine hill-shading come from the
    episode's own 8K equirectangular plates, so it stays sharp when zoomed.
  - Plate images live in the git-ignored `data/<episode>/`. Never commit them.
  - In the sample, call `setMapStyle('sat')` before `create()` (see `ottoman_full_sat.js`). Load
    `plate_XX${STYLE.suffix}.jpg` for every plate, including the minimap's small plate.
- **Territories:** vivid, near-opaque flat colours (`STYLE.fill` 1.5×, cap 0.9) with a thin white border.
  - Every power gets its own bright, distinct hue.
  - Never use sandy/tan fills: they vanish into desert land. Bright example palette: `#f0b429 #2bb39a #3f8fe0 #f07a2a #8cc63f #e0569a`.
- **Every element stays in full colour** (`STYLE.grey = 0`):
  - No greyed portraits (no "no documents survive → grey founder").
  - No greyed defeated armies, flags or icons.
  - Focus dims are light navy (`STYLE.dimK` 0.62), so the map keeps its colour.
  - Show defeat with motion: break, retreat, a stamp or an X mark.
- **Flags:** every time the VO names or points at a country/power, show its small flag.
  - Use `mapLabel`/`tag`/`pin` with `{flag}`, or a waving `flagEl` on a pole.
  - Old powers use the pack's standards. Modern ones use `flagImg('hu'|'at'|'ru'|'de1914'|'fr'|'sy'|'eg'|'gr'|'uk')`.
  - Seas and peninsulas get no flag.
- **Armies:** when the VO says "marches with a massive army" or gives a troop number, show soldiers.
  - Use `army(img, x, y, h, n, {march, flip})` cutouts under their flag; a marching bob along the route.
  - Show both sides at every battle.
  - For "50–80k vs 7,000", show a big crowd beside the big bar and a small group beside the small one.
- **Use each pack element for its own job:** the right troop type per power, the capital star moving with the
  capital, galley wakes and naval arrows for sea battles, era-appropriate cavalry/infantry.
- **No overlaps:** text must never overlap text, and elements must not overlap elements.
  - Run `node scripts/audit_layout.mjs . <sample> 0 <dur> 0.25 > report` (it uses the `BOX` hook in atlas.js; ~8 min for 12 min of video).
  - Fix every TEXT/TEXT and TEXT/EL hit. Only intended contacts may remain: ships clashing, a cannonball hitting a wall, a splash under a ship.
- **No act/part headings on screen** (the VO speaks them), and no channel branding.
- Fonts: Cinzel (titles/labels) + Oswald (tags/pins), ivory + Iznik turquoise accents.
- **4K delivery:**
  - `render.mjs --w 3840 --h 2160 --workers 4` takes ~3 h for 12:40.
  - Run it detached (`setsid nohup bash script.sh`, writing `ALLDONE exit=N` to a log), then run `make_audio.py`.
  - Verify ~−15 LUFS.
  - Split with `ffmpeg -c copy -f segment -segment_times 127,254,381,508,635 -reset_timestamps 1 -movflags +faststart`
    into 6 parts of ~2 min. Each file sent to the user must be under ~350 MB: a 4K 12:40 episode is ~1.6 GB,
    so 3 parts were too big.

### War episodes with a moving front (e.g. `engine/samples/soviet_full.js`, WWII Eastern Front)

- **Pack prep:** `python3 -I scripts/prep_soviet.py <pack> data/<ep> 01 02 …` writes:
  - plates;
  - dated front lines (`frontLines`);
  - routes as lon/lat polylines with the pack's colour, dash and arrowhead;
  - named rivers (`riverNamed['08:Dnieper']`) and pins;
  - all cutouts, cards, counters, dates and backgrounds.

  Then run `sat_plates.py … 01 … small base water`. `water` writes `plate_XX_water.png` masks.
- **Projection:** some packs are *cos-latitude corrected* (plate aspect ≠ lon/lat span). Check
  `Map_Extent.json` against the pixel size.
  - If they differ, set `STYLE.cosLat = true`: `View` then scales latitude by 1/cos(camera lat).
  - `sat_plates.py` samples rows with their own latitude scale.
  - A wrong projection shows up as Blue Marble colours sitting in the wrong place.
- **Front line:**
  - Resample every dated line (north→south) to the same number of points by arc length, and lerp between them.
  - Make the west and east polygons by extending the line's ends north and south.
  - Draw both on an offscreen canvas, carve out the neutral countries, then clip with `destination-in` using the pack's land matte.
  - Erase rivers and lakes with the plate water masks using `destination-out`.
  - Composite with `globalCompositeOperation = 'color'` (alpha ≈ 0.9) plus a light source-over tint (≈ 0.34). The terrain relief stays visible and the colours stay vivid.
  - Plain alpha fills went muddy brown over green land.
  - Colours: Axis steel grey-blue, Soviet red. Draw the line itself as an ivory stroke on a dark halo.
- **Pack graphics do their own jobs:**
  - date cards top-left (`K.date`);
  - painted/archival portrait cards top-right (`K.card`);
  - counters (e.g. "~3.77 MILLION") as stat callouts;
  - question cards for the hook's questions;
  - region labels at route ends;
  - encirclement/shattered-unit symbols for pockets;
  - the pack's flags. For Germany use the procedural `deFlag` (grey field, white-rimmed black Balkenkreuz):
    the pack's grey "GERMANY" marker box was unreadable at map size. Still show the marker once (e.g. in a
    tank-count panel) so the element appears.
- If a close-up plate lacks a river the story needs (the Volga at Stalingrad), stroke it from the pack's river line in water blue and mask it out of the territory tint.

### Reference political-atlas look (user's "Как появилась Германия" reference, used for the full Soviet episode)

- **Map:** dark navy sea, grey hill-shaded land, and **every country filled** with a muted flat colour
  (not only the powers in the story). Built with `scripts/prep_countries.py`. The theatre is split by the
  morphing front; allies get their own polygon when they enter.
- **Tokens and cards (`engine/samples/sov/refkit.js`):**
  - diamond portrait tokens with a name box for people on the map;
  - `bigCard` portraits (330×420) for "who is this" beats; the name shrinks to fit;
  - a date pill; black number boxes; coins with a question for hook questions;
  - item cards for things (trucks, ships, crates);
  - `packCard` redraws the pack's text cards crisply. Numbered Q/A cards keep the number in a gold ring.
  - Images that are not text cards (flags, distance bars, minefield markers) draw raw (`RAWG` set).
- **Globes:** pack globe images get a cropped disc, atmosphere rim, route arrow and labels (`globe()` in `sov/p4.js`).
- **Make elements big:** default icon/army/flag sizes were raised ~1.2–1.6× after the user said elements
  were missing; small elements read as missing.
- **Element audit before rendering:** every file in the pack's image folder must be referenced at least once
  (`grep` each name over the scene files). Only masks (e.g. `land_matte`) may stay unused.
- Split long episodes into scene files (`sov/p1.js` … `p6.js`, each a time range) so each stays editable.

### Shorts cut from an atlas episode (9:16, `engine/samples/ott/short.js`, e.g. `ottoman_short_1453.js`)

- **Each short must be a complete story, never "to be continued":**
  - Pick one self-contained arc from the episode VO (setup → build-up → payoff), e.g. "Mehmed II takes
    Constantinople" or "Vienna 1529 → 1683 charge → the year of the peak is the start of the decline".
  - End on a final-sounding sentence. Drop lines that point onward ("…and the Ottomans are only getting
    started", "Before we go on…", section headings like "The Long Retreat").
  - Drop lines that need earlier context, or add a short set-up line from elsewhere in the VO.
  - 60–80 s.
- **VO:**
  1. `python3 scripts/transcribe.py data/<ep>/vo_full.wav data/<ep>/vo_full_words.json` (word timings).
  2. `python3 scripts/splice_ranges.py data/<ep>/vo_full_words.json data/<ep>/vo_full.wav data/<ep>/short_X 263.2-275.0,279.2-307.1,… 1.4`
     (episode-second ranges, snapped to whole words). It writes `short_X.wav` and `short_X.json`
     (`pieces` = short time → episode time, plus word timings for the captions).
- **Scene:** `makeShort({ name, title: [line1, line2], duration })`.
  - It re-renders the episode's own scenes at the remapped times, with a 0.35 s dissolve at each splice and
    the episode's SFX shifted to match.
  - It adds a 2-line Cinzel hook title at the top (last line gold) and word-timed Roboto captions at 77.5 % height
    (≤ 3 words per line, split evenly, never a lone word).
- **Portrait layout** (`FULL.create(canvas, W, H, { U, zoom, dy, hz, cardY, zoomAt })`):
  - The map fills the whole 9:16 frame.
  - The parts draw inside a landscape-shaped frame (`K.W/K.H`) centred on the map.
  - `K.VX(f)` places an element at a fraction of the *visible* width. Use it, not `W * f`, for screen-anchored
    x positions, so they stay on screen in portrait.
  - Cinematic backgrounds and dims cover the full canvas; portrait cards sit under the title (`cardY`).
  - Close-up schematics (the Golden Horn harbour) extend up and down with a blurred mirror (`harbourTall`).
  - `zoomAt(te)` pulls wide shots wider, e.g. the closing 1683 map so the whole empire fits.
  - `python3 -I scripts/sat_plates.py … base` builds `plate_base_sat.jpg`, a wide Blue Marble plate drawn under the
    pack plates, so tall frames never show plain sea past the plate edges.
- **Check stills** at every splice and scene. Fix anything cut at the left or right edge (move it with
  `K.portrait ? … : …`) and any territory slivers (`STYLE.grow`).
- **Render and deliver:**
  - `render.mjs --sample ottoman_short_X --w 1080 --h 1920 --workers 4`, then `make_audio.py`.
  - Deliver 1080×1920.

## Map styles

- **Satellite (present / facts).**
  - Natural colour, teal ocean with sea-floor relief, white ice, faint vignette, no base labels.
  - Fills: `satFill` = colour multiplied over the imagery at about 60 % so terrain shows through, plus a lighter same-hue rim of 3–4 px with a soft glow.
  - Every recolour flashes white for 3 frames, then eases over 16 frames (`regionColor` tracks).
- **Relief (history).** `drawRelief`: one tan land tone × hillshade, flat teal-grey sea, darker coastal halo, thin ink coastline, paper grain. Fills are flat and fairly opaque with a 2–3 px dark ink outline. Year titles are dark serif ink.
- **Spotlight (tiny islands):** near-black sea, halo, heavy vignette.
- **Blueprint (infographics):** blue radial gradient + grid.
- **Cross-section (heights/depths):** sky gradient, layered earth, sea line, dashed reference lines, counters.
- **Transitions:**
  - present → past: cross-dissolve during a zoom
  - past → present or a time jump: black blob wipe
  - into an infographic: rise or push
  - back to the map: light zoom-blur

## User preferences for character scenes (older; **superseded by the Punic 2D section above** for new work)

- **Keep the illustrated peg2 look**: 2.5D vector sets plus peg2 characters, as in `out/anthrax_island_full_16x9.mp4`.
  - The photo-plate + peg v3 experiment (`buildKitV3`, `data/plates`) was rejected ("made it worse"). Don't use it unless asked.
- **No blue check/grid backgrounds.** `panel()` is banned. Behind cards and infographics, use `bgSet(name, u, {blur, dark})`: a blurred, darkened illustrated set that matches the topic.
- **No off-white parchment/paper cards** (no `paperSheet`, desk docs or cream cards).
  - Put the text straight on the scene: white serif titles, yellow Montserrat subs, `halo: true`, red stamps.
  - Polaroids use a dark print frame.
- **Arms must be visibly attached:**
  - `stickArms` starts on the body outline at the shoulder, bows outward and ends in a small round dark hand outside the silhouette.
  - Props go in the hand via `propInHand` (`GRIP` table): the prop is drawn first, then the arm and hand on top, so the hand grips the handle.
  - Keep held props inside the frame.

## Characters (older peg-doll notes; superseded by the Punic 2D section above for new work)

- **Peg-dolls: use v2** (the user's preferred look; see the section above for arm rules). **v2:** (`peg2` / `workerSVG` / `frenchEngineerSVG` / `usEngineerSVG` + `stickArms`; see `docs/CHARACTER_STYLE.md` §4). It has the U-collar round head, low-set dot eyes and thin black **stick arms**. The older version is described below:
  - Shape: one continuous silhouette — a dome head flowing into a slightly flared body, no neck, no legs.
  - Face: two small black vertical-oval dot eyes at about 55 % of the head height, a tiny line mouth, and brows only when emotional.
  - Identity comes from the costume, hair, beard and hat.
  - Rendering: thin warm-dark outline (`#3a2a1f`), soft airbrushed shading (light from upper-left), faint grain, and a contact shadow.
  - Animation: they slide in or pop and swap expressions. **No walk cycles.**
- **Map faces (`mapFace`, preferred, matched to the reference clips):**
  - Eyes: big white ovals that **touch each other** (one slightly bigger), thick black outline, huge pupils with a white catch-light.
  - Brows: thick, carrying the mood — `angry`, `furious`, `worried`, `sad`, `shock`, `happy`, `sly`, `skeptic`.
  - Mouth: about one eye wide — `grin` (white D), `teeth` (gritted), `frown`, `smile`, `smirk`, `o`, `wavy`, `flat`.
  - Extras: optional sweat drop. Arms on map shapes are plain thin black lines holding a prop; use white gloves only for waving or handshakes.
  - When several sub-regions act together, each gets its own small face.
- **Personified places (older helper):** `googlyEyes` (big white ovals, thick outline, pupils that look around, brows carry the mood) plus `hoseArm` (black stroke + white 4-finger glove) and props. Eyes stay anchored to geography.
- **Cast library** (characters.js): `workerSVG`, `frenchEngineerSVG`, `usEngineerSVG`, `soldierSVG`, `officerSVG`, `scientistSVG`, `womanSVG`, `doctorSVG`, `villagerSVG`. Props: `propSVG.loco/wagon/canister/lab/house/satellite`, `shipSVG`, `flagSVG`.
- **Big close-ups:** use a peg-doll entering from the frame edge, cropped by the bottom of the frame (`closeup()` in the Vozrozhdeniya scene), for a character the VO talks about.
- **Others:** stickers (white border + shadow, ±5° tilt), white pictogram people (staggered spawns), round icon badges, red stamps.
- **On-map size:** 6–15 % of frame height. A gag beat every 10–15 s.

## Text and GFX

- **Captions (never change):** Roboto 500, off-white `#E9EEF0`, soft shadow, no box. One centred line at 71.5 % height in 9:16 (87 % in 16:9). About 52 px at 1080 w. A 3-frame fade/rise in, instant swap.
- **Map labels:** Montserrat 800 white, soft glow in the region's colour, slight curve or rotation, typed on letter by letter. They exit by letter-spread or by flying off.
- **Years:** Libre Baskerville 700 — white with a shadow on satellite, dark ink on relief.
- **Handwritten asides:** Kalam 700 white with a drawn arrow.
- **Numbers:** yellow `#F6EA1E` Montserrat 800 that rolls up and eases out.
- **GFX:**
  - yellow hand-drawn ellipse
  - chunky white bobbing pointer
  - red glowing strike-through
  - neon or dashed routes drawn on
  - red double-border stamps slammed from 4×
  - "?" marks
  - speech text with no balloon, just a tail stroke

## SFX / audio

- The voice-over dominates, mastered to about −14 LUFS (the engine has no TTS — leave a VO slot).
- A faint low pad sits at least 20 dB under the VO.
- **Soft airy broadband whooshes of 0.5–1 s on camera moves**, shaped like the move's velocity curve and generated from `KEYS`.
- Pops and ticks are very quiet. Stamps get a muted thump.
- Add one deliberate ~0.4 s silence before the big time jump (`silence` in the scene object).

## Don'ts

- Don't use plain blue / grid backgrounds or off-white paper cards. Use blurred illustrated sets with text on top.
- Don't copy any reference channel's characters, art or branding. Build original casts with the same construction rules.
- Don't use Sentinel-2 (EOX, CC BY-NC-SA) for commercial work without swapping the close-up source. Always keep the credit line.
- Don't let text collide with captions or the screen edge: check stills at the 1-second marks around every new label.
