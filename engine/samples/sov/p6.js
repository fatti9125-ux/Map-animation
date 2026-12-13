// Part 6 (7:53–9:57): Berlin — 16 April (Seelow, the forces), the defenders, encircled 25 April, Torgau on the Elbe, Germany cut in two,
// 30 April (the bunker), the Reichstag (and the staged photo), 2 / 8 / 9 May, the civilian cost → recap (answers 01–05) → the cost.
import { clamp, lerp, ease, env, popIn, pulse } from '../../src/atlas.js';

export const T0 = 472.8, T1 = 597.0;
export const IMG = ['g_1945_04_16', 'g_Seelow', 'g_Berlin', 'g_Berlin_Soviet_Soldiers', 'g_Berlin_Soviet_Tanks', 'g_Berlin_Soviet_Artillery', 'Soviet_IS2', 'Soviet_Infantry',
  'Katyusha_Truck', 'Soviet_Field_Gun', 'x_Soviet_Mortar_Map_Token', 'g_Berlin_Defenders', 'German_Infantry', 'x_Berlin_Police_Constable', 'x_Berlin_Police_Label',
  'Late_War_Youth_Auxiliary', 'g_Hitler_Youth', 'Volkssturm_Conscript', 'g_Volkssturm', 'g_Berlin_Volkssturm', 'Barricade_and_Hedgehogs', 'g_1945_04_25',
  'g_Soviet_Encirclement', 'g_Torgau', 'g_Elbe', 'Torgau_Handshake', 'American_GI', 'g_Western_Allies_Encirclement', 'g_1945_04_30', 'Berlin_Bunker_Entrance',
  'card_Adolf_Hitler', 'g_Reichstag', 'Reichstag_with_Red_Banner', 'bg_Berlin_Reichstag_1945.jpg', 'x_Reichstag_Flag_Raising_Soldiers',
  'x_Separate_Reichstag_Flag_And_Pole', 'g_Reichstag_Red_Banner', 'g_1945_05_02', 'g_Berlin_Garrison_Surrenders', 'x_German_Surrender_Group',
  'German_Prisoner_Column', 'g_1945_05_08', 'g_German_Surrender', 'g_1945_05_09', 'g_Victory_Day_USSR', 'g_May_1945', 'card_Joseph_Stalin', 'card_Georgy_Zhukov',
  'g_Berlin_Civilian_Deaths', 'x_Berlin_Civilians', 'g_Question_01', 'g_Question_02', 'g_Question_03', 'g_Answer_01_Moscow', 'g_Answer_02_Stalingrad_Kursk',
  'g_Answer_03_Industry', 'g_Answer_04_Two_Fronts', 'g_Answer_05_Surprise', 'Kremlin_Spasskaya_Tower', 'German_Tiger_I', 'Soviet_T34', 'Soviet_Factory',
  'Studebaker_US6', 'g_Eastern_Front_Deaths', 'g_Western_Allies_Arrow', 'g_Soviet_Arrow'];
export const moves = [
  { t0: 473.4, t1: 475.6, to: [13.95, 52.42, 3.3] },
  { t0: 500.4, t1: 502.4, to: [13.45, 52.48, 2.4] },
  { t0: 504.6, t1: 506.6, to: [13.1, 52.0, 3.3] },
  { t0: 510.2, t1: 512.0, to: [11.5, 51.6, 14] },
  { t0: 515.8, t1: 518.0, to: [13.37, 52.515, 0.5] },
  { t0: 526.0, t1: 528.0, to: [13.6, 52.48, 3.0] },
  { t0: 540.8, t1: 543.6, to: [26.0, 53.6, 34] },
  { t0: 579.4, t1: 582.4, to: [31.0, 52.0, 40] },
];
export const shakes = [[476.6, 478.0, 5], [484.2, 485.8, 4]];
export const pills = [[474.3, 'APRIL 1945'], [541.0, null]];
export const sfx = [[473.6, 'wipe'], [475.2, 'stamp'], [476.4, 'draw'], [477.0, 'rumble'], [477.4, 'draw'], [477.6, 'draw'], [478.2, 'slide'], [479.2, 'pop'], [480.3, 'patter'],
  [481.4, 'pop'], [482.4, 'rumble'], [483.8, 'pop'], [484.4, 'bonk'], [486.7, 'slide'], [488.8, 'pop'], [489.5, 'patter'], [492.1, 'pop'], [493.3, 'pop'], [495.1, 'pop'],
  [496.4, 'pop'], [498.3, 'drop'], [500.6, 'wipe'], [501.0, 'stamp'], [502.6, 'draw'], [504.4, 'wipe'], [506.2, 'draw'], [506.4, 'draw'], [507.7, 'ding'], [508.6, 'pop'],
  [510.5, 'stamp'], [512.2, 'stamp'], [513.4, 'drop'], [515.0, 'pop'], [516.2, 'wipe'], [517.6, 'draw'], [518.9, 'pop'], [519.8, 'wipe'], [521.2, 'pop'], [522.6, 'stamp'],
  [526.2, 'stamp'], [527.4, 'pop'], [529.3, 'stamp'], [530.4, 'ding'], [531.6, 'pop'], [533.0, 'tick'], [534.4, 'ding'], [535.4, 'slide'], [538.0, 'pop'], [541.0, 'wipe'],
  [541.6, 'draw'], [543.2, 'pop'], [545.1, 'pop'], [548.0, 'pop'], [553.7, 'pop'], [557.9, 'stamp'], [560.6, 'pop'], [563.6, 'pop'], [568.1, 'slide'], [569.6, 'pop'],
  [573.8, 'pop'], [578.4, 'slide'], [580.0, 'wipe'], [584.5, 'pop'], [588.4, 'draw'], [591.8, 'rise']];

export function draw(K, t) {
  const { ctx, W, H, U, im, PIN, F } = K;
  const S = K.S, T = K.T, P = K.P, I = K.I;
  let cin = 0, dim = 0;

  // ---------------- Berlin: 16 April, the final attack
  if (t > 472.8 && t < 479.0) {
    K.date(im.g_1945_04_16, 475.1, 478.6);
    const [bx, by] = P(PIN.Berlin, 'Berlin', 473.6, 478.8, { star: true, side: 'left', flag: F.de });
    K.G(im.g_Berlin, bx - 40 * U, by - 110 * U, 170, 474.3, 476.4, { name: 'berlin' });
    K.RT('14_Seelow_Approach', 476.4, 478.8, { dur: 1.0, width: 12 });
    K.RT('14_Berlin_North_Envelopment', 477.4, 478.8, { dur: 1.2, width: 11 }); K.RT('14_Berlin_South_Envelopment', 477.6, 478.8, { dur: 1.2, width: 11 });
    { const [x, y] = S(PIN.Seelow); K.G(im.g_Seelow, x + 30 * U, y - 70 * U, 280, 476.6, 478.8, { name: 'seelow' }); }
    K.D('zhukov', W * 0.84, H * 0.26, 476.8, 478.8, { s: 58 }); K.D('konev', W * 0.84, H * 0.76, 477.2, 478.8, { s: 58 });
  }
  // the Soviet forces
  const fa = env(t, 478.0, 486.6, 0.4, 0.5); K.dim(0.86 * fa); dim = Math.max(dim, fa);
  if (fa > 0) {
    K.flag(F.su, W / 2, H * 0.1, 52, 478.2, 486.6);
    K.form(im.Soviet_Infantry, W * 0.18, H * 0.6, 70, 3, 5, 479.1, 486.6, { flip: true, march: 1 });
    K.G(im.g_Berlin_Soviet_Soldiers, W * 0.18, H * 0.8, 520, 479.6, 486.6, { name: 'soldiers' });
    K.form(im.Soviet_IS2, W * 0.5, H * 0.6, 50, 3, 4, 481.4, 486.6, { flip: true });
    K.G(im.g_Berlin_Soviet_Tanks, W * 0.5, H * 0.8, 520, 481.8, 486.6, { name: 'tanks' });
    I(im.Katyusha_Truck, W * 0.76, H * 0.5, 110, 483.7, 486.6, { k: 1, flip: true }); I(im.Soviet_Field_Gun, W * 0.89, H * 0.5, 100, 483.9, 486.6, { k: 1, flip: true });
    I(im.x_Soviet_Mortar_Map_Token, W * 0.82, H * 0.66, 120, 484.1, 486.6, { k: 1 });
    K.G(im.g_Berlin_Soviet_Artillery, W * 0.82, H * 0.8, 520, 484.2, 486.6, { name: 'guns' });
  }
  // the defenders
  const da = env(t, 486.4, 500.6, 0.45, 0.5); K.dim(0.86 * da); dim = Math.max(dim, da);
  if (da > 0) {
    K.flag(F.de, W / 2, H * 0.08, 50, 486.6, 500.6);
    K.G(im.g_Berlin_Defenders, W * 0.17, H * 0.2, 500, 488.7, 500.6, { name: 'defenders' });
    K.A(im.German_Infantry, W * 0.17, H * 0.62, 170, 4, 488.9, 500.6, { k: 1 });
    I(im.x_Berlin_Police_Constable, W * 0.4, H * 0.68, 320, 492.1, 500.6, { k: 1 });
    K.G(im.x_Berlin_Police_Label, W * 0.4, H * 0.76, 270, 492.3, 500.6, { name: 'police' });
    I(im.Late_War_Youth_Auxiliary, W * 0.6, H * 0.68, 300, 493.3, 500.6, { k: 1 });
    K.G(im.g_Hitler_Youth, W * 0.6, H * 0.76, 250, 493.6, 500.6, { name: 'hj' });
    I(im.Volkssturm_Conscript, W * 0.82, H * 0.68, 320, 496.4, 500.6, { k: 1 });
    K.G(im.g_Volkssturm, W * 0.82, H * 0.76, 230, 496.6, 500.6, { name: 'volkssturm' });
    K.G(im.g_Berlin_Volkssturm, W * 0.71, H * 0.2, 500, 495.6, 500.6, { name: 'volkssturm 40k' });
    I(im.Barricade_and_Hedgehogs, W * 0.5, H * 0.99, 150, 498.3, 500.6, { k: 1 });
    T(W * 0.5, H * 0.88, 'A LAST-DITCH MILITIA', 497.9, 500.6, { kind: 'yellow', size: 26 });
  }
  // 25 April: Berlin surrounded
  if (t > 500.2 && t < 505.4) {
    K.date(im.g_1945_04_25, 501.0, 512.0);
    const [bx, by] = P(PIN.Berlin, 'Berlin', 500.4, 505.2, { star: true, side: 'left', flag: F.de });
    K.RT('14_Berlin_North_Envelopment', 500.2, 505.2, { dur: 0.1, width: 11 }); K.RT('14_Berlin_South_Envelopment', 500.2, 505.2, { dur: 0.1, width: 11 });
    K.RT('14_Berlin_Encirclement', 502.6, 505.2, { dur: 1.2, width: 7 });
    K.G(im.g_Soviet_Encirclement, bx, by, 300, 502.8, 505.2, { kind: 'el', name: 'ring', alpha: 0.9 });
    T(W / 2, H * 0.12, 'BERLIN IS SURROUNDED', 502.9, 505.2, { kind: 'yellow', size: 32, flag: F.su });
  }
  // the same day: Torgau on the Elbe
  if (t > 504.4 && t < 512.4) {
    K.river('14:Elbe', env(t, 505.0, 512.2, 0.4, 0.8) * 0.8);
    K.RT('14_Americans_Torgau', 506.2, 512.2, { dur: 1.2, width: 11 }); K.RT('14_Soviets_Torgau', 506.4, 512.2, { dur: 1.2, width: 11 });
    const [tx, ty] = P(PIN.Torgau, 'Torgau', 506.0, 512.2, { side: 'below' });
    K.G(im.g_Elbe, ...S([12.35, 51.25]), 150, 507.0, 512.2, { name: 'elbe' });
    I(im.Torgau_Handshake, tx, ty - 34 * U, 220, 507.7, 512.2, { k: 1 });
    { const [x, y] = S([11.85, 51.75]); I(im.American_GI, x, y, 110, 506.4, 510.4, { k: 1 }); K.flag(F.us, x, y - 150 * U, 34, 506.5, 510.4); }
    { const [x, y] = S([14.05, 51.8]); I(im.Soviet_Infantry, x, y, 110, 506.6, 510.4, { k: 1, flip: true }); K.flag(F.su, x, y - 150 * U, 34, 506.7, 510.4); }
    K.G(im.g_Torgau, W / 2, H * 0.12, 560, 508.6, 510.6, { name: 'torgau' });
  }
  // Germany is cut in two
  if (t > 510.0 && t < 516.4) {
    K.L([10.0, 53.4], 'NORTH', 511.0, 516.0, { size: 30 }); K.L([10.6, 48.6], 'SOUTH', 511.2, 516.0, { size: 30 });
    { const [x0, y0] = S([6.2, 51.6]), [x1, y1] = S([16.8, 51.6]); const u = clamp((t - 510.6) / 0.8); if (u > 0) { ctx.save(); ctx.globalAlpha = env(t, 510.6, 516.0, 0.1, 0.4); ctx.setLineDash([18 * U, 12 * U]);
      ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 6 * U; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, u), lerp(y0, y1, u)); ctx.stroke(); ctx.restore(); } }
    K.G(im.g_Western_Allies_Encirclement, ...S([7.8, 51.45]), 190, 511.4, 516.0, { kind: 'el', name: 'ruhr', alpha: 0.9 });
    { const [x, y] = S([7.8, 50.6]); T(x, y + 40 * U, 'RUHR POCKET', 511.6, 516.0, { size: 20 }); }
    T(W / 2, H * 0.12, 'GERMANY IS CUT IN TWO', 510.5, 516.0, { kind: 'yellow', size: 34, flag: F.de });
    P(PIN.Torgau, 'Torgau', 510.0, 516.0, { side: 'right' });
  }
  // 30 April: the bunker
  const ba = env(t, 512.0, 516.6, 0.4, 0.5); K.dim(0.88 * ba); dim = Math.max(dim, ba);
  if (ba > 0) {
    K.G(im.g_1945_04_30, W / 2, H * 0.1, 420, 512.2, 516.6, { name: '30 april' });
    I(im.Berlin_Bunker_Entrance, W * 0.38, H * 0.86, 460, 513.4, 516.6, { k: 1 });
    T(W * 0.38, H * 0.92, 'THE BUNKER UNDER BERLIN', 513.6, 516.6, { kind: 'dark', size: 26 });
    K.card(im.card_Adolf_Hitler, 514.8, 516.6, { x: W * 0.62, y: 250 });
  }
  // the Reichstag
  if (t > 515.6 && t < 520.4) {
    K.RT('15_Central_Berlin_Story_Cue', 517.6, 520.2, { dur: 1.2, width: 12 });
    const [rx, ry] = P(PIN.Reichstag, '', 517.0, 520.2, { star: true });
    K.G(im.g_Reichstag, rx + 40 * U, ry + 90 * U, 240, 517.4, 520.2, { name: 'reichstag' });
    I(im.Reichstag_with_Red_Banner, rx, ry - 30 * U, 190, 518.9, 520.2, { k: 1 });
    T(W / 2, H * 0.12, 'THAT EVENING: SOVIET SOLDIERS BREAK IN', 517.6, 520.2, { size: 30, flag: F.su });
  }
  { const a = K.full(im['bg_Berlin_Reichstag_1945.jpg'], 519.8, 526.4, { fi: 0.5, fo: 0.5, push: 0.02, fy: 0.4 }); cin = Math.max(cin, a);
    if (a > 0) {
      // the famous photo, re-staged: the soldiers on the roof, the separate flag raised on its pole
      I(im.x_Reichstag_Flag_Raising_Soldiers, W * 0.3, H * 0.98, 640, 520.2, 526.4, { k: 1, pop: false });
      { const u = ease(clamp((t - 521.2) / 1.2)), img = im.x_Separate_Reichstag_Flag_And_Pole; if (img) { const h = 520 * U, w = h * img.width / img.height;
        ctx.save(); ctx.globalAlpha = a * clamp((t - 521.0) / 0.3); ctx.translate(W * 0.58, H * 0.9); ctx.rotate(lerp(-0.5, 0.06, u)); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.drawImage(img, -w * 0.2, -h, w, h); ctx.restore(); } }
      K.G(im.g_Reichstag_Red_Banner, W * 0.74, H * 0.12, 560, 520.4, 526.4, { name: 'red banner' });
      T(W * 0.72, H * 0.8, 'THE FAMOUS PHOTO WAS STAGED LATER', 522.6, 526.4, { kind: 'yellow', size: 28 });
      T(W * 0.72, H * 0.88, 'AFTER THE BUILDING WAS TAKEN', 523.6, 526.4, { kind: 'dark', size: 26 }); } }

  // ---------------- surrenders: 2 May, 8 May, 9 May
  if (t > 525.6 && t < 536.0) {
    K.date(im.g_1945_05_02, 526.2, 529.0); K.date(im.g_1945_05_08, 529.2, 531.4); K.date(im.g_1945_05_09, 531.5, 535.8);
    const [bx, by] = P(PIN.Berlin, 'Berlin', 526.4, 535.8, { star: true, side: 'left', flag: F.su });
    K.G(im.g_Berlin_Garrison_Surrenders, W / 2, H * 0.12, 720, 527.4, 529.2, { name: 'garrison' });
    I(im.x_German_Surrender_Group, bx + 230 * U, by + 230 * U, 220, 527.4, 535.8, { k: 1 });
    { const u = (t - 527.8) / 8; K.A(im.German_Prisoner_Column, lerp(bx - 60 * U, bx - 360 * U, u), by + 250 * U, 90, 4, 527.8, 535.8, { k: 1, march: 1, flip: true }); }
    K.G(im.g_German_Surrender, W / 2, H * 0.12, 600, 529.3, 531.4, { name: 'germany surrenders' });
    K.G(im.g_Victory_Day_USSR, W / 2, H * 0.12, 700, 531.6, 535.8, { name: 'victory day' });
    // the time difference
    K.N(W * 0.76, H * 0.34, '23:01 · 8 MAY', 532.6, 535.8, { size: 40, caption: '' });
    T(W * 0.76, H * 0.26, 'BERLIN', 532.6, 535.8, { size: 22, flag: F.de });
    K.N(W * 0.76, H * 0.56, '01:01 · 9 MAY', 533.4, 535.8, { size: 40, caption: '' });
    T(W * 0.76, H * 0.48, 'MOSCOW', 533.4, 535.8, { size: 22, flag: F.su });
  }
  K.card(im.card_Joseph_Stalin, 531.8, 535.6, { x: 40 * U });
  // the civilians of Berlin
  const ca = env(t, 535.2, 541.2, 0.5, 0.5); K.dim(0.86 * ca); dim = Math.max(dim, ca);
  if (ca > 0) {
    I(im.x_Berlin_Civilians, W * 0.3, H * 0.97, 680, 535.4, 541.2, { k: 1, pop: false });
    K.G(im.g_Berlin_Civilian_Deaths, W * 0.68, H * 0.45, 700, 537.6, 541.2, { name: 'civilians' });
    K.G(im.g_May_1945, W * 0.68, H * 0.22, 300, 535.6, 541.2, { name: 'may 1945' });
  }

  // ---------------- recap: Moscow → Berlin
  if (t > 540.6 && t < 545.6) {
    const [mx, my] = P(PIN.Moscow, 'Moscow', 541.4, 545.4, { star: true, side: 'right', flag: F.su });
    const [bx, by] = P(PIN.Berlin, 'Berlin', 541.6, 545.4, { star: true, side: 'left', flag: F.de });
    K.Q(PIN.Moscow, PIN.Berlin, 541.8, 545.4, { dur: 1.6, width: 12, bend: -0.12 });
    I(im.Kremlin_Spasskaya_Tower, mx, my + 130 * U, 110, 541.6, 545.4);
    K.coin(W / 2, H * 0.14, 64, 543.2, 545.4);
    T(W / 2, H * 0.86, 'HOW DID AN ARMY THAT ALMOST LOST MOSCOW END UP IN BERLIN?', 542.0, 545.4, { kind: 'yellow', size: 28 });
  }
  // answers 01–03
  const r1 = env(t, 544.8, 568.0, 0.45, 0.5); K.dim(0.86 * r1); dim = Math.max(dim, r1);
  if (r1 > 0) {
    K.G(im.g_Question_01, W / 2, H * 0.13, 620, 544.9, 568.0, { name: 'q1' });
    [[im.g_Answer_01_Moscow, 545.1, [im.Kremlin_Spasskaya_Tower]], [im.g_Answer_02_Stalingrad_Kursk, 553.7, [im.German_Tiger_I, im.Soviet_T34]], [im.g_Answer_03_Industry, 560.6, [im.Soviet_Factory, im.Studebaker_US6]]].forEach(([card, t0, imgs], i) => {
      const y = H * (0.38 + i * 0.22);
      K.coin(W * 0.12, y, 46, t0, 568.0, { text: String(i + 1) });
      K.G(card, W * 0.48, y, 760, t0 + 0.1, 568.0, { name: 'answer ' + i });
      K.item(W * 0.84, y, 120, imgs, t0 + 0.4, 568.0); });
    T(W / 2, H * 0.97 - 20 * U, 'AFTER KURSK, GERMANY COULD ONLY DEFEND', 557.9, 560.4, { kind: 'dark', size: 24 });
  }
  // why couldn't Germany stop it? answers 04–05
  const r2 = env(t, 567.8, 578.6, 0.4, 0.5); K.dim(0.86 * r2); dim = Math.max(dim, r2);
  if (r2 > 0) {
    K.G(im.g_Question_02, W / 2, H * 0.14, 620, 568.1, 578.6, { name: 'q2' });
    K.coin(W * 0.12, H * 0.44, 46, 569.6, 578.6, { text: '4' }); K.G(im.g_Answer_04_Two_Fronts, W * 0.48, H * 0.44, 760, 569.7, 578.6, { name: 'a4' });
    { const a = env(t, 570.0, 578.6, 0.3, 0.5); if (a > 0) { [[im.g_Western_Allies_Arrow, W * 0.8, 1], [im.g_Soviet_Arrow, W * 0.9, -1]].forEach(([img, x, sx]) => { const w = 110 * U, h = w * img.height / img.width;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, H * 0.44); ctx.scale(sx, 1); ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore(); }); } }
    K.flag(F.de, W * 0.85, H * 0.34, 34, 570.2, 578.6);
    K.coin(W * 0.12, H * 0.7, 46, 573.8, 578.6, { text: '5' }); K.G(im.g_Answer_05_Surprise, W * 0.48, H * 0.7, 760, 573.9, 578.6, { name: 'a5' });
    K.D('rokossovsky', W * 0.85, H * 0.7, 574.4, 578.6, { s: 62 });
  }
  // what did it cost?
  const r3 = env(t, 578.2, 581.0, 0.4, 0.6); K.dim(0.86 * r3); dim = Math.max(dim, r3);
  if (r3 > 0) K.G(im.g_Question_03, W / 2, H * 0.45, 700, 578.4, 581.0, { name: 'q3' });
  if (t > 580.0) {
    K.L([33.0, 50.6], 'EASTERN FRONT', 580.4, 588.2, { size: 46 });
    K.G(im.g_Eastern_Front_Deaths, W / 2, H * 0.2, 700, 584.5, 588.2, { name: 'deaths' });
    // the road from Moscow to Berlin
    P(PIN.Moscow, 'Moscow', 588.4, 597, { star: true, side: 'right', flag: F.su });
    P(PIN.Berlin, 'Berlin', 588.6, 597, { star: true, side: 'left', flag: F.de });
    P(PIN.Stalingrad, 'Stalingrad', 588.9, 597, { side: 'below' });
    K.RT('01_Volga_to_Berlin_Story_Cue', 589.0, 597, { dur: 1.6, width: 10, color: '#ff4b3e' });
    K.Q(PIN.Moscow, PIN.Berlin, 588.6, 597, { dur: 1.8, width: 12, bend: -0.12 });
    K.big('THE DEADLIEST ROAD IN HUMAN HISTORY', H * 0.16, 591.8, 597, { size: 60 });
  }
  return { cin, dim };
}
