// SET 'border': the inner German border, seen from the EAST (camera at z > 0 looking to -z). West Germany lies beyond, z < -7.
// From the viewer: East farmland (z > 3) -> signal fence (z = 2, 2 m) -> patrol road (z -0.6 to 1) -> ploughed control strip with mines (z -5.8 to -1) -> metal mesh fence (z = -6, 3.2 m).
// A concrete watchtower at (9, -0.2): its cabin windows face the EAST, the people it watches. Measures: fence 3.2 m, tower ~9 m (fact sheet; BT-9 type).
// Switches: S.raise(k) posts and fence go up 0..1 along x, S.wires(k) the mesh and wires, S.mines.visible, S.tower.visible, S.ban[0] (GDR flag; .position). Air: S.dust
(() => {
const { T, hash, cv, box, solid, puffs } = E, { M, card, strip, yOn, pole, treeAt, ridge, world, house, banner, f } = KIT;
SETS.border = function borderSet() {
  const S = world(new T.Scene(), { fog: [120, 420], ext: 46 }); S.focus = [2, 0, -2];
  const PR = [[-200, .05], [-6.2, .05], [-5.8, -.02], [-1, -.02], [-.6, .06], [1, .06], [1.2, .05], [200, .05]];
  S.Y = (x, z) => yOn(PR, z); S.ground = S.Y;
  S.add(strip([[-200, .05], [-6.2, .05]], -260, 260, 22, 'grass'), strip([[-6.2, .04], [-1, .04]], -260, 260, 6, 'soil'), strip([[-1, .07], [1.1, .07]], -260, 260, 5, 'road'), strip([[1.1, .05], [200, .05]], -260, 260, 18, 'field'));
  const X0 = -90, X1 = 90; S.parts = [];
  const post = (x, z, h, w) => { const g = box(x - w, 0, z - w, x + w, h, z + w); return g; };
  S.postsG = new T.Group(); S.add(S.postsG);
  for (let x = X0; x <= X1; x += 3) { const m = solid([post(x, -6, 3.25, .09), post(x + .4, 2, 2.0, .06)], 1, M.stone); m.userData.x = x; S.postsG.add(m); S.parts.push(m); }
  const meshC = cv(1024, 160, g => { g.strokeStyle = '#3a3c42'; g.lineWidth = 2.2; for (let i = -40; i < 1100; i += 14) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 80, 160); g.stroke(); g.beginPath(); g.moveTo(i + 80, 0); g.lineTo(i, 160); g.stroke(); } g.lineWidth = 6; g.strokeRect(0, 3, 1024, 154); });
  S.meshG = new T.Group(); S.add(S.meshG); S.mparts = [];
  for (let x = X0; x < X1; x += 24) { const q = card(meshC, 24, 3.2); q.position.set(x + 12, 1.62, -6); q.userData.x = x; S.meshG.add(q); S.mparts.push(q); }
  const sw = []; for (const y of [.5, 1, 1.5, 1.95]) sw.push(pole([X0, y, 2], [X1 + .4, y, 2], .025)); S.sig = solid(sw, 1, f('#55575e')); S.meshG.add(S.sig);
  // watchtower, cabin windows facing +z (east)
  S.tower = new T.Group(); const tx = 9, tz = -.2;
  S.tower.add(solid([box(tx - 1.1, 0, tz - 1.1, tx + 1.1, 7, tz + 1.1), box(tx - 1.7, 7, tz - 1.7, tx + 1.7, 7.25, tz + 1.7), box(tx - 1.6, 7.25, tz - 1.6, tx + 1.6, 8.2, tz + 1.6), box(tx - 1.6, 9.3, tz - 1.6, tx + 1.6, 9.6, tz + 1.6), box(tx - 1.9, 9.6, tz - 1.9, tx + 1.9, 9.8, tz + 1.9)], 2, M.ash));
  S.tower.add(solid([box(tx - 1.6, 8.2, tz - 1.6, tx + 1.6, 9.3, tz - 1.45), box(tx - 1.6, 8.2, tz - 1.6, tx - 1.45, 9.3, tz + 1.6), box(tx + 1.45, 8.2, tz - 1.6, tx + 1.6, 9.3, tz + 1.6)], 2, f('#2a3038')));
  for (const s of [-1, 1]) S.tower.add(solid([box(tx - 1.55, 8.2, tz + 1.55, tx - 1.45, 9.3, tz + 1.65), box(tx + 1.45, 8.2, tz + 1.55, tx + 1.55, 9.3, tz + 1.65), box(tx - .05, 8.2, tz + 1.55, tx + .05, 9.3, tz + 1.65)], 1, M.ash));
  S.tower.add(solid([box(tx - .3, 9.8, tz - .3, tx + .3, 10.3, tz + .3)], 1, M.iron)); S.lightT = new T.SpotLight('#fff6d8', 0, 60, .35, .5); S.lightT.position.set(tx, 10.1, tz + .5); S.lightT.target.position.set(tx - 6, 0, 8); S.add(S.lightT, S.lightT.target); S.add(S.tower);
  // mines (small discs) and warning boards in the control strip
  const mn = []; for (let i = 0; i < 160; i++) { const x = X0 + hash(i * 3.1) * (X1 - X0), z = -5.5 + hash(i * 7.7) * 4; mn.push(KIT.cyl(.13, .15, .07, x, .04, z, 8)); } S.mines = solid(mn, 1, f('#4a4a3a')); S.add(S.mines);
  const sg = []; for (let x = X0 + 6; x < X1; x += 18) sg.push(pole([x, 0, -1.3], [x, 1.1, -1.3], .06), box(x - .32, 1.0, -1.34, x + .32, 1.45, -1.28)); S.signs = solid(sg, 1, f('#d6c040')); S.add(S.signs);
  // the West beyond: a farm and trees; the East: a village far behind the camera side
  const h1 = house(7, 9, 2.4, 4); h1.position.set(-14, 0, -38); S.add(h1); const h2 = house(6, 8, 2.2, 3.6); h2.position.set(26, 0, -46); S.add(h2);
  for (let i = 0; i < 26; i++) treeAt(S, -130 + i * 10 + hash(i) * 6, 0, -26 - hash(i * 9) * 40, 8 + hash(i * 4) * 5, i);
  S.add(ridge('#93a5aa', 340, 28, 3), ridge('#aeb9ba', 420, 50, 8));
  S.ban = [banner('#c0282d', 'gdr', 4.5)]; S.ban[0].position.set(-6, .05, 3); S.add(S.ban[0]);
  S.dust = puffs(60, 0); S.add(S.dust);
  S.raise = k => { const xm = X0 + (X1 - X0) * k; for (const m of S.parts) { const q = E.clamp((xm - m.userData.x) / 6); m.visible = q > 0; m.scale.y = Math.max(.001, q); } };
  S.wires = k => { const xm = X0 + (X1 - X0) * k; for (const q of S.mparts) q.visible = q.userData.x + 12 < xm; S.sig.visible = k > .02; };
  S.reset = () => { S.raise(1); S.wires(1); S.mines.visible = S.signs.visible = true; S.tower.visible = true; S.lightT.intensity = 0; S.ban[0].visible = true; S.ban[0].position.set(-6, .05, 3); };
  return S; };
})();
