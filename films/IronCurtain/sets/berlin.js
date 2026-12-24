// SET 'berlin': a Berlin street, August 1961. The street runs along x; the road is z -5.5 to 5.5 (cobbles), pavements beyond.
// A coil of barbed wire on wooden trestles lies ACROSS the street at x = 0 (z -10.5 to 9), about 1.1 m high: East Berlin is x < 0, the West is x > 0.
// Apartment houses (5 floors, 16-19 m) line the far side, front at z = -11. Measures: kerb 15 cm, coil ~1 m (photos of 13-15 Aug 1961).
// Switches: S.ban[0] (GDR flag, east side; .position), S.wireG (the wire and trestles; .visible, .position.y), S.wire2 (a second coil, off), S.flash (a white point light for the camera flash; .intensity). Air: S.dust
(() => {
const { T, hash, box, solid, puffs } = E, { M, strip, yOn, pole, treeAt, ridge, world, banner, f } = KIT;
SETS.berlin = function berlinSet() {
  const S = world(new T.Scene(), { fog: [110, 380], ext: 44 }); S.focus = [0, 0, -2];
  const PR = [[-40, .15], [-5.6, .15], [-5.5, 0], [5.5, 0], [5.6, .15], [40, .15]];
  S.Y = (x, z) => yOn(PR, z); S.ground = S.Y;
  S.add(strip(PR.slice(1, 5), -160, 160, 7, 'road'), strip(PR.slice(0, 2), -160, 160, 9, 'mud'), strip(PR.slice(4), -160, 160, 9, 'mud'));
  const mats = [M.pale, M.daub, M.ash, M.stone], dark = f('#2c2830'), sill = f('#d8ccb2'), fronts = [[], [], [], []], wins = [], sills = [];
  let x = -96;
  for (let i = 0; x < 96; i++) {
    const w = 11 + hash(i * 3) * 4, h = 16 + hash(i * 7) * 3.5, z0 = -11 - hash(i * 5) * .4;
    fronts[i % 4].push(box(x, 0, z0 - 10, x + w, h, z0), box(x - .1, h - .5, z0 - .2, x + w + .1, h, z0 + .35), box(x - .05, 3.9, z0 - .1, x + w + .05, 4.2, z0 + .2));
    const n = Math.floor((w - 1.4) / 2.5);
    for (let c = 0; c < n; c++) { const wx = x + 1.2 + c * (w - 2.4) / Math.max(1, n - 1) - .6;
      for (let r = 0; r < 4; r++) { const y = 5.2 + r * 2.9; if (y + 1.8 > h - .8) continue; wins.push(box(wx, y, z0 - .02, wx + 1.2, y + 1.8, z0 + .06)); sills.push(box(wx - .1, y - .14, z0, wx + 1.3, y, z0 + .16)); }
      if (c % 2 === 0) wins.push(box(wx - .1, .15, z0 - .02, wx + 1.5, 2.9, z0 + .06)); }
    x += w;
  }
  fronts.forEach((q, i) => S.add(solid(q, 4, mats[i])));
  S.add(solid(wins, 2, dark), solid(sills, 2, sill));
  // the wire: a coil (helix) along z on X-shaped wooden trestles
  const coil = [], R = .48, y0 = .62, z0 = -10.5, z1 = 9, turns = 58, seg = 9;
  let prev = null;
  for (let k = 0; k <= turns * seg; k++) { const a = k / seg * 2 * Math.PI, z = z0 + (z1 - z0) * k / (turns * seg), p = [R * Math.cos(a), y0 + R * Math.sin(a), z]; if (prev) coil.push(pole(prev, p, .03)); prev = p; }
  S.wireG = new T.Group(); S.add(S.wireG); S.wireG.add(solid(coil, 1, f('#5a5a60')));
  const tr = []; for (let z = z0; z <= z1; z += 2.6) { tr.push(pole([-.8, .1, z], [.8, 1.25, z], .08), pole([.8, .1, z], [-.8, 1.25, z], .08)); }
  tr.push(pole([0, 1.18, z0], [0, 1.18, z1], .07)); S.wireG.add(solid(tr, 1.5, M.wood));
  S.wire2 = solid(coil.map(g => g.clone().translate(0, .85, 0)), 1, f('#5a5a60')); S.wire2.visible = false; S.add(S.wire2);
  // lamps, two lime trees on the far pavement, far roofs
  const lamp = []; for (const lx of [-14, 15, -42, 44]) lamp.push(pole([lx, .15, -7.2], [lx, 6.2, -7.2], .14), pole([lx, 6.2, -7.2], [lx + .9, 6.3, -6.6], .1), box(lx + .6, 5.9, -6.9, lx + 1.3, 6.2, -6.3));
  S.add(solid(lamp, 2, M.iron));
  for (const [tx, i] of [[-24, 1], [27, 2], [-58, 3]]) treeAt(S, tx, .15, -8.6, 7.5 + i, i + 4);
  S.add(ridge('#9aa6ae', 300, 30, 6));
  S.ban = [banner('#c0282d', 'gdr', 5.2)]; S.ban[0].position.set(-9, .15, -8.2); S.add(S.ban[0]);
  S.flash = new T.PointLight('#ffffff', 0, 30, 1.2); S.flash.position.set(9, 3, 4); S.add(S.flash);
  S.dust = puffs(60, 0); S.add(S.dust);
  S.reset = () => { S.wireG.visible = true; S.wireG.position.y = 0; S.wire2.visible = false; S.flash.intensity = 0; S.ban[0].visible = true; S.ban[0].position.set(-9, .15, -8.2); };
  return S; };
})();
