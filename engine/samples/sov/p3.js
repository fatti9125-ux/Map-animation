// Part 3 (3:33–5:07): Kursk (the bulge, Citadel, the defence belts, the tanks) → Sicily → Citadel cancelled → Soviet
// offensives → "only one direction: west" → across the Dnieper → Kiev.
import { clamp, lerp, ease, env, popIn, cinematic, bigLine, pulse } from '../../src/atlas.js';

export const T0 = 212.6, T1 = 307.5;
export const IMG = ['g_Kursk_Salient', 'g_Operation_Citadel', 'g_Axis_Encirclement', 'Winter_Trench', 'g_Defense_Belt', 'Soviet_Field_Gun', 'g_Kursk_Defence_Depth',
  'g_1943_07_05', 'German_Tiger_I', 'g_Kursk_German_Tanks', 'g_Kursk_Soviet_Tanks', 'g_1943_07_10', 'Allied_Landing_Craft', 'American_GI', 'g_Sicily',
  'g_1943_07_12', 'g_Soviet_Arrow', 'g_Dnieper', 'bg_Dnieper_Crossing_1943.jpg', 'Pontoon_Bridge', 'g_Dnieper_Bridgeheads', 'g_Early_November_1943',
  'x_Minefield_Map_Marker', 'x_Allied_Infantry_Landing_Pose', 'g_Kiev', 'g_Bridgehead', 'g_Axis_Armour_Unit', 'g_Soviet_Armour_Unit', 'g_Summer_1943', 'German_Panzer_IV',
  'Soviet_T34', 'Soviet_Infantry', 'German_Infantry', 'Katyusha_Truck', 'Damaged_Rail_Bridge', 'g_Autumn_1943', 'g_Western_Allies_Arrow', 'g_1943_11_06', 'card_Gunther_von_Kluge', 'card_Erich_von_Manstein'];
export const moves = [
  { t0: 212.6, t1: 215.0, to: [36.4, 51.7, 8.6] },
  { t0: 259.7, t1: 262.3, to: [13.6, 37.4, 7.0] },
  { t0: 264.8, t1: 267.4, to: [36.4, 51.7, 8.6] },
  { t0: 281.2, t1: 283.6, to: [32.5, 50.5, 24] },
  { t0: 285.4, t1: 287.8, to: [31.8, 49.3, 10.0] },
  { t0: 301.2, t1: 303.4, to: [30.9, 50.2, 6.0] },
];
export const shakes = [[244.0, 245.2, 4], [278.4, 279.8, 6]];
export const pills = [[216.3, 'SUMMER 1943'], [285.5, 'AUTUMN 1943'], [301.3, 'NOVEMBER 1943']];
export const sfx = [[213.6, 'pop'], [218.2, 'draw'], [219.4, 'pop'], [223.6, 'draw'], [225.0, 'draw'], [225.8, 'bonk'], [226.6, 'pop'], [228.6, 'stamp'], [230.9, 'type'],
  [233.9, 'draw'], [234.8, 'draw'], [235.4, 'draw'], [235.5, 'pop'], [236.4, 'pop'], [237.2, 'pop'], [238.6, 'pop'], [243.0, 'stamp'], [243.6, 'rumble'], [245.0, 'slide'],
  [245.6, 'pop'], [248.3, 'pop'], [250.2, 'pop'], [252.6, 'bonk'], [254.8, 'draw'], [256.9, 'draw'], [258.2, 'draw'], [262.3, 'stamp'], [262.6, 'draw'], [263.0, 'draw'],
  [263.4, 'patter'], [263.6, 'pop'], [265.9, 'slide'], [266.7, 'stamp'], [267.7, 'draw'], [268.0, 'patter'], [271.3, 'stamp'], [272.9, 'draw'], [273.4, 'draw'],
  [273.6, 'rumble'], [275.0, 'type'], [278.1, 'slide'], [278.5, 'bonk'], [279.2, 'type'], [282.3, 'wipe'], [284.3, 'stamp'], [286.0, 'pop'], [288.6, 'draw'],
  [289.0, 'draw'], [289.4, 'patter'], [291.0, 'rise'], [294.8, 'type'], [296.9, 'wipe'], [298.7, 'draw'], [298.9, 'draw'], [299.4, 'pop'], [299.7, 'pop'],
  [301.5, 'stamp'], [303.6, 'draw'], [304.4, 'ding'], [304.7, 'pop']];

export function draw(K, t) {
  const { ctx, W, H, U, im, PIN, F } = K;
  const S = K.S, T = K.T, P = K.P, I = K.I;
  let cin = 0, dim = 0;

  // ---------------- Kursk: the bulge and the plan
  if (t > 212.6 && t < 260.4) {
    const [kx, ky] = P(PIN.Kursk, 'Kursk', 213.6, 260.2, { star: true, side: 'right', flag: F.su });
    { const [x, y] = S([35.9, 53.5]); K.D('kluge', x - 120 * U, y - 40 * U, 224.0, 233.0, { s: 60 }); }
    { const [x, y] = S([36.2, 50.3]); K.D('manstein', x - 100 * U, y + 30 * U, 225.4, 233.0, { s: 60 }); }
    K.RT('06_Salient_Outer_Line', 218.2, 260.2, { dur: 1.6 });
    K.card(im.card_Gunther_von_Kluge, 224.0, 228.4); K.card(im.card_Erich_von_Manstein, 228.4, 233.0);
    K.G(im.g_Kursk_Salient, W / 2, H * 0.1, 440, 219.4, 224.0, { name: 'salient' });
    K.RT('06_Citadel_North', 223.6, 252.6, { dur: 1.0, width: 10 });
    K.RT('06_Citadel_South', 225.0, 260.2, { dur: 1.0, width: 10 });
    K.G(im.g_Axis_Encirclement, kx, ky, 270, 225.8, 230.6, { kind: 'el', name: 'ring' });
    K.G(im.g_Soviet_Infantry_Unit, kx - 70 * U, ky - 36 * U, 52, 226.6, 230.6, { nobox: 1 }); K.G(im.g_Soviet_Infantry_Unit, kx - 70 * U, ky + 36 * U, 52, 226.8, 230.6, { nobox: 1 });
    K.G(im.g_Operation_Citadel, W / 2, H * 0.1, 460, 228.6, 230.6, { name: 'citadel' });
    T(W / 2, H * 0.1, 'BUT THE SOVIETS KNOW IT IS COMING', 230.9, 233.2, { kind: 'dark', size: 30, flag: F.su });
    ['06_Defence_Belt_1', '06_Defence_Belt_2', '06_Defence_Belt_3'].forEach((r, i) => K.RT(r, [233.9, 234.8, 235.4][i], 260.2, { dur: 0.9, width: 6 }));
    // the abstract minefield symbol marks the belts
    [['06_Defence_Belt_1', 0.62, 236.3], ['06_Defence_Belt_2', 0.45, 236.5], ['06_Defence_Belt_3', 0.3, 236.7]].forEach(([r, u, t0]) => { const [x, y] = S(K.routePt(r, u)); K.G(im.x_Minefield_Map_Marker, x, y, 150, t0, 243.0, { name: 'minefield' }); });
    K.D('rokossovsky', W * 0.1, H * 0.24, 231.0, 237.0, { s: 66 });
    // what the belts are made of
    [[im.Winter_Trench, 'TRENCHES', 235.4, 110], [im.x_Minefield_Map_Marker, 'MINEFIELDS', 236.3, 0], [im.Soviet_Field_Gun, 'ANTI-TANK GUNS', 237.1, 96]].forEach(([img, label, t0, h], i) => {
      const x = W * 0.86, y = H * (0.32 + i * 0.21);
      if (h) I(img, x, y, h, t0, 242.6, { k: 1 }); else K.G(img, x, y - 40 * U, 220, t0, 242.6, { name: 'belt' });
      T(x, y + 30 * U, label, t0 + 0.1, 242.6, { size: 24 }); });
    K.G(im.g_Kursk_Defence_Depth, W / 2, H * 0.1, 440, 238.6, 242.6, { name: 'depth' });
    // 5 July: the attack
    K.date(im.g_1943_07_05, 243.0, 248.0);
    { const [x, y] = S([35.55, 52.55]); I(im.German_Tiger_I, x, y, 58, 243.4, 252.6, { flip: false }); I(im.German_Panzer_IV, x - 110 * U, y + 30 * U, 52, 243.6, 252.6); K.flag(F.de, x - 150 * U, y - 80 * U, 30, 243.4, 252.6); }
    { const [x, y] = S([35.75, 50.98]); I(im.German_Tiger_I, x, y, 58, 243.6, 260.2); I(im.German_Panzer_IV, x - 110 * U, y - 34 * U, 52, 243.8, 260.2); K.flag(F.de, x - 160 * U, y - 110 * U, 30, 243.6, 260.2); }
    // the northern attack stalls at Ponyri
    { const [x, y] = S(PIN.Ponyri); K.G(im.g_Shattered_Unit, x, y, 60, 252.6, 260.2, { kind: 'el', name: 'stall' }); T(x + 44 * U, y, 'THE NORTH STALLS', 252.7, 258.0, { size: 24, align: 'left' }); }
    // the south: belt after belt
    P(PIN.Prokhorovka, 'Prokhorovka', 255.0, 260.2, { side: 'right' });
    T(W / 2, H * 0.1, 'THE SOUTH: ONE DEFENSIVE BELT AFTER ANOTHER', 253.7, 258.6, { size: 30 });
  }
  // the tanks
  const ta = env(t, 245.2, 251.8, 0.5, 0.5); K.dim(0.8 * ta); dim = Math.max(dim, ta);
  if (ta > 0) {
    K.flag(F.deMarker, W * 0.27, H * 0.2, 46, 245.4, 251.8); K.flag(F.su, W * 0.73, H * 0.2, 46, 249.5, 251.8);
    K.form(im.German_Tiger_I, W * 0.27, H * 0.66, 78, 2, 3, 245.6, 251.8);
    K.G(im.g_Kursk_German_Tanks, W * 0.27, H * 0.82, 440, 248.2, 251.8, { name: 'de tanks' });
    K.form(im.Soviet_T34, W * 0.73, H * 0.66, 74, 3, 4, 249.6, 251.8, { flip: true });
    K.G(im.g_Kursk_Soviet_Tanks, W * 0.73, H * 0.8, 440, 250.2, 251.8, { name: 'su tanks' });
    T(W / 2, H * 0.08, 'HISTORIANS’ ESTIMATES', 245.6, 251.8, { kind: 'dark', size: 26 });
  }

  // ---------------- Sicily
  if (t > 259.5 && t < 265.4) {
    K.date(im.g_1943_07_10, 262.3, 265.0);
    K.RT('07_Allied_Landings_West', 262.6, 265.0, { dur: 1.2, width: 10 }); K.RT('07_Allied_Landings_East', 263.0, 265.0, { dur: 1.2, width: 10 });
    { const [x, y] = S([13.75, 36.6]); I(im.Allied_Landing_Craft, x, y, 56, 262.6, 265.0, { flip: true }); }
    { const [x, y] = S([14.85, 36.45]); I(im.Allied_Landing_Craft, x, y, 56, 263.0, 265.0, { flip: true }); }
    { const [x, y] = S([14.62, 37.36]); I(im.x_Allied_Infantry_Landing_Pose, x, y, 110, 263.4, 265.0, { k: 1 }); }
    { const [x, y] = S([13.6, 37.8]); K.D('eisenhower', x, y, 262.9, 265.0, { s: 58 }); }
    K.FLL(F.us, [11.7, 36.75], 262.8, 265.0, { h: 40 }); K.FLL(F.uk, [11.7, 37.35], 263.1, 265.0, { h: 40 });
    K.G(im.g_Sicily, W / 2, H * 0.1, 560, 262.6, 265.0, { name: 'sicily' });
    P(PIN.Gela, 'Gela', 263.2, 265.0, { side: 'left' }); P(PIN.Syracuse, 'Syracuse', 263.5, 265.0, { side: 'right' });
  }
  // ---------------- Citadel cancelled; the Soviets attack
  if (t > 264.6 && t < 282.6) {
    const [kx, ky] = P(PIN.Kursk, 'Kursk', 265.0, 282.4, { star: true, side: 'right', flag: F.su });
    ['06_Salient_Outer_Line', '06_Defence_Belt_1', '06_Defence_Belt_2', '06_Defence_Belt_3'].forEach((r) => K.RT(r, 264.6, 275.0, { dur: 0.1, width: 6 }));
    K.RT('06_Citadel_South', 264.6, 267.0, { dur: 0.1, width: 10 });
    K.card(im.card_Adolf_Hitler, 265.9, 270.2);
    K.D('hitler', W * 0.12, H * 0.26, 266.0, 270.2, { s: 66 });
    T(W / 2, H * 0.1, 'OPERATION CITADEL CANCELLED', 266.7, 269.4, { kind: 'yellow', size: 32, flag: F.de });
    { const [x, y] = S([35.5, 51.35]); K.A(im.German_Infantry, x - Math.max(0, t - 267.7) * 30 * U, y, 60, 4, 267.6, 271.0, { march: 1, flip: true }); }
    K.Q([35.2, 51.0], [33.3, 50.9], 267.7, 271.0, { color: '#c3cad3', dur: 1.2, width: 8, dash: [16, 11] });
    { const [x, y] = S([33.3, 50.9]); T(x - 30 * U, y - 70 * U, 'TROOPS NEEDED IN ITALY', 268.0, 271.0, { size: 26, align: 'left', flag: F.it }); }
    K.date(im.g_1943_07_12, 271.3, 276.0);
    K.RT('06_Soviet_Kutuzov', 272.9, 281.0, { dur: 1.4, width: 11 }); K.RT('06_Soviet_Rumyantsev', 273.4, 281.0, { dur: 1.4, width: 11 });
    { const [x, y] = S([37.1, 52.55]); I(im.Soviet_T34, x, y, 54, 272.9, 281.0, { flip: true }); I(im.Katyusha_Truck, x + 40 * U, y + 90 * U, 50, 273.2, 281.0, { flip: true }); }
    { const [x, y] = S([36.95, 51.25]); I(im.Soviet_T34, x, y, 54, 273.4, 281.0, { flip: true }); }
    P(PIN.Orel, 'Orel', 273.8, 281.0, { side: 'left' });
    T(W / 2, H * 0.1, 'THE LAST BIG GERMAN ATTACK IN THE EAST', 275.0, 278.0, { size: 30, flag: F.de });
  }
  const dd = env(t, 278.0, 281.6, 0.4, 0.5); K.dim(0.75 * dd); dim = Math.max(dim, dd);
  if (dd > 0) {
    const c = ease((t - 278.1) / 0.6);
    I(im.German_Tiger_I, lerp(W * 0.2, W * 0.36, c), H * 0.72, 210, 278.1, 281.6);
    I(im.Soviet_T34, lerp(W * 0.8, W * 0.64, c), H * 0.72, 196, 278.1, 281.6, { flip: true });
    K.flag(F.de, W * 0.3, H * 0.4, 40, 278.3, 281.6); K.flag(F.su, W * 0.72, H * 0.4, 40, 278.3, 281.6);
    T(W / 2, H * 0.2, 'OFTEN CALLED THE DEADLIEST TANK BATTLE IN HISTORY', 278.9, 281.6, { kind: 'yellow', size: 34 });

  }
  // ---------------- only one direction: west
  { const a = env(t, 284.2, 287.4, 0.3, 0.5); if (a > 0) { const img = im.g_Soviet_Arrow, w = 520 * U * popIn(t, 284.2), h = w * img.height / img.width;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, H * 0.52); ctx.scale(-1, 1); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore();
    K.big('WEST', H * 0.3, 284.2, 287.4, { size: 96 }); } }

  // ---------------- across the Dnieper
  if (t > 285.3) {
    K.G(im.g_Dnieper, ...S([31.0, 48.95]), 230, 286.0, 296.8, { name: 'dnieper' });
    [[[36.9, 50.25], [33.9, 50.0]], [[37.1, 49.2], [34.6, 49.0]], [[36.9, 48.2], [35.6, 48.05]]].forEach(([a, b], i) => K.Q(a, b, 288.6 + i * 0.4, 296.8, { dur: 1.4, width: 11, bend: 0.08 }));
    { const [x, y] = S([35.9, 49.72]); K.A(im.Soviet_Infantry, x - Math.min(Math.max(0, t - 288.8), 6) * 14 * U, y, 58, 5, 288.8, 296.8, { march: 1 }); }
    { const [x, y] = S([35.7, 48.85]); I(im.Soviet_T34, x - Math.min(Math.max(0, t - 289.0), 6) * 14 * U, y, 52, 289.0, 296.8, { flip: true }); }
    K.FLL(F.su, [36.05, 50.45], 288.8, 296.8, { h: 34 });
    K.river('08:Dnieper', env(t, 291.0, 296.6, 0.4, 0.8) * 0.85);
    { const [x, y] = S([31.35, 49.0]); K.A(im.German_Infantry, x, y, 54, 4, 294.7, 296.8); K.flag(F.de, x - 80 * U, y - 86 * U, 30, 294.8, 296.8); }
    T(W / 2, H * 0.1, 'THE GERMANS HOPE TO HOLD THE RIVER', 294.8, 296.8, { size: 30, flag: F.de });
  }
  const dc = K.full(im['bg_Dnieper_Crossing_1943.jpg'], 296.8, 298.8, { fi: 0.4, fo: 0.5 }); cin = Math.max(cin, dc); if (dc > 0) {
    T(W / 2, H * 0.84, 'THEY CROSS IN MANY PLACES', 297.1, 298.8, { kind: 'yellow', size: 32 }); }
  if (t > 298.4) {
    K.RT('08_Bukrin_Crossing', 298.7, 307.5, { dur: 1.0, width: 9 }); K.RT('08_Southern_Bridgeheads', 298.9, 307.5, { dur: 1.0, width: 9 });
    K.RT('08_Bukrin_Bridgehead', 299.4, 307.5, { dur: 0.8, width: 6 }); K.RT('08_Lyutezh_Bridgehead', 299.7, 307.5, { dur: 0.8, width: 6 });
    { const [x, y] = S([31.55, 49.97]); I(im.Pontoon_Bridge, x, y, 56, 298.9, 301.4); }
    K.G(im.g_Dnieper_Bridgeheads, W * 0.74, H * 0.12, 500, 299.6, 301.6, { name: 'bridgeheads' });
    K.date(im.g_Early_November_1943, 301.5, 304.4); K.date(im.g_1943_11_06, 304.4, 307.5);
    K.RT('08_Lyutezh_Breakout', 303.6, 307.5, { dur: 1.0, width: 11 });
    const [x, y] = P(PIN.Kiev, 'Kiev', 304.3, 307.5, { star: true, side: 'right' });
    pulse(ctx, x, y, 110 * U, t, 304.4, { dur: 1.4, color: '#ff6a5a', U, lw: 5 });
    K.flag(F.su, x - 60 * U, y - 84 * U, 44, 304.6, 307.5);
    K.G(im.g_Kiev, x + 40 * U, y + 110 * U, 220, 304.8, 307.5, { name: 'kiev' });
  }
  return { cin, dim };
}
