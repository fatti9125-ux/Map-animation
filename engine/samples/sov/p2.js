// Part 2 (2:04–3:33): summer 1942 → Stalingrad street by street → the weak flanks → Operation Uranus → the ring at Kalach →
// Paulus & the surrender → the turning point.
import { clamp, lerp, ease, env, popIn, cinematic, bigLine, pulse, smooth } from '../../src/atlas.js';

export const T0 = 124.4, T1 = 213.0;
export const IMG = ['German_Panzer_IV', 'Romanian_Infantry', 'g_1942_08_23', 'bg_Stalingrad_Volga_Ruins.jpg', 'card_Vasily_Chuikov', 'g_1942_11_19',
  'g_Operation_Uranus', 'card_Aleksandr_Vasilevsky', 'g_1942_11_23', 'g_Uranus_Encircled', 'card_Adolf_Hitler', 'g_1943_01_30', 'card_Friedrich_Paulus',
  'g_1943_01_31', 'g_1943_02_02', 'German_Prisoner_Column', 'g_Stalingrad_Prisoners', 'g_Stalingrad_Casualties', 'Italian_Infantry', 'Hungarian_Infantry',
  'x_Summer_1942', 'x_Volga', 'x_Kalach', 'x_German_Surrender_Group', 'x_Pocket_Collapse_Overlay', 'Stalingrad_Ruined_Factory', 'g_Stalingrad', 'g_November_1942',
  'g_Soviet_Encirclement', 'g_Soviet_Armour_Unit', 'g_Axis_Infantry_Unit', 'g_Caucasus', 'Soviet_Infantry'];
export const moves = [
  { t0: 124.4, t1: 127.0, to: [39.6, 46.8, 19] },
  { t0: 133.4, t1: 135.6, to: [43.75, 48.75, 4.4] },
  { t0: 147.6, t1: 149.6, to: [43.6, 48.8, 4.6] },
  { t0: 205.8, t1: 208.6, to: [36.0, 50.5, 30] },
];
export const shakes = [[159.0, 160.2, 4], [166.6, 167.6, 3]];
export const pills = [[125.8, null], [157.3, 'NOVEMBER 1942'], [174.0, 'WINTER 1942–43'], [190.4, 'FEBRUARY 1943'], [206.0, '1943']];
export const sfx = [[124.6, 'rise'], [128.0, 'wipe'], [130.4, 'draw'], [131.9, 'draw'], [131.4, 'type'], [132.6, 'pop'], [133.7, 'stamp'], [135.4, 'draw'], [135.8, 'patter'],
  [136.2, 'pop'], [137.4, 'type'], [138.7, 'wipe'], [139.4, 'rumble'], [140.9, 'stamp'], [143.4, 'type'], [143.6, 'slide'], [145.6, 'type'], [148.0, 'wipe'],
  [149.3, 'ding'], [152.3, 'draw'], [154.3, 'pop'], [154.6, 'pop'], [155.4, 'pop'], [155.7, 'pop'], [157.5, 'stamp'], [158.9, 'draw'], [159.0, 'rumble'], [160.0, 'draw'],
  [159.6, 'slide'], [161.3, 'stamp'], [162.9, 'stamp'], [164.7, 'ding'], [165.2, 'pop'], [166.5, 'draw'], [167.0, 'bonk'], [167.9, 'pop'], [169.0, 'patter'],
  [172.3, 'slide'], [172.9, 'stamp'], [174.2, 'patter'], [177.6, 'stamp'], [179.9, 'slide'], [181.4, 'ding'], [183.7, 'type'], [187.0, 'stamp'], [188.0, 'scratch'],
  [190.5, 'stamp'], [193.0, 'drop'], [194.4, 'pop'], [195.3, 'pop'], [198.0, 'tick'], [200.1, 'pop'], [206.0, 'rise'], [208.0, 'ding'], [210.4, 'draw'], [210.7, 'draw']];

// the Stalingrad pocket after the ring closes; collapses into the city at the end
const POCKET = smooth([[43.55, 48.82], [43.8, 49.0], [44.15, 48.98], [44.45, 48.85], [44.6, 48.7], [44.45, 48.58], [44.1, 48.55], [43.75, 48.6], [43.55, 48.7]], 3);

export function draw(K, t) {
  const { ctx, W, H, U, im, PIN, F, AXIS } = K;
  const S = K.S, T = K.T, P = K.P, I = K.I;
  let cin = 0, dim = 0;

  // ---------------- summer 1942: south, toward the Volga and the Caucasus
  if (t < 134.5) {
    K.date(im.x_Summer_1942, 125.8, 133.5);
    K.RT('16_German_Advance_Toward_the_Volga', 130.4, 134.6, { dur: 1.6, width: 11 });
    K.RT('16_German_Advance_Toward_the_Caucasus', 131.9, 134.6, { dur: 1.6, width: 11 });
    { const [x, y] = S([46.4, 50.6]); K.G(im.x_Volga, x, y, 300, 131.4, 134.6, { name: 'volga' }); }
    { const [x, y] = S([43.6, 43.6]); K.G(im.g_Caucasus, x, y, 300, 132.4, 134.6, { name: 'caucasus' }); }
    P(PIN.Stalingrad, 'Stalingrad', 131.0, 134.6, { star: true, side: 'right' });
    P(PIN.Rostov, 'Rostov', 130.0, 134.6, { side: 'left' }); P(PIN.Maikop, 'Maikop', 132.6, 134.6, { side: 'left' });
    { const [x, y] = S([36.6, 49.4]); K.form(im.German_Infantry, x + (t - 129.6) * 8 * U, y, 52, 2, 5, 129.6, 134.6, { march: 1, flag: F.de }); }
    { const [x, y] = S([37.6, 47.0]); I(im.German_Panzer_IV, x + (t - 129.9) * 8 * U, y, 56, 129.9, 134.6); }
  }
  // ---------------- 23 August: the city on the Volga
  if (t > 133 && t < 148.4) {
    K.date(im.g_1942_08_23, 133.6, 139.0);
    P(PIN.Stalingrad, 'Stalingrad', 135.0, 148.2, { star: true, side: 'right', flag: F.su });
    K.RT('05_German_Advance', 135.4, 148.2, { dur: 1.5 });
    { const [x, y] = S([43.15, 49.0]); K.A(im.German_Infantry, x, y, 70, 4, 135.6, 148.2, { march: 1 }); K.flag(F.de, x - 100 * U, y - 100 * U, 34, 135.8, 148.2); }
    { const [x, y] = S([43.05, 48.55]); I(im.German_Panzer_IV, x, y, 62, 136.0, 148.2); }
    K.river('05:Volga', env(t, 137.3, 139.6, 0.3, 0.6) * 0.8);
    K.L([45.25, 49.05], 'VOLGA', 137.4, 148.2, { size: 30 });
    { const [x, y] = S(PIN.Stalingrad); I(im.Stalingrad_Ruined_Factory, x + 130 * U, y + 150 * U, 110, 136.6, 148.2, { k: 1 }); }
  }
  const sr = K.full(im['bg_Stalingrad_Volga_Ruins.jpg'], 138.6, 147.8, { fi: 0.6, fo: 0.6, push: 0.016 }); cin = Math.max(cin, sr); if (sr > 0) {
    K.big('STREET BY STREET', H * 0.82, 140.9, 143.2, { size: 70 });
    K.card(im.card_Vasily_Chuikov, 143.4, 147.6);
    K.D('chuikov', W * 0.12, H * 0.2, 141.0, 147.6, { s: 80 });
    T(W / 2, H * 0.74, 'THE GERMANS TAKE MOST OF THE CITY', 143.4, 147.6, { size: 32, flag: F.de });
    T(W / 2, H * 0.84, 'BUT THE DEFENDERS HOLD THE RIVERBANK', 145.6, 147.6, { kind: 'yellow', size: 32, flag: F.su }); }

  // ---------------- the flanks, Uranus, the ring
  if (t > 147.4 && t < 206.4) {
    const [sx, sy] = P(PIN.Stalingrad, 'Stalingrad', 147.8, 206.2, { star: true, side: 'right', flag: t < 193.5 ? null : F.su });
    pulse(ctx, sx, sy, 90 * U, t, 149.3, { dur: 1.2, color: '#ffe3b8', U, lw: 4 });
    { const [x, y] = S([44.28, 48.86]); K.A(im.German_Infantry, x, y, 52, 3, 149.0, 166.0); }
    K.RT('05_Axis_Flanks', 152.3, 166.0, { dur: 1.6 });
    { const [x, y] = S([42.95, 49.22]); K.A(im.Romanian_Infantry, x, y, 58, 3, 154.3, 166.0); K.flag(F.ro, x - 90 * U, y - 110 * U, 30, 154.4, 166.0); }
    { const [x, y] = S([44.95, 48.12]); K.A(im.Romanian_Infantry, x, y, 58, 3, 154.6, 166.0); K.flag(F.ro, x + 90 * U, y - 110 * U, 30, 154.7, 166.0); }
    T(W / 2, H * 0.1, 'WEAKER ALLIED ARMIES ON THE FLANKS', 154.4, 157.2, { kind: 'yellow', size: 30 });
    // who held the long Don flank (left panel): Romanians, Italians, Hungarians, each with their own troops
    [[im.Romanian_Infantry, 'ROMANIANS', F.ro, 154.6], [im.Italian_Infantry, 'ITALIANS', F.it, 155.4], [im.Hungarian_Infantry, 'HUNGARIANS', F.hu, 155.7]].forEach(([img, lab, fl, t0], i) => {
      const y = H * (0.36 + i * 0.2); I(img, 120 * U, y + 30 * U, 86, t0, 158.6, { k: 1 }); T(180 * U, y, lab, t0 + 0.1, 158.6, { size: 24, align: 'left', flag: fl }); });
    // 19 November: Operation Uranus
    K.date(im.g_1942_11_19, 157.5, 162.6);
    K.RT('05_Uranus_Northern_Arm', 158.9, 170.0, { dur: 2.2, width: 11 });
    K.RT('05_Uranus_Southern_Arm', 160.0, 170.0, { dur: 2.0, width: 11 });
    const nu = clamp((t - 158.9) / 2.2), su = clamp((t - 160.0) / 2.0);
    { const [x, y] = S(K.routePt('05_Uranus_Northern_Arm', nu * 0.92)); I(im.Soviet_T34, x, y + 8 * U, 46, 159.2, 166.0, { pop: false }); }
    { const [x, y] = S(K.routePt('05_Uranus_Southern_Arm', su * 0.92)); I(im.Soviet_T34, x, y + 8 * U, 46, 160.3, 166.0, { flip: true, pop: false }); }
    K.G(im.g_Operation_Uranus, W / 2, H * 0.1, 480, 161.3, 165.8, { name: 'uranus' });
    K.card(im.card_Aleksandr_Vasilevsky, 159.6, 165.8);
    K.D('vasilevsky', W * 0.12, H * 0.27, 159.8, 165.8, { s: 70 });
    // the pincers meet at Kalach
    K.date(im.g_1942_11_23, 162.9, 167.4);
    { const [x, y] = S(PIN.Sovetsky); pulse(ctx, x, y, 80 * U, t, 164.7, { dur: 1.4, color: '#ff6a5a', U, lw: 5 }); }
    P(PIN.Kalach, '', 165.2, 205.0, { side: 'left' });
    { const [x, y] = S(PIN.Kalach); K.G(im.x_Kalach, x - 150 * U, y, 200, 165.2, 205.0, { name: 'kalach' }); }
    K.RT('05_Stalingrad_Encirclement', 166.5, 192.0, { dur: 1.4, width: 7 });
    // the pocket: trapped Axis army, shrinking at the end
    const pa = env(t, 167.4, 193.6, 0.6, 0.6);
    if (pa > 0) { const k = 1 - 0.55 * ease((t - 187.9) / 1.6), c = PIN.Stalingrad;
      ctx.save(); ctx.globalAlpha = 0.5 * pa; ctx.fillStyle = AXIS; ctx.beginPath();
      POCKET.forEach((p, i) => { const [x, y] = S([lerp(c[0], p[0], k), lerp(c[1], p[1], k)]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2 * U; ctx.globalAlpha = 0.7 * pa; ctx.stroke(); ctx.restore(); }
    { const [x, y] = S([43.95, 48.76]); K.form(im.German_Infantry, x, y, 44, 2, 5, 167.9, 188.4, { flag: F.de }); }
    K.G(im.g_Uranus_Encircled, W * 0.76, H * 0.86, 440, 167.9, 172.0, { name: '330k' });
    // Hitler, the winter, Paulus
    K.card(im.card_Adolf_Hitler, 172.3, 179.6);
    K.D('hitler', W * 0.12, H * 0.22, 172.4, 179.6, { s: 74 });
    T(W / 2, H * 0.1, 'NO BREAKOUT', 172.9, 177.2, { kind: 'yellow', size: 34, flag: F.de });
    K.snow(env(t, 174.0, 190.6, 1.0, 1.0) * 0.85);
    K.date(im.g_1943_01_30, 177.6, 183.4);
    K.card(im.card_Friedrich_Paulus, 179.9, 189.4);
    { const [x, y] = S([44.15, 48.62]); K.D('paulus', x, y + 120 * U, 180.2, 192.0, { s: 64 }); }
    T(W / 2, H * 0.1, 'PROMOTED TO FIELD MARSHAL', 181.4, 183.5, { kind: 'yellow', size: 32 });
    T(W / 2, H * 0.1, 'A FIELD MARSHAL IS NOT EXPECTED TO SURRENDER', 183.7, 187.4, { kind: 'dark', size: 30 });
    K.date(im.g_1943_01_31, 187.0, 190.2);
    { const [x, y] = S([44.0, 48.72]); K.G(im.x_Pocket_Collapse_Overlay, x, y, 230, 187.9, 192.6, { name: 'pocket collapse' }); K.G(im.g_Shattered_Unit, x, y, 80, 188.3, 192.6, { kind: 'el', name: 'shattered' }); }
    // 2 February 1943: the last Germans surrender
    K.date(im.g_1943_02_02, 190.5, 195.0);
    { const [x, y] = S([43.75, 48.42]); I(im.x_German_Surrender_Group, x, y, 150, 191.0, 205.2, { k: 1 }); I(im.German_Prisoner_Column, x + 260 * U, y + 30 * U, 120, 193.0, 205.2, { k: 1 }); }
    K.flag(F.su, sx, sy - 90 * U, 40, 194.4, 206.2);
    K.G(im.g_Stalingrad_Prisoners, W * 0.76, H * 0.2, 440, 195.3, 199.9, { name: 'prisoners' });
    K.G(im.g_Stalingrad_Casualties, W * 0.76, H * 0.2, 440, 200.1, 205.6, { name: 'casualties' });
  }
  // ---------------- the turning point
  K.big('THE TURNING POINT', H * 0.14, 207.9, 211.8, { size: 70 });
  K.Q([44.2, 48.6], [39.6, 48.0], 210.4, 213.4, { dur: 1.2, width: 11, bend: 0.1 });
  K.Q([41.0, 50.6], [37.4, 51.0], 210.7, 213.4, { dur: 1.2, width: 11, bend: -0.1 });
  return { cin, dim };
}
