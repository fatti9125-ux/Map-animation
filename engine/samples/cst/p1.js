// Part 1 (0:00–2:05): one city, seven attackers → three questions → the Bosporus → Byzantium (657 BC) → Constantine,
// New Rome (324/330) → the triangle: sea on three sides, land on one.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 0, T1 = 125.2;
const F = ['Persians', 'Avars', 'Arabs', 'Bulgars', 'Rus', 'Crusaders', 'Ottomans'];
export const IMG = ['g_City_Focus_Gold_Dot', 'g_Constantinople', 'g_Question_1', 'g_Question_2', 'g_Question_3', 'g_Arrow_Shatter_Burst', 'bg_Dawn_Constantinople.jpg',
  'g_City_Peak_Population', 'g_Bosporus', 'g_Black_Sea', 'g_Sea_of_Marmara', 'g_Europe', 'g_Asia', 'g_c657_BC', 'Byzantium_Greek_Town', 'g_Byzantium_657',
  'card_Constantine_I', 'g_324', 'g_330_05_11', 'New_Rome_City', 'g_New_Rome', 'g_Golden_Horn', 'Byzantine_Dromon', 'Food_Supply_Stores', 'Avar_Cavalry',
  'Sasanian_Infantry', 'Caliphate_Infantry', 'Bulgar_Cavalry', 'Rus_Raider', 'Crusader_Knight', 'Ottoman_Infantry', 'Caliphate_Galley', 'Rus_Longship', 'Byzantine_Defender',
  ...F.flatMap((f) => [`g_${f}_Map_Badge`, `g_${f}_Symbolic_Standard`])];
export const moves = [
  { t0: 5.6, t1: 8.0, to: [30.0, 40.0, 52] },
  { t0: 37.9, t1: 38.0, to: [30.6, 41.25, 13], cut: true },
  { t0: 49.9, t1: 53.4, to: [28.8, 41.07, 2.8] },
  { t0: 74.4, t1: 76.0, to: [28.86, 41.03, 2.2] },
  { t0: 90.8, t1: 92.6, to: [28.97, 41.02, 1.2] },
];
export const cityMoves = [
  { t0: 92.0, t1: 92.1, to: [960, 545, 0.985] },
  { t0: 104.6, t1: 106.0, to: [900, 560, 0.94] },
  { t0: 112.2, t1: 113.6, to: [960, 545, 0.985] },
];
export const shakes = [[26.5, 27.4, 5]];
export const sfx = [[0.3, 'rise'], [0.6, 'pop'], [3.1, 'pop'], [8.1, 'draw'], [8.3, 'pop'], [9.6, 'draw'], [9.8, 'pop'], [12.1, 'draw'], [12.3, 'pop'], [13.9, 'draw'], [14.1, 'pop'],
  [14.8, 'draw'], [15.0, 'pop'], [15.8, 'draw'], [16.0, 'pop'], [16.9, 'draw'], [17.1, 'pop'], [20.9, 'patter'], [21.2, 'pop'], [23.1, 'slide'], [26.5, 'bonk'], [26.7, 'bonk'],
  [27.0, 'bonk'], [27.4, 'wipe'], [29.4, 'slide'], [31.3, 'type'], [33.2, 'pop'], [33.5, 'pop'], [33.8, 'pop'], [37.6, 'stamp'], [38.1, 'wipe'], [39.1, 'slide'], [42.8, 'slide'],
  [46.1, 'slide'], [55.0, 'draw'], [56.4, 'pop'], [58.1, 'pop'], [59.1, 'pop'], [59.4, 'draw'], [60.9, 'pop'], [62.4, 'pop'], [63.5, 'slide'], [67.6, 'pop'], [69.8, 'type'],
  [75.1, 'slide'], [76.5, 'slide'], [77.2, 'pop'], [81.8, 'slide'], [84.0, 'pop'], [85.3, 'type'], [88.1, 'stamp'], [92.4, 'wipe'], [94.2, 'draw'], [96.4, 'draw'], [97.9, 'draw'],
  [99.8, 'draw'], [103.4, 'type'], [104.8, 'draw'], [106.2, 'stamp'], [108.2, 'draw'], [110.5, 'type'], [112.5, 'draw'], [113.2, 'pop'], [114.3, 'pop'], [115.0, 'pop'],
  [116.7, 'patter'], [119.7, 'stamp'], [121.0, 'stamp'], [122.6, 'ding']];

// the seven attackers: route, when the VO names them, badge position, troop cutout (and a ship for the sea powers)
const ATT = [ // badge / troop offsets are px (1080p) from the route's tail
  { f: 'Persians', t: 8.1, badge: [70, 72], tr: [-80, 66], troop: 'Sasanian_Infantry', n: 5 },
  { f: 'Avars', t: 9.6, badge: [150, -20], tr: [-90, 6], troop: 'Avar_Cavalry', n: 4 },
  { f: 'Arabs', t: 12.1, badge: [-170, 14], tr: [96, 44], troop: 'Caliphate_Infantry', n: 5, ship: ['Caliphate_Galley', [28.0, 33.4]] },
  { f: 'Bulgars', t: 13.9, badge: [-20, -118], tr: [84, 4], troop: 'Bulgar_Cavalry', n: 4 },
  { f: 'Rus', t: 14.8, badge: [160, -18], tr: [70, 90], troop: 'Rus_Raider', n: 4, ship: ['Rus_Longship', [35.6, 42.9]] },
  { f: 'Crusaders', t: 15.8, badge: [-120, 62], tr: [-104, -6], troop: 'Crusader_Knight', n: 4 },
  { f: 'Ottomans', t: 16.9, badge: [160, 22], tr: [14, 76], troop: 'Ottoman_Infantry', n: 5 },
];
const CPL = [28.98, 41.01];

export function draw(K, t) {
  const { ctx, W, H, U, im, meta, C, ea } = K;
  const S = K.S;
  // ---------------------------------------------------------------- 0–38: the city and its attackers
  if (t < 38.4) {
    const outA = ea(0, 27.6, 0, 0.5);
    // routes, draw-on, coloured per attacker; tails get the troop cutouts when the VO says "largest armies"
    ATT.forEach((a, i) => { K.RT(`01_Opening_${a.f}`, a.t, 27.6, { dur: 1.3, width: 9 }); });
    ATT.forEach((a, i) => {
      const r = meta.routes[`01_Opening_${a.f}`].pts[0], tail = r[0];
      const [tx, ty] = S(tail);
      K.flag(`g_${a.f}_Symbolic_Standard`, tx + 14 * U, ty - 46 * U, 38, a.t + 0.1, 27.6);
      K.G(`g_${a.f}_Map_Badge`, tx + a.badge[0] * U, ty + a.badge[1] * U, 158, a.t + 0.15, 27.6);
      if (a.ship) { const [sx, sy] = S(a.ship[1]); K.I(a.ship[0], sx, sy, 62, 23.1 + i * 0.05, 27.6, { flip: sx > W / 2 }); }
      K.A(a.troop, tx + a.tr[0] * U, Math.min(H - 12 * U, ty + a.tr[1] * U), 58, a.n, 20.9 + i * 0.12, 27.6, { flip: tx > S(CPL)[0], march: 1, gap: 0.42 });
    });
    // shatter bursts where the arrows hit the walls
    const [cx, cy] = S(CPL);
    [[26.5, -26, -20], [26.7, 24, 14], [27.0, -10, 26]].forEach(([tb, dx, dy]) => K.burst('g_Arrow_Shatter_Burst', cx + dx * U, cy + dy * U, 120, tb, 0.8));
    // the city: gold dot, the Roman standard (labarum), the name
    K.G('g_City_Focus_Gold_Dot', cx, cy, 120, 0.2, 37.9, { nobox: true, pop: true });
    K.flag(K.labarum, cx + 34 * U, cy - 64 * U, 42, 3.1, 37.9);
    K.G('g_Constantinople', cx + 236 * U, cy - 40 * U, 250, 0.6, 37.9);
    // dawn over the city: population, richest city, every empire wants it
    const cin = K.full('bg_Dawn_Constantinople.jpg', 27.4, 38.3, { fi: 0.6, fo: 0.4, push: 0.01 });
    if (cin > 0) {
      K.T(W / 2, 140 * U, 'THE RICHEST CITY IN THE CHRISTIAN WORLD', 31.3, 38.3, { kind: 'gold', size: 34 });
      F.forEach((f, i) => K.flag(`g_${f}_Symbolic_Standard`, W / 2 + (i - 3) * 225 * U + 12 * U, 470 * U, 66, 33.2 + i * 0.18, 38.3));
      K.G('g_City_Peak_Population', W / 2, 850 * U, 560, 29.4, 37.4);
      K.T(W / 2, 850 * U, 'NOBODY CAN TAKE IT', 37.6, 38.3, { kind: 'red', size: 44 });
    }
    void outA;
    if (cin > 0.6) return { cin };
  }
  // ---------------------------------------------------------------- 38–50: three questions
  if (t > 37.9 && t < 53.6) {
    const [cx, cy] = S(CPL);
    K.dim(ea(38.6, 49.6, 0.5, 0.5) * 0.35);
    K.G('g_City_Focus_Gold_Dot', cx, cy, 130, 38.0, 51.0, { nobox: true, pop: false, fi: 0 });
    K.flag(K.labarum, cx + 36 * U, cy - 66 * U, 44, 38.0, 50.0);
    K.G('g_Constantinople', cx, cy + 76 * U, 250, 38.0, 50.0, { pop: false, fi: 0 });
    K.G('g_Question_1', 1380 * U, 380 * U, 700, 39.1, 49.6);
    K.G('g_Question_2', 1380 * U, 530 * U, 700, 42.8, 49.6);
    K.G('g_Question_3', 1380 * U, 680 * U, 700, 46.1, 49.6);
  }
  // ---------------------------------------------------------------- 50–92: the Bosporus, Byzantium, New Rome
  if (t > 49.8 && t < 93.4) {
    const BOS = [[28.997, 41.048], [29.024, 41.075], [29.05, 41.122], [29.068, 41.156], [29.095, 41.203], [29.112, 41.229]];
    K.glow(BOS, ea(55.0, 63.0, 0.8, 0.6) * 0.75, { color: '#8fdcf5', width: 9 });
    K.GL('g_Bosporus', [29.06, 41.15], 210, 56.4, 63.2, { dx: 150 });
    K.GL('g_Black_Sea', [29.45, 41.5], 210, 58.1, 63.2);
    K.GL('g_Sea_of_Marmara', [28.6, 40.85], 240, 59.1, 63.2);
    K.Q([28.55, 40.66], [28.1, 40.6], 59.4, 63.2, { color: '#8fdcf5', width: 8, bend: 0.1, dur: 0.9 });
    { const [x, y] = S([27.95, 40.72]); K.T(x, y, 'TO THE MEDITERRANEAN', 59.7, 63.2, { kind: 'blue', size: 22 }); }
    K.GL('g_Europe', [28.25, 41.35], 200, 60.9, 63.2);
    K.GL('g_Asia', [29.65, 40.88], 200, 62.4, 63.2);
    // Byzantium (657 BC): a Greek town on the European tip
    K.date('g_c657_BC', 63.5, 74.2);
    K.GL('Byzantium_Greek_Town', CPL, 210, 67.6, 83.9, { dy: -40, kind: 'el', nobox: false });
    K.GL('g_Byzantium_657', CPL, 340, 69.8, 83.6, { dy: 70 });
    // Constantine: 324 and New Rome (330)
    K.card('card_Constantine_I', 75.1, 90.6, { w: 270, y: 170 });
    K.date('g_324', 76.5, 81.6);
    { const [x, y] = S(CPL); K.flag(K.labarum, x - 190 * U, y - 150 * U, 52, 77.2, 91.0); }
    K.date('g_330_05_11', 81.8, 90.6, 300);
    K.GL('New_Rome_City', CPL, 280, 84.0, 91.0, { dy: -50, kind: 'el' });
    K.GL('g_New_Rome', CPL, 220, 85.3, 87.9, { dy: 75 });
    K.GL('g_Constantinople', CPL, 300, 88.1, 91.0, { dy: 75, glow: 'rgba(240,194,115,0.8)' });
    { const [x, y] = S(CPL); K.T(x, y + 140 * U, 'THE CITY OF CONSTANTINE', 88.6, 91.0, { kind: 'gold', size: 26 }); }
    if (t > 59.2 && t < 63.6) return { mini: 1 - ea(59.2, 63.6, 0.3, 0.4) };
  }
  // ---------------------------------------------------------------- 92–125: the triangle (city schematic)
  const ca = ea(92.0, 125.2, 0.6, 0.01);
  if (ca > 0) {
    K.cityBase(ca);
    const cu = (t0, d = 1.0) => clamp((t - t0) / d);
    K.CL('Historic_City_Triangle_Gold', cu(94.2, 1.2), ca * ea(94.2, 125.2, 0.2, 0.01), { fa: 0.45 });
    K.CL('Marmara_Water_Glow', cu(96.4), ca * ea(96.4, 125.2, 0.1, 0.01), { glow: '#b4def0' });
    K.CL('Bosporus_Water_Glow', cu(97.9), ca * ea(97.9, 125.2, 0.1, 0.01), { glow: '#b4def0' });
    K.CL('Golden_Horn_Water_Glow', cu(99.8), ca * ea(99.8, 125.2, 0.1, 0.01), { glow: '#b4def0' });
    const CS = K.CS;
    { const [x, y] = CS(820, 1000); K.G('g_Sea_of_Marmara', x, y, 250, 96.4, 125.2, { fo: 0.01 }); }
    { const [x, y] = CS(1790, 330); K.G('g_Bosporus', x, y, 230, 97.9, 104.5); K.G('g_Bosporus', x, y, 230, 113.8, 124.8); }
    { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 250, 99.8, 125.2, { fo: 0.01 }); }
    K.T(W / 2, 92 * U, 'WATER ON THREE SIDES', 103.4, 108.0, { kind: 'blue', size: 32 });
    K.CL('West_Only_Exposure_Red', cu(104.8, 0.8), ca * ea(104.8, 125.2, 0.1, 0.01), { glow: '#e07766' });
    { const [, y] = CS(150, 360); K.T(28 * U, y, 'THE WEST', 106.2, 110.3, { kind: 'red', size: 30, align: 'left' }); }
    { const [, y] = CS(150, 360); K.T(28 * U, y, 'ONE DIRECTION', 110.5, 119.4, { kind: 'red', size: 26, align: 'left' }); }
    // an enemy army can only come one way: from the land side
    { const [x0, y0] = CS(-20, 620), [x1, y1] = CS(320, 600); K.arrow([[x0, y0], [lerp(x0, x1, 0.5), y0 - 8 * U], [x1, y1]], (t - 108.2) / 0.8, { color: '#e07766', width: 12, alpha: ea(108.2, 125.2, 0.1, 0.5) }); }
    { const [x, y] = CS(150, 800); K.A('Avar_Cavalry', x, y, 88, 5, 116.7, 125.2, { march: 1, gap: 0.42, fo: 0.01 }); }
    // ...but the sea stays open: supply ships, food, soldiers
    K.CL('Supply_Ships_Open_Sea', cu(112.5, 0.9), ca * ea(112.5, 125.2, 0.1, 0.5));
    { const [x, y] = CS(1430, 1040); K.I('Byzantine_Dromon', x, y, 110, 113.2, 125.2); }
    { const [x, y] = CS(1050, 720); K.I('Food_Supply_Stores', x, y, 128, 114.3, 125.2); }
    { const [x, y] = CS(1190, 680); K.A('Byzantine_Defender', x, y, 100, 3, 115.0, 125.2, { gap: 0.5, fo: 0.01 }); }
    K.T(W / 2 - 300 * U, 92 * U, 'LAND ON ONE SIDE', 119.7, 124.9, { kind: 'red', size: 32 });
    K.T(W / 2 + 300 * U, 92 * U, 'SEA ON THREE', 121.0, 124.9, { kind: 'blue', size: 32 });
    return { cin: ca };
  }
  return {};
}
