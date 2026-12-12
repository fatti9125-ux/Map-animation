// Part 3 (5:56–8:56): the Sultan's own army (devshirme, Janissaries) → Selim I: Chaldiran, Marj Dabiq, Cairo, the holy cities →
// 1520 → Suleiman: Belgrade, Mohács, Hungary split, Vienna 1529.
import { clamp, lerp, ease, env, popIn, COL, mapLabel, tag, diamond, icon, ring, pulse, dotRings, badge, route, pin, sprite, bigLine } from '../../src/atlas.js';

export const T0 = 355, T1 = 537;
export const IMG = ['Balkan_Mother', 'Balkan_Boy', 'Janissary', 'Ottoman_Light_Cavalry', 'Blank_Brass_Medallion', 'Selim_I', 'Shah_Ismail_I', 'Safavid_Cavalry',
  'Safavid_Map_Standard_Symbolic', 'Orban_Bombard', 'Mamluk_Cavalry', 'Mamluk_Map_Standard_Symbolic', 'Cairo_Citadel', 'Mecca_Kaaba', 'Medina_Period_Mosque',
  'Holy_City_Gold_Pin', 'Question_Medallion', 'Three_Continent_Medallion', 'Suleiman_I', 'Belgrade_Fortress', 'Louis_II', 'Hungarian_Royal_Host_Symbolic',
  'Broken_Crown', 'Vienna_Walled_City', 'Habsburg_Map_Standard_Symbolic', 'Mehmed_II', 'Infantry_Clash_Emblem', 'Collapsed_Formation_Mark', 'Bombard_Muzzle_Flash',
  'Ottoman_Imperial_Map_Standard_Symbolic', 'Crusader_Knight', 'Siege_Dust_Puff'];
export const moves = [
  { t0: 366.8, t1: 369.6, to: [24.2, 42.6, 11.5] },
  { t0: 401.6, t1: 405.4, to: [37.0, 33.5, 38] },
  { t0: 413.4, t1: 416.4, to: [45.0, 37.2, 22] },
  { t0: 420.9, t1: 423.6, to: [43.4, 39.0, 8.5] },
  { t0: 430.6, t1: 434.0, to: [37.0, 27.0, 30] },
  { t0: 438.9, t1: 441.6, to: [37.0, 35.7, 9] },
  { t0: 444.5, t1: 447.2, to: [31.9, 30.5, 8] },
  { t0: 449.9, t1: 451.8, to: [37.0, 28.6, 27] },
  { t0: 453.7, t1: 455.3, to: [39.7, 22.9, 12] },
  { t0: 470.8, t1: 474.4, to: [27.5, 34.0, 64] },
  { t0: 483.8, t1: 487.6, to: [20.0, 45.8, 11] },
  { t0: 515.8, t1: 518.0, to: [20.4, 46.6, 12.5] },
  { t0: 522.2, t1: 525.0, to: [17.0, 47.8, 6.2] },
];
export const shakes = [[429.0, 430.2, 6]];
export const pills = [[405.4, '1512'], [421.1, '23 AUG 1514'], [439.4, '24 AUG 1516'], [444.8, '22 JAN 1517'], [472.3, '1520'], [490.4, '1521'], [497.6, '29 AUG 1526'], [522.6, '1529']];
export const sfx = [[356.6, 'slide'], [358.0, 'rise'], [362.7, 'pop'], [364.6, 'pop'], [366.5, 'ding'], [367.0, 'whoosh', 1.4, 0.5], [369.8, 'type'], [370.9, 'patter'],
  [371.4, 'draw'], [373.8, 'type'], [376.1, 'stamp'], [377.5, 'slide'], [378.2, 'draw'], [380.4, 'pop'], [382.0, 'draw'], [384.4, 'drop'], [386.6, 'type'], [388.6, 'tick'],
  [389.2, 'tick'], [390.2, 'tick'], [391.3, 'slide'], [393.0, 'type'], [395.4, 'pop'], [397.1, 'scratch'], [398.4, 'pop'], [399.8, 'ding'], [401.7, 'whoosh', 1.8, 0.6],
  [404.9, 'wipe'], [406.6, 'pop'], [406.8, 'slide'], [408.6, 'type'], [411.7, 'type'], [413.5, 'whoosh', 1.2, 0.5], [416.2, 'wipe'], [418.0, 'pop'], [419.7, 'pop'],
  [421.0, 'whoosh', 1.0, 0.5], [423.4, 'pop'], [424.7, 'patter'], [425.4, 'type'], [427.6, 'pop'], [428.1, 'type'], [429.0, 'bonk'], [429.7, 'stamp'], [430.0, 'wipe'],
  [430.7, 'whoosh', 1.4, 0.6], [433.0, 'wipe'], [434.8, 'pop'], [435.7, 'pop'], [437.4, 'ding'], [437.8, 'ding'], [439.0, 'whoosh', 1.0, 0.5], [441.1, 'stamp'],
  [442.8, 'pop'], [444.6, 'whoosh', 1.0, 0.5], [446.4, 'draw'], [447.5, 'pop'], [448.8, 'drop'], [449.6, 'stamp'], [450.1, 'wipe'], [450.2, 'rise'], [454.6, 'ding'],
  [455.0, 'ding'], [456.6, 'type'], [458.9, 'type'], [461.4, 'slide'], [462.0, 'type'], [466.1, 'scratch'], [466.4, 'type'], [470.9, 'whoosh', 1.8, 0.6], [474.4, 'type'],
  [477.4, 'type'], [480.5, 'ding'], [481.4, 'pop'], [482.1, 'pop'], [482.8, 'pop'], [483.9, 'whoosh', 1.6, 0.6], [487.4, 'slide'], [487.6, 'pop'], [488.6, 'type'],
  [491.5, 'draw'], [491.9, 'drop'], [493.2, 'type'], [495.0, 'draw'], [497.3, 'wipe'], [500.9, 'pop'], [501.6, 'stamp'], [501.7, 'rumble'], [502.9, 'type'],
  [504.5, 'scratch'], [506.9, 'pop'], [509.3, 'type'], [510.6, 'scratch'], [513.4, 'drop'], [513.8, 'type'], [517.0, 'wipe'], [518.2, 'pop'], [519.0, 'pop'],
  [521.1, 'pop'], [522.3, 'whoosh', 1.2, 0.5], [524.7, 'drop'], [526.1, 'pop'], [527.3, 'patter'], [528.7, 'stamp'], [530.5, 'draw'], [532.7, 'type']];

export function draw(K, t) {
  const { ctx, W, H, U, im, LL } = K;
  const S = K.S, T = K.T, P = K.P, D = K.D, I = K.I;
  let cin = 0;

  // ---------------- the Sultan's own army
  const a1 = env(t, 358.8, 367.8, 0.8, 0.9);
  K.dim(0.78 * a1);
  if (a1 > 0) {
    const sx = W / 2, sy = H * 0.3, lx = K.VX(0.27), rx = K.VX(0.73), by = H * 0.8;
    const line = (x, y, t0, col, dash) => { const u = ease((t - t0) / 0.6); if (u <= 0) return; ctx.save(); ctx.globalAlpha = a1; ctx.strokeStyle = col; ctx.lineWidth = 4 * U; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(sx, sy + 130 * U); ctx.lineTo(lerp(sx, x, u), lerp(sy + 130 * U, y - 260 * U, u)); ctx.stroke(); ctx.restore(); };
    line(lx, by, 364.4, 'rgba(244,234,213,0.5)', [12 * U, 10 * U]); line(rx, by, 366.4, COL.teal, []);
    diamond(ctx, im.Mehmed_II, sx, sy, 110 * U, { label: 'THE SULTAN', alpha: a1 * clamp((t - 362.6) / 0.3), scale: popIn(t, 362.6), U });
    icon(ctx, im.Ottoman_Light_Cavalry, lx, by, 230 * U, { alpha: a1 * clamp((t - 364.6) / 0.3), scale: popIn(t, 364.6), grey: 0.4 });
    tag(ctx, lx, by + 50 * U, 'NOBLES & THEIR SOLDIERS', { kind: 'white', reveal: (t - 364.7) / 0.5, alpha: a1 * clamp((t - 364.7) / 0.1), U, size: 26 });
    icon(ctx, im.Janissary, rx, by, 260 * U, { alpha: a1 * clamp((t - 366.5) / 0.3), scale: popIn(t, 366.5) });
    ring(ctx, rx, by - 120 * U, 170 * U, t, 366.6, { alpha: a1, U });
    tag(ctx, rx, by + 50 * U, 'HIS OWN ARMY', { kind: 'yellow', reveal: (t - 366.6) / 0.4, alpha: a1 * clamp((t - 366.6) / 0.1), U, size: 28 });
    tag(ctx, W / 2, H * 0.1, 'HOW THE OTTOMANS BUILD THEIR POWER', { kind: 'dark', reveal: (t - 359.4) / 0.6, alpha: a1 * env(t, 359.4, 367.6, 0.1, 0.4), U, size: 28 });
  }
  // devshirme on the Balkan map
  { const [kx, ky] = S(LL.konst);
    P(LL.konst, 'Constantinople', 369.4, 377.6, { star: true, side: 'left' });
    [[[20.6, 43.9], 370.8], [[23.3, 42.7], 371.1], [[21.5, 41.6], 371.4], [[25.6, 43.2], 371.7]].forEach(([ll, t0], i) => {
      const [x, y] = S(ll);
      I(im.Balkan_Mother, x - 34 * U, y + 50 * U, 120, t0, 377.6, { flip: true });
      I(im.Balkan_Boy, x + 30 * U, y + 50 * U, 90, t0 + 0.1, 377.6);
      K.R(ll, LL.konst, t0 + 0.4, 377.6, { color: '#ecd9a8', width: 5, dash: [12, 10], dur: 1.2, bend: 0.12 * (i % 2 ? 1 : -1) });
    });
    T(W / 2, H * 0.14, '≈ 3,000 BOYS TAKEN EVERY YEAR', 369.8, 377.6, { kind: 'yellow', size: 34 });
    T(W / 2, H * 0.22, 'CHRISTIAN FAMILIES IN THE BALKANS · AGED 8 – 20', 371.0, 377.6, { size: 28 });
    const dv = env(t, 376.0, 377.8, 0.3, 0.6); if (dv > 0) bigLine(ctx, W, H * 0.78, 'DEVSHIRME', dv, U, { size: 76 });
  }
  // the pipeline
  const a2 = env(t, 377.3, 391.4, 0.6, 0.6);
  K.dim(0.8 * a2);
  if (a2 > 0) {
    const bx = K.VX(0.16), mx = K.VX(0.44), ox = K.VX(0.78), oy = H * 0.3, jy = H * 0.78;
    const arrow = (x0, y0, x1, y1, t0) => route(ctx, [x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1], (t - t0) / 0.6, { color: COL.teal, width: 6, dash: [1, 0], alpha: a2, U });
    icon(ctx, im.Balkan_Boy, bx, H * 0.66, 230 * U, { alpha: a2, scale: popIn(t, 377.5) });
    arrow(bx + 90 * U, H * 0.55, mx - 170 * U, H * 0.52, 377.8);
    tag(ctx, mx, H * 0.52, 'CONVERTED TO ISLAM · TRAINED', { kind: 'white', reveal: (t - 378.1) / 0.6, alpha: a2 * clamp((t - 378.1) / 0.1), U, size: 28 });
    arrow(mx + 60 * U, H * 0.47, ox - 120 * U, oy + 20 * U, 380.2);
    sprite(ctx, im.Blank_Brass_Medallion, ox, oy - 40 * U, 150 * U, { alpha: a2 * clamp((t - 380.4) / 0.3), scale: popIn(t, 380.4) });
    tag(ctx, ox, oy + 60 * U, 'THE BEST: OFFICIALS', { kind: 'white', reveal: (t - 380.4) / 0.5, alpha: a2 * clamp((t - 380.4) / 0.1), U, size: 28 });
    arrow(mx + 60 * U, H * 0.57, ox - 160 * U, jy - 80 * U, 381.8);
    icon(ctx, im.Janissary, ox, jy + 60 * U, 290 * U, { alpha: a2 * clamp((t - 382.0) / 0.3), scale: popIn(t, 382.0) });
    tag(ctx, ox + 30 * U, jy + 110 * U, 'MANY: JANISSARIES', { kind: 'yellow', reveal: (t - 384.3) / 0.5, alpha: a2 * clamp((t - 384.3) / 0.1), U, size: 30 });
    tag(ctx, K.VX(0.42), H * 0.76, 'BELONG TO THE SULTAN ALONE', { kind: 'white', reveal: (t - 386.4) / 0.6, alpha: a2 * clamp((t - 386.4) / 0.1), U, size: 28 });
    ['PAID', 'TRAINED', 'ARMED WITH GUNS'].forEach((w, i) => tag(ctx, K.VX(0.3) + i * 190 * U + (i === 2 ? 60 * U : 0), H * 0.86, w, { kind: 'dark', reveal: (t - [388.6, 389.2, 389.7][i]) / 0.3, alpha: a2 * clamp((t - [388.6, 389.2, 389.7][i]) / 0.1), U, size: 26 }));
  }
  // two sides of the system
  const a3 = env(t, 391.1, 401.6, 0.6, 0.8);
  K.dim(0.8 * a3);
  if (a3 > 0) {
    tag(ctx, W / 2, H * 0.12, 'ONE OF THE MOST CONTROVERSIAL PARTS OF OTTOMAN HISTORY', { kind: 'dark', reveal: (t - 392.8) / 0.8, alpha: a3 * clamp((t - 392.8) / 0.1), U, size: 30 });
    const pane = (x, t0, col) => { const a = a3 * clamp((t - t0) / 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 380 * U, H * 0.22, 760 * U, H * 0.66, 14 * U); ctx.fill(); ctx.strokeStyle = 'rgba(54,194,180,0.6)'; ctx.lineWidth = 2 * U; ctx.stroke(); ctx.restore(); };
    pane(K.VX(0.29), 395.2, 'rgba(30,24,26,0.85)'); pane(K.VX(0.71), 398.3, 'rgba(10,34,36,0.85)');
    icon(ctx, im.Balkan_Mother, K.VX(0.29) - 70 * U, H * 0.7, 300 * U, { alpha: a3 * clamp((t - 395.3) / 0.3), grey: clamp((t - 396.8) / 0.6) * 0.8 });
    icon(ctx, im.Balkan_Boy, K.VX(0.29) + 110 * U, H * 0.7, 210 * U, { alpha: a3 * clamp((t - 395.3) / 0.3) * (1 - 0.8 * clamp((t - 396.8) / 0.8)) });
    tag(ctx, K.VX(0.29), H * 0.29, 'FOR BALKAN FAMILIES', { kind: 'white', reveal: (t - 395.3) / 0.4, alpha: a3 * clamp((t - 395.3) / 0.1), U, size: 28 });
    tag(ctx, K.VX(0.29), H * 0.79, 'LOSING THEIR SONS', { kind: 'dark', reveal: (t - 396.9) / 0.4, alpha: a3 * clamp((t - 396.9) / 0.1), U, size: 30 });
    icon(ctx, im.Janissary, K.VX(0.71), H * 0.7, 320 * U, { alpha: a3 * clamp((t - 398.4) / 0.3), scale: popIn(t, 398.4) });
    tag(ctx, K.VX(0.71), H * 0.29, 'FOR THE SULTAN', { kind: 'white', reveal: (t - 398.4) / 0.4, alpha: a3 * clamp((t - 398.4) / 0.1), U, size: 28 });
    tag(ctx, K.VX(0.71), H * 0.79, 'A LOYAL, PROFESSIONAL ARMY', { kind: 'yellow', reveal: (t - 399.6) / 0.5, alpha: a3 * clamp((t - 399.6) / 0.1), U, size: 30 });
  }

  // ---------------- Selim I
  { const [kx, ky] = S(LL.konst);
    P(LL.konst, 'Constantinople', 403.0, 413.6, { star: true, side: 'left' });
    D(im.Selim_I, kx + 230 * U, ky + 60 * U, 96, 'SELIM I', 406.5, 411.4);
    K.card(im.Selim_I, 'Selim I', 406.8, 431.0);
    T(kx + 230 * U, ky + 235 * U, 'RULES ONLY 8 YEARS', 408.5, 412.0, { kind: 'yellow', size: 28 });
    T(W / 2, H * 0.14, 'THE MAP CHANGES MORE THAN EVER BEFORE', 411.6, 414.6, { size: 32 }); }
  // Chaldiran 1514
  { const tb = [46.3, 38.1];
    K.L([53.5, 33.0], 'SAFAVIDS', 417.9, 421.4, { size: 46, spacing: 0.3, flag: im.Safavid_Map_Standard_Symbolic });
    const [ix, iy] = S(tb);
    D(im.Shah_Ismail_I, ix + 150 * U, iy - 120 * U, 92, 'SHAH ISMAIL', 419.6, 421.6);
    T(W / 2, H * 0.14, 'IN PERSIA, A NEW POWER HAS RISEN', 415.8, 419.4, { size: 30, flag: im.Safavid_Map_Standard_Symbolic });
    const [cx, cy] = S(LL.chald);
    P(LL.chald, 'Chaldiran', 423.3, 430.6, { side: 'right', dy: -20 });
    K.A(im.Safavid_Cavalry, cx + 300 * U, cy + 210 * U, 160, 3, 424.7, 430.6, { greyAt: 429.8, flip: true, gap: 0.55 });
    K.flag(im.Safavid_Map_Standard_Symbolic, cx + 300 * U, cy - 10 * U, 36, 424.7, 430.6, { pole: 0.5, greyAt: 429.8 });
    T(cx + 300 * U, cy + 255 * U, 'FAST, BRAVE CAVALRY', 425.4, 430.6, { size: 26 });
    I(im.Orban_Bombard, cx - 420 * U, cy + 200 * U, 140, 427.6, 430.6, { flip: true });
    K.A(im.Janissary, cx - 190 * U, cy + 210 * U, 160, 5, 427.9, 430.6, { gap: 0.7 });
    K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, cx - 300 * U, cy - 10 * U, 36, 427.9, 430.6, { pole: 0.5 });
    T(cx - 300 * U, cy + 255 * U, 'CANNONS & GUNS', 428.0, 430.6, { size: 26 });
    K.flash(cx - 330 * U, cy + 120 * U, 429.0, 260); K.flash(cx - 160 * U, cy + 70 * U, 429.3, 160);
    K.puff(cx + 300 * U, cy + 170 * U, 429.4, 320);
    K.mark(im.Collapsed_Formation_Mark, cx + 300 * U, cy + 110 * U, 120, 429.8, 430.6);
    T(W / 2, H * 0.14, 'THE GUNS WIN', 429.7, 432.0, { kind: 'yellow', size: 38 }); }
  // Mamluks
  { K.L([37.0, 31.4], 'MAMLUK SULTANATE', 433.2, 438.8, { size: 40, spacing: 0.2, flag: im.Mamluk_Map_Standard_Symbolic });
    K.L([38.4, 33.9], 'SYRIA', 434.8, 438.8, { size: 30, flag: K.flags.sy });
    K.L([29.8, 27.4], 'EGYPT', 435.7, 438.8, { size: 30, flag: K.flags.eg });
    [[LL.mecca, 'Mecca', 437.4], [LL.medina, 'Medina', 437.8]].forEach(([ll, n, t0]) => { const [x, y] = S(ll); sprite(ctx, im.Holy_City_Gold_Pin, x - 44 * U, y - 6 * U, 54 * U, { alpha: env(t, t0, 438.8, 0.2, 0.5), scale: popIn(t, t0) }); P(ll, n, t0, 438.8, { side: 'right' }); });
    // Marj Dabiq
    const [mx, my] = S(LL.marj);
    P(LL.marj, 'Marj Dabiq', 441.2, 444.6, { side: 'right' });
    K.A(im.Mamluk_Cavalry, mx + 240 * U, my + 260 * U, 150, 3, 440.4, 444.6, { greyAt: 441.5, flip: true, gap: 0.55 });
    K.flag(im.Mamluk_Map_Standard_Symbolic, mx + 400 * U, my + 80 * U, 34, 440.4, 444.6, { pole: 0.5, greyAt: 441.5 });
    K.A(im.Janissary, mx - 200 * U, my + 260 * U, 150, 4, 440.6, 444.6, { gap: 0.7 });
    K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, mx - 70 * U, my + 80 * U, 34, 440.6, 444.6, { pole: 0.5 });
    D(im.Selim_I, mx - 300 * U, my - 60 * U, 80, 'SELIM I', 440.8, 444.6, { glowAt: [441.1, 443.6] });
    K.mark(im.Infantry_Clash_Emblem, mx + 40 * U, my + 170 * U, 100, 441.1, 442.6); K.puff(mx + 200 * U, my + 200 * U, 441.2, 300);
    K.mark(im.Collapsed_Formation_Mark, mx + 240 * U, my + 160 * U, 110, 441.6, 444.6);
    T(W / 2, H * 0.14, 'SELIM CRUSHES THE MAMLUK ARMY', 441.1, 444.6, { size: 32 });
    // Cairo
    const [rx, ry] = S(LL.ridan), [qx, qy] = S(LL.cairo);
    K.R([34.3, 31.4], LL.ridan, 446.2, 450.0, { color: COL.ottoman, dash: [1, 0], dur: 1.0, bend: 0.12 });
    K.A(im.Mamluk_Cavalry, rx + 230 * U, ry + 120 * U, 140, 3, 446.4, 449.8, { greyAt: 447.1, flip: true, gap: 0.55 });
    P(LL.cairo, 'Cairo', 447.4, 452.6, { side: 'left', dy: -135 });
    I(im.Cairo_Citadel, qx - 40 * U, qy + 110 * U, 220, 448.8, 452.6);
    T(qx - 40 * U, qy + 160 * U, 'CAIRO IS TAKEN', 449.0, 452.6, { kind: 'yellow', size: 28 });
    K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, qx + 170 * U, qy - 110 * U, 44, 449.4, 452.6, { pole: 0.6 });
    K.L([30.0, 26.4], 'EGYPT', 450.6, 453.6, { size: 34, flag: K.flags.eg }); K.L([38.6, 33.3], 'SYRIA', 450.9, 453.6, { size: 34, flag: K.flags.sy }); K.L([39.6, 24.6], 'WESTERN ARABIA', 451.4, 453.6, { size: 30 });
    T(W / 2, H * 0.14, 'NOW OTTOMAN', 452.3, 454.0, { kind: 'yellow', size: 34 });
    // holy cities
    [[LL.mecca, im.Mecca_Kaaba, 'Mecca', 454.6], [LL.medina, im.Medina_Period_Mosque, 'Medina', 455.0]].forEach(([ll, img, n, t0]) => { const [x, y] = S(ll); I(img, x - 200 * U, y + 70 * U, 180, t0, 461.4); P(ll, n, t0, 461.4, { side: 'right' }); });
    T(W / 2, H * 0.1, 'NOT "RULER" OF THE HOLY CITIES…', 456.4, 458.6, { kind: 'dark', size: 30 });
    T(W / 2, H * 0.1, 'SERVANT OF THE TWO HOLY CITIES', 458.8, 461.4, { kind: 'yellow', size: 36 }); }
  // the Caliphate story
  const a4 = env(t, 461.3, 470.9, 0.6, 0.8);
  K.dim(0.78 * a4);
  if (a4 > 0) {
    sprite(ctx, im.Question_Medallion, W / 2, H * 0.36, 230 * U, { alpha: a4, scale: popIn(t, 461.6) });
    tag(ctx, W / 2, H * 0.6, 'THE STORY: THE LAST ABBASID CALIPH HANDED THE CALIPHATE TO SELIM', { kind: 'white', reveal: (t - 462.0) / 1.0, alpha: a4 * clamp((t - 462.0) / 0.1), U, size: 28 });
    tag(ctx, W / 2, H * 0.7, 'HISTORIANS: INVENTED MUCH LATER, IN THE 1700s', { kind: 'yellow', reveal: (t - 466.2) / 0.8, alpha: a4 * clamp((t - 466.2) / 0.1), U, size: 32 });
  }
  // 1520
  { T(K.VX(0.5), H * 0.14, '≈ 3.4 MILLION km²', 474.3, 483.4, { kind: 'yellow', size: 40 });
    T(K.VX(0.5), H * 0.22, '+≈ 70% IN 8 YEARS', 477.3, 483.4, { size: 32 });
    sprite(ctx, im.Three_Continent_Medallion, K.VX(0.88), H * 0.6, 180 * U, { alpha: env(t, 480.5, 483.8, 0.3, 0.6), scale: popIn(t, 480.5) });
    [[481.4, [8, 47], 'EUROPE'], [482.1, [50, 45.5], 'ASIA'], [482.8, [14, 23.5], 'AFRICA']].forEach(([t0, ll, txt]) => K.L(ll, txt, t0, 483.8, { size: 54, spacing: 0.3 })); }

  // ---------------- Suleiman
  { const [bx, by] = S(LL.belgrade);
    K.card(im.Suleiman_I, 'Suleiman I', 487.4, 515.6);
    D(im.Suleiman_I, ...S([24.2, 46.3]), 92, 'SULEIMAN', 487.6, 494.4);
    T(...S([24.2, 46.3], 150), 'RULES 46 YEARS', 488.5, 494.4, { kind: 'yellow', size: 26 });
    K.R([22.4, 42.8], LL.belgrade, 491.4, 497.6, { color: COL.ottoman, dash: [1, 0], dur: 0.9, bend: -0.15 });
    I(im.Belgrade_Fortress, bx, by + 90 * U, 200, 491.9, 497.6);
    P(LL.belgrade, 'Belgrade', 492.1, 500.2, { side: 'right', dy: -140 });
    T(bx, by + 140 * U, 'KEY FORTRESS ON THE DANUBE', 493.2, 497.0, { size: 26 });
    K.R(LL.belgrade, [18.6, 47.0], 495.0, 497.6, { color: COL.ottoman, width: 7, dur: 1.2, bend: 0.12 });
    T(W / 2, H * 0.14, 'THE ROAD INTO CENTRAL EUROPE IS OPEN', 495.0, 497.6, { size: 32 });
    // Mohács
    const [mx, my] = S(LL.mohacs), [ux, uy] = S(LL.buda);
    T(W / 2, H * 0.14, 'THE ARMY OF HUNGARY', 500.2, 503.8, { size: 32, flag: im.Hungarian_Royal_Host_Symbolic });
    K.A(im.Crusader_Knight, mx - 280 * U, my + 230 * U, 130, 4, 500.4, 506.6, { greyAt: 504.4, gap: 0.55 });
    K.flag(im.Hungarian_Royal_Host_Symbolic, mx - 280 * U, my + 30 * U, 38, 500.4, 506.6, { pole: 0.5, greyAt: 504.4 });
    K.A(im.Janissary, mx + 250 * U, my + 230 * U, 140, 5, 500.6, 506.6, { gap: 0.7 });
    K.A(im.Ottoman_Light_Cavalry, mx + 440 * U, my + 230 * U, 130, 2, 500.8, 506.6, { flip: true, gap: 0.6 });
    K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, mx + 330 * U, my + 30 * U, 38, 500.6, 506.6, { pole: 0.5 });
    P(LL.mohacs, 'Mohács', 501.2, 512.4, { side: 'right' });
    K.mark(im.Infantry_Clash_Emblem, mx, my - 70 * U, 110, 501.6, 503.6); K.puff(mx, my + 20 * U, 501.7, 320);
    T(mx, my + 110 * U, 'WITHIN ≈ 2 HOURS', 502.8, 505.8, { kind: 'yellow', size: 28 });
    K.mark(im.Collapsed_Formation_Mark, mx - 280 * U, my + 160 * U, 110, 504.4, 506.4);
    T(W / 2, H * 0.14, 'THE HUNGARIAN LINES COLLAPSE', 504.0, 506.4, { size: 32 });
    D(im.Louis_II, mx - 300 * U, my - 100 * U, 96, 'LOUIS II', 506.8, 512.4, { greyAt: 510.6 });
    T(mx - 300 * U, my + 75 * U, 'THE YOUNG KING FLEES', 507.6, 509.4, { size: 24 });
    T(mx - 300 * U, my + 75 * U, 'DROWNS IN A MUDDY STREAM', 509.4, 512.4, { kind: 'dark', size: 24 });
    I(im.Broken_Crown, ux, uy + 190 * U, 170, 513.3, 517.0);
    K.flag(im.Hungarian_Royal_Host_Symbolic, ux + 190 * U, uy + 60 * U, 40, 512.6, 517.0, { pole: 0.6, greyAt: 513.6 });
    T(W / 2, H * 0.84, 'HUNGARY AS ONE KINGDOM: FINISHED', 513.7, 516.8, { kind: 'yellow', size: 32 });
    K.L([19.6, 46.2], 'OTTOMANS', 518.2, 523.0, { size: 30, flag: im.Ottoman_Imperial_Map_Standard_Symbolic }); K.L([17.9, 48.65], 'HABSBURGS', 519.0, 523.0, { size: 28, flag: im.Habsburg_Map_Standard_Symbolic }); K.L([24.0, 46.5], 'TRANSYLVANIA', 521.0, 523.0, { size: 26 });
    // Vienna 1529
    const [vx, vy] = S(LL.vienna);
    P(LL.vienna, 'Vienna', 524.6, 536.0, { side: 'right', dy: -180 });
    I(im.Vienna_Walled_City, vx, vy + 80 * U, 230, 524.7, 536.0);
    K.flag(im.Habsburg_Map_Standard_Symbolic, vx - 250 * U, vy - 60 * U, 44, 525.5, 536.0, { pole: 0.6 });
    T(vx + 300 * U, vy - 60 * U, 'CAPITAL OF THE HABSBURGS', 525.5, 528.4, { size: 24, align: 'left' });
    D(im.Suleiman_I, ...S([18.3, 47.25]), 86, 'SULEIMAN', 523.9, 531.4);
    K.A(im.Janissary, ...S([17.55, 47.45]), 120, 5, 526.0, 530.4, { gap: 0.7 });
    K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, ...S([17.55, 47.45], -170), 32, 526.0, 530.4, { pole: 0.4 });
    dotRings(ctx, vx, vy, 300 * U, clamp((t - 527.2) / 1.4), { rings: 3, alpha: env(t, 527.2, 530.0, 0.2, 0.6), U, color: '#e0574b', inward: true });
    T(vx, vy + 130 * U, 'VIENNA HOLDS', 528.6, 532.0, { kind: 'yellow', size: 30 });
    K.R([17.0, 47.6], [19.4, 46.2], 530.2, 534.4, { color: COL.ottoman, dash: [1, 0], dur: 1.0, bend: 0.1 });
    T(W / 2, H * 0.14, 'A WALL THEY CANNOT BREAK', 532.6, 535.8, { size: 34 }); }
  return { cin, dim: Math.max(a1, a2, a3, a4) };
}
