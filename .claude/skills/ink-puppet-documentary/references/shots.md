# Shots: everything `shots.js` can do

Contents: [how a shot is built](#how-a-shot-is-built) · [time](#time-pinned-to-words) · [places and light](#places-and-light) · [camera](#camera) · [people](#people) · [facing](#facing) · [speech](#speech) · [crowd positions](#crowd-positions) · [air, fire, missiles](#air-fire-missiles) · [lettering and marks](#lettering-and-marks) · [special pictures](#special-pictures) · [recipes](#recipes)

Units are metres. A person is about 1.8 m tall. `y` is up; `+z` points out of the sets towards the viewer's usual side. Everything here belongs to `FX`; the first line of `shots.js` unpacks the names you use.

## How a shot is built

```js
shot('The rider', at('Tonight', -.15), (t, u, k) => {
  const S = stage('town', 'dusk');                                              // 1 place and light
  camera([-9, 4, 27, 1, 2, 30], [-8, 4, 24, 1, 2, 26], 42, k);                  // 2 camera, always before people
  actor('h:rider', pose.trot(t * 9), 0, 44 - u * 5, { f: [0, -1] });            // 3 people
  trail(S.dust, 24, i => [hash(i) - .5, S.Y(0, 46 - u * 5), 46 - u * 5 + hash(i * 3) * 4], { s: .7 });   // 4 air
  draw();                                                                       // 5 paint
  tag('NIGHTFALL', 110, 850, u - .3);                                           // 6 lettering, on top
});
```

`t` = film time in seconds (use it for breathing, walking, waving), `u` = seconds since the shot began (use it to move people), `k` = 0 to 1 through the shot (use it for the camera). A shot lasts until the next one begins. Names appear in the check report and can be used in `sound.json` as `"#The rider"`, so keep them short and different.

The function runs twice for each picture, once for a moment ahead, to see where people are going. So it must not count or remember anything.

## Time, pinned to words

| | |
|---|---|
| `at('phrase', offset, nth)` | when the phrase starts. `offset` in seconds; `nth` = 2 for its second appearance |
| `after('phrase', offset, nth)` | when it has been said |
| `since('phrase')` | inside a shot: seconds since it started; negative before that |

Phrases are taken from the script word for word; capitals and punctuation do not matter. A phrase that occurs twice needs one more word or `nth`. Start a cut .1 to .3 s **before** its word: a picture that is a little early feels right, one that is late feels like a mistake.

Turn time into movement with `ss(a, b, x)` (0 to 1, soft at both ends), `clamp(x)`, `lerp(a, b, k)`: `ss(0, .7, since('one gate'))` grows from 0 to 1 in the .7 s after the words.

## Places and light

`stage(set, mood)` puts the set back to rest and returns it. Sets: `town`, `castle`, `river`, `field`, `room`, `map` (switches and measures in `sets.md`). Moods: `noon`, `late` (long golden light), `dusk`, `dawn`, `night`, `grey`. `room` and `map` have their own light, so no mood is needed. Keep one mood for one stretch of story; a change of light tells the viewer that time has passed.

A switch has to be set in every shot that wants it, because `stage` undoes it: `const S = stage('field', 'late'); S.farm.visible = true;`

`S.Y(x, z)` is the height of the ground there.

`draw({ fadeInk: 400 })` changes the look for one shot: `ink` (line weight, 1.3), `hatch` (pen hatching), `vig` (dark corners), `sat` (colour), `tint`, `fadeInk` (distance in metres at which lines fade).

## Camera

`camera(from, to, fov, k, roll)`. `from` and `to` are `[eye x, y, z, target x, y, z]`; `to` can be `null` for a still camera. `fov` is the angle: 28 to 36 for faces, 38 to 46 for scenes; `[40, 33]` zooms.

- Move slowly: 1 to 4 m in a shot, always in one direction. Use `ease(k)` (at the top of `shots.js`) so that the move is already going when the shot begins and does not stop before it ends.
- Eye height: about 1.7 m beside people, 3 to 5 m to see a group, 9 m and more for a whole army.
- Stand further away and use a smaller angle instead of moving close with a wide one. Puppets are flat, and from the side of a wide lens it shows.
- Look at people from their side, up to about 35° in front or behind, and never straight from above.
- On sloping ground add the ground: `S.Y(x, z) + 1.7`.
- A blow or a crash: add `shake(.12 * (1 - ss(0, .5, since('strikes'))))` to the eye.

**Crash-in on a word:** `const b = crash(at('he jumps'), wide, close, [38, 30]); … draw(); rush(b);` holds the wide frame, rushes in over 6 blurred frames, then creeps. `rush` goes
after `draw()` and before any `tag()`. Put the new expression about .1 s after the word, inside the blur.

## People

**One person:** `actor(who, pose, x, z, options)`. `who` is a name from `cast.js`; `'h:name'` puts them on a horse. Options: `f` facing, `y` height (default: the ground), `s` size (1.05; a child .75), `tag: 'b'` for a second copy of the same person, `aim` (below), `fall: 0..1` tips the person over onto the back (minus: onto the face), `keep: 1` to stop the automatic turning, `fine: 1` to tell the check that a slide is meant (someone standing on a moving cart).

**Many people:** `crowd(kind, n, fn, frame)`. `kind` = army + action, for example `'guardsHold'`. `fn(i)` returns `[x, z, facing, size, lift]` or `null`. `frame` runs the movement: `t * 2` for standing, `t * 7` for walking, `t * 11` for running, `t * 6` for fighting and digging. Hundreds are no problem.

| Standing | Moving (they must travel) |
|---|---|
| `Hold` (weapons up), `Stand`, `Fight`, `Chop`, `Throw`, `Shoot`, `Work` (digging), `Cheer`, `Plead`, `Mourn`, `Fallen`, `Mounted` | `Walk`, `March`, `Run`, `Carry`, `Trot`, `Gallop` |

Walking covers about 1.3 m a second, marching 1.4, running 3 to 4, trot 4 to 5, gallop 8 to 10.

**Poses** for one person: `st()` (standing, breathing), `talk(who)`, and `pose.hold, walk, run, stab, chop, lob, shoot, dig, push, carry, kneel, plead, cheer, mourn, lying`; on a horse `pose.mount, trot, gallop`. The pictures are in `references/pictures/poses.jpg`. Give a pose the time as its first value: `pose.walk(t * 7)`.

Every pose takes changes: `st({ armF: -1.4, head: .1 })`. Angles are in radians, 0 hangs straight down, **minus is forward**, for a person looking right.

| Joint | Typical |
|---|---|
| `torso` | .1 leans forward, −.1 back |
| `head` | .15 looks down, −.15 up (a rider's head is `rhead`) |
| `armF`, `armB` | upper arm, near and far: −.3 at rest, −1.5 straight ahead, −2.8 up |
| `foreF`, `foreB` | forearm: −.3 almost straight, −1.3 bent |
| `itemF`, `itemB` | what the hand holds. Leave these alone and use `aim` |
| `legF`, `legB`, `shinF`, `shinB`, `y` | legs, knees, height of the hip |

**What the near hand holds** turns with the arm, so a raised arm throws a spear back across the face. The option `aim` sets the direction itself, whatever the arm does: `actor('guard', st({ armF: -1.4, foreF: -.3 }), x, z, { aim: 0 })`. At 0 a pole stands upright and a sword hangs down; plus tips it forward (.5 leans, 1.5 points ahead); for a raised sword use `PI - .4`.

**Someone falls:** `{ fall: ss(0, .7, since('falls')) }`, and in the shots after it `pose.lying(0, 1)` (on the back) or `pose.lying(0)` (face down). The feet stay at `x, z`; the body reaches 1.8 m backwards from there. Empty the hands with `hide`.

Blend two poses over time by mixing numbers: `armF: lerp(-.3, -2.4, ss(0, .4, since('Open the gate')))`.

`hide(actor(...), 'itemF')` empties a hand, for example after a letter was handed over.

**Fright in a crowd:** `crowd('folkStand:shock', 12, jolt(place, s), t * 2)` makes everyone jump; s = seconds since the shock.

## Facing

- Whoever travels turns the right way without help.
- `1` looks towards `+x`, `-1` towards `-x`, whichever side the camera is on.
- `[dx, dz]` looks in a direction of the set. Use it for everybody who looks **at** something: `[0, -1]` looks at the town or castle from outside, `[0, 1]` looks out from it. The engine works out left or right for the camera of that shot.
- Two people in talk: the left one looks right, the right one looks left. In the next shot stay on the same side of them, or they seem to change places.

## Speech

`actor('guard', talk('guard'), …)`: the mouth follows the loudness of that person's own recording, and the hands move only while they speak. Whoever holds a weapon keeps it upright and speaks with the other hand. Everyone else in the picture uses `st()`. `speaks` in `cast.js` connects the script's name to the person, `'h:rider'` when mounted. `speaking('guard')` is 0 to 1, for a gesture of your own.

Cut to the speaker .3 s before the first word and stay until the last. Show a new speaker's name once: `who('THE GUARD', u - .2)`. Someone who wears a closed helmet has no visible mouth, so give speakers another one.

## Crowd positions

| | |
|---|---|
| `rows(columns, x0, z0, dx, dz, facing)` | ranks: soldiers, a queue |
| `scatter(x0, x1, z0, z1, facing, size, vx, vz, u)` | loosely over an area, drifting with speed `vx`, `vz` |
| `ring(radius, n, a0, a1, inward)` | in a circle or an arc, looking in or out |
| `shift(fn, dx, dz)` | the same crowd moved: `shift(rows(8, -20, 4, 1.4, 1.6), u * 1.4, 0)` |

Write your own function when people should do different things: `i => i % 5 ? [ … ] : null`. Use `hash(i)` for variety, and keep about 1.1 m between people who stand side by side. Put some closer to the camera and some far away. A single line of people at the same distance looks like a shooting gallery.

## Air, fire, missiles

Dust, smoke and sparks belong to a set: `S.dust`, `S.smoke` (town, castle, field), `S.spark` (town).

| | |
|---|---|
| `trail(S.dust, n, i => [x, y, z], { s, life, up })` | dust behind feet, hooves, wheels |
| `smokeFrom(S.smoke, [[x, y, z], …], { s, n })` | columns of smoke |
| `burst(S.dust, seconds, [x, y, z], { r, s, h, life })` | one cloud from a fall or a crash |
| `missiles(n, i => from, i => to, { h, life, s, t })` | a rain of javelins on arcs; `s: .5` makes arrows of them, `t: since('loose')` lets the first one go at that word (without `t` they fly all the time) |
| `arrow([from], [to], k, { h, s, id })` | one single arrow; `k` from 0 to 1 is its way, for example `since('An arrow') / .5`. Both places are those of its point, and at 1 it stays stuck there |
| `torches(n, i => [x, y, z, size])` | small flames anywhere |

Large fires are part of the sets (`S.burn`). Dust hides people quickly: start with 20 to 30 puffs and `s` below 1.

## Lettering and marks

Call these after `draw()`. The picture is 1920 × 1080; keep 100 px free at the edges.

| | |
|---|---|
| `tag('ONE GATE', x, y, seconds, end, { size, center })` | slate plank with cream letters: a date, a place, a number |
| `who('THE GUARD', seconds)` | a speaker's name, bottom left |
| `label([x, y, z], 'The town', seconds, { dx, dy, big, end })` | parchment ribbon at a place in the set |
| `circle([x, y, z], rx, ry, k)` | gold ring drawn round something |
| `measure([x, y, z], [x, y, z], k)` | gold dimension line; add a `label` with the number |
| `route([[x, y, z], …], k, width, colour, dash)` | a line through the set; dashes for a plan or a guess |

`seconds` means "since it should appear", so `since('forty torches')` works directly. Two to five words, up for at least half a second plus a quarter of a second per word. Never write the narrator's sentence on the screen; show the one number or name to remember.

The film fades in over the first half second and fades to black over the last 1.6 seconds by itself. If the last name plate needs longer, raise `tail` in `film.json` (`setup.md`).

## Special pictures

- `split(() => { … }, () => { … })`: two pictures side by side. Each part is a full shot with `stage`, `camera` and `draw`, and its middle half is kept, so put the subject in the middle. Lettering comes afterwards: `tag(text, 480, 850, u, undefined, { center: 1, size: 52 })` for the left half, 1440 for the right, at most about 20 letters.
- `insert(picture, k, { a, b })`: a flat drawing made once with `E.cv(1920, 1080, g => { … })`, slowly pushed in: a letter, a coin, a page.
- `veil(amount)`: darkens the whole picture, `vignette(amount)`: darkens the corners.
- `FX.g` is the plain 2D canvas, for anything of your own on top.

## Recipes

Change the places, numbers and words; keep the idea. After building one, look at it with `node tools/check.js shot "Name"`.

**Two people decide something, and the camera favours the speaker**

```js
shot('The order', at('Hold the gate', -.3), (t, u, k) => { const S = stage('room'); S.set('plan'); camera([1.5, 1.75, 3.6, -.2, 1.45, -.8], [1.2, 1.7, 3.2, -.3, 1.45, -.8], 36, ease(k)); actor('king', talk('king'), -1.1, -.9, { f: 1 }); actor('elder', st({ head: .08 }), 1.1, -1, { f: -1 }); draw(); });
```

**An army marches past, and it is large**

```js
shot('The army', at('Two thousand men', -.2), (t, u, k) => { const S = stage('field', 'late'); camera([-6, 2.4, 13, 3, 1.6, -2], [-3, 4.6, 15, 5, 1.2, -6], 42, ease(k)); crowd('guardsMarch', 160, shift(rows(20, -34, 3.4, 1.7, -1.5), u * 1.4, 0), t * 7); trail(S.dust, 40, i => [-30 + hash(i) * 50, .1, -4 + hash(i * 3) * 8], { s: .6 }); draw(); });
```

**The assault, seen from the attackers' side**

```js
shot('The assault', at('They run', -.1), (t, u, k) => { const S = stage('castle', 'grey'); camera([-15, 3.2, 33, 2, 4.2, 4], [-12, 3, 30, 2, 4.4, 4], 42, ease(k)); crowd('raidersRun', 34, i => [-13 + hash(i) * 26, 24 - (i % 5) * 1.6 - u * 2.6 + hash(i * 3), [0, -1]], t * 11); crowd('guardsShoot', 14, i => [-20 + i * 3, -1.2, [0, 1], 1.05, SETS.CASTLE_WALL + .3], t * 4); missiles(26, i => [-18 + hash(i) * 36, 10, -1], i => [-14 + hash(i * 3) * 28, .3, 17 + hash(i * 7) * 8], { h: 1.5 }); draw(); });
```

**Close combat in two lines that face each other**

```js
shot('The clash', at('For an hour', -.1), (t, u, k) => { const S = stage('field', 'late'); camera([-3, 2.1, 9.5, 0, 1.3, -1], [2, 2.1, 9, .6, 1.3, -1], 40, k); crowd('guardsFight', 16, rows(4, -5.4, 1.6, 1.25, -1.7, 1), t * 6); crowd('raidersChop', 16, rows(4, 1.1, 1.6, 1.25, -1.7, -1), t * 6 + 2); trail(S.dust, 22, i => [-3 + hash(i) * 6, .1, hash(i * 3) * 2 - 3], { s: .7 }); draw(); });
```

**The next morning: the cost, without gore**

```js
shot('The cost', at('By the evening', -.1), (t, u, k) => { const S = stage('field', 'dawn'); camera([-7, 3.2, 14, 0, .8, -4], [-4, 2.6, 12, 0, .8, -4], 40, ease(k)); crowd('raidersFallen', 17, scatter(-11, 11, -11, 4, i => i % 2 ? 1 : -1), 0); crowd('folkMourn', 4, i => [-3.5 + i * 2.3, -1.5 - (i % 2) * 1.6, i % 2 ? 1 : -1], t); draw(); });
```

**A number the viewer can feel**

```js
shot('The ditch', at('eight metres', -.4), (t, u, k) => { const S = stage('castle', 'noon'); S.bridge.visible = false; camera([-13, 4.4, 25, 2, 0, 9], [-11, 4.2, 23, 2, 0, 9], 40, ease(k)); actor('guard', st(), 4, 15.4, { f: [0, -1] }); draw(); measure([2, .2, 14], [2, .2, 6], ss(0, .6, since('eight metres'))); label([2, .2, 10], '8 metres', since('eight metres') - .4, { dy: -80, big: 1 }); });
```

**Two sides at the same moment**

```js
shot('Two camps', at('On one side', -.1), (t, u, k) => { split(() => { stage('town', 'night'); camera([-6, 2.2, -14, 0, 1.6, -27], null, 40); crowd('folkStand', 9, ring(4.6, 9, 0, 6.28, true, 1.05, 0, -29), t * 2); draw(); }, () => { const S = stage('castle', 'night'); S.tents.visible = true; camera([0, 3, 57, 0, 1.5, 74], null, 40); crowd('raidersHold', 12, i => [-5.5 + i, 66 + (i % 3) * 1.6, i % 2 ? 1 : -1], t * 2); draw(); }); tag('INSIDE', 330, 880, u - .2); tag('OUTSIDE', 1240, 880, since('On the other')); });
```

**One arrow, and the man still stands**

```js
shot('An arrow', at('An arrow', -.3), (t, u, k) => { stage('river', 'noon'); camera([.5, 1.9, 8.6, -.4, 1.3, 0], [.9, 1.9, 7.6, .2, 1.3, 0], 38, ease(k)); actor('raider1', pose.hold(t, { torso: lerp(.02, -.1, ss(0, .12, since('An arrow') - .5) * (1 - ss(.2, .8, since('An arrow') - .5))) }), 1.6, 0, { f: -1, aim: .1 }); arrow([-7, 1.6, .1], [1.3, 1.15, .1], since('An arrow') / .5, { h: .4 }); draw(); });
```

**A route on the map**

```js
shot('The road', at('From the harbour', -.1), (t, u, k) => { const S = stage('map'); camera([-2.4, 11.5, 7.4, -1.2, 0, .4], [-1.6, 9.6, 6.2, -.6, 0, -.2], 42, ease(k)); S.arrow('road', [[3.6, 44.2], [4.6, 44.9], [5.7, 44.8], [6.3, 44.5]], .15).grow(ss(.3, 2.2, u)); draw(); label(S.at(3.4, 44.1), 'The harbour', u - .2, { dy: 40 }); });
```
