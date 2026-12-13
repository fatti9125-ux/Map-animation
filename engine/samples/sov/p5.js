// Part 5 (6:17–7:53): Operation Bagration (the bluff in the south, the real blow in Belarus, 22 June 1944, the collapse, Minsk)
// → prisoners through Moscow → Normandy: two fronts → Warsaw on the Vistula → Vistula–Oder (Warsaw, Auschwitz) → the Oder.
import { clamp, lerp, ease, env, popIn, pulse } from '../../src/atlas.js';

export const T0 = 377.4, T1 = 473.4;
export const IMG = ['g_Operation_Bagration', 'g_Army_Group_Centre', 'g_Southern_Bluff', 'g_1944_06_22', 'g_1941_06_22', 'g_Bagration_Losses', 'g_1944_07_04',
  'x_Minsk_03_July_1944', 'g_Minsk', 'x_Pocket_Collapse_Overlay', 'g_Shattered_Unit', 'g_Axis_Arrow', 'card_Konstantin_Rokossovsky', 'German_Infantry', 'Soviet_T34',
  'Soviet_Infantry', 'Soviet_IS2', 'bg_Red_Square_1944.jpg', 'g_Red_Square', 'g_Red_Square_Prisoners', 'g_1944_07_17', 'German_Prisoner_Column',
  'g_1944_06_06', 'g_D_Day', 'Allied_Landing_Craft', 'American_GI', 'card_Dwight_D_Eisenhower', 'g_Western_Allies_Arrow', 'g_Soviet_Arrow',
  'g_Western_Allies_Infantry_Unit', 'g_Western_Allies_Armour_Unit', 'g_Western_Allies_Map_Pin', 'g_Soviet_Armour_Unit', 'g_Soviet_Infantry_Unit',
  'g_Early_August_1944', 'g_Warsaw', 'g_Vistula', 'Warsaw_Ruins', 'g_Vistula_Oder', 'g_1945_01_12', 'g_1945_01_17', 'g_1945_01_27', 'g_Soviet_Map_Pin',
  'card_Ivan_Konev', 'g_Auschwitz_Liberation', 'g_Memorial_Pin', 'Auschwitz_Gatehouse_Memorial', 'x_Auschwitz_Liberation_Survivors',
  'g_Oder_Distance', 'g_Oder', 'g_Oder_to_Berlin', 'x_Oder_Berlin_Distance_Bar', 'Katyusha_Truck', 'g_Axis_Infantry_Unit'];
export const moves = [
  { t0: 377.6, t1: 380.2, to: [29.0, 52.3, 20] },
  { t0: 395.6, t1: 397.8, to: [28.6, 53.9, 13] },
  { t0: 428.6, t1: 431.2, to: [13.0, 50.6, 38] },
  { t0: 438.4, t1: 440.6, to: [21.9, 52.25, 7.0] },
  { t0: 445.8, t1: 448.2, to: [17.6, 51.55, 12.5] },
  { t0: 464.0, t1: 466.2, to: [16.6, 52.45, 8.5] },
];
export const shakes = [[408.6, 410.0, 5]];
export const pills = [[379.7, 'SUMMER 1944'], [442.8, 'AUGUST 1944'], [446.0, '1945']];
export const sfx = [[377.8, 'stamp'], [380.3, 'wipe'], [381.6, 'draw'], [384.2, 'draw'], [387.2, 'pop'], [389.9, 'type'], [390.8, 'pop'], [391.2, 'pop'], [392.9, 'draw'],
  [394.0, 'pop'], [395.8, 'wipe'], [397.0, 'pop'], [397.6, 'pop'], [399.6, 'stamp'], [401.7, 'slide'], [402.5, 'ding'], [406.3, 'draw'], [406.6, 'draw'], [406.9, 'draw'],
  [407.0, 'stamp'], [408.6, 'rumble'], [408.9, 'bonk'], [411.3, 'pop'], [412.3, 'pop'], [415.6, 'stamp'], [417.3, 'ding'], [419.8, 'wipe'], [420.9, 'pop'],
  [422.6, 'patter'], [424.8, 'type'], [428.8, 'wipe'], [431.0, 'stamp'], [433.0, 'draw'], [433.8, 'pop'], [434.3, 'patter'], [435.3, 'draw'], [435.6, 'draw'],
  [436.5, 'stamp'], [438.6, 'wipe'], [439.8, 'draw'], [441.1, 'pop'], [442.1, 'pop'], [443.5, 'stamp'], [446.4, 'stamp'], [448.5, 'draw'], [448.8, 'draw'],
  [449.2, 'rumble'], [450.9, 'type'], [453.6, 'stamp'], [455.6, 'ding'], [456.9, 'stamp'], [458.6, 'draw'], [459.0, 'rise'], [465.7, 'stamp'], [466.6, 'pop'],
  [469.0, 'draw'], [470.8, 'pop'], [471.4, 'slide']];

export function draw(K, t) {
  const { ctx, W, H, U, im, PIN, F } = K;
  const S = K.S, T = K.T, P = K.P, I = K.I;
  let cin = 0, dim = 0;

  // ---------------- Operation Bagration: the set-up
  if (t > 377.4 && t < 398.8) {
    K.G(im.g_Operation_Bagration, W / 2, H * 0.1, 560, 377.9, 381.4, { name: 'bagration title' });
    K.L([31.5, 49.9], 'UKRAINE', 381.6, 395.6, { size: 34, flag: F.su });
    T(W / 2, H * 0.1, 'MOST OF UKRAINE IS FREE', 381.6, 383.4, { size: 30, flag: F.su });
    // Army Group Centre holds Belarus
    K.RT('11_Army_Group_Centre_Arc', 384.2, 398.8, { dur: 1.2 });
    { const [x, y] = S([27.8, 54.1]); K.form(im.German_Infantry, x, y, 46, 2, 5, 384.6, 398.8, { flag: F.de }); }
    K.G(im.g_Army_Group_Centre, ...S([24.6, 53.0]), 380, 387.2, 394.6, { name: 'agc' });
    { const [x, y] = P(PIN.Minsk, '', 385.9, 398.8, { star: true }); K.G(im.g_Minsk, x + 120 * U, y + 10 * U, 150, 386.0, 398.8, { name: 'minsk' }); }
    // the trick: tank armies in plain sight in the south
    T(W / 2, H * 0.1, 'THE SOVIETS PREPARE A TRICK', 389.9, 392.8, { kind: 'yellow', size: 32 });
    { const [x, y] = S([28.9, 49.9]); K.form(im.Soviet_T34, x, y, 44, 2, 4, 390.8, 395.8, { flip: true, flag: F.su }); K.G(im.g_Soviet_Armour_Unit, x - 170 * U, y - 40 * U, 64, 391.2, 395.8, { nobox: 1 }); }
    K.RT('11_Southern_Feint', 392.9, 395.8, { dur: 1.0, width: 7 });
    K.G(im.g_Southern_Bluff, ...S([30.4, 51.0]), 230, 393.0, 395.8, { name: 'bluff' });
    // the Germans expect the next blow there
    { const a = env(t, 394.0, 395.8, 0.3, 0.4); if (a > 0) { const [x, y] = S([26.0, 50.6]); const img = im.g_Axis_Arrow, w = 220 * U * popIn(t, 394.0), h = w * img.height / img.width;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(0.35); ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore();
      T(x - 60 * U, y - 70 * U, 'GERMANS EXPECT THE BLOW HERE', 394.1, 395.8, { size: 22, flag: F.de }); } }
    // the real attack is prepared in Belarus
    { const [x, y] = S([31.9, 54.5]); K.form(im.Soviet_Infantry, x, y, 40, 2, 4, 397.0, 398.8, { flip: true, flag: F.su }); I(im.Soviet_IS2, x + 40 * U, y + 70 * U, 46, 397.6, 398.8, { flip: true }); }
  }
  K.card(im.card_Konstantin_Rokossovsky, 396.0, 400.0);
  // 22 June 1944: three years to the day
  if (t > 398.4 && t < 411.0) {
    K.date(im.g_1944_06_22, 399.5, 405.6);
    K.G(im.g_1941_06_22, W * 0.36, H * 0.1, 380, 401.7, 405.4, { name: '1941' });
    { const u = clamp((t - 402.0) / 0.6); K.arrow([[W * 0.47, H * 0.1], [W * 0.53, H * 0.1]], u, { color: '#f1c66b', width: 7, alpha: env(t, 402.0, 405.4, 0.1, 0.4) }); }
    K.G(im.g_1944_06_22, W * 0.64, H * 0.1, 380, 402.5, 405.4, { name: '1944' });
    T(W / 2, H * 0.2, 'EXACTLY THREE YEARS TO THE DAY', 402.6, 405.4, { kind: 'yellow', size: 28 });
    { const [x, y] = S([31.9, 54.5]); K.form(im.Soviet_Infantry, x - Math.max(0, t - 399.0) * 10 * U, y, 40, 2, 4, 398.4, 406.2, { flip: true, march: 1, flag: F.su }); }
    { const [x, y] = S([27.8, 54.1]); K.form(im.German_Infantry, x, y, 46, 2, 5, 398.4, 408.8, { flag: F.de }); }
    K.RT('11_Army_Group_Centre_Arc', 398.4, 408.8, { dur: 0.1 });
    P(PIN.Minsk, 'Minsk', 398.6, 411.0, { star: true, side: 'right' });
    // the blow
    ['11_Bagration_North', '11_Bagration_Centre', '11_Bagration_South'].forEach((r, i) => K.RT(r, 406.3 + i * 0.3, 411.0, { dur: 1.3, width: 12 }));
    K.G(im.g_Operation_Bagration, W / 2, H * 0.1, 560, 406.0, 408.8, { name: 'bagration' });
    { const [x, y] = S([27.4, 53.85]); K.G(im.x_Pocket_Collapse_Overlay, x, y, 420, 408.9, 411.0, { raw: 1, kind: 'el', name: 'collapse' }); K.G(im.g_Shattered_Unit, x, y, 80, 409.1, 411.0, { nobox: 1 }); }
    T(W / 2, H * 0.86, 'ARMY GROUP CENTRE COLLAPSES', 408.4, 411.0, { kind: 'yellow', size: 32, flag: F.de });
    { const [x, y] = S([30.6, 55.4]); K.D('rokossovsky', W * 0.1, H * 0.3, 400.2, 410.6, { s: 64 }); }
  }
  // losses, and Minsk freed
  if (t > 410.6 && t < 420.4) {
    K.date(im.g_1944_07_04, 411.3, 420.2);
    K.RT('11_Bagration_North', 410.6, 420.2, { dur: 0.1, width: 12 }); K.RT('11_Bagration_Centre', 410.6, 420.2, { dur: 0.1, width: 12 }); K.RT('11_Bagration_South', 410.6, 420.2, { dur: 0.1, width: 12 });
    K.G(im.g_Bagration_Losses, W * 0.72, H * 0.2, 560, 411.3, 415.6, { name: 'losses' });
    [[25.9, 54.6], [26.4, 53.2], [28.6, 53.4], [25.2, 53.8]].forEach((ll, i) => { const [x, y] = S(ll); K.G(im.g_Shattered_Unit, x, y, 60, 411.6 + i * 0.25, 415.6, { kind: 'el', name: 'shattered ' + i }); });
    const [mx, my] = P(PIN.Minsk, 'Minsk', 410.6, 420.2, { star: true, side: 'right', flag: F.su });
    pulse(ctx, mx, my, 120 * U, t, 417.3, { dur: 1.4, color: '#ff6a5a', U, lw: 5 });
    K.G(im.x_Minsk_03_July_1944, mx, my + 90 * U, 420, 416.8, 420.2, { name: 'minsk 3 july' });
    T(W / 2, H * 0.1, 'MINSK, THE CAPITAL OF BELARUS, IS FREE', 417.4, 420.2, { size: 30, flag: F.su });
    K.A(im.Soviet_Infantry, mx - 230 * U, my - 40 * U, 60, 4, 416.8, 420.2, { flip: true, march: 1 });
  }
  // two weeks later: 57,000 prisoners through Moscow
  { const a = K.full(im['bg_Red_Square_1944.jpg'], 419.8, 428.8, { fi: 0.5, fo: 0.5, push: 0.015 }); cin = Math.max(cin, a);
    if (a > 0) {
      K.G(im.g_1944_07_17, W / 2, H * 0.08, 380, 420.0, 428.8, { name: '17 july' });
      K.G(im.g_Red_Square_Prisoners, W * 0.74, H * 0.3, 560, 420.9, 428.8, { name: 'prisoners' });
      K.G(im.g_Red_Square, W * 0.2, H * 0.2, 330, 420.3, 428.8, { name: 'red square' });
      { const u = (t - 420.6) / 8.2; K.A(im.German_Prisoner_Column, lerp(W * 0.98, W * 0.1, u), H * 0.98, 230, 4, 420.6, 428.8, { k: 1, march: 1, flip: true, gap: 0.8 }); }
      T(W / 2, H * 0.62, 'THE CITY THE GERMAN ARMY TRIED TO REACH IN 1941', 424.8, 428.6, { kind: 'yellow', size: 30 }); } }

  // ---------------- a second problem: Normandy, two fronts
  if (t > 428.4 && t < 439.0) {
    K.date(im.g_1944_06_06, 431.0, 435.2);
    K.L([10.4, 51.0], 'GERMANY', 429.0, 438.8, { size: 40, flag: F.de });
    const [nx, ny] = P(PIN.Normandy, 'Normandy', 431.4, 438.8, { side: 'left' });
    K.G(im.g_D_Day, nx + 40 * U, ny - 110 * U, 440, 431.6, 435.2, { name: 'd-day' });
    K.RT('12_Allies_From_Normandy', 433.0, 438.8, { dur: 1.2, width: 11 });
    I(im.Allied_Landing_Craft, nx - 30 * U, ny - 20 * U, 56, 432.0, 438.8, { k: 1.2 });
    I(im.American_GI, nx + 90 * U, ny + 90 * U, 100, 433.8, 438.8, { k: 1.2 });
    K.G(im.g_Western_Allies_Map_Pin, nx + 150 * U, ny + 40 * U, 50, 433.9, 438.8, { kind: 'el', name: 'wa pin' });
    K.G(im.g_Western_Allies_Infantry_Unit, nx + 30 * U, ny + 170 * U, 96, 434.0, 438.8, { nobox: 1 }); K.G(im.g_Western_Allies_Armour_Unit, nx + 150 * U, ny + 170 * U, 96, 434.2, 438.8, { nobox: 1 });
    K.FLL(F.us, [-0.2, 47.4], 432.2, 438.8, { h: 40 }); K.FLL(F.uk, [-1.6, 53.4], 432.4, 438.8, { h: 40 });
    K.D('eisenhower', W * 0.25, H * 0.2, 433.4, 438.6, { s: 62 });
    // squeezed from both sides
    { const [x, y] = S([5.4, 50.5]); K.G(im.g_Western_Allies_Arrow, x, y, 240, 435.3, 438.8, { name: 'west arrow' }); }
    { const a = env(t, 435.6, 438.8, 0.3, 0.5); if (a > 0) { const [x, y] = S([20.5, 51.2]); const img = im.g_Soviet_Arrow, w = 260 * U * popIn(t, 435.6), h = w * img.height / img.width;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(-1, 1); ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore(); }
      const [sx, sy] = S([22.0, 50.0]); K.G(im.g_Soviet_Armour_Unit, sx, sy + 70 * U, 96, 435.8, 438.8, { nobox: 1 }); K.G(im.g_Soviet_Infantry_Unit, sx + 110 * U, sy + 70 * U, 96, 436.0, 438.8, { nobox: 1 }); }
    T(W / 2, H * 0.86, 'A BIG WAR ON TWO SIDES AT ONCE', 436.5, 438.8, { kind: 'yellow', size: 32 });
  }
  K.card(im.card_Dwight_D_Eisenhower, 432.2, 435.6);

  // ---------------- Warsaw on the Vistula (early August 1944)
  if (t > 438.2 && t < 446.4) {
    K.date(im.g_Early_August_1944, 439.0, 443.4);
    K.river('13:Vistula', env(t, 441.6, 446.2, 0.4, 0.8) * 0.85);
    K.RT('11_Advance_on_Vistula', 439.8, 446.2, { dur: 1.2, width: 11 });
    const [wx, wy] = P(PIN.Warsaw, '', 440.8, 446.2, { star: true });
    K.G(im.g_Warsaw, wx - 110 * U, wy - 64 * U, 170, 441.1, 446.2, { name: 'warsaw' });
    K.G(im.g_Vistula, ...S([21.0, 51.4]), 170, 442.1, 446.2, { name: 'vistula' });
    K.FLL(F.pl, [20.2, 52.7], 441.2, 446.2, { h: 34 });
    { const [x, y] = S([22.6, 52.0]); K.A(im.Soviet_Infantry, x, y + 40 * U, 62, 4, 440.4, 446.2, { flip: true }); K.flag(F.su, x + 60 * U, y - 70 * U, 34, 440.6, 446.2); }
    K.G(im.g_Vistula_Oder, W / 2, H * 0.1, 560, 443.5, 446.4, { name: 'vistula-oder' });
  }

  // ---------------- Vistula–Oder: 12 January 1945
  if (t > 445.6 && t < 464.6) {
    K.date(im.g_1945_01_12, 446.4, 453.4);
    K.RT('13_Vistula_Oder_North', 448.5, 464.4, { dur: 2.4, width: 12 }); K.RT('13_Vistula_Oder_South', 448.8, 464.4, { dur: 2.4, width: 12 });
    { const u = clamp((t - 448.6) / 6.0); const [x, y] = S(K.routePt('13_Vistula_Oder_North', u * 0.9)); I(im.Soviet_IS2, x, y - 6 * U, 54, 448.6, 456.6, { flip: true }); }
    { const u = clamp((t - 448.9) / 6.0); const [x, y] = S(K.routePt('13_Vistula_Oder_South', u * 0.9)); I(im.Soviet_T34, x, y - 6 * U, 52, 448.9, 456.6, { flip: true }); I(im.Katyusha_Truck, x + 80 * U, y + 30 * U, 44, 449.2, 456.6, { flip: true }); }
    K.D('zhukov', W * 0.1, H * 0.26, 448.6, 456.4, { s: 60 });
    K.D('konev', W * 0.1, H * 0.64, 449.0, 456.4, { s: 60 });
    T(W / 2, H * 0.1, 'ONE OF THE FASTEST ADVANCES OF THE WAR', 450.9, 453.4, { size: 30, flag: F.su });
    // 17 January: Warsaw
    K.date(im.g_1945_01_17, 453.6, 456.8);
    { const [x, y] = P(PIN.Warsaw, 'Warsaw', 445.8, 464.4, { star: true, side: 'right', flag: F.pl });
      I(im.Warsaw_Ruins, x, y - 30 * U, 110, 454.2, 457.4); K.G(im.g_Soviet_Map_Pin, x - 130 * U, y - 50 * U, 60, 455.6, 457.4, { kind: 'el', name: 'warsaw taken' });
      pulse(ctx, x, y, 110 * U, t, 455.6, { dur: 1.4, color: '#ff6a5a', U, lw: 5 }); }
    // 27 January: Auschwitz
    K.date(im.g_1945_01_27, 456.9, 464.4);
    K.RT('13_Auschwitz_Liberation', 458.4, 460.2, { dur: 1.0, width: 9 });
    { const [x, y] = S(PIN.Auschwitz); K.G(im.g_Memorial_Pin, x, y - 34 * U, 64, 458.6, 460.2, { kind: 'el', name: 'memorial' }); P(PIN.Auschwitz, 'Auschwitz', 458.8, 460.2, { side: 'right' }); }
  }
  K.card(im.card_Ivan_Konev, 448.6, 450.9, { x: W * 0.5 - 165 * U, y: 40 });
  // Auschwitz: shown quietly (the site and the survivors, with the date card)
  const aa = env(t, 459.6, 464.8, 0.6, 0.6); K.dim(0.86 * aa); dim = Math.max(dim, aa);
  if (aa > 0) {
    I(im.Auschwitz_Gatehouse_Memorial, W * 0.36, H * 0.72, 380, 459.7, 464.8, { k: 1, pop: false, fi: 0.6 });
    I(im.x_Auschwitz_Liberation_Survivors, W * 0.76, H * 0.96, 560, 460.4, 464.8, { k: 1, pop: false, fi: 0.6 });
    K.G(im.g_Auschwitz_Liberation, W / 2, H * 0.12, 900, 459.8, 464.8, { name: 'auschwitz', pop: false });
    T(W * 0.36, H * 0.82, 'THE LARGEST NAZI DEATH CAMP', 460.7, 464.8, { kind: 'dark', size: 26 });
    T(W * 0.36, H * 0.9, 'SURVIVORS ARE FREED', 461.8, 464.8, { kind: 'dark', size: 26 });
  }

  // ---------------- the Oder: ~480 km in two weeks, ~70 km from Berlin
  if (t > 463.8 && t < 474.0) {
    K.RT('13_Vistula_Oder_North', 463.8, 473.8, { dur: 0.1, width: 12 }); K.RT('13_Vistula_Oder_South', 463.8, 473.8, { dur: 0.1, width: 12 });
    K.G(im.g_Oder_Distance, W / 2, H * 0.14, 640, 465.7, 469.4, { name: 'oder distance' });
    K.river('13:Oder', env(t, 468.8, 473.8, 0.4, 0.8) * 0.9);
    K.G(im.g_Oder, ...S([15.6, 51.4]), 150, 469.0, 473.8, { name: 'oder' });
    { const [x, y] = S([14.9, 52.95]); K.A(im.Soviet_Infantry, x + 80 * U, y, 58, 4, 469.2, 473.8, { flip: true }); K.flag(F.su, x + 90 * U, y - 150 * U, 34, 469.3, 473.8); }
    const [bx, by] = P(PIN.Berlin, 'Berlin', 470.8, 473.8, { star: true, side: 'left', flag: F.de });
    { const [ox, oy] = S([14.6, 52.45]); K.G(im.x_Oder_Berlin_Distance_Bar, (bx + ox) / 2, by + 110 * U, 360, 471.4, 473.8, { name: 'oder-berlin bar' }); }
    K.G(im.g_Oder_to_Berlin, W * 0.7, H * 0.7, 600, 471.7, 473.8, { name: 'oder to berlin' });
  }
  return { cin, dim };
}
