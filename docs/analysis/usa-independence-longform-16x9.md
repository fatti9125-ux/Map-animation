# Long-form 16:9 reference — "How Did America Become Independent?"

1280×720 · 30 fps · 168.8 s · −14.1 LUFS (LRA 2.6) · 15 hard cuts · **no burned-in captions** (unlike the shorts).

Method: every second viewed on 1-fps contact sheets. 15 key windows drilled at 8 fps. Camera measured frame-by-frame with optical flow (`scripts/analyze_camera.py`). Loudness and spectrogram checked.

---

## 1. Why it looks so good — the short version

1. **Hold → snap → hold.** The camera holds still on 41 % of frames, then makes a fast, eased snap (median 0.63 s) into the next composition. About 4 camera moves every 10 s. Almost every snap lands on a *new idea*: a new region, a new character, a new document or a new stage.
2. **Something new every ~1 s.** Even while the camera holds, elements keep arriving: fills wipe in, outlines pulse with neon, eyes pop, icons drop, stamps slam, flags spawn, strike-lines draw.
3. **Three looks, constantly alternating:**
   - a glossy satellite map;
   - a painted parchment map;
   - photoreal 2.5D "sets" with peg-doll actors.

   The switches use motivated transitions: line wipe, whip-pan, zoom into an object, dip to black.
4. **Every map element is "alive":** a flag *inside* the colony shape that waves and casts a shadow, fireworks over it, neon edges, glowing torches lighting the map at night, and a dozen colonies each with its own pair of eyes.
5. **Depth everywhere:**
   - documents float over a defocused map;
   - foreground crowds slide up in front of a set;
   - drop shadows sit under every sticker;
   - the map darkens at night to make the glows pop.

---

## 2. Story structure and timeline

| Time (s) | Stage | What happens (motion graphics in **bold**) |
|---|---|---|
| 0–2.2 | Satellite, North America | Wide → fast push to the East Coast. **The 13 colonies fill north→south with a light-blue wash (≈1 s, white → blue).** Thin white internal borders, tiny colony labels. **The outline then pulses neon cyan (1.6–2.1 s) and settles.** |
| 2.6–5.5 | Satellite | **A Union Jack texture fills the colony shape from a seed point outward (≈0.5 s).** The flag *waves* (displacement shading) and **casts a soft shadow on the map**. **Firework particle bursts** (pink/white) go off above it. **A timeline ruler slides in from the left with motion blur** ("1775 · **1776** · 1777", centre year turns yellow). |
| 5.0–6.4 | Satellite → parchment | **The ruler scrubs backwards** (numbers blur) to "1755 · **1756** · 1757". **A vertical white line wipe sweeps right→left** (≈0.4 s), turning satellite into the painted parchment map at the same scale. Overlays stay pinned to geography. |
| 6.4–9 | Parchment | **A cartoon eraser rubs out the flag**, leaving flat blue colonies with dark ink borders. |
| 9–12 | Parchment | **Each colony gets its own googly eyes** (a dozen pairs at once). Whip-pan east to Britain (red, with a golden crown). |
| 12–15 | Parchment world | **Crash zoom-out (−2.4 levels in 1.2 s) with a cross-dissolve** to a world map: **instant blue vs red fills** for the two sides. **Title "Seven Years' War" (white serif, yellow dates in brackets) pops in large and settles**, then grows again as the camera pushes. Tiny white flags mark battles. |
| 15–21 | Parchment | France's North America (orange) flips to British red. **A coin sprite flies to Britain → red "DEBT" stamp** (grunge, double border). |
| 21–33 | Parchment | **Britain becomes a character** (eyes, cartoon glove arm). **A white arrow points**, and the **red territory floods west**. Two fast zooms (peak 5–8 levels/s) frame the "line". |
| 37–39 | Parchment | Britain holds out a parchment "Sugar Act 1764". **The camera crash-zooms into the document (≈0.25 s)**, with Britain's huge grinning face in frame. |
| 39.4 | → Satellite | **Whip-pan transition** (motion blur, 10 frame-heights/s) to the satellite colonies. **Product icons (sugar sack, wine, molasses) drop onto the colonies.** |
| 43–48 | Satellite, **night grade** | **The map darkens; colonies get angry eyes and hold pitchforks and torches; torches cast orange glow light on the map.** The icons are thrown away. Britain slides in from the right holding a new act. |
| 50–51 | Close-up | Crash zoom into the "Stamp Act 1765" document. |
| 51.7–60 | **2.5D sets** (hard cuts) | Photoreal shop and tavern interiors. Peg-doll colonist + British clerk. **"TAXED" red stamp slams onto a character.** The camera slowly pushes. |
| 60–68 | Satellite | **Peg-dolls dotted across the colonies.** Zoom to New York: **a red map pin drops with an expanding ring ripple**, serif label "New York" + small date. **A round icon badge pops (building), then a neon red ✕ ring vs neon green ✓ ring** (the outcome). |
| 68–71 | Satellite | **Long eased zoom (+3.8 levels in 2.7 s)** to the Boston pin → cut into the set. |
| 71–85 | 2.5D street set (snowy Boston) | Crowds of peg-dolls with protest signs ("BRITS"), redcoats with muskets. **Over-the-shoulder close-ups**, muskets raised, the crowd knocked over. |
| 85–88 | Photo card | **The historical engraving as a tilted photo card** over the defocused street. Zoom out to the map. |
| 89–95 | Parchment document over a blurred map | **List "Glass / Lead / Paint / Paper / Tea", each with a red "TAXED" stamp; red strike-lines draw through the items one by one (~0.25 s each) while the paper scrolls up; "Tea" gets a green hand-drawn circle.** |
| 95–104 | 2.5D harbour set | Peg-dolls in disguise; ship with crates; **a foreground crowd of bald peg-doll heads slides up from the bottom (parallax)**; **title "Boston Tea Party" + "Dec 16, 1773"** in dark serif. Zoom-blur out. |
| 104–110 | Map close-up (dark sea, blue land) | Britain's face peeks in huge. **"CLOSED" / "LIMITED" stamps on Boston**, a redcoat cluster. |
| 110–117 | Satellite | **The colonies turn orange together.** Serif "FIRST CONTINENTAL CONGRESS (SEPT 5, 1774)". **A red cap sticker gag pops in.** |
| 117–125 | Satellite → 2.5D village green | Lexington pin → set with two peg-doll armies facing off. Musket smoke puff. **Quote title in serif: "The shot heard round the world." with attribution.** |
| 126.2–127.6 | **Dip to black (≈1.2 s)** | Chapter break. |
| 127.6–131 | Parchment relief (close) | **Tiny troop sprites marching between Lexington and Concord, with musket smoke**; serif labels with small yellow dates. |
| 131–137 | Parchment | **Huge serif "SECOND CONTINENTAL CONGRESS" flies past the camera as it zooms out.** **A crowd of peg-dolls fills the colonies** (staggered spawn). Zoom to "George Washington" → big close-up of a peg-doll Washington holding a scroll. |
| 138–141 | Parchment | Britain receives the petition, gets angry and tears it. |
| 141–145 | Parchment | **Whip-pan west. The timeline ruler "1776 · Jul 1 · Jul 2 · Jul" slides in, then flies past the camera on a push.** **Rubber-hose arms rise out of every colony, staggered (voting).** |
| 145–150 | Parchment | **Ruler → "Jul 4".** The Union Jack flag-fill returns and is replaced by **the Declaration document held by a peg-doll author with a quill**. |
| 150–158 | Document macro | **Crash zoom into the handwriting (radial blur ≈0.25 s). A yellow highlighter swipes left→right over "that all men are created equal". Whip-pan with motion blur to the next phrase (highlight), and again.** |
| 158–163 | 2.5D plantation set | Hard cut to a family scene (author's household). Wide establishing shot. |
| 163–168 | Parchment | **Fast reveal: British red vs blue colonies. Tiny US flags and Union Jacks pop up staggered all over the colonies (battles).** Title "American Revolutionary War" in dark serif. End. |

---

## 3. Camera — measured

| Metric | This long-form | The 8 shorts |
|---|---|---|
| Frames completely still | **41 %** | 15–37 % |
| Moves per 10 s | **4.0** | ~3 |
| Median move duration | **0.63 s** | 1.1–1.6 s |
| Median peak zoom speed | 1.7 levels/s | 1–2.5 levels/s |
| Fast moves (peak >4 levels/s or >1.5 H/s pan) | **35 of 67** | 2–4 per video |
| Max zoom / max pan | 11 levels/s / 10.8 H/s | 9 levels/s / 6 H/s |

**The grammar is "hold → snap → hold".** The camera parks, the animation plays out while it's parked, then one fast, strongly eased snap (crash zoom, whip-pan or long glide) moves to the next idea. That is what makes it feel fast-changing yet calm. The motion blur only exists during the snaps.

Snap types:
- **crash zoom-in to an object** (document, face): +1 to +1.2 levels in 0.25–0.35 s;
- **crash zoom-out to context**: −2.4 to −5.4 levels in 1–1.7 s, with a cross-dissolve;
- **whip-pan between places** (0.2–0.6 s, 3–10 H/s, heavy directional blur, often hiding a cut or a style change);
- **long eased glide** to a pin (+3.8 levels in 2.7 s).

---

## 4. Map styles

| Style | Look | Used for |
|---|---|---|
| **Satellite** | Natural colour, teal ocean with relief, crisp. Colony fills are light blue (`#4f9be0`-ish) and semi-transparent, with thin white internal borders. | Present-day framing, "where", the colonies as a place |
| **Satellite, night grade** | Whole map darkened ~50 % and desaturated; glows (torches) light it | Unrest / danger |
| **Satellite close-up, dark** | Very dark navy sea, flat bright-blue land, white borders (stylised) | Boston closure close-up |
| **Parchment** | Tan land with subtle relief texture, teal-grey sea, paper mottling. Flat opaque fills (British red `#c8283a`, colonial slate blue `#4a5d8f`, France orange) with thin dark borders | History, wars, politics |
| **Parchment relief (close)** | Same palette, visible hillshade relief, lakes, serif town labels | Battles, troop movements |

**Switching between styles:**
- a vertical **line wipe** with a white edge (same scale, ~0.4 s);
- a **whip-pan**;
- a **dip to black** (chapter);
- a **zoom into an object**, then a cut to a set.

---

## 5. Motion-graphics catalogue (with how to build each)

| Effect | How it behaves | Build notes |
|---|---|---|
| **Directional fill wipe** | Region fills along an axis (north→south) over ~1 s, white leading edge easing to colour | Clip the region; reveal with a moving gradient mask along a direction; colour eases white → target behind the front |
| **Neon edge pulse** | Outline brightens to cyan-white with a wide glow for ~0.5 s, then fades | Stroke the region path 2–3× with increasing blur and additive blend; animate intensity 0 → 1 → 0.3 |
| **Flag-texture fill** | A flag image fills the shape from a seed point (radial reveal ~0.5 s); it ripples and casts a shadow | Clip to the region; draw the flag with sinusoidal displacement and shading stripes; radial-mask reveal; offset blurred dark copy as shadow |
| **Fireworks** | Particle bursts (pink, white, gold), 0.6–1 s each, staggered, with sparkle trails | Simple particle system: N sparks per burst, radial velocity, gravity, fade, additive glow |
| **Timeline ruler** | Thin white line + ticks + three serif year labels; centre label yellow; slides in with blur; scrubs to other years with blurred numbers; can fly past the camera | Screen-space widget with `value(t)`; draws labels at value±1; horizontal blur proportional to scrub speed |
| **Eraser gag** | A cartoon eraser moves back and forth, wiping the flag away along its path | Mask out a growing union of stroke segments along the eraser path |
| **Per-region eyes** | A pair of googly eyes on *each* sub-region at once, staggered pops | Loop over region centroids |
| **Arrow pointer** | Big white arrow with drop shadow, bobbing, points at the action | Existing `pointer()` |
| **Territory flood** | A fill expands from one region into new land | Animate a reveal mask outward from a seed |
| **Document crash zoom** | Parchment act with serif title, year and signature; the camera zooms in fast; the character's face is huge in the background | Sticker document with soft shadow; crash-zoom key |
| **Icon drops** | Product icons (sugar sack, wine…) pop onto regions; later thrown off-screen with spin | Pop + ballistic exit |
| **Night grade + light** | Map dims; torches emit orange radial glows on the map | Dark overlay multiply, then additive radial gradients at torch positions with flicker |
| **Map pin** | Red pin drops in with an expanding ring ripple; white serif label + small date | Pin sprite + ring scale 0.5 → 2 with fade |
| **Outcome badges** | A white round icon badge, then a neon red ✕ ring vs neon green ✓ ring | Badge + glowing ring stroke drawn on + symbol stroke draw-on |
| **Stamps** | "DEBT", "TAXED", "CLOSED", "LIMITED": red, grunge texture, double border, slam with slight rotation | Existing `stamp()` + grunge mask + double border |
| **List strike-through** | Items on a parchment list crossed out one by one with red lines (~0.25 s each) while the paper scrolls; final item circled green | Draw-on strokes timed per row |
| **Highlighter** | Yellow highlighter bar swipes left→right behind handwritten text (~0.25 s) | Rect reveal with multiply blend under text |
| **Defocused backdrop** | Documents and photo cards float over a blurred map | Blur the map layer (canvas filter) while a card is up |
| **Foreground parallax crowd** | Rows of the backs of peg-doll heads slide up from the frame bottom, faster than the background | Screen-space layer with its own y-offset ease |
| **Titles** | Serif title + small yellow date line; pops large → settles; can fly past the camera on push-ins | `textFx` with scale + map anchoring |
| **Flag spawns** | Tiny flags pop all over the map, staggered (battles) | Loop of flag stickers with pop |
| **Raised arms** | Rubber-hose arms with hands rise out of each colony, staggered (a vote) | `hoseArm` growing from region centroids |
| **Photo card** | Historical engraving as a tilted card with white border and shadow | `flagCard`-style sticker with a photo |
| **2.5D sets** | Photoreal backgrounds (AI-style) with peg-doll actors as layers; slow pushes, over-the-shoulder close-ups, muskets and smoke | Background image layer + sprite layers with parallax |

---

## 6. Characters

The same peg-doll construction as the shorts: one continuous silhouette, dot eyes, painterly costume, thin warm outline. Here they are used at three scales:
- **set actors** at 30–60 % of frame height, including over-the-shoulder close-ups;
- **map crowds** at 3–6 %;
- **big portrait** close-ups.

Personified countries: Britain (red shape, big eyes, glove arm, crown, grin or anger), and every colony with its own eyes. Props: pitchforks, torches, muskets, quills, scrolls, signs.

## 7. Text

- **No subtitles.** All on-screen text is diegetic: titles, labels, documents.
- **Titles:** classic serif (Baskerville/Caslon-like), white on satellite or dark ink on parchment. Dates on a smaller line in yellow, or in parentheses.
- **Place labels:** white serif + tiny date line under a red pin.
- **Spaced caps serif** for institutions ("FIRST CONTINENTAL CONGRESS").
- **Documents:** realistic parchment with serif title, year and signature scribbles.
- **Quote card:** serif quote in curly quotes plus a small attribution line.

## 8. Audio

- −14.1 LUFS integrated, LRA 2.6. Voice-over throughout.
- A **continuous music bed** (denser than in the shorts).
- **SFX on the motion graphics:** sparkle crackles under the fireworks, whooshes on whips and crash zooms, stamp thumps.
- No full silences except the dip to black.

## 9. What we need to add to our engine to reach this level

1. A **hold → snap** camera preset (fast `cam` ease of 0.25–0.7 s, with blur only during the snap).
2. A **line-wipe** transition between map styles, plus **whip-pan** and **dip-to-black** transitions.
3. Fill effects: **directional wipe**, **neon pulse**, **flag-texture fill with wave and shadow**, **flood from a seed**.
4. A **particle system** (fireworks, smoke puffs, sparks).
5. Widgets: **timeline ruler**, **map pin with ripple**, **outcome badge with neon ✕/✓**.
6. Document and paper GFX: **document card**, **list strike-through**, **highlighter**, **defocused backdrop**.
7. **Night grade with point-light glows** (torches).
8. A **2.5D set layer**: background image, parallax sprite layers, foreground crowd.
9. **Multi-region eyes** and **arms** helpers; **flag spawns**.
10. A **music bed** in `make_audio.py`, plus per-effect SFX (sparkle, thump, whoosh) attached to these events.

---

## 10. Format census and change rate (second pass)

Measured with ffmpeg scene scores (threshold 0.06) on the reference vs. our first 5-minute cut:

| | Reference | Our first cut |
|---|---|---|
| Significant visual changes | **4.0 per 10 s** | 0.2 per 10 s |
| Median gap between changes | **0.7 s** | 30 s |
| Longest stretch without a change | 18 s | 120 s |

Formats by share of runtime in the reference (from the 1-fps sheets):

| Format | ≈ share | Examples |
|---|---|---|
| Satellite map | 25 % | colonies fill, pins, night mob |
| Parchment / relief map | 35 % | wars, territories, rulers, troop sprites |
| **2.5D sets with peg-doll actors** | 25 % | shop, tavern, snowy street, harbour, village green, plantation. Wide shots + over-the-shoulder close-ups |
| Document / prop macro | 8 % | acts with titles, tax list with strike-throughs, Declaration with highlighter |
| Photo / painting card over a defocused set | 2 % | engraving card |
| Title / quote over a set | 3 % | "Boston Tea Party", "The shot heard round the world." |
| Dip to black | 1 % | chapter break |

Rules we take from this:
- **Never hold one composition for more than about 6–8 s.** Every sentence gets at least one new shot, and every named thing gets its own beat.
- **Alternate formats about every 5–10 s:** map → set → document → map → card…
- Text is diegetic and sits in clear areas, usually the top band over sky or a wall, never on faces or props.
