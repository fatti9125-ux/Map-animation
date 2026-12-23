> **Dec 2026:** the house style is now the cartoon atlas — see `docs/analysis/punic-cartoon-atlas-16x9.md` and the top section of `.claude/skills/mapline/SKILL.md`. This guide still applies where those don't cover something.

# Map-Explainer Reel Style Guide

A synthesis of a frame-by-frame study of 8 reference reels in the "map storytelling" genre (vertical 720×1280, 30 fps, 62–114 s each). The per-video breakdowns (narration with caption timings, shot lists, colours, transitions, pacing, audio) live in [`docs/analysis/`](analysis/):

- [91d60a1f + 6f29a1e8 — Caspian Sea, New Orleans](analysis/91d60a1f-6f29a1e8-caspian-and-new-orleans.md)
- [2e7f3011 + 61d7effb — Brazil, Dingo Fence](analysis/2e7f3011-61d7effb-brazil-and-dingo-fence.md)
- [491ec6fb + 7b1ff1be — Regions of Asia, US Congress](analysis/491ec6fb-7b1ff1be-asia-regions-and-congress.md)
- [fc9a22c5 — UK: one country or four?](analysis/fc9a22c5-uk-four-countries.md)
- [3f644174 — Nauru: rich to broke](analysis/3f644174-nauru-rich-to-broke.md)
- [16:9 long-form — How did America become independent?](analysis/usa-independence-longform-16x9.md): motion-graphics catalogue, hold → snap camera
 This guide extracts the **reusable rules** so we can build our own original engine and visual identity in this genre — not a copy of any one channel's branding or assets.

| ID | Topic | Length | Hard cuts | Stages used |
|---|---|---|---|---|
| 91d60a1f | Why the Caspian Sea is a lake | 72.8 s | 3 | satellite, cross-section |
| 6f29a1e8 | New Orleans (Louisiana Purchase → flooding) | 92.7 s | 7 | chibi scene, parchment, satellite, cross-section |
| 2e7f3011 | Why Brazil speaks Portuguese | 79.7 s | 0 | satellite, vintage relief + fog |
| 61d7effb | Australia's Dingo Fence | 62.2 s | 0 | satellite, blueprint, vintage (rose) |
| 491ec6fb | Regions of Asia | 98.1 s | 2 | satellite, blueprint |
| 7b1ff1be | How the US Congress works | 114.4 s | 1 | satellite (tilted card), blueprint |
| fc9a22c5 | UK: one country or four? | 83.4 s | 0 | satellite only |
| 3f644174 | Nauru: rich to broke | 85.6 s | 4 | satellite (+spotlight), cartoon skit, photo, glass chart |

---

## 1. The core idea: one endless camera over one flat world

- The whole video is **one virtual camera flying over one flat, top-down satellite map** (Mercator-like). Never a 3D globe, almost never tilted, no atmosphere glow. "Around the world" moves are a wrapping horizontal pan.
- **Hard cuts are rare** (0–7 per video, median ≈2) and are always hidden: inside a zoom-blur, a lightning flash, a rack-focus, or giant text sweeping through the lens. Cuts are used almost only to enter/leave non-map inserts (cartoon skits, photos).
- **Camera motion (measured with optical flow on all 8 reels, `scripts/analyze_camera.py`):**
  - **Typical move:** 0.5–1.5 zoom levels over 1.1–1.6 s, peak 1–2.5 levels/s. The velocity ramps up for ~38 % of the move, then decays in a long ~1 s tail (`ease.cam`).
  - **Big crash moves** (2–3.7 levels, peak 4–9 levels/s): only 1–4 per video (openings, time jumps, reveals).
  - **Pans:** median 0.01–0.02 frame-heights/s, 95th percentile 0.2–0.4 H/s. Fast whips (>1 H/s) are rare.
  - **Between moves:** ~30 % of frames drift slowly (median 0.07 levels/s) and **15–37 % of frames are completely still**. An earlier version of this guide said "never still"; that was wrong.
  - **Pacing:** a new move every ~2.5–4 s.
- Overlays (labels, arrows, eyes, flags, icons) are **anchored to geography** and move with the map. On fast push-ins, labels scale faster than the map and **fly past the camera**.

### Camera move vocabulary
| Move | Duration @30 fps | Notes |
|---|---|---|
| Still hold | 0.3–2 s | 20–30 % of all frames |
| Slow drift | continuous | ~0.07 zoom levels/s |
| Standard move | 33–48 f | 0.5–1.5 levels, peak 1–2.5 levels/s, asymmetric ease (fast start, long tail) |
| Crash zoom | 25–45 f | 2–3.7 levels, peak 4–9 levels/s, light radial blur only at the peak |
| Whip-pan | 10–15 f | only for jumps between places; directional blur |
| 180° flip | ~10 f | gag hook only |
| Zoom-through | ~10 f | through a lens, word or title into the next stage |
| Camera shake | 5–8 f | on impacts |

---|---|---|
| Slow drift | continuous | 1–3 %/s zoom, slight pan/rotation |
| Standard zoom / pan | 12–20 f | exponential zoom (constant perceived speed), ease-in-out |
| Crash zoom | 8–12 f | ~8×, radial blur 3–6 f, ease-out landing 8–15 f |
| Establishing zoom-out | 40–50 f | 100–200× (ground → continent) |
| Whip-pan | 6–15 f | directional motion blur, often follows a moving object |
| 180° flip | ~10 f | ~3° overshoot (used as a gag hook) |
| Zoom-through | ~10 f | through a lens, a word, a silhouette, or a title into the next stage |
| Camera shake | 6–10 f | on impacts / fights |

---

## 2. Stages (visual "worlds") — the stage tells you the mode

| Stage | Used for | Look |
|---|---|---|
| **Satellite** (default) | facts, present day | True-colour, saturated punchy grade; deep navy-teal ocean `#002D40`–`#1e5363`, shelves `#154A5E`–`#2c6e7d`, **embossed seabed relief**; matte olive / vivid green land, warm desert tans, red outback; flat paper-white ice `#F0F4F8`; no clouds, labels or borders unless added; faint corner vignette |
| **Spotlight satellite** | tiny subjects (islands) | Ocean crushed to near-black navy `#00111b`; soft light halo ~1.5× subject radius; heavy vignette |
| **Vintage relief / parchment** | history | Painted embossed hillshade; tan/khaki land `#A1946F`–`#B5A57E` (or rose `#B49884`), teal-grey sea `#5A7A81` (or slate `#808A8D`), paper grain, darker coastal halos; optional photographic storm-cloud "fog of war" `#3E4A5A`–`#6B7685` |
| **Blueprint** | infographics, org charts, size/speed comparisons | Radial blue gradient `#0B6CBF`/`#0a62b4` centre → `#023A75` corners, two-scale grid (≈80 px / 20 px), soft vignette |
| **Cross-section** | depth, sea level, heights | Map pitches into a side view; orange/earth layers, water cutaway, comparison objects (buildings, towers) |
| **Cartoon skit** | gags, dialogue, cold opens | Bean-bodied chibi characters over painterly / near-photoreal backgrounds; bottom captions hidden |
| **Photo insert** | real-world proof | 16:9 photo, blurred copy filling top/bottom; slow push |

**Stage switches get a signature transition** (see §7). Elements often **carry across the seam** (a number, a cut-out continent, icons walking across).

---

## 3. Region highlighting — the signature recipe

1. *(optional)* "Look here" cue: glow sweep, hand-drawn yellow ellipse, bouncing white arrow, magnifier.
2. **White flash**: region goes 100 % white for 2–4 frames.
3. **Ease to colour** over 12–25 frames: 70–90 % opaque saturated fill, multiply-blended over the imagery, with a thin dark outline (vintage: 2–3 px ink) or brighter 2–3 px rim + inner glow (satellite). Optional diagonal hatching.
4. **Tag/label pops** in a darker shade of the fill; child items (countries in a region) repeat flash→fill with type-on names, staggered.
5. **Every recolour / merge / split repeats the white flash.**
6. Context regions: white/cream wash 25–60 % with white 1 px borders.
7. Colour is **semantic and persistent** for the whole video; the final payoff is often a summary map with every colour + leader-line tags.

Observed palette (good starting point, tweak for our own identity):

| Role | Hex |
|---|---|
| Red | `#af3b25` `#c84821` `#C92118` |
| Green | `#3f821b` `#4f8a1f` `#3BA40E` `#4DD12A` |
| Blue | `#335891` `#105096` |
| Orange | `#C56409` `#E08A2A` `#f0a033` |
| Ochre / gold | `#c9902a` `#98491A` |
| Yellow fill | `#dac747` `#F2A825` |
| Cyan / teal | `#24adc2` `#2ED5C0` |
| **Accent yellow** (numbers, emphasis) | `#F6EA1E` / `#FCEB09` / `#f5e400` |
| Category boxes (blueprint) | `#e87800` |

**Colour meaning:** cyan = water, red = danger / loss (even full-frame red tint), yellow = emphasis, green = money / gain, white = neutral context.

---

## 4. Annotation & overlay vocabulary

- **Lines are always drawn on** — grown from a point, traced along a path, or drawn by a hand prop. Never just appear.
  - Satellite: **neon** — white core + coloured glow (blue `#2E8CFF`, red `#C53023`, yellow) + soft haze; can colour-morph (red→violet→blue in 6 f).
  - Vintage: thin ink lines.
  - Routes: dashed (3 px, 8 px dashes) with arrowhead, drawn just ahead of a moving sprite; arcs for trips/trade with objects riding them.
- **Pointers:** chunky white arrows (pop 0→1.15→1, bob ±4–6 px @ 1–2 Hz); hand-drawn curved arrows; yellow hand-drawn ellipses; glowing dots/pins with ring pulses.
- **Labels:** type-on letter by letter (~1 letter/frame, each glyph 150 %→100 % with blur); serif with coloured glow on a curved baseline for names/dates; heavy sans for data; handwritten marker font for asides; parchment ribbon banners on vintage maps; dark rounded "capital" tags.
- **Numbers always roll up** with a slowing finish, timed to the spoken word: ranks (#1→#5), years (0→1493), distances (0→5,614 km), money ($446→$50,000), speed (8→60 km/h). Yellow heavy sans, white units, imperial in smaller brackets below.
- **Measurement:** thin white bracket with end ticks + counter.
- **Comparisons:** slanted (~8°) or straight split screen with white divider; side panels sliding over the map; glass bar-chart panel where the highlighted row climbs.
- **Verdict stamps:** red rubber stamps ("FREE", "BROKE", "BRIBED") slam from ~400 % in ~3 f, rotated −5° to −15°.
- **Icon badges:** glossy hexagons or flat circles (white icon on colour), pop on the exact spoken noun, staggered 4–6 f, often on leader lines, collapse back into the map when done.
- **Pictogram people:** white figures that spawn staggered (1–3 f apart), march in queues, cluster, recolour, or morph into numerals.
- **Strike-through:** red glow bar across a word, word crumbles, replacement pops in (e.g. "Sea" → "Lake").
- **Reveal masks:** fog that opens in a corridor/spotlight around a subject; magnifying glass as a portal; circular iris; black blob wipe.
- **Weather kit:** diagonal rain, 1–2 f lightning flashes, dark storm grade, spinning hurricane sprites on curved arrows, foam flood-surge wipe.

---

## 5. Characters & assets — a deliberate sticker collage

Mixing styles is intentional. Recurring families:

| Family | Look | Typical use |
|---|---|---|
| **Personified places** | The country/region shape or its flag card gets googly eyes, angry brows, rubber-hose arms with white cartoon gloves, props (sword, crown, egg) | Conflict, reactions, physical comedy — the #1 recurring device |
| **Photo-cutout stickers** | Photoreal (often AI-generated) cut-outs with 3–4 px white border + drop shadow, tilt ±5° | Animals, landmarks, flags, documents, vehicles, people |
| **Googly-eye photos** | Photoreal animals with pasted cartoon eyes/brows that glance around | Gags |
| **Chibi cartoon** | Big heads, bean bodies, dot eyes, cel shading, soft contact shadow | Historical figures, colonists, explorers, skit casts |
| **Painted props** | Semi-realistic galleons, parchment treaties, portraits | History stages |
| **3D render props** | Cartoon hands with pencils, castles, passports | Action beats |
| **Pictograms** | Flat white people, ballot arms, icon badges | Data |
| **Polaroid cards** | Tilted photo cards | Pop-culture references |

**Animation is limited** — pose swaps at ~6 fps, short loops (run, chomp, bob, wobble, wave); the **camera does most of the motion**. Entrances: pop with overshoot (0→1.1–1.15→1 in 3–6 f, often with rotation −15°→+5°→0°), slide/fly in with blur, drop-and-bounce, slam. Exits: shrink-to-point, fly off with blur, or simply left behind by the camera. Sprites are layered **above** captions.

---

## 6. Typography

**Captions (identical across all 8 videos — the most consistent element):**
- Roboto-like Medium/SemiBold, ≈29–35 px at 720 w (≈2.7 % of frame height)
- Off-white `#DCE4E6`–`#EDEDED`, soft drop shadow (≈2 px offset, 4 px blur, 50 % black), **no box, no stroke**
- One centred line, baseline at **≈71–72 % from top** (y ≈ 912–925 px)
- **1–5 words per chunk** (mean ≈2.5), ≈0.8–0.95 s each, mirroring the voice-over exactly
- Old chunk cuts out instantly; new one fades + rises ~6 px in 2–4 frames
- **No karaoke/word highlighting**; hidden while cartoon characters speak

**Display type by role:**
| Role | Style |
|---|---|
| Place names, historical dates | Classic serif, coloured outer glow, often curved baseline / perspective, printed onto the map |
| Data, modern names, hero titles | Heavy sans, white or accent yellow, hard shadow |
| Playful asides | Handwritten marker (Kalam/Caveat-like), white or yellow, tilted, with drawn arrow |
| Dialogue | Rounded comic font, white with dark outline, **no balloon**, a single stroke as tail; emphasis words yellow |
| Emphasis words | Kinetic: letters stagger in large with overshoot/jitter, then shrink into the map or fly past camera; exits by letter-spread |

---

## 7. Transitions catalogue

| Transition | Frames | Typical use |
|---|---|---|
| Continuous zoom/pan (no transition) | — | 80–100 % of the video |
| Radial zoom-blur / crash zoom | 3–6 blur + 8–15 landing | Into/out of inserts, back to map |
| Whip-pan smear | 6–15 | Jump between places / characters |
| Zoom-through (word, lens, silhouette, title; camera flies through a letter as a text mask) | ~10 | Into a new stage or close-up |
| White-flash recolour | 2–4 + 12–25 | Any region state change |
| Black blob wipe (feathered ellipse) | ~8–10 | Time jumps |
| Globe-spin pan + blotchy dissolve | 24 + 8 | Present → past |
| Ink-blot / noise dissolve | ~12 | Map → blueprint |
| Horizontal push with blur | ~6 | Stage → stage |
| Circular iris | ~10 | Era switch |
| Diagonal / slanted split screen | 6–8 in, ~15 out | Comparisons |
| Panel slide-up / side panel | ~6 | Charts, org charts over the map |
| Rack-focus defocus | ~8 | Push an element forward (badge, card) |
| Lightning flash cut | 1–2 | Disguised hard cut in storms |
| Pitch to cross-section | ~15 | Map → side view |
| Pause-icon freeze | — | Comedic interruption |
| Straight wipe with white edge line | ~10 | Parchment ↔ satellite (overlays stay pinned to geography) |
| Map-as-prop pull-back | ~15 | Zoom out of the map to reveal it as an object inside a 2.5D character scene (and back in) |

**Rule:** no glitch-for-glitch's-sake; every transition is motivated by the story (time travel, zoom to detail, comparison).

---

## 8. Narrative template

1. **Hook (0–3 s):** a surprising first frame + a paradox/superlative line. Examples: zoom-out from inside a giant word; upside-down map ("Okay, that's better"); "Sea" struck out → "Lake"; spinning sticker morphing into a country; mystery city.
2. **Curiosity gap (3–10 s):** "But did you know…" / "Let's take a closer look" → striking reveal by ~8–10 s. Sometimes a rapid teaser montage of the subtopics.
3. **Setup:** context stats (rank, size, distance) with rolling counters and comparisons.
4. **Chronological body:** one unit every 8–12 s, each with a twist fact; self-corrections ("Well… sort of"); a **visual gag every 10–15 s** (1–3 s long), often followed by a beat of silence.
5. **Twist:** "But…" / "Only…" — reversal.
6. **Payoff/callback:** returns to the hook visual ("Four countries, but only one sovereign state"; "Caspian Sea" + LAKE arrow; summary colour map).
7. **Ending:** **no CTA, no logo, no end card** — hold on the payoff image or cut mid-sentence so the reel loops.

---

## 9. Pacing targets

| Metric | Target |
|---|---|
| Length | 60–115 s (sweet spot 80–95 s) |
| VO speed | 165–205 wpm |
| Caption changes | ≈11–12.5 per 10 s (≈0.8–0.9 s each) |
| Visual beats | 7–14 animated events per 10 s; a story beat every 1.4–4 s |
| Camera move | every 2.5–4 s; 20–30 % of frames still |
| Stage switch | every 15–25 s |
| Max "nothing new" gap | ≈1.5 s |
| First 10 s | 7–8 beats |
| **Sync** | each named entity appears **on the frame its word is spoken** → drive the timeline from word-level timestamps |

---

## 10. Audio (spectrogram check)

- Single fast, dry, heavily compressed voice-over mastered to **≈−14 LUFS, LRA ≈2**.
- Barely audible ambient pad/bed ≈20–25 dB under the voice (some videos have essentially none); no beat-driven editing.
- **Deliberate silences** (0.35–0.6 s digital silence) before a key transition or after a gag; bed drops out completely during cartoon skits (sitcom timing).
- Sparse, subtle SFX: **soft airy broadband whooshes of 0.6–1 s** on camera moves, flips and swipes, shaped like the move. Pops are barely audible. Ambience (storm, waves, wind) sits under disaster beats.

---

## 11. Implications for our engine

A scene-script-driven renderer is the natural fit:

1. **World layer:** tiled satellite basemap (+ vintage, blueprint, spotlight variants) rendered in a flat projection, with a camera `{center, zoom, rotation}` animated with exponential zoom interpolation and easing presets (drift, ease, crash, whip).
2. **Geo-anchored overlay layer:** GeoJSON region fills with the flash→fill recipe, neon/dashed/ink line draw-ons, arcs with riders, pins, labels (type-on), icon badges, counters, people swarms — all positioned in lon/lat so they move with the camera.
3. **Screen layer:** captions (fixed style above), split screens, panels, stamps, full-screen stages (blueprint, cross-section, skit, photo).
4. **Sprite system:** PNG/SVG stickers with white border + shadow, pose-swap sequences, googly-eye/arm rigs attachable to regions or sprites, pop/slide/bounce entrance presets.
5. **Timeline driven by voice-over word timestamps** (e.g. forced alignment / TTS timings) — every cue references a word index rather than a raw time.
6. **Transitions library** per §7 and **output** 1080×1920 (or 720×1280) @ 30 fps MP4 with VO + bed + SFX mixed to −14 LUFS.

---

## 12. 16:9 long-form variant (from the USA-independence reference)

The long-form version uses the same world, characters and type, but runs **faster and more cinematic**:
- **Camera: hold → snap → hold.** 41 % of frames are still. There are about 4 moves per 10 s, with a median duration of 0.63 s. Half the moves are fast snaps: crash zooms of up to 11 levels/s and whip-pans of up to 10 frame-heights/s, with motion blur only during the snap.
- **No subtitles.** Text is diegetic only: serif titles with small yellow dates, pins with labels, documents, quote cards.
- **Three looks alternate** about every 10–20 s: satellite, parchment and photoreal 2.5D sets with peg-doll actors. They switch by line wipe, whip-pan, zoom into an object, or dip to black.
- **Richer motion graphics:**
  - fills: directional fill wipes, neon edge pulses, flag-texture fills that wave and cast shadows, territory floods;
  - effects: fireworks particles, night grade with torch light;
  - widgets: timeline ruler (scrub, fly-past), map pins with ripple, neon ✕/✓ badges;
  - documents: list strike-throughs, highlighter swipes, documents over a defocused map;
  - crowds and flags: foreground parallax crowds, staggered flag spawns, eyes on every sub-region.
- **Audio:** a continuous music bed under the VO, with SFX on effects (sparkles, whooshes, stamp thumps).

See `docs/analysis/usa-independence-longform-16x9.md` for the full catalogue and build notes.
