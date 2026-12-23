// SET 'castle': a stone castle on level ground. Its front wall is at z = 0 and looks out to +z; the gate is at x = 0; round towers at x = -34 and 34.
// The wall walk is at height SETS.CASTLE_WALL (8), z -0.8 to -2.6. The great tower (keep) stands at (0, -40), 25 m high. A dry ditch runs in front (z 6 to 14), with a bridge at x = 0.
// S.gate(k) raises the gate, 0..1. S.bridge.visible, S.tents.visible (a camp at z 70 to 100), S.ban[i], S.torch[i]. Air: S.dust, S.smoke. Ground height: S.Y(x, z)
(() => {
const { T, PI, clamp, lerp, ss, rng, hash, worldUV, box, solid, flame, puffs } = E, { M, mesh, strip, yOn, cyl, treeAt, ridge, tents, banner, world } = KIT;
const WH = SETS.CASTLE_WALL = 8, KH = 25;
const teeth = (x0, x1, y, z0, z1) => { const g = []; for (let x = x0; x < x1 - .5; x += 1.9) g.push(box(x, y, z0, Math.min(x1, x + 1.15), y + 1.5, z1)); return g; };
const teethZ = (z0, z1, y, x0, x1) => { const g = []; for (let z = z0; z < z1 - .5; z += 1.9) g.push(box(x0, y, z, x1, y + 1.5, Math.min(z1, z + 1.15))); return g; };
const tower = (x, z, r, h) => { const g = [cyl(r, r * 1.08, h, x, h / 2, z, 20)]; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, b = box(-.55, h, -.3, .55, h + 1.5, .3); b.rotateY(-a + PI / 2); b.translate(x + Math.cos(a) * (r - .3), 0, z + Math.sin(a) * (r - .3)); g.push(b); } return g; };
SETS.castle = function castle() { const S = world(new T.Scene(), { fog: [120, 460], ext: 70 }); S.focus = [0, 0, -8];
  const PR = [[-260, 0], [6, 0], [7.5, -3], [12.5, -3], [14, 0], [420, 0]]; S.Y = (x, z) => Math.abs(x) < 3 && S.bridge.visible && z > 5.8 && z < 14.2 ? .12 : yOn(PR, z);
  S.add(strip(PR, -320, 320, 30, 'grass'), strip([[14, .05], [260, .05]], -4, 4, 12, 'road'), strip([[-30, .04], [6, .04]], -30, 30, 14, 'mud'));
  // the ring of walls, with the gate gap in front
  const w = [box(-34, -3, -3, -3, WH, 0), box(3, -3, -3, 34, WH, 0), box(-3, 5.2, -3, 3, WH, 0), box(-36, 0, -78, -33, WH, -2), box(33, 0, -78, 36, WH, -2), box(-34, 0, -80, 34, WH, -77), ...teeth(-31, 31, WH, -.7, 0), ...teethZ(-76, -3, WH, -36, -35.3), ...teethZ(-76, -3, WH, 35.3, 36), ...tower(-35, -1.5, 4.4, 12.5), ...tower(35, -1.5, 4.4, 12.5), ...tower(-35, -78, 4.4, 12.5), ...tower(35, -78, 4.4, 12.5)];
  S.add(solid(w, 7, M.stone));
  // gatehouse: two towers and the drop gate
  S.add(solid([box(-7.4, -3, -5, -3, 12, 1.6), box(3, -3, -5, 7.4, 12, 1.6), box(-3, 8, -5, 3, 12, .6), ...teeth(-7.4, 7.6, 12, .9, 1.6), ...teeth(-7.4, 7.6, 12, -5, -4.3)], 6, M.ash)); const gt = []; for (let i = 0; i < 7; i++) gt.push(box(-2.8 + i * .9, 0, -.2, -2.6 + i * .9, 5.3, 0)); for (let j = 0; j < 6; j++) gt.push(box(-3, .5 + j * .9, -.24, 3, .68 + j * .9, .04)); S.port = solid(gt, 2, M.beam); S.port.position.z = .5; S.add(S.port); S.gate = k => { S.port.position.y = k * 5; };
  // the great tower: pilasters, corner turrets, dark windows
  const K = [box(-10, 0, -50, 10, KH, -30), ...teeth(-10, 10, KH, -30.7, -30), ...teeth(-10, 10, KH, -50, -49.3), ...teethZ(-50, -30, KH, -10, -9.3), ...teethZ(-50, -30, KH, 9.3, 10)]; for (const x of [-10.4, 7]) for (const z of [-33.4, -50.4]) K.push(box(x, 0, z, x + 3.4, KH + 4.5, z + 3.8), ...teeth(x, x + 3.4, KH + 4.5, z + 3.2, z + 3.8)); K.push(box(-1.1, 0, -30.4, 1.1, KH, -29.6)); S.add(solid(K, 7, M.stone)); const wn = []; for (const y of [8, 14, 20]) for (const x of [-5.2, -3, 3, 5.2]) wn.push(box(x - .45, y, -29.98, x + .45, y + 2.4, -29.9)); S.add(solid(wn, 2, M.dark2));
  S.bridge = solid([box(-2.6, -.25, 5.6, 2.6, .1, 14.4), box(-2.6, .1, 5.6, -2.4, 1, 14.4), box(2.4, .1, 5.6, 2.6, 1, 14.4)], 2, M.wood); S.add(S.bridge);
  const r = rng(8), camp = []; for (let i = 0; i < 46; i++) camp.push([(r() - .5) * 150, 0, 70 + r() * 42, r() * 6, 1.5 + r() * .5]); S.tents = tents(camp); S.add(S.tents);
  S.ban = [banner('#a5382c', 'bull', 6), banner('#a5382c', 'bull', 6), banner('#2d5f8a', 'wheel', 6), banner('#2d5f8a', 'wheel', 6)]; [[-5, 12, -2], [5, 12, -2], [-12, 0, 72], [14, 0, 76]].forEach((p, i) => { S.ban[i].position.set(...p); S.add(S.ban[i]); });
  S.torch = [[-4.4, 4.2, 2], [4.4, 4.2, 2], [-16, WH + 1.2, -.9], [16, WH + 1.2, -.9]].map(([x, y, z], i) => { const q = flame(.7, 1.3, i * 4); q.position.set(x, y, z); S.add(q); return q; });
  S.dust = puffs(120, 0); S.smoke = puffs(120, 1); S.add(S.dust, S.smoke); for (let i = 0; i < 44; i++) { const a = r() * 2 * PI, R = 130 + r() * 90; treeAt(S, Math.cos(a) * R, -.2, Math.sin(a) * R - 20, 9 + r() * 5, i); } S.add(ridge('#93a5aa', 330, 30, 4), ridge('#aeb9ba', 400, 56, 9));
  S.reset = mood => { S.gate(0); S.bridge.visible = true; S.tents.visible = S.ban[2].visible = S.ban[3].visible = false; S.ban[0].visible = S.ban[1].visible = true; const lit = mood === 'night' || mood === 'dusk'; for (const q of S.torch) q.visible = lit; }; return S; };
})();
