// Ottoman Empire — full episode (12:40 VO): 1683 hook → Osman's frontier → Balkans → 1402 → 1453 → the army → Selim →
// Suleiman & Vienna → Lepanto & 1683 → the long retreat → WWI & the Republic → why it rose, lasted and fell.
// Look: the long-form "atlas" layout (relief plates, territory floods, portrait diamonds, painted cutouts, dissolves) in this
// channel's own type & colour: Cinzel / Oswald, ivory + Iznik turquoise (see engine/src/atlas.js).
// Assets: data/ottoman (prepared from the user's Drive pack; not committed). VO: data/ottoman/vo_full.wav.
import {
  clamp, lerp, ease, smooth, env, popIn, COL, loadImages, cameraPath, View, drawPlates, fillGeo, fillUnion, vignette,
  tag, diamond, portraitCard, icon, pin, mapLabel, route, minimap, yearPill, BOX, flagEl, flagImg, army, STYLE,
} from '../src/atlas.js';
import * as P1 from './ott/p1.js';
import * as P2 from './ott/p2.js';
import * as P3 from './ott/p3.js';
import * as P4 from './ott/p4.js';

export const DURATION = 762;
const PARTS = [P1, P2, P3, P4];
const PLATES = ['01', '05', '06', '04', '07', '09', '02', '08', '03'];

// opts (vertical shorts): U = element scale, zoom = camera zoom factor (span / zoom), dy = map shift in px
export async function create(canvas, W, H, opts = {}) {
  const ctx = canvas.getContext('2d');
  const U = opts.U ?? H / 1080;
  const meta = await (await fetch('../data/ottoman/ottoman.json')).json();
  const SUF = STYLE.suffix; // '' or '_teal' (setMapStyle before create)
  const names = new Set([...PLATES.map((k) => `plate_${k}${SUF}.jpg`), `plate_01_small${SUF}.jpg`, STYLE.map === 'sat' ? 'harbour_sat.jpg' : 'harbour.jpg']);
  PARTS.forEach((p) => p.IMG.forEach((n) => names.add(n)));
  const im = await loadImages('../data/ottoman/img', [...names]);
  const plates = PLATES.map((k) => ({ img: im[`plate_${k}${SUF}.jpg`], bb: meta.plates[k] }));
  let under = null; // portrait shorts: a wide Blue Marble base under the plates (scripts/sat_plates.py ... base)
  if (opts.zoom && STYLE.map === 'sat') { const b = await loadImages('../data/ottoman/img', ['plate_base_sat.jpg']); if (b['plate_base_sat.jpg']) under = { img: b['plate_base_sat.jpg'], bb: (await (await fetch('../data/ottoman/img/plate_base_sat.json')).json()).bb }; }
  const G = meta.geo, PIN = meta.pins;
  const LL = {
    sogut: PIN.Sogut, bursa: PIN.Bursa, nico: PIN['Nicomedia (Izmit)'], konst: PIN.Constantinople, gall: PIN.Gallipoli, edirne: PIN.Edirne,
    vienna: PIN.Vienna, crimea: PIN.Crimea, cairo: PIN.Cairo, ankara: PIN.Ankara, kosovo: PIN['Kosovo field'], nicop: PIN['Nicopolis (Nikopol)'],
    chald: PIN['Chaldiran area'], marj: PIN['Marj Dabiq area'], ridan: PIN['Ridaniya (Cairo area)'], mecca: PIN.Mecca, medina: PIN.Medina,
    belgrade: PIN.Belgrade, mohacs: PIN.Mohacs, kahl: PIN.Kahlenberg, lepanto: PIN['Lepanto (Nafpaktos)'], karlo: PIN.Karlowitz,
    buda: PIN.Budapest, galata: PIN.Galata, sevast: PIN.Sevastopol,
  };
  // the pack's dated territory outlines are coarse polygons with long straight edges: subdivide, add a gentle
  // position-seeded wobble and round the corners so borders read like hand-drawn atlas borders (coasts come from the land clip)
  const organic = (poly) => {
    const out = [], n = poly.length;
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d === 0) continue;
      const m = Math.max(1, Math.ceil(d / 0.2)), nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d;
      for (let j = 0; j < m; j++) { const u = j / m; let x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u;
        if (j > 0) { const w = Math.sin(u * Math.PI) * (0.55 * Math.sin(x * 7.3 + y * 5.1) + 0.3 * Math.sin(x * 17.9 - y * 13.7)) * Math.min(0.1, d * 0.06); x += nx * w; y += ny * w; }
        out.push([x, y]); }
    }
    return smooth(out, 2);
  };
  ['1400_Ottoman', '1400_Timurid', '1530_Safavid', '1492_Mamluk', '1492_Hungary', '1700_Habsburg', '1700_Ottoman', '1783_Ottoman', '1880_Ottoman', '1914_Ottoman', '1920_Ottoman']
    .forEach((k) => { if (meta.geo[k]) meta.geo[k] = meta.geo[k].map(organic); });
  const LAND = meta.land, FINE = meta.land.concat(meta.landMore), ALL = FINE.concat(meta.landWide);
  const blob = (lon, lat, r, seed = 1) => [Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2, k = r * (1 + 0.16 * Math.sin(3 * a + seed) + 0.08 * Math.sin(5 * a + 2 * seed)); return [lon + Math.cos(a) * k * 1.25, lat + Math.sin(a) * k]; })];

  // hand-drawn regions (approximate), clipped to the plate-derived land mask
  const R = {
    BEYLIK0: blob(30.05, 40.05, 0.42, 2),
    BYZ_ASIA: smooth([[26.1, 39.9], [26.4, 40.45], [27.2, 40.5], [28.1, 40.42], [28.9, 40.5], [29.0, 41.1], [29.4, 41.25], [30.2, 41.25], [30.7, 41.05], [30.55, 40.6], [29.95, 40.45], [29.55, 40.25], [29.25, 40.15], [28.6, 40.05], [27.7, 40.0], [26.9, 40.05], [26.4, 39.75]]),
    BYZ_THRACE: smooth([[22.6, 40.4], [22.9, 41.0], [23.6, 41.35], [24.6, 41.5], [25.6, 41.75], [26.6, 42.1], [27.6, 42.3], [28.3, 41.95], [29.25, 41.3], [29.1, 40.95], [28.3, 40.95], [27.3, 40.75], [26.95, 40.62], [26.75, 40.42], [26.45, 40.15], [26.2, 39.95], [25.9, 40.0], [25.4, 40.7], [24.4, 40.75], [23.5, 40.2]]),
    BYZ_CITY: smooth([[28.25, 41.05], [28.35, 41.35], [28.7, 41.45], [29.15, 41.3], [29.12, 40.98], [28.7, 40.95]]),
    OTT_1326: smooth([[28.7, 39.75], [28.75, 40.25], [29.25, 40.42], [29.75, 40.55], [30.35, 40.45], [30.75, 40.15], [30.6, 39.65], [29.9, 39.45], [29.2, 39.5]]),
    OTT_ASIA: smooth([[26.0, 39.7], [26.4, 40.45], [27.2, 40.55], [28.1, 40.45], [28.95, 40.55], [29.03, 41.08], [29.4, 41.3], [30.4, 41.25], [31.2, 41.0], [31.3, 40.3], [30.9, 39.5], [29.9, 39.2], [28.6, 39.2], [27.4, 39.3], [26.5, 39.3]]),
    OTT_GALL: smooth([[25.95, 40.0], [26.2, 40.35], [26.55, 40.65], [27.0, 40.7], [26.9, 40.45], [26.45, 40.1], [26.15, 39.9]]),
    OTT_THRACE: smooth([[25.6, 40.75], [25.85, 41.3], [26.05, 41.95], [26.7, 42.2], [27.45, 41.9], [28.0, 41.45], [28.2, 41.1], [27.4, 40.95], [26.9, 40.6], [26.4, 40.75]]),
    // Hungary after Mohács (1526 →): Habsburg 'Royal Hungary' arc (west & north) and Transylvania (east)
    ROYAL_HU: smooth([[16.1, 46.4], [16.6, 47.9], [17.2, 48.1], [18.3, 48.4], [19.6, 48.6], [20.9, 48.9], [21.9, 48.8], [22.1, 48.4], [21.2, 48.05], [20.1, 47.95], [18.9, 47.75], [18.0, 47.55], [17.4, 47.1], [16.9, 46.3]]),
    OTT_HU: organic([[16.9, 46.3], [17.4, 47.1], [18.0, 47.55], [18.9, 47.75], [20.1, 47.95], [21.2, 48.05], [21.3, 46.9], [21.6, 46.1], [22.6, 45.6], [22.6, 44.6], [16.4, 44.6], [15.9, 45.2], [16.3, 45.9]]),
    TRANSYL: smooth([[21.9, 47.9], [23.2, 48.0], [24.6, 47.6], [25.9, 47.2], [26.2, 46.2], [25.6, 45.6], [24.2, 45.55], [22.6, 45.6], [21.6, 46.1], [21.3, 46.9]]),
  };

  // ------------------------------------------------------------------ helpers shared by the parts
  // portrait (shorts): the parts draw in a landscape-shaped frame (FW × FH) centred on the map; full-screen layers
  // (map, cinematic backgrounds, dims, cards) still use the whole canvas. Landscape: the frame IS the canvas.
  const FW = opts.zoom ? 1920 * U : W, FH = opts.zoom ? 1080 * U : H, FX = (W - FW) / 2, FY = (H - FH) / 2 + (opts.dy || 0);
  const K = { ctx, W: FW, H: FH, U, im, meta, G, LL, R, LAND, FINE, ALL, blob, v: null, t: 0, fx: FX, fy: FY, hz: opts.hz || 1, vx0: -FX, vw: W, portrait: !!opts.zoom };
  K.VX = (f) => K.vx0 + K.vw * f; // x at fraction f of the VISIBLE width (frame coords)
  STYLE.frame = opts.zoom ? { x: FX, y: FY, W, H } : null;
  K.S = (ll, dy = 0) => { const [x, y] = K.v.p(ll[0], ll[1]); return [x - FX, y - FY + dy * U]; };
  /** tag with typewriter timing derived from its length */
  K.T = (x, y, text, t0, t1, o = {}) => tag(ctx, x, y, text, { kind: o.kind || 'white', reveal: (K.t - t0) / (0.25 + text.length * 0.012), alpha: env(K.t, t0, t1, 0.1, 0.45), U, size: o.size || 30, align: o.align || 'center', flag: o.flag || null });
  K.P = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); pin(ctx, x, y, text, { alpha: env(K.t, t0, t1, 0.3, 0.5), U, side: o.side || 'right', star: !!o.star, size: o.size || 26, flag: o.flag || null }); return [x, y]; };
  K.L = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll); mapLabel(ctx, text, x, y, { size: o.size || 40, spacing: o.spacing ?? 0.22, alpha: env(K.t, t0, t1, 0.4, 0.6) * (o.alpha ?? 1), U, serif: !!o.serif, color: o.color, flag: o.flag || null }); };
  K.D = (img, x, y, s, label, t0, t1, o = {}) => {
    const a = env(K.t, t0, t1, 0.25, 0.5), sc = popIn(K.t, t0);
    diamond(ctx, img, x, y, s * U, { label, alpha: a, scale: sc, glow: o.glowAt ? env(K.t, o.glowAt[0], o.glowAt[1], 0.3, 0.5) : 0, U });
    if (o.greyAt) diamond(ctx, img, x, y, s * U, { label, alpha: a * clamp((K.t - o.greyAt) / 0.6), grey: 1, scale: sc, U });
  };
  K.I = (img, x, y, h, t0, t1, o = {}) => icon(ctx, img, x, y, h * U, { alpha: env(K.t, t0, t1, o.fi ?? 0.3, 0.5) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, grey: o.greyAt && K.t > o.greyAt ? clamp((K.t - o.greyAt) / 0.5) * 0.85 : 0 });
  K.card = (img, name, t0, t1, o = {}) => { ctx.save(); ctx.translate(-FX, -FY); portraitCard(ctx, W, img, name, env(K.t, t0, t1, 0.4, 0.5), U, opts.cardY ? { ...o, y: opts.cardY / U } : o); ctx.restore(); };
  K.R = (a, b, t0, t1, o = {}) => { const [ax, ay] = Array.isArray(a[0]) ? a : K.S(a), [bx, by] = K.S(b); const bend = (o.bend ?? 0.2), mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
    route(ctx, [ax, ay], [mx, my], [bx, by], (K.t - t0) / (o.dur || 1.0), { color: o.color || '#ecd9a8', width: o.width || 6, dash: o.dash || [22, 16], alpha: env(K.t, t0, t1, 0.1, 0.5), U }); };
  K.puff = (x, y, t0, s = 260) => { const d = im.Siege_Dust_Puff, u = clamp((K.t - t0) / 1.6); if (!d || u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85; const w = (s + s * 0.5 * u) * U; ctx.drawImage(d, x - w / 2, y - w * 0.6, w, w * 0.6); ctx.restore(); };
  K.mark = (img, x, y, s, t0, t1) => { if (!img) return; const a = env(K.t, t0, t1, 0.08, 0.5), sc = popIn(K.t, t0, 0.25), w = s * U * sc; if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(img, x - w / 2, y - w / 2 * img.height / img.width, w, w * img.height / img.width); ctx.restore(); };
  // waving flag, cloth centred at x,y (h = cloth height at 1080p); o.greyAt fades it to grey (a defeated power)
  K.flag = (img, x, y, h, t0, t1, o = {}) => flagEl(ctx, img, x, y, h * U, { alpha: env(K.t, t0, t1, 0.3, 0.5), scale: popIn(K.t, t0), t: K.t, U, grey: o.greyAt ? clamp((K.t - o.greyAt) / 0.6) : 0, pole: o.pole ?? 0.9 });
  K.FL = (img, ll, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); K.flag(img, x + (o.dx || 0) * U, y, o.h || 40, t0, t1, o); };
  K.flags = { hu: flagImg('hu'), at: flagImg('at'), eg: flagImg('eg'), sy: flagImg('sy'), gr: flagImg('gr'), ru: flagImg('ru'), de: flagImg('de1914'), fr: flagImg('fr'), uk: flagImg('uk') };
  /** marching / standing army: n cutouts; o.march = 1 bobs the steps */
  K.A = (img, x, y, h, n, t0, t1, o = {}) => army(ctx, img, x, y, h * U, n, { alpha: env(K.t, t0, t1, o.fi ?? 0.3, 0.5) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, grey: o.greyAt && K.t > o.greyAt ? clamp((K.t - o.greyAt) / 0.5) * 0.85 : 0, t: K.t, march: o.march || 0, gap: o.gap ?? 0.5, U });
  K.flash = (x, y, t0, s = 200) => { const f = im.Bombard_Muzzle_Flash, u = clamp((K.t - t0) / 0.5); if (!f || u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = 1 - u; ctx.globalCompositeOperation = 'lighter'; const w = s * U * (0.7 + 0.6 * u); ctx.drawImage(f, x - w / 2, y - w / 2 * f.height / f.width, w, w * f.height / f.width); ctx.restore(); };
  K.dim = (a) => { if (a <= 0) return; if (a >= 0.6) BOX('cover', 0, 0, W, H, 1); ctx.fillStyle = STYLE.map !== 'atlas' ? `rgba(${STYLE.dimRGB},${a * STYLE.dimK})` : `rgba(6,12,14,${a})`; ctx.fillRect(-FX, -FY, W, H); };

  // ------------------------------------------------------------------ camera, year plaque, sfx (concatenated from the parts)
  const cam = cameraPath([27.1, 35.0, 78.2], PARTS.flatMap((p) => p.moves), 0.009);
  const PILL = PARTS.flatMap((p) => p.pills);
  const pillAt = (t) => { let cur = null, t0 = 0, nx = Infinity; for (let i = 0; i < PILL.length; i++) if (t >= PILL[i][0]) { cur = PILL[i][1]; t0 = PILL[i][0]; nx = PILL[i + 1]?.[0] ?? Infinity; } return [cur, Math.min(clamp((t - t0) / 0.25), clamp((nx - t) / 0.15))]; };
  const shakes = PARTS.flatMap((p) => p.shakes || []);
  const shakeAt = (t) => { let a = 0; shakes.forEach(([a0, a1, amp]) => { a = Math.max(a, env(t, a0, a1, 0.1, 0.7) * amp); }); a *= U; return [Math.sin(t * 71) * a, Math.cos(t * 53) * a * 0.7]; };
  K.shakeAt = shakeAt;
  const sfx = PARTS.flatMap((p) => p.sfx).sort((a, b) => a[0] - b[0]);

  // ------------------------------------------------------------------ territories through time
  function territories(t, v) {
    const clip = v.span < 16 ? FINE : ALL, S = K.S;
    const lay = (polys, o = {}) => ({ polys, ...o });
    const rv = (ll, t0, d = 1.8, r = 1, deg = 0) => ({ lon: ll[0], lat: ll[1], u: clamp((t - t0) / d), r, deg });
    // 1683 hook (0–18 s): floods from Constantinople, recedes into Söğüt
    const peakIn = clamp((t - 0.6) / 2.0), peakOut = clamp((t - 16.3) / 1.6);
    if (t < 18.2) fillGeo(ctx, v, G['1683_Ottoman_Peak'], { color: COL.ottoman, alpha: 0.62, lw: 1.6, reveal: { lon: peakOut > 0 ? LL.sogut[0] : LL.konst[0], lat: peakOut > 0 ? LL.sogut[1] : LL.konst[1], u: peakOut > 0 ? 1 - peakOut : peakIn } }, U);

    // ---- other powers
    const byzA = env(t, 48.3, 346.0, 1.0, 1.2) * (1 - 0.35 * env(t, 97.0, 112.8, 0.8, 0.8)) * (1 + 0.5 * env(t, 72.6, 74.8, 0.3, 0.6) + 0.4 * env(t, 90.2, 92.4, 0.3, 0.6));
    if (byzA > 0) {
      const byzRev = { lon: LL.konst[0], lat: LL.konst[1], u: clamp((t - 48.4) / 1.6) };
      fillGeo(ctx, v, [R.BYZ_ASIA], { color: COL.byz, alpha: 0.5 * byzA * (1 - clamp((t - 145.0) / 1.5)), reveal: byzRev, clip: LAND, hatch: t > 125.5 ? `rgba(255,255,255,${0.3 * clamp((t - 125.5) / 1.0)})` : false }, U);
      fillGeo(ctx, v, [R.BYZ_THRACE], { color: COL.byz, alpha: 0.5 * byzA * (1 - clamp((t - 168.6) / 1.6)), reveal: byzRev, clip: LAND }, U);
    }
    // Timur (1402)
    const timA = env(t, 212.4, 238.6, 1.0, 1.4);
    if (timA > 0) fillUnion(ctx, v, [lay(G['1400_Timurid'], { reveal: rv([60, 38], 212.4, 2.6) })], { color: '#6f9550', alpha: 0.55 * timA, clip }, U);
    // Safavids (1514), Mamluks (1516-17)
    const safA = env(t, 416.0, 432.5, 1.2, 1.0);
    if (safA > 0) fillUnion(ctx, v, [lay(G['1530_Safavid'], { reveal: rv([51.7, 32.6], 416.0, 2.0) })], { color: '#4f9a6c', alpha: 0.55 * safA, clip }, U);
    const mamA = env(t, 432.8, 452.0, 1.2, 1.4) * (t > 442 ? lerp(1, 0.55, clamp((t - 442) / 1.0)) : 1);
    if (mamA > 0) fillUnion(ctx, v, [lay(G['1492_Mamluk'], { reveal: rv(LL.cairo, 432.8, 2.2) })], { color: '#d39a3c', alpha: 0.55 * mamA, clip }, U);
    // Hungary (1526) and its split; Habsburgs at Karlowitz (1699)
    const huA = env(t, 497.2, 517.6, 1.0, 1.0);
    if (huA > 0) fillUnion(ctx, v, [lay(G['1492_Hungary'], { reveal: rv(LL.buda, 497.2, 1.8) })], { color: '#7f9a52', alpha: 0.55 * huA, clip, hatch: t > 504.2 ? `rgba(255,255,255,${0.35 * clamp((t - 504.2) / 0.8)})` : false }, U);
    const habA = env(t, 517.0, 535.0, 0.9, 1.0);
    if (habA > 0) { fillUnion(ctx, v, [lay([R.ROYAL_HU], { reveal: rv(LL.vienna, 517.0, 1.6) })], { color: '#c8a83c', alpha: 0.55 * habA, clip: FINE }, U);
      fillUnion(ctx, v, [lay([R.TRANSYL], { reveal: rv([24.0, 46.6], 520.6, 1.4) })], { color: '#8a6fb0', alpha: 0.55 * habA, clip: FINE }, U); }
    const hab2 = env(t, 625.8, 652.0, 1.2, 1.2);
    if (hab2 > 0) fillUnion(ctx, v, [lay(G['1700_Habsburg'], { reveal: rv(LL.vienna, 625.8, 2.0) })], { color: '#c8a83c', alpha: 0.5 * hab2, clip }, U);

    // ---- the Ottoman state: one union layer so overlapping stages never double up
    const L = [];
    const b0 = clamp((t - 17.6) / 0.8) * (1 - clamp((t - 135.6) / 0.8));
    if (b0 > 0) { const g = 1 + 0.25 * ease((t - 94.9) / 1.4); L.push(lay([R.BEYLIK0[0].map(([lo, la]) => [30.05 + (lo - 30.05) * g, 40.05 + (la - 40.05) * g])], { alpha: b0 })); }
    const early = 1 - clamp((t - 606.0) / 1.2); // hand-drawn & cumulative stages give way to the 1683 trace
    if (t > 134.9 && t < 147.2) L.push(lay([R.OTT_1326], { clip: LAND, reveal: rv(LL.sogut, 134.9, 1.8, 0.35), alpha: 1 - clamp((t - 146.5) / 0.6) }));
    if (t > 145.2) L.push(lay([R.OTT_ASIA], { clip: LAND, reveal: rv(LL.bursa, 145.2, 2.0, 0.6), alpha: early }));
    if (t > 161.6) L.push(lay([R.OTT_GALL], { clip: LAND, reveal: rv(LL.gall, 161.6, 1.2, 0.25), alpha: early }));
    if (t > 166.6) L.push(lay([R.OTT_THRACE], { clip: LAND, reveal: rv(LL.gall, 166.6, 2.6, 0.6), alpha: early }));
    if (t > 194.0) L.push(lay(G['1400_Ottoman'], { reveal: rv(LL.edirne, 194.0, 2.6), alpha: early }));
    if (t > 264.6) L.push(lay(G.Acquisitions_1359_to_1451, { reveal: rv(LL.edirne, 264.6, 2.0), alpha: early }));
    if (t > 346.2) L.push(lay([R.BYZ_CITY], { clip: LAND, reveal: rv(LL.konst, 346.2, 1.2, 0.3), alpha: early }));
    if (t > 404.8) { L.push(lay(G.Acquisitions_1451_to_1481, { reveal: rv(LL.konst, 404.8, 2.4), alpha: early })); L.push(lay(G.Acquisitions_1481_to_1512, { reveal: rv(LL.konst, 405.4, 2.4), alpha: early })); }
    if (t > 429.9) L.push(lay(G.Acquisitions_1512_to_1520, { reveal: rv(LL.chald, 429.9, 1.6, 1, 5.5), alpha: early }));
    if (t > 450.1) L.push(lay(G.Acquisitions_1512_to_1520, { reveal: rv(LL.marj, 450.1, 2.6), alpha: early }));
    if (t > 517.6) L.push(lay([R.OTT_HU], { reveal: rv(LL.buda, 517.6, 1.6), alpha: early }));
    if (t > 549.0) L.push(lay(G.Acquisitions_1520_to_1566, { reveal: rv(LL.konst, 549.0, 2.6), alpha: early }));
    if (t > 549.6) L.push(lay(G.Acquisitions_1566_to_1683, { reveal: rv(LL.konst, 549.6, 2.6), alpha: early }));
    // dated snapshots after the peak (shrinking: the newer, smaller map appears at full strength, the lost land fades)
    const snap = [[606.0, '1683_Ottoman_Peak'], [625.6, '1700_Ottoman'], [637.4, '1783_Ottoman'], [645.0, '1880_Ottoman'], [653.6, '1914_Ottoman'], [673.4, '1920_Ottoman']];
    snap.forEach(([t0, name], i) => { const nx = snap[i + 1]?.[0] ?? 679.4; if (t < t0 || t > nx + 1.6) return;
      L.push(lay(G[name], { alpha: (i === 0 ? clamp((t - t0) / 1.2) : 1) * (1 - clamp((t - nx) / 1.6)) })); });
    // 1402–1413: the state cracks (hatched, paler), then reunites
    const crack = env(t, 228.4, 250.6, 0.8, 1.2);
    const glowU = 18 * env(t, 249.6, 253.0, 0.3, 1.2) + 10;
    fillUnion(ctx, v, L, { color: COL.ottoman, alpha: 0.6 * (1 - 0.4 * crack) * (1 - clamp((t - 679.4) / 1.0)), clip, glow: glowU, hatch: crack > 0 ? `rgba(20,10,10,${0.45 * crack})` : false }, U);
    if (byzA > 0) fillGeo(ctx, v, [R.BYZ_CITY], { color: COL.byz, alpha: 0.75 * env(t, 168.6, 346.0, 1.2, 1.2), clip: LAND, glow: 16 * env(t, 178.0, 190, 0.6, 1.0) }, U);
    // the Republic (1923) and the closing ghost of the 1683 map
    const tr = env(t, 679.4, 697.0, 1.4, 1.4);
    if (tr > 0) fillUnion(ctx, v, [lay(G.Modern_Turkiye_Outline, { reveal: rv(LL.ankara, 679.4, 1.8) })], { color: '#d8433b', alpha: 0.62 * tr, clip, glow: 14 }, U);
    const ghost = env(t, 754.0, 770, 2.0, 0.1);
    if (ghost > 0) fillUnion(ctx, v, [lay(G['1683_Ottoman_Peak'], { reveal: rv(LL.konst, 754.0, 3.0) })], { color: COL.ottoman, alpha: 0.32 * ghost, clip, edge: 'rgba(255,240,220,0.95)', lw: 2.2 }, U);
  }

  // ------------------------------------------------------------------ render
  function render(t) {
    const c = cam(t), sh = shakeAt(t);
    const v = new View(W, H, opts.zoom ? [c[0], c[1], c[2] / (opts.zoomAt ? opts.zoomAt(t) : opts.zoom)] : c, [sh[0], sh[1] + (opts.dy || 0)]);
    K.v = v; K.t = t;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
    drawPlates(ctx, v, plates, under);
    territories(t, v);
    vignette(ctx, W, H, 0.6);
    let cin = 0, dimmed = 0, nomap = 0;
    ctx.save(); ctx.translate(FX, FY);
    PARTS.forEach((p) => { if (t < p.T0 - 1 || t > p.T1 + 1) return; const r = p.draw(K, t) || {}; cin = Math.max(cin, r.cin || 0); dimmed = Math.max(dimmed, r.dim || 0); nomap = Math.max(nomap, r.nomap || 0); });
    ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    minimap(ctx, W, H, im[`plate_01_small${SUF}.jpg`], meta.plates['01'], v, clamp((24 - v.span) / 6) * (1 - cin) * (1 - dimmed) * (1 - nomap), U);
    const [pt, pa] = pillAt(t);
    yearPill(ctx, W, H, pt, pa * (1 - cin) * (1 - dimmed), U);
    const fo = clamp((t - 759.6) / 1.8); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  }

  return { render, duration: DURATION, sfx, silence: 9999, music: true, vo: 'data/ottoman/vo_full.wav', cues: {}, shots: [] };
}
