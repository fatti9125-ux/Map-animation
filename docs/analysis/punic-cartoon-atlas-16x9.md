# Cartoon-atlas house style (from the supplied Second Punic War Part 3 reference)

Source studied: the user's 49:05 reference edit (854×480, 29.97 fps), cut into 326 numbered clips, 33 contact sheets, `Scenes.csv`,
plus two user-written guides (kept in `.claude/skills/mapline/reference/`). Sponsor clips 0001–0005 and 0107–0128 were excluded
from every measurement. The clips stay outside the repo; only these notes are committed.

**Rule:** copy the *construction rules, proportions, colours-by-function and timing*. Never trace or recreate the source's
characters (its Hannibal/Scipio/Fabius designs, eye-patch hero, narrator mascot), logos, emblems, fonts or jokes. Every cast
member, emblem and set is an original drawing.

## 1. Measured numbers (automated scan of 2,846 s of story footage, 10 fps)

| What | Value |
|---|---|
| Screen time by mode | illustrated sets + characters **57 %**, satellite/political map **27 %**, ochre tactical diagram **12 %**, white cutaway **3 %**, black **1.5 %** |
| Shot length (hist. cut detector) | median **5.6 s**, p25 3.3, p75 9.8, p90 18 |
| per mode | sets median 5.0 s (dialogue up to 49 s); map 7.5 s; tactical 9.7 s (up to 53 s); white cutaway 3.5 s |
| Map revisits | median **15 s** between map visits (p75 29 s); a map visit lasts median **7 s** (p90 20 s) |
| Map camera | **70 % of map frames completely still**; 25 % zooming (64 % of that is zoom-in); 23 % panning |
| Typical map move | **0.7 s** (p75 1.1, p90 2.0), **0.4 zoom levels** (p75 0.85, p90 1.3); 2.9 moves per 10 s of map time |
| Zoom rate while zooming | p50 0.3, p90 1.7 levels/s; crash zooms peak 5–11 levels/s |
| Crash zooms | ~8 in the whole episode, each ~2–2.4 levels in **0.6–0.8 s**, with zoom/motion blur (0041, 0158, 0320, 0264, 0209, 0141) |
| Pans | median 0.11, p90 0.41 frame-widths/s; fast whip-pans carry horizontal motion blur (0313) |

What this means: the map is **held still** and *graphics change on it* (fills spread, tags pop, arrows, counters). The camera
moves in short decisive jumps, not slow drifts. This fits our 3-second rule: the shot may hold, but a new element must arrive.

## 2. Map style

### 2.1 Base
- **Sea: one flat dark navy, `#0a082d`** (sampled 40–70 % of every map frame). No bathymetry, no shelf gradient, no waves.
  Only a faint darker vignette at the frame corners.
- **Land: natural satellite colour** (green/brown/desert, light hill shading, snow on the Alps). It stays visible wherever no
  faction owns it.
- **Every coastline gets a white line**, neutral land included (Gaul, North Africa). The line is
  - pure white with a soft, very slight dark halo outside;
  - **world-scaled**, thicker when zoomed in. Measured white-run widths at 480p: whole Mediterranean ≈ 2 px, Italy ≈ 3 px,
    Sicily ≈ 7–9 px, Rome close-up ≈ 11 px. At 1080p that is ≈ **4.5 px wide → 25 px close**, i.e. `w ≈ w0 · zoom^0.7`;
  - drawn on a **smoothed, simplified coastline**: blobby, rounded joins, tiny bays filled. It reads hand-drawn, not GIS-precise.
- Small islands with no owner: a **white ring** (outline only) or a tiny satellite dot.

### 2.2 Territory fills
- **Flat, nearly opaque faction colours** (alpha ≈ 0.95) with a faint terrain texture showing through (≈ 10–15 % luminance
  multiply). Each faction keeps its colour for the whole episode.
- The borders between factions use the same white line as the coast.
- Sampled palette (use it as roles, not as a fixed set):

| Role | Sample |
|---|---|
| Main power A (Rome) | `#b63a28` brick red |
| Main power B (Carthage) | `#3c60cb` royal blue |
| Land occupied by B inside A | `#7d94be` pale periwinkle |
| Third power (Macedon) | `#745276` plum |
| Small ally (Epirus/Illyria) | `#5fb2a8` teal |
| City-state (Syracuse) | `#cbb620` mustard |
| Minor neutral tribes | `#cbd08d` pale olive |
| Distant empire (Seleucid) | `#5e6a8e` slate blue |
| Egypt | `#5ccf5c` bright green |

- **Changes are shown on a still map:** a fill wipes or grows from the conquering side; rebels appear as round blobs of the
  other colour inside a region with a tiny caps label "(REBELLING CITIES)"; occupied land switches to the pale tint.

### 2.3 Map elements (each has one job)
- **City pin:** white disc with a thin dark outline (≈ 4 % of frame height when zoomed), a short white leader line set at a
  diagonal, and the name in a **white hand-lettered font, mixed case, dark outline** ("Syracuse", "New Carthage").
  Label cap height ≈ 4.5 % H in a close shot and ≈ 1.7 % H on the whole-Mediterranean view.
- **Commander / army tag:** a small **emblem box** (the faction's standard on a coloured tile, white tile for the other side)
  plus the name in **condensed white caps with a dark outline** ("SCIPIO", "HASDRUBAL"). Several tags stack when armies meet.
  This is the "flag at every mention" element.
- **Battle label:** condensed caps "BATTLE OF X" with the year underneath, placed on the map beside the two emblem boxes.
- **Year counter:** cream flip tiles (one per digit) with heavy black numerals and a small "BC", top-left. It flips digit by digit.
- **Stat block:** big condensed white caps ("UP TO 200,000 TROOPS") with smaller sub-lines and bullets, set in empty sea.
- **Legend:** emblem tile + "=" + condensed caps explanation, bottom-left.
- **Callouts:** a big hand-lettered word with a red block arrow ("SICILY!"), curved caps text along a coast
  ("ROMAN CLIENT STATES"), small parenthesised caps for asides.
- **Terrain symbols:** pale blue-white cone mountains (the Alps) placed as a group.
- **Tokens on the map:** tent clusters for camps, galleys for fleets, an army token, coins, a small full-colour character standing on his
  kingdom (a king on his own land), a short-lived emoji/thumbs-up gag. Tokens are small (4–10 % H) and sit on land.
- **Explosion gag:** a bright flash, then a fireball and black smoke column over a city (0034). Rare and comic.
- **Map-as-prop:** the same map shown on an easel in a tent or senate (0040, 0054, 0137), or held in a character's hand (0266).
  It's a cheap way to return to geography inside a character scene.

### 2.4 Other map looks
- **Regional relief map** (0045): green hill-shaded land, blue water, light-blue rivers, white roads, city emblem badges.
  Use it for a campaign inside one country.
- **Local plan** (0147–0158): flat light-green land, blue water, tan hills, white roads, a walled city drawn in plan view, ship
  and army tokens, red arrows.
- **Tactical board** (0177–0186, 0278–0299): light ochre/khaki field (`#ded2a2`), blue river, faint hills.
  - Units are **flat rectangles**: red solid for one side, white with an X for the other.
  - Elephants and cavalry are tiny icons.
  - Brackets show counts ("~30,000"); red block arrows show moves.
  - Big white titles with a black outline ("BATTLE OF ILIPA (206 BC)", "DECEPTION & TRICKERY").
  - Zoom-in bubbles show the troops a block stands for.
  - The same board is later shown on an easel inside the camp.

### 2.5 Map camera and transitions
- Hold → short jump (0.5–1 s, ~0.4 levels) → hold. A crash zoom (2+ levels in 0.7 s with blur) is used rarely, for a reveal.
- A whip-pan to a far region has horizontal motion blur. Zooming out from a close shot starts blurred and settles sharp.
- Map → scene is usually a **hard cut** on the word. Scene → map is also a cut, or through the map-on-easel.

## 3. Character style

> **Built (24 Dec 2026):** this construction is now the house character style inside the ink-puppet 3D sets —
> `PUP.toon()` in `engine/roundcast.js`, `window.PUPPET_STYLE = 'round'` in `cast.js`. See the mapline skill's
> "Characters: the ROUND-HEAD cast" section. First used in `out/ironcurtain_2min.mp4` (v2).

### 3.1 Body
- One shape: a **big round head sitting directly on a pillar body**, with no neck.
  - The head is ≈ **45–50 % of the standing height** (helmets and plumes not counted).
  - The body is a slightly flared cylinder ending in a **flat hem**. Legs are usually not drawn: armoured men end in a short
    skin-coloured band under the skirt tabs, and civilians end at the robe hem.
  - Children are the same build, shorter.
- **Arms:** thin dark lines (≈ 2 px at 480p, ≈ 4–5 px at 1080p). They start inside the body edge at the shoulder, curve gently,
  and end in a rounded tip with no hand. They touch props at the prop's edge (a bucket, a scroll, a pointer).
- **Outline:** thin, dark, slightly varied (≈ 1.5 px at 480p). Faces get the cleanest outline; costumes get some texture.

### 3.2 Faces
- **Ordinary people:** a pale peach disc (`#f6dccb`-ish) with soft shading at the lower edge.
  - **Two tiny black dot eyes**, set close together a little below the middle, plus short separate brows.
  - Usually no nose and no mouth. A small dark open oval appears for speech or a shout.
  - Anger = brows slanting down to the middle. Worry = inner ends up.
- **Hair:** soft grey or dark side patches for balding men, a black cap of hair for women and children, hoods for priestesses.
  Hair is drawn as masses, not strands.
- **Named leads** get a *more detailed face* on the same body: nose, ears, sharper jaw, narrow eyes under heavy brows, a beard
  mass, wrinkles for old age. Each lead has one big identity cue (a bald dome, a beard, a crest colour). An old senator's face
  can be almost realistic.
- **Extreme reaction drawings** are separate artwork used for 0.5–2 s close-ups:
  - shock: huge white eyes with red veins, a wide mouth with teeth and a pink tongue (0167, 0265);
  - sorrow: big watery eyes with blue tears, a quivering mouth, blush (0318).
  The helmet, beard or patch stays, so we still know who it is. Then it cuts back to the simple model.

### 3.3 Costume by role
- **Civilians / senators:** a white toga with broad diagonal plum folds.
- **Workers / slaves:** a plain tan tunic with a rope belt.
- **Soldiers:** a bronze or olive dome helmet whose cheek guards cover the face sides, leaving a small face window with dots.
  Crest or feathers (red crest, blue feathers) mark the side. They wear a red or grey tunic, belt and sword, and a cloak for officers.
- **Commanders:** a muscled bronze breastplate, a red cloak, a striped pteruges skirt, and a gold trim.
- **Kings:** a purple robe, a gold medallion, a crown or a distinctive helmet.
- **Crowds:** the same costume classes with varied hair, brows, tilt and height. Only a few move at a time.

### 3.4 Animals
- **Horse:** a lanky chestnut body with real leg joints and small hooves, an irregular darker mane and tail, a white blaze on
  the chest, and **big offset googly eyes** high on the head looking sideways. The horse is the deadpan joke while the riders talk.
- **Elephant:** grey with wrinkle lines, a big irregular ear, a long trunk hanging low, two tusks, small hooded eyes, pale
  toenails, a red saddle cloth and a wooden tower with a rider.
- On the tactical board both shrink to tiny icons.

### 3.5 Acting
- Poses are held and the changes are sharp. The listener stays still with the mouth closed. One arm gesture per line.
- Speech is **white rounded hand lettering with a dark outline** above the speaker, with a short tick pointing at the mouth.
  There is no balloon. It changes in short phrases.
- Gag beats: a pop-in label with a red arrow ("TRUE STORY", "FREAKING OUT"), a light-bulb idea, a character leaning in from
  the frame edge, a 1-frame big word ("WELL").

## 4. Sets (57 % of screen time)
- Illustrated, lightly textured 2D. They are **not photos** and not painterly parchment.
- Ground plane in shallow perspective with a clear standing area and the horizon high. Detail sits at the frame edges, never
  behind faces.
- Set list seen: city square with tiled-roof houses and temples; senate hall with curved benches, columns, red carpet and red
  banners; armoury with mosaic floor; army camp with timber stockade, tents and barrels; dormitory with bunk beds; terrace and
  balcony with columns; prison cell with a table; open desert or plain with a sky gradient and sun or moon; cliff coast.
- **Night:** lower the values, keep warm fire light and the colour of the costumes. Fire is animated flame sprites with red glow on the ground.
- **White cutaway:** pure white, with characters at full colour for comparisons, a quote card, a chess-board analogy, or a lone
  character staring. It is used sparingly (3 %). It is **not** an off-white paper card.
- **Black card:** a character fades up from black for a dark beat.

## 5. Titles and type
- **Big title / chapter word:** heavy rounded sans, white fill, **thick black outline**, slight tilt ("BATTLE OF CANNAE",
  "DECEPTION & TRICKERY"). Over a red splash for a massacre beat.
- Fonts from `@fontsource` to use for this:
  - title: **Lilita One** (or Luckiest Guy);
  - places and speech: **Patrick Hand** or **Fredoka 600**;
  - tags and stats: **Oswald 600** (already installed);
  - year tiles: **Lilita One**.

  These are original choices that do the same jobs; they aren't the source's fonts.

## 6. Audio
- The narrator dominates, with a light music bed. Pops sit on tag arrivals, whooshes only on crash zooms or whip-pans, and
  comic stings on reactions. Master to about −14/−15 LUFS (our pipeline already does this).


Expressions (faces, timing, crash-ins): see `punic-expressions.md`.
