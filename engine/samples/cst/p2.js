// Part 2 (2:05–4:52): the Theodosian walls (413) and their cutaway → sea walls → the chain → WALLS / SEA / CHAIN →
// the earthquake of 447 and Attila → Blues and Greens rebuild in 60 days → the empire: West falls, East survives,
// Justinian, plague → two enemies at once (626 set-up).
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 125.0, T1 = 292.4;
export const IMG = ['card_Theodosius_II', 'g_Theodosian_Walls', 'g_413', 'Theodosian_Intact_Tower', 'Theodosian_Breached_Tower', 'bg_Theodosian_Walls.jpg',
  'cut_Base_Ground.svg', 'cut_01_Moat.svg', 'cut_02_Low_Wall.svg', 'cut_03_Outer_Wall.svg', 'cut_04_Gap.svg', 'cut_05_Inner_Wall_and_Towers.svg', 'Byzantine_Defender',
  'g_Theodosian_Walls_Length', 'g_Sea_Walls', 'g_Sea_Walls_Length', 'g_The_Chain', 'Harbour_Chain_on_Floats', 'g_Walls_Lit', 'g_Sea_Lit', 'g_Chain_Lit', 'g_Walls_Failed',
  'g_447_11_06', 'g_Earthquake_Fracture', 'g_Smoke_Puff', 'g_Earthquake_Damage_447', 'card_Attila', 'p_Attila', 'g_Attila_The_Hun', 'Avar_Cavalry', 'Blues_Wall_Worker',
  'Greens_Wall_Worker', 'Night_Repair_Workers', 'g_Blues', 'g_Greens', 'g_Wall_Reconstruction_Timer', 'g_Result_Holds', 'New_Rome_City', 'g_Golden_Horn', 'g_Sea_of_Marmara', 'g_Sixth_Century',
  'card_Justinian_I', 'terr_Justinian_565_Editorial.png', 'g_Eastern_Roman_Empire', 'g_City_Peak_Population', 'g_Plague_Map_Token', 'Silver_Marks_and_Treasury',
  'Sasanian_Infantry', 'g_Persians_Map_Badge', 'g_Persians_Symbolic_Standard', 'g_Avars_Map_Badge', 'g_Avars_Symbolic_Standard', 'g_Bosporus'];
export const moves = [
  { t0: 218.6, t1: 220.8, to: [27.5, 43.6, 22] },
  { t0: 254.6, t1: 256.6, to: [17.0, 38.0, 46] },
  { t0: 286.4, t1: 288.4, to: [31.5, 40.0, 44] },
];
export const cityMoves = [
  { t0: 128.6, t1: 130.0, to: [740, 580, 0.86] },
  { t0: 169.6, t1: 169.7, to: [900, 560, 0.94] },
  { t0: 175.8, t1: 177.2, to: [960, 545, 0.985] },
  { t0: 189.8, t1: 191.2, to: [1250, 520, 0.62] },
  { t0: 198.4, t1: 199.8, to: [960, 545, 0.985] },
  { t0: 246.6, t1: 246.7, to: [940, 560, 0.94] },
];
export const shakes = [[213.2, 215.8, 9]];
export const sfx = [[125.5, 'slide'], [129.7, 'draw'], [130.4, 'pop'], [130.8, 'pop'], [131.2, 'pop'], [133.6, 'slide'], [135.2, 'wipe'], [136.0, 'pop'], [139.4, 'draw'],
  [145.0, 'pop'], [146.9, 'pop'], [151.0, 'draw'], [152.3, 'pop'], [161.9, 'draw'], [163.0, 'draw'], [164.2, 'draw'], [167.3, 'draw'], [167.6, 'draw'], [168.0, 'pop'],
  [169.8, 'wipe'], [171.2, 'slide'], [176.1, 'draw'], [176.6, 'draw'], [177.2, 'pop'], [182.6, 'slide'], [190.4, 'draw'], [191.0, 'pop'], [192.0, 'pop'], [195.8, 'draw'],
  [196.7, 'bonk'], [199.0, 'ding'], [200.0, 'ding'], [201.1, 'ding'], [203.0, 'type'], [210.0, 'slide'], [213.2, 'rumble'], [213.4, 'bonk'], [213.9, 'bonk'], [214.4, 'bonk'],
  [214.6, 'scratch'], [217.0, 'slide'], [220.5, 'slide'], [223.5, 'draw'], [223.8, 'pop'], [224.7, 'pop'], [226.9, 'stamp'], [229.3, 'slide'], [232.3, 'wipe'], [234.0, 'type'],
  [239.6, 'pop'], [240.3, 'pop'], [241.4, 'stamp'], [242.8, 'slide'], [245.5, 'slide'], [247.3, 'wipe'], [248.4, 'ding'], [250.2, 'type'], [252.9, 'pop'], [255.6, 'pop'],
  [256.8, 'rumble'], [259.0, 'pop'], [262.6, 'type'], [266.5, 'pop'], [268.1, 'slide'], [269.6, 'slide'], [270.8, 'draw'], [271.9, 'pop'], [272.4, 'pop'], [273.5, 'slide'],
  [276.1, 'stamp'], [278.5, 'pop'], [278.8, 'pop'], [279.1, 'pop'], [279.6, 'pop'], [280.2, 'scratch'], [284.8, 'stamp'], [286.6, 'draw'], [287.0, 'pop'], [287.3, 'draw'],
  [287.6, 'pop'], [290.0, 'stamp']];

const CPL = [28.98, 41.01];
// late-Roman split (395): rough lon/lat outlines, clipped to land by the plate's matte
const WEST = [[-10, 44], [-1.5, 43.6], [1, 48.9], [9.5, 48.9], [13, 48.9], [16.8, 48.6], [19.1, 46.3], [19.3, 44.6], [19.6, 42.2], [18.6, 40.2], [17.2, 37.4], [19.6, 32.6],
  [19.0, 30.0], [19.0, 26.0], [-10, 26.0]];
const EAST = [[19.1, 46.3], [21.3, 44.8], [22.8, 44.6], [26.0, 43.9], [28.3, 45.4], [29.8, 45.3], [31.5, 44.0], [41.8, 41.8], [42.2, 40.0], [40.6, 38.0], [40.2, 36.4], [38.6, 33.0],
  [36.0, 30.0], [35.0, 26.0], [19.0, 26.0], [19.0, 30.0], [19.6, 32.6], [17.2, 37.4], [18.6, 40.2], [19.6, 42.2], [19.3, 44.6]];
// wall-tower spots on the city schematic (1920 frame), along the land wall
const TOWERS = [[452, 360], [402, 560], [352, 790]];

export function draw(K, t) {
  const { ctx, W, H, U, im, C, ea } = K;
  const S = K.S, CS = K.CS;
  const cu = (t0, d = 1.0) => clamp((t - t0) / d);
  let cin = 0;
  // ---------------------------------------------------------------- city schematic: 125–135.6, 169.4–218.8, 246.8–255.4
  const cA = Math.max(ea(125.2, 135.7, 0, 0.5), ea(169.4, 219.4, 0.5, 0.9), ea(246.8, 255.4, 0.5, 0.8));
  if (cA > 0) {
    K.cityBase(cA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => cA * ea(t0, t1, fi, fo);
    K.CL('Historic_City_Triangle_Gold', 1, cA, { fa: 0.45 });
    K.CL('Marmara_Water_Glow', 1, q(125.2, 126.4, 0, 1.0), { glow: '#b4def0' });
    K.CL('Bosporus_Water_Glow', 1, q(125.2, 126.4, 0, 1.0), { glow: '#b4def0' });
    K.CL('Golden_Horn_Water_Glow', 1, q(125.2, 126.4, 0, 1.0), { glow: '#b4def0' });
    K.CL('West_Only_Exposure_Red', 1, q(125.2, 129.6, 0, 0.6));
    { const [x, y] = CS(820, 1000); K.G('g_Sea_of_Marmara', x, y, 250, 125.2, 300, { fi: 0, fo: 0.3, pop: false, alpha: cA * (1 - ea(189.4, 200.0, 0.3, 0.3)) }); }
    { const [x, y] = CS(720, 200); const gh = Math.max(ea(125.2, 133.3, 0, 0.3), ea(169.4, 189.6, 0.3, 0.3), ea(198.6, 218.8, 0.3, 0.3)); K.G('g_Golden_Horn', x, y, 250, 0, 300, { fi: 0, fo: 0, pop: false, alpha: cA * gh }); }
    // the land walls: gold, red while broken by the earthquake, gold again when rebuilt
    const broken = t > 213.3 && t < 246.8;
    K.CL('Land_Walls_Glow', cu(129.7, 1.2), q(129.7, 300, 0.1, 0.01), broken ? { stroke: '#e07766', glow: '#e07766' } : { glow: '#f0c273' });
    { const [x, y] = CS(185, 470); K.G('g_Theodosian_Walls', x, y, 420, 130.2, 135.6); }
    TOWERS.forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy + 30);
      K.I(broken ? 'Theodosian_Breached_Tower' : 'Theodosian_Intact_Tower', x, y, 86, broken ? 213.3 + i * 0.25 : (t < 140 ? 130.4 : 169.6) + i * 0.4, broken ? 246.6 : 300, { alpha: cA, pop: !(t > 169 && t < 171 && i >= 0 && false) });
      if (broken) { K.burst('g_Smoke_Puff', x, y - 40 * U, 160, 213.4 + i * 0.3, 1.6); K.G('g_Earthquake_Fracture', x + 40 * U, y - 10 * U, 110, 213.5 + i * 0.3, 246.6, { nobox: true, alpha: cA }); } });
    // 5.7 km of land walls
    K.G('g_Theodosian_Walls_Length', 1560 * U, 960 * U, 440, 171.2, 175.8);
    // sea walls (14 km)
    K.CL('Sea_Walls_Marmara', cu(176.1, 1.4), q(176.1, 300, 0.1, 0.01), { glow: '#f0c273' });
    K.CL('Sea_Walls_Golden_Horn', cu(176.6, 1.4), q(176.6, 300, 0.1, 0.01), { glow: '#f0c273' });
    { const [x, y] = CS(1010, 745); K.G('g_Sea_Walls', x, y, 330, 177.2, 189.6); }
    K.G('g_Sea_Walls_Length', 1560 * U, 960 * U, 440, 182.6, 189.6);
    // the chain across the Golden Horn
    K.CL('Golden_Horn_Chain_Raised', cu(190.4, 1.0), q(190.4, 300, 0.1, 0.01), { glow: '#f0c273' });
    { const [x, y] = CS(1610, 560); K.I('Harbour_Chain_on_Floats', x, y, 70, 191.0, 198.6); }
    { const [x, y] = CS(1600, 415); K.G('g_The_Chain', x, y, 230, 192.0, 198.6); }
    K.CL('Ottoman_Ships_Stopped_At_Chain', cu(195.8, 0.9), q(195.8, 198.6, 0.1, 0.4));
    { const [x, y] = CS(1488, 570); K.burst('g_Arrow_Shatter_Burst', x, y, 120, 196.7, 0.9); }
    // WALLS / SEA / CHAIN
    const hud = (n, i, t0, t1 = 218.6) => K.G(n, W - (330 - i * 125) * U, 118 * U, 108, t0, t1, { alpha: cA });
    if (t < 218.8) { hud(t > 213.3 ? 'g_Walls_Failed' : 'g_Walls_Lit', 0, 199.0); hud('g_Sea_Lit', 1, 200.0); hud('g_Chain_Lit', 2, 201.1); }
    else { hud('g_Walls_Lit', 0, 247.4, 255.2); hud('g_Sea_Lit', 1, 247.6, 255.2); hud('g_Chain_Lit', 2, 247.8, 255.2); }
    K.T(W / 2 - 120 * U, 92 * U, 'DEFENDED FOR 1,000 YEARS', 203.0, 208.6, { kind: 'gold', size: 30 });
    // 447: the earthquake
    K.date('g_447_11_06', 210.0, 218.6, 320);
    K.G('g_Earthquake_Damage_447', 1560 * U, 960 * U, 440, 217.0, 218.8);
    // after Attila: the walls hold, the city grows
    K.G('g_Result_Holds', W / 2 - 120 * U, 96 * U, 420, 248.4, 254.8);
    K.T(W / 2 - 120 * U, 190 * U, 'TEST 1 PASSED · NO BATTLE', 250.2, 254.8, { kind: 'gold', size: 26 });
    { const [x, y] = CS(980, 700); K.I('New_Rome_City', x, y, 150, 252.9, 255.2, { alpha: cA }); }
    K.card('card_Theodosius_II', 125.5, 135.0, { w: 270, y: 180 });
    K.date('g_413', 133.6, 135.4);
    cin = cA;
  }
  // ---------------------------------------------------------------- 135–170: the wall cutaway over the walls today
  const cw = ea(135.2, 169.9, 0.6, 0.5);
  if (cw > 0) {
    K.full('bg_Theodosian_Walls.jpg', 135.2, 169.9, { blur: 9, bright: 0.5, fi: 0.6, fo: 0.5 });
    const r = K.cutPanel(cw, [['cut_Base_Ground.svg', 135.6, 0.6], ['cut_01_Moat.svg', 139.4], ['cut_02_Low_Wall.svg', 145.0], ['cut_03_Outer_Wall.svg', 146.9],
      ['cut_04_Gap.svg', 151.0], ['cut_05_Inner_Wall_and_Towers.svg', 152.3]]);
    if (r) {
      const [px, py, s] = r, P = (x, y) => [px + x * s, py + y * s];
      // the attacker's path: across the moat, over the low and outer walls, across the gap, up the higher inner wall
      const path = [[120, 722], [392, 722], [508, 818], [612, 722], [636, 652], [700, 652], [764, 552], [992, 552], [1010, 712], [1222, 712], [1234, 446], [1300, 446], [1410, 332]];
      K.arrow(path.map(([x, y]) => P(x, y)), (t - 161.9) / 3.4, { color: '#e07766', width: 9, alpha: cw * ea(161.9, 169.9, 0.1, 0.5) });
      // defenders on both walls, shooting down at once
      { const [x, y] = P(978, 536); K.I('Byzantine_Defender', x, y, 50 * s / U, 167.3, 169.9, { flip: true }); }
      { const [x, y] = P(1566, 320); K.I('Byzantine_Defender', x, y, 80 * s / U, 167.5, 169.9, { flip: true }); }
      const arc = (a, c, b, t0) => { const pts = Array.from({ length: 25 }, (_, i) => { const u = i / 24; return P((1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]); });
        K.arrow(pts, (t - t0) / 0.7, { color: C.gold, width: 6, dash: [14, 10], alpha: cw * ea(t0, 169.9, 0.1, 0.5) }); };
      arc([762, 520], [600, 380], [430, 700], 167.3); arc([1240, 410], [900, 110], [480, 650], 167.6);
      { const [x, y] = P(1120, 1010); K.T(x, y, 'DEFENDERS SHOOT FROM BOTH WALLS', 167.6, 169.9, { kind: 'gold', size: 24 }); }
    }
    cin = Math.max(cin, cw);
  }
  // ---------------------------------------------------------------- 219–232: Attila in the Balkans (map 07)
  if (t > 218 && t < 233) {
    const ma = ea(218.4, 232.6, 0.3, 0.4);
    K.P(CPL, 'CONSTANTINOPLE', 219.0, 232.6, { star: true, side: 'left', size: 22 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 62 * U, 38, 219.2, 232.6); }
    K.RT('07_Attila_Moves_South', 223.5, 232.6, { dur: 1.6, width: 11 });
    { const [x, y] = S([25.0, 46.4]); K.D('p_Attila', x - 150 * U, y + 10 * U, 62, '', 223.4, 232.6);
      K.G('g_Attila_The_Hun', x - 150 * U, y + 112 * U, 250, 223.7, 232.6);
      K.A('Avar_Cavalry', x + 100 * U, y + 130 * U, 76, 5, 223.8, 232.6, { march: 1, gap: 0.42 }); }
    K.P([23.92, 43.75], 'BALKANS', 224.7, 232.6, { side: 'left', size: 22 });
    { const [x, y] = S([27.6, 41.75]); K.T(x, y, 'A FEW WEEKS, MAYBE LESS', 226.9, 232.6, { kind: 'red', size: 26, align: 'right' }); }
    K.card('card_Attila', 220.5, 229.0, { w: 270, y: 180 });
    K.card('card_Theodosius_II', 229.3, 232.6, { w: 270, y: 180 });
    void ma;
  }
  // ---------------------------------------------------------------- 232–247: Blues and Greens rebuild the walls
  const wk = K.full('bg_Theodosian_Walls.jpg', 232.3, 247.3, { fi: 0.6, fo: 0.5, push: 0.008, fy: 0.45 });
  if (wk > 0) {
    K.dim(0.18 * wk);
    K.T(W / 2, 120 * U, 'CHARIOT-RACING FANS', 234.0, 245.2, { kind: 'gold', size: 32 });
    const side = ease(clamp((t - 242.8) / 1.0)), yB = 1000 * U;
    const xb = lerp(520, 800, side) * U, xg = lerp(1400, 1150, side) * U;
    K.I('Blues_Wall_Worker', xb, yB, 400, 239.6, 247.3);
    K.I('Greens_Wall_Worker', xg, yB, 390, 240.3, 247.3);
    K.I('Night_Repair_Workers', 1320 * U, yB, 330, 232.8, 239.3);
    K.G('g_Blues', xb, 520 * U, 230, 239.6, 247.3);
    K.G('g_Greens', xg, 550 * U, 230, 240.3, 247.3);
    K.T(W / 2, 470 * U, 'THEY HATE EACH OTHER', 241.4, 242.8, { kind: 'red', size: 28 });
    K.T(W / 2, 250 * U, 'NOW THEY WORK SIDE BY SIDE', 243.0, 245.2, { kind: 'white', size: 26 });
    K.G('g_Wall_Reconstruction_Timer', W / 2, 250 * U, 470, 245.5, 247.3);
    cin = Math.max(cin, wk);
  }
  // ---------------------------------------------------------------- 255–286: the empire (map 03)
  if (t > 254.4 && t < 288.6) {
    const wa = ea(255.4, 258.4, 0.5, 1.2), eaA = ea(255.6, 271.4, 0.5, 0.8);
    K.terr([WEST], '#3f8fe0', wa);
    K.terr([EAST], '#8e5bd0', eaA);
    const ju = ea(270.8, 288.6, 0.6, 0.6) * lerp(1, 0.55, ease(clamp((t - 280.2) / 2.5)));
    K.terr(null, '#8e5bd0', ju, { img: 'terr_Justinian_565_Editorial.png', plate: '03', reveal: [28.98, 41.01, clamp((t - 270.8) / 2.0)] });
    { const [x, y] = S([8.0, 44.0]); K.T(x, y, 'WEST FALLS · 400s', 256.4, 258.6, { kind: 'red', size: 26 }); }
    { const [x, y] = S([0.0, 41.0]); K.burst('g_Earthquake_Fracture', x + 300 * U, y, 220, 256.8, 1.6); }
    { const [x, y] = S([32.5, 39.2]); K.T(x, y, 'THE EAST SURVIVES', 259.0, 262.2, { kind: 'gold', size: 26 }); }
    K.P(CPL, 'CONSTANTINOPLE', 259.6, 286.6, { star: true, side: 'right', size: 20 });
    { const [x, y] = S([33.0, 39.2]); K.T(x, y, 'BYZANTINE EMPIRE', 262.6, 266.2, { kind: 'white', size: 26 }); }
    { const [x, y] = S([33.0, 39.2]); K.T(x, y, 'ROMANS', 266.5, 269.4, { kind: 'gold', size: 28, flag: K.labarum }); }
    // Justinian takes back Italy and North Africa
    K.date('g_Sixth_Century', 268.1, 285.8);
    K.card('card_Justinian_I', 269.6, 277.6, { w: 270, y: 180, x: 60 * U });
    K.P([12.5, 41.9], 'ITALY', 271.9, 285.8, { side: 'left', size: 20 });
    K.P([10.32, 36.86], 'NORTH AFRICA', 272.4, 285.8, { side: 'left', size: 20 });
    { const [x, y] = S([31.0, 38.9]); K.G('g_Eastern_Roman_Empire', x, y, 460, 272.8, 285.8); }
    K.G('g_City_Peak_Population', 1490 * U, 950 * U, 470, 273.5, 278.2);
    { const [x, y] = S([20.0, 44.5]); K.T(x, y, 'TOO BIG TO HOLD', 276.1, 284.6, { kind: 'red', size: 28 }); }
    // plague, wars, empty treasuries
    [[CPL, 0], [[31.2, 30.0], 0.3], [[12.5, 41.9], 0.6]].forEach(([ll, d]) => { const [x, y] = S(ll); K.G('g_Plague_Map_Token', x + (d ? 40 : -50) * U, y - (d ? 46 : 50) * U, 66, 278.5 + d, 285.8); });
    { const [x, y] = S([35.5, 35.2]); K.A('Sasanian_Infantry', x, y, 50, 4, 279.1, 285.8, { flip: true, march: 1, gap: 0.42 }); }
    { const [x, y] = S([24.0, 36.3]); K.I('Silver_Marks_and_Treasury', x, y, 70, 279.6, 285.8); }
    K.T(W / 2, 150 * U, 'THE WORST CRISIS IN ITS HISTORY', 284.8, 288.4, { kind: 'red', size: 30 });
  }
  // ---------------------------------------------------------------- 286–292: two enemies, two continents, at the same time
  if (t > 286) {
    K.P(CPL, '', 286.4, 292.4, { star: true });
    K.RT('01_Opening_Persians', 286.6, 292.4, { dur: 1.4, width: 11 });
    K.RT('01_Opening_Avars', 287.3, 292.4, { dur: 1.4, width: 11 });
    { const [x, y] = S([44.6, 33.1]); K.flag('g_Persians_Symbolic_Standard', x + 14 * U, y - 46 * U, 40, 286.8, 292.4); }
    { const [x, y] = S([45.5, 35.9]); K.G('g_Persians_Map_Badge', x, y, 170, 287.0, 292.4); }
    { const [x, y] = S([19.1, 47.0]); K.flag('g_Avars_Symbolic_Standard', x + 14 * U, y - 46 * U, 40, 287.5, 292.4); }
    { const [x, y] = S([14.2, 45.6]); K.G('g_Avars_Map_Badge', x, y, 170, 287.6, 292.4); }
    K.T(W / 2, 110 * U, 'AT THE SAME TIME', 290.0, 292.4, { kind: 'red', size: 34 });
  }
  return { cin };
}
