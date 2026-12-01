# Frame-level style analysis: 491ec6fb and 7b1ff1be

Both videos come from the same channel and toolkit. They share a caption style, a satellite basemap, region-highlight conventions and pacing. Video A (491ec6fb) is a "geography explainer" built almost entirely on a 2D satellite map. Video B (7b1ff1be) is a "civics explainer" that alternates between the satellite map and a blue blueprint-grid infographic stage. Together they show most of the genre's tools.

**Method.** I read every 1 fps contact sheet, then extracted 42 drill-down tiles at 5–15 fps:
- 20 for video A: `frames/491ec6fb/drill/a01…a20*.jpg`
- 22 for video B: `frames/7b1ff1be/drill/b01…b22*.jpg`

I also extracted:
- full-resolution 720×1280 PNG frames (`drill/full_*.png`), used for typography and for sampling colours with PIL (5×5 or 3×3 pixel averages);
- 2 fps strips of the caption band (`drill/captions_0N.jpg`), used to reconstruct the narration word by word;
- audio measurements: EBU R128 loudness, silencedetect, a 20 ms RMS timeline, band-energy checks at every transition, and a spectral analysis of the quiet frames.

All paths are relative to `/tmp/claude-0/-home-user-Map-animation/efcbf5ef-d7df-55a4-899b-6f7f5044b4ba/scratchpad/`.

Conventions in this report:
- Time is shown as `s.mmm` or `m:ss.s`.
- "f" means frames at 30 fps.
- Sizes are percentages of the 720×1280 frame. The y% values are measured from the top.
- Hex values are averages of sampled pixels, so they already include the texture, shading and translucency of the source.

---

## VIDEO A: 491ec6fb, "Regions of Asia" (98.1 s, 720×1280, 30 fps, AAC 44.1 kHz stereo)

### A. Topic and narrative arc

**Topic.** How Asia divides into sub-regions (South, Central, East, Southeast, Northern and Western Asia / the Middle East), and why the "Middle East" is called that.

**Structure.**
- **Hook (0–3.3 s).** A big title word "Asia" plus the stat "home to 48 countries". Every country flashes white with a name label, which makes the map instantly dense. Then a question: "But do you know where the Middle East is…"
- **Question montage (3.3–10.3 s).** Four quick region teasers:
  - Middle East (orange)
  - Central Asia (red, with a "?")
  - South Asia (green)
  - a diagonal three-way split of South, East and Southeast Asia
- **Promise (10.3 s).** "So let's figure out."
- **Context stat block (11–20 s).** A ranked list of continents by area on a blueprint grid ("33%"), then "5 billion people" shown as pictogram crowds.
- **Body (20–90 s).** Six sub-regions, each explained with the same recipe:
  1. Zoom to the region.
  2. Flash it white, then fill it in the region's colour.
  3. Add a name tag.
  4. Type on the country names one at a time.
  5. Add a twist fact: the "-stan" rule and its exceptions, the mountain barrier, Russia at 77%, the European-point-of-view etymology.
- **Payoff (90–97 s).** "Geographically this is Western Asia." Plus a gotcha: "Middle East" often includes Egypt, which is almost entirely in Africa.
- **Ending (97–98 s).** Zoom out to a summary map with all seven colour-coded regions labelled, and the line "So now you know." There is no CTA card, no logo and no outro. The video ends on the summary map as the last word finishes, which works well when the clip loops.

**Reconstructed narration** (294 words in 97.5 s, about 181 wpm):
> Asia, home to 48 countries. But do you know where the Middle East is, which countries are part of Central Asia, and what the difference is between South, East and Southeast Asia? So let's figure out. Asia is the largest continent on Earth, covering almost 33% of all the land on the planet. About 5 billion people live here, and nearly half of them are right here in South Asia. This region includes India, Pakistan, Afghanistan, Bangladesh, smaller countries in the Himalayas and island nations like Sri Lanka and the Maldives. North of South Asia is a group of countries whose names end in "-stan", such as Kazakhstan, Uzbekistan and other countries. So all the "-stan" countries, except Afghanistan and Pakistan, are part of Central Asia. And beyond the vast mountain ranges, such as the Himalayas and the Tien Shan, lies East Asia. It includes China, Mongolia, North and South Korea, Japan and Taiwan. And everything located right here is Southeast Asia. That's Vietnam, Thailand, their neighbors on the mainland, as well as island nations like Indonesia, the Philippines and others. And way up north is Russia. The UN classifies the whole country as part of Europe, but about 77% of its territory lies in Asia, so this part is often called Northern Asia. And finally, the Middle East. It's funny how the westernmost part of Asia is called "middle". The name comes from a European point of view. China and Japan were far east, while this region was east, but not that far. This region includes Iran, Iraq, Saudi Arabia, Israel, Palestine and other countries. Geographically, this is Western Asia. But when you hear "Middle East", that often includes Egypt too, even though it lies almost entirely in Africa. So now you know.

### B. Shot list and timeline

There are only two hard cuts, at 3.333 and 5.267. Everything else is a continuous move of one virtual camera over one big flat map, plus graphic layers on top.

| Time | Scene type | On screen | Camera move | Overlays / graphics | Caption(s) | Transition out |
|---|---|---|---|---|---|---|
| 0.00–1.20 | Satellite, flat | Asia, close (China fills the frame) | Fast pull-back zoom from about 2.2× to 1×, ease-out over about 15 f. Overview settled by 0.5 s | Title "Asia" (white, heavy sans, drop shadow) with letter tracking from very wide ("A  s  i  a") to tight over 0.13→0.33 s (6 f) while scaling up. Settles at about 38% of frame width | "Asia" → "home to 48 countries" (from 1.0) | Title letters re-spread (tracking out) and fade over 1.13–1.33 |
| 1.20–3.13 | Satellite | Eurasia plus Africa and Australia, Antarctica band at the bottom | Slow continuous push-in (about 3%/s) | All 48 countries flash pure white (stagger about 4 f, west→east), then fade to about 30% white tint. White country labels (bold sans, about 11 px) pop in at the same time | "home to 48 countries", "But do you know" | Radial zoom-blur push-in (3.13–3.27, 4 f), then hard cut |
| 3.33–5.20 | Satellite, extreme close | Middle East as a solid orange fill | Starts inside the letters of the "Middle East" title (text about 4× frame width). Pulls back and pans until the text is about 68% of frame width at 3.8 s (14 f, strong ease-out), then a slow drift | Orange region fill with diagonal hatching and inner glow. Title in heavy white sans with dark drop shadow | "where the Middle East is" / "which countries" | Title and fill fade (5.2), hard cut |
| 5.27–7.25 | Satellite close | Central Asia as a red fill with a big orange "?" | Starts slightly soft, then a slow push-in | Region fill in red-orange; a "?" in semi-transparent orange (about 60%) behind the title "Central Asia" | "are part of Central Asia" / "and what the difference is" | Vertical whip and zoom blur upward (7.20–7.33, 4 f) |
| 7.33–8.00 | Satellite | South Asia, green fill | Lands with a quick downward settle (about 8 f, ease-out) | Green fill with glow; white title "South Asia" | "between South" | — |
| 8.07–10.30 | Satellite, split screen | Two, then three diagonal panels: South / East / Southeast Asia | Each panel is a separate camera on the same map | A 2 px white divider line sweeps in from the bottom-right (8.07–8.33, 8 f). The East Asia panel slides in from the right inside its wedge. At 9 s a second, horizontal-ish divider adds a Southeast Asia panel (cyan) | "East", "and Southeast Asia", "So" | Radial zoom-blur pull-out (10.3–10.6, about 9 f). All panels collapse into one image |
| 10.6–11.4 | Satellite, world | Whole Old World (Mercator), Antarctica | Ease-out settle of the zoom-out | — | "let's figure out", "Asia" | Organic "blotch" dissolve: the ocean and other continents dissolve into blueprint blue with a noisy cloud mask (11.4–11.7, 9 f) |
| 11.7–16.6 | Infographic: blueprint grid | Asia isolated with a cyan outer glow, then a vertical ranked list of 7 continents (cutouts with a glow) | Camera pulls back while the list scrolls up from the bottom (12.0–12.7, about 20 f). Slow drift after that | Yellow continent names, white rank numbers, white km² values. "33%" types in above Asia (per-character pop, 13.9–14.2). Asia brightens, the rest stay neutral | "is the largest continent", "on Earth", "covering almost", "33% of all the land", "on the planet" | "33%" letters pop out (16.0–16.2). Fast zoom into Asia while the list slides away left |
| 16.6–17.1 | Blueprint, then satellite | Asia cutout fills with white people pictograms | Push-in on Asia | About 60 white person icons pop in (scale-pop, stagger about 1 f each). "5" in yellow and "billion people" typed per character | "About 5 billion people" | Circular iris reveal: the satellite world appears inside a growing circle centred on Asia (17.0–17.2, 6 f) |
| 17.2–20.2 | Satellite | Eurasia with crowds | Slow push and drift north, then a pan down | Icons migrate: a dense cluster gathers over India ("nearly half of them are right here"). Title scales up and exits upward off the top edge at 19.8 | "live here", "and nearly", "half of them", "are right here" | Icons shrink into South Asia (20.1–20.3) |
| 20.2–31.0 | Satellite | South Asia, then country by country | Slow push-in and pan (about 2–3% scale per second). Re-frames on each country | South Asia flashes white, then crossfades to green with a bright outline glow (20.3–20.8). Green tag "South Asia" pops in. Countries: each flashes white, its name types on, then it fills green (India, Pakistan, Afghanistan, Bangladesh, Nepal, Bhutan, Sri Lanka, Maldives) | "in South Asia" … "North of South Asia" | Continuous pan up |
| 31.0–41.0 | Satellite | Central Asia "-stan" countries | Pan north and push in | Yellow "stan" tokens pop onto each country (32.2–32.4, about 5 f, staggered). Each country flashes white (33.3), then shifts through pink to red over about 15 f, and its name types on with the "stan" suffix in yellow. At 38.0–38.3 red strike-through lines draw left→right over "Afghanistan" and then "Pakistan" (each about 6 f) | "whose names end", 'in "-stan"', "such as Kazakhstan", "Uzbekistan", "and other countries", "So", 'all the "-stan" countries', "except Afghanistan", "and Pakistan", "are part of Central Asia" | Pull-out |
| 41.0–45.0 | Satellite, medium | Central plus South Asia | Pull-out (41.4–42.1), then hold | Fills drop to about 35% opacity with a heavy 3 px outline. The Himalayas and Tien Shan get exaggerated 3D relief with a dark brown/black extruded drop shadow along the ridge. Black label tags ("Himalayas", "Tien Shan") grow horizontally from the centre (box first, then text) | "And beyond", "the vast mountain ranges", "such as the Himalayas", "and the Tien Shan" | Glow sweep |
| 45.0–51.0 | Satellite | East Asia | Pan right | A soft yellow-lime glowing band (blurred edges, about 60% alpha) sweeps east across the region (45.4–46.6), then evaporates. Then China flashes white and settles to yellow. Mongolia, the Koreas, Japan and Taiwan follow one at a time. Yellow tag "East Asia" | "lies East Asia", "It includes China", "Mongolia", "North and South Korea", "Japan", "and Taiwan" | Pan south |
| 51.0–61.0 | Satellite | Southeast Asia | Pan and push in (55–57 tight on mainland Southeast Asia), then pull back | A white hand-drawn circle (about 3 px, open-ended stroke) draws itself clockwise (52.2–52.5, 9 f), then keeps rotating slowly. Cyan region fill and cyan tag. Countries flash white one at a time | "And everything", "located right here", "is Southeast Asia", "That's Vietnam" … "and others" | Fast pull-back to the whole continent (61.4–62.2, about 24 f, ease-in-out) |
| 62.2–64.4 | Satellite, continent | Russia | Hold | Russia flashes white (62.3–62.5), then turns blue over about 15 f. The UN emblem badge flies up from below with vertical motion blur (63.1–63.3, 6 f) and slight overshoot. At the same moment the background goes to a heavy Gaussian defocus (rack focus) | "is Russia", "The UN classifies" | The badge scales up and exits right while the camera pans to Europe (64.4–64.9) |
| 64.4–69.0 | Satellite | Europe plus European Russia | Pan left, then drift | European Russia in a light blue tint (Asian Russia in deep blue). A white curved arrow points from Russia into Europe: it pops with overshoot, holds, then shrinks to its arrowhead and vanishes (65.8–65.9). "77%" appears large inside Asian Russia in light blue, about 22% of frame width | "the whole country", "as part of Europe", "but about 77%", "of its territory", "lies in Asia" | Pull-out |
| 69.0–72.0 | Satellite, Eurasia | Russia flashes white again → "Northern Asia" in deep blue | Pull-out | A blue tag pops in, small first ("Northern Asia" at about 8 px), then grows | "so this part", "is often called", "Northern Asia" | Pan west |
| 72.0–77.0 | Satellite | Middle East, then a full overview | Pan and pull-out | Middle East flashes white, then turns orange. A thin glowing white vertical line draws downward through the westernmost part of Asia (73.9–74.4, about 15 f), then the camera pulls out with the line still on screen | "And finally", "the Middle East", "It's funny", "how the westernmost", "part of Asia", "is called", "middle" | — |
| 76.8–79.3 | Satellite | Europe with cartoon eyes | Pan east (about 40% of frame width per second) | Googly eyes (two white ovals, black pupils, black eyebrows) pop over Europe (76.8–76.9, 3 f). The pupils look east and stay anchored to Europe as the camera pans, then exit off the left edge | "The name comes", "from a European", "point of view", "China and Japan" | The pan continues into fog |
| 79.3–82.0 | Satellite plus fog | East Asia under drifting white fog/cloud | Continued pan with a slight tilt | "FAR" and "EAST" (white bold caps, outer glow, perspective-tilted) fly in from the right and settle. Then "FAR" fades and "EAST" drifts right, as if moving | "were far east", "while this region", "was east", "but not" | The fog clears as the camera pans back west (81.8–82.2) |
| 82.0–90.0 | Satellite | Middle East region and its countries | Push-in (82.4–84.0) | The region fill fades out as the camera zooms. Then countries flash white and fill orange one at a time (Iran, Iraq, Saudi Arabia, Israel, Palestine, then the rest together). Names type on | "that far", "This region includes", "Iran" … "and other countries", "Geographically" | Pull-out |
| 90.0–95.4 | Satellite | Western Asia overview, then Egypt | Pull-out, then push-in | Orange tag changes to "Western Asia". Egypt is added as a separate orange block | "this is Western Asia", "But when you hear", "Middle East", "that often includes", "Egypt too", "even though", "it lies almost" | — |
| 95.4–98.0 | Satellite, world | Africa flashes white (95.6), then the summary map | Fast pull-out (95.6–96.4), then hold | All 7 regional fills plus tags with leader lines | "entirely in Africa", "So", "now you know" | End (no outro) |

### C. Map rendering style

- **Source.** Photo-real satellite mosaic with ocean bathymetry, in the style of Esri World Imagery or Google Earth. A faint attribution watermark ("USGS…") appears in the bottom-right corner around 25–34 s, which points to Google Earth Studio or Esri tiles exported as flat frames. There are no clouds, except for the deliberate fog effect.
- **Projection.** Flat Web-Mercator-like: Greenland and Russia are oversized, and Antarctica appears as a wide white band at the bottom. There is no globe in this video. The map stays top-down (no tilt) except during the "FAR EAST" fog section, where the text, not the map, has perspective.
- **Colour grade.** Saturated, slightly warm, high contrast.
  - Deep ocean: #094759 to #003649, dark teal. Continental shelves: lighter teal (about #2a8a9a). Seafloor ridges show as visible texture.
  - Forest land: #294312 to #4d5524. Deserts: #d2ad86 to #eccca3.
  - Ice (Antarctica, Greenland, Svalbard): almost pure white, #eef3fe.
  - Land is slightly lifted and the ocean is crushed darker, which pushes the coastlines forward.
- **Borders.** Country borders are thin (about 1 px), cream/white at about 40–60% opacity, and appear only when the camera is close. The outer edge of a region gets a brighter 2–3 px outline in the region's hue.
- **Vignette.** A gentle radial vignette, strongest at the top and bottom edges, adds about 10–20% darkening.
- **3D relief.** Used in one beat (41–45 s): the Himalaya and Tien Shan ridges get an exaggerated dark drop shadow (a relief extrusion) to say "vast mountain ranges".
- **Depth of field.** A full-frame Gaussian defocus is used once (63–64 s), when the UN badge needs the viewer's attention.
- **Alternate stage.** A blueprint grid: radial blue gradient, minor and major grid lines, continent cutouts with a soft cyan outer glow. This is the same stage that video B uses heavily.

### D. Highlight and annotation techniques

1. **White flash, then colour fill.** This is the core region reveal.
   - The region becomes 100% white with a subtle bevel/inner shading, held about 3 f.
   - It then crossfades through a pastel to the final colour over about 12–15 f.
   - Final fills are about 70–85% opaque, so the satellite texture shows through. There is an inner glow toward the edge and a 2–3 px outline in a brighter, more saturated shade of the same hue.

   Region colours (sampled from fill, then tag):

   | Region | Fill | Tag | Outline |
   |---|---|---|---|
   | South Asia | green #4f8a1f (bright parts about #5a952a) | #1f9b41 | lime #7dff3a with glow |
   | Central Asia | red-orange #c84821 / #bd3e15 | #b5371b | red #ff2a1a |
   | East Asia | yellow #dac747 | olive #adb20a | yellow #ffff40, very bright glow |
   | Southeast Asia | cyan #24adc2 | #0391b6 | — |
   | Northern Asia | royal blue #105096 | #0653cf | electric blue #0614da, thick |
   | Western Asia / Middle East | orange #f0a033 (#f2890e in the hatched close-up) | #ab6c13 | — |

2. **Hatched fill.** Used on the hero close-ups (Middle East, Central Asia). Thin diagonal lines at about 45°, about 6 px apart, in a slightly darker shade of the fill.
3. **Region name tags.** Small rectangles (corner radius about 2 px). Fill is a darker version of the region colour. White bold sans at about 20–22 px. Thin lighter border and soft drop shadow. A thin 1 px white leader line at about 40% opacity connects the tag to the region on the summary map. Tags pop in with a scale-up of about 4 f.
4. **Country labels.** White bold sans at 18–22 px with a dark drop shadow. They type on letter by letter (about 1 letter per frame). An emphasised suffix ("stan") is coloured yellow #f5d90a.
5. **Strike-through.** A red line, about 4 px, #d01818, drawn left→right over the label in about 6 f.
6. **Hand-drawn circle.** White, about 3 px, with a slightly open overlapping end. It draws itself in about 9 f, then rotates slowly.
7. **Curved arrow.** White, thick (about 8 px), tapered, with a solid head. Scale-pop in, shrink-to-point out.
8. **Straight line.** A thin glowing white line, drawn top→bottom.
9. **Black pill tags** for physical features (mountains): white text, the box widens from the centre.
10. **Glow sweep.** A soft feathered band of the region colour wipes across the region to point to "this area" before the exact borders appear.
11. **Big in-map stats.** "77%" in a light-blue heavy italic-ish sans placed inside the region. "33%" and "5 billion people" built per character.
12. **Pictogram crowds.** White person icons (head plus trapezoid body), about 18–25 px tall, used to show population. They migrate and cluster to show distribution.
13. **Iconic badge.** The UN emblem as a circular badge (light-blue disc, white emblem, thin white ring, soft drop shadow), about 30% of frame width.
14. **Split screen.** Diagonal panel dividers (2 px pure white), each panel showing a different framing of the same map.

### E. Characters and assets

- **Googly eyes.** The only "character". Flat vector cartoon eyes: white ovals with a thin black outline, black pupils, thick black eyebrows. About 12% of frame width for the pair. They pop in with a scale overshoot (3 f), pupils glance right, and they stay anchored to the map (they move with the camera pan) before exiting left. They stand for "the European point of view". There is no body.
- **White person pictograms.** A flat, ISO-style icon set: round head, rounded torso, legs.
- **Continent cutouts** with a glow on the blueprint stage.
- **UN emblem badge.**
- **Arrows and circle**, hand-drawn style.

There are no photos of people and no 3D characters.

### F. Typography

**Captions (identical in both videos).**
- Font: geometric/neo-grotesque sans, most likely Roboto Medium. The double-storey "a", the "g" and the narrow proportions match Roboto/Inter at about weight 500.
- Size: about 28–30 px at 720 w. The lowercase x-height is about 15 px, which is 2.2% of frame height. "where the Middle East is" spans about 380 px.
- Colour: white, about #f2f2f2 at roughly 90% opacity. Soft dark drop shadow (about 2 px offset, about 6 px blur, about 50% black). No box, no stroke.
- Position: centred horizontally, baseline at about y = 71.5% (around 913 px). It never moves, and it sometimes overlaps graphics (no collision avoidance).
- Chunking: 1–5 words per chunk, mostly 2–4. A new chunk every 0.5–1.2 s (average about 0.95 s). A single emphasised word can be its own chunk ("Asia", "India", "middle", "So").
- Animation: fade/blur-in over about 3 f (the first frame is about 40% opacity and slightly blurred). The old chunk is replaced in place. There is no karaoke highlight, no pop and no per-word colour.

**Title labels (A).**
- Heavy sans (Roboto Black or Inter ExtraBold), white, with a strong offset drop shadow of about 4 px down-right at about 60% black.
- About 9–10% of frame height when hero-sized ("Middle East" is about 68% of frame width).
- Placed on the region, roughly centred.
- Animated by letter-tracking in/out (opening), or by the camera "flying out of" the text (Middle East).

**Ranking list.** Yellow (#f5e400) heavy sans for names, white numerals "1."–"7.", small white "44.6M km²" values. Everything has a drop shadow.

**Effects text** ("FAR EAST"): white heavy caps with an outer glow, perspective-skewed.

### G. Transitions (catalogue)

| Time | Type | Frame-level description |
|---|---|---|
| 1.13–1.33 | Title tracking-out dissolve | Letters spread apart and fade (6 f) while the country flash starts |
| 3.13–3.33 | Radial zoom-blur push, then hard cut | 4 f of increasing radial blur centred on Asia, then a cut to an extreme close-up inside the next title |
| 3.33–3.80 | Fly-out from text | The camera starts at about 4× inside "Middle East" (letters blurred by motion) and pulls back 14 f with ease-out (cubic-out). The text is the bridge between shots |
| 5.267 | Hard cut | Straight cut. The label fades on the frame before (2 f) |
| 7.20–7.33 | Vertical whip/zoom blur | 4 f of strong vertical motion blur up to South Asia, then about 8 f of settle |
| 8.07–8.33 | Diagonal split wipe | A white divider slides in from the bottom-right corner and the new panel slides in behind it (8 f). A second divider at 9.0 |
| 10.30–10.60 | Radial zoom-blur pull | The split screen collapses into one image under a radial blur (about 9 f), landing on a world view with ease-out |
| 11.40–11.70 | Organic blotch dissolve to blueprint | A noise/cloud-shaped mask eats the map from the edges inward. The selected continent survives as a cutout |
| 12.0–12.7 | Scroll-in list plus pull-back | — |
| 17.00–17.20 | Circular iris (portal) reveal | A circle of satellite map grows from Asia's centre over the blueprint (6 f) |
| 20.1–20.3 | Icons shrink into region, region flash | — |
| 41.4–42.1, 61.4–62.2, 95.6–96.4 | Smooth camera zooms | Ease-in-out, no blur |
| 45.4–46.6 | Glow-band sweep | — |
| 63.1–63.3 | Badge fly-up | Motion blur, with a background defocus |
| 64.4–64.9 | Badge zoom-exit plus pan | — |
| 73.9–74.4 | Line draw | — |
| 76.8–79.3 | Camera pan with anchored character | — |
| 79.3–82.0 | Fog/cloud layer crossfade during a pan | — |

### H. Pacing

- **Shots.** 19 distinct framings or set-ups in 98 s, an average of about 5.2 s. There are only 2 true cuts.
- **Camera.** It is almost never still. At least a slow drift (about 1–3% scale/s) is always running, and a deliberate re-frame happens about every 2.5–3 s.
- **Visual beats.** About 9–12 per 10 s (label, flash, fill, pop or caption). A new graphic element appears about every 0.8–1.0 s.
- **Captions.** About 100 chunks, about 1 per second. Narration runs at about 181 wpm, which is fast.
- **Big set-pieces** (split screen, blueprint, eyes, fog, UN badge) arrive about every 8–15 s.

### I. Audio

See the cross-video audio notes below. Measured for this video: integrated loudness -14.1 LUFS, loudness range (LRA) 1.4 LU, which means heavily compressed and normalised for Instagram. Only two gaps longer than 0.25 s fall below -35 dB (9.8 s and 15.7 s, about 0.3 s each).

---

## VIDEO B: 7b1ff1be, "How the US Congress works" (114.4 s)

### A. Topic and narrative arc

**Topic.** A primer on the US midterms: what Congress is, House versus Senate, districts, terms, how a federal law is passed, and who governors are.

**Structure.**
- **Hook (0–2.3 s).** A date ("NOVEMBER 3") laid out in 3D on a tilted map of North America, with the line "Americans voted in the midterms…".
- **Setup (2.3–10.6 s).** Cartoon hands holding up ballots across the US. The three titles appear in handwriting (Senators, Congressmen, Governors) and get circled. Photo cards of TV-drama politicians fly in ("You've probably heard these titles in movies a hundred times"). Question marks appear ("But do you really know what each one does?").
- **Promise (10.6–13.5 s).** A House/Senate hemicycle chart is placed over the map: "Let's break it down."
- **Body.**
  1. Geography of power (White House, Washington D.C., the Capitol).
  2. Blueprint org chart: Congress has two chambers, 435 and 100 members.
  3. Case study of New York versus Wyoming (26 districts versus 1).
  4. How a representative is elected (district, parties, Democrats versus Republicans, the winner goes to the House).
  5. The twist: the equal-representation problem, which is why the Senate exists (2 per state, so 100).
  6. Terms (2 and 6 years, a third of the seats every 2 years).
  7. How a law passes (both chambers, then the president's signature).
  8. Governors.
- **Ending (104–114 s).** The captions stop after "They're the heads of their states" (104.5 s) but the voice continues for about 9 s. The chart collapses into the opening hemicycle and the seat counters count up (red 222 / blue 313 when the file ends at 113.9 s, mid-count). The ending returns to the opening image (the hemicycle seen at 10.7 s). The file looks like either an abrupt loop point or a truncated part 1 with a "part 2" cliffhanger. There is no CTA card.

**Reconstructed narration** (336 words in the 104.5 s of captioned audio, about 193 wpm, plus about 9 s of uncaptioned speech):
> On November 3, Americans voted in the midterms, choosing congressmen, senators and governors. You've probably heard these titles in movies a hundred times. But do you really know what each one does? And how are the House and Senate different? Let's break it down. Look, this is the White House. It's located in Washington, D.C., and this is where the president works. Just nearby is the Capitol, where Congress meets. And Congress, in turn, has two chambers: the House of Representatives, with 435 members, and the Senate, 100 members. Technically they're all congressmen, but in everyday language "congressmen" usually refers to members of the House. To see how this works, let's take the states of New York and Wyoming as examples. Based on its population, each state gets a certain number of congressional districts. So New York has 26 districts, and all of Wyoming, with its small population, has just one. And the residents of each district elect one representative from any political party. Although there are dozens of political parties in the U.S., the main competition is between two: the Democrats and the Republicans. As a result, the winner from each district goes to the House of Representatives, and there are 435 such districts across the country. So the number of representatives is the same, and they're elected every two years. But here's the interesting thing: 26 of them represent New York, and only one represents Wyoming. And that's why, to prevent large states from dominating smaller ones, a second chamber was created: the Senate. Here, the residents of each of the 50 states, regardless of population, elect two senators, who then go to the Senate. That's why there are exactly 100 of them. Senators are elected for six years, but every two years about a third of the seats are up for election. To pass a federal law, approval from both chambers of Congress is usually needed, and then the president's signature. But then, who are the governors? They're the heads of their states… [uncaptioned continuation, about 9 s]

### B. Shot list and timeline

There is one hard cut, at 82.37. Everything else is continuous: camera moves, wipes and whip-pans.

| Time | Scene type | On screen | Camera | Overlays | Caption(s) | Transition out |
|---|---|---|---|---|---|---|
| 0.0–2.3 | Satellite map as a 3D card | North America. The map is a flat plane tilted back in 3D space. Its top edge (white border plus a blue void above) is visible at the top of the frame | Slow push and dolly. Tilt-shift depth of field: the map is blurred, the text is sharp | Title "NOVEMBER 3" in white classic serif caps with the "3" in yellow. It lies in perspective on the map plane. It enters mid-slide from the left with motion blur (0.0–0.4 s), then drifts | "On November 3", "Americans voted" | The title flies toward the camera: it scales to about 6× and passes through the lens with blur (1.8–2.35 s, about 16 f) |
| 2.3–5.5 | Satellite map, top-down, less tilt | About 25 cartoon arms holding ballots, standing on the US | Slow push | Arms grow up from the map (stagger about 1 f). The words "Congressmen", "Senators" and "Governors" write on in white handwriting and drift up | "in the midterms", "choosing", "congressmen", "senators", "and governors" | — |
| 5.2–5.5 | — | — | — | A yellow hand-drawn ellipse (about 4 px) draws around the three words (9 f), double-stroke end | "You've probably" | Background defocus and darken |
| 5.5–8.6 | Photo overlay on a blurred map | 3 white-bordered photo cards (TV-drama stills of men in suits at podiums) | Background map blurred (Gaussian, about 8 px) and dimmed about 20% | Cards fly in from the bottom-right, one after another (5.55–6.0, about 4 f each, with motion blur). Final tilt between about -6° and +8°. Each covers about 40–55% of frame width. Thick white border (about 3% of card width), soft shadow, slow parallax drift | "heard these titles", "in movies", "a hundred times" | Cards drop down off-screen with motion blur (8.3–8.6, 9 f), staggered |
| 8.6–10.7 | Satellite map | Hands plus the circled words | Slow push | Three white hand-drawn "?" (about 10% of frame height) pop in with a bounce (8.2–8.5). Each word is highlighted yellow with an underline swipe left→right (9.0–9.7) | "But do you", "really know", "what each one does" | Dots fly in from the camera |
| 10.7–13.5 | Infographic on a 3D map card | Two hemicycles: Senate (small, top) and House (large), red / white / blue dots | The map card tilts back (top edge visible). Ease-out settle until about 11.7 | Seats fly in from in front of the lens: oversized blurred dots shrink into place (10.73–11.0, 8 f). Labels "SENATE" and "HOUSE" in white heavy caps. Thin white arc outline | "And how are", "the House and Senate", "different", "Let's break it down" | Whip pan right (13.4–13.5, 3 f), then a heavily blurred zoom landing |
| 13.6–15.6 | Close oblique satellite / 3D city | The White House grounds | Focus pull from very blurred to sharp (13.6–13.8, 6 f), slight push | A white chunky arrow (about 8% of width, drop shadow) points at the building and bobs. A cutout illustration of the White House rises out of the ground: a dark silhouette first, then full colour (14.7–14.9). Label "WHITE HOUSE" | "Look", "this", "is the White House" | Fast zoom-out (15.7–16.1, about 12 f, ease-in-out) |
| 15.6–19.5 | Satellite, city scale | Washington, D.C. | Pull-out, then slow drift | Serif title "Washington, D.C." flies in from the camera (about 4× → 1×, 16.2–16.6). A blue translucent DC diamond polygon (about #5d82c8, 45%) with a white 2 px outline grows from its bottom vertex (16.5–16.7). A photo strip of 4 presidents (cards with white borders) pops above the White House cutout. The arrow returns | "It's located", "in Washington", "D.C.", "and this", "is where the president", "works" | Pan |
| 19.5–22.2 | Satellite, city | The Capitol | Pan and drift | A dark silhouette of the Capitol with a white arrow, which turns into a cutout illustration of the dome plus the House chamber interior on a shield-shaped plinth. Label "CONGRESS" | "Just nearby", "is the Capitol", "where Congress", "meets" | Ink-blot reveal to the blueprint (22.2–22.6, about 12 f) from the frame centre outward |
| 22.6–36.4 | Infographic: blueprint | Org chart: White House → Congress → House / Senate | Camera tracks down the chart as it grows (ease-in-out pans about every 2–3 s) | Connector lines draw: vertical first, then a bracket growing outward from the centre (23.2–23.7). Orange boxes slide in and their text types per letter. People icons pop with small white "poof" particles, row by row. A yellow counter counts up 0→435 over about 1.1 s (25.7–26.8, ease-out). The same for 100. Handwritten yellow "Congressmen" with a curved arrow. A yellow hand-drawn ellipse circles both chambers, then only the House icons turn yellow | "has two chambers" … "of the House", "To see how this works" | Whip pan left with horizontal motion blur (36.4–36.55, 4 f) |
| 36.55–43.5 | Satellite | New York (orange-brown fill), then a diagonal split with Wyoming | Slow push | NY fill #b8740a at about 70% with an inner shadow. Serif label "New York" types/tracks in. The split divider (white, about 5 px, about 70° diagonal) slides in (37.6–38.0), Wyoming appears on the right half (red fill, square). Population pills with a 3-person icon. The counter rolls (4,785,875 → 20,000,000; 140,885 → 588,753) | "the states of New York", "and Wyoming", "as examples", "Based", "on its population", "each state", "gets a certain number", "of congressional districts" | The divider slides right, giving NY the full screen |
| 43.5–50.0 | Satellite, split | NY districts (white outlines), then Wyoming | Push-in on NY. The split then moves left for Wyoming (46) and back | District numbers 1–25 pop in white bold. "26" scale-pops in big yellow with a slight rotation overshoot (44.6–44.8). Wyoming gets a big yellow "1" | "So", "New York", "has 26 districts", "all", "of Wyoming", "with its small population", "has just one" | The divider wipes out to the right (49.9–50.2) |
| 50.0–53.0 | Satellite, district | NY: crowds pop into each district | Fast push-in with 3D tilt into one district (51.0–51.5, about 15 f) | White pictogram crowds pop into each district (staggered). Then 7 white podium icons (candidates) | "And the residents", "of each district", "elect one", "representative" | — |
| 53.0–60.0 | Satellite, tilted 3D | Podiums with party flags | Pull-back (54.4–54.8), then hold, then push-in with depth of field (57.8–58.2) | Flags on wooden poles (colourful party logos) pop up and wave. Five drop away, leaving 2 large waving flags (blue with a donkey, red with an elephant). Handwritten "Democrats" and "Republicans" with curved arrows | "from any political party", "Although", "there are dozens", "of political parties", "in the U.S.", "the main competition", "is between two", "the Democrats", "and the Republicans" | Pull-out |
| 60.0–62.2 | Satellite, state | NY with "winner" icons (arms up) | Pull-out | 9 winner pictograms with arms raised | "As a result", "the winner", "from each district" | A blueprint panel slides in from the right (62.2–62.5, 8 f, ease-out) |
| 62.2–64.4 | Split: satellite plus blueprint strip | Winners hop from the map into the House grid on the panel (arc paths, staggered, about 0.8 s) | Pan | — | "goes to the House", "of Representatives", "and there are" | The panel slides out right and the camera pulls out |
| 64.4–67.5 | Satellite, continent | All 435 districts (white outline mesh, pale-blue tint) | Pull-out from NY to North America (64.5–65.3, about 24 f, ease-out) | "435" flies in from the left (big yellow, about 25% of width) and settles above the US | "435", "such districts", "across the country", "So the number" | Whip to the blueprint: a horizontal smear (67.5–67.7, 6 f). "435" stays in screen space and flies into its slot in the chart (hero carry-over) |
| 67.7–82.2 | Blueprint org chart | House branch: 435 → 26 (NY silhouette) and 1 (Wyoming square) | Pans down and up as the chart grows | Handwritten "every 2 years" with a curved arrow. Small "every 2 years" letter-spaced write-on. Split branch lines draw. A white hand-drawn ellipse circles the 26/1 comparison (77–79). The Senate box plus 100 icons appear | "every two years" … "a second chamber", "was created", "the Senate" | Vertical radial zoom-smear (82.0–82.3, 9 f), then a hard cut |
| 82.37–87.4 | Satellite, close, then continent | US states | Rapid zoom-out from an extreme close of blurred state borders (82.4–83.0, about 18 f, strong ease-out) | States fill orange (#e88a10) one at a time, west → east (83.3–84.5). Then pairs of pictograms pop on each state (100) | "Here", "the residents of each", "of the 50 states", "regardless of population", "elect two senators" | A blueprint panel slides in from the left |
| 87.4–89.5 | Split: blueprint panel left plus map | Senators march from the map into the Senate box on the panel | The panel slides in from the left (87.5–87.8) | Icons converge in a line and slide left into the Senate box | "who then go", "to the Senate", "That's why" | Panel expands |
| 89.5–96.0 | Blueprint | Senate branch | Pan | "100" counter. Handwritten "6 years" and "2 years" with curved arrows. An equation types in: "100 / 3 = 35" (yellow) | "there are exactly", "100 of them", "Senators are elected", "for six years", "but every two years", "about a third of the seats", "are up for election" | Pan and zoom-out |
| 96.0–102.0 | Blueprint | Whole chart plus a document asset | Zoom-out (96.6–97.0) | A "FEDERAL LAW" parchment (illustrated, curled corner, gold seal) drops in with a rotation wobble. Two dark checkboxes pop in (97.4–97.8), then green ticks draw in with a neon-green outer glow (98.0–98.6). The chamber boxes flash yellow. The paper flies to the White House and a fountain pen signs it (100.4–101.7) | "To pass a federal law", "approval from", "both chambers", "of Congress", "is usually needed", "and then", "the president's signature" | Elements shrink out |
| 102.0–108.5 | Blueprint | GOVERNORS box (orange) plus icons, linked to the chart with red-X connectors | Pan left, then pull-out | Handwritten yellow "heads of their states". Red "×" marks on the connectors (no hierarchy link) | "But then", "who are the governors", "They're the heads", "of their states" | Pan down |
| 108.5–113.9 | Blueprint | The hemicycle again (white seats) | Pan down | Seats colour in red from the left and blue from the right. Red and blue count tags tick up (Senate 33/47; House 143/202 → 222/313) | (no captions; the voice continues) | File ends mid-animation |

### C. Map rendering style

- **Same basemap family as video A.** Satellite imagery with bathymetry. Saturated but slightly cooler and more cyan in the oceans, flat Mercator.
- **New in B: the 3D map card.** In the opening and the hemicycle shots, the whole map is a flat layer tilted back in 3D. You can see the top edge of the plane (a white line plus a dark-blue void beyond it), which gives a "diorama/tabletop" feel. Shallow depth of field blurs the map behind sharp text.
- **City scale.** Close oblique 3D-ish aerial imagery (Google-Earth-style photogrammetry) for the White House and the D.C. district.
- **State and district borders.** White lines, 1–2 px, sometimes extruded and tilted in 3D (the district close-up at 51 s).
- **Region fills.** New York is mustard/ochre (#b8740a at about 70%, with an inner shadow and a lighter edge). Wyoming is crimson/salmon (#c0503a, about 70%) with a white thin border and a bevel that looks like a "raised tile". The US mesh of 435 districts is a pale cyan tint with a white mesh.
- **Blueprint stage** (the dominant B-roll):
  - Radial gradient from #0a62b4 in the centre to #023a74 at the corners. Top band about #034387.
  - Grid: a minor cell about 45 px and a major cell about 180 px, with lines a few % lighter.
  - A soft spotlight vignette.

### D. Highlight and annotation techniques

- **Yellow hand-drawn ellipse.** Marker style, about 4 px, overlapping ends. Draws itself in about 9 f.
- **White hand-drawn ellipse.** Same treatment, used on the blueprint.
- **Yellow highlight on words** with a scribbled underline wiped left→right.
- **Curved hand-drawn arrows**, paired with handwritten labels.
- **White chunky arrow.** A solid 3D-ish block arrow with a drop shadow. It bobs (about 6 px of travel over about 0.5 s).
- **Polygon area.** The D.C. diamond: blue at about 45% with a white outline, grown from a vertex.
- **Diagonal split screen.** A white divider of about 5 px at a steep angle, used for the A-versus-B comparison (NY versus Wyoming). Each side is its own camera.
- **Sliding blueprint panels.** A vertical strip, about 30–55% of the width, slides over the map from one side to bridge map ↔ chart. Pictograms travel across the seam.
- **Counters.** Big numbers count up with ease-out; the population pills roll their digits.
- **Seat hemicycles.** Dots in red (#c8102e-ish), white and blue (#1e90ff-ish). Count tags are a red box and a blue box with a white bold number.
- **Checkmarks.** A dark teal box (#005347) with a white border. A green tick (#01ca35) draws in with a heavy neon outer glow, a slight rotation and an overshoot.
- **Red "×".** Small red crosses on connector lines.
- **Sequential fill.** States fill one at a time west → east (a stagger wave of about 1 f per state).

### E. Characters and assets

- **Cartoon arms with ballots.** Flat vector, salmon/peach skin (#e8a088), a simple cuff, a white paper slip with a tiny printed grid. They stand upright on the map like billboards and grow up from the base. Each is about 5–8% of frame height.
- **White person pictograms.** Flat icons in several poses: standing, arms-up "winner", behind a podium (candidate). They pop in with a small white spark/"poof" burst of 3–4 tiny strokes, and travel along arcs between panels.
- **Photo cutout stickers.**
  - The White House and the Capitol as photo-real cutouts on plinths. The Capitol's base merges into a photo of the House chamber interior.
  - Each has a thin white sticker border, a soft drop shadow, and a heavy white caps label below.
  - A strip of 4 portrait cards (recent presidents) sits behind the White House. Each card has a white border and a slight tilt, and the latest one is in colour while the older three are greyscale.
- **TV/film stills** of actors playing politicians, as polaroid-like cards (a thick white border, tilted, stacked).
- **Party flags** on wooden poles with waving cloth: 7 logos (donkey, elephant and minor parties).
- **The "FEDERAL LAW" document** (parchment, an eagle seal at the top, a gold wax seal) and a **fountain pen** that animates a signature.
- **Hand-drawn white "?" glyphs.**

All of these are 2.5D: flat layers with drop shadows, positioned in 3D only through the camera. There are no rigged characters and no walk cycles. Motion is limited to pops, slides, arc travel and gentle bobbing.

### F. Typography

- **Captions.** Identical to video A: Roboto-like Medium, about 29 px, white at about 90% with a soft shadow, centred at y ≈ 71.5%, 1–5 words per chunk, about a 3 f fade-in. They sometimes collide with graphics. On the blueprint they sit over the grid with no background.
- **Serif place and date titles.** Used for "NOVEMBER 3", "Washington, D.C.", "New York" and "Wyoming".
  - Font: a classical old-style serif, similar to Palatino, Book Antiqua or Libre Baskerville.
  - Colour: white with a soft dark shadow. An accent glyph can be yellow (#f5e400, the "3").
  - Placement: in perspective on the map plane.
  - Size: about 5–9% of frame height for hero titles, about 3% for state labels.
  - Animation: slide in with motion blur, fly through the camera to exit, or letter-tracking type-on.
- **Handwritten annotations.** Used for "Senators", "Congressmen", "Governors", "every 2 years", "6 years", "Democrats", "Republicans" and "heads of their states".
  - Font: a casual marker hand-lettering font, similar to Kalam Bold or Caveat Brush. Slanted about -10° to -15° along the baseline.
  - Colour: white or yellow #f5e400.
  - Usually paired with a hand-drawn curved arrow.
  - Animation: progressive left→right write-on, about 2 letters per frame.
- **Org-chart labels.**
  - "WHITE HOUSE" and "CONGRESS": a heavy, slightly condensed sans in caps (Roboto Black or Montserrat ExtraBold), white with a dark shadow, about 3.5% of frame height.
  - Orange boxes: #e87800 with white heavy caps, 1–2 lines, about 2.5% text height. Hard drop shadow. The text types in per letter after the box slides in.
- **Big numbers.** "435", "100", "26", "1", "100/3=35" in yellow #f3d100, Roboto Black or Montserrat Black, about 7–10% of frame height, with a dark drop shadow. They count up or scale-pop with overshoot.

### G. Transitions (catalogue)

| Time | Type | Frame detail |
|---|---|---|
| 0.0–0.4 | Title slide-in with motion blur | The video starts mid-motion, with no fade from black |
| 1.8–2.35 | Fly-through text exit | The title scales up about 6× toward the lens with blur (16 f) and reveals the next beat |
| 5.2–5.6 | Background defocus plus darken | Prepares for a photo overlay |
| 5.55–6.0 / 8.3–8.6 | Card fly-in / drop-out | Motion blur on each card, staggered 3–4 f |
| 10.73–11.0 | Fly-in from the lens | Hemicycle dots arrive oversized and blurred |
| 13.4–13.8 | Whip pan right, then a blurred landing that racks to focus | 3 f whip plus 6 f focus pull |
| 15.7–16.1 | Fast ease-in-out zoom-out | — |
| 22.2–22.6 | Ink-blot / organic mask reveal | The blueprint grows from the centre with ragged noise edges (12 f). The icons stay on top and then glide into the chart layout |
| 36.4–36.55 | Whip pan (horizontal smear) | Blueprint → map, 4 f |
| 37.6–38.0 / 49.9–50.2 | Diagonal split slide | — |
| 51.0–51.5 | Aggressive 3D push-in | Into a district |
| 57.8–58.2 | Push-in with depth of field | Rack focus to the flags |
| 62.2–62.5 / 87.5–87.8 | Side-panel slide | Blueprint strip over the map |
| 64.5–65.3 | Ease-out pull-out | State → continent |
| 67.5–67.7 | Whip smear | Map → blueprint, with a persistent hero number carried across |
| 82.0–82.37 | Radial/vertical zoom smear, hard cut | Lands on an extreme-close blurred map that zooms out (82.37–83.0) |
| 96.6–97.0, 102.4–102.7, 106.8–108.5 | Graphic-only beats | Re-frames and graphic pops; no transition effect |

### H. Pacing

- **Shots.** About 23 distinct set-ups in 114 s, an average of about 5 s. 1 hard cut.
- **Camera.** It re-frames every 2–3 s, even on the blueprint, where it pans along the chart.
- **Visual beats.** About 10–14 per 10 s; the blueprint counters and pops are especially dense. Something new pops in about every 0.7–1.0 s.
- **Captions.** About 115 chunks in 104.5 s, about 1.1 per second. Narration runs at about 193 wpm.
- **Set-pieces** (photo cards, hemicycle, White House, ink blot, split screen, flags, panels, checks, pen) arrive about every 6–10 s.

### I. Audio (both videos)

- **Loudness.** Both are mastered to -14.1 LUFS integrated with a tiny loudness range (LRA 1.4 LU in A, 2.2 LU in B). Speech is heavily compressed and limited, and the voice is up-front and dry.
- **Voiceover.** One fast narrator at about 180–195 wpm, with almost no pauses. Only 2 (A) and 4 (B) gaps of 0.25 s or more fall below -35 dB, and they all occur in the first 16 s, right after a hook line.
- **Music.** In quiet frames there is a constant tonal floor about 20 dB below the voice. Its spectral peaks sit exactly at 55, 110, 220 and 440 Hz (A1–A4) in both videos, which indicates a soft sustained ambient pad/drone rooted in A. There is no detectable beat: low-band onset autocorrelation strength is about 0.03. So the bed is atmospheric, not rhythmic, and it is mixed very low. During the first 15–20 s the gaps drop to near digital silence (about -60 dB), so the bed is either absent or ducked at the start and is consistently present after about 20 s.
- **SFX.** I checked the high-frequency energy ratio at every transition (whips, zoom blurs, pops, ticks). It is no different from random speech windows, where sibilants give the same spikes. If there are whoosh or pop SFX, they are subtle and buried under the voice; there are no prominent SFX hits.
- **Ending.** No outro music sting. Video A ends right after "now you know". Video B's audio runs to 113.9 s and fades out over the last frames, mid-thought.

---

## Cross-cutting patterns (style rules for an engine in this genre)

**1. One continuous world-camera.**
- Treat the whole video as one big flat satellite map (Mercator) with a virtual 2D/2.5D camera.
- Avoid cuts. Hard cuts are rare (0–2 per 100 s) and are always hidden inside a motion blur.
- The camera never rests: a slow drift of 1–3% scale per second runs at all times, with a re-frame every 2–3 s.
- Use ease-out (cubic or quart) on most moves and ease-in-out for long zooms.

**2. Fast transitions in a fixed menu.**
- Radial zoom-blur, whip-pan smear (3–4 f of blur), fly-through text, circular iris, organic ink-blot/noise dissolve, diagonal split-screen wipe, sliding side panel, rack-focus defocus.
- Blur frames last 3–6 f. The landing takes 8–15 f of ease-out.

**3. Two stages.**
- **(a) Satellite map.** Saturated, dark teal bathymetric ocean (#094759), white ice, lifted land, subtle vignette, thin borders shown only up close.
- **(b) Blueprint infographic.** Radial blue gradient (#0a62b4 → #023a74), two-scale grid, soft vignette.
- Elements carry across between stages: a continent cutout, the "435" number, pictograms walking across the seam.

**4. The region reveal recipe.**
1. Optional glow-sweep or hand-drawn circle to say "here".
2. A 100% white flash (about 3 f).
3. A crossfade to a semi-opaque (70–85%) saturated fill over 12–15 f, with an inner glow, a brighter 2–3 px outline and optional diagonal hatching.
4. A scale-pop tag in the darker region colour.
5. Child items (countries) repeat the flash → fill, with type-on names.

**5. Colour-coding is semantic and persistent.**
- Each region keeps its colour for the whole video.
- A summary map with all colours plus tags with leader lines is the final payoff frame.
- Palette (A): green #4f8a1f, red #c84821, yellow #dac747, cyan #24adc2, royal blue #105096, orange #f0a033. Accent yellow #f5e400 for emphasised text and numbers. Orange #e87800 for category boxes.

**6. Typography system.**
- **Captions.** Roboto-Medium-like, about 29 px, white, soft shadow, centred at y ≈ 71.5%. Chunks of 1–5 words, about 1 per second. Quick fade-in, no karaoke, never moves. They always mirror the voiceover word for word.
- **Hero titles.** Either heavy white sans with a hard drop shadow (geography) or a classical serif in perspective (places and dates).
- **Hand-lettering** in white or yellow with curved arrows for "human" asides.
- **Heavy yellow numerals** for stats, with count-up or per-character build.
- **Labels** type on letter by letter.

**7. Motion grammar for overlays.**
- Scale-pop with overshoot (about 4–6 f) for icons, tags and numbers.
- Write-on for strokes (circles, arrows, lines, strike-throughs, ticks), 6–9 f.
- Per-character type-on for labels.
- Staggered spawning (1 f per item) for crowds and fills.
- Exits: shrink-to-point, fly-toward-camera, or slide off with motion blur.
- Anchored overlays (eyes, arrows, tags) move with the map.

**8. Asset style.**
- Flat vector pictograms (white people, arms with ballots), simple cartoon features (googly eyes, "?").
- Photo-real cutout "stickers" with a thin white border and drop shadow (landmarks, flags, documents, portrait cards).
- Polaroid-style photo cards for pop-culture references.
- No rigged characters. Life comes from pops, bobs, waves and travel arcs.

**9. Narrative template.**
- Hook within 1–3 s: a title word or date, plus a "But do you know…?" question.
- A rapid teaser montage of the sub-topics (3–7 s).
- "Let's figure out / Let's break it down."
- A context stat.
- A sequential walkthrough (one unit every 8–12 s, each with a twist fact).
- A surprising payoff ("77%", "Egypt is in Africa", "Wyoming gets 1").
- A summary visual and a minimal close ("So now you know"). No CTA, no logo; endings are loop-friendly.

**10. Density and pacing.**
- About 100–115 caption chunks and about 180–195 wpm in 100–115 s.
- 10–14 visual events per 10 s, a set-piece every 6–15 s, an average "shot" of about 5 s.

**11. Audio.**
- A single fast, dry voiceover mastered to -14 LUFS.
- A barely audible ambient pad (about 20 dB under the voice), no beat-driven editing, no prominent SFX.
- Visual beats are timed to the voiceover words: each named entity appears on the frame its word is spoken, so the cut points come from word-level timestamps.