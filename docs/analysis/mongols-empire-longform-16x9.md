# Long-form 16:9 reference — "How Did the Mongols Build the Biggest Empire?"

(Original title: «Как Монголы Создали Самую Большую Империю?»)

**Format:** 1280×720 · 30 fps · 1110 s (18:30) · Russian narration · −17.0 LUFS (LRA 2.5) · **1 hard cut in the whole video** · no burned-in captions.

**Method:**
- Every second was viewed on 1-fps contact sheets (1110 frames, 37 sheets).
- 16 key frames were pulled at full resolution.
- 10 animation windows were drilled at 8 fps.
- Cuts and dissolves were found by frame-difference (all 33 307 frames).
- Camera motion was measured with optical flow (`scripts/analyze_camera.py`).
- The narration was transcribed with Whisper and translated to English to follow the story.

**Our decision:** keep **our own map style** (relief tiles, satellite, EOX credit) and copy **everything that sits on top of the map**: the tokens, cards, icons, transitions and pacing.

---

## 1. What makes this style — the short version

1. **A dark, calm "board-game" look.**
   - The map is a desaturated grey hillshade with a near-black sea and a strong vignette.
   - Everything on top is a **painted, illustrated asset**: portraits, isometric icons and figurines.
   - The palette is grey/black with **one gold accent** (rings, pills, badge borders), plus flat translucent region colours.
2. **One continuous take.**
   - There is just **one hard cut in 18.5 minutes**.
   - Every change is a **cross-dissolve** or a **zoom-through dissolve**, where the camera keeps pushing while the next shot fades in.
   - That makes **≈124 big transitions**, about one every 9 s, each lasting 0.3–5 s (median ≈1.3 s).
3. **The camera almost never stops.**
   - The camera is fully still in only 31 % of frames; 42 % are a slow drift.
   - 69 % of all camera motion is a gentle **push-in**.
   - There are about 1 faster move per 10 s, a median of 1.55 s long, and almost no whip-pans.

   This is the opposite of the "hold → snap" grammar in the USA video.
4. **People are portraits, not bodies.**
   - Every character is a **painted bust in a white-outlined diamond** with a name tag.
   - Main characters also get a **big square portrait card** in the top-right.
   - No full-body animation: when a character dies, the portrait just **turns grey**.
5. **Every claim gets a small graphic.**
   - Numbers become tags (`≈ 1 000 000`, `≈ 24 000 000 km²`).
   - Dates become the year pill.
   - Reasons become round badges.
   - Battles become satellite boards with unit sprites.
   - Comparisons become cards (bar chart, VS card).
6. **A recurring "4 reasons" device.**
   - Four round gold-ringed **"?" badges** appear at the start (0:44).
   - They come back after each chapter: the screen dims and the next badge **turns into an icon** (org chart → horse → catapult → broken chain).
   - At the end they all come back as a recap.

   This one device gives the whole 18-minute video its structure.
7. **Cinematic breathers.** About 15 photoreal, desaturated/sepia stills with a slow push and vignette (yurt family, horse herd, kurultai, Ryazan in snow, Baghdad burning, typhoon, Bach Đằng stakes…). Each is dissolved in and out, 2–5 s long.

---

## 2. Story structure and timeline

The video is chronological (1170 → 1294), with no part or act headings. The year pill carries the time.

| Time | Section | What's on screen (graphics in **bold**) |
|---|---|---|
| 0:00–0:20 | Cold open | Cinematic yurt family → grey map, **beige tribe fill**, **isometric yurts and herds**, **minimap card** bottom-left, **year pill "≈ 1170"**, **Yesügei diamond portrait** (greys out on death), **info card** with painted onions and fish, **Temujin → Genghis Khan portrait cross-fade** |
| 0:20–0:44 | Hook | **Family tree** of portraits with connector lines; Mongol **blue radial flood** over China and Central Asia; "CHINA", "BLACK SEA" labels; **"≈ 24 000 000 km²" typewriter tag**; **bar-chart card** (Roman / Russian / Mongol); **"≈ 1 000 000" yellow tag**; split into 4 khanates |
| 0:44–0:52 | The question | Map dims to black; **4 "?" badges** fade in one by one; cinematic horse herd |
| 0:52–2:20 | Temujin's rise | Herd icons, tribe names in white letter-spaced caps, **portraits on the map with link lines** (Börte, Toghrul, Jamukha), cangue portrait card, **figurine rows on coloured bases** (team colours), white campaign arrows, **timeline bar** (≈1187 … 1205) |
| 2:20–2:52 | 1206 kurultai | Cinematic kurultai; yurt sends out **concentric dot rings**; empire floods blue; **Genghis square card** top-right; "MONGOL EMPIRE" label and flag chip |
| 2:33–3:00 | **Reason 1: the army system** | Map dims; **figurine grid 10 → 100 → 1000** with bracket labels; badge 1 becomes the org-chart icon |
| 2:49–3:10 | Yam / relay | Badge row; relay stations on dotted lines |
| 3:00–3:50 | Xi Xia | Info card (fortified city vs farmland); Xi Xia / Jin / Song labels with emblem chips; cinematic riders; **satellite battle board**: red cavalry sprites, white enemy blocks, flags, **arrow volleys**, dust, feigned retreat, white surrender flag; minimap top-right |
| 3:50–5:00 | **Reason 2: horse** + Jin | Horse badge; Zhongxing **dam flood** (blue translucent fan) with **photo inset**; "1209 → 1210" pill; Great Wall photo; **Zhongdu siege**: catapult sprite, burning city icon, old-drawing inset |
| 5:00–6:30 | Khwarezm | "1215–1234"; **caravan of camels with a dashed trail**; Muhammad II portrait card; Otrar fort; **red ✕ sticker on a portrait** (betrayal); dim "reasons" badge row |
| 6:30–7:50 | Khwarezm falls | **Round blue rider coins** as armies; white route lines; city icons get **white surrender flags or fire and smoke**; "≈ 6 mo.", "100 000s ?" tags; **expanding white shock rings** (terror); **gold flight trail** of Muhammad to the Caspian; curved serif "CASPIAN SEA" |
| 7:50–8:20 | Subutai/Jebe raid, Kalka | White route arrow via Derbent; **VS card** (red Rus' + Cumans vs blue Subutai); Kalka satellite battle |
| 8:00–8:50 | 1227 → 1229 | Genghis dies (portrait greys out); **four sons with dashed division lines**; Ögedei card; kurultai **ring of yurts** around a portrait; Persian miniature inset |
| 8:50–9:30 | Karakorum, Yam | Karakorum fort icon "1235"; cinematic aerial; **satellite yam route with station nodes**, rider swaps horses, "≤ 300 km / day" white tag with underline |
| 9:00–10:30 | Song, Batu in the west | Caizhou; big white arrow to the Volga; Batu card; Bilyar burns; **cinematic Ryazan in snow**; Rus' principalities with inner borders; portraits crossed out with a white ✕ ("no help") |
| 10:00–11:00 | Rus' falls | Kozelsk ruin, **calendar badge "≈7"**; Kyiv burns; **hatched (diagonal stripe) fill** = vassal/devastated; illuminated chronicle inset |
| 10:30–11:40 | Poland, Hungary | Béla IV portrait with crown; Legnica board; **VS card** Batu+Subutai vs Béla IV; **Mohi satellite**: bright-blue river, bridge sprite, encirclement ring, gold flanking arrow; Ögedei greys out |
| 11:00–11:30 | Withdrawal | Seal/letter icon; marsh cinematic; **3 light badges** (letter, rain, castle) = reasons |
| 11:30–12:30 | Golden Horde | Stone castle; Sarai cinematic; "GOLDEN HORDE" with a diamond marker; Yaroslav portrait; **tribute chest moving along a line** |
| 12:00–13:00 | Baghdad 1258 | Möngke, Hulagu cards; caliph; **army composition row** (small portrait cards); Baghdad city icon on satellite with trebuchets; curved "TIGRIS"; **dot-counter pill "●●●● … 4"** counts siege days 7 → 12; cinematic Baghdad burning |
| 13:00–13:40 | Ayn Jalut | Syria; Möngke dies; **VS card** Kitbuqa/Mongols vs Mamluks (blue vs gold card); satellite battle "3 IX 1260" |
| 13:30–14:30 | Civil war, khanates | Ariq Böke vs Kublai; rings around Karakorum/Kaiping; khanate labels in **italic caps with flag chips** |
| 14:00–15:00 | Yuan & Song | Chinese painting inset with caption; YUAN; Xiangyang siege board with **Muslim engineers' portraits** and counterweight trebuchets; Yamen naval cinematic |
| 14:50–16:00 | Japan & Vietnam | Goryeo hatched; fleet ship sprites; "≈ 30 000", "140 000 ?" tags; scroll inset (Mōko Shūrai Ekotoba); **"Kamikaze" typewriter**; Bach Đằng stakes board with "Schematic" disclaimer; failure rings |
| 16:00–16:30 | 1294 | Kublai dies; **whole map desaturates to grey** |
| 16:30–17:30 | Recap | 4 badges in a row at the top; **recap cards**: brown icon tile + dark illustration panel (org-chart dots; yurt ring "1206"; relay "1229-1241"; trebuchet with Zhongdu·1215 / Xiangyang·1273; **broken chain** with pins Jin, Khwarezm, Ryazan, Mohi) |
| 17:30–18:00 | Succession, Carpini | Dotted journey path with a **moving day counter** "12 d → ≈105 d"; conversions (Özbeg 1313, Ghazan 1295 mosque icons) |
| 18:00–18:30 | End | Kaidu vs Kublai "30+ years"; trade caravans; **time-reverse pill "1279 ↶ 1260"**; cinematic lone yurt in mist; modern MONGOLIA outline |

---

## 3. Camera and transitions — measured

| Metric | Mongols (18.5 min) | USA long-form (2.8 min) |
|---|---|---|
| Hard cuts | **1** (at 16:03) | 15 |
| Big dissolves or zoom-through transitions | **≈124** (1 per ~9 s) | — |
| Transition length | 0.3–5.8 s, median ≈1.3 s | 0.2–0.6 s snaps |
| Camera fully still (optical flow) | **31 %** | 41 % |
| Slow drift (moving, under 0.1 levels/s and under 0.05 H/s) | **42 %** | — |
| Share of camera motion that pushes **in** | **69 %** | — |
| Faster moves per 10 s | **1.0** | 4.0 |
| Median faster-move length | **1.55 s** | 0.63 s |
| Whip-pans (over 1.5 H/s) | **1 of 116** | many |
| Zoom speed p50 / p90 / max | 0.01 / 0.53 / 7 levels/s | 1.7 median peak |
| Frames with no pixel change at all | 23 % | — |
| Mean luminance | median 86/255, p90 102 (dark) | brighter |

(Optical flow also reads dissolves as motion, so the "faster move" count is an upper bound.)

**The grammar is "slow drift + dissolve".**
- The camera is always gently pushing in or drifting.
- When the topic changes, it **keeps moving while the next shot cross-dissolves in**. This is often a zoom-through: map → satellite close-up, map → VS card, map → cinematic still.
- There are no whip-pans and no crash zooms; the slow calm pace is part of the look.

**Transition types seen at 8 fps:**
- **Map ↔ satellite board:** a ≈0.4 s cross-dissolve while zooming in.
- **Map → card (VS, info, bar chart):** the map darkens and desaturates over ≈0.3 s, the card fades in with a small scale-up (0.25–0.4 s), holds 1–3 s, and fades out while the next shot dissolves in.
- **"Dim to badges":** the map fades to almost black in ≈0.75 s, then badges appear one at a time about 0.35 s apart.
- **Cinematic ↔ map:** 0.25–3 s cross-dissolve. The cinematic still keeps its slow push.

---

## 4. Map layer (we keep ours — notes only)

| Layer | Their look | Our equivalent |
|---|---|---|
| Base | Grey desaturated hillshade, near-black sea, heavy vignette | Our relief tiles. A **"grey" grade** (desaturate plus darken the sea) would match the mood. |
| Battle and city close-ups | Satellite (Sentinel-2 cloudless, EOX, credited bottom-right) | Our `sat` style, the same source. Keep the EOX credit. |
| Region fill | Flat translucent colour (~50–60 %) with a **thin white border**; blue = Mongols; orange/purple/teal/red/green/gold = others | `fillRegion` already does this. Use thin white outlines and a lower glow. |
| Fill reveal | **Radial flood** from a seed point, clipped to the region (≈0.4 s each, staggered) | Needs a radial-clip reveal |
| Vassal or devastated | **Diagonal hatched** fill | New: hatch pattern fill |
| Tribes | Beige soft-edge blob | Soft fill |
| Rivers | Bright blue line on satellite | Line layer |
| Labels | White letter-spaced caps (Montserrat-like); *italic caps* for big powers; **curved serif italic** for seas and rivers | Our label code plus a curved-text helper |

---

## 5. Graphics catalogue (with how to build each)

| # | Element | Look | Animation (measured) |
|---|---|---|---|
| 1 | **Diamond portrait token** | Painted bust in a 45° square with a white 3 px outline and drop shadow; white rectangular **name tag** below in bold italic caps | Fade in plus scale 0.8 → 1 (≈0.25 s); portrait swap = cross-fade (≈0.25 s); death = desaturate to grey |
| 2 | **Big portrait card** | Rounded square (≈190 px at 720p) top-right with a painted portrait, dark bottom gradient and an italic bold name | Fade in plus slide (≈0.4 s), holds through the section |
| 3 | **Year pill** | Bottom-centre dark rounded pill, thin dark border, **yellow bold number** (Montserrat 800); forms: `≈ 1170`, `1209 → 1210`, `1215–1234`, `3 IX 1260`, `1279 ↶ 1260` | Number cross-fades; the arrow form animates the second year |
| 4 | **Minimap locator** | Dark rounded card (bottom-left or top-right) with a grey Asia silhouette and a yellow ring | Always visible on zoomed-in shots |
| 5 | **Timeline bar** | Bottom dark bar with year ticks and a progress line | Progress fills |
| 6 | **Highlight ring** | Thin gold ring plus a faint outer ring around an icon or point | Draws in about 0.25 s, then pulses slowly |
| 7 | **Concentric dot rings** | Rings of small gold dots expanding from a point (a gathering or spreading) | Grow about 0.75 s, then collapse into a ring |
| 8 | **Isometric painted icons** | Yurt, herd with rider, city, fortress, burning city (fire plus smoke), white flag, catapult/trebuchet, camel, ship, throne, seal/letter, chest, castle, mosque | Fade in; fade out when not needed (≈0.25 s) |
| 9 | **Figurines** | Painted miniature soldiers on round **coloured bases** (team colour); grids for 10/100/1000 with a bracket and number above | Map dims; figurines fade and rise in (≈0.3 s); glow highlight on one |
| 10 | **Unit tokens** | Round blue coin with a rider (army on the map); on satellite, red cavalry sprites vs white blocks; banners | Sprites slide; riders swap horses with a cross-fade |
| 11 | **Arrows and routes** | White curved arrows with heads; white route lines; **gold flight trail**; dotted relay line with station nodes; dashed caravan trail | Line draws on; the head leads |
| 12 | **Arrow volleys and dust** | Small white arrow flecks; beige dust puffs | Particle-like |
| 13 | **Tags** | **Yellow tag** (dark text on yellow) for estimates (`≈ 1 000 000`, `100 000s ?`); **white tag** (black text on white) for facts (`≈ 24 000 000 km²`, `≤ 300 km / day`, `Kamikaze`, `Schematic`) | **Typewriter** (≈0.25 s for a whole word) |
| 14 | **Counters** | Calendar badge `≈7`; dot-counter pill (`●●●●○○○ 4`); moving day counter on a path (`12 d → ≈105 d`) | Ticks up |
| 15 | **Round reason badges** | Dark coin with a gold ring and a gold "?" or a painted icon | Fade and scale in one at a time, ~0.35 s apart; the active one glows |
| 16 | **Info card** | Dark rounded panel (≈60 % opacity) with painted illustrations (food, city vs farmland) | Fade in |
| 17 | **Bar-chart card** | Dark panel bottom-left; rows: italic bold name, value right, beige bars, Mongol bar blue | Panel fades and slides; rows stagger ≈0.25 s; bars grow |
| 18 | **VS card** | Two panels: blue (Mongols) vs red or gold (enemy), each with diamond portraits, name tags, flag chip and side name; round cream coin with **crossed swords** in the middle | Map dims; panels fade and scale in ≈0.3 s, hold 1–2 s, fade out with a dissolve to the battle |
| 19 | **Army composition row** | Row of small rounded portrait cards with labels | Staggered fade |
| 20 | **Image insets** | Rounded-corner frame with a historical miniature, chronicle page, scroll, painting (with caption) or photo | Fade plus a slight scale |
| 21 | **Stickers** | Red ✕ on a portrait; white ✕ over portraits; "?" speech tag; up/down arrow pegs (votes) | Pop in |
| 22 | **Recap card** | Wide dark panel: left brown gradient tile with an icon, right grey-green illustration area with a small diagram and a year | Fade in; items stagger |
| 23 | **Cinematic still** | Photoreal, desaturated or sepia, vignette | Slow push (≈2–4 % per second); 0.25–3 s dissolves |
| 24 | **World grey-out** | Whole map desaturates (end of an era) | ≈1 s |

---

## 6. Characters

- **Only painted busts.** No full bodies walk or act on the map; people appear as **diamond tokens**, **square cards**, **VS-card portraits** and **figurines** (full body, but static on bases).
- **Art style:** a semi-realistic digital painting with a clean ink outline (similar to "Civilization"-style leader portraits), with period-correct costume (fur hats, lamellar armour, crowns, turbans).
- **States:** normal → highlighted (glow ring) → crossed out (✕) → dead (grey).

**This is the biggest change from our cast.** Our v3 peg-doll actors would be replaced by **portrait assets**. We need one painted bust per named person. These come from images (AI-generated or drawn), not canvas code.

---

## 7. Text

- **Font:** a Montserrat-style geometric sans. Weights:
  - 800–900 for the year pill and tags;
  - bold italic caps for name tags and big region names.
- **Seas and rivers:** a serif italic, letter-spaced and curved along the feature.
- **Colours:** white, black-on-white, and black-on-yellow. Gold for numbers.
- **No subtitles or captions.** The narration carries the story. On-screen text is only names, numbers and dates, always on a solid backing (pill, tag or card), so it never fights the map.

---

## 8. Audio

- Russian narration, **≈157 wpm** (in the English translation): dense, with almost no pauses longer than 1 s.
- Master at **−17 LUFS integrated, LRA 2.5 LU** (heavily compressed, steady).
- A quiet music bed and soft SFX under the narration.

---

## 9. What we need to build to shift to this style

Keep: our maps (relief, satellite, EOX credit), `fillRegion`, camera, render pipeline.

| Priority | Build | Notes |
|---|---|---|
| P0 | **Portrait asset pipeline** | A painted bust PNG per character (user-supplied or generated), loaded by the engine; drawn as **diamond token**, **square card** and **VS portrait**; a grey-out state |
| P0 | **Year pill**, **minimap card**, **name tags**, **yellow/white typewriter tags** | Simple canvas widgets |
| P0 | **Dissolve-based transitions** | Shot-to-shot cross-dissolve while the camera keeps moving; "dim map" overlay for cards; replace hard cuts |
| P0 | **Grey map grade** | Desaturate relief, near-black sea, vignette — still our tiles |
| P1 | **Isometric icon library** | Yurt, city, fortress, burning city plus smoke, white flag, trebuchet, camel, ship, chest, castle. Painted PNG sprites, or a drawn canvas set as a stopgap |
| P1 | **Radial flood fill** and **hatched fill** | Fill effects on `fillRegion` |
| P1 | **Reason-badge row** | The recurring 4-badge chapter device |
| P1 | **VS card**, **info card**, **bar-chart card**, **recap card** | Dark panel family with one shared style |
| P1 | **Route/arrow kit** | White curved arrows, gold trail, dotted relay with nodes, dashed caravan with a moving counter |
| P2 | **Figurine sprites** and **unit tokens** for satellite battle boards | Arrow-volley and dust particles |
| P2 | **Image inset frame** | For historical artwork and photos |
| P2 | **Cinematic still layer** | Full-screen image with slow push and vignette (images supplied) |
| P2 | Audio | −17 LUFS master, a quiet bed under denser narration |
