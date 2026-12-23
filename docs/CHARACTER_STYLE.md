> **Dec 2026:** the house style is now the cartoon atlas — see `docs/analysis/punic-cartoon-atlas-16x9.md` and the top section of `.claude/skills/mapline/SKILL.md`. This guide still applies where those don't cover something.

# Character Style — deep dive

Second pass over the 8 reference reels, looking only at characters, from full-resolution frames of every character moment (Nauru skit, Dingo Fence, Brazil/Tordesillas, UK, New Orleans, Caspian). This is the rulebook our own **original** cast follows; nothing here copies a specific reference character.

## 1. The five character families

### A. Peg-doll people (the "hero" human style)
Seen as: Nauru's president and police chief, the New Orleans statesmen and emperor, the Dingo Fence colonists and explorer.

| Trait | Rule |
|---|---|
| Silhouette | One rounded **bell/peg body** with no legs and no separate neck. The head sits straight on the shoulders. |
| Proportions | Head ≈ 40–45 % of total height. Head width ≈ body width. Overall about 1 : 1.6 (w : h). |
| Face | Two **solid black dot eyes**, set wide and low on the head. Mouth is a single short line (neutral), a small "o" (surprise), or a tiny curve. No nose except an optional small arc. **Personality comes from props and brows, not facial detail.** |
| Brows | Short thick strokes. Angry = slanted inward; worried = slanted outward; smug = raised arcs. |
| Arms | Usually none. When needed, a **single black stroke** ending in a tiny hand, or just a prop that floats at the body edge (pointer, briefcase). |
| Costume | Carries all the identity: hats (bicorne, tricorn, police cap, safari hat), uniforms with gold epaulettes and buttons, suits and floral shirts, sashes, beards and mustaches, sunglasses. |
| Rendering | Flat base colour with **soft cel / airbrush shading** (darker on one side, highlight on the head). A **thin dark-brown outline** (not pure black, ≈2–3 px at 1080 p). A soft **contact shadow** ellipse under the base. |
| Size on map | 6–10 % of frame height when standing on the map (map vignettes). 25–35 % in room / skit scenes. |
| Animation | Minimal. Pop in (scale overshoot) or slide in from the frame edge. Swap expressions between beats. A slight idle bob or lean. Pose swaps (musket down → raised) as hard swaps at about 6 fps. No walk cycles: they glide. |

### B. Personified places (the signature device)
Seen as: angry Portugal, "Wait… that was an option?!" Wales, egg-throwing Ireland, Europe's eyes, flag cards with eyes, swords and gloves.

- **Googly eyes** sit directly on the filled region or the flag card. Two big white ovals (taller than wide) with a thick black outline, black pupils (often with a tiny white catch-light), and thick black **brows that carry the mood**. Pair width ≈ 30–45 % of the region's on-screen width.
- **Pupils move** (glance at the other character, look at the camera) while the camera drifts. The eyes stay **anchored to geography**.
- **Rubber-hose arms**: a single black stroke with a slight bend, ending in a **white 4-finger cartoon glove** with a cuff. Gestures: wave, wag a finger, stop-palm, handshake, punch, throw.
- **Props** attach to the place: crown, sword, egg, speech line.
- **Speech** is rounded comic type (white, dark outline) with **no balloon**, just a short tail stroke.
- Flags become characters by being shown as a **sticker card** (white border, drop shadow, slight tilt) with eyes and gloves added.

### C. Photo-cutout "stickers"
Photoreal animals, objects and people cut out with a **3–4 px white border + soft drop shadow**, tilted ±5°. They become characters by pasting **googly eyes + brows** onto them (kangaroo, wallaby). Animation is limited to slide, pop, pose swap and a run loop.

### D. Painted / 3D props
Semi-realistic galleons, a parchment treaty, an oil-portrait cutout, a 3D-rendered hand drawing a line with a pencil, glossy 3D icons (padlock, briefcase, passport, castles). They use the same entrance grammar (pop / slide / drop with bounce).

### E. Pictograms and flat-comic extras
- **White pictogram people** (round head + rounded body) for crowds and data. They spawn staggered, walk in queues and cluster.
- **Flat comic figures with thin outlines** for one-off jokes (cave-people at the beach).
- Cartoon sheep and dingoes, stylised like the peg-dolls (cel-shaded, outlined).

## 2. Universal rules

1. **Cute, readable, small.** Characters are seasoning on the map, not the main course. On a map they rarely exceed 10 % of frame height.
2. **One outline weight, one shading model.** Thin dark outline + soft cel shading + contact shadow. Never mix in flat, unshaded vector people.
3. **Expression = brows + eyes.** Mouths stay tiny.
4. **Entrances:** pop (0 → 1.1 → 1 in 4–6 frames, often with −15° → +5° → 0° rotation), slide in from the frame edge with motion blur, drop with a bounce, or slam (stamps).
5. **Exits:** shrink to a point, fly off with blur, or get left behind by the camera.
6. **Layering:** characters sit **above captions**. Captions stay fixed and characters can overlap them.
7. **Gag cadence:** a character beat every 10–15 s, 1–3 s long, often followed by a 0.3–0.5 s silence.
8. **Continuity:** a recurring character keeps its look across scales. A large room close-up and a tiny map vignette are the same design.

## 3. Our original cast (built in `engine/src/characters.js`)

All are vector (SVG) so they stay sharp at any size and can be re-coloured or re-dressed in code.

| Character | Family | Notes |
|---|---|---|
| Basotho king | A — peg-doll | Woven conical *mokorotlo* hat, blue blanket with yellow/red band and diamond motif, wooden staff, short beard. Expressions: neutral / smug / happy / worried |
| Boer settler | A — peg-doll | Wide-brim hat, big brown beard, dark coat with brass buttons. Expressions: neutral / angry |
| Ox-wagon | D — prop | Canvas-covered wagon, spoked wheels, cartoon ox |
| Thaba Bosiu mesa | D — prop | Flat-topped sandstone mountain with a green top and layered strata |
| Country characters | B — personified | `googlyEyes()` with moods neutral / angry / worried / happy / surprised and animated pupils; `hoseArm()` with white gloves (open palm, handshake) |
| Flag cards | B — sticker | Generic flag card with white border + shadow; eyes and arms can be attached |
| Pictogram people | E | White crowd icons with staggered pops and walk-ins |
| Icon badges | D | Round white badge with an icon (lightbulb) |

**The reusable recipe for a new peg-doll:** copy `boerSVG()`, then change the hat path, body fill/pattern, beard/hair and skin tone. Keep the head circle (r = 66 in a 220×330 viewBox), the body bell path, the outline colour `#26190f` and the 4.5 px stroke.

## 4. Peg-doll v2 (matched to the 16:9 long-form reference at full resolution)

Use `workerSVG`, `frenchEngineerSVG` and `usEngineerSVG` as templates (`peg2()` in `engine/src/characters.js`).

- **Head:** a big, round, pale head (`#f6e2cd`, almost flat, a faint highlight) that flows into a bell body. The **collar wraps up the sides in a U**, so the face reads as a round ball with a chin. A straight collar line makes it look like a pill, so never use one.
- **Face:** two **tiny black dot eyes, set low and wide** (at about 26 % and 74 % of the width, 58 % down the head). A tiny mouth: a short line, a small smile, or an "o". No nose, no cheeks. Brows appear only for emotion.
- **Hair:** painterly hair *framing* the face (a top cap and the sides), or wigs, caps and hats on top.
- **Costume:** painterly fabric with soft folds and buttons; shading falls darker on the right side; a faint grain.
- **Outline:** thin warm brown (`#5b4331`) around the whole silhouette.
- **STICK ARMS:** thin black curved strokes about 1.7 % of the figure height, drawn on canvas (`stickArms`).
  - They are **attached**: each arm starts on the outline at shoulder height, bows outward like `( )` *outside* the body, and ends in a small round dark hand.
  - Props are held via `propInHand` (the hand sits on the handle).
  - Poses: `up`, `wave`, or `hold` (reaching to a target).
  - Hands are just the stroke ends; props (`shovel`, muskets, signs, scrolls) attach there.
- **Miniatures:** on maps, use figures at 5–8 % of frame height in dense, overlapping crowds, sorted back-to-front, each with a contact shadow. Spawn them staggered with pops, and loop small actions (digging).
- **Death/defeat:** swap to the ✕-eyes variant and tip the figure over (−83°) with a small overshoot.

## 5. Faces on maps (from the reference clips, full-resolution crops)

| Element | Rule |
|---|---|
| Eyes | Two big white ovals that **touch or overlap** (never a gap). One is slightly smaller, they're a little taller than wide, and they tilt with the shape |
| Outline | Thick black, about 4–5 % of the face width |
| Pupils | Huge (≈55 % of the eye), black with a small white catch-light. They look at whatever the VO talks about |
| Brows | Thick black strokes above the eyes; the main carrier of emotion: angry V, worried / sad (inner ends up), one raised (sly / skeptic), high arcs (shock) |
| Mouth | About one eye wide, under the eyes: **grin** (big white D with outline), **gritted teeth** (white box with tooth lines), **frown** (thick arc), small **"o"**, smirk, wavy (nervous) |
| Arms | A thin black line from the shape holding a prop (a document, an egg); white gloves only for a wave or a handshake |
| Groups | Several regions acting together each get their own small face (e.g. 13 colonies, angry, with pitchforks) |
| Placement | On the shape's visual centre; size ≈ 30–45 % of the shape width; stays anchored to the map |

Implemented as `mapFace(ctx, x, y, w, { mood, mouth, look, s, rot, blink, sweat })`.


## 6. Peg v3 + photo plates (experiment — rejected by the user, keep peg2)

**Construction** (`peg3()` in `engine/src/characters.js`, viewBox 200×360, feet at y = 346):

- **Head:** a separate, wide rounded-square head (`M28 98 Q26 42 100 38 …`) with a thick black outline and flat skin `#f4d9b8`.
  - Eyes: two black dots, r = 5.8, at (74, 112) and (126, 112).
  - Mouth: a small mouth set by the expression; brows only when emotional.
- **Body:** a boxy coat, slightly wider at the hem, with rounded bottom corners.
  - Details: buttons, lapels, a belt for the military, and a collar or shirt at the neck.
  - Identity comes from the hat (peaked red-star cap, ushanka with bumpy fur, nurse cap, hazmat hood), glasses, moustache, scarf or bun.
- **Arms:** `rodArms()` — a black outer stroke with a grey `#4a4d52` core, from the shoulder at (x ± 66k, yb − 120k), ending in a white round hand (r ≈ 0.013 h).
  - Poses: `rest`, `out`, `up`, or `hold` at a point, with the prop centred on the hand.
- **Expressions:** neutral, smile, worried, angry, sad (pre-rendered by `buildKitV3`).
- **Scene staging:**
  - Photo plate background with a slow push.
  - Characters at about 50 % of frame height, standing on the floor with a blurred contact shadow, entering by a short slide from the frame edge.
  - Parchment cards / cream tag boxes for information; white serif titles. No plain colour fills.
