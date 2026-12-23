// SET 'river': a river with a timber bridge. The water is 15 m wide and runs along z, straight near the bridge (x -7.6 to 7.6) and winding further away; the bridge crosses it along x at z = 0, and a road leads to it from both sides.
// Deck: height S.DECK (.12), x -10 to 10, z -1.6 to 1.6; people on it stand right without help, because S.Y knows the deck. Water: height S.WATER (-2.3). The middle span (x -3 to 3) is free, for a boat below.
// Seen from +z: x < -10 is the left bank, x > 10 the right bank. Switches: S.boat (off; .visible, .position, .rotation.y), S.ban[0] left bank, S.ban[1] right bank. Air: S.dust, S.smoke
(() => {
const { T, hash, rng, cv, tex, strokes, box, solid, puffs } = E, { M, strip, yOn, card, pole, treeAt, ridge, house, banner, world } = KIT;
const reed = tex(cv(256, 256, g => { const r = rng(5); for (let i = 0; i < 26; i++) { const x = 40 + r() * 176, h = 90 + r() * 130, b = (r() - .5) * 70; for (const [c, w] of [['#1d1418', 13], [['#8f9a48', '#a8ab58', '#77853c'][i % 3], 7]]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 250); g.quadraticCurveTo(x, 250 - h * .6, x + b, 250 - h); g.stroke(); } } }), false);
SETS.river = () => {
  const S = world(new T.Scene(), { fog: [90, 380], ext: 46 }); S.focus = [0, 0, 0]; S.DECK = .12; S.WATER = -2.3;
  // the land from left to right, [x, height]: the banks drop to the river bed in the middle
  const PR = [[-420, 9], [-160, 4], [-60, 1.4], [-24, .35], [-12, .05], [-9.4, 0], [-8.6, -.7], [-7.2, -2.9], [7.2, -2.9], [8.6, -.7], [9.4, 0], [12, .05], [24, .5], [60, 2.2], [160, 6], [420, 12]];
  // the river is straight at the bridge and winds away behind and in front: every strip is bent sideways by the same amount, and so is the ground people stand on
  const bend = z => z < -14 ? 20 * (1 - Math.cos((z + 14) / 34)) : z > 14 ? -9 * (1 - Math.cos((z - 14) / 26)) : 0, wind = (pr, m, map) => { const q = strip(pr, -420, 260, m, map, { along: 'z', n: 150 }), p = q.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + bend(p.getZ(i))); q.geometry.computeVertexNormals(); S.add(q); return q; };
  S.ground = (x, z = 0) => yOn(PR, x - bend(z)); S.Y = (x, z) => Math.abs(x) <= 10 && Math.abs(z) <= 1.7 ? S.DECK : S.ground(x, z);
  wind(PR, 26, 'grass'); wind([[-8.45, S.WATER], [8.45, S.WATER]], 16, 'water');
  for (const s of [-1, 1]) S.add(strip(PR.filter(p => p[0] * s >= 9.4).map(([x, y]) => [x, y + .07]), -2.1, 2.1, 11, 'road', { along: 'z' }));
  // the bridge: planks on four beams, four trestles, a low kerb
  const planks = [], frame = []; for (let i = 0; i < 52; i++) { const x = -10 + i * .385, d = .05 * (hash(i * 7) - .5); planks.push(box(x, -.02, -1.6 + d, x + .335, S.DECK, 1.6 + d)); }
  for (const z of [-1.4, -.62, .62, 1.4]) frame.push(box(-10, -.34, z - .12, 10, -.02, z + .12));
  for (const x of [-7, -3, 3, 7]) { frame.push(box(x - .14, -.62, -1.9, x + .14, -.34, 1.9), pole([x, -.7, -1.5], [x, -2.7, 1.8], .14), pole([x, -.7, 1.5], [x, -2.7, -1.8], .14)); for (const s of [-1, 1]) frame.push(pole([x, -.5, s * 1.5], [x, -3.4, s * 2], .26)); }
  for (const s of [-1, 1]) frame.push(box(-10, S.DECK, s * 1.52 - .07, 10, S.DECK + .13, s * 1.52 + .07));
  S.add(solid(planks, 1.6, M.pale), solid(frame, 2, M.beam));
  // a small boat, pointed at both ends, lying along its own x
  const hull = []; for (let i = 0; i < 10; i++) { const a = -2 + i * .4, w = q => .62 * Math.sqrt(Math.max(.02, 1 - (q / 2.15) ** 2)); for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { const h = q => .04 + r * .17 + .035 * q * q, m = .62 + r * .19; hull.push(pole([a - .02, h(a), s * w(a) * m], [a + .42, h(a + .4), s * w(a + .4) * m], .15)); } hull.push(box(a, .02, -w(a) * .7, a + .4, .08, w(a) * .7)); }
  S.boat = new T.Group(); S.boat.add(solid(hull, 1.4, M.wood)); S.add(S.boat);
  // reeds and willows on the banks, trees and a few houses behind
  S.trees = []; for (let i = 0; i < 84; i++) { const s = i % 2 ? 1 : -1, z = (i % 4 < 2 ? 1 : -1) * (3.4 + hash(i) * (i % 4 < 2 ? 30 : 60)), h = .9 + hash(i * 5) * .8, x = s * (7.9 + hash(i * 3) * .7) + bend(z), c = card(reed, h * 1.2, h); c.position.set(x, S.ground(x, z) + h * .42, z); S.trees.push(c); S.add(c); }
  const plant = (x, z, h, i, d = .2) => { x += bend(z); treeAt(S, x, S.ground(x, z) - d, z, h, i); };
  for (let i = 0; i < 22; i++) plant((i % 2 ? 1 : -1) * (9.8 + hash(i * 3) * 1.4), i < 6 ? 11 + i * 5 : -11 - (i - 6) * 7 - hash(i) * 3, 1.8 + hash(i * 5) * 1.6, i, .3);
  for (let i = 0; i < 56; i++) plant((i % 2 ? 1 : -1) * (14 + hash(i) * 120), -22 - hash(i * 3) * 130, 5 + hash(i * 5) * 6, i);
  for (const [x, z, r] of [[-30, -44, .3], [-41, -52, -.2], [-26, -58, .1], [44, -62, .4]]) { const h = house(6, 8, 2, 4); h.position.set(x, S.ground(x, z), z); h.rotation.y = r; S.add(h); }
  S.add(ridge('#93a5aa', 330, 26, 4), ridge('#aeb9ba', 390, 46, 9));
  S.ban = [banner('#a5382c', 'plain', 5), banner('#2f5f74', 'plain', 5)]; S.add(...S.ban); S.dust = puffs(80, 0); S.smoke = puffs(80, 1); S.add(S.dust, S.smoke);
  S.reset = mood => { S.boat.visible = false; S.boat.position.set(0, S.WATER - .08, 0); S.boat.rotation.y = 0; S.ban.forEach((b, i) => { b.visible = true; const x = i ? 17 : -15; b.position.set(x, S.ground(x, -6), -6); }); };
  return S; };
})();
