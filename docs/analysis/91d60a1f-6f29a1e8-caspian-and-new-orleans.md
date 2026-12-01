
# Frame-level analysis: videos 91d60a1f and 6f29a1e8

Format of both videos: 720x1280, 30 fps, H.264 video with AAC stereo audio at 44.1 kHz and about 70 kbps. 91d60a1f runs 72.8 s and 6f29a1e8 runs 92.7 s.

How this was measured:
- I read every 1 fps contact sheet.
- I built caption-band strips at 2.5–4 fps for both videos.
- I drilled about 48 windows at 10–20 fps, saved as 6x4 tiles in `frames/<id>/drill/`.
- I extracted full-resolution frames into `frames/<id>/full/`.
- For audio I ran ebur128 loudness, silencedetect, banded RMS at 50 ms and 250 ms windows, and spectrograms.

Conventions:
- All times are video time in seconds.
- "f" means frames at 30 fps.
- Colours are hex values sampled as a 5x5 average from decoded frames. Expect about ±10 per channel of compression error.
- Caption timestamps are onset times from 2.5–4 fps strips, accurate to about ±0.25 s.

All working files are under `/tmp/claude-0/-home-user-Map-animation/efcbf5ef-d7df-55a4-899b-6f7f5044b4ba/scratchpad/`:
- Drill tiles: `frames/91d60a1f/drill/` (d01–d25, plus a spectrogram) and `frames/6f29a1e8/drill/` (e01–e26, plus spectrograms).
- Full-resolution frames: `frames/<id>/full/`.
- Caption strips: `frames/<id>/caps/` (`c_*` at 4 fps, `v_*` at 2.5 fps).
- Helper scripts: `scripts/drill.sh` and `scripts/samp.py`.

---

# VIDEO 1: 91d60a1f, "Why is the Caspian Sea actually a lake?"

## A. Topic and narrative arc

**Narration, reconstructed from the burned-in captions.** Each line is one caption chunk, prefixed with its onset time in seconds.

```
0.0  Why is the Caspian Sea
1.6  actually
2.4  not a sea
3.2  but a lake
4.4  And not just
4.8  any lake
5.6  but the largest
6.0  lake on Earth
6.8  by surface area
8.0  It stretches for about
8.8  750 miles
10.4 and five countries
11.2 share its shores
12.4 Powerful storms here
13.6 bring waves
14.0 as tall as
14.8 a three-story building
16.0 and in places
16.8 it's over
17.2 three thousand
18.0 feet deep
18.8 which is enough
19.6 to cover the world's
20.4 tallest building
21.6 And here's what makes
22.4 it even more confusing
23.2 the water here
24.0 is salty
25.2 It seems to have
25.6 everything a sea
26.4 should have
27.2 except
27.6 one thing
28.2 a natural connection
29.2 to the ocean
30.4 If you look
30.8 at the Black Sea
31.4 it might seem cut off
32.4 too
32.8 But through
33.2 the Bosporus
34.0 and a series of seas
34.8 and straits
35.6 it reaches
36.0 the Mediterranean
37.2 then passes through
38.0 the Strait of Gibraltar
38.8 into the Atlantic Ocean
40.4 The Caspian
40.8 however
41.2 is completely
42.4 landlocked
43.2 which is why
43.6 it's geographically
44.4 classified
45.2 as a lake
46.0 But then
46.4 why is the water here
47.6 salty
48.4 You see
48.8 the Caspian
49.2 was once part
50.0 of a much larger body
51.1 of water
51.5 called
51.9 the Paratethys
52.8 Over millions of years
54.0 the land rose
54.8 water levels changed
56.0 and this huge
56.8 body of water
57.6 split
58.0 into separate basins
58.8 Some of the Caspian's salt
60.0 comes from that
60.8 ancient sea
61.6 while rivers
62.0 continue to bring in more
63.6 And to ancient people
64.4 this huge body
65.2 of salty water
66.0 really seemed
66.8 like a sea
67.6 The name stuck
68.4 which is why
68.8 we still call it
69.6 a sea today
70.4 even though
70.8 geographically
71.6 it's a giant lake   (holds to 72.8, end)
```

**Arc**
- **Hook, 0–3.6 s.** A question immediately contradicted: "Why is the Caspian Sea… actually not a sea." The visual hook is the strike-through on "Sea" and the swap to a yellow "Lake". The video opens mid-motion, already pushing in fast from Eurasia to the Caspian.
- **Credentials, 3.6–21.6 s.** Superlatives and scale comparisons: largest lake, 750 miles, 5 countries, waves the height of a 3-storey building, deeper than the Burj Khalifa is tall.
- **Complication, 21.6–30 s.** "Even more confusing: salty… everything a sea has except one thing."
- **Comparison detour, 30–40.4 s.** The Black Sea seems cut off too, but a route traces Bosporus → Mediterranean → Gibraltar → Atlantic.
- **Answer, 40.4–46 s.** It is landlocked, so it is a lake.
- **Second question and payoff, 46–68 s.** Why salty? The ancient Paratethys sea, the basin split, rivers still adding salt, and ancient people thinking it was a sea.
- **Button ending, 68–72.8 s.** "The name stuck… geographically it's a giant lake." The final frame shows the "Caspian Sea" label with a yellow "LAKE" and an arrow above it, a visual rhyme with the opening.
- There is no call to action, no logo and no outro card, which makes the video loop-friendly.

## B. Shot list and timeline

Hard cuts detected by ffmpeg: 15.27 (a lightning flash), 42.43 (a red "landlocked" overlay snapping on), and 68.6 (giant text sweeping in). Everything else is one continuous virtual camera over a single flat satellite basemap, plus one 3D cross-section excursion.

| Time | Scene | On screen | Camera | Overlays and graphics | Captions | Into next |
|---|---|---|---|---|---|---|
| 0.0–1.6 | Satellite, flat | Eurasia and Africa. The Caspian is already tinted brighter blue with a white rim glow | Fast push-in, about 3.5x in 1.5 s with ease-out. Most of the travel happens by 0.8 s, then it decelerates | A "Caspian Sea" label at the lake centre grows faster than the map: tiny at 0.0, about 45% of frame width at 1.4 | Why is the Caspian Sea | Continuous |
| 1.6–3.2 | Satellite | The Caspian fills the middle 40% of the frame | Slow drift-in, about 2%/s | A strike line draws left to right over "Sea" in about 6 f (2.43–2.63). It is a white bar with a red glow; "Sea" tints pink-red (about #E8A0A8) with a red halo | actually / not a sea | — |
| 3.2–3.8 | Satellite | — | Drift | The struck "Sea" disintegrates into fragments (3.3–3.4). A yellow "Lake" (#F6EA1E) grows from a small blob inside the water: starts 3.37, full size 3.6 (about 7 f, slight overshoot) | but a lake | — |
| 3.8–5.4 | Satellite | The Caspian, label now "Caspian Lake" | Slow drift | Hold | And not just / any lake | Continuous zoom-out |
| 5.4–6.7 | Satellite, continent | Eurasia and Africa | Fast zoom-out, about 4x in 0.8 s, ease-in-out, slight rotation | Hundreds of small lakes light up glowing cyan (#9EE6FF with bloom) across Eurasia and Africa (5.5–6.2), illustrating "any lake". A yellow "LARGEST" enters from above at huge scale (letters about 30% of frame height, starting off-screen top), shrinks and settles at 6.4–6.8 (about 10 f) with a slight skew. A white "lake" follows, letter-staggered, its wide tracking compressing. A hand-drawn white curved arrow draws from the label to the Caspian, and the Caspian flashes a yellow-white glow pulse (6.3–6.9) | but the largest / lake on Earth | — |
| 6.7–8.4 | Continent | — | Very slow drift | The glowing lakes fade. "by surface area" (white, letter-stagger) appears under "LARGEST lake" (6.9–7.1) | by surface area | Zoom-in |
| 8.4–10.4 | Satellite, regional | The Caspian with the Caucasus, Iran and Arabia | Push-in at 8.7–9.0, about 3x in 10 f. Labels fly past the camera toward the top-right, scaling up as they exit | A white double-headed arrow grows along the Caspian's long axis (9.0–9.6). Two rotated yellow counters tick up on it simultaneously: km from about 512 to 1200 km, and mi from 318 to 745 mi | It stretches for about / 750 miles | — |
| 10.4–12.4 | Regional, political fill | The Caspian and its 5 neighbours | Slow push-in | A whole-frame pale/white wash over 3 f. Countries then fill one after another every 2–3 f in this order: Russia, Azerbaijan, Iran, Turkmenistan, Kazakhstan. Each fill starts pale (about 30% opacity, whitish) and saturates to its final colour over about 15 f. Each label enters with very wide letter-spacing ("R u s s i a") that tightens in about 4 f. Borders are 2 px white. The distance arrow fades out | and five countries / share its shores | Cross-fade |
| 12.4–13.3 | Satellite, lake zoom | The middle and south Caspian | Push-in with slight rotation. The grade darkens toward a stormy dark navy-blue and the land desaturates | The fills cross-fade out over about 9 f (12.6–12.9). Diagonal white rain streaks start: thin (about 2 px), 60–120 px long, roughly 60°, fast | Powerful storms here / bring waves | — |
| 13.3–16.2 | Storm scene on the map | A dark lake surface with a water-ripple texture | Very slow drift, with periodic flash frames (the whole frame brightened about 30% for 1–2 f) | A cartoon breaking wave pops from 0 at 13.3 to full size at 13.7 (about 12 f, ease-out). It is a Hokusai-like curl in flat vector with a navy-to-cyan gradient and white foam, about 30% of frame width. A red cartoon 3-storey building (flat vector, rose-red #D84050, white windows) pops in to its right at 14.6. A yellow "32 ft" height label sits on a thin white bracket. The hard cut at 15.27 is a lightning flash | as tall as / a three-story building | 3D tilt |
| 16.2–16.6 | Satellite to 3D | — | The wave and building shrink to 0 in about 4 f (16.25–16.35). The camera then pitches from top-down to the horizon in about 10 f, and the water surface becomes a cut-away | — | and in places | Morph into cross-section |
| 16.6–21.8 | Infographic cross-section | A pale periwinkle sky (#A9C3EE to #C5D6F5). A deep V-shaped basin whose water is layered in blue bands that darken with depth (#4C88C0, #3E74A6, #2F5F88). Brown-khaki earth (#8F7A57) with thin dark hand-drawn crack lines | Static, then a push-in at 19.2–19.8 | A white vertical depth line drops from a surface dot. Its counter rolls from "0 ft (0 m)" to "3,363 ft (1,025 m)" over about 1.4 s, with ft in yellow and m in white. A white Burj Khalifa silhouette rises from the basin floor (19.6–19.9), labelled "Burj Khalifa" in white over "2,717 ft" in yellow | it's over / three thousand / feet deep / which is enough / to cover the world's / tallest building | Zoom-blur |
| 21.8–22.8 | Cross-section to satellite | — | Fast pull-back as the horizon tips up. Radial zoom blur and streaks at 22.5–22.75 (about 6 f) | — | And here's what makes | Whip into top-down water |
| 22.8–25.0 | Satellite, Caspian close-up | The Caspian water shown as a flat light-blue texture (#5BA8D0) | Zoom-out from the water surface, about 3x to 1x in 0.5 s, ease-out | A glossy white salt shaker slides in from the top-right (23.0–23.2) and shakes, with tiny grains falling. It is a semi-3D cartoon tilted about 30° | it even more confusing / the water here / is salty | — |
| 25.0–27.4 | Satellite, regional | — | Slow zoom-out | Four circular icon badges pop in around the lake. Each scales from 0 with overshoot over about 8 f, staggered about 3 f apart. In order: green #5E8A4A "big area" (wavy-water blob with outward arrows), navy #3E5C8C "waves", teal #2F6F8C "depth" (a basin with a double arrow), ochre #A8902C "salt" (shaker with waves). Each has a white 3 px ring, a white line icon and a soft drop shadow, and is about 13% of frame width | It seems to have / everything a sea / should have / except | — |
| 27.4–30.2 | Continent | Eurasia and Africa | Zoom-out, about 3x in 0.8 s | The badges shrink away. Four white dashed lines (dash about 8 px) shoot from the Caspian toward the ocean (N, W, SE and S), each ending in a white dot. A red circle with a white X and a red glow pops at the middle of each line. A red radial glow wash (#E04040 at about 40%) blooms over Asia | one thing / a natural connection / to the ocean | — |
| 30.2–32.6 | Continent to Europe | Europe and the Middle East | Zoom-in to the Black Sea, 0.4 s | The dashed lines retract. The Black Sea fills a saturated #1E90E8 with a cyan "Black Sea" label. A yellow hand-drawn ellipse (about 4 px stroke, ends slightly overshooting) draws clockwise in about 10 f (30.4–30.75), then undraws in about 8 f (31.7–32.0) | If you look / at the Black Sea / it might seem cut off / too | Push-in |
| 32.6–34.4 | Satellite, Turkey | The Black Sea and Anatolia | Push-in, about 3x in 0.8 s. The Black Sea label grows huge and crops off the right edge | The Black Sea's white glow rim pulses. A small white "Bosporus" label with a red dot pin appears. A glowing cyan pulse (#7FE8FF with heavy bloom) travels from the Bosporus into the Sea of Marmara (33.4–33.9) | But through / the Bosporus | — |
| 34.4–40.4 | Satellite, route | Aegean → Mediterranean → Atlantic | Continuous zoom-out panning west with a slight perspective tilt (about 20°; labels lie in the map plane) | A glowing cyan route line with a moving arrowhead (white-hot core, cyan bloom) draws through the Aegean (34.4–35.2). A big in-plane "Mediterranean Sea" label sweeps in under perspective from the bottom (35.0–35.9) and the Mediterranean fills cyan. The line continues west; "Strait of Gibraltar" pops at 37.8; the line exits into the Atlantic with "Atlantic Ocean" (two lines, cyan-white) at 38.6. It ends zoomed out to Greenland, Europe and Africa | and a series of seas / and straits / it reaches / the Mediterranean / then passes through / the Strait of Gibraltar / into the Atlantic Ocean | Zoom back |
| 40.4–42.4 | Satellite | Eurasia → the Caspian | Fast push-in to the Caspian, 0.5 s | A glossy yellow cartoon padlock with a grey shackle, initially open, pops in over the lake at 41.65. It grows to about 25% of frame width by 41.9, and the shackle slams shut at about 42.2 | The Caspian / however / is completely | Hard flash |
| 42.43–43.6 | Red alert overlay | The same map tinted dark crimson (#5A0C0C to #8A1010) with a vignette | Static | The Caspian gets a neon red-pink outline (#FF4060, 3 px plus about 15 px bloom) and a blue-violet fill (#5A6AD0). The padlock stays on top | landlocked / which is why | Red cross-fades out over about 6 f |
| 43.6–46.0 | Satellite | The Caspian region | Slow zoom-out | A soft pink glow rim stays on the Caspian. A hand-drawn white arrow draws in (45.0). A yellow "LAKE" appears letter by letter (45.25–45.6, about 2 f per letter); each letter pops with random rotation jitter and overshoot, then straightens | it's geographically / classified / as a lake | — |
| 46.0–48.4 | Satellite | — | Push-in, about 2x | "LAKE" shrinks and drains into the lake (46.3–46.6). The ochre salt badge pops at the centre (46.8–47.0). Six white hand-drawn "?" marks burst outward around it, each scaling up from the centre with its own rotation | But then / why is the water here / salty | Zoom-out |
| 48.4–52.8 | Satellite, continent | Europe, Asia and Africa | Zoom-out, about 4x over 1 s | An italic white "Paratethys" types on letter by letter (50.7–51.1) with a curved white arrow. The ancient sea fades in at 51.1–51.2 as a pale glowing cyan-white body (#BFEAF5, inner glow, soft edges) spanning Europe to Central Asia | You see / the Caspian / was once part / of a much larger body / of water / called / the Paratethys | — |
| 52.8–59.0 | Continent | — | Slow push-in | Over about 4 s the Paratethys shape morphs: it shrinks and erodes into blotchy fragments, as if evaporating. Edges are noisy and dithered. It breaks into separate basins: the Black Sea, the Caspian and the Aral | Over millions of years / the land rose / water levels changed / and this huge / body of water / split / into separate basins | Zoom-in |
| 59.0–63.6 | Satellite, Caspian close-up | The Caspian | Push-in, then a slight zoom-out | About 25 white cubes (salt crystals, small isometric boxes about 12 px across) are scattered across the lake. Blue river lines (#2E8FE0, 3 px) draw in from the frame edges toward the lake (61.5–62.3), each carrying a white cube at its head | Some of the Caspian's salt / comes from that / ancient sea / while rivers / continue to bring in more | — |
| 63.6–64.6 | Satellite | — | The rivers and cubes fade over 6 f, then a fast push-in to the eastern shore (64.1–64.6, about 3x) | — | And to ancient people | — |
| 64.6–68.4 | Satellite, shore close-up | A beige shoreline and blue water | Slow push-in | About 8 cartoon ancient beach-goers pop in, staggered (64.8–65.3): leopard-print tunics, headbands, inflatable rings, deck chairs, spears and shields. Each figure is about 6–8% of frame height | this huge body / of salty water / really seemed / like a sea / The name stuck | Zoom-out |
| 68.4–70.4 | Satellite | The Caspian region | Fast zoom-out (68.5–69.0); the figures shrink with the map | A huge white "Caspian Sea" with a blue glow sweeps in from the right at giant scale, crossing the frame in about 8 f (68.73–69.0, detected as a cut). It settles to normal label size over the lake by 69.2 | which is why / we still call it / a sea today | — |
| 70.4–72.8 | Satellite | — | Very slow drift | A hand-drawn white arrow and a yellow "LAKE" (letter-pop) appear above the "Caspian Sea" label (70.7–71.0) | even though / geographically / it's a giant lake | End |

## C. Map rendering style

- **Basemap.** A single cloud-free, true-colour satellite mosaic in the style of Blue Marble or Natural Earth II.
  - **Flat, Mercator-like projection.** It is never shown as a globe.
  - **No built-in labels.** Borders, labels and roads never appear except as added overlays.
  - **Bathymetry is visible.** Continental shelves are lighter teal; the deep ocean is dark petrol.

- **Colour grade.** Moderately saturated and slightly warm.

  | Surface | Colour |
  |---|---|
  | Deep ocean | #0C3C4F to #205667 |
  | Shelf and shallow water | #2C6D7C to #82B6CA |
  | Desert | #D6B085 / #9E8B61 |
  | Forest and steppe | olive #454B1C to #5A6A30 |
  | Arctic ice | white, about #F0F4F4 |

  Hill-shading is baked into the imagery. There are some mosaic artefacts, such as darker blotches over central Africa.

- **Highlighted water bodies.** Recoloured more saturated and brighter than the basemap (Caspian #227ABB / #2E7694, Black Sea #1E90E8), with a thin white edge and a soft white-to-cyan outer glow.

- **3D treatment.**
  - The map is normally top-down.
  - It tilts about 20–30° during the route sequence (34–37 s). Labels lie in the map plane in perspective.
  - At 16.2 it pitches all the way to the horizon and becomes a side cross-section.

- **Weather and mood grades.**
  - Storm grade: a dark navy multiply, vignette, rain streaks and lightning flashes.
  - Danger grade: a full-frame crimson multiply with a vignette.

- **Not used:** no persistent vignette, no atmosphere glow, no globe limb.

## D. Highlight and annotation techniques

- **Country fills.** Near-opaque (about 85–90%, satellite texture faintly visible) with 2 px white borders. They animate as a pale wash that then saturates. Colours: Russia #C92118, Kazakhstan #98491A, Turkmenistan #F2A825, Iran #5B9D1F, Azerbaijan #2ED5C0.
- **Water highlight.** A brighter recolour plus a white rim glow (about 6 px) and a soft cyan bloom (about 20 px). The danger variant uses a neon red-pink outline with bloom.
- **Ancient-sea area.** A pale cyan-white (#BFEAF5) translucent fill with an inner glow and a ragged, dithered edge. It morphs and erodes over time.
- **Lines.**
  - Distance arrow: white, double-headed, with rotated yellow km and mi counters.
  - Blocked routes: dashed white lines with dot ends and red X-in-circle blockers.
  - Water route: a glowing cyan line that draws on with a white-hot moving head.
  - Rivers: blue 3 px lines that grow in from the frame edges.
- **Hand-drawn marks.**
  - Ellipses: yellow, about 4 px, with tapered, overshooting ends. They draw on in about 10 f and undraw in reverse.
  - Arrows: white and curved, with a tapered stroke and a small head. They draw on in about 6 f.
  - "?" marks: white and chunky.
- **Text annotation.**
  - Map labels: bold geometric sans in white, with a glow tinted to the feature (blue for water) or a soft dark shadow on land.
  - Emphasis words: heavy yellow (#F6EA1E).
  - Cross-out: a white bar with a red glow; the struck word turns pink-red.
- **Measurements.** Rolling counters with the number in yellow and the secondary unit in white, the unit set smaller.
- **Icons.** Flat circular badges with a white ring and a white line icon, popping with overshoot. Alerts are a red circle with a white X and a red glow.

## E. Characters and assets

Everything is illustrated. **There is no stock footage.**

| Asset | Style | Size | Motion |
|---|---|---|---|
| Breaking wave | Flat vector with gradients (navy → cyan, white foam), Hokusai-like curl | About 30% of width | Scales 0→1 in about 12 f, ease-out; exits by scaling to 0 in 4 f |
| 3-storey building | Flat vector cartoon, rose-red brick, white windows | About 12% of width | Pops in with a small overshoot |
| Burj Khalifa | Solid white silhouette | About 30% of frame height | Rises from below |
| Salt shaker | Semi-3D glossy white cartoon, perforated cap | About 15% of width | Slides in from the top-right, tilts and shakes; grains fall |
| Icon badges (4) | Flat circle with a line icon | About 13% of width | Staggered pop with overshoot |
| Padlock | Glossy cartoon, yellow body, grey shackle | About 25% of width at peak | Pops in and grows; the shackle snaps shut |
| Salt cubes | Tiny white isometric cubes | About 12 px | Scattered on the lake; ride the river heads |
| "?" marks | White, chunky, hand-drawn | 5–8% of width | Burst outward with random rotation |
| Ancient people (about 8) | Flat 2D illustration with thin dark outlines: tan skin, leopard-print tunics, red headbands, red and yellow inflatable rings, deck chairs, spears and shields. Comic "cave-people at the beach" tone | 6–8% of height each | Staggered pop-in; static poses; scale with the map |

The figures cast no shadows on the map, while the badges have a soft drop shadow. No character recurs within this video.

## F. Typography

- **Captions.**
  - Font: a neo-grotesque, most likely Roboto Medium/SemiBold or Inter SemiBold.
  - Colour: off-white (about #EEEEEE) with a soft dark drop shadow (about 2 px down, about 4 px blur, about 50% black). No stroke, no box.
  - Size: cap/ascender height about 25 px, so a font size of about 35 px, which is 2.7% of frame height.
  - Position: horizontally centred, with the line centre at **y ≈ 911 px, 71% from the top**. Fixed for the whole video.
  - Chunking: one line only, 1–5 words, about 2.4 words on average. 90 chunks in 72.8 s gives about 0.81 s per chunk, or about 175 words per minute.
  - Animation: each new chunk fades in over about 3–4 f, starting at about 40% opacity and about 3 px low, then settles. The previous chunk is replaced instantly with no fade-out. There is no karaoke or word highlight.
- **Map labels.** A rounded heavy geometric sans (Montserrat ExtraBold, Gilroy Black or Nunito Black class) in white, with a glow in the feature's colour. Sizes run from 3% to 10% of frame width and scale with the camera, sometimes exaggerated.
- **Emphasis words** ("LARGEST", "LAKE", "Lake"). Heavy sans in yellow #F6EA1E, kinetic (see section G).
- **Secondary text** ("lake", "by surface area"). White bold, letter-staggered.
- **Historic names** ("Paratethys"). Italic white, typed on letter by letter.
- **Numbers.** Bold sans: "3,363 ft" in yellow, "(1,025 m)" in white, at roughly a 60/40 size split.

## G. Transitions

| Time | Type | Frame-level detail |
|---|---|---|
| 0.0–1.6 | Cold-open push-in | Starts mid-motion with no fade from black. Strong ease-out, about 3.5x |
| 2.43–2.63 | Strike-through draw | The bar extends left to right in 6 f while "Sea" tints red |
| 3.3–3.6 | Word dissolve and replace | "Sea" crumbles in 3 f; "Lake" grows in over 7 f |
| 5.4–6.8 | Zoom-out plus kinetic type rain | "LARGEST" letters enter from above at about 4x scale, staggered about 1 f per letter, settling in about 10 f with a slight skew |
| 8.5–9.0 | Zoom-in with labels flying past the camera | Labels scale up faster than the map and exit top-right in 5 f |
| 10.4–10.7 | Flash wash, then sequential fills | A white wash for 3 f, then a new fill every 2–3 f |
| 12.6–12.9 | Fill cross-fade plus grade change | A 9 f cross-fade into the dark storm grade |
| 15.27 | Lightning flash | Detected as a cut. A 1–2 f exposure spike |
| 16.25–16.6 | Map → cross-section pitch morph | The camera pitches from top-down to the horizon in about 10 f, and the water plane becomes the side section |
| 22.5–22.8 | Zoom-blur whip | About 6 f of radial blur and smeared streaks from the cross-section back to top-down water, followed by a basemap zoom-out |
| 30.4 / 31.7 | Ellipse draw and undraw | 10 f to draw, 8 f to undraw |
| 34.4–39.4 | Long continuous zoom-out with perspective tilt | About 5 s of camera travel following the route |
| 42.43 | Hard colour flash to red | A full-frame crimson tint switches on in 1 f and fades out over about 6 f at 43.6 |
| 46.3–46.6 | Word shrinks into the map | "LAKE" scales to 0 at the lake's centre |
| 68.73–69.0 | Giant text sweep | "Caspian Sea" enters at about 6x scale from the right and lands as a normal label (detected as a cut) |

## H. Pacing

- About 14 distinct scenes (basemap regions or modes), averaging about 5.2 s each.
- About 22 camera moves, so a new move roughly every 3.3 s. Within each move, a new overlay event arrives every 1–1.5 s.
- About 60 visual events in total, about 8 per 10 s.
- The longest static hold is about 2 s (3.8–5.4 and 70.4–72.8), and even then the camera drifts 1–2%/s.

## I. Audio

- **Loudness.** Integrated −14.1 LUFS with a loudness range of 1.8 LU: heavily compressed and normalised to platform level.
- **Voice-over dominates.** In the gaps between sentences (3.7–4.2 and 12.07–12.43) the level falls to −45 to −53 dBFS RMS. There is no audible continuous music bed, or it sits more than 35 dB under the voice.
- **Possible pad.** A narrow, persistent band around 750 Hz shows in the spectrogram during speech. It is likely part of the voice timbre or a very low pad.
- **Storm ambience.** From 13.5 to 17 s the spectrogram shows broadband noise between 600 and 1300 Hz that continues between words. This reads as storm, wave and rain ambience under the storm scene.
- **Other SFX.** Light SFX probably accompany the pops and whooshes, but they are hard to separate from the voice.
- **Pauses.** Short, 0.3–0.6 s, between sentences.

---

# VIDEO 2: 6f29a1e8, "New Orleans: from prized location to geographic nightmare"

## A. Topic and narrative arc

**Narration, verbatim from the captions.** "drowing" is a typo in the original video.

```
0.0  This American city
1.2  was once
1.6  so valuable
2.8  that the United States
3.6  wanted to buy it
4.4  from Napoleon
5.2  all because of its
6.4  location
7.6  But today
8.0  that same location
9.2  has become
9.6  a geographic
10.8 nightmare
12.0 And that city
12.8 is New Orleans
14.0 Just look at a map
14.4 of North America
15.2 from the early
15.6 19th century
16.8 Here's New Orleans
18.0 which belongs
18.4 to France
19.2 It's located close
20.0 to the U.S. border
20.8 which runs along
21.2 the Mississippi River
22.4 And at that time
23.2 the most efficient way
24.4 to move goods
25.2 was by water
26.0 That made
26.4 the Mississippi
26.8 and its tributaries
28.0 the region's
28.4 main trade artery
29.6 connecting central
30.4 North America
31.2 to the sea
31.6 And New Orleans
32.4 sat
32.8 right along
33.2 that route
34.0 So whoever
34.8 controlled the city
35.6 controlled
36.0 that trade
37.2 That's exactly
38.0 why the U.S.
38.8 bought the city
39.9 along with
40.75 a little extra land
42.0 But buying the city
42.75 was the easy part
44.0 Today
44.5 the challenge is
45.0 keeping it from
46.0 drowing
47.0 New Orleans
47.5 and its metropolitan area
48.75 are almost completely
49.75 surrounded by water
51.0 to the north
51.5 is the massive
52.25 Lake Pontchartrain
53.25 in the middle
53.75 is the Mississippi River
55.25 and to the south
55.75 and east
56.5 is the Gulf of Mexico
57.75 which is why the region
58.5 regularly gets hit
59.75 by hurricanes
60.75 As a result
61.25 of the devastating
62.0 Hurricane Katrina
62.75 in 2005
64.25 80% of the city
65.5 ended up
65.75 underwater
66.5 But the craziest part
67.75 is that about
68.25 65% of the city
70.0 lies below
70.75 sea level
71.5 and in some places
72.5 as much as
73.0 2 meters below
74.75 New Orleans
75.25 is literally
75.75 sitting in a bowl
76.75 that can easily
77.5 fill with water
78.25 during any
78.75 major flood
79.75 That's why authorities
80.5 have spent
81.0 billions
81.5 on levees
82.0 floodwalls
82.75 and pumps
83.25 to protect the city
83.75 from constantly rising
85.0 sea levels
85.75 So
86.25 ironically
86.75 the very water
87.5 that once made
88.25 New Orleans
88.75 so valuable
89.75 has now become
90.5 one of the biggest
91.25 threats to its survival   (holds to 92.7, end)
```

**Arc**
- **Hook, 0–3 s.** "This American city" is a mystery. A white arrow points at an unnamed glowing dot, and on "so valuable" the dot becomes a glowing diamond.
- **Setup, 3–13 s.** A room scene with Napoleon and the Founding Fathers. The reversal comes at 7.6 s ("But today… geographic nightmare"), preceded by a deliberate pause. The city's name is revealed at 12.8 s.
- **History act, 14–44 s.** A vintage map of 1800s North America: political fills, the Mississippi as the trade artery, a toll-gate gag, and the Louisiana Purchase.
- **Turn, 44 s.** "Today the challenge is keeping it from drowning." A black iris wipe moves from the parchment map to modern satellite imagery, marking the era change.
- **Problem act, 47–80 s.** The city is surrounded by water; hurricanes; Katrina left 80% underwater; a cross-section shows 65% below sea level, a bowl that floods.
- **Response and irony payoff, 80–92.7 s.** Levees and pumps, then the irony line over red warning triangles.
- There is no call to action and no end card.

## B. Shot list and timeline

Hard cuts detected: 14.93, 60.23, 60.30, 61.23, 64.13, 67.97 and 80.23. Every one is disguised by a zoom-blur on both sides or by lightning frames.

| Time | Scene | On screen | Camera | Overlays and graphics | Captions | Into next |
|---|---|---|---|---|---|---|
| 0.0–1.4 | Satellite, continental | North America from Greenland to northern South America | Slow push-in, about 1.15x over 1.4 s | A thick white block arrow (chunky, slightly rounded, soft shadow) flies in from the top-left at 0.2–0.4, overshoots, and points at a glowing yellow dot (#FFD23A with bloom) on New Orleans. The arrow bobs gently | This American city / was once | Satellite → parchment dissolve |
| 1.4–1.7 | Basemap swap | The satellite image cross-dissolves into a vintage parchment map over about 8 f. The land turns beige first, then the sea tint follows | The push-in continues | The arrow and the dot persist through the swap | — | — |
| 1.7–3.3 | Parchment map | North America on beige paper | Slow push-in | At 2.0–2.2 the arrow is replaced by a burst of cyan radial spark lines, then a glowing cyan diamond/gem icon (about 6% of width, with bloom) bobbing above the dot ("so valuable") | so valuable / that the United States | Pull-back reveal: the map becomes a wall map |
| 3.3–4.0 | Map → room | The parchment map is revealed as a framed wall map in a room. The bottom frame edge slides up at 3.3–3.5 | Fast pull-back, about 3x in 0.6 s, ease-out; the room appears around the map | The characters slide in from both sides at the same moment: large, in the foreground plane, settling at 3.6–4.0 (about 12 f). Parallax: the characters move faster than the room | wanted to buy it | — |
| 4.0–9.0 | Illustrated room scene | A photoreal AI-rendered Neoclassical hall: barrel-vaulted ceiling, columns, wooden floor, a US flag on the left, a French flag on the right, an easel and a desk. The wall map shows the glowing dot | Slow push-in toward the wall map, about 1.3x over 5 s. The characters drift outward toward the edges (parallax) | Three chibi characters. On the left, two Americans: one grey-haired in black, one brown-haired holding a long pointer aimed at the map. On the right, Napoleon in a bicorne, blue coat and red sash, with grumpy brows. A red push-pin appears on the map at about 8.0 | from Napoleon / all because of its / location / But today / that same location / has become | Push into the map |
| 9.0–10.3 | Room → wall map | The wall map | The push-in continues, about 2.5x; the characters exit sideways | The red pin turns into a yellow hand-drawn ellipse with a glowing dot. "Geographic" types on letter by letter (9.9–10.2) | a geographic | Vertical wipe |
| 10.3–10.6 | Parchment → satellite | — | — | A straight vertical wipe with a white edge line (about 3 px) moves right to left over about 8 f, revealing the satellite version of the same framing, as if the parchment were peeled away | — | — |
| 10.6–12.0 | Satellite, regional | The southeast US and the Gulf | Slow push-in with slight rotation | "Geographic" in white over "Nightmare" in white with a red glow (#FF3020 bloom), the pair tilted about −8°. A hand-drawn arrow points to a yellow ellipse around the dot. A reddish glow wash covers the US interior behind the label | nightmare | — |
| 12.0–12.8 | Satellite | — | Fast push-in, about 8x in 0.8 s, ease-in | The label's letters spread apart and fly past the camera, their tracking widening as they scale. The yellow ellipse also scales past the camera, becoming a giant arc that sweeps off-frame (12.5–12.9) | And that city | — |
| 12.8–14.5 | Satellite, Louisiana close-up | The delta with its sediment plumes | Slow push-in | The New Orleans city shape fills yellow (#F5D84A) and pops in, with a bold white "New Orleans" label above it | is New Orleans / Just look at a map | — |
| 14.5–14.93 | Satellite | — | Radial zoom-blur push into the city (14.8–14.93, about 4 f of streaks) | The label shrinks into the city | of North America | Hard cut with matched zoom-blur |
| 14.93–15.6 | Historical political map | The 1800s map, at first blurred and over-zoomed on France and the USA and slightly rotated | Fast zoom-out with de-blur, about 6x in 0.6 s, ease-out; the rotation settles to 0 | Engraved serif labels: Britain, France, USA, Spain | from the early / 19th century | — |
| 15.6–20.8 | Historical map | North America with the four powers | Slow push-in toward the Gulf | A white block arrow pops in at 17.3 (4 f, from the lower-left) pointing at a red dot on New Orleans. France flashes: its fill goes pale grey-white over 3 f, holds about 10 f, then returns over about 15 f. A tiny French flag pin pops at the city at 18.3 | Here's New Orleans / which belongs / to France / It's located close / to the U.S. border | — |
| 20.8–23.6 | Historical map | A push-in on the France–USA border | Slow push-in | The Mississippi draws itself as a glowing white-blue line (white core, blue #3A5CFF bloom) from its mouth northward over about 1 s (20.9–21.9). The arrow follows the line's moving head upward. A yellow italic serif "Mississippi River" label with a thin leader line types on | which runs along / the Mississippi River / And at that time | — |
| 23.6–24.2 | Historical → bare parchment | — | Fast push-in, about 2x | The political fills and labels cross-dissolve away over 6 f, leaving bare parchment. The river becomes a bright cyan (#29B6F6) line, 4 px wide | the most efficient way | — |
| 24.2–26.4 | Parchment close-up | The river crossing the frame | Static, then the camera follows the boat | Semi-3D cartoon cargo (wooden crates, barrels, sacks) pops in as a cluster beside the river (24.2–24.4). A wooden flatboat or keelboat with a cabin slides in below (24.8–25.0). The cargo arcs onto the boat (25.1–25.4). The boat sails downstream (25.6–26.2) as the camera follows and zooms out | to move goods / was by water / That made | — |
| 26.4–29.8 | Parchment, Mississippi basin | — | Zoom-out, about 3x | The river turns "electric": a white core with a blue glow. Tributaries appear as glowing blue squiggles at scattered spots (26.5–26.8), then grow into a dense branching network covering the basin (27.0–27.8). The boat shrinks down at the delta. Brown crates flow along the rivers toward New Orleans | the Mississippi / and its tributaries / the region's / main trade artery | — |
| 29.8–31.6 | Parchment | All of North America | Slow zoom-out | The river network fades to thin white lines. A yellow dashed path with marching dashes (about 10 px) draws from the upper Mississippi down to the Gulf and then east out to sea, ending in an arrowhead (30.7–31.6) | connecting central / North America / to the sea | — |
| 31.6–34.4 | Parchment | — | Slow push-in | A red target ping: a solid red dot grows into a thick red ring (31.9–32.2), which then thins and fades (32.6–32.9). A small engraved serif "New Orleans" label appears. The dashed line thickens as the camera zooms in | And New Orleans / sat / right along / that route | Cross-fade |
| 34.4–39.6 | Parchment, Louisiana close-up (illustrated vignette) | The coast and the river | Static | The toll-gate gag. Chibi Napoleon stands at the river mouth by a yellow boom barrier whose red-and-white arm carries a STOP sign. A barrel floats down the river (34.6–35.0); the barrier lifts (35.8–36.4); the barrel passes out to sea (36.4–37.0); the barrier lowers. A chibi American slides in from the right (37.1–37.3) holding a silver briefcase with a red "$15M" price tag and hands it to Napoleon (37.8–38.4). A green glowing "$" pulses above them (38.9–39.6) | So whoever / controlled the city / controlled / that trade / That's exactly / why the U.S. / bought the city | Fade plus zoom-out |
| 39.6–40.6 | Parchment | — | The characters fade (39.9–40.2), then a fast zoom-out with a quick cross-fade back to the political map (40.2–40.6, about 12 f) | — | along with | — |
| 40.6–44.0 | Historical map | — | Slow push-in | A green glowing "$" coin marker with a ring travels over French territory. France glows white-hot (41.0–41.2), then recolours to US teal (41.3–41.8): the Louisiana Purchase. The "$" fades | a little extra land / But buying the city / was the easy part | — |
| 44.0–44.75 | Historical → satellite | — | Static | A black blob/iris wipe: a soft-edged black circle expands from the right in about 3 f, the frame holds fully black for 2 f (44.60–44.67), then the iris opens onto satellite in about 3 f | Today / the challenge is | — |
| 44.75–46.0 | Satellite | The lower 48 states and the Gulf, with a red dot on New Orleans | Push-in, about 3x in 1.2 s | — | keeping it from | — |
| 46.0–47.7 | Satellite, city | The delta | Slow push-in, then a text fly-through | "DROWING" (white heavy sans with a slight drop shadow) grows from a tiny label at the dot (46.4) until it fills the frame width (47.1), and keeps scaling. The camera flies through the "O": its counter acts as a mask revealing the next framing (47.3–47.6) | drowing | Text-mask zoom-through |
| 47.7–51.0 | Satellite, city | New Orleans | Slow drift | The city polygon fills pale yellow (#F2E6A0, about 85%). Metro-area polygons fill translucent white-grey (about #D0D0D0 at 60%) at 48.0–48.3 | New Orleans / and its metropolitan area / are almost completely / surrounded by water | — |
| 51.0–55.4 | Satellite | The city and Lake Pontchartrain | Slow zoom-out | Lake Pontchartrain fills a pale lavender-white (#C8D2EE, about 85%) with a soft, cloud-like edge, fading in over 6 f (51.4–51.6). "Lake Pontchartrain" in white bold types on letter by letter (52.3–52.8). The Mississippi draws as a white line with a blue glow, with a white bold "Mississippi River" label set along its path, rotated to follow it | to the north / is the massive / Lake Pontchartrain / in the middle / is the Mississippi River | — |
| 55.4–57.8 | Satellite | The city, the lake and the Gulf | Static, then a slight zoom-out | The Gulf fills a translucent periwinkle (#6A7FE0, about 60%) that sweeps in from the edges (55.9–56.2). A stacked label "Gulf / of / Mexico" types on | and to the south / and east / is the Gulf of Mexico | Zoom-out |
| 57.8–61.2 | Satellite, Gulf | The Gulf and the US southeast | Fast zoom-out (58.3–58.8); the grade darkens and gains haze | Rain streaks begin. Hurricane sprites (white spiral cloud discs, about 8% of width) spin and travel along translucent white curved arrows (about 25% opacity, wide tails) from the Gulf toward the coast: several at once, staggered and repeating. Lightning flash frames at 60.17, 60.23 and 60.30 (detected as cuts) | which is why the region / regularly gets hit / by hurricanes / As a result | Blur cut |
| 61.2–64.1 | Real satellite photo | A real satellite photo of Hurricane Katrina over the Gulf: grey clouds on black | A Gaussian blur ramps up (61.1–61.23), a hard cut, then the blur resolves like a rack-focus (61.23–61.6). Mirrored edge padding is briefly visible while blurred. Slow push-in on the eye | A label pops at the eye with a yellow leader line: "Katrina" in yellow over "2005" in white | of the devastating / Hurricane Katrina / in 2005 | Zoom-blur cut |
| 64.1–65.3 | Satellite, city | New Orleans | Radial zoom-blur in (64.13–64.4, about 8 f), then a slow push-in | A large white bold "80%" with a shadow grows from 3% to 12% of frame width (64.4–65.2) | 80% of the city | — |
| 65.3–66.0 | Flood-surge wipe | — | — | A turbulent white-foam water front, an animated texture, sweeps from the bottom of the frame to the top in about 20 f. It wipes away the satellite view and reveals the flooded city | ended up / underwater | — |
| 66.0–67.7 | 3D-rendered aerial | An oblique aerial of a flooded suburb: red-roofed houses half-submerged in dark, murky water with foam | Slow forward drift | — | underwater / But the craziest part / is that about | Zoom-blur cut |
| 67.7–67.97 | — | — | Motion-blur push-in, 8 f | — | — | Cut |
| 67.97–80.2 | Flat infographic cross-section | A sky gradient from #1365A0 at the top to #EAF4F8 at the horizon. Sea in #3A98C8. Orange earth in three wavy strata (#E39140, #CA7234, #9D5221). A dip in the ground holds about 10 small white line-art houses | Mostly static. Push-in to the houses at 71.1–71.9 (about 2.5x), hold, pull back at 73.0–73.6. Slight scale "breathing" throughout | The title "NEW ORLEANS" (white heavy caps, dashed underline) sits at about 8% from the top. "65%" (dark teal-blue #1D5F8A, heavy) counts up from 6 to 65 (68.0–68.3). "BELOW / SEA LEVEL" (stacked, smaller) letter-pops in (69.9–70.4). A yellow dashed sea-level line runs across the scene, with a yellow "2 METERS" label and bracket under the houses. At 74.5–75.6 a thick white curved stroke draws the "bowl" under the houses, then undraws. At 77.0–78.0 water floods into the dip and the houses tilt and float | 65% of the city / lies below / sea level / and in some places / as much as / 2 meters below / New Orleans / is literally / sitting in a bowl / that can easily / fill with water / during any / major flood | Zoom-blur cut |
| 79.9–80.5 | Infographic → satellite | — | Radial zoom-blur push (80.0–80.23), a cut, then the satellite blur resolves (80.23–80.5) | — | That's why authorities | — |
| 80.5–87.5 | Satellite, city close-up | New Orleans and Lake Pontchartrain | Slow push-in, then a slow zoom-out | Levee outlines draw on as a white 4 px stroke with a pink/red inner glow (#F0B0B8), propagating along the levee and floodwall lines (83.4–85.8). Blue pump-station icons (small isometric blue buildings) pop in at about 7 sites (84.3–85.2) | have spent / billions / on levees / floodwalls / and pumps / to protect the city / from constantly rising / sea levels / So / ironically / the very water | — |
| 87.5–89.2 | Satellite | City → Gulf | Fast zoom-out, about 10x in 1.5 s, ease-in-out; the outlines shrink with the map | — | that once made / New Orleans / so valuable | — |
| 89.2–92.7 | Satellite, regional | The Gulf, the Mississippi as a thin cyan line, and a yellow dot | Static with slight drift | Two red warning triangles (white "!", red glow) pop in with overshoot at 89.8–90.0: one on the river north of the city, one in the Gulf. They pulse their glow until the end | has now become / one of the biggest / threats to its survival | End |

## C. Map rendering style

This video uses three basemap looks and switches between them with motivated transitions.

1. **Continental and regional satellite.** The same Blue Marble family as video 1: flat projection, cloud-free, bathymetry visible. Caribbean shallow banks are a vivid cyan (about #3FC8D0), land in the lower 48 runs from green #5C7A3A to tan, and the ocean is petrol #1E5A6E. No borders, no labels.
2. **High-zoom satellite** for the city scenes. Darker, more natural imagery in a Sentinel/Landsat style: dark greens (#193715 to #38381D), urban grey-beige, sediment-brown plumes in the Gulf, and dark-green lake water.
3. **Vintage parchment map** for history.
   - Land is beige paper (#A0937A to #9D906D) with paper grain and a subtly darker coastline stroke.
   - The sea is a muted slate teal (#5D8086) with grain. Lakes and rivers are teal hydrography.
   - Political fills use a multiply-like blend so the paper texture shows through, with thin dark outlines: Britain #C12B20, France #305297, USA teal about #3AA0A8, Spain about #C9782A.
   - Labels are an engraved-look serif (Times or Garamond style) in light cream with a subtle shadow, rotated to fit their regions.

Other modes:
- A photoreal AI-generated interior (the room).
- A 3D-rendered aerial of the flooded city.
- A flat-vector cross-section infographic.
- A real hurricane satellite photo.

Grades:
- Storm grade: darkening, rain streaks and lightning flashes.
- Hurricane photo: high-contrast greyscale on black.

Not used: no globe and no persistent vignette. The only 3D treatments are slight label perspective and the rendered aerial.

## D. Highlight and annotation techniques

- **Pointer arrow.** A chunky white block arrow with a soft shadow. It flies in with overshoot and bobs, follows the moving head of a river as it draws, and recurs across all map looks.
- **Glowing point.** A yellow dot (#FFD23A) with bloom marks the city at every zoom level. Variants are a red push-pin on the wall map, a red dot on the historical map, and a red target ping (a ring that grows, then fades).
- **Gem/diamond icon.** Glowing cyan, standing for "valuable".
- **Hand-drawn ellipse.** Yellow, about 4 px, drawn around the city dot. It can scale past the camera during zooms.
- **Region fills.**
  - On satellite: the city in pale yellow, metro areas in translucent white-grey, Lake Pontchartrain in lavender-white, the Gulf in periwinkle. Edges are soft and fills fade in.
  - On parchment: a white "flash" highlight (France), and a white-hot glow followed by a recolour (the Purchase).
- **Lines.**
  - Glowing river: white core, blue bloom, drawn progressively.
  - On parchment: a bright cyan river.
  - The tributary network grows as a glowing branching structure.
  - Routes: a yellow dashed path with marching dashes and an arrowhead.
  - Levee outlines: white with a pink glow, propagating along their paths.
- **Labels.**
  - Satellite labels: white bold sans, typed on letter by letter.
  - Historical labels: engraved or italic serif. "Mississippi River" is yellow italic with a leader line.
  - Stat labels: "Katrina" in yellow over "2005" in white, with a yellow leader line.
- **Big stat numbers.** "80%" scales up over the map. "65%" counts up in the infographic. "2 METERS" appears with a yellow bracket.
- **Warning triangles.** Red, glowing and pulsing, used for the closing threat.
- **Weather FX.** Rain streaks, lightning exposure flashes, and hurricane spiral sprites riding translucent curved arrows.

## E. Characters and assets

| Asset | Style | Size | Motion |
|---|---|---|---|
| Recurring chibi historical figures: Napoleon plus two American statesmen (one in black with grey hair; one brown-haired with a pointer) | Bean- or peg-doll bodies with no visible arms, except that a pointer or briefcase is "attached". Huge round heads with dot eyes and line mouths. Faces are flat pastel; costumes have semi-3D soft shading (gold epaulettes, sash, buttons). Thin dark outline and a soft contact shadow under the feet. Overall a "cute 3D-ish sticker" look | 25–30% of frame height in the room; about 8% in the map vignette | Slide in from the frame sides, large in the foreground, settling over about 12 f. Parallax drift during the camera push. Minimal idle animation. Expressions vary: Napoleon is grumpy, then smiles once paid |
| Room | Photoreal AI-generated Neoclassical hall | Full frame | 2.5D: the camera pushes and pulls; the characters are separate layers |
| Wall map / easel map | The same parchment basemap as the map sequence, giving a seamless "map inside the scene" | — | The camera zooms into it to leave the room |
| Gem | Glowing cyan diamond icon | About 6% of width | Spark burst, then bobs |
| Cargo (crates, barrels, sacks) | Semi-3D cartoon in warm browns | 3–5% each | Pops in as a cluster, then arcs onto the boat |
| Flatboat / keelboat | Semi-3D cartoon wood | About 25% of width in close-up | Slides in, then sails downstream |
| Boom barrier with STOP sign | Flat-ish cartoon: yellow post, red-and-white arm | About 15% of width | The arm rotates up and down over about 15 f |
| Silver briefcase with "$15M" tag | Semi-3D, glossy | About 8% | Carried in and handed over |
| Green "$" | Glowing neon green | About 4% | Pulses and floats |
| Hurricane sprites | White spiral discs with radial blur | About 8% | Spin while following curved paths |
| Pump icons | Small isometric blue buildings | About 3% | Pop in |
| Warning triangles | Red with a glow | About 9% | Pop with overshoot, then pulse |
| Flooded aerial | 3D render: red roofs, dark water, foam | Full frame | Slow drift |
| Cross-section houses | White line-art houses | About 4% each | Tilt and float when the bowl floods |

## F. Typography

- **Captions.** Identical in specification to video 1.
  - Font: Roboto-like medium/semibold grotesque, off-white with a soft drop shadow.
  - Size: measured bounding box y 898–923, x 230–489 for "all because of its". That gives an ascender height of about 25–26 px, so a font size of about 35 px, which is 2.7% of frame height.
  - Position: centred at **y ≈ 911 px (71% from the top)**. Unchanged across every scene, including the room, the infographic and the hurricane photo.
  - Chunking: 1–5 words. About 108 chunks over 92.7 s gives about 0.86 s per chunk, at about 2.4 words per chunk and about 165 words per minute.
  - Animation: the same fade-in over about 3 f with a slight upward settle, and instant replacement.
- **Satellite labels.** Heavy rounded sans in white with a dark soft shadow ("New Orleans", "Lake Pontchartrain"). Revealed typewriter-style or letter-staggered, about 1–2 f per letter.
- **Emphasis titles.**
  - "Geographic Nightmare": heavy sans in white; "Nightmare" has a red glow; the pair is tilted.
  - "DROWING": heavy sans, white caps with a shadow.
  - "80%": heavy sans, white.
- **Historical labels.** Engraved serif in cream, rotated to follow their regions. "Mississippi River" is a yellow italic serif.
- **Infographic.**
  - "NEW ORLEANS": white heavy caps with a dashed underline.
  - "65%": a heavy dark-blue numeral about 12% of frame width.
  - "BELOW SEA LEVEL": smaller stacked caps.
  - "2 METERS": yellow caps.

## G. Transitions catalogue

| Time | Type | Detail |
|---|---|---|
| 1.4–1.7 | Basemap cross-dissolve, satellite → parchment, during a zoom | About 8 f. Land changes first, then water. Overlays stay locked to their positions |
| 3.3–4.0 | Pull-back reveal: the map becomes a prop | The parchment map shrinks into a wall map in the room as the frame edges slide in. About 20 f |
| 9.0–10.3 | Push into the prop | The camera zooms into the wall map until it fills the frame again |
| 10.3–10.6 | Vertical line wipe, parchment → satellite | A white 3 px edge travels right to left over about 8 f |
| 12.0–12.8 | Fast push with labels flying past the camera | Letters spread apart and scale out of frame; the ellipse becomes a giant sweeping arc |
| 14.8–15.6 | Zoom-blur match cut | Radial blur in (4 f), cut, then the new map starts over-zoomed, blurred and rotated about 10°, and zooms out and sharpens over about 18 f |
| 23.6–24.2 | Overlay strip-away | The political fills cross-fade out over 6 f during a push-in |
| 34.4 | Cross-fade to the illustrated vignette | About 6 f |
| 39.9–40.6 | Characters fade, quick zoom-out, cross-fade back | About 12 f |
| 41.0–41.8 | Recolour by glow-flash | A white-hot bloom, then the new fill |
| 44.5–44.75 | Black iris/blob wipe | A soft-edged black disc grows from the right, 2 f of full black, then an iris opens onto the satellite view |
| 46.0–47.7 | Text-mask zoom-through | The camera flies into the "O" of "DROWING". The counter reveals the next framing, then the letter strokes clear the frame (about 8 f) |
| 51.4 / 55.9 | Area-fill fades | 6–9 f |
| 60.17–60.30 | Lightning flashes | Detected as cuts. Two single-frame exposure spikes |
| 61.1–61.6 | Blur-out → cut → blur-in, like a rack focus | Gaussian blur of about 20 px, cutting to the real hurricane photo |
| 64.13 | Zoom-blur cut | About 8 f of radial streaks |
| 65.3–66.0 | Flood-surge wipe | A white foam front sweeps bottom to top over about 20 f, revealing the 3D flooded aerial |
| 67.7–67.97 | Motion-blur push, then cut | Into the infographic |
| 79.9–80.5 | Radial zoom-blur → cut → zoom-blur resolve | Infographic → satellite |
| 87.5–89.2 | Long zoom-out | About 10x, ease-in-out |

## H. Pacing

- About 16 distinct scene modes, averaging about 5.8 s each.
- About 30 camera moves, so a new move roughly every 3 s.
- About 70 overlay or animation events, about 7.5 per 10 s. Something new appears at least every 1.5 s.
- The longest near-static stretch is about 3 s (the infographic hold at 73.6–76.5), and even there the "bowl" stroke draws.
- The history act (14–44 s) is the densest: about 30 events in 30 s.

## I. Audio

- **Loudness.** Integrated −14.1 LUFS with a loudness range of 2.0 LU: the same mastering chain as video 1.
- **Voice-over dominates.** Pauses (1.5–2.2 and 7.0–7.4) drop to −39 to −55 dBFS, so there is no prominent music bed.
- **Delivery and pauses.** The voice is clean, close-miked and fast, with brief 0.2–0.5 s gaps. There is a longer dramatic gap of about 0.6 s at 7.0 just before "But today", so silence underlines the reversal.
- **Disaster SFX bed.** From about 56 to about 66 s (hurricanes, Katrina, flood surge) the spectrogram shows strong continuous energy below 300 Hz that sustains through word gaps. This reads as wind, rumble or water-surge ambience. It thins once the infographic starts.
- **Transition SFX.** Transitions probably carry short whoosh or impact SFX: high-band energy rises at the zoom-blur cuts at 14.8 and 80.0. They are mixed low.

---

# Cross-cutting patterns: style rules for the engine

1. **One continuous camera over a flat basemap.**
   - The default shot is a top-down flat satellite map in a 9:16 crop.
   - Scene changes are camera moves (push-in, pull-out, pan, slight rotation), not cuts.
   - Hard cuts are rare (3–7 per video) and always disguised as a zoom-blur match cut, a lightning flash, a blur rack-focus or a giant text sweep.
   - The camera is never fully still. Idle drift runs at about 1–2% scale per second.

2. **Zoom curves.**
   - Big moves are fast: 0.5–1.0 s for a 3x–10x scale change, using exponential (log-scale) zoom with strong ease-in-out or ease-out.
   - Small "breathing" pushes run 2–5 s.
   - On fast push-ins, labels scale faster than the map and fly past the camera out of frame.

3. **Narration-locked choreography.**
   - Every caption chunk (about 0.8 s) triggers or coincides with a visual change: a pop, a draw, a fill or a camera move.
   - Density is about 7–8 events per 10 s.
   - A noun spoken in the narration almost always gets a matching visual within 0–3 frames of the word.

4. **Fixed caption system.**
   - Single centred line at 71% of frame height.
   - Roboto-like semibold at about 35 px (2.7% of height), off-white with a soft drop shadow and no box.
   - 1–5 words per chunk; fade in plus a slight rise over about 3 f; instant swap; no karaoke highlight.
   - Captions never move or restyle between scenes.

5. **Overlay vocabulary.** The same elements recur in both videos:
   - **Water and country fills:** glow-rim water highlights, and saturated country fills with white borders that fill in sequence, their labels collapsing from wide letter-spacing.
   - **Hand-drawn marks:** yellow ellipses and white curved arrows, drawn on in about 10 f and undrawn in reverse.
   - **Pointers and markers:** chunky white block pointer arrows and glowing yellow point markers.
   - **Routes and alerts:** glowing river and route lines with a bright moving head, dashed marching routes, and red X or red warning icons with a glow.
   - **Data and emphasis:** rolling numeric counters, yellow emphasis words and circular icon badges.

6. **Emphasis typography.**
   - Key words become huge kinetic type: yellow #F6EA1E or white heavy sans.
   - Letters enter staggered (about 1–2 f apart) at large scale or with wide tracking, then settle with overshoot or rotation jitter.
   - They exit by shrinking into the map or flying past the camera.
   - The camera may fly through a letter as a transition (the text-mask zoom-through).

7. **Colour logic.**
   - Cyan/blue means water; red means danger (full-frame red multiply, red glow outlines, red triangles and Xs); yellow means emphasis; neon green means money or success; white is for neutral annotations.
   - Bloom glows on nearly every overlay, while the basemap stays naturalistic.

8. **Mode switch for explanations.**
   - When a scale or depth fact needs explaining, the map pitches into a flat side-view cross-section infographic.
   - Its elements: a sky gradient, layered strata or water bands, simple white silhouettes or line-art houses, a measuring line and a counter.
   - It returns to the map via a zoom-blur.

9. **Basemap themes by era.**
   - Present-day topics use satellite; historical topics use a parchment map with multiply-blended political fills and engraved serif labels.
   - The switch is a cross-dissolve during a zoom, or a straight wipe with a white edge line. Overlays stay locked to geography across the switch.

10. **Characters.**
    - Cartoon assets come in a mixed but consistently "cute illustrated" register: chibi bean-body historical figures (2.5D, semi-3D shading, dot eyes), flat-vector props (waves, buildings, padlocks, cargo, boats, shakers) and comic flat figures.
    - They pop or slide in with overshoot, rarely walk, and are placed on the map at map scale.
    - Gags are staged as small vignettes on the map, like the toll gate.
    - Characters may also live in a separate 2.5D scene (an AI-generated photoreal room) connected to the map by zooming into or out of a map prop inside that scene.

11. **Weather and disaster kit.**
    - Atmosphere: diagonal rain streaks, 1–2 f lightning exposure flashes and a dark storm grade.
    - Motion graphics: spinning hurricane sprites on translucent curved arrows and a foam flood-surge wipe.
    - Inserts: real or 3D-rendered photographic shots for the climax beats.

12. **Narrative template.**
    - Hook question or paradox in the first 0–3 s, with the first visual payoff within 2.5 s.
    - Credentials and stats.
    - An "even more confusing" or "But today" twist, with a short silence before it.
    - Explanation through map journeys.
    - An irony or "the name stuck" button ending that rhymes with the opening frame.
    - No call to action and no end card. Runtime 70–95 s at about 165–175 words per minute.

13. **Audio.**
    - The voice-over is mastered to −14 LUFS with a loudness range of about 2, and there is no noticeable continuous music bed.
    - Scene-specific ambience (storm, wind, flood rumble) sits under disaster beats, and transition SFX are subtle.
    - Pauses are short (0.2–0.6 s), except a longer one before the twist.
