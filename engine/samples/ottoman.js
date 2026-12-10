// Ottoman Empire — first 3 minutes (1683 hook → 1299 frontier → Osman → Bursa → Gallipoli → Edirne → Constantinople surrounded).
// Style: the long-form "atlas" reference (docs/analysis/mongols-empire-longform-16x9.md) using the supplied Ottoman asset pack
// (data/ottoman, prepared from the user's Drive pack; not committed). VO: data/ottoman/vo_3min.wav (0:00–3:06 of the full read).
import {
  clamp, lerp, ease, smooth, easeOut, env, popIn, COL, loadImages, cameraPath, View, drawPlates, fillGeo, vignette, dim,
  mapLabel, yearPill, tag, diamond, portraitCard, icon, ring, pulse, dotRings, badge, route, pin, minimap, cinematic, vsCard,
} from '../src/atlas.js';

export const DURATION = 188;

const IMG = ['plate_01.jpg', 'plate_02.jpg', 'plate_03.jpg', 'plate_04.jpg', 'plate_01_small.jpg', 'bg_Sogut_Frontier_1299.jpg', 'bg_Gallipoli_1354_Quayside.jpg',
  'Ertugrul', 'Osman_I', 'Orhan', 'Sogut_Village', 'Osmans_Dream_Tree', 'Nicomedia_Fort', 'Bursa_Walled_City', 'Gallipoli_Collapsed_Wall', 'Edirne_Town_and_Bridge',
  'Constantinople_City', 'Ottoman_Light_Cavalry', 'Ottoman_Frontier_Footman', 'Byzantine_Defender', 'Collapsed_Formation_Mark', 'Siege_Dust_Puff',
  'Earthquake_and_Interregnum_Fracture', 'Infantry_Clash_Emblem', 'Byzantine_Palaiologan_Inspired_Symbolic', 'Early_Ottoman_Frontier_Symbolic', 'City_Fort_Square'];

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const U = H / 1080;
  const meta = await (await fetch('../data/ottoman/ottoman.json')).json();
  const im = await loadImages('../data/ottoman/img', IMG);
  const plates = ['01', '04', '02', '03'].map((k) => ({ img: im[`plate_${k}.jpg`], bb: meta.plates[k] }));
  const G = meta.geo, PIN = meta.pins;
  const LL = {
    sogut: PIN.Sogut, bursa: PIN.Bursa, nico: PIN['Nicomedia (Izmit)'], konst: PIN.Constantinople, gall: PIN.Gallipoli, edirne: PIN.Edirne,
    vienna: PIN.Vienna, crimea: PIN.Crimea, cairo: PIN.Cairo,
  };
  // early beylik c.1299: a small soft blob around Söğüt
  const blob = (lon, lat, r, seed = 1) => [Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2, k = r * (1 + 0.16 * Math.sin(3 * a + seed) + 0.08 * Math.sin(5 * a + 2 * seed)); return [lon + Math.cos(a) * k * 1.25, lat + Math.sin(a) * k]; })];
  const BEYLIK0 = blob(30.05, 40.05, 0.42, 2);
  // hand-drawn historical regions (approximate), clipped to the land mask derived from the plates
  const BYZ_ASIA = smooth([[26.1, 39.9], [26.4, 40.45], [27.2, 40.5], [28.1, 40.42], [28.9, 40.5], [29.0, 41.1], [29.4, 41.25], [30.2, 41.25], [30.7, 41.05], [30.55, 40.6], [29.95, 40.45], [29.55, 40.25], [29.25, 40.15], [28.6, 40.05], [27.7, 40.0], [26.9, 40.05], [26.4, 39.75]]);
  const BYZ_THRACE = smooth([[22.6, 40.4], [22.9, 41.0], [23.6, 41.35], [24.6, 41.5], [25.6, 41.75], [26.6, 42.1], [27.6, 42.3], [28.3, 41.95], [29.25, 41.3], [29.1, 40.95], [28.3, 40.95], [27.3, 40.75], [26.95, 40.62], [26.75, 40.42], [26.45, 40.15], [26.2, 39.95], [25.9, 40.0], [25.4, 40.7], [24.4, 40.75], [23.5, 40.2]]);
  const BYZ_CITY = smooth([[28.25, 41.05], [28.35, 41.35], [28.7, 41.45], [29.15, 41.3], [29.12, 40.98], [28.7, 40.95]]);
  const OTT_1326 = smooth([[28.7, 39.75], [28.75, 40.25], [29.25, 40.42], [29.75, 40.55], [30.35, 40.45], [30.75, 40.15], [30.6, 39.65], [29.9, 39.45], [29.2, 39.5]]);
  const OTT_ASIA = smooth([[26.0, 39.7], [26.4, 40.45], [27.2, 40.55], [28.1, 40.45], [28.95, 40.55], [29.03, 41.08], [29.4, 41.3], [30.4, 41.25], [31.2, 41.0], [31.3, 40.3], [30.9, 39.5], [29.9, 39.2], [28.6, 39.2], [27.4, 39.3], [26.5, 39.3]]);
  const OTT_GALL = smooth([[25.95, 40.0], [26.2, 40.35], [26.55, 40.65], [27.0, 40.7], [26.9, 40.45], [26.45, 40.1], [26.15, 39.9]]);
  const OTT_THRACE = smooth([[25.6, 40.75], [25.85, 41.3], [26.05, 41.95], [26.7, 42.2], [27.45, 41.9], [28.0, 41.45], [28.2, 41.1], [27.4, 40.95], [26.9, 40.6], [26.4, 40.75]]);

  // ------------------------------------------------------------------ camera (lon, lat, span in degrees of longitude)
  const WIDE = [27.1, 35.0, 78.2], ANAT = [31.5, 39.8, 13], SOGUT = [30.3, 40.15, 6.5], FRONT = [30.0, 40.1, 11];
  const cam = cameraPath(WIDE, [
    { t0: 0.5, t1: 11, to: [26.5, 36.2, 66] },
    { t0: 16.4, t1: 21.0, to: ANAT },
    { t0: 41.5, t1: 44.5, to: [31.6, 39.5, 14] },
    { t0: 66.6, t1: 69.4, to: SOGUT },
    { t0: 84.0, t1: 86.6, to: FRONT },
    { t0: 113.2, t1: 115.6, to: [29.75, 40.4, 5.6] },
    { t0: 129.2, t1: 131.6, to: [29.6, 40.2, 6.2] },
    { t0: 144.6, t1: 147.6, to: [27.3, 40.55, 4.3] },
    { t0: 164.8, t1: 168.0, to: [28.4, 41.9, 10] },
    { t0: 177.0, t1: 181.0, to: [28.6, 41.35, 6.4] },
  ], 0.009);
  // earthquake shake (applied to map + still)
  const shakeAt = (t) => { const a = env(t, 154.8, 156.8, 0.1, 0.8) * 14 * U; return [Math.sin(t * 71) * a, Math.cos(t * 53) * a * 0.7]; };

  // ------------------------------------------------------------------ year pill timeline
  const PILL = [[1.6, '1683'], [16.1, 'c. 1299  ←  1683'], [18.4, 'c. 1299'], [43.9, 'late 1200s'], [75.1, '≈ 1281'], [115.8, '27 JUL 1302'], [132.7, '6 APR 1326'], [152.8, '1–2 MAR 1354'], [168.6, '1360s']];
  const pillAt = (t) => { let cur = null, t0 = 0, nx = Infinity; for (let i = 0; i < PILL.length; i++) if (t >= PILL[i][0]) { cur = PILL[i][1]; t0 = PILL[i][0]; nx = PILL[i + 1]?.[0] ?? Infinity; } return [cur, Math.min(clamp((t - t0) / 0.25), clamp((nx - t) / 0.15))]; };

  // ------------------------------------------------------------------ SFX cues
  const sfx = [[0.6, 'whoosh', 1.4, 0.6], [1.0, 'rise'], [12.6, 'type'], [16.3, 'whoosh', 1.2, 0.8], [21.6, 'type'], [26.5, 'type'], [28.6, 'slide'],
    [29.4, 'pop'], [33.2, 'pop'], [35.3, 'pop'], [41.4, 'whoosh', 1.5, 0.5], [45.3, 'pop'], [48.5, 'wipe'], [53.0, 'ding'], [56.0, 'type'],
    [59.5, 'patter'], [63.9, 'type'], [66.1, 'type'], [66.7, 'whoosh', 1.0, 0.6], [68.2, 'pop'], [69.6, 'drop'], [76.1, 'scratch'], [77.6, 'pop'],
    [79.2, 'slide'], [80.6, 'type'], [92.8, 'draw'], [95.0, 'wipe'], [97.0, 'slide'], [100.7, 'rise'], [105.0, 'type'], [113.3, 'whoosh', 1.2, 0.6],
    [117.0, 'slide'], [120.6, 'draw'], [121.8, 'stamp'], [123.1, 'type'], [127.6, 'type'], [130.5, 'pop'], [133.9, 'draw'], [134.9, 'drop'],
    [135.9, 'ding'], [140.5, 'type'], [144.8, 'whoosh', 1.5, 0.6], [149.4, 'pop'], [150.7, 'pop'], [153.2, 'slide'], [154.8, 'rumble'], [158.4, 'stamp'],
    [160.4, 'type'], [161.7, 'wipe'], [164.1, 'type'], [165.0, 'whoosh', 1.2, 0.5], [166.4, 'draw'], [170.2, 'drop'], [171.3, 'ding'], [176.0, 'pop'],
    [178.6, 'pop'], [181.5, 'rise'], [184.4, 'type']];

  // ------------------------------------------------------------------ render
  function render(t) {
    const c = cam(t), v = new View(W, H, c, shakeAt(t));
    const S = (ll, dy = 0) => { const [x, y] = v.p(ll[0], ll[1]); return [x, y + dy * U]; };
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    drawPlates(ctx, v, plates);

    // ---- territories
    // 1683 peak, floods from Constantinople, recedes into Söğüt
    const peakIn = clamp((t - 0.6) / 2.0), peakOut = clamp((t - 16.3) / 1.6);
    if (t < 18.2) fillGeo(ctx, v, G['1683_Ottoman_Peak'], { color: COL.ottoman, alpha: 0.62, lw: 1.6, reveal: { lon: peakOut > 0 ? LL.sogut[0] : LL.konst[0], lat: peakOut > 0 ? LL.sogut[1] : LL.konst[1], u: peakOut > 0 ? 1 - peakOut : peakIn } }, U);
    // Byzantium (purple): Bithynia in Asia + Thrace in Europe; Asia lost by the 1350s, Thrace shrinks to the city by the 1360s
    const LAND = meta.land;
    const byzA = env(t, 48.3, 200, 1.0, 0.1) * (1 - 0.35 * env(t, 97.0, 112.8, 0.8, 0.8)) * (1 + 0.5 * env(t, 72.6, 74.8, 0.3, 0.6) + 0.4 * env(t, 90.2, 92.4, 0.3, 0.6));
    const byzRev = { lon: LL.konst[0], lat: LL.konst[1], u: clamp((t - 48.4) / 1.6) };
    fillGeo(ctx, v, [BYZ_ASIA], { color: COL.byz, alpha: 0.5 * byzA * (1 - clamp((t - 145.0) / 1.5)), reveal: byzRev, clip: LAND, hatch: t > 125.5 ? `rgba(255,255,255,${0.3 * clamp((t - 125.5) / 1.0)})` : false }, U);
    fillGeo(ctx, v, [BYZ_THRACE], { color: COL.byz, alpha: 0.5 * byzA * (1 - clamp((t - 168.6) / 1.6)), reveal: byzRev, clip: LAND }, U);
    fillGeo(ctx, v, [BYZ_CITY], { color: COL.byz, alpha: 0.6 * env(t, 168.6, 200, 1.2, 0.1), clip: LAND, glow: 16 * env(t, 178.0, 200, 0.6, 0.1) }, U);
    // Osman's beylik (c.1299) — appears at Söğüt, grows when the raids begin
    const b0 = clamp((t - 17.6) / 0.8) * (1 - clamp((t - 135.6) / 0.8));
    if (b0 > 0) {
      const g = 1 + 0.25 * ease((t - 94.9) / 1.4);
      fillGeo(ctx, v, [BEYLIK0[0].map(([lo, la]) => [30.05 + (lo - 30.05) * g, 40.05 + (la - 40.05) * g])], { color: COL.ottoman, alpha: 0.62 * b0, glow: 22 }, U);
    }
    // Ottoman growth: Bursa region (1326) → whole Asian shore (by 1354) → Gallipoli → Thrace (1360s)
    const red = (poly, rev, a = 0.6) => fillGeo(ctx, v, [poly], { color: COL.ottoman, alpha: a, clip: LAND, reveal: rev, glow: 10 }, U);
    if (t > 134.9) red(OTT_1326, { lon: LL.sogut[0], lat: LL.sogut[1], u: clamp((t - 134.9) / 1.8), r: 0.35 }, 0.6 * (1 - clamp((t - 146.5) / 0.6)));
    if (t > 145.2) red(OTT_ASIA, { lon: LL.bursa[0], lat: LL.bursa[1], u: clamp((t - 145.2) / 2.0), r: 0.6 });
    if (t > 161.6) red(OTT_GALL, { lon: LL.gall[0], lat: LL.gall[1], u: clamp((t - 161.6) / 1.2), r: 0.25 });
    if (t > 166.6) red(OTT_THRACE, { lon: LL.gall[0], lat: LL.gall[1], u: clamp((t - 166.6) / 2.6), r: 0.6 });

    vignette(ctx, W, H, 0.6);

    // ---- 1683 hook: pins + continents
    const hookA = env(t, 3.6, 13.2, 0.3, 0.6);
    [[4.9, LL.vienna, 'Vienna', 'left'], [6.3, [48.8, 28.8], 'Persian Gulf', 'right'], [7.4, LL.crimea, 'Crimea', 'right'], [8.2, LL.cairo, 'Egypt', 'left']]
      .forEach(([t0, ll, txt, side]) => { const [x, y] = S(ll); pin(ctx, x, y, txt, { alpha: hookA * clamp((t - t0) / 0.25), U, side, size: 26 }); });
    [[10.3, [12, 51], 'EUROPE'], [10.8, [52, 45.5], 'ASIA'], [11.4, [14, 24.5], 'AFRICA']].forEach(([t0, ll, txt]) => { const [x, y] = S(ll); mapLabel(ctx, txt, x, y, { size: 54, alpha: env(t, t0, 15.6, 0.3, 0.6), U, spacing: 0.32 }); });
    tag(ctx, W * 0.80, H * 0.13, '≈ 5.2 MILLION km²', { kind: 'white', reveal: (t - 12.6) / 0.4, alpha: env(t, 12.6, 16.6, 0.1, 0.4), U, size: 40 });

    // ---- the founder: no documents
    { const [x, y] = S(LL.sogut); pin(ctx, x, y, 'Söğüt', { alpha: env(t, 18.9, 41.0, 0.3, 0.5), U });
      ring(ctx, x, y, 46 * U, t, 19.3, { alpha: env(t, 19.3, 28.4, 0.1, 0.6), U });
      diamond(ctx, im.Osman_I, x - 140 * U, y - 150 * U, 78 * U, { label: 'FOUNDER', alpha: env(t, 21.4, 28.6, 0.2, 0.5), scale: popIn(t, 21.4), grey: 1, U }); }
    tag(ctx, W * 0.74, H * 0.16, 'NO DOCUMENTS FROM HIS LIFETIME', { kind: 'dark', reveal: (t - 21.6) / 0.6, alpha: env(t, 21.6, 28.6, 0.1, 0.4), U, size: 30 });
    tag(ctx, W * 0.74, H * 0.25, 'FIRST OTTOMAN HISTORIES: ≈ 100 YEARS LATER', { kind: 'yellow', reveal: (t - 26.4) / 0.7, alpha: env(t, 26.4, 28.6, 0.1, 0.4), U, size: 30 });

    // ---- three questions (dim)
    const qd = env(t, 28.4, 41.4, 0.8, 1.6);
    dim(ctx, W, H, 0.84 * qd);
    const Q = [[29.4, 'HOW DID IT GROW?'], [33.2, 'WHY UNSTOPPABLE?'], [35.3, 'WHY DID IT FALL?']];
    const qOut = ease((t - 37.8) / 1.6);
    Q.forEach(([t0, txt], i) => {
      const x = W / 2 + (i - 1) * 440 * U, y = lerp(H * 0.44, H * 0.30, qOut), a = env(t, t0, 40.8, 0.3, 1.0);
      const lit = t < 37.8 ? env(t, t0, (Q[i + 1]?.[0] ?? 37.8), 0.2, 0.2) : 0;
      badge(ctx, x, y, lerp(78, 58, qOut) * U, { alpha: a, scale: popIn(t, t0, 0.35), glow: lit, U });
      tag(ctx, x, y + lerp(132, 104, qOut) * U, txt, { kind: 'dark', reveal: (t - t0 - 0.15) / 0.4, alpha: a * (1 - qOut), U, size: 28 });
    });

    // ---- the frontier: Anatolia, Byzantium, beyliks
    const anA = env(t, 45.3, 66.6, 0.4, 0.6);
    { const [x, y] = S([33.6, 39.1]); mapLabel(ctx, 'ANATOLIA', x, y, { size: 60, italic: true, alpha: anA, U, spacing: 0.3 });
      tag(ctx, x, y + 64 * U, 'TODAY: TÜRKIYE', { kind: 'white', reveal: (t - 46.8) / 0.4, alpha: env(t, 46.8, 57.6, 0.1, 0.5), U, size: 26 }); }
    const byzL = env(t, 49.2, 66.6, 0.4, 0.6);
    { const [x, y] = S([27.7, 41.45]); mapLabel(ctx, 'BYZANTINE EMPIRE', x, y, { size: 38, italic: true, alpha: byzL, U, spacing: 0.16 });
      tag(ctx, x, y + 54 * U, 'LAST OF THE ROMAN EMPIRE', { kind: 'white', reveal: (t - 50.6) / 0.5, alpha: env(t, 50.6, 56.0, 0.1, 0.5), U, size: 24 });
      tag(ctx, x, y + 54 * U, 'MUCH WEAKER NOW', { kind: 'yellow', reveal: (t - 56.0) / 0.4, alpha: env(t, 56.0, 66.6, 0.1, 0.5), U, size: 24 });
      const f = im.Byzantine_Palaiologan_Inspired_Symbolic; if (f) { const a = byzL, h = 50 * U, w = h * f.width / f.height; ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U; ctx.drawImage(f, x - w / 2, y - 92 * U, w, h); ctx.restore(); } }
    const capA = env(t, 53.0, 200, 0.3, 0.1);
    { const [x, y] = S(LL.konst); pin(ctx, x, y, t < 176 ? 'Constantinople' : '', { alpha: capA * (t < 66.6 || t > 144.5 ? 1 : 0.0), U, star: true, side: x > W * 0.72 ? 'left' : 'right' });
      pulse(ctx, x, y, 90 * U, t, 53.0, { U }); }
    // beyliks
    const bey = meta.beyliks;
    bey.forEach(([name, ll, col], i) => {
      const t0 = 59.5 + i * 0.22, a = env(t, t0, 112.8, 0.25, 0.8) * (t > 88.1 ? lerp(1, 0.35, clamp((t - 88.1) / 0.6)) : 1) * clamp((v.span - 7.2) / 1.5);
      if (a <= 0) return;
      const [x, y] = S(ll);
      // keep labels clear of the top-right portrait card / BEY tags
      const inCard = x > W - 420 * U && y < 400 * U, inTags = x > W * 0.6 && y < H * 0.33;
      const hide = Math.max(inCard ? env(t, 79.2, 96.6, 0.4, 0.5) : 0, inTags ? env(t, 63.9, 72.0, 0.1, 0.5) : 0);
      fillGeo(ctx, v, blob(ll[0], ll[1], 0.3, i * 1.7), { color: col, alpha: 0.5 * a * (1 - 0.75 * hide), edge: 'rgba(255,255,255,0.6)', lw: 1.5 }, U);
      mapLabel(ctx, name.toUpperCase(), x, y, { size: v.span < 8 ? 22 : 19, alpha: a * (1 - hide), U, spacing: 0.12 });
    });
    tag(ctx, W * 0.78, H * 0.17, 'BEY = CHIEF', { kind: 'white', reveal: (t - 63.9) / 0.35, alpha: env(t, 63.9, 72.0, 0.1, 0.5), U, size: 32 });
    tag(ctx, W * 0.78, H * 0.255, 'BEYLIK = PRINCIPALITY', { kind: 'white', reveal: (t - 66.1) / 0.45, alpha: env(t, 66.1, 72.0, 0.1, 0.5), U, size: 32 });

    // ---- Ertuğrul → Osman at Söğüt
    { const [x, y] = S(LL.sogut);
      icon(ctx, im.Sogut_Village, x, y + 70 * U, 190 * U, { alpha: env(t, 69.6, 96.8, 0.3, 0.6), scale: popIn(t, 69.6) });
      ring(ctx, x, y + 10 * U, 120 * U, t, 69.8, { alpha: env(t, 69.8, 74.6, 0.1, 0.5), U });
      tag(ctx, x - 300 * U, y - 260 * U, 'BYZANTINE BORDER', { kind: 'yellow', reveal: (t - 72.8) / 0.4, alpha: env(t, 72.8, 76.0, 0.1, 0.5), U, size: 26 });
      const ex = x - 330 * U, ey = y - 30 * U, ox = x + 330 * U, oy = y - 30 * U;
      const eA = env(t, 68.2, 85.4, 0.25, 0.6), oA = env(t, 77.5, 96.8, 0.25, 0.6);
      if (oA > 0 && eA > 0) { ctx.save(); ctx.globalAlpha = Math.min(eA, oA) * clamp((t - 77.5) / 0.5); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3 * U; ctx.setLineDash([10 * U, 8 * U]); ctx.beginPath(); ctx.moveTo(ex + 95 * U, ey); ctx.lineTo(ex + 95 * U + (ox - ex - 190 * U) * ease((t - 77.5) / 0.6), oy); ctx.stroke(); ctx.restore(); }
      diamond(ctx, im.Ertugrul, ex, ey, 92 * U, { label: 'ERTUĞRUL', alpha: eA, scale: popIn(t, 68.2), U });
      diamond(ctx, im.Ertugrul, ex, ey, 92 * U, { label: 'ERTUĞRUL', alpha: eA * clamp((t - 76.1) / 0.6), grey: 1, U });
      diamond(ctx, im.Osman_I, ox, oy, 92 * U, { label: 'OSMAN', alpha: oA, scale: popIn(t, 77.5), glow: env(t, 87.6, 91.0, 0.3, 0.5), U }); }
    tag(ctx, W / 2, H * 0.78, 'OSMAN  →  OTTOMAN', { kind: 'white', reveal: (t - 80.6) / 0.5, alpha: env(t, 80.6, 84.6, 0.1, 0.4), U, size: 40 });
    portraitCard(ctx, W, im.Osman_I, 'Osman I', env(t, 79.2, 96.6, 0.4, 0.5), U);
    // raids into Byzantine land
    { const [sx, sy] = S(LL.sogut);
      [[29.35, 40.75, 92.8], [29.7, 41.0, 93.3], [29.1, 40.35, 93.8]].forEach(([lo, la, t0]) => { const [bx, by] = S([lo, la]); route(ctx, [sx, sy], [(sx + bx) / 2 + 40 * U, (sy + by) / 2 - 30 * U], [bx, by], (t - t0) / 0.9, { color: '#ffffff', width: 5, dash: [1, 0], alpha: env(t, t0, 97.0, 0.1, 0.5), U }); });
      const mv = ease((t - 92.8) / 2.6), [cx, cy] = S([lerp(30.0, 29.45, mv), lerp(40.1, 40.6, mv)]);
      icon(ctx, im.Ottoman_Light_Cavalry, cx, cy, 150 * U, { alpha: env(t, 92.6, 97.0, 0.3, 0.5), flip: true });
      const [fx, fy] = S([lerp(30.2, 29.85, mv), lerp(40.0, 40.4, mv)]);
      icon(ctx, im.Ottoman_Frontier_Footman, fx + 60 * U, fy + 40 * U, 120 * U, { alpha: env(t, 92.9, 97.0, 0.3, 0.5), flip: true });
      tag(ctx, sx, sy + 150 * U, 'RAID · TAKE LAND · GROW', { kind: 'white', reveal: (t - 93.4) / 0.6, alpha: env(t, 93.4, 97.0, 0.1, 0.4), U, size: 28 }); }

    // ---- the dream (dim)
    const dd = env(t, 97.0, 113.0, 0.8, 0.9);
    dim(ctx, W, H, 0.8 * dd);
    if (dd > 0) {
      diamond(ctx, im.Osman_I, W * 0.3, H * 0.45, 130 * U, { label: 'OSMAN', alpha: dd * clamp((t - 99.2) / 0.3), scale: popIn(t, 99.2), U });
      const tr = im.Osmans_Dream_Tree, grow = ease((t - 100.6) / 1.8);
      if (tr && grow > 0) {
        const h = 620 * U, w = h * tr.width / tr.height, bx = W * 0.62, by = H * 0.86;
        const shade = ease((t - 102.6) / 2.0);
        if (shade > 0) { const g = ctx.createRadialGradient(bx, by - h * 0.62, 0, bx, by - h * 0.62, W * 0.9 * shade); g.addColorStop(0, `rgba(242,201,76,${0.15 * dd})`); g.addColorStop(1, 'rgba(242,201,76,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
        ctx.save(); ctx.globalAlpha = dd; ctx.beginPath(); ctx.rect(bx - w, by - h * grow - 4 * U, w * 2, h * grow + 8 * U); ctx.clip(); ctx.drawImage(tr, bx - w / 2, by - h, w, h); ctx.restore();
      }
      tag(ctx, W * 0.62, H * 0.93, 'LEGEND · WRITTEN DOWN LONG AFTER', { kind: 'dark', reveal: (t - 105.0) / 0.6, alpha: dd * clamp((t - 105) / 0.1), U, size: 28 });
      tag(ctx, W * 0.3, H * 0.66, 'A PROMISE: HIS FAMILY WILL RULE', { kind: 'yellow', reveal: (t - 110.6) / 0.6, alpha: dd * clamp((t - 110.6) / 0.1), U, size: 26 });
    }

    // ---- 1302 Nicomedia
    { const [nx, ny] = S(LL.nico), [sx, sy] = S(LL.sogut);
      const mapA = env(t, 120.2, 144.6, 0.5, 0.6);
      pin(ctx, nx, ny, 'Nicomedia', { alpha: env(t, 115.6, 144.6, 0.3, 0.6), U, side: 'right' });
      icon(ctx, im.Nicomedia_Fort, nx, ny - 20 * U, 210 * U, { alpha: Math.min(mapA, env(t, 120.2, 131.2, 0.5, 0.6)), scale: popIn(t, 120.2) });
      route(ctx, [sx, sy], [sx - 40 * U, (sy + ny) / 2], [nx + 30 * U, ny + 60 * U], (t - 120.4) / 1.0, { alpha: env(t, 120.4, 129.0, 0.1, 0.6), U });
      const cv = ease((t - 120.6) / 1.4);
      icon(ctx, im.Ottoman_Light_Cavalry, lerp(sx, nx + 160 * U, cv), lerp(sy, ny + 230 * U, cv), 150 * U, { alpha: env(t, 120.6, 128.6, 0.3, 0.6), flip: true });
      [[-150, 200], [-60, 230]].forEach(([dx, dy]) => icon(ctx, im.Byzantine_Defender, nx + dx * U, ny + dy * U, 130 * U, { alpha: env(t, 120.4, 128.6, 0.3, 0.6) * (t > 121.8 ? 0.55 : 1), grey: t > 121.8 ? 0.7 : 0 }));
      if (im.Collapsed_Formation_Mark) { const a = env(t, 121.8, 128.6, 0.05, 0.6), sc = popIn(t, 121.8, 0.25), s = 120 * U * sc; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(im.Collapsed_Formation_Mark, nx - 105 * U - s / 2, ny + 150 * U - s / 2, s, s); ctx.restore(); }
      if (im.Siege_Dust_Puff) { const u = clamp((t - 121.6) / 1.6); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85; const s = (220 + 120 * u) * U; ctx.drawImage(im.Siege_Dust_Puff, nx - 100 * U - s / 2, ny + 200 * U - s * 0.6, s, s * 0.6); ctx.restore(); } }
      tag(ctx, W / 2, H * 0.14, 'FIRST MAJOR OTTOMAN VICTORY', { kind: 'white', reveal: (t - 123.1) / 0.6, alpha: env(t, 123.1, 128.8, 0.1, 0.5), U, size: 34 });
      tag(ctx, W / 2, H * 0.14, 'BYZANTINES LOSE THE COUNTRYSIDE', { kind: 'yellow', reveal: (t - 127.4) / 0.6, alpha: env(t, 127.4, 131.4, 0.1, 0.5), U, size: 34 });
      const [bx, by] = S(LL.bursa);
      [[nx, ny], [bx, by]].forEach(([x, y], i) => { if (!im.City_Fort_Square) return; const a = env(t, 126.8 + i * 0.25, 134.6, 0.2, 0.4), s = 48 * U; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(im.City_Fort_Square, x - s / 2, y - s / 2, s, s); ctx.restore(); });
    }
    dim(ctx, W, H, 0.55 * env(t, 116.7, 120.7, 0.3, 0.4));
    vsCard(ctx, W, H,
      { name: 'OTTOMANS', c0: 'rgba(46,96,70,0.95)', flag: im.Early_Ottoman_Frontier_Symbolic, items: [{ img: im.Osman_I, label: 'OSMAN' }, { cut: im.Ottoman_Light_Cavalry }] },
      { name: 'BYZANTINES', c0: 'rgba(104,72,140,0.95)', flag: im.Byzantine_Palaiologan_Inspired_Symbolic, items: [{ cut: im.Byzantine_Defender }, { cut: im.Byzantine_Defender }] },
      env(t, 116.9, 120.5, 0.35, 0.4), U, { swords: im.Infantry_Clash_Emblem });

    // ---- Orhan takes Bursa (1326)
    { const [sx, sy] = S(LL.sogut), [bx, by] = S(LL.bursa);
      const oA = env(t, 130.4, 144.4, 0.25, 0.5);
      diamond(ctx, im.Osman_I, sx + 250 * U, sy - 260 * U, 70 * U, { label: 'OSMAN', alpha: oA * (t > 139.6 ? 1 : 0.85), grey: 0, scale: 1, U });
      diamond(ctx, im.Orhan, sx + 250 * U, sy - 20 * U, 86 * U, { label: 'ORHAN', alpha: oA, scale: popIn(t, 130.5), U });
      if (oA > 0) { ctx.save(); ctx.globalAlpha = oA; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.moveTo(sx + 250 * U, sy - 160 * U); ctx.lineTo(sx + 250 * U, sy - 20 * U - 86 * U); ctx.stroke(); ctx.restore(); }
      badge(ctx, sx + 330 * U, sy - 320 * U, 30 * U, { alpha: env(t, 140.4, 144.4, 0.2, 0.5), scale: popIn(t, 140.4), U });
      tag(ctx, W / 2, H * 0.14, 'SOURCES DISAGREE: DID OSMAN DIE BEFORE OR AFTER?', { kind: 'dark', reveal: (t - 140.5) / 0.4, alpha: env(t, 140.5, 144.4, 0.1, 0.5), U, size: 26 });
      route(ctx, [sx, sy], [(sx + bx) / 2, Math.max(sy, by) + 60 * U], [bx + 40 * U, by + 10 * U], (t - 133.9) / 1.0, { alpha: env(t, 133.9, 143.0, 0.1, 0.6), U });
      icon(ctx, im.Bursa_Walled_City, bx, by + 70 * U, 230 * U, { alpha: env(t, 134.9, 145.4, 0.3, 0.6), scale: popIn(t, 134.9) });
      ring(ctx, bx, by, 140 * U, t, 135.2, { alpha: env(t, 135.2, 139.8, 0.1, 0.5), U });
      pin(ctx, bx, by - 150 * U, 'Bursa', { alpha: env(t, 134.9, 145.0, 0.3, 0.6), U, side: 'left' });
      tag(ctx, bx, by + 120 * U, 'NEW CAPITAL', { kind: 'white', reveal: (t - 136.8) / 0.4, alpha: env(t, 136.8, 141.0, 0.1, 0.5), U, size: 28 }); }
    portraitCard(ctx, W, im.Orhan, 'Orhan', env(t, 130.8, 144.2, 0.4, 0.5), U);

    // ---- the jump into Europe
    tag(ctx, W / 2, H * 0.14, 'BY THE 1350s: THE WHOLE ASIAN SHORE IS OTTOMAN', { kind: 'white', reveal: (t - 145.6) / 0.7, alpha: env(t, 145.6, 151.2, 0.1, 0.5), U, size: 32 });
    { const [dx, dy] = S([26.45, 40.22]);
      mapLabel(ctx, 'DARDANELLES', dx - 10 * U, dy + 6 * U, { size: 30, italic: true, serif: true, spacing: 0.2, alpha: env(t, 147.7, 153.0, 0.4, 0.6), U, color: '#e8f2f6' });
      const [ax, ay] = S([27.9, 39.85]), [ex, ey] = S([26.55, 41.15]);
      mapLabel(ctx, 'ASIA', ax, ay, { size: 70, spacing: 0.4, alpha: env(t, 149.4, 153.0, 0.3, 0.6), U });
      mapLabel(ctx, 'EUROPE', ex, ey, { size: 70, spacing: 0.4, alpha: env(t, 150.7, 153.0, 0.3, 0.6), U });
      const [gx, gy] = S(LL.gall);
      pin(ctx, gx, gy, 'Gallipoli', { alpha: env(t, 155.9, 173.0, 0.3, 0.6), U, side: 'left' });
      if (im.Earthquake_and_Interregnum_Fracture) { const a = env(t, 158.0, 160.4, 0.1, 0.6), s = 300 * U; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(im.Earthquake_and_Interregnum_Fracture, gx - s / 2 + 120 * U, gy - s * 0.35, s, s * 0.7); ctx.restore(); }
      icon(ctx, im.Gallipoli_Collapsed_Wall, gx + 120 * U, gy + 120 * U, 210 * U, { alpha: env(t, 158.3, 166.0, 0.2, 0.6), scale: popIn(t, 158.3) });
      if (im.Siege_Dust_Puff) { const u = clamp((t - 158.5) / 1.8); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.8; const s = (260 + 140 * u) * U; ctx.drawImage(im.Siege_Dust_Puff, gx + 120 * U - s / 2, gy + 60 * U - s * 0.6, s, s * 0.6); ctx.restore(); } }
      tag(ctx, gx + 120 * U, gy - 120 * U, '≈ 1 MONTH LATER: OTTOMAN', { kind: 'yellow', reveal: (t - 160.4) / 0.6, alpha: env(t, 160.4, 164.0, 0.1, 0.4), U, size: 28 });
      tag(ctx, W / 2, H * 0.14, 'FIRST OTTOMAN STRONGHOLD IN EUROPE', { kind: 'white', reveal: (t - 164.0) / 0.6, alpha: env(t, 164.0, 168.4, 0.1, 0.5), U, size: 34 });
      ring(ctx, gx, gy, 60 * U, t, 163.6, { alpha: env(t, 163.6, 168.0, 0.1, 0.5), U });
      // armies cross into the Balkans
      [[[25.3, 42.25], 166.2], [[26.6, 42.35], 166.5]].forEach(([ll, t0]) => { const [bx, by] = S(ll); route(ctx, [gx, gy], [(gx + bx) / 2 - 30 * U, (gy + by) / 2], [bx, by], (t - t0) / 1.2, { color: '#ffffff', width: 5, dash: [1, 0], alpha: env(t, t0, 172.4, 0.1, 0.6), U }); });
      const mv = ease((t - 166.2) / 2.4), [fx, fy] = S([lerp(26.7, 25.9, mv), lerp(40.5, 41.9, mv)]);
      icon(ctx, im.Ottoman_Frontier_Footman, fx, fy, 95 * U, { alpha: env(t, 166.2, 171.0, 0.3, 0.6) });
      const [ix, iy] = S(LL.edirne);
      icon(ctx, im.Edirne_Town_and_Bridge, ix, iy + 50 * U, 150 * U, { alpha: env(t, 170.2, 200, 0.3, 0.1), scale: popIn(t, 170.2) });
      pin(ctx, ix, iy - 95 * U, 'Edirne', { alpha: env(t, 170.2, 200, 0.3, 0.1), U, side: 'right' });
      tag(ctx, ix, iy + 90 * U, 'NEW CAPITAL', { kind: 'white', reveal: (t - 171.3) / 0.4, alpha: env(t, 171.3, 175.6, 0.1, 0.5), U, size: 24 });
      // capital star travels Söğüt-area → Bursa → Edirne
      const [bx, by] = S(LL.bursa); const k = ease((t - 171.0) / 1.2);
      const sxp = lerp(bx, ix, k), syp = lerp(by, iy, k);
      pin(ctx, sxp, syp, '', { alpha: env(t, 136.0, 200, 0.3, 0.1), U, star: true });
    }

    // ---- Constantinople surrounded
    { const [kx, ky] = S(LL.konst);
      [[[27.4, 41.6], 175.9], [[29.6, 40.5], 176.3]].forEach(([ll, t0]) => { const [x, y] = S(ll); route(ctx, [x, y], [(x + kx) / 2, (y + ky) / 2 - 40 * U], [kx + (x < kx ? -60 : 60) * U, ky], (t - t0) / 0.8, { color: '#ffffff', width: 5, dash: [1, 0], alpha: env(t, t0, 180.0, 0.1, 0.6), U }); });
      icon(ctx, im.Constantinople_City, kx, ky + 70 * U, 200 * U, { alpha: env(t, 178.4, 200, 0.3, 0.1), scale: popIn(t, 178.4) });
      ring(ctx, kx, ky, 150 * U, t, 178.6, { alpha: env(t, 178.6, 200, 0.1, 0.1), U });
      pin(ctx, kx, ky - 130 * U, 'Constantinople', { alpha: env(t, 178.6, 200, 0.3, 0.1), U, side: 'left' });
      dotRings(ctx, kx, ky, 330 * U, clamp((t - 181.3) / 1.6), { rings: 3, alpha: env(t, 181.3, 200, 0.2, 0.1), U, color: '#e0574b', inward: true });
      tag(ctx, kx, ky + 220 * U, 'SURROUNDED FOR ≈ 100 YEARS', { kind: 'yellow', reveal: (t - 184.2) / 0.6, alpha: env(t, 184.2, 200, 0.1, 0.1), U, size: 32 }); }

    // ---- cinematic stills (dissolves)
    const sA = env(t, 41.0, 46.4, 0.9, 1.0);
    cinematic(ctx, W, H, im['bg_Sogut_Frontier_1299.jpg'], t, 41.0, sA);
    const gA = env(t, 153.2, 158.2, 0.7, 0.8);
    if (gA > 0) { ctx.save(); const [sx, sy] = shakeAt(t); ctx.translate(sx * 1.4, sy * 1.4); cinematic(ctx, W, H, im['bg_Gallipoli_1354_Quayside.jpg'], t, 153.2, gA); ctx.restore(); }
    if (gA > 0) mapLabel(ctx, 'GALLIPOLI', W / 2, H * 0.14, { size: 46, spacing: 0.35, alpha: gA * env(t, 153.6, 158.0, 0.4, 0.4), U });
    // night grade during the earthquake night
    dim(ctx, W, H, 0.25 * env(t, 151.6, 158.6, 0.6, 0.8));

    // ---- HUD: minimap + year pill
    const cin = Math.max(sA, gA), dimmed = Math.max(qd, dd, env(t, 116.7, 120.7, 0.3, 0.4));
    minimap(ctx, W, H, im['plate_01_small.jpg'], meta.plates['01'], v, clamp((24 - v.span) / 6) * (1 - cin) * (1 - dimmed), U);
    const [pt, pa] = pillAt(t);
    yearPill(ctx, W, H, pt, pa * (1 - cin) * (1 - dimmed), U);

    // final fade
    const fo = clamp((t - 186.4) / 1.4); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  }

  function multiReveal(v, list, draw) {
    const live = list.filter((r) => r.u > 0); if (!live.length) return;
    ctx.save(); ctx.beginPath();
    live.forEach((r) => { const [x, y] = v.p(r.lon, r.lat), R = r.rDeg * v.k * ease(r.u); ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, Math.PI * 2); });
    ctx.clip(); draw(); ctx.restore();
  }

  return { render, duration: DURATION, sfx, silence: 9999, music: true, vo: 'data/ottoman/vo_3min.wav', cues: {}, shots: [] };
}
