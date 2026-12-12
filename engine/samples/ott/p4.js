// Part 4 (8:56–12:40): Lepanto 1571 → Vienna 1683 & the winged hussars → the long retreat (1699, 1774, 1839, "sick man") →
// WWI, Gallipoli 1915, 1922–24, the Republic → why it rose, lasted and fell → its map is still with us.
import { clamp, lerp, ease, env, popIn, COL, mapLabel, tag, diamond, icon, ring, pulse, dotRings, badge, route, pin, sprite, bigLine, timeline, cinematic } from '../../src/atlas.js';

export const T0 = 534, T1 = 762;
export const IMG = ['bg_Lepanto_1571_Water.jpg', 'bg_Vienna_Kahlenberg_1683.jpg', 'bg_Gallipoli_1915_Beach.jpg',
  'Holy_League_1571_Galley', 'Ottoman_1571_Galley', 'Holy_League_Map_Standard_Symbolic', 'Galley_Splash_and_Wake', 'Naval_Arrow', 'Kara_Mustafa_Pasha',
  'Vienna_Walled_City', 'Ottoman_Field_Camp', 'Polish_Relief_Army_Map_Standard_Symbolic', 'Jan_III_Sobieski', 'Winged_Hussar', 'Karlowitz_Treaty_Scroll',
  'Habsburg_Map_Standard_Symbolic', 'Tanzimat_Reform_Ledger', 'Central_Powers_Map_Marker', 'WWI_Steam_Warship', 'Allied_Landing_Boat',
  'Allied_Landing_Force_Map_Marker', 'WWI_Ottoman_Infantry', 'Broken_Crown', 'Late_Ottoman_and_Republic_Red_Crescent_Star', 'Ankara_Assembly_Building',
  'Bayezid_I', 'Osman_I', 'Janissary', 'Orban_Bombard', 'Edirne_Town_and_Bridge', 'Byzantine_Palaiologan_Inspired_Symbolic', 'Serbian_Host_Map_Standard_Symbolic',
  'Hungarian_Royal_Host_Symbolic', 'Mamluk_Map_Standard_Symbolic', 'Mehmed_I', 'Earthquake_and_Interregnum_Fracture', 'Collapsed_Formation_Mark', 'Late_Ottoman_Cavalry',
  'Ottoman_Imperial_Map_Standard_Symbolic', 'Siege_Dust_Puff', 'Bombard_Muzzle_Flash', 'Belgrade_Fortress'];
export const moves = [
  { t0: 535.8, t1: 539.6, to: [21.0, 38.4, 9.5] },
  { t0: 547.6, t1: 550.6, to: [25.0, 41.0, 34] },
  { t0: 551.4, t1: 554.6, to: [17.6, 47.9, 8.5] },
  { t0: 577.6, t1: 580.4, to: [16.45, 48.22, 3.2] },
  { t0: 590.0, t1: 593.0, to: [18.6, 46.6, 9.5] },
  { t0: 602.0, t1: 606.0, to: [27.0, 36.0, 70] },
  { t0: 618.8, t1: 621.8, to: [20.2, 46.8, 13] },
  { t0: 630.2, t1: 633.6, to: [30.0, 40.0, 48] },
  { t0: 633.8, t1: 636.6, to: [34.0, 44.8, 22] },
  { t0: 639.4, t1: 642.6, to: [30.0, 37.5, 50] },
  { t0: 652.2, t1: 655.6, to: [34.5, 37.6, 32] },
  { t0: 658.8, t1: 661.8, to: [26.5, 40.3, 3.2] },
  { t0: 667.0, t1: 670.6, to: [34.5, 37.4, 30] },
  { t0: 678.4, t1: 681.6, to: [33.6, 39.3, 17] },
  { t0: 690.0, t1: 696.0, to: [29.0, 38.0, 44] },
  { t0: 748.0, t1: 754.0, to: [27.0, 36.0, 72] },
];
export const shakes = [[593.6, 594.8, 6]];
export const pills = [[539.0, '1571'], [555.0, 'JUL 1683'], [578.1, '12 SEP 1683'], [598.4, '25 DEC 1683'], [606.2, '1683'], [619.0, '1683 – 1699'], [621.4, '26 JAN 1699'],
  [634.0, '1774'], [639.6, '1839'], [646.6, 'MID-1800s'], [653.6, '1914'], [656.4, 'OCT 1914'], [659.6, '1915'], [667.4, 'JAN 1916'], [674.6, '1 NOV 1922'],
  [678.6, '1923'], [686.8, '1924'], [690.0, null]];
export const sfx = [[535.9, 'whoosh', 1.6, 0.6], [539.2, 'pop'], [540.4, 'draw'], [542.4, 'pop'], [543.3, 'stamp'], [545.0, 'whoosh', 1.4, 0.5], [546.6, 'type'],
  [548.0, 'whoosh', 1.4, 0.5], [549.4, 'wipe'], [550.3, 'type'], [551.6, 'whoosh', 1.2, 0.5], [555.6, 'drop'], [556.8, 'type'], [557.8, 'pop'], [557.9, 'slide'],
  [559.5, 'patter'], [562.8, 'type'], [565.6, 'type'], [567.8, 'tick'], [570.7, 'draw'], [571.0, 'pop'], [572.2, 'type'], [575.6, 'slide'], [576.6, 'pop'],
  [577.8, 'whoosh', 1.2, 0.5], [579.4, 'draw'], [580.8, 'whoosh', 1.6, 0.5], [582.1, 'type'], [583.6, 'patter'], [583.8, 'rumble'], [587.9, 'type'], [589.8, 'type'],
  [593.4, 'stamp'], [594.2, 'scratch'], [596.4, 'draw'], [597.3, 'pop'], [600.6, 'scratch'], [602.1, 'whoosh', 2.0, 0.6], [606.2, 'wipe'], [606.3, 'rise'], [608.6, 'type'],
  [610.0, 'type'], [616.9, 'type'], [619.0, 'whoosh', 1.2, 0.5], [619.2, 'type'], [622.9, 'pop'], [623.8, 'drop'], [625.8, 'wipe'], [626.6, 'pop'], [628.7, 'type'],
  [630.4, 'whoosh', 1.4, 0.5], [631.4, 'type'], [634.0, 'whoosh', 1.0, 0.5], [636.5, 'pop'], [637.5, 'wipe'], [637.9, 'type'], [639.5, 'whoosh', 1.2, 0.5],
  [641.8, 'drop'], [642.9, 'type'], [645.0, 'wipe'], [645.2, 'type'], [646.6, 'slide'], [648.6, 'type'], [649.9, 'stamp'], [652.2, 'whoosh', 1.6, 0.6],
  [653.6, 'wipe'], [654.8, 'type'], [657.2, 'drop'], [657.9, 'type'], [659.0, 'whoosh', 1.4, 0.5], [661.3, 'drop'], [662.7, 'type'], [665.4, 'whoosh', 1.4, 0.5],
  [666.1, 'type'], [667.9, 'type'], [669.6, 'ding'], [672.2, 'type'], [673.4, 'wipe'], [673.5, 'stamp'], [676.8, 'drop'], [676.9, 'type'], [678.4, 'whoosh', 1.2, 0.5],
  [679.6, 'wipe'], [680.3, 'pop'], [680.9, 'drop'], [682.6, 'pop'], [682.9, 'type'], [688.3, 'type'], [690.1, 'slide'], [690.4, 'draw'], [693.8, 'ding'],
  [695.4, 'slide'], [695.6, 'type'], [699.2, 'pop'], [700.5, 'type'], [705.0, 'pop'], [707.3, 'type'], [711.5, 'pop'], [712.4, 'type'], [720.4, 'slide'], [720.6, 'type'],
  [723.1, 'pop'], [725.5, 'scratch'], [726.5, 'scratch'], [727.2, 'scratch'], [727.9, 'scratch'], [728.9, 'pop'], [729.3, 'type'], [733.5, 'slide'], [733.7, 'type'],
  [735.8, 'pop'], [737.9, 'type'], [741.9, 'pop'], [743.1, 'type'], [746.0, 'pop'], [747.0, 'type'], [749.5, 'type'], [753.0, 'whoosh', 2.0, 0.5], [754.2, 'rise'],
  [758.4, 'pop'], [759.2, 'pop'], [759.8, 'pop']];

export function draw(K, t) {
  const { ctx, W, H, U, im, LL } = K;
  const S = K.S, T = K.T, P = K.P, D = K.D, I = K.I;
  let cin = 0, dm = 0;

  // ---------------- Lepanto 1571
  { const [lx, ly] = S([21.1, 38.25]);
    const k = ease((t - 540.4) / 2.6);
    const [hx, hy] = S([lerp(18.6, 20.7, k), lerp(37.9, 38.2, k)]), [ox, oy] = S([lerp(23.0, 21.5, k), lerp(38.55, 38.3, k)]);
    [[hx, hy, 540.2], [ox, oy, 540.4]].forEach(([x, y, t0]) => sprite(ctx, im.Galley_Splash_and_Wake, x, y + 30 * U, 60 * U, { alpha: env(t, t0, 546.0, 0.3, 0.5) * 0.9 }));
    K.A(im.Holy_League_1571_Galley, hx, hy + 40 * U, 105, 3, 540.2, 546.0, { pop: false, gap: 0.6 });
    K.A(im.Ottoman_1571_Galley, ox, oy + 40 * U, 105, 3, 540.4, 546.0, { pop: false, flip: true, greyAt: 543.6, gap: 0.6 });
    sprite(ctx, im.Naval_Arrow, ...S([19.3, 37.35]), 80 * U, { alpha: env(t, 540.6, 543.4, 0.3, 0.5) });
    K.flag(im.Holy_League_Map_Standard_Symbolic, ...S([18.4, 39.4]), 46, 542.2, 546.0, { pole: 0.5 });
    T(...S([18.4, 39.4], 105), 'THE HOLY LEAGUE', 542.3, 546.0, { size: 26 });
    T(W / 2, H * 0.14, 'AN ALLIANCE OF CHRISTIAN STATES', 540.4, 543.0, { size: 30 });
    P(LL.lepanto, 'Lepanto · Greece', 543.8, 546.0, { side: 'right', dy: -120, flag: K.flags.gr });
    K.puff(lx, ly + 20 * U, 543.4, 360); K.flash(lx - 40 * U, ly - 30 * U, 543.3, 220);
    T(W / 2, H * 0.14, 'THE OTTOMAN FLEET IS DESTROYED', 543.2, 546.0, { kind: 'yellow', size: 32 }); }
  const lA = env(t, 545.2, 549.4, 0.8, 0.9); cin = Math.max(cin, lA);
  cinematic(ctx, W, H, im['bg_Lepanto_1571_Water.jpg'], t, 545.2, lA, { push: 0.03 });
  if (lA > 0) tag(ctx, W / 2, H * 0.86, 'A HEAVY BLOW AT SEA', { kind: 'white', reveal: (t - 546.4) / 0.5, alpha: lA * clamp((t - 546.4) / 0.1), U, size: 34 });
  T(W / 2, H * 0.14, '…BUT ON LAND, THE EMPIRE IS STILL GROWING', 549.2, 552.0, { size: 32 });
  T(W / 2, H * 0.14, '150 YEARS AFTER THE FIRST SIEGE', 552.0, 555.0, { kind: 'yellow', size: 32 });

  // ---------------- Vienna 1683
  { const [vx, vy] = S(LL.vienna);
    P(LL.vienna, 'Vienna', 555.4, 577.8, { side: 'left', dy: -170, flag: im.Habsburg_Map_Standard_Symbolic });
    I(im.Vienna_Walled_City, vx, vy + 80 * U, 220, 555.6, 577.8);
    D(im.Kara_Mustafa_Pasha, ...S([19.0, 47.0]), 92, 'KARA MUSTAFA', 557.8, 570.2);
    K.card(im.Kara_Mustafa_Pasha, 'Kara Mustafa Pasha', 557.9, 575.2);
    T(...S([19.0, 47.0], 150), 'GRAND VIZIER', 556.8, 561.0, { size: 24 });
    I(im.Ottoman_Field_Camp, ...S([17.9, 47.95], 70), 170, 559.5, 593.6, { greyAt: 593.8 });
    { const [cx0, cy0] = S([17.9, 47.95]); K.flag(im.Ottoman_Imperial_Map_Standard_Symbolic, cx0 + 160 * U, cy0 - 10 * U, 34, 559.5, 593.6, { pole: 0.4, greyAt: 593.8 }); }
    // the besieging army (his papers: ≈ 170,000)
    K.A(im.Janissary, ...S([16.2, 47.3]), 120, 8, 561.2, 578.6, { gap: 0.75 });
    K.A(im.Ottoman_Light_Cavalry, ...S([17.2, 47.35]), 110, 3, 561.6, 578.6, { gap: 0.6 });
    dotRings(ctx, vx, vy, 300 * U, clamp((t - 559.5) / 1.6), { rings: 3, alpha: env(t, 559.5, 594.2, 0.2, 0.6), U, color: '#e0574b', inward: true });
    T(W / 2, H * 0.14, 'HIS OWN PAPERS: ≈ 170,000 MEN', 562.7, 567.4, { kind: 'yellow', size: 34 });
    T(W / 2, H * 0.22, 'HISTORIANS’ ESTIMATES RANGE WIDELY', 565.4, 567.4, { kind: 'dark', size: 28 });
    T(W / 2, H * 0.14, 'UNDER SIEGE FOR TWO MONTHS', 567.6, 570.2, { size: 32 });
    // the relief army from the north
    K.R([19.4, 49.9], LL.kahl, 570.7, 577.8, { color: '#ecd9a8', width: 7, dur: 1.4, bend: -0.1 });
    K.R([15.0, 49.6], LL.kahl, 571.0, 577.8, { color: '#ecd9a8', width: 7, dur: 1.4, bend: 0.1 });
    // the relief army marching in: Polish winged hussars under the Polish banner, imperial troops from the west
    { const k = 0.3 + 0.28 * ease((t - 570.9) / 6.0), [x, y] = S([lerp(19.4, LL.kahl[0], k), lerp(49.9, LL.kahl[1], k)]);
      K.A(im.Winged_Hussar, x + 60 * U, y + 120 * U, 110, 3, 570.9, 577.8, { flip: true, march: 1, pop: false, gap: 0.55 });
      K.flag(im.Polish_Relief_Army_Map_Standard_Symbolic, x + 160 * U, y - 40 * U, 34, 571.0, 577.8, { pole: 0.4 });
      const [x2, y2] = S([lerp(15.0, LL.kahl[0], k), lerp(49.6, LL.kahl[1], k)]);
      K.flag(im.Habsburg_Map_Standard_Symbolic, x2 - 40 * U, y2 + 20 * U, 34, 571.2, 577.8, { pole: 0.4 }); }
    T(W / 2, H * 0.14, 'RELIEF ARMY: ≈ 70,000 SOLDIERS', 572.1, 576.0, { kind: 'yellow', size: 32 });
    D(im.Jan_III_Sobieski, ...S([19.6, 48.85]), 80, 'JAN SOBIESKI', 576.3, 577.7);
    K.card(im.Jan_III_Sobieski, 'Jan III Sobieski', 575.5, 592.6);
    T(W / 2, H * 0.14, 'KING OF POLAND', 576.1, 577.8, { size: 30, flag: im.Polish_Relief_Army_Map_Standard_Symbolic });
    const [kx, ky] = S(LL.kahl);
    P(LL.kahl, 'Kahlenberg hills', 579.2, 581.4, { side: 'left' });
    K.R(LL.kahl, LL.vienna, 579.4, 581.4, { color: '#ecd9a8', width: 8, dur: 0.8, bend: 0.1, dash: [1, 0] });
    // breakup and retreat
    K.mark(im.Collapsed_Formation_Mark, ...S([17.9, 48.05]), 120, 594.0, 596.4);
    T(W / 2, H * 0.14, 'THE OTTOMAN ARMY BREAKS AND RUNS', 593.6, 596.6, { size: 32 });
    K.R(LL.vienna, LL.belgrade, 596.2, 602.0, { color: COL.ottoman, width: 6, dash: [12, 10], dur: 1.4, bend: 0.1 });
    P(LL.belgrade, 'Belgrade', 597.2, 602.0, { side: 'right' });
    const [bx, by] = S(LL.belgrade);
    D(im.Kara_Mustafa_Pasha, bx - 220 * U, by - 250 * U, 86, 'KARA MUSTAFA', 596.4, 602.2, { greyAt: 600.6 });
    T(bx - 220 * U, by - 85 * U, 'EXECUTED THERE', 600.5, 602.2, { kind: 'dark', size: 24 }); }
  const kA = env(t, 580.6, 593.2, 0.9, 1.0); cin = Math.max(cin, kA);
  if (kA > 0) {
    cinematic(ctx, W, H, im['bg_Vienna_Kahlenberg_1683.jpg'], t, 580.6, kA, { push: 0.02 });
    const hu = im.Winged_Hussar;
    if (hu) [[583.6, 0.78, 1.0], [584.0, 0.86, 0.8], [584.5, 0.72, 0.7], [585.2, 0.9, 0.9], [585.8, 0.8, 0.65]].forEach(([t0, yy, sc]) => {
      const u = (t - t0) / 6.5; if (u <= 0 || u >= 1) return;
      const x = lerp(-0.15, 1.2, u) * W, y = H * yy, h = 300 * U * sc; ctx.save(); ctx.globalAlpha = kA * clamp(u * 6) * clamp((1 - u) * 6); icon(ctx, hu, x, y, h, { alpha: 1 }); ctx.restore(); });
    tag(ctx, W / 2, H * 0.12, '≈ 18,000 HORSEMEN CHARGE DOWN THE SLOPES', { kind: 'white', reveal: (t - 582.1) / 0.8, alpha: kA * env(t, 582.1, 587.6, 0.1, 0.4), U, size: 32 });
    tag(ctx, W / 2, H * 0.12, 'AT THE FRONT: THE WINGED HUSSARS', { kind: 'yellow', reveal: (t - 587.7) / 0.6, alpha: kA * env(t, 587.7, 589.6, 0.1, 0.3), U, size: 34 });
    tag(ctx, W / 2, H * 0.12, 'DESCRIBED AS THE LARGEST CAVALRY CHARGE IN HISTORY', { kind: 'dark', reveal: (t - 589.7) / 0.8, alpha: kA * env(t, 589.7, 593.0, 0.1, 0.4), U, size: 30 });
    mapLabel(ctx, 'VIENNA · 12 SEPTEMBER 1683', W / 2, H * 0.9, { size: 34, spacing: 0.22, alpha: kA * env(t, 581.0, 586.0, 0.5, 0.6), U });
  }

  // ---------------- the long retreat
  T(W / 2, H * 0.14, 'HERE IS THE STRANGE PART', 604.3, 607.4, { kind: 'dark', size: 30 });
  T(W / 2, H * 0.14, 'IN 1683, THE EMPIRE IS AT ITS LARGEST', 607.6, 612.8, { size: 32 });
  T(W / 2, H * 0.22, '≈ 5.2 MILLION km²', 610.0, 618.6, { kind: 'yellow', size: 38 });
  T(W / 2, H * 0.14, '…AND THE BEGINNING OF ITS DECLINE', 613.0, 618.6, { size: 32 });
  T(W / 2, H * 0.14, 'THE WAR GOES ON FOR 16 MORE YEARS', 619.1, 622.6, { size: 30 });
  { const [qx, qy] = S(LL.karlo);
    P(LL.karlo, 'Karlowitz', 622.8, 630.4, { side: 'right' });
    I(im.Karlowitz_Treaty_Scroll, qx - 180 * U, qy + 40 * U, 190, 623.8, 630.4);
    K.flag(im.Habsburg_Map_Standard_Symbolic, ...S(LL.vienna, -20), 50, 626.4, 630.4);
    K.L([18.8, 47.6], 'HABSBURGS', 626.6, 630.4, { size: 34, flag: im.Habsburg_Map_Standard_Symbolic });
    T(W / 2, H * 0.14, 'MOST OF HUNGARY GOES TO THE HABSBURGS', 625.4, 628.6, { size: 30 });
    T(W / 2, H * 0.14, 'FIRST TIME THE OTTOMANS GIVE UP A LARGE PART', 628.6, 631.4, { kind: 'yellow', size: 30 });
    T(W / 2, H * 0.14, 'FROM HERE, THE STORY RUNS IN REVERSE', 631.4, 634.2, { kind: 'dark', size: 30 }); }
  { K.L([39.5, 48.6], 'RUSSIA', 636.4, 639.4, { size: 44, spacing: 0.3, flag: K.flags.ru });
    P(LL.crimea, 'Crimea', 637.5, 639.4, { side: 'right' });
    T(W / 2, H * 0.14, 'LONG WAR WITH RUSSIA · ANOTHER LOSING TREATY', 637.4, 639.6, { size: 30, flag: K.flags.ru });
    K.A(im.Late_Ottoman_Cavalry, ...S([29.6, 42.3]), 120, 2, 636.0, 639.4, { greyAt: 637.6, gap: 0.6 });
    const [kx, ky] = S(LL.konst);
    I(im.Tanzimat_Reform_Ledger, kx, ky + 80 * U, 170, 641.8, 646.4);
    T(kx, ky + 130 * U, 'MODERNISING REFORMS', 642.6, 646.4, { size: 26 });
    T(W / 2, H * 0.14, 'BUT THE LOSSES CONTINUE', 645.2, 647.0, { kind: 'dark', size: 32 }); }
  const sm = env(t, 646.5, 652.6, 0.6, 0.8); dm = Math.max(dm, sm);
  K.dim(0.8 * sm);
  if (sm > 0) {
    tag(ctx, W / 2, H * 0.36, 'A NICKNAME IN EUROPE', { kind: 'dark', reveal: (t - 648.4) / 0.5, alpha: sm * clamp((t - 648.4) / 0.1), U, size: 30 });
    bigLine(ctx, W, H * 0.5, '“THE SICK MAN OF EUROPE”', sm * clamp((t - 649.8) / 0.5), U, { size: 72 });
  }

  // ---------------- the end
  { const [kx, ky] = S(LL.konst);
    T(W / 2, H * 0.14, 'THE FIRST WORLD WAR BEGINS', 654.6, 656.6, { size: 32 });
    T(W / 2, H * 0.8, 'THE OTTOMANS JOIN GERMANY’S SIDE', 657.8, 659.6, { kind: 'yellow', size: 32 });
    K.flag(im.Late_Ottoman_and_Republic_Red_Crescent_Star, W / 2 - 170 * U, H * 0.63, 50, 657.0, 659.6, { pole: 0.4 });
    K.flag(K.flags.de, W / 2 + 150 * U, H * 0.63, 50, 657.3, 659.6, { pole: 0.4 });
    K.mark(im.Central_Powers_Map_Marker, W / 2, H * 0.63, 70, 657.6, 659.6);
    I(im.WWI_Steam_Warship, ...S([33.5, 43.2], 40), 120, 657.2, 660.0, { flip: true });
    // Gallipoli 1915
    const [gx, gy] = S([26.25, 40.2]);
    K.flag(K.flags.uk, ...S([25.42, 40.78]), 40, 660.6, 665.6, { pole: 0.4 });
    K.flag(K.flags.fr, ...S([25.78, 40.78]), 40, 660.9, 665.6, { pole: 0.4 });
    T(...S([25.6, 40.78], -75), 'ALLIED FORCES', 660.8, 665.6, { size: 24 });
    { const [ix, iy] = S([26.5, 40.12]);
      K.A(im.WWI_Ottoman_Infantry, ix, iy, 120, 4, 661.6, 665.6, { gap: 0.7 });
      K.flag(im.Late_Ottoman_and_Republic_Red_Crescent_Star, ix + 160 * U, iy - 40 * U, 34, 661.6, 665.6, { pole: 0.5 }); }
    [[25.65, 40.05, 661.2], [25.75, 40.3, 661.5], [25.6, 39.85, 661.8]].forEach(([lo, la, t0]) => { const k = ease((t - t0) / 1.6), [x, y] = S([lerp(lo - 0.4, lo + 0.45, k), la]); I(im.Allied_Landing_Boat, x, y + 20 * U, 90, t0, 665.6, { pop: false }); });
    P(LL.gall, 'Gallipoli', 661.8, 665.6, { side: 'right' });
    T(W / 2, H * 0.14, 'THE SAME PENINSULA WHERE THEY FIRST ENTERED EUROPE', 662.6, 665.6, { size: 30 });
    badge(ctx, ...S(LL.gall, 80), 34 * U, { text: '1354', alpha: env(t, 663.6, 665.6, 0.2, 0.4), scale: popIn(t, 663.6), U }); }
  const gA = env(t, 665.2, 671.2, 0.8, 0.9); cin = Math.max(cin, gA);
  if (gA > 0) {
    cinematic(ctx, W, H, im['bg_Gallipoli_1915_Beach.jpg'], t, 665.2, gA, { push: 0.025 });
    icon(ctx, im.WWI_Ottoman_Infantry, K.VX(0.82), H * 0.95, 380 * U, { alpha: gA * clamp((t - 669.4) / 0.4), scale: popIn(t, 669.4) });
    tag(ctx, W / 2, H * 0.12, '≈ 8 MONTHS OF FIGHTING', { kind: 'white', reveal: (t - 666.0) / 0.5, alpha: gA * env(t, 666.0, 667.8, 0.1, 0.3), U, size: 34 });
    tag(ctx, W / 2, H * 0.12, 'THE ALLIES GIVE UP AND LEAVE', { kind: 'white', reveal: (t - 667.8) / 0.5, alpha: gA * env(t, 667.8, 669.5, 0.1, 0.3), U, size: 34 });
    tag(ctx, W / 2, H * 0.12, 'ONE OF THE GREATEST OTTOMAN VICTORIES', { kind: 'yellow', reveal: (t - 669.5) / 0.6, alpha: gA * env(t, 669.5, 671.2, 0.1, 0.4), U, size: 34 });
    mapLabel(ctx, 'GALLIPOLI · 1915', W / 2, H * 0.9, { size: 36, spacing: 0.24, alpha: gA * env(t, 665.6, 669.0, 0.5, 0.6), U });
  }
  { T(W / 2, H * 0.14, 'BUT IT IS NOT ENOUGH', 671.8, 673.4, { kind: 'dark', size: 32 });
    T(W / 2, H * 0.14, 'THE WAR IS LOST', 673.4, 676.4, { kind: 'yellow', size: 36 });
    const [kx, ky] = S(LL.konst);
    I(im.Broken_Crown, kx, ky + 70 * U, 140, 676.6, 679.6);
    T(W / 2, H * 0.14, 'THE SULTANATE IS ABOLISHED', 676.6, 678.6, { size: 32 });
    // the Republic, in Ankara
    const [ax, ay] = S(LL.ankara);
    I(im.Ankara_Assembly_Building, ax, ay + 70 * U, 170, 680.8, 690.2);
    P(LL.ankara, 'Ankara', 681.2, 690.2, { side: 'right', dy: -130 });
    K.flag(im.Late_Ottoman_and_Republic_Red_Crescent_Star, ax - 200 * U, ay - 60 * U, 60, 680.2, 690.2);
    T(W / 2, H * 0.14, 'THE REPUBLIC OF TURKEY IS DECLARED', 679.7, 682.4, { size: 32, flag: im.Late_Ottoman_and_Republic_Red_Crescent_Star });
    D(im.Bayezid_I, ax + 340 * U, ay - 150 * U, 74, '1402', 682.5, 686.4, { greyAt: 682.6 });
    T(W / 2, H * 0.14, 'THE SAME CITY WHERE THE OTTOMANS NEARLY DISAPPEARED', 682.8, 686.2, { kind: 'dark', size: 30 });
    T(W / 2, H * 0.14, 'EVEN THE CALIPHATE IS ABOLISHED', 688.0, 690.2, { size: 32 }); }
  // 600 years
  const ty = env(t, 690.0, 695.6, 0.5, 0.6); dm = Math.max(dm, ty);
  K.dim(0.72 * ty);
  timeline(ctx, W, H * 0.52, 'c. 1299', '1922', (t - 690.4) / 1.8, ty, U, { label: 'MORE THAN 600 YEARS' });

  // ---------------- why it rose, lasted and fell
  const recap = (t0, t1, header, rows) => {
    const a = env(t, t0, t1, 0.5, 0.6); if (a <= 0) return a;
    tag(ctx, W / 2, H * 0.13, header, { kind: 'dark', reveal: (t - t0 - 0.2) / 0.8, alpha: a, U, size: 32 });
    rows.forEach((r, i) => {
      const y = H * 0.3 + i * H * 0.21, ra = a * clamp((t - r.t) / 0.35); if (ra <= 0) return;
      badge(ctx, K.VX(0.17), y, 46 * U, { text: String(i + 1), alpha: ra, scale: popIn(t, r.t), U });
      ctx.save(); ctx.globalAlpha = ra; ctx.font = `900 ${44 * U}px Cinzel`; ctx.letterSpacing = `${2 * U}px`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = COL.ivory;
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12 * U; ctx.fillText(r.title, K.VX(0.21), y - 18 * U); ctx.restore();
      if (r.sub) tag(ctx, K.VX(0.21), y + 38 * U, r.sub, { kind: 'white', reveal: (t - r.ts) / 0.7, alpha: ra * clamp((t - r.ts) / 0.1), U, size: 24, align: 'left' });
      if (r.draw) r.draw(K.VX(0.8), y, ra);
    });
    return a;
  };
  const flagX = (img, x, y, t0, ra) => { const a = ra * clamp((t - t0) / 0.3); if (!img || a <= 0) return; const h = 58 * U * popIn(t, t0), w = h * img.width / img.height; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(img, x - w / 2, y - h / 2, w, h); ctx.restore(); K.mark(im.Collapsed_Formation_Mark, x, y, 70, t0 + 0.3, 733.4); };
  const d1 = env(t, 695.2, 720.3, 0.6, 0.5), d2 = env(t, 720.3, 733.4, 0.4, 0.5), d3 = env(t, 733.4, 753.0, 0.4, 0.9);
  const rd = Math.max(d1, d2, d3); dm = Math.max(dm, rd);
  K.dim(0.82 * rd);
  recap(695.2, 720.3, 'HOW DID A SMALL BORDER TRIBE CONQUER THREE CONTINENTS?', [
    { t: 699.2, title: 'ITS POSITION', ts: 700.5, sub: 'FACING A WEAK BYZANTINE EMPIRE · ROOM TO GROW', draw: (x, y, a) => diamond(ctx, im.Osman_I, x, y, 74 * U, { alpha: a, U }) },
    { t: 705.0, title: 'INTO EUROPE, EARLY', ts: 707.3, sub: 'AFTER 1354: BOTH SIDES OF CONSTANTINOPLE', draw: (x, y, a) => icon(ctx, im.Edirne_Town_and_Bridge, x, y + 70 * U, 150 * U, { alpha: a }) },
    { t: 711.5, title: 'ITS ARMY', ts: 712.4, sub: 'LOYAL SOLDIERS · GUNS & CANNONS AT CHALDIRAN AND CONSTANTINOPLE', draw: (x, y, a) => { icon(ctx, im.Orban_Bombard, x - 50 * U, y + 60 * U, 100 * U, { alpha: a }); icon(ctx, im.Janissary, x + 70 * U, y + 80 * U, 170 * U, { alpha: a }); } },
  ]);
  recap(720.3, 733.4, 'WHY COULD NO ONE STOP IT FOR SO LONG?', [
    { t: 723.1, title: 'ITS RIVALS FELL ONE BY ONE', ts: 723.3, sub: 'BYZANTINES · SERBS · HUNGARY · MAMLUKS', draw: (x, y, a) => [[im.Byzantine_Palaiologan_Inspired_Symbolic, 725.5], [im.Serbian_Host_Map_Standard_Symbolic, 726.5], [im.Hungarian_Royal_Host_Symbolic, 727.2], [im.Mamluk_Map_Standard_Symbolic, 727.9]].forEach(([img, t0], i) => flagX(img, x - 150 * U + i * 100 * U, y, t0, a)) },
    { t: 728.9, title: 'IT RECOVERED', ts: 729.3, sub: 'EVEN AFTER THE DISASTER OF 1402', draw: (x, y, a) => diamond(ctx, im.Mehmed_I, x, y, 74 * U, { alpha: a, glow: env(t, 732.0, 733.4, 0.3, 0.4), U }) },
  ]);
  recap(733.4, 753.0, 'AND WHY DID IT FALL IN THE END?', [
    { t: 735.8, title: 'STRONGER ENEMIES', ts: 737.8, sub: 'AFTER 1683 · LOSSES AT THE EDGES NEVER STOPPED', draw: (x, y, a) => icon(ctx, im.Winged_Hussar, x, y + 80 * U, 170 * U, { alpha: a }) },
    { t: 741.9, title: 'LATE REFORMS', ts: 743.1, sub: 'OFTEN ONLY AFTER DEFEATS', draw: (x, y, a) => icon(ctx, im.Tanzimat_Reform_Ledger, x, y + 70 * U, 140 * U, { alpha: a }) },
    { t: 746.0, title: 'THE LOSING SIDE', ts: 746.6, sub: 'IN THE FIRST WORLD WAR', draw: (x, y, a) => { sprite(ctx, im.Late_Ottoman_and_Republic_Red_Crescent_Star, x - 60 * U, y, 54 * U, { alpha: a }); sprite(ctx, K.flags.de, x + 60 * U, y, 54 * U, { alpha: a }); } },
  ]);
  tag(ctx, W / 2, H * 0.92, 'HISTORIANS STILL ARGUE WHICH REASON MATTERED MOST', { kind: 'yellow', reveal: (t - 749.5) / 0.8, alpha: d3 * clamp((t - 749.5) / 0.1), U, size: 28 });

  // ---------------- its map is still with us
  T(W / 2, H * 0.14, 'ITS MAP IS STILL WITH US', 755.0, 761.6, { size: 34 });
  [[758.4, [12, 50.5], 'EUROPE'], [759.2, [52, 45.5], 'ASIA'], [759.8, [14, 23.5], 'AFRICA']].forEach(([t0, ll, txt]) => K.L(ll, txt, t0, 763, { size: 54, spacing: 0.3 }));
  return { cin, dim: dm };
}
