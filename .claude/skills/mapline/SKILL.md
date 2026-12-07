---
name: mapline
description: Make map-storytelling explainer videos (vertical 9:16 shorts or 16:9) in the "satellite map + googly-eyed countries + peg-doll characters" genre with this repo's canvas engine. Use when the user asks for a map animation, a geography/history explainer short, a new sample/episode, or changes to the map style, characters, camera, captions, GFX or SFX.
---

# mapline — map-explainer video skill

The engine lives in this repo: `engine/src/core.js` (camera, tiles, fills, text, transitions), `engine/src/characters.js` (peg-dolls, googly eyes, glove arms, props), `engine/samples/*.js` (one file per video), `scripts/` (data, render, audio). The reference study is in `docs/STYLE_GUIDE.md`, `docs/CHARACTER_STYLE.md` and `docs/analysis/`. Read the relevant doc before changing style; **the numbers below were measured frame by frame and override intuition.**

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

## Character scenes (v3 + photo plates; the user's preferred look, used in `anthrax.js`)

- **Backgrounds are photoreal plates, never plain colour.** Use `data/plates/*.jpg` (2560 px, from the user's own reference video, watermark inpainted): `train`, `office`, `dock`, `deck`, `deckCabin`, `village`, `street`, `archive`, `cotton`, `room`.
  - Draw with `plate(name, u, {push, pan, blur, night})`: a slow Ken Burns push (4 → 10 %) plus a soft vignette. Use `night: 0.85` for night scenes and `blur: 3–6` behind cards and polaroids.
  - Before you use a new plate, check that it has no baked-in characters, text or cards from the source frame. Pick a frame from the start or end of a cut, never a crossfade.
  - **No plain blue panels, grid backgrounds or vector "sets"** for character scenes. Maps stay as they are.
- **Characters: peg v3** (`buildKitV3()` → `k3['soldier_smile']`, expressions neutral / smile / worried / angry / sad).
  - Shape: a separate rounded-square head on a boxy coat body.
  - Arms: `rodArms()` — black-outlined grey rods with **white round hands**. Poses are `rest`, `out`, `up`, or `hold` at a point, with a prop in the hand.
  - Size and placement: about 50 % of frame height (`HH = 0.52 H`), feet on the floor line (`0.95 H`), with a soft elliptical floor shadow. Use the `who(name, expr, x, floor, h, t, t0, {slide, hold, left, right, exit})` helper. Usually two people at about 0.16 W and 0.84 W, leaving the middle for a card.
  - Cast: soldier, general, scientist, official, worker, woman, doctor, villager, villagerW, hazmat.
- **Graphics on these scenes:**
  - **Parchment record cards** (`card()`): small-caps kicker like `FACILITY RECORD · 1954`, a serif title (auto-fit), a divider, body text, ruled lines and an optional red `SEALED` box. They are drawn in the text pass, so nothing covers them.
  - **Cream tag boxes** (`tagBox()`) for labels like "Anthrax", "Smallpox" and symptoms.
  - **White serif scene titles** at the top-left or top-centre (`sceneTitle`), with yellow Montserrat subs.

## Characters

- **Peg-dolls: use v3 for character scenes** (see the section above). v2 is still fine for small on-map figures. **v2:** (`peg2` / `workerSVG` / `frenchEngineerSVG` / `usEngineerSVG` + `stickArms`; see `docs/CHARACTER_STYLE.md` §4). It has the U-collar round head, low-set dot eyes and thin black **stick arms**. The older version is described below:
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

- Don't use plain blue/flat-colour backgrounds for character scenes. Use a photo plate.
- Don't copy any reference channel's characters, art or branding. Build original casts with the same construction rules.
- Don't use Sentinel-2 (EOX, CC BY-NC-SA) for commercial work without swapping the close-up source. Always keep the credit line.
- Don't let text collide with captions or the screen edge: check stills at the 1-second marks around every new label.
