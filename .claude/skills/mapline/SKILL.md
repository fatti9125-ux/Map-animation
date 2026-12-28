---
name: mapline
description: Make map-storytelling explainer videos (16:9 episodes and 9:16 shorts) with this repo's canvas engine. The house style (Dec 2026) is the cartoon atlas for maps (flat navy sea, satellite land, flat faction colours with white borders, emblem tags) cut with light, painted 2D scenes and a calm round-head cartoon cast with dot eyes and stick arms; sound is the voice plus single clean effects, no music. Use when the user asks for a map animation, a geography/history explainer short, a new sample/episode, or changes to the map style, characters, camera, captions, GFX or SFX.
---

# mapline — map-explainer video skill

The engine lives in this repo: `engine/src/core.js` (camera, tiles, fills, text, transitions), `engine/src/characters.js` (peg-dolls, googly eyes, glove arms, props), `engine/samples/*.js` (one file per video), `scripts/` (data, render, audio). The reference study is in `docs/STYLE_GUIDE.md`, `docs/CHARACTER_STYLE.md` and `docs/analysis/`. Read the relevant doc before changing style; **the numbers below were measured frame by frame and override intuition.**

## CURRENT LOOK (Iron Curtain, 14:26, Dec 2026) — read this first, it overrides every older rule below

User's words: *"make sure not to add unnecessary expressions, or changing them fast, use them when necessary and remove noisy bg music add sfx
instead, also map animation bg music also remove … keep the characters style same as shown in clips … bgs also"*.
Working example: `engine/samples/ic5.js` (one sample = people scenes + maps), `ic5/ink.js` (shots), `ic5/maps5.js` (maps),
`ic5/kit2d.js` (cast + paint), `ic5/sets2d.js` (backdrops + props), `scripts/sfx_mix.py` (sound).

- **Faces rest.** Two dots, no brows, no mouth (`face: 'dots'`; lead characters `neutral`). A mood (`sad0`, `smile0`, `frown0`, `oh`) is small, on
  one or two people, only when the line needs it, and **held for the whole shot**. One big reaction per film (here: the guard when Schumann is gone).
  No blinking loops, no face change inside a shot unless an event causes it.
- **Backdrops are flat painted 2D**, light and clean: pale plaster fronts, grey cobbles, bright sky, green field, wood floors, thin dark outline,
  soft shading. No brown ink hatching, no 3D sets. `set('street'|'field'|'road'|'hall'|'press'|'office'|'cells'|'station'|'room'|'strip'|'mesh'|'gallery'|'tunnel', 'day'|'dusk'|'dawn'|'night')`.
  Night stays readable: people keep their colours.
- **West is left and East is right** in every scene, the same as on the maps.
- **Camera in scenes:** nearly still, a slow 4–6 % push. Energy comes from cuts on the word, people walking (rock + hop) and things arriving.
- **Pace:** 80 shots in 310 s. A scene shot is 1.2–4 s; a longer map keeps adding something at least every 3 s.
- **Sound: the voice and single effects only.** Never `make_audio.py` for this look (it adds music). Use `python3 scripts/sfx_mix.py out/NAME`:
  steps, boots, wire, stamp, cell door, blocks, engine, train, bark, alarm, shutter, counter ticks, soft pops. No pad, music, crowd or wind
  bed; between two effects there is only the voice. Whole mix −15 LUFS. Effects dip 5 dB while the voice speaks.
- **No harm shown:** a trip-wire shot shows the flash and the person already on the ground, frightened, never a wound.
- **Checks before the render:** every `at('phrase')` must match the transcript once; stills of every shot at ~70 % of its length; heads off maps,
  signs and flags; map titles in the empty corner, not over the city.
- **Long films:** one scene file per 5 min (`ink.js`, `ink6.js`, `ink7.js`; maps `maps5.js`, `maps6.js`), all driven by one word list of the
  whole voice-over. `at()` in the later files starts searching at that file's first second, so repeated phrases resolve to the right place.
- **A tool is drawn in the hand:** `handF(x, y, h, f, armF, foreF)` gives the front hand for a pose. Put the handle's grip there (shovel, hammer,
  cutters). Look at tool shots at 1280 px or larger; on a contact sheet a hammer floating beside the hand is easy to miss.
- **Dry run before a long render:** `node scripts/render.mjs --sample NAME --dry --w 640 --h 360` draws every frame (26,000 in under 2 min) and
  lists frames that throw. Stills alone missed a map that failed only in its first 0.2 s.
- **4K:** `setPlateScale(2)` and `keepSets(8)` when W > 2400, or painted backdrops look soft.

### Ancient wars in the CURRENT LOOK (working example `engine/samples/romepersia.js` + `rp/`)

- `rp/kit.js`: the cast (legionaries, Parthian archers, cataphracts, kings) and `mount()` for riders: `go` stand/walk/trot/gallop, `arms` rein/aim/loose/couch/up/point,
  `turn: 1` shoots back over the horse's tail. `kneel()`, camels with arrow packs. `rp/sets.js`: backdrops, siege machines, eagles, fire, arrows, flags.
- `rp/tools.js`: `legion()` block, `riders()` line, `square()` hollow square, `circle()` archers riding round it, `shots()` arrows. Use these before drawing a new crowd.
- Big formations need the `field` backdrop (horizon near the top). On `plain`, riders behind the square end up in the sky.
- `rp/maps.js`: `front(t, k, off)` draws the glowing frontier, `slide(off)` recolours the land when it moves; `score()` is the Rome : Persia board. Keep little armies on land, and year tiles away from them.
- Losses are told with a helmet, a sword in the ground, an empty hill or a face. Never show wounds or a body.
- Whisper splits "30,000" into "30" + ",000": join the two before writing the timeline, or `at('around 30000')` finds nothing.
- Titles say only what the voice says at that moment.

#### Acting (user, 28 Dec 2026: "characters showing no expression, and not properly animated") — required in every people scene
- **Never leave a figure standing with a neutral face.** Each person needs a feeling that fits the sentence and a gesture that shows it. Calm-only casts were rejected.
- Use the acting layer `engine/samples/rp/act.js` (through `rp/kit.js` `person` / `mount` and `rp/tools.js` `legion` / `riders` / `square`):
  - `face: [[0, 'smug'], [1.1, 'shock']]` and `do: [[0, 'folded'], [1.1, 'scared']]`, in seconds since the shot began. Put the change **on the word**. One or two changes per shot, then hold.
  - Crowds: `mood` (calm stern war fear terror sad joy tired smug mean doubt hit) gives each member another face; `do` with `some: 3` lets every third one act.
  - Speaker: `say: [[t0, t1]]` moves the mouth and `do: 'talk'` the hand. Listeners react a little later.
  - Riders: `arms` = rein up couch charge aim shoot loose order raise laugh point wave.
- Camera for reactions: `crash(u, t0, A, B)` (crash-in), `jolt(u, t0)` (impact shake), shot options `{ whip: 1 }`, `{ dive: 1 }`, `{ crash: t0 }` (adds the whoosh).
- **Shields must not hide faces.** Keep the shield row below the eyes. Keep titles off heads and bodies: use the sky band or the empty side.
- Small armies on maps act too: `troop(..., { to: [dx, dy, start, seconds], mood, do })` marches them.
- Check with a model sheet (`--sample rp/test3`), two stills per shot (0.3 s after the cut and near the end), and motion strips 0.1 s apart.

#### Long films: write shots with the short scene language (`engine/samples/rp/scene.js`, examples `rp/p3.js` … `p6.js`)

- `S('spoken phrase', 'set:light', camA, camB, (u, t) => [...], {...})` is one acted shot that starts on a spoken phrase. `m: ['later phrase']` makes marks `a`, `b`, `c`, and faces, arms,
  titles and sounds all hang on the same marks: `P('trajan', x, y, h, 'worried a:shock a+.6:sad', 'idle a:recoil')`, `T: [['TOO OLD', 960, 160, 110, 'a']]`, `s: [['a', 'pop', .5]]`.
- `R()` is a rider, `block()` a crowd of any people, `legion()` Romans with standards, `M()` a map shot (`Mp.base`, `tag`, `arrow`, `troop`, `route`, `pin`, `year`). `crash`, `jolt`, `whip`, `dust`, `score` are options.
- About 10 shots a minute per 10-15 lines of code; one new picture for every sentence, a map every 3-5 shots.
- People: `rp/cast.js` + `rp/cast2.js`; places and props: `rp/sets.js`, `rp/sets2.js`, `rp/sets3.js`. Look at `--sample rp/test4` before drawing a new one.
- Maps: draw one clip for all circles of the same colour, or faint seams show. Put big titles at the bottom of a map (y 985) and keep place names away from the arrows.
- Sacred or revered people (here Khalid ibn al-Walid and Sa'd ibn Abi Waqqas): calm, dignified, no comic faces, no crash zoom. Tell the user how they are shown and offer riders without faces instead.
- Death is only suggested: a cloak and a crown on the floor, a fallen helmet, faces that react. No wounds.
- 4K: render pieces of 28 s (`--from --to`) with 3 workers, then join with `-c copy`. Finished pieces can be reused when only the end of a film is new (the joint must fall on a piece edge).

### Vertical shorts in the CURRENT LOOK (9:16; working example `engine/samples/ic_short_wall.js` + `ic5/setsv.js`)

"Resize it, the characters and everything": **re-stage every scene for the tall frame; never crop or shrink the 16:9 film.**

- **Story:** one complete arc cut from the user's own voice-over with `scripts/splice_ranges.py` (up to ~2 min). Transcribe the finished cut again to prove that no word is clipped.
- **Design units 1080 x 1920.** Bands: titles y 170-430, picture 440-1360, captions at y 1490; below ~1560 only floor or map, because the app puts its buttons there.
- **Sets:** `vset(name, kind)` in `setsv.js` (street, meadow, strip, press, room, check, gallery, dawn): 1400 x 2150 plates with high houses and deep perspective, so the height is used. Build new ones the same way with `tall(g => …)`.
- **People are bigger than in 16:9:** leads 700-850 units high, close-ups 1100-1350, front crowd row about 640, back rows 520 and 430. Two or three people in front, the rest in depth. Heads stay under the title band.
- **Maps** run north-south: Europe about 24 degrees wide, Germany 9.6, Berlin 0.72. Line and label scale is 1.5 x U. Put place tags beside the shape, never under the captions.
- **Captions:** at most 3 words, each phrase split evenly, Lilita One 92, the spoken word in gold. Titles auto-fit to 980 wide.
- **Pace:** 45-50 pictures in 2 min; cut inside a shot when it passes 3 s. The first title is on screen at frame 0.

## HOUSE STYLE (Dec 2026): cartoon-atlas maps + ink-puppet 3D sets + round-head cartoon characters — read this first, it overrides older look rules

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

### Characters: the ROUND-HEAD cast (user's choice, 24 Dec 2026 — replaces the ink-puppet *people*; maps and sets stay)

The user approved the cartoon-atlas maps and the ink-puppet 3D sets ("map style is good, and the bgs of characters scenes
are good too, only problem is characters") and asked for the *Second Punic War Part 3* character style. It is built in
the ink-puppet engine as `PUP.toon()` (`engine/roundcast.js`), switched on for a whole film by
`window.PUPPET_STYLE = 'round'` at the top of `cast.js` (the skill's film template has it on). Same joint names as the
ink puppets, so every pose, crowd action, prop, mouth and shot keeps working; the cast tables in `cast.js` are unchanged.

Anatomy (v2, after the user's correction "proper 2 stick figure arms, look again at the characters anatomy, animals anatomy"; measured on
clips 0008, 0015–0016, 0089, 0279, 0287, 0319):
- **Two arms, always both visible, in front of the clothes.** Each is one thin black curved stroke (11 px on a 300 px head) from the true shoulder,
  about 0.6 head long, bending in a curve at the elbow. **No hand blob, no dot, no glove**; the line's end is the hand and grips the edge of the prop.
  Near arm at the back shoulder, action arm at the front shoulder. Dark suits get a hairline light edge so the arms still read. Never hide an arm behind the body.
- **Ordinary people:** a true circle for the head, about half the figure. Bead eyes wide apart on the facing side (0.3 and 0.76 of the radius), small
  hand-cut wedge brows sitting close to them, no nose, no ear, no resting mouth. Hair has a rough grainy edge and is painted on the dome.
- **Leads (`lead`)** never use the round base head: own contour (dome, cheek, jaw, chin), ear, drawn nose line, narrow white eyes under heavy lids, short mouth,
  a few age lines (`old`). Give each lead different numbers.
- **Body: narrower than the head** (about 0.65–0.75 of its width), slightly flared, folds, **wavy hem over ONE flat base block** (skin colour for
  bare legs; trouser colour with a centre seam and a thin shoe strip for modern dress). **No separate legs, no feet, no walk cycle: people waddle.**
- **Costume is specific:** collar, placket, pockets, lapels, mail rings, breastplate, skirt strips, cloak and brooch. Thin outline (5.5 px), thinner lighter inside lines.
- **Horse (`PUP.horse`):** deep chest, dipped back, arched neck, **long tapered muzzle**, two **big white eyes high on the head with small pupils looking
  different ways** (the far one passes the outline), ragged locks for a mane, slim jointed legs with knee / hock / fetlock and grey hooves. About 1.5× a person's height.
  A rider's flat base sits on the saddle.
- **Elephant (`PUP.elephant`):** domed skull, two big uneven ears, **small hooded worried eyes**, the **trunk hangs down** in three moving pieces nearly to the
  ground, two thin layered tusks, heavy legs with a knee crease and white nails, tufted tail; optional cloth and tower with a crew man.
- **Limbs grow out of the body:** flat coat colour, no side shade on limbs, outline only down the sides, so no seam shows at shoulder or neck.
- **Acting:** the reference economy — hold still, change one thing (head tilt, one arm up, brows) on the word; only the
  speaker gestures. No bouncing heads.
- **Original designs only:** copy the construction, never the source's specific characters (e.g. its eye-patch
  commander, its narrator mascot), emblems, fonts or jokes. Real people get their own cue (Churchill: receding white
  side hair, dark suit, blue spotted bow tie).
- **Model sheets first:** open `lineup.html` (everyone), `?m=poses&k=name` (16 poses) and `?m=animals&k=rider` and fix anatomy there before `check.js`.
- Keep name tags off people: with these taller heads put `tag()` in the empty top corner (y ≈ 110–130), not across a body.

#### Expressions (user, 24 Dec 2026: "give some expressions … analyze each little details … add maps, don't make it too slow")

Full study: `docs/analysis/punic-expressions.md`. Code: `engine/faces.js`. Sheet: `lineup.html?m=faces&k=name`.
- **Swap, pop, hold.** A face is a replacement drawing changed in one frame on a word, with a small head pop, then held still. No morphing, no constant bobbing.
  `actor('guard', st(), x, z, { f: 1, face: [['neutral'], [at('he jumps', .1), 'shock'], [at('wire'), 'worried', [1, 1]]] })` (third entry = where the eyes look).
- Moods: neutral smile happy relief smug · angry determined teeth shout · worried nervous scared shock gasp · sad awe · suspicious confused tired strain dizzy.
- **Escalate** (calm → brow → teeth → red shout) instead of starting at the maximum. **One extreme face per picture**, neighbours plain.
- **Crowds:** add a mood: `crowd('westStand:shock', …)` (calm worry shock joy anger stern doubt tired sad fear); wrap the placement in `jolt(fn, s)` to make them jump.
- **Crash-in on the reaction:** `const b = crash(at('word'), wide, close, [38, 30]); …; draw(); rush(b);` The new face lands about .1 s into the blur.
- Hands go to the face in a shock or when moved; hide the weapon (`hide(actor(…), 'itemF')`) so it does not cover the eyes.
- **Pace:** something new every 1–2.5 s: a cut, a crash-in or a face. People shots 1.3–3.5 s.
- **More maps:** never leave more than about 15 s of people without a map. Use 1.5–2.5 s cutaways that say one thing (where we are, a line that stops
  people, one arrow over it, years running), and cut 1.5–2.5 s of faces *into* long map stretches.
- **Hybrid assembly:** name the map placeholders `map('…')` in `shots.js`; `scripts/assemble_ironcurtain.py maps` renders exactly those ranges, `… cut INK OUT` joins them.
  Then `python3 scripts/pace_video.py OUT.mp4`: no wait for something new may be longer than 3 s.

### Sets: the INK PUPPET look (user's choice, Dec 2026 — replaces the flat 2D sets; its people are replaced by the round-head cast above)

**The map keeps the cartoon atlas above.** Everything that is *not* a map (people, animals, places, close-ups) is
made with the **`ink-puppet-documentary` skill** (`.claude/skills/ink-puppet-documentary/`, analysis in
`docs/analysis/ink-puppet-style.md`). Read its `SKILL.md`, `references/style.md`, `characters.md`, `sets.md` and
`shots.md` before building a set scene. The round-head `cartoon2` cast and the flat 2D sets in `engine/src/cartoon.js`
are **superseded** for new work (keep them only for tiny map tokens).

- **Look:** flat jointed paper puppets seen from the side, standing in **real 3D sets with real light and long shadows**
  (three.js). Dark-brown ink on every edge, **pen hatching** in shadows, brush texture on every surface, muted printed
  colours (earth, stone, straw, slate blue, one strong red). No smooth gradients, glow or photos.
- **People (data):** built from parts in `cast.js` and drawn as the round-head cast above (`gear` head/helmet, `col` tunic, `cloak`, `cuirass`, `itemF`/`itemB`
  weapons, `horse`). Round joints, real arms and legs, hands that hold props, moving mouths for speakers.
  - Period kit: for Rome / Celts use `galea`, `cent`, `ghelm`, `scutum`, `gladius`, `pilum`, `signum`, `aquila`,
    `gshield`, `carnyx`; check each century before choosing.
  - **One colour family per side, the same as the side's map colour** (map brick-red side = red tunics/shields,
    map blue side = blue/steel). A viewer must tell the side from a 60 px figure.
  - The lead has an outline nobody else has (cloak, bare head among helmets, crown). Original designs only.
  - Armies are lists of 3–6 people repeated by `crowd()`; poses `Hold, Stand, Fight, March, Run, Cheer, Mourn, Fallen …`.
  - Deaths with restraint: still figures, distance, mourners. No blood.
- **Sets:** `town`, `castle`, `river` (bridge), `field`, `room` (tent / hall / study). Build a new `sets/<name>.js` when
  the place matters, with **real measurements** noted in `sources.md`. Moods `noon, late, dusk, dawn, night, grey` tell
  the time; keep one mood per stretch of story.
- **Camera in sets:** moves in depth, 1–4 m a shot, eased, one direction; fov 28–36 for faces, 38–46 for scenes; eye
  1.7 m by people, 3–5 m for a group, 9 m+ for an army; never straight down. Foreground / middle / distance in every
  picture; faces never covered.
- **Speech:** characters are **voiced** (`NAME [tone]: line` in the script) and their mouths follow the recording;
  only the speaker moves hands. 1–3 short lines a minute, marked "adapted" or "imagined". No lettered speech balloons
  in set shots.
- **Reaction close-up:** a close camera (fov 28–32) on the listener with a pose change (`head`, `torso`, `armF`), not a
  separate cartoon drawing.
- **Lettering in sets:** one at a time — slate plank `tag()` for a name/date/number, `who()` for a speaker's name,
  gold `circle()` / `measure()` / `route()`; the small parchment ribbon `label()` only for a place in the set (never a
  parchment card or page; see the user's no-paper-card rule).
- **Flags at every faction mention:** in sets use `banner(colour, …)` in the side's colour / emblem; on the map the
  emblem tiles.
- **Its own rules stay:** `t`-only frames (`hash(i)`, never `Math.random`), camera before people, people face where they
  go, moving = moving pose, shots pinned to words (`at()`/`since()`), speaker in the picture, honest captions.
- **Its approval gate is the user's:** `render.js` and ElevenLabs refuse until the script is approved with
  `guard.py approve --by "<name>"`. Only run that after the user says in chat that they approve the exact script.
  Never approve for them or work around the gate.
- **In this container:** Chromium is at `/opt/pw-browsers/chromium` (`CHROME=/opt/pw-browsers/chromium`); software GL
  renders ~0.6 s a frame, so `check.js` on 45 s takes ~3 min. `espeak-ng` is not installable here, so stand-in voices are
  silent unless the user gives a VO or recordings.

### How one film combines the two looks
1. **One script, one voice timeline.** Write `script.txt` in the ink-puppet film folder (narration + a few voiced
   lines), run its `voice.py` / `timeline.py`. `data/timeline.json` holds the word times for *both* looks.
2. **Shot table:** every beat is either `MAP` (cartoon atlas, this repo's engine) or `SET` (ink puppet). Map visits every
   ~15 s for ~7 s; set scenes carry the people. A battle can be a map battle board *and* an ink-puppet clash in turn.
3. **SET shots** live in the film folder's `shots.js`. For a MAP beat put a placeholder shot there
   (`shot('MAP Rubicon', at('…'), …)` that draws a plain frame), so its timing stays pinned to the words.
4. **MAP shots** are an `engine/samples/<ep>_map.js` scene whose cues come from the same `timeline.json` (load it like
   the VO JSON and use `at()`); render each map beat with `render.mjs`.
5. **Assemble:** cut the map renders over the placeholder ranges with ffmpeg (hard cuts on the word), then mix the
   film's `mix.py` audio under it. Check the joins with stills at every cut.
6. Run both checkers: ink-puppet `node tools/check.js` (+ look at every sheet) and this repo's `pace_check.mjs` for the map
   beats (nothing still > 3 s).

**Lessons from the Rubicon hybrid test (`out/rubicon_ink_test.mp4`, 23 Dec 2026):**
- **Ink renders fade at both ends** (in over 0–0.5 s, out from DUR−1.6 to DUR−0.3 s). When an ink section is cut between
  map beats, trim it to `0.5 → DUR−1.6 s` so the joins are hard cuts, or give the ink film a longer `tail` in `film.json`.
- **Audio rates differ:** the map engine writes 96 kHz, ink `mix.py` 48 kHz. Resample both to 48 kHz stereo
  (`aformat=sample_rates=48000:channel_layouts=stereo`), add 30 ms fades at each join, lower the ink mix ~3 dB
  (it is mastered to −14 LUFS), then `loudnorm=I=-15:TP=-1.5` on the whole film.
- **Video:** `fps=30, scale=1920:1080, format=yuv420p` on every part before `concat`, then x264 CRF 18.
- **Speed here:** ink `render.js` ≈ 2.1 frames/s (2 workers, software GL), so ~18 s of set scene takes ~4.5 min;
  map beats render ≈ 1 frame/s per worker. Plan long films chapter by chapter.
- **Root container:** `render.js` needs `--no-sandbox` as root (patched in the skill copy and in `films/RubiconTest`).
- **Map beats must keep moving inside the ink film too:** pin → tag → fill → crash zoom, each ≤ 3 s apart; the map
  is where the year tiles, emblem tags and arrows live (ink sets carry banners and the slate `tag()` instead).
- Check stills at 0.1 s before and after every join (map → set, set → board) before sending.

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
Before a full episode, make a **~30 s test**: one cartoon-atlas map visit (pin → tag → fill change → hold), one
ink-puppet two-character scene in a set with a gesture and a close reaction shot, and one battle beat (map board or
puppet clash). Show stills / the preview to the user and get approval before scaling up.
`engine/samples/cartoon_test.js` is the approved-direction reference for the map part only.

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

## User preferences for character scenes (older; **superseded by the ink-puppet section above** for new work)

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

## Characters (older peg-doll notes; superseded by the ink-puppet section above for new work)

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
