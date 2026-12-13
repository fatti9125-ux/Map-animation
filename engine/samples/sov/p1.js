// Part 1 (0:00–2:04): Volga 1942 → Berlin 1945 hook → three questions → Barbarossa → factories move east → Leningrad & the
// Road of Life → Moscow: Khimki, the winter, the counter-offensive.
import { clamp, lerp, ease, env, popIn, cinematic, bigLine, pulse } from '../../src/atlas.js';

export const T0 = 0, T1 = 124.8;
export const IMG = ['German_Infantry', 'Soviet_Infantry', 'Reichstag_with_Red_Banner', 'g_Question_01', 'g_Question_02', 'g_Question_03', 'g_1941_06_22',
  'g_Axis_Troops', 'g_Army_Share', 'g_Axis_Encirclement', 'g_Soviet_Infantry_Unit', 'g_Shattered_Unit', 'Soviet_Factory', 'Evacuated_Machine_Tool',
  'Factory_Evacuation_Train', 'g_Factory_Relocation', 'g_Supply_Arrow', 'g_Urals', 'g_Caucasus', 'g_Central_Asia', 'g_Siberia', 'g_Axis_Map_Pin',
  'g_Map_Question_Mark', 'g_1941_09_08', 'Ladoga_Summer_Boat', 'Ladoga_Ice_Truck', 'g_Road_of_Life', 'bg_Leningrad_Road_of_Life.jpg', 'Kremlin_Spasskaya_Tower',
  'g_1941_12_02', 'g_Khimki_Disputed_Pin', 'g_Khimki_Reported', 'g_Thermometer_Falling', 'g_Frostbite', 'g_1941_12_05', 'Soviet_T34', 'card_Georgy_Zhukov',
  'g_Early_January_1942', 'g_Moscow_Retreat', 'bg_Urals_Factory_Interior.jpg',
  'g_USSR_Wartime_Flag_Illustrative', 'g_German_Army_Neutral_Map_Marker', 'g_Romania_Tricolour', 'g_Hungary_Tricolour', 'g_Kingdom_of_Italy_Wartime_Illustrative',
  'g_Finland', 'g_USA_48_Star', 'g_United_Kingdom_Map_Illustration', 'g_Poland', 'g_Barbarossa', 'g_Leningrad', 'g_Snowflake', 'g_Berlin', 'g_Stalingrad',
  'bg_Berlin_Reichstag_1945.jpg', 'x_Soviet_Street_Walk_Pose', 'x_Soviet_Factory_Rail_Workers', 'x_Pocket_Collapse_Overlay', 'x_Factory_Highlight',
  'x_Leningrad_Civilian', 'x_German_Scout_Patrol', 'x_German_Winter_Frostbite_Figure', 'Winter_Trench', 'Soviet_GAZ_AA'];
export const moves = [
  { t0: 12.2, t1: 14.2, to: [14.6, 52.4, 12] },
  { t0: 15.0, t1: 17.0, to: [30.5, 52.6, 41] },
  { t0: 29.6, t1: 32.6, to: [29.0, 52.0, 32] },
  { t0: 59.4, t1: 62.0, to: [56.0, 51.0, 64] },
  { t0: 64.4, t1: 66.4, to: [33.0, 51.9, 22] },
  { t0: 72.0, t1: 74.6, to: [31.2, 59.9, 7.0] },
  { t0: 89.4, t1: 92.0, to: [36.4, 55.6, 8.6] },
  { t0: 92.7, t1: 94.6, to: [37.4, 55.82, 3.6] },
  { t0: 100.8, t1: 103.0, to: [36.6, 55.5, 8.0] },
  { t0: 111.2, t1: 113.8, to: [35.5, 55.2, 15] },
];
export const shakes = [[49.8, 51.6, 3], [109.6, 110.8, 4]];
export const pills = [[0, 'AUTUMN 1942'], [9.6, 'MAY 1945'], [15.3, '1941'], [111.3, 'JANUARY 1942'], [124.4, null]];
export const sfx = [[0.4, 'rise'], [3.0, 'pop'], [4.4, 'drop'], [6.7, 'draw'], [7.6, 'type'], [8.3, 'pop'], [9.7, 'wipe'], [10.2, 'draw'], [12.6, 'drop'], [13.4, 'pop'],
  [15.4, 'wipe'], [16.4, 'pop'], [17.8, 'pop'], [18.8, 'stamp'], [21.7, 'slide'], [22.0, 'type'], [25.6, 'type'], [27.8, 'type'], [33.6, 'rise'], [35.3, 'stamp'],
  [38.0, 'draw'], [38.3, 'draw'], [38.6, 'draw'], [38.4, 'pop'], [40.9, 'pop'], [41.4, 'patter'], [45.0, 'pop'], [48.3, 'wipe'], [49.8, 'bonk'], [50.4, 'bonk'], [51.0, 'bonk'],
  [54.5, 'slide'], [55.1, 'drop'], [56.1, 'scratch'], [57.3, 'drop'], [58.6, 'rumble'], [61.2, 'draw'], [61.9, 'draw'], [62.7, 'draw'], [63.5, 'draw'], [62.6, 'pop'],
  [63.3, 'pop'], [64.1, 'pop'], [64.9, 'pop'], [65.0, 'tick'], [65.3, 'tick'], [65.6, 'tick'], [66.6, 'pop'], [67.4, 'ding'], [69.5, 'type'], [75.1, 'stamp'],
  [76.3, 'draw'], [77.7, 'type'], [79.6, 'type'], [80.5, 'draw'], [82.2, 'slide'], [83.6, 'patter'], [84.0, 'slide'], [86.6, 'wipe'], [87.6, 'pop'], [90.6, 'draw'],
  [90.9, 'draw'], [91.2, 'draw'], [91.5, 'patter'], [92.5, 'stamp'], [94.2, 'pop'], [96.0, 'draw'], [96.8, 'pop'], [97.4, 'type'], [99.1, 'type'], [101.4, 'patter'],
  [102.1, 'pop'], [104.0, 'pop'], [108.4, 'stamp'], [109.6, 'draw'], [110.0, 'draw'], [110.2, 'rumble'], [108.7, 'slide'], [111.5, 'stamp'], [113.1, 'draw'],
  [113.4, 'pop'], [117.0, 'stamp'], [119.5, 'type'], [121.0, 'wipe'], [122.6, 'ding']];

export function draw(K, t) {
  const { ctx, W, H, U, im, PIN, F } = K;
  const S = K.S, T = K.T, P = K.P, I = K.I;
  let cin = 0, dim = 0;

  // ---------------- hook: the Volga 1942 → Berlin 1945
  if (t < 15.6) {
    P(PIN.Stalingrad, 'Stalingrad', 2.9, 9.4, { star: true, side: 'left' });
    K.L([23.5, 58.8], 'EUROPE', 0.6, 3.0, { size: 46 });
    K.L([41.5, 56.6], 'SOVIET UNION', 1.2, 9.4, { size: 44, flag: F.su });
    K.L([17.4, 51.9], 'GERMANY', 1.6, 9.4, { size: 40, flag: F.de });
    { const [x, y] = S([41.6, 50.2]); K.A(im.German_Infantry, x, y, 62, 5, 3.0, 9.4); K.flag(F.de, x - 110 * U, y - 120 * U, 32, 3.2, 9.4); }
    K.L([46.9, 52.4], 'VOLGA', 3.9, 9.4, { size: 30 });
    K.RT('01_Volga_to_Berlin_Story_Cue', 6.7, 9.6, { color: '#f4ead5', dur: 1.6, head: false, width: 5 });
    { const [x, y] = S(K.routePt('01_Volga_to_Berlin_Story_Cue', 0.55)); K.N(x, y - 60 * U, '> 2,000 km', 7.4, 9.5, { size: 46 }); }
    P(PIN.Berlin, 'Berlin', 8.2, 15.2, { star: true, side: 'right', flag: F.de });
    // two and a half years later: the same road, travelled the other way
    K.RT('01_Volga_to_Berlin_Story_Cue', 10.1, 15.0, { dur: 1.8, width: 9 });
    { const [x, y] = S(PIN.Berlin); K.A(im.Soviet_Infantry, x + 150 * U, y + 170 * U, 80, 6, 12.0, 13.4, { march: 1 }); K.flag(F.su, x + 150 * U, y - 40 * U, 40, 12.2, 13.4); }
  }
  // the streets of Berlin, 1945 (pack environment + the supplement's walking soldier)
  { const a = K.full(im['bg_Berlin_Reichstag_1945.jpg'], 12.9, 15.3, { fi: 0.4, fo: 0.4, push: 0.03 }); cin = Math.max(cin, a);
    if (a > 0) { const wx = lerp(W * 0.2, W * 0.42, clamp((t - 12.9) / 2.4)), img = im.x_Soviet_Street_Walk_Pose, h = H * 0.62, bob = Math.abs(Math.sin(t * 6)) * 6 * U;
      if (img) { ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20 * U; ctx.drawImage(img, wx - h * img.width / img.height / 2, H * 0.97 - h - bob, h * img.width / img.height, h); ctx.restore(); }
      K.big('BERLIN · MAY 1945', H * 0.14, 13.2, 15.3, { size: 64, flag: F.su }); } }
  // 1941: Germany tried and failed
  if (t > 15.4 && t < 21.6) {
    K.L([17.0, 52.0], 'GERMANY', 16.0, 21.4, { size: 44, flag: F.de });
    K.L([41.5, 57.0], 'SOVIET UNION', 17.4, 21.4, { size: 48, flag: F.su });
    { const [x, y] = S([12.2, 49.0]); K.D('hitler', x, y, 16.2, 21.4, { s: 70 }); }
    { const [x, y] = S([37.6, 54.4]); K.D('stalin', x, y, 17.6, 21.4, { s: 70 }); }
    { const [ax, ay] = S([17.5, 51.0]), [bx, by] = S([34.5, 54.6]); K.arrow([[ax, ay], [bx, by]], (t - 16.6) / 0.9, { color: '#dfe5ec', width: 11, alpha: env(t, 16.6, 21.4, 0.1, 0.4) }); }
    T(W / 2, H * 0.1, 'TRIED TO CONQUER THE SOVIET UNION — AND FAILED', 18.6, 21.4, { size: 32, flag: F.de });
  }
  // three questions (the pack's own question cards)
  const qa = env(t, 21.6, 29.6, 0.5, 0.6); K.dim(0.55 * qa); dim = Math.max(dim, qa);
  if (qa > 0) { [21.8, 25.6, 27.8].forEach((t0, i) => K.coin(W / 2 + (i - 1) * 130 * U, H * 0.12, 52, 21.8 + i * 0.15, 29.6, { lit: t > t0 ? 1 : 0 }));
    K.G(im.g_Question_01, W / 2, H * 0.36, 700, 21.9, 29.6); K.G(im.g_Question_02, W / 2, H * 0.58, 700, 25.6, 29.6); K.G(im.g_Question_03, W / 2, H * 0.8, 700, 27.8, 29.6); }

  // ---------------- the invasion
  K.date(im.g_1941_06_22, 35.2, 41.0);
  ['02_Axis_North', '02_Axis_Centre', '02_Axis_South'].forEach((r, i) => K.RT(r, 38.0 + i * 0.3, 52.8, { dur: 1.8 }));
  if (t > 37 && t < 53) {
    K.G(im.g_Barbarossa, W / 2, H * 0.1, 520, 35.6, 40.6, { name: 'barbarossa' });
    T(W / 2, H * 0.1, 'GERMANY & ITS ALLIES', 40.7, 44.6, { size: 30, flag: F.de });
    K.L([18.2, 52.4], 'GERMANY', 38.0, 52.8, { size: 34, flag: F.de });
    K.L([26.5, 62.6], 'FINLAND', 38.4, 52.8, { size: 28, flag: F.fi });
    K.L([24.8, 45.9], 'ROMANIA', 38.7, 52.8, { size: 28, flag: F.ro });
    K.L([19.8, 47.9], 'HUNGARY', 39.0, 52.8, { size: 26, flag: F.hu });
    K.L([12.6, 44.0], 'ITALY', 39.3, 52.8, { size: 26, flag: F.it });
    const [ax, ay] = S([21.2, 52.4]); K.form(im.German_Infantry, ax + Math.max(0, t - 40.8) * 12 * U, ay, 62, 3, 6, 40.8, 52.6, { march: 1, flag: F.de, tint: 'rgba(120,130,150,0.35)' });
    K.G(im.g_Axis_Troops, W * 0.8, H * 0.2, 440, 40.9, 44.7, { name: 'axis troops' });
    K.G(im.g_Army_Share, W * 0.8, H * 0.2, 440, 45.0, 48.2, { name: 'army share' });
    // whole Soviet armies surrounded and destroyed
    [[PIN.Minsk, 49.8], [PIN.Smolensk, 50.4], [PIN.Kiev, 51.0]].forEach(([ll, t0]) => { const [x, y] = S(ll);
      K.G(im.g_Soviet_Infantry_Unit, x, y, 56, t0 - 0.2, t0 + 0.9, { nobox: 1 });
      K.G(im.g_Axis_Encirclement, x, y, 150, t0, 53.0, { kind: 'el', name: 'ring' });
      K.G(im.g_Shattered_Unit, x, y, 62, t0 + 0.8, 53.0, { nobox: 1 }); });
    { const [x, y] = S([31.2, 50.0]); K.G(im.x_Pocket_Collapse_Overlay, x, y, 210, 51.3, 53.0, { name: 'pocket collapse' }); }
  }

  // ---------------- factories taken apart and moved east
  const fa = env(t, 54.4, 60.6, 0.5, 0.7); K.dim(0.78 * fa); dim = Math.max(dim, fa > 0.5 ? fa : 0);
  if (fa > 0) {
    K.G(im.g_Factory_Relocation, W / 2, H * 0.14, 520, 55.2, 60.6, { name: 'factories move east' });
    const fx = W * 0.2, gy = H * 0.74;
    K.G(im.x_Factory_Highlight, fx, gy - 120 * U, 420, 55.0, 60.6, { nobox: 1 });
    I(im.Soviet_Factory, fx, gy, 300, 55.0, 60.6, { alpha: 1 - 0.55 * clamp((t - 56.0) / 0.6), k: 1 });
    T(fx, gy + 44 * U, 'TAKEN APART', 56.0, 60.6, { size: 28 });
    I(im.x_Soviet_Factory_Rail_Workers, W * 0.43, gy, 200, 56.3, 60.6, { k: 1 });
    const tx = W * 0.66 + Math.max(0, ease((t - 58.6) / 2.2)) * W * 0.5;
    const toolX = lerp(W * 0.43, tx - 40 * U, clamp((t - 57.2) / 0.7)), toolY = lerp(gy, gy - 132 * U, clamp((t - 57.2) / 0.7));
    I(im.Factory_Evacuation_Train, tx, gy, 190, 57.3, 60.6, { flip: true, k: 1 });
    I(im.Evacuated_Machine_Tool, toolX, toolY - 230 * U * (1 - clamp((t - 57.2) / 0.7)), 110, 56.0, 60.6, { k: 1 });
    T(W * 0.66, gy + 44 * U, 'LOADED ONTO TRAINS', 57.4, 59.4, { size: 28 });
    K.G(im.g_Supply_Arrow, W * 0.66, H * 0.4, 300, 58.6, 60.6, { kind: 'el', name: 'east arrow' });
    T(W * 0.66, H * 0.4 - 90 * U, 'EAST', 58.7, 60.6, { kind: 'yellow', size: 34 });
  }
  if (t > 59 && t < 73) {
    P(PIN.Moscow, 'Moscow', 60.6, 64.6, { star: true, side: 'left' });
    [['09_Relocation_Urals', 61.2, PIN.Sverdlovsk, im.g_Urals, [61.5, 59.4]], ['09_Relocation_Caucasus', 61.9, PIN.Tbilisi, im.g_Caucasus, [39.5, 43.0]],
      ['09_Relocation_Central_Asia', 62.7, PIN.Tashkent, im.g_Central_Asia, [70.5, 43.6]], ['09_Relocation_Siberia', 63.5, PIN.Novosibirsk, im.g_Siberia, [83, 58.2]]]
      .forEach(([r, t0, end, lab, lpos]) => {
        K.RT(r, t0, 64.6, { dur: 1.4 });
        const u = clamp((t - t0) / 1.4); if (u > 0 && u < 1 && t < 64.6) { const [x, y] = S(K.routePt(r, u)); I(im.Factory_Evacuation_Train, x, y + 10 * U, 34, t0, 64.6, { flip: true, pop: false, fi: 0.1 }); }
        const [ex, ey] = S(end); I(im.Soviet_Factory, ex, ey + 6 * U, 62, t0 + 1.3, 64.6);
        const [lx, ly] = S(lpos); K.G(lab, lx, ly, 210, t0 + 0.4, 64.6, { name: 'region' });
      });
    // cities can be captured, factories that are gone cannot
    [[PIN.Minsk, 'Minsk', 64.9], [PIN.Smolensk, 'Smolensk', 65.2], [PIN.Kiev, 'Kiev', 65.5], [PIN.Kharkov, 'Kharkov', 65.8]].forEach(([ll, name, t0]) => {
      const [x, y] = S(ll); K.G(im.g_Axis_Map_Pin, x, y - 26 * U, 40, t0, 72.0, { kind: 'el', name: 'axis pin' });
      T(x + 30 * U, y - 30 * U, name.toUpperCase(), t0 + 0.1, 72.0, { size: 22, align: 'left' }); });
    [[PIN.Kharkov, 66.6], [PIN.Kiev, 67.0]].forEach(([ll, t0]) => { const [x, y] = S(ll);
      I(im.Soviet_Factory, x - 4 * U, y + 92 * U, 74, t0, 72.0, { alpha: 0.45 });
      K.G(im.g_Map_Question_Mark, x - 4 * U, y + 52 * U, 30, t0 + 0.4, 72.0, { nobox: 1 }); });
    T(W / 2, H * 0.12, 'REMEMBER THIS — IT WILL MATTER LATER', 69.5, 72.2, { kind: 'dark', size: 30 });
  }

  // ---------------- Leningrad
  if (t > 72 && t < 90) {
    P(PIN.Leningrad, 'Leningrad', 72.6, 89.4, { star: true, side: 'left' });
    K.FLL(F.su, [30.45, 60.12], 73.4, 89.4, { h: 36 });
    K.date(im.g_1941_09_08, 75.0, 80.0);
    K.RT('03_Siege_Ring_Editorial', 76.2, 89.4, { dur: 1.6 });
    { const [x, y] = S([30.55, 59.47]); K.A(im.German_Infantry, x, y, 66, 4, 76.4, 89.4); K.flag(F.de, x + 90 * U, y - 70 * U, 32, 76.6, 89.4); }
    K.FLL(F.fi, [29.4, 60.62], 76.8, 89.4, { h: 30 });
    { const [x, y] = S(PIN.Leningrad); T(x - 80 * U, y + 70 * U, 'UNDER SIEGE', 77.7, 89.4, { kind: 'yellow', size: 28 }); }
    K.L([31.75, 60.62], 'LAKE LADOGA', 79.6, 89.4, { size: 30 });
    K.G(im.g_Leningrad, W / 2, H * 0.1, 420, 72.8, 77.4, { name: 'leningrad' });
    { const [x, y] = S([30.05, 59.86]); I(im.x_Leningrad_Civilian, x - 150 * U, y + 30 * U, 120, 78.0, 89.4, { k: 1 }); }
    K.RT('03_Ladoga_Road_of_Life', 80.5, 89.4, { dur: 1.6 });
    const bu = clamp((t - 82.2) / 1.6), tu = clamp((t - 84.0) / 2.4);
    { const [x, y] = S(K.routePt('03_Ladoga_Road_of_Life', 0.15 + 0.5 * bu)); I(im.Ladoga_Summer_Boat, x, y + 16 * U, 70, 82.2, 83.8, { flip: true }); }
    { const [x, y] = S(K.routePt('03_Ladoga_Road_of_Life', 0.1 + 0.65 * tu)); I(im.Ladoga_Ice_Truck, x, y + 18 * U, 84, 84.0, 89.4, { flip: true }); }
    { const [x, y] = S([31.6, 60.24]); T(x + 70 * U, y - 70 * U, 'SUMMER: BOATS', 82.2, 83.8, { size: 24 }); T(x + 70 * U, y - 70 * U, 'WINTER: TRUCKS ON THE ICE', 84.0, 86.8, { size: 24 }); }
    K.snow(env(t, 83.5, 89.6, 0.8, 0.5) * 0.75);
    K.G(im.g_Snowflake, W * 0.9, H * 0.16, 90, 84.0, 89.4, { name: 'snowflake' });
  }
  const rl = K.full(im['bg_Leningrad_Road_of_Life.jpg'], 86.6, 89.6, { fi: 0.5, fo: 0.5 }); cin = Math.max(cin, rl);
  if (rl > 0) { K.G(im.g_Road_of_Life, W / 2, H * 0.8, 560, 87.2, 89.6, { name: 'road of life' }); I(im.x_Leningrad_Civilian, W * 0.84, H * 0.98, 520, 87.0, 89.6, { k: 1 }); }

  // ---------------- Moscow
  if (t > 89 && t < 125) {
    const [mx, my] = P(PIN.Moscow, 'Moscow', 90.0, 120.8, { star: true, side: 'right', flag: F.su });
    ['04_Axis_Northern_Approach', '04_Axis_Central_Approach', '04_Axis_Southern_Approach'].forEach((r, i) => K.RT(r, 90.6 + i * 0.3, 100.6, { dur: 1.4 }));
    { const [x, y] = S([34.7, 55.3]); K.A(im.German_Infantry, x + Math.min(t - 90.8, 6) * 9 * U, y, 70, 5, 90.8, 107.6, { march: t < 97 ? 1 : 0 }); K.flag(F.de, x - 120 * U, y - 110 * U, 34, 91.0, 107.6); }
    // Khimki (a reported account)
    K.date(im.g_1941_12_02, 92.4, 98.4);
    { const [x, y] = S(PIN.Khimki); K.G(im.g_Khimki_Disputed_Pin, x, y, 64, 94.1, 100.6, { kind: 'el', name: 'khimki' });
      T(x - 46 * U, y - 4 * U, 'KHIMKI · A REPORTED ACCOUNT', 94.3, 100.6, { size: 24, align: 'right' });
      { const [gx, gy] = S([37.05, 56.04]); I(im.x_German_Scout_Patrol, gx, gy, 120, 93.8, 100.6, { k: 1 }); }
      const u = clamp((t - 96.0) / 0.9); if (u > 0) K.arrow([[x, y], [lerp(x, mx, u), lerp(y, my, u)]], 1, { color: '#f4ead5', width: 4, dash: [10, 8], head: false, alpha: env(t, 96.0, 100.6, 0.1, 0.4) }); }
    I(im.Kremlin_Spasskaya_Tower, mx, my + 160 * U, 130, 96.7, 100.6);
    K.G(im.g_Khimki_Reported, W * 0.76, H * 0.3, 420, 97.4, 100.6, { name: 'khimki 30km' });
    T(W / 2, H * 0.86, 'AS CLOSE AS THEY WILL EVER GET', 99.1, 101.6, { kind: 'yellow', size: 32 });
    // the winter
    K.snow(env(t, 101.3, 111.4, 0.8, 1.0));
    K.G(im.g_Thermometer_Falling, W * 0.9, H * 0.5, 130, 102.0, 107.8, { kind: 'el', name: 'thermometer' });
    { const [x, y] = S([35.6, 55.45]); I(im.x_German_Winter_Frostbite_Figure, x, y, 210, 103.6, 108.2, { k: 1 }); I(im.Winter_Trench, x - 150 * U, y + 10 * U, 90, 103.9, 108.2, { k: 1 }); }
    K.G(im.g_Frostbite, W * 0.72, H * 0.2, 440, 104.0, 108.0, { name: 'frostbite' });
    // 5 December: the Red Army strikes back
    K.date(im.g_1941_12_05, 108.4, 111.2);
    K.RT('04_Soviet_Counteroffensive_North', 109.6, 116.0, { dur: 1.4 }); K.RT('04_Soviet_Counteroffensive_South', 110.0, 116.0, { dur: 1.4 });
    { const [x, y] = S([37.75, 56.42]); K.A(im.Soviet_Infantry, x, y, 66, 4, 109.0, 113.6); }
    { const [x, y] = S([38.3, 54.85]); I(im.Soviet_T34, x, y, 56, 109.4, 113.6, { flip: true }); }
    K.card(im.card_Georgy_Zhukov, 108.6, 113.0);
    K.D('zhukov', mx + 40 * U, my - 150 * U, 108.8, 116.4, { s: 66 });
    K.date(im.g_Early_January_1942, 111.5, 116.4);
    [[[37.2, 56.05], [35.2, 56.35]], [[37.0, 55.45], [35.1, 55.05]], [[37.5, 54.45], [35.8, 53.85]]].forEach(([a, b], i) => K.Q(a, b, 113.0 + i * 0.25, 120.6, { dur: 1.3, width: 10 }));
    K.G(im.g_Moscow_Retreat, W / 2, H * 0.17, 460, 113.4, 116.8, { name: 'retreat' });
    T(W / 2, H * 0.86, 'THE QUICK VICTORY IS DEAD', 117.0, 119.3, { kind: 'yellow', size: 32 });
    T(W / 2, H * 0.86, 'NOW: A LONG WAR', 119.5, 121.2, { kind: 'dark', size: 32 });
  }
  const fc = K.full(im['bg_Urals_Factory_Interior.jpg'], 120.9, 124.9, { fi: 0.6, fo: 0.5 }); cin = Math.max(cin, fc);
  if (fc > 0) K.big('FACTORIES MATTER', H * 0.82, 122.5, 124.9, { size: 76 });
  return { cin, dim };
}
