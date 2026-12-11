// Part 2 (3:06–5:56): Kosovo 1389 → Nicopolis 1396 → Bayezid → Timur & Ankara 1402 → civil war → 1413 → Mehmed II → the siege of 1453.
import { clamp, lerp, ease, env, popIn, COL, mapLabel, tag, diamond, portraitCard, icon, ring, pulse, dotRings, badge, route, pin, cinematic, bars, sprite } from '../../src/atlas.js';

export const T0 = 185, T1 = 357;
export const IMG = ['bg_Constantinople_1453_Land_Walls.jpg', 'bg_Golden_Horn_1453.jpg', 'harbour.jpg',
  'Serbian_Horseman', 'Serbian_Host_Map_Standard_Symbolic', 'Crusader_Knight', 'Crusader_Coalition_Map_Standard_Symbolic', 'Bayezid_I', 'Timur',
  'Timurid_War_Elephant', 'Timurid_Map_Standard_Symbolic', 'Suleyman_Celebi', 'Isa_Celebi', 'Musa_Celebi', 'Mehmed_I', 'Mehmed_II', 'Constantine_XI', 'Orban',
  'Theodosian_Triple_Walls', 'Golden_Horn_Harbour_Chain', 'Ottoman_Field_Camp', 'Ottoman_Imperial_Map_Standard_Symbolic', 'Janissary', 'Orban_Bombard',
  'Stone_Bombard_Ball', 'Yoked_Oxen', 'Breached_Wall', 'Bombard_Muzzle_Flash', 'Galley_on_Land_Rollers', 'Ottoman_1571_Galley', 'Galley_Splash_and_Wake',
  'Question_Medallion', 'Capital_Star'];
const BALK = [23.4, 42.6, 12.5], CITY = [28.97, 41.02, 2.6];
export const moves = [
  { t0: 186.4, t1: 190.0, to: BALK },
  { t0: 195.3, t1: 198.4, to: [22.4, 44.5, 13.5] },
  { t0: 204.4, t1: 207.2, to: [25.2, 42.0, 10.5] },
  { t0: 210.9, t1: 215.4, to: [40.5, 39.0, 32] },
  { t0: 223.5, t1: 226.6, to: [32.75, 39.75, 7.2] },
  { t0: 238.8, t1: 243.4, to: [30.2, 40.6, 15] },
  { t0: 260.8, t1: 263.4, to: [28.2, 41.0, 12] },
  { t0: 269.4, t1: 272.6, to: CITY },
  { t0: 346.0, t1: 347.2, to: [28.97, 41.02, 3.6] },
  { t0: 349.2, t1: 352.8, to: [29.4, 40.55, 7.8] },
];
export const shakes = [[226.8, 228.0, 6], [315.6, 317.6, 9], [335.4, 336.6, 7]];
export const pills = [[188.4, '1389'], [196.8, '1396'], [212.1, '1402'], [224.2, '28 JUL 1402'], [242.2, '1402 – 1413'], [248.6, '1413'], [263.5, '1451'],
  [283.3, '6 APR 1453'], [320.9, '22 APR 1453'], [333.0, '29 MAY 1453']];
export const sfx = [[186.4, 'whoosh', 1.4, 0.6], [189.6, 'draw'], [190.9, 'stamp'], [192.4, 'scratch'], [193.4, 'type'], [194.1, 'wipe'], [195.4, 'whoosh', 1.2, 0.5],
  [198.1, 'pop'], [198.5, 'draw'], [202.2, 'stamp'], [202.4, 'type'], [203.5, 'draw'], [205.9, 'slide'], [206.9, 'pop'], [208.5, 'type'], [211.0, 'whoosh', 1.8, 0.6],
  [212.5, 'rise'], [215.8, 'pop'], [218.0, 'draw'], [220.8, 'type'], [222.6, 'drop'], [223.6, 'whoosh', 1.2, 0.5], [225.2, 'pop'], [226.4, 'pop'], [226.8, 'stamp'],
  [227.0, 'rumble'], [229.2, 'scratch'], [229.3, 'type'], [231.1, 'draw'], [234.4, 'stamp'], [235.3, 'type'], [238.8, 'slide'], [239.5, 'pop'], [239.8, 'pop'],
  [240.1, 'pop'], [240.4, 'pop'], [240.6, 'scratch'], [242.3, 'type'], [244.5, 'rumble'], [249.9, 'ding'], [250.9, 'rise'], [255.4, 'type'], [260.6, 'whoosh', 1.6, 0.5],
  [264.6, 'wipe'], [266.7, 'pop'], [266.9, 'slide'], [268.1, 'type'], [269.5, 'whoosh', 1.4, 0.6], [271.0, 'ding'], [272.0, 'slide'], [274.0, 'draw'], [275.6, 'drop'],
  [277.8, 'type'], [280.7, 'draw'], [281.0, 'type'], [285.7, 'patter'], [286.2, 'rise'], [287.4, 'slide'], [289.6, 'draw'], [292.4, 'draw'], [295.6, 'slide'],
  [297.9, 'drop'], [300.4, 'pop'], [301.9, 'draw'], [303.9, 'drop'], [305.2, 'type'], [308.0, 'drop'], [309.8, 'type'], [313.1, 'tick'], [315.4, 'bonk'], [315.7, 'rumble'],
  [316.9, 'stamp'], [318.0, 'whoosh', 1.4, 0.5], [320.6, 'slide'], [323.4, 'draw'], [326.1, 'patter'], [327.8, 'ding'], [329.2, 'drop'], [330.6, 'draw'], [334.4, 'type'],
  [335.7, 'stamp'], [335.8, 'rumble'], [337.7, 'pop'], [339.6, 'scratch'], [342.0, 'pop'], [344.4, 'scratch'], [346.1, 'whoosh', 1.2, 0.5], [347.0, 'ding'], [348.0, 'type'],
  [350.2, 'draw'], [351.3, 'type'], [354.2, 'draw']];

function bez(p0, p1, p2, p3, u) { const a = 1 - u; return [a * a * a * p0[0] + 3 * a * a * u * p1[0] + 3 * a * u * u * p2[0] + u * u * u * p3[0], a * a * a * p0[1] + 3 * a * a * u * p1[1] + 3 * a * u * u * p2[1] + u * u * u * p3[1]]; }
// ships-overland story path from the pack's harbour schematic (1600 × 900 frame)
const SHIP = [[[1220, 294], [1160, 210], [915, 171], [848, 248]], [[848, 248], [794, 314], [889, 334], [945, 358]]];
const shipAt = (u) => (u < 0.62 ? bez(...SHIP[0], u / 0.62) : bez(...SHIP[1], (u - 0.62) / 0.38));
const WALL = [[793, 430], [754, 545], [735, 659], [747, 760], [776, 827]];
const CITYPOLY = [[795, 432], [890, 413], [977, 428], [1108, 450], [1136, 527], [1102, 612], [1039, 689], [1000, 740], [968, 783], [900, 810], [766, 840], [739, 770], [731, 675], [751, 564]];

export function draw(K, t) {
  const { ctx, W, H, U, im, LL } = K;
  const S = K.S, T = K.T, P = K.P, D = K.D, I = K.I;

  // ---------------- Kosovo 1389
  { const [kx, ky] = S(LL.kosovo), [ex, ey] = S(LL.edirne);
    P(LL.edirne, 'Edirne', 186.8, 210.8, { side: 'right' });
    P(LL.kosovo, 'Kosovo', 190.6, 196.4, { side: 'right', dy: -6 });
    K.R(LL.edirne, LL.kosovo, 189.5, 194.8, { bend: -0.15, dash: [1, 0], color: '#ffffff', width: 5, dur: 1.1 });
    K.flag(im.Serbian_Host_Map_Standard_Symbolic, kx - 140 * U, ky - 110 * U, 54, 190.4, 195.2);
    I(im.Serbian_Horseman, kx - 140 * U, ky + 250 * U, 150, 190.4, 195.2, { greyAt: 192.3 });
    I(im.Ottoman_Light_Cavalry, kx + 140 * U, ky + 250 * U, 150, 190.0, 195.2, { flip: false });
    K.mark(im.Infantry_Clash_Emblem, kx, ky + 170 * U, 110, 191.0, 192.4);
    K.puff(kx, ky + 240 * U, 191.0, 300);
    K.mark(im.Collapsed_Formation_Mark, kx - 140 * U, ky + 170 * U, 120, 192.3, 195.2);
    T(W / 2, H * 0.14, 'SERBIAN POWER IS BROKEN', 193.3, 196.2, { size: 34 });
  }
  // ---------------- Nicopolis 1396
  { const [nx, ny] = S(LL.nicop), [bx, by] = S(LL.buda);
    P(LL.buda, 'Buda', 197.6, 204.6, { side: 'left' });
    K.flag(im.Crusader_Coalition_Map_Standard_Symbolic, bx, by - 70 * U, 56, 198.0, 204.6);
    T(bx, by + 70 * U, 'CRUSADER ARMY', 198.4, 201.6, { size: 26 });
    // down the Danube: Buda → Belgrade → Nicopolis
    const path = [LL.buda, [20.3, 45.6], LL.belgrade, [22.6, 44.6], [23.6, 43.85], LL.nicop];
    const u = clamp((t - 198.5) / 2.2), a = env(t, 198.5, 204.6, 0.1, 0.6);
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#ecd9a8'; ctx.lineWidth = 6 * U; ctx.setLineDash([22 * U, 16 * U]); ctx.lineCap = 'round'; ctx.beginPath();
      const N = 80; for (let i = 0; i <= N * u; i++) { const s = (i / N) * (path.length - 1), j = Math.min(path.length - 2, Math.floor(s)), f = s - j; const [x, y] = S([lerp(path[j][0], path[j + 1][0], f), lerp(path[j][1], path[j + 1][1], f)]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore(); }
    const s = u * (path.length - 1), j = Math.min(path.length - 2, Math.floor(s)), f = s - j, [cx, cy] = S([lerp(path[j][0], path[j + 1][0], f), lerp(path[j][1], path[j + 1][1], f)]);
    I(im.Crusader_Knight, cx, cy + 40 * U, 140, 198.6, 204.6, { greyAt: 202.2, pop: false });
    P(LL.nicop, 'Nicopolis', 199.9, 204.6, { side: 'right' });
    K.mark(im.Collapsed_Formation_Mark, nx - 10 * U, ny - 60 * U, 110, 202.2, 204.6);
    K.puff(nx, ny + 30 * U, 202.0, 260);
    T(nx, ny + 150 * U, 'THE CRUSADE FAILS', 202.2, 205.0, { kind: 'yellow', size: 30 });
    [[[21.0, 45.6], 203.4], [[19.6, 43.5], 203.7]].forEach(([ll, t0]) => K.R(LL.nicop, ll, t0, 205.6, { color: COL.ottoman, width: 6, dash: [1, 0], dur: 0.9, bend: 0.1 }));
  }
  // ---------------- Bayezid I
  { const [ex, ey] = S(LL.edirne);
    D(im.Bayezid_I, ex - 40 * U, ey - 210 * U, 96, 'BAYEZID I', 206.8, 211.2, { glowAt: [208.4, 211.0] });
    K.card(im.Bayezid_I, 'Bayezid I', 205.9, 211.0);
    T(ex - 40 * U, ey + 90 * U, 'NOTHING CAN STOP HIM?', 208.5, 211.0, { kind: 'dark', size: 28 });
  }
  // ---------------- Timur → Ankara 1402
  { const [ax, ay] = S(LL.ankara);
    const [tx, ty] = S([49.0, 38.4]);
    D(im.Timur, tx, ty - 60 * U, 100, 'TIMUR', 215.8, 223.8);
    K.card(im.Timur, 'Timur', 216.0, 237.8);
    K.flag(im.Timurid_Map_Standard_Symbolic, tx, ty - 230 * U, 54, 216.2, 223.8);
    T(tx, ty + 100 * U, 'CONQUEROR FROM CENTRAL ASIA', 216.6, 221.0, { size: 26 });
    [[[47.0, 40.4], 218.0], [[47.5, 37.6], 218.3], [[45.5, 39.0], 218.6]].forEach(([ll, t0]) => K.R(ll, [LL.ankara[0] + 1.2, LL.ankara[1]], t0, 223.6, { color: '#9cc77c', width: 7, dash: [1, 0], dur: 1.6, bend: (ll[1] - 39) * 0.06 }));
    dotRings(ctx, ...S([44.5, 39.2]), 220 * U, clamp((t - 219.6) / 1.4), { rings: 3, alpha: env(t, 219.6, 223.6, 0.2, 0.5), U, color: '#9cc77c' });
    T(W * 0.5, H * 0.14, 'ENORMOUS ARMY · MOSTLY CAVALRY', 220.0, 223.6, { size: 30 });
    I(im.Timurid_War_Elephant, ...S([42.5, 38.2], 60), 210, 222.6, 223.8);
    T(...S([42.5, 38.2], 100), '+ WAR ELEPHANTS', 222.8, 223.8, { kind: 'yellow', size: 26 });
    // the battle
    P(LL.ankara, 'Ankara', 225.0, 237.8, { side: 'right', dy: -10 });
    D(im.Bayezid_I, ax - 330 * U, ay - 190 * U, 96, 'BAYEZID I', 226.0, 236.0, { greyAt: 229.2 });
    D(im.Timur, ax + 330 * U, ay - 190 * U, 96, 'TIMUR', 226.4, 236.0, { glowAt: [228.6, 231.6] });
    K.mark(im.Infantry_Clash_Emblem, ax, ay - 190 * U, 130, 226.8, 228.8);
    K.puff(ax, ay + 200 * U, 226.9, 340);
    I(im.Ottoman_Light_Cavalry, ax - 150 * U, ay + 200 * U, 140, 226.2, 230.4, { greyAt: 228.6 });
    I(im.Timurid_War_Elephant, ax + 170 * U, ay + 210 * U, 170, 226.4, 230.4, { flip: true });
    K.mark(im.Collapsed_Formation_Mark, ax - 150 * U, ay + 140 * U, 120, 228.6, 230.6);
    T(W / 2, H * 0.14, 'THE OTTOMANS ARE CRUSHED', 229.2, 232.0, { size: 34 });
    // escape and capture
    const esc = [31.2, 39.25];
    K.R(LL.ankara, esc, 231.0, 236.2, { color: '#ffffff', dash: [10, 10], width: 5, dur: 1.4, bend: 0.25 });
    const k = ease((t - 231.0) / 1.4), [hx, hy] = S([lerp(LL.ankara[0], esc[0], k), lerp(LL.ankara[1], esc[1], k)]);
    I(im.Ottoman_Light_Cavalry, hx, hy + 60 * U, 100, 231.0, 236.2, { pop: false, flip: true, greyAt: 234.4 });
    T(hx, hy + 110 * U, 'A FEW HUNDRED HORSEMEN', 232.4, 234.2, { size: 24 });
    const [qx, qy] = S(esc);
    K.mark(im.Collapsed_Formation_Mark, qx, qy - 20 * U, 90, 234.4, 236.4);
    T(qx, qy + 110 * U, 'CAPTURED', 234.4, 236.4, { kind: 'yellow', size: 28 });
    T(W / 2, H * 0.14, '≈ 3 MONTHS LATER: BAYEZID DIES IN CAPTIVITY', 235.3, 238.6, { kind: 'dark', size: 30 });
  }
  // ---------------- civil war 1402–1413
  const cw = env(t, 238.7, 251.6, 0.7, 1.0);
  K.dim(0.74 * cw * (1 - 0.45 * env(t, 243.8, 247.6, 0.6, 0.8)));
  if (cw > 0) {
    if (im.Earthquake_and_Interregnum_Fracture) { const up0 = ease((t - 243.6) / 1.0) * (1 - ease((t - 248.4) / 1.0)), a = env(t, 240.6, 247.4, 0.15, 0.6) * cw, s = 700 * U; ctx.save(); ctx.globalAlpha = a * 0.75; ctx.drawImage(im.Earthquake_and_Interregnum_Fracture, W / 2 - s / 2, lerp(H * 0.42, H * 0.3, up0) - s * 0.35, s, s * 0.7); ctx.restore(); }
    const sons = [[im.Suleyman_Celebi, 'SÜLEYMAN'], [im.Isa_Celebi, 'İSA'], [im.Musa_Celebi, 'MUSA'], [im.Mehmed_I, 'MEHMED']];
    const up = ease((t - 243.6) / 1.0) * (1 - ease((t - 248.4) / 1.0));
    sons.forEach(([img, name], i) => {
      const x = W / 2 + (i - 1.5) * 330 * U, y = lerp(H * 0.42, H * 0.3, up), t0 = 239.5 + i * 0.3;
      const win = i === 3;
      diamond(ctx, img, x, y, 110 * U, { label: name, alpha: cw * clamp((t - t0) / 0.25), scale: popIn(t, t0) * (win ? 1 + 0.12 * ease((t - 249.9) / 0.6) : 1), glow: win ? env(t, 249.9, 252.0, 0.3, 0.8) : 0, U });
      if (!win) diamond(ctx, img, x, y, 110 * U, { label: name, alpha: cw * clamp((t - 249.9) / 0.6), grey: 1, U });
    });
    tag(ctx, W / 2, H * 0.62, 'BAYEZID’S SONS FIGHT FOR THE THRONE', { kind: 'white', reveal: (t - 239.7) / 0.6, alpha: cw * env(t, 239.7, 243.6, 0.1, 0.4), U, size: 30 });
    tag(ctx, W / 2, H * 0.62, 'CIVIL WAR: 11 YEARS', { kind: 'yellow', reveal: (t - 242.3) / 0.4, alpha: cw * env(t, 242.3, 248.2, 0.1, 0.4), U, size: 36 });
    tag(ctx, W / 2, H * 0.72, 'WILL THE STATE BREAK APART?', { kind: 'dark', reveal: (t - 245.0) / 0.5, alpha: cw * env(t, 245.0, 248.2, 0.1, 0.4), U, size: 28 });
    tag(ctx, W / 2, H * 0.62, 'ONE SON WINS: MEHMED I', { kind: 'white', reveal: (t - 249.9) / 0.5, alpha: cw * env(t, 249.9, 252.0, 0.1, 0.4), U, size: 34 });
  }
  K.card(im.Mehmed_I, 'Mehmed I', 250.6, 258.8);
  T(W / 2, H * 0.14, 'THE STATE IS UNITED AGAIN', 251.2, 254.6, { size: 34 });
  T(W / 2, H * 0.14, 'LESSON ONE: THEY CAN LOSE BADLY — BUT THEY RECOVER', 255.2, 260.6, { size: 32, kind: 'yellow' });

  // ---------------- the city that could not be taken
  const cA = env(t, 260.4, 264.8, 0.9, 1.0);
  cinematic(ctx, W, H, im['bg_Constantinople_1453_Land_Walls.jpg'], t, 260.4, cA, { push: 0.02 });
  if (cA > 0) mapLabel(ctx, 'CONSTANTINOPLE', W / 2, H * 0.14, { size: 48, spacing: 0.3, alpha: cA * env(t, 261.0, 264.6, 0.4, 0.4), U });
  { const [ex, ey] = S(LL.edirne), [kx, ky] = S(LL.konst);
    P(LL.edirne, 'Edirne', 264.4, 270.0, { side: 'left' });
    D(im.Mehmed_II, ex, ey - 200 * U, 100, 'MEHMED II', 266.7, 270.6, { glowAt: [269.6, 271.4] });
    K.card(im.Mehmed_II, 'Mehmed II', 266.9, 274.0);
    T(ex, ey + 80 * U, '19 YEARS OLD', 268.0, 270.4, { kind: 'yellow', size: 28 });
    P(LL.konst, 'Constantinople', 264.8, 272.4, { star: true, side: 'right' });
    K.R(LL.edirne, LL.konst, 269.8, 271.8, { bend: 0.15, dur: 0.9 });
    ring(ctx, kx, ky, 110 * U, t, 271.0, { alpha: env(t, 271.0, 272.6, 0.1, 0.5), U });
  }

  // ---------------- the siege, on the harbour close-up (pack schematic, restyled as relief)
  const hA = env(t, 271.8, 347.0, 1.0, 1.0);
  let gH = 0;
  if (hA > 0) {
    const z = 1.04 + 0.06 * clamp((t - 271.8) / 75), k = (W / 1600) * z, [sx, sy] = K.shakeAt(t);
    const HX = (x, y) => [(x - 800) * k + W / 2 + sx, (y - 450) * k + H / 2 + sy];
    ctx.save(); ctx.globalAlpha = hA;
    const hi = im['harbour.jpg']; if (hi) { const [x0, y0] = HX(0, 0); ctx.drawImage(hi, x0, y0, 1600 * k, 900 * k); }
    // the city: Byzantine purple, Ottoman red after 29 May
    const fall = ease((t - 335.7) / 1.4);
    ctx.beginPath(); CITYPOLY.forEach(([x, y], i) => { const [a, b] = HX(x, y); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.closePath();
    ctx.fillStyle = COL.byz; ctx.globalAlpha = hA * 0.5 * (1 - fall); ctx.fill();
    ctx.fillStyle = COL.ottoman; ctx.globalAlpha = hA * 0.6 * fall; ctx.fill();
    ctx.globalAlpha = hA * 0.9; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2.5 * U; ctx.stroke();
    // labels
    const lab = (x, y, txt, t0, t1, o = {}) => { const [a, b] = HX(x, y); mapLabel(ctx, txt, a, b, { size: o.size || 34, spacing: 0.2, alpha: hA * env(t, t0, t1, 0.4, 0.5), U, serif: !!o.serif }); };
    lab(1000, 690, 'CONSTANTINOPLE', 272.4, 346.6, { size: 30 });
    lab(990, 265, 'GALATA', 273.0, 346.6, { size: 30 });
    lab(640, 290, 'GOLDEN HORN', 273.4, 346.6, { size: 26, serif: true });
    lab(1300, 640, 'BOSPHORUS', 273.8, 337.2, { size: 26, serif: true });
    // Theodosian walls
    const wu = clamp((t - 273.9) / 1.2), wa = env(t, 273.9, 346.6, 0.2, 0.5);
    if (wa > 0) { ctx.save(); ctx.globalAlpha = hA * wa; ctx.strokeStyle = COL.gold; ctx.lineWidth = 12 * U; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U; ctx.beginPath();
      const N = 40; for (let i = 0; i <= N * wu; i++) { const s = (i / N) * (WALL.length - 1), j = Math.min(WALL.length - 2, Math.floor(s)), f = s - j; const [a, b] = HX(lerp(WALL[j][0], WALL[j + 1][0], f), lerp(WALL[j][1], WALL[j + 1][1], f)); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); } ctx.stroke(); ctx.restore(); }
    { const [a, b] = HX(560, 700); icon(ctx, im.Theodosian_Triple_Walls, a, b, 260 * U, { alpha: hA * env(t, 275.4, 283.0, 0.3, 0.6), scale: popIn(t, 275.4) });
      tag(ctx, a, b + 50 * U, 'THEODOSIAN WALLS', { kind: 'white', reveal: (t - 275.6) / 0.5, alpha: hA * env(t, 275.6, 283.0, 0.1, 0.4), U, size: 28 });
      tag(ctx, a, b + 110 * U, '≈ 800 YEARS UNBROKEN', { kind: 'yellow', reveal: (t - 277.7) / 0.5, alpha: hA * env(t, 277.7, 283.0, 0.1, 0.4), U, size: 26 }); }
    // the harbour chain
    { const [a0, b0] = HX(1109, 346), [a1, b1] = HX(1102, 425), u = clamp((t - 280.7) / 0.8), ca = env(t, 280.7, 346.6, 0.1, 0.5);
      if (ca > 0) { ctx.save(); ctx.globalAlpha = hA * ca; ctx.strokeStyle = '#e8e2d2'; ctx.lineWidth = 7 * U; ctx.setLineDash([10 * U, 7 * U]); ctx.beginPath(); ctx.moveTo(a0, b0); ctx.lineTo(lerp(a0, a1, u), lerp(b0, b1, u)); ctx.stroke(); ctx.setLineDash([]);
        [[a0, b0], [a1, b1]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 9 * U, 0, Math.PI * 2); ctx.fillStyle = COL.gold; ctx.fill(); }); ctx.restore(); }
      icon(ctx, im.Golden_Horn_Harbour_Chain, a1 + 230 * U, b1 + 40 * U, 190 * U, { alpha: hA * env(t, 280.8, 286.0, 0.3, 0.5), scale: popIn(t, 280.8) });
      tag(ctx, a1 + 230 * U, b1 + 90 * U, 'CHAIN ACROSS THE HARBOUR', { kind: 'white', reveal: (t - 281.0) / 0.5, alpha: hA * env(t, 281.0, 286.0, 0.1, 0.4), U, size: 26 });
      ring(ctx, (a0 + a1) / 2, (b0 + b1) / 2, 70 * U, t, 327.8, { alpha: hA * env(t, 327.8, 330.0, 0.1, 0.5), U }); }
    // the siege begins: camp + ring of besiegers
    { const [a, b] = HX(370, 480); icon(ctx, im.Ottoman_Field_Camp, a, b + 60 * U, 230 * U, { alpha: hA * env(t, 285.6, 346.6, 0.3, 0.5), scale: popIn(t, 285.6) });
      K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, a, b - 140 * U, 56, 285.8, 346.6);
      const [cx, cy] = HX(930, 620);
      dotRings(ctx, cx, cy, 460 * U, clamp((t - 285.8) / 1.6), { rings: 3, alpha: hA * env(t, 285.8, 335.8, 0.2, 0.6), U, color: '#e0574b', inward: true }); }
    // Orban's bombard
    { const [a, b] = HX(470, 700), ca = env(t, 297.8, 318.4, 0.3, 0.6);
      ctx.save(); ctx.globalAlpha = 1; K.dim(0.45 * hA * env(t, 297.6, 318.0, 0.6, 0.6)); ctx.restore();
      icon(ctx, im.Orban_Bombard, a, b + 40 * U, 300 * U, { alpha: hA * ca, scale: popIn(t, 297.8) });
      const [oa, ob] = HX(300, 330); diamond(ctx, im.Orban, oa, ob, 96 * U, { label: 'ORBAN', alpha: hA * env(t, 299.8, 312.6, 0.25, 0.5), scale: popIn(t, 299.8), U });
      // length bar
      const la = env(t, 301.6, 305.0, 0.2, 0.5); if (la > 0) { ctx.save(); ctx.globalAlpha = hA * la; ctx.strokeStyle = COL.teal; ctx.lineWidth = 3 * U; const L = 380 * U * ease((t - 301.6) / 0.6); ctx.beginPath(); ctx.moveTo(a - 190 * U, b + 80 * U); ctx.lineTo(a - 190 * U + L, b + 80 * U); ctx.moveTo(a - 190 * U, b + 68 * U); ctx.lineTo(a - 190 * U, b + 92 * U); ctx.moveTo(a - 190 * U + L, b + 68 * U); ctx.lineTo(a - 190 * U + L, b + 92 * U); ctx.stroke(); ctx.restore(); }
      tag(ctx, a, b + 135 * U, 'MORE THAN 8 METRES LONG', { kind: 'yellow', reveal: (t - 301.9) / 0.5, alpha: hA * env(t, 301.9, 305.0, 0.1, 0.4), U, size: 28 });
      sprite(ctx, im.Stone_Bombard_Ball, a + 300 * U, b - 40 * U, 110 * U, { alpha: hA * env(t, 303.8, 307.6, 0.2, 0.5), scale: popIn(t, 303.8) });
      tag(ctx, a + 300 * U, b + 45 * U, 'STONE BALLS: 270 kg', { kind: 'yellow', reveal: (t - 305.1) / 0.5, alpha: hA * env(t, 305.1, 307.6, 0.1, 0.4), U, size: 28 });
      icon(ctx, im.Yoked_Oxen, a - 330 * U, b + 70 * U, 170 * U, { alpha: hA * env(t, 307.9, 312.4, 0.3, 0.5), scale: popIn(t, 307.9) });
      tag(ctx, a - 330 * U, b + 120 * U, '60 OXEN · 400+ MEN', { kind: 'yellow', reveal: (t - 308.4) / 0.6, alpha: hA * env(t, 308.4, 312.4, 0.1, 0.4), U, size: 28 });
      tag(ctx, a, b + 135 * U, 'ONE SHOT EVERY FEW HOURS', { kind: 'dark', reveal: (t - 313.1) / 0.5, alpha: hA * env(t, 313.1, 316.0, 0.1, 0.4), U, size: 28 });
      // the shot
      K.flash(a + 120 * U, b - 60 * U, 315.3, 240);
      const fu = clamp((t - 315.3) / 0.45), [wa2, wb2] = HX(742, 650);
      if (fu > 0 && fu < 1) sprite(ctx, im.Stone_Bombard_Ball, lerp(a + 140 * U, wa2, fu), lerp(b - 60 * U, wb2, fu) - Math.sin(fu * Math.PI) * 120 * U, 40 * U, { alpha: hA });
      icon(ctx, im.Breached_Wall, wa2, wb2 + 70 * U, 200 * U, { alpha: hA * env(t, 315.8, 330.0, 0.15, 0.6), scale: popIn(t, 315.8) });
      K.puff(wa2, wb2 + 20 * U, 315.8, 300);
      tag(ctx, wa2, wb2 + 120 * U, 'THE WALLS BEGIN TO BREAK', { kind: 'white', reveal: (t - 316.6) / 0.5, alpha: hA * env(t, 316.6, 319.0, 0.1, 0.4), U, size: 26 }); }
    // ships over land
    { const pa = env(t, 323.3, 336.0, 0.2, 0.6), pu = clamp((t - 323.3) / 3.4);
      if (pa > 0) { ctx.save(); ctx.globalAlpha = hA * pa; ctx.strokeStyle = '#ecd9a8'; ctx.lineWidth = 7 * U; ctx.setLineDash([16 * U, 12 * U]); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 80 * pu; i++) { const [x, y] = HX(...shipAt(i / 80)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
      const gu = ease((t - 325.6) / 3.6), [gx, gy] = HX(...shipAt(gu));
      icon(ctx, im.Galley_on_Land_Rollers, gx, gy + 40 * U, 120 * U, { alpha: hA * env(t, 325.6, 329.6, 0.3, 0.4), flip: true });
      const ga = W / 2, gb = H * 0.12 + 30 * U;
      tag(ctx, ga, gb - 30 * U, 'GREASED LOGS OVER THE HILLS BEHIND GALATA', { kind: 'white', reveal: (t - 322.6) / 0.6, alpha: hA * env(t, 322.6, 326.6, 0.1, 0.4), U, size: 26 });
      tag(ctx, ga, gb - 30 * U, 'SHIPS DRAGGED OVER LAND', { kind: 'yellow', reveal: (t - 326.6) / 0.5, alpha: hA * env(t, 326.6, 330.4, 0.1, 0.4), U, size: 28 });
      [[880, 360, 329.0], [790, 330, 329.4], [700, 300, 329.8]].forEach(([x, y, t0]) => { const [a, b] = HX(x, y); icon(ctx, im.Ottoman_1571_Galley, a, b + 30 * U, 80 * U, { alpha: hA * env(t, t0, 346.6, 0.3, 0.5), scale: popIn(t, t0), flip: true }); });
      [[820, 395], [930, 400]].forEach(([x, y], i) => { const [a, b] = HX(x, y), [c, d] = HX(x + 40, y + 70); route(ctx, [a, b], [(a + c) / 2 + 20 * U, (b + d) / 2], [c, d], (t - 330.6 - i * 0.3) / 0.7, { color: COL.ottoman, width: 6, dash: [1, 0], alpha: hA * env(t, 330.6, 336.0, 0.1, 0.5), U }); });
      tag(ctx, W / 2, H * 0.14, 'NOW ATTACKED FROM THE SEA, TOO', { kind: 'white', reveal: (t - 330.4) / 0.6, alpha: hA * env(t, 330.4, 333.2, 0.1, 0.4), U, size: 32 }); }
    // the fall
    { const [cx, cy] = HX(950, 640);
      tag(ctx, W / 2, H * 0.14, 'AFTER 53 DAYS, THE CITY FALLS', { kind: 'yellow', reveal: (t - 334.3) / 0.7, alpha: hA * env(t, 334.3, 338.6, 0.1, 0.4), U, size: 34 });
      K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, cx, cy - 120 * U, 64, 335.8, 346.6);
      K.puff(cx, cy + 40 * U, 335.6, 420);
      const [dx, dy] = HX(1330, 650);
      diamond(ctx, im.Constantine_XI, dx, dy, 104 * U, { label: 'CONSTANTINE XI', alpha: hA * env(t, 337.6, 344.2, 0.25, 0.5), scale: popIn(t, 337.6), U });
      diamond(ctx, im.Constantine_XI, dx, dy, 104 * U, { label: 'CONSTANTINE XI', alpha: hA * env(t, 337.6, 344.2, 0.25, 0.5) * clamp((t - 339.6) / 0.6), grey: 1, U });
      tag(ctx, dx, dy - 150 * U, 'LAST BYZANTINE EMPEROR', { kind: 'white', reveal: (t - 337.8) / 0.5, alpha: hA * env(t, 337.8, 341.2, 0.1, 0.4), U, size: 24 });
      badge(ctx, dx + 95 * U, dy - 95 * U, 32 * U, { alpha: hA * env(t, 342.0, 344.2, 0.2, 0.5), scale: popIn(t, 342.0), U });
      tag(ctx, dx, dy - 150 * U, 'NO ONE KNOWS HOW HE DIED', { kind: 'dark', reveal: (t - 342.2) / 0.5, alpha: hA * env(t, 342.2, 344.4, 0.1, 0.4), U, size: 24 });
      const fl = im.Byzantine_Palaiologan_Inspired_Symbolic; if (fl) { const a = env(t, 344.2, 346.4, 0.2, 0.6) * hA, hh = 90 * U, w = hh * fl.width / fl.height; ctx.save(); ctx.globalAlpha = a; ctx.filter = `grayscale(${clamp((t - 344.6) / 0.6)})`; ctx.drawImage(fl, W * 0.74 - w / 2, H * 0.36 - hh / 2, w, hh); ctx.filter = 'none'; ctx.restore(); K.mark(im.Collapsed_Formation_Mark, W * 0.74, H * 0.36, 150, 344.7, 346.4); }
      tag(ctx, W * 0.74, H * 0.47, 'THE BYZANTINE EMPIRE IS GONE', { kind: 'white', reveal: (t - 344.4) / 0.6, alpha: hA * env(t, 344.4, 346.6, 0.1, 0.4), U, size: 32 }); }
    K.card(im.Mehmed_II, 'Mehmed II', 318.4, 336.4);
    ctx.restore();
  }
  const ghA = env(t, 317.9, 322.3, 0.8, 0.9);
  cinematic(ctx, W, H, im['bg_Golden_Horn_1453.jpg'], t, 317.9, ghA, { push: 0.025 });
  if (ghA > 0) mapLabel(ctx, 'THE GOLDEN HORN', W / 2, H * 0.14, { size: 44, spacing: 0.3, alpha: ghA * env(t, 318.4, 322.0, 0.4, 0.4), U });
  // forces
  const fA = env(t, 287.3, 295.6, 0.5, 0.6);
  if (fA > 0) {
    K.dim(0.84 * fA);
    icon(ctx, im.Janissary, W * 0.2, H * 0.62, 300 * U, { alpha: fA, scale: popIn(t, 287.6) });
    icon(ctx, im.Byzantine_Defender, W * 0.2, H * 0.62 + 30 * U, 0, { alpha: 0 });
    bars(ctx, W * 0.32, H * 0.36, W * 0.52, [{ label: 'OTTOMAN ARMY — MODERN ESTIMATE', value: 80000, text: '50,000 – 80,000', color: COL.ottoman }], (t - 289.6) / 1.0, fA, U, { max: 80000 });
    if (t > 292.2) bars(ctx, W * 0.32, H * 0.36 + 160 * U, W * 0.52, [{ label: 'DEFENDERS INSIDE THE CITY', value: 7000, text: '≈ 7,000', color: COL.byz }], (t - 292.4) / 0.8, fA * clamp((t - 292.2) / 0.3), U, { max: 80000 });
    icon(ctx, im.Byzantine_Defender, W * 0.88, H * 0.7, 230 * U, { alpha: fA * clamp((t - 292.4) / 0.3), scale: popIn(t, 292.4) });
  }

  // ---------------- new capital, from a frontier town
  { const [kx, ky] = S(LL.konst), [ex, ey] = S(LL.edirne);
    const k = ease((t - 346.8) / 1.0), a = env(t, 346.4, 356.6, 0.3, 0.6);
    K.P(LL.konst, 'Constantinople', 346.6, 356.6, { side: 'left' });
    pin(ctx, lerp(ex, kx, k), lerp(ey, ky, k), '', { alpha: a, U, star: true });
    ring(ctx, kx, ky, 90 * U, t, 347.6, { alpha: env(t, 347.6, 350.0, 0.1, 0.5), U });
    T(kx, ky + 110 * U, 'NEW CAPITAL', 347.8, 350.4, { size: 28 });
    K.P(LL.sogut, 'Söğüt', 349.8, 356.6, { side: 'right' });
    K.R(LL.sogut, LL.konst, 350.2, 356.6, { bend: 0.18, dur: 1.4 });
    T(W / 2, H * 0.14, 'FRONTIER TOWN → CITY OF THE ROMAN EMPERORS', 351.2, 356.4, { size: 32 });
    [[[33.5, 41.6], 354.2], [[24.5, 43.5], 354.4], [[33.0, 37.6], 354.6]].forEach(([ll, t0]) => K.R(LL.konst, ll, t0, 357.0, { color: COL.ottoman, dash: [1, 0], width: 6, dur: 0.9, bend: 0.1 }));
  }
  return { cin: Math.max(cA, ghA), dim: fA, nomap: hA };
}
