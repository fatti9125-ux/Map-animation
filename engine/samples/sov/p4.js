// Part 4 (5:05–6:18): Leningrad freed (872 days, the losses) → what keeps the Red Army moving? → the factories in the east →
// Lend-Lease (value, three routes on the pack's globes, trucks) → historians disagree.
import { clamp, lerp, ease, env, popIn, pulse } from '../../src/atlas.js';

export const T0 = 305.4, T1 = 377.8;
export const IMG = ['g_January_1944', 'g_1944_01_27', 'g_Leningrad_Siege', 'g_Leningrad_Losses', 'g_Leningrad_Population', 'g_Leningrad', 'x_Leningrad_Civilian',
  'Soviet_Infantry', 'Soviet_T34', 'German_Infantry', 'Soviet_Factory', 'x_Factory_Highlight', 'Evacuated_Machine_Tool', 'Soviet_GAZ_AA', 'g_Urals', 'g_Siberia',
  'g_Lend_Lease', 'g_Lend_Lease_Value', 'card_Franklin_D_Roosevelt', 'Merchant_Cargo_Ship', 'Supply_Crates_and_Sacks', 'Studebaker_US6', 'g_Supply_Arrow',
  'globe_Pacific', 'globe_Persian_Corridor', 'globe_Arctic_Convoys', 'g_Pacific_Share', 'g_Persian_Share', 'g_Arctic_Convoys', 'g_Lend_Lease_Trucks',
  'g_Lend_Lease_Fleet_Share', 'g_Supply_Map_Pin', 'g_Supply_Armour_Unit', 'g_Supply_Infantry_Unit', 'g_Supply_Encirclement', 'g_Soviet_Arrow', 'Kremlin_Spasskaya_Tower', 'card_Joseph_Stalin'];
export const moves = [
  { t0: 305.6, t1: 308.2, to: [30.4, 59.75, 8.0] },
  { t0: 320.8, t1: 323.4, to: [44.0, 54.5, 40] },
  { t0: 327.8, t1: 330.2, to: [50.0, 55.0, 36] },
  { t0: 361.6, t1: 364.0, to: [30.5, 51.6, 18] },
];
export const shakes = [[310.0, 311.0, 3]];
export const pills = [[312.6, '1944']];
export const sfx = [[305.9, 'wipe'], [306.7, 'stamp'], [308.4, 'draw'], [308.9, 'draw'], [309.6, 'pop'], [310.0, 'bonk'], [310.9, 'pop'], [313.7, 'slide'],
  [313.9, 'pop'], [317.7, 'pop'], [321.8, 'rise'], [322.1, 'pop'], [324.9, 'type'], [328.4, 'draw'], [328.7, 'pop'], [329.3, 'pop'], [331.4, 'draw'], [332.8, 'patter'],
  [335.0, 'slide'], [336.9, 'pop'], [337.9, 'stamp'], [339.1, 'pop'], [340.2, 'ding'], [342.0, 'pop'], [343.8, 'wipe'], [345.7, 'pop'], [345.9, 'draw'], [347.0, 'pop'],
  [347.2, 'draw'], [348.3, 'pop'], [348.5, 'draw'], [352.0, 'slide'], [353.8, 'pop'], [354.9, 'ding'], [357.5, 'pop'], [358.6, 'pop'], [360.7, 'stamp'], [362.1, 'draw'],
  [362.6, 'patter'], [365.4, 'wipe'], [367.2, 'stamp'], [369.1, 'pop'], [371.8, 'pop'], [375.0, 'pop']];

/** one of the pack's Lend-Lease globes, cropped to a disc of radius R at (cx, cy); its route drawn on with progress u */
function globe(K, name, cx, cy, R, a, u, sc = 1) {
  const { ctx, U, im, extra } = K, img = im[`globe_${name}`], g = extra.globes[name]; if (!img || a <= 0 || sc <= 0) return;
  const iw = img.width, ih = img.height, gx = g.center_px[0] / g.size[0] * iw / 2, gy = g.center_px[1] / g.size[1] * ih / 2, gr = g.radius_px / g.size[0] * iw / 2;
  const r = R * sc, s = r / gr, P = ([fx, fy]) => [cx + (fx * iw - gx) * s, cy + (fy * ih - gy) * s];
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30 * U;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = '#0c141b'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 1.005, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(img, cx - gx * s, cy - gy * s, iw * s, ih * s); ctx.restore();
  // atmosphere rim
  const rg = ctx.createRadialGradient(cx, cy, r * 0.86, cx, cy, r * 1.06); rg.addColorStop(0, 'rgba(120,180,220,0)'); rg.addColorStop(0.8, 'rgba(120,180,220,0.28)'); rg.addColorStop(1, 'rgba(120,180,220,0)');
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, r * 1.06, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  K.arrow(g.route.map(P), u, { color: name === 'Persian_Corridor' ? '#f1c66b' : '#7fd3ff', width: 6, alpha: a });
  if (u > 0.6) g.labels.forEach((l) => { if (l.y > 0.9) return; const [x, y] = P([l.x, l.y]); K.R.nameBox(ctx, l.text, x, y, { size: 15, a: a * clamp((u - 0.6) / 0.3), U, italic: false, anchor: 'mid' }); });
}

export function draw(K, t) {
  const { ctx, W, H, U, im, PIN, F } = K;
  const S = K.S, T = K.T, P = K.P, I = K.I;
  let cin = 0, dim = 0;

  // ---------------- Leningrad: the siege is broken
  if (t > 305.4 && t < 321.6) {
    K.date(im.g_January_1944, 306.7, 309.6); K.date(im.g_1944_01_27, 309.6, 321.0);
    const [lx, ly] = P(PIN.Leningrad, 'Leningrad', 306.4, 321.0, { star: true, side: 'right', flag: F.su });
    pulse(ctx, lx, ly, 120 * U, t, 309.9, { dur: 1.4, color: '#ff6a5a', U, lw: 5 });
    [[[30.2, 59.75], [28.3, 59.3]], [[30.9, 59.4], [29.4, 58.4]], [[31.8, 59.1], [30.4, 58.0]]].forEach(([a, b], i) => K.Q(a, b, 308.4 + i * 0.25, 321.0, { dur: 1.3, width: 10, bend: 0.1 }));
    { const [x, y] = S([29.6, 59.55]); K.A(im.Soviet_Infantry, x - Math.min(Math.max(0, t - 308.6), 3) * 14 * U, y + 10 * U, 60, 5, 308.6, 313.4, { march: 1, flip: true }); }
    { const [x, y] = S([30.6, 58.75]); I(im.Soviet_T34, x - Math.min(Math.max(0, t - 308.9), 3) * 16 * U, y, 56, 308.9, 313.4, { flip: true }); }
    { const [x, y] = S([28.4, 58.9]); K.A(im.German_Infantry, x - Math.max(0, t - 310.0) * 22 * U, y, 54, 4, 309.4, 313.0, { flip: true, march: 1 }); K.flag(F.de, x - 60 * U, y - 96 * U, 30, 309.4, 313.0); }
    K.G(im.g_Leningrad_Siege, W / 2, H * 0.12, 560, 310.9, 313.4, { name: 'siege 872' });
  }
  // the human cost of the siege
  const la = env(t, 313.5, 320.9, 0.45, 0.5); K.dim(0.82 * la); dim = Math.max(dim, la);
  if (la > 0) {
    I(im.x_Leningrad_Civilian, W * 0.25, H * 0.96, 640, 313.6, 320.9, { k: 1 });
    K.G(im.g_Leningrad, W * 0.66, H * 0.16, 330, 313.7, 320.9, { name: 'leningrad' });
    K.G(im.g_Leningrad_Losses, W * 0.66, H * 0.42, 640, 313.9, 320.9, { name: 'losses' });
    K.G(im.g_Leningrad_Population, W * 0.66, H * 0.72, 640, 317.7, 320.9, { name: 'population' });
  }

  // ---------------- what keeps the Red Army moving?
  const qa = env(t, 321.6, 327.9, 0.4, 0.5); K.dim(0.55 * qa); dim = Math.max(dim, qa);
  if (qa > 0) {
    K.coin(W / 2, H * 0.3, 86, 321.8, 327.9);
    K.big('WHAT KEEPS THE RED ARMY MOVING?', H * 0.55, 322.1, 327.9, { size: 64, flag: F.su });
    T(W / 2, H * 0.72, 'AFTER SUCH LOSSES?', 324.9, 327.9, { kind: 'yellow', size: 34 });
    { const tu = clamp((t - 322.2) / 5.5); I(im.Soviet_T34, lerp(W * 0.12, W * 0.32, tu), H * 0.95, 150, 322.2, 327.9, { k: 1 });
      K.A(im.Soviet_Infantry, lerp(W * 0.9, W * 0.7, tu), H * 0.95, 140, 4, 322.4, 327.9, { k: 1, march: 1, flip: true }); }
  }

  // ---------------- the factories in the east (moved in 1941) now produce
  if (t > 327.6 && t < 335.6) {
    const a = env(t, 328.3, 335.4, 0.3, 0.5);
    ['09_Relocation_Urals', '09_Relocation_Siberia', '09_Relocation_Central_Asia'].forEach((r, i) => K.RT(r, 328.4 + i * 0.15, 335.4, { dur: 0.9, width: 6, alpha: 0.55 }));
    [[PIN.Sverdlovsk, 328.7], [PIN.Chelyabinsk, 329.0], [PIN.Novosibirsk, 329.3]].forEach(([ll, t0], i) => { if (!ll) return; const [x, y] = S(ll);
      if (i === 0 && im.x_Factory_Highlight) { const g = im.x_Factory_Highlight, w = 330 * U; ctx.save(); ctx.globalAlpha = a * (0.75 + 0.25 * Math.sin(t * 3)); ctx.globalCompositeOperation = 'screen'; ctx.drawImage(g, x - w / 2, y - w * g.height / g.width * 0.62, w, w * g.height / g.width); ctx.restore(); }
      K.place(im.Soviet_Factory, ll, i === 0 ? 120 : 92, '', t0, 335.4); });
    K.G(im.g_Urals, ...S([58.6, 58.6]), 230, 329.0, 335.4, { name: 'urals' }); K.G(im.g_Siberia, ...S([82.0, 58.2]), 230, 329.4, 335.4, { name: 'siberia' });
    K.G(im.g_Supply_Encirclement, ...S([61.0, 55.6]), 260, 329.6, 335.4, { kind: 'el', name: 'supply base', alpha: 0.85 });
    K.RT('09_Production_Back_West', 331.4, 335.4, { dur: 1.4, width: 11 });
    { const u = clamp((t - 331.6) / 3.4); const [x, y] = S(K.routePt('09_Production_Back_West', 0.2 + 0.7 * u)); I(im.Soviet_GAZ_AA, x, y - 8 * U, 50, 331.6, 335.4, { flip: true }); I(im.Soviet_T34, x + 70 * U, y + 40 * U, 46, 331.8, 335.4, { flip: true }); }
    P(PIN.Moscow, 'Moscow', 328.6, 335.4, { star: true, side: 'left' });
    I(im.Evacuated_Machine_Tool, W * 0.12, H * 0.9, 120, 328.6, 335.4);
    T(W / 2, H * 0.1, 'FAR FROM THE FRONT, THEY PRODUCE FOR THE WAR', 332.8, 335.4, { size: 30, flag: F.su });
  }

  // ---------------- Lend-Lease: the United States sends help
  const ll = env(t, 335.0, 344.0, 0.45, 0.5); K.dim(0.84 * ll); dim = Math.max(dim, ll);
  if (ll > 0) {
    K.G(im.g_Lend_Lease, W / 2, H * 0.1, 400, 336.9, 344.0, { name: 'lend lease' });
    K.flag(F.us, W * 0.16, H * 0.2, 64, 335.2, 344.0); K.flag(F.su, W * 0.84, H * 0.2, 64, 335.4, 344.0);
    K.card(im.card_Franklin_D_Roosevelt, 337.9, 344.0, { x: W * 0.16 - 165 * U, y: 290 });
    K.card(im.card_Joseph_Stalin, 338.3, 344.0, { x: W * 0.84 - 165 * U, y: 290 });
    // the supplies travel from one side to the other
    { const u = clamp((t - 338.6) / 1.4); K.arrow([[W * 0.27, H * 0.47], [W * 0.73, H * 0.47]], u, { color: '#f1c66b', width: 12, alpha: ll }); }
    K.item(W / 2, H * 0.32, 130, [im.Merchant_Cargo_Ship, im.Supply_Crates_and_Sacks, im.Studebaker_US6], 339.1, 344.0);
    K.G(im.g_Lend_Lease_Value, W / 2, H * 0.68, 620, 340.2, 344.0, { name: 'value' });
    K.G(im.g_Supply_Map_Pin, W * 0.5, H * 0.88, 60, 342.0, 344.0, { kind: 'el', name: 'supply pin' });
  }

  // ---------------- three routes (the pack's globes)
  const ga = env(t, 343.8, 352.2, 0.45, 0.5); K.dim(0.9 * ga); dim = Math.max(dim, ga);
  if (ga > 0) {
    T(W / 2, H * 0.08, 'THREE ROUTES', 343.9, 352.2, { kind: 'dark', size: 32 });
    [['Pacific', 345.7, im.g_Pacific_Share], ['Persian_Corridor', 347.0, im.g_Persian_Share], ['Arctic_Convoys', 348.3, im.g_Arctic_Convoys]].forEach(([n, t0, card], i) => {
      const cx = W * (0.18 + i * 0.32), cy = H * 0.44, a = env(t, t0, 352.2, 0.3, 0.5);
      globe(K, n, cx, cy, 255 * U, a, clamp((t - t0 - 0.2) / 1.3), popIn(t, t0));
      K.G(card, cx, H * 0.84, 540, t0 + 0.3, 352.2, { name: 'share ' + n });
    });
    { const u = clamp((t - 348.6) / 3.4); I(im.Merchant_Cargo_Ship, W * (0.72 + 0.2 * u), H * 0.71, 90, 348.6, 352.2, { k: 1 }); }
  }

  // ---------------- trucks
  const ta = env(t, 351.8, 362.0, 0.45, 0.5); K.dim(0.84 * ta); dim = Math.max(dim, ta);
  if (ta > 0) {
    { const u = ease(clamp((t - 352.0) / 1.2)); I(im.Studebaker_US6, lerp(-W * 0.2, W * 0.27, u), H * 0.62, 300, 352.0, 357.2, { k: 1 }); }
    K.flag(F.us, W * 0.27, H * 0.18, 56, 352.6, 357.2);
    T(W * 0.27, H * 0.7, 'STUDEBAKER US6', 353.0, 357.2, { size: 26 });
    K.G(im.g_Lend_Lease_Trucks, W * 0.7, H * 0.36, 640, 354.6, 357.2, { name: 'trucks' });
    K.form(im.Studebaker_US6, W * 0.7 - Math.max(0, t - 355.0) * 20 * U, H * 0.72, 46, 2, 6, 355.0, 357.2);
    // by 1945: nearly one in three trucks is American-built
    [im.Soviet_GAZ_AA, im.Soviet_GAZ_AA, im.Studebaker_US6].forEach((img, i) => { const x = W * (0.26 + i * 0.24), y = H * 0.62, t0 = 357.6 + i * 0.3;
      I(img, x, y, 170, t0, 362.0, { k: 1, flip: i < 2 });
      if (i === 2) { K.flag(F.us, x, H * 0.26, 46, 358.6, 362.0); K.ring(x, y - 70 * U, 170 * U, 110 * U, clamp((t - 358.8) / 0.8), { color: '#f1c66b' }); }
      else K.flag(F.su, x, H * 0.26, 46, t0, 362.0); });
    K.G(im.g_Lend_Lease_Fleet_Share, W / 2, H * 0.84, 680, 358.8, 362.0, { name: 'fleet share' });
  }

  // ---------------- trucks keep an army moving after a breakthrough
  if (t > 361.6 && t < 366.2) {
    K.Q([33.6, 52.6], [28.2, 51.4], 362.1, 366.0, { dur: 1.2, width: 12, bend: 0.12 });
    { const u = clamp((t - 362.4) / 3.0), [x, y] = S([lerp(33.0, 29.0, u), lerp(52.4, 51.55, u)]); I(im.Studebaker_US6, x, y + 10 * U, 70, 362.4, 366.0, { flip: true });
      K.G(im.g_Supply_Infantry_Unit, x + 60 * U, y + 70 * U, 60, 362.8, 366.0, { nobox: 1 }); K.G(im.g_Supply_Armour_Unit, x + 130 * U, y + 70 * U, 60, 363.0, 366.0, { nobox: 1 }); }
    K.G(im.g_Supply_Arrow, ...S([31.2, 50.3]), 220, 362.6, 366.0, { kind: 'el', name: 'supply arrow' });
    T(W / 2, H * 0.86, 'TRUCKS KEEP AN ARMY MOVING AFTER IT BREAKS THROUGH', 362.4, 366.0, { kind: 'yellow', size: 30 });
  }

  // ---------------- how important was this help? historians disagree
  const ha = env(t, 365.4, 377.7, 0.45, 0.5); K.dim(0.84 * ha); dim = Math.max(dim, ha);
  if (ha > 0) {
    K.big('HOW IMPORTANT WAS THIS HELP?', H * 0.12, 365.5, 377.7, { size: 56 });
    T(W / 2, H * 0.25, 'HISTORIANS STILL DISAGREE', 367.2, 377.7, { kind: 'yellow', size: 32 });
    I(im.Studebaker_US6, W * 0.17, H * 0.72, 150, 367.4, 377.7, { k: 1 }); K.flag(F.us, W * 0.17, H * 0.4, 44, 367.5, 377.7);
    I(im.Soviet_Factory, W * 0.83, H * 0.72, 170, 367.6, 377.7, { k: 1 }); K.flag(F.su, W * 0.83, H * 0.4, 44, 367.7, 377.7);
    [['“COULD NOT HAVE WON WITHOUT IT”', 369.1], ['“MATTERED LESS THAN SOVIET PRODUCTION”', 371.8], ['“IT ONLY MADE THE WAR SHORTER”', 375.0]].forEach(([s, t0], i) =>
      T(W / 2, H * (0.42 + i * 0.15), s, t0, 377.7, { kind: 'dark', size: 28 }));
  }
  return { cin, dim };
}
