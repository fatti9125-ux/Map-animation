# Places: sets and the map

Picture of all of them: `references/pictures/sets.jpg`. The first lines of each file in `sets/` give its measures. Read them before you place anybody.

## Ready sets

| Set | What is where | Switches (undone by every `stage`) |
|---|---|---|
| `town` | Walled hill town. Wall face at z = 0, looking to +z. Gate at x = 0. Wall walk at height `SETS.TOWN_WALL` (5.2), z about −1. Square with a fire at (0, −29), houses round it. Outside, a road runs down a slope | `S.gate(0..1)`, `S.burn[i].visible` (26 roof fires), `S.sacks[i]`, `S.gran`, `S.ban[i]`, `S.torch[i]`, `S.fire`; air `dust, smoke, spark` |
| `castle` | Stone castle on level ground. Front wall at z = 0, gate at x = 0, round towers at x = ±34, wall walk at `SETS.CASTLE_WALL` (8), great tower at (0, −40), 25 m high. Dry ditch at z 6 to 14 with a bridge at x = 0. Camp at z 70 to 112 | `S.gate(0..1)`, `S.bridge`, `S.tents`, `S.ban[0..3]` (2 and 3 in the camp), `S.torch[i]`; air `dust, smoke` |
| `river` | A river 15 m wide with a timber bridge along x at z = 0. Deck height `S.DECK`, x −10 to 10; people on it stand right by themselves. Water height `S.WATER`. Free middle span for a boat. The river winds away behind | `S.boat` (off; `.visible`, `.position`, `.rotation.y`), `S.ban[0]` left bank, `S.ban[1]` right bank; air `dust, smoke` |
| `field` | Open country. A road along x at z = 0, a hill at (46, −104), a river at z 49 to 73 | `S.farm`, `S.crop`, `S.burn[i]`, `S.wag[i]` (carts), `S.ban[i]`, `S.torch[i]` are off until you turn them on; carts, banners and torches also need `.position.set(x, y, z)`; air `dust, smoke` |
| `room` | Indoors by lamplight. Table in the middle, people behind it at z about −1, camera at z 3 to 5 | `S.set('plan')`, `'scroll'` (tent) or `'study'` (stone room), called in every shot |
| `map` | The painted map from `map_data.js`, on a table, camera above | `S.arrow(id, points, width, colour).grow(k)`, `S.burnAt('town')`, `S.towns.name.visible` |

On the wall walks a parapet reaches to the chest. Someone who should be seen from outside stands on a step: `{ y: SETS.TOWN_WALL + .5 }`.

Use a ready set as raw material: other colours, no tower, a second wall. A film whose place is its subject (one bridge, one ship, one pass) needs its own set.

## The map

`map_data.js` holds the coast, rivers, mountains, tinted areas and towns in longitude and latitude. The coast in the template is invented. For a real place, put in 20 to 60 points per coastline, from a public-domain source such as Natural Earth, and check each town's position in two places. Write in `sources.md` where the outline comes from. If a route or border is a guess, draw it dashed and say so.

`S.at(longitude, latitude)` gives the place in the set, for `label` and `camera`. Go close: a map that fills the picture with two towns and one arrow is clearer than a whole continent. Three to six seconds are enough.

## A new set

Make `sets/<name>.js`, and add it to `index.html` beside the others. This one is complete:

```js
// SET 'shore': a beach. The sea lies at z < 0, the land rises towards +z. A long boat is drawn up at (0, 4). S.boat can be switched. Air: S.dust
(() => {
const { T, hash, box, solid, puffs } = E, { M, strip, yOn, pole, treeAt, ridge, world } = KIT;
SETS.shore = () => {
  const S = world(new T.Scene(), { fog: [120, 440], ext: 50 }); S.focus = [0, 0, 6];              // focus: where the sunlight and its shadows are centred
  const PR = [[-6, -1.6], [2, -.2], [9, .5], [30, 2.4], [70, 6], [200, 9]];                        // the ground seen from the side: [z, height]
  S.Y = (x, z) => yOn(PR, z);                                                                      // people stand on this
  S.add(strip(PR.slice(0, 4), -200, 200, 14, 'road'), strip(PR.slice(3), -200, 200, 24, 'grass'));  // swept along x; 14 and 24 = metres per repeat of the texture
  S.add(strip([[-400, -.35], [1.2, -.35]], -400, 400, 22, 'water'));
  S.boat = new T.Group(); const hull = [];
  for (let i = 0; i < 9; i++) { const a = -5.6 + i * 1.4, w = q => 1.5 * Math.sqrt(Math.max(.02, 1 - (q / 7) ** 2)); for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { const y = .25 + r * .4 + .02 * a * a; hull.push(pole([a - .8, y, s * w(a - .8) * (.7 + r * .15)], [a + .8, y, s * w(a + .8) * (.7 + r * .15)], .34)); } }
  hull.push(pole([6, 1, 0], [7.4, 3.4, 0], .3), pole([-6, 1, 0], [-7.4, 3.2, 0], .3), box(-5, .2, -.5, 5, .34, .5));
  S.boat.add(solid(hull, 2, M.wood)); S.boat.position.set(0, .05, 4); S.boat.rotation.y = .5; S.add(S.boat);
  for (let i = 0; i < 22; i++) { const x = (hash(i) - .5) * 260, z = 42 + hash(i * 3) * 50; treeAt(S, x, S.Y(x, z) - .2, z, 7 + hash(i * 5) * 4, i); }
  S.add(ridge('#93a5aa', 380, 34, 4)); S.dust = puffs(80, 0); S.add(S.dust);
  S.reset = mood => { S.boat.visible = true; };                                                    // everything a shot may switch goes back to rest here
  return S; };
})();
```

**Ground.** `strip(profile, from, to, metresPerRepeat, texture, { along })` sweeps a side view, a list of `[position, height]`, along x. With `along: 'z'` the list is read as `[x, height]` and swept along z, which is how a river or a road that leads into the distance is made. `n: 60` cuts it into pieces along its length, and `wob: .3` makes these uneven. `S.Y(x, z)` must describe the same ground, or people float or sink. For a bridge, a platform or stairs, let `S.Y` return the height of the deck where there is one: `S.Y = (x, z) => Math.abs(x) <= 10 && Math.abs(z) <= 1.7 ? S.DECK : S.ground(x, z)`. `sets/river.js` shows a deck, water, a boat and a river that winds.

**Bodies.** `solid([geometries], metresPerRepeat, material)` joins `box(x0, y0, z0, x1, y1, z1)`, `cyl(r0, r1, h, x, y, z, sides)` and `pole([from], [to], thickness)` into one object that catches light and gets ink lines. Put hundreds of parts into one `solid`: it is much faster than hundreds of objects.

**Ready-made.** `house(w, d, wall, roof)`, `tents([[x, y, z, turn, size], …])`, `banner(colour, 'bull' | 'boar' | 'wheel' | 'plain', height)` (plain has one stripe: the honest choice when the real sign is unknown), `treeAt(S, x, y, z, height, kind)`, `ridge(colour, radius, height, seed)` for far hills, `E.flame(w, h, seed)`, `E.puffs(n, 0 dust | 1 smoke | 2 sparks)`.

**Materials** `M.`: `stone, ash, dark, murus` (stone with timbers), `wood, beam, pale, char, thatch, daub, leather, wicker, iron`. **Ground textures** for `strip`: `field, grass, mud, soil, road, water`.

**Real measures.** Look up the width of the river and the height of the wall, use them, and note them in `sources.md`. The set is then an argument and not only a decoration: when the ditch really is eight metres wide, the viewer sees why nobody jumped it.

**Then look.** Write one trial shot per mood, run `check.js`, and look for gaps under walls, floating people, textures much too large or small, and shadows that end too early (raise `ext` or move `S.focus`).
