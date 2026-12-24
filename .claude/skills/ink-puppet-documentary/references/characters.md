# Characters: `cast.js`

> **House characters (24 Dec 2026, anatomy v2):** the template draws the **round-head cast** from `engine/roundcast.js`,
> switched on by `window.PUPPET_STYLE = 'round'` in `cast.js` (delete the line for the ink-puppet people). All options below still work,
> plus `lead: 1` or `lead: { dw, top, cheek, jaw, chin, cw }` (own head contour, ear, nose, narrow eyes), `brow: 'angry' | 'worried'`,
> `old: 1`, `glasses: 1`, `drape: '#…'` (toga edge), `hem: 200…260`, `strip` (skirt strips). Animals: `PUP.horse`, `PUP.elephant({ cloth, trim, tower: 1, crew })`,
> `PUP.pig`, with `pose.horseStand / trot / gallop`, `elephantStand / elephantWalk`, `pigWalk`. Anatomy rules: mapline skill, "Characters: the ROUND-HEAD cast".
> Check sheets before `tools/check.js`: `lineup.html`, `lineup.html?m=animals&k=rider`, `lineup.html?m=poses&k=name`.


Pictures: `references/pictures/round_cast.jpg` (the round-head house cast), `references/pictures/people.jpg` (everyone who is ready), `clothes_and_things.jpg` (every head, weapon and object with its name), `poses.jpg`, `crowds.jpg`. Look at them before you choose.

## A person

```js
guard: { col: '#a5382c', gear: 'kettle', sleeve: '#8f95a3', leg: '#8f95a3', beard: '#4a3020', itemF: 'spear' },
```

Only `col` is required. Change an existing person rather than starting from nothing.

| Part | Options |
|---|---|
| Head (`gear`) | hair: `hair`, `modern`, `crop`, `receding`, `swept` (long), `knot`, `braid` · cloth: `linen` (cap), `hood`, `scarf` · medieval: `coif`, `kettle`, `nasal`, `helm` (closed), `crown` · ancient: `galea`, `cent` (cross crest), `ghelm` |
| Its colours | `hair`, `hood`, `scarf`, `metal`, `plume` |
| Face | `skin`, `beard`, `mous`, `look` (eyes: −4 back to 4 forward) |
| Tunic | `col`, `long: 1` (to the ankles), `trim` (hem), `stripe`, `check` (tartan), `belt`, `mailT: 1` (chain mail), `shirt: 1` (short mail over cloth), `cuirass` (breastplate), `emblem: 'lion'` or `'chev'` with `emC` |
| Arms and legs | `sleeve`, `fore` (forearm; the skin colour for short sleeves), `leg`, `shin`, `legCk` (checked trousers), `wrap: 1` (leg bindings), `shoe` |
| Over it | `cloak`, `mantle` with `mCheck`, `torque: 1` (gold neck ring), `pack` (rucksack) |
| Near hand `itemF` | `sword`, `gladius`, `lsword`, `axe`, `spear`, `pilum`, `falx`, `staff`, `bow`, `torch`, `torchLit`, `pick`, `letter`, `wtab` (writing tablet), `signum`, `vex`, `aquila` (standards), `carnyx` (war horn), `basket`, `bundle`, `grain` (sack), `meat`, `babe` |
| Far hand `itemB` | `shield` (small, pointed), `kshield` (kite), `rshield` (round), `gshield` (long), `scutum`, or `bow`; colours `shC`, `shD`. The standard `vex` can carry a number: `num` |
| Horse (`horse`) | `{ col, mane, blaze: 1, saddle: '#…' }` for `'h:name'` |

Skin colours that work with the ink: `#e8b98e`, `#d9a47a`, `#c98f66`, `#8f5f40`, `#6d4630`. Choose them for the place and the time.

## Armies and folk

```js
const armies = { guards: ['spearman', 'swordsman', 'crossed', 'spearman'], … };
```

An army is a list of 3 to 6 people; the crowd repeats them. The name plus an action is the crowd: `'guardsMarch'`. Every new army has all actions at once. Three to six different people are enough. Mix heads and heights, not colours.

## Who is who

- **One colour family for each side**, and keep it to the last frame. A viewer should know the side from a figure 60 pixels high: red against green and blue, steel against cloth.
- The main person needs an outline nobody else has: a cloak, a crown, a bare head among helmets.
- Colours are muted, like old printing ink. Pure `#ff0000` tears the picture apart.
- **What belongs when**, roughly, for western Europe. Check it for your place and year:

  | Time | Heads | Shields and arms |
  |---|---|---|
  | Celts and Romans, about 100 BC to AD 150 | `ghelm`, `swept`, `knot`; `galea`, `cent` | `gshield`, `lsword`, `carnyx`; `scutum`, `gladius`, `pilum`, `signum`, `aquila` |
  | about 800 to 1100 | `nasal`, `hood`, `linen`, `swept` | `rshield`; `kshield` from about 1000; `axe`, `spear`, `sword` |
  | about 1100 to 1200 | `nasal`, `coif` | `kshield` |
  | about 1200 to 1350 | `kettle`, `coif`, `helm` | `shield`; `emblem` on the coat |

- The clothes should fit the time. A helmet from the wrong century is the first thing people write under a history video. When you are not sure, choose plain cloth and a simple cap, and note in `sources.md` what the clothes are based on.

## Speakers

`speaks` links the name in the script to a person, so that the right mouth moves:

```js
const speaks = { GUARD: 'guard', RIDER: 'h:rider' };
```

`'h:rider'` means mounted. If the same person speaks on foot and on horseback, use two names in the script.

## Expressions (round-head cast)

Every person has 22 faces (`engine/faces.js`): neutral, smile, happy, relief, smug, angry, determined, teeth, shout, worried, nervous, scared, shock, gasp, sad, awe,
suspicious, confused, tired, strain, dizzy (and plain). See them all with `lineup.html?m=faces&k=guard,king`. In `cast.js`, `face: 'tired'` sets a resting face.
In a shot: `actor('guard', st(), x, z, { f: 1, face: [['neutral'], [at('the word', .1), 'shock'], [at('later'), 'worried', [-1, 0]]] })`. The third entry turns the eyes
(`[1, 0]` ahead, `[-1, 0]` back, `[0, -1]` up, `[0, 1]` down). Faces swap in one frame and hold; blinking is automatic; the mouth of a speaker still follows their recording.
Animals: `beast: 'scared'` (eyes only). Crowds: `folkStand:shock`; moods are calm, worry, shock, joy, anger, stern, doubt, tired, sad, fear.

## Animals

`PUP.pig({ col })` with `pose.pigWalk`, `PUP.horse({ col })` with `pose.horseStand` and `PUP.elephant({ cloth })` with `pose.elephantStand` / `elephantWalk` build a single animal: `const p = PUP.rig(PUP.pig()); S.add(p); p.pose(pose.pigWalk(t * 8)); p.at(x, y, z, 1)`. Make it once (`S.myPig = S.myPig || …`), set `p.visible = true` in the shot, and switch it off in every other shot that uses the set.

## A new object or helmet

In `engine/puppets.js`, `IT` holds the objects and `gear` the heads. Each is a box and a drawing in puppet pixels (400 px = 1 m), painted with three helpers: `wash(g, poly([...]), colour, seed, { b: box, n: strokes })` gives a painted shape with an ink edge, `line(g, points, width, colour)` a stroke, `shade(colour, ±.3)` a lighter or darker tone. Copy the nearest one and change it. The hand is at `[0, 0]`; a spear points up, which is minus `y`. If something is cut off at the edge, enlarge its box `b`.
