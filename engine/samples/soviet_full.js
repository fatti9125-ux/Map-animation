// How did the Soviets push Germany all the way back to Berlin? — episode 1 (first ~5 min of the VO):
// Volga 1942 hook → Berlin 1945 → three questions → Barbarossa → factories move east → Leningrad & the Road of Life →
// Moscow → Stalingrad & Uranus → Kursk (with Sicily) → across the Dnieper to Kiev.
// Look: the satellite atlas (Blue Marble plates, vivid territories, every element in full colour), same type & layout as
// the Ottoman episode. The front line morphs between the pack's dated snapshots: Axis side steel grey, Soviet side red.
// Assets: data/soviet (prepared from the user's Drive pack with scripts/prep_soviet.py + sat_plates.py; not committed).
import {
  clamp, lerp, ease, env, popIn, smooth, COL, loadImages, cameraPath, View, drawPlates, vignette, tag, icon, pin, mapLabel,
  minimap, yearPill, BOX, flagEl, army, STYLE, setMapStyle, flatFlag,
} from '../src/atlas.js';
import * as P1 from './sov/p1.js';
import * as P2 from './sov/p2.js';
import * as P3 from './sov/p3.js';

export const DURATION = 307.5;
const PARTS = [P1, P2, P3];
const FINE = ['08', '06', '04', '05', '03', '07'];
export const AXIS = '#6f7d90', SOV = '#d23c32', ALLY = '#4aa3d8';

export async function create(canvas, W, H) {
  setMapStyle('sat');
  STYLE.cosLat = true; // the pack's plates are cos-lat corrected around their own centre latitude
  const ctx = canvas.getContext('2d');
  const U = H / 1080;
  const meta = await (await fetch('../data/soviet/soviet.json')).json();
  const SUF = STYLE.suffix;
  const names = new Set(['plate_01', ...FINE, '09'].map((k) => (k.startsWith('plate') ? k : `plate_${k}`) + `${SUF}.jpg`));
  names.add(`plate_01_small${SUF}.jpg`); ['01', ...FINE].forEach((k) => names.add(`plate_${k}_water.png`)); names.add('plate_base_sat.jpg'); names.add('land_matte.png');
  PARTS.forEach((p) => p.IMG.forEach((n) => names.add(/\.(png|jpg)$/.test(n) ? n : `${n}.png`)));
  const im = await loadImages('../data/soviet/img', [...names]);
  Object.keys(im).forEach((k) => { const b = k.replace(/\.png$/, ''); if (b !== k && !im[b]) im[b] = im[k]; });
  const P = (k) => ({ img: im[`plate_${k}${SUF}.jpg`], bb: meta.plates[k] });
  const plates = [P('01'), ...FINE.map(P)];
  const baseBB = (await (await fetch('../data/soviet/img/plate_base_sat.json')).json()).bb;
  const under = [{ img: im['plate_base_sat.jpg'], bb: baseBB }, P('09')];
  const PIN = meta.pins;

  // ------------------------------------------------------------------ front lines (north → south), resampled & morphed
  const N = 120;
  const resample = (pts) => {
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1], out = []; let j = 0;
    for (let k = 0; k < N; k++) { const s = (k / (N - 1)) * L; while (j < pts.length - 2 && d[j + 1] < s) j++; const u = (s - d[j]) / Math.max(1e-9, d[j + 1] - d[j]); out.push([lerp(pts[j][0], pts[j + 1][0], u), lerp(pts[j][1], pts[j + 1][1], u)]); }
    return out;
  };
  const FL = meta.frontLines;
  const LINES = {
    JUN41: FL.June_1941_Pre_Invasion[0],
    // approximate editorial lines between the pack's snapshots
    DEC41: [[29.6, 60.6], [31.0, 59.95], [33.5, 59.6], [31.5, 58.2], [35.9, 56.9], [36.7, 56.3], [37.4, 55.9], [37.6, 54.2], [36.2, 51.7], [37.5, 49.5], [38.8, 47.3], [38.6, 46.9]],
    JAN42: [[29.6, 60.6], [31.0, 59.95], [32.5, 59.4], [31.5, 58.2], [32.0, 57.0], [34.2, 56.5], [35.0, 55.8], [35.2, 55.0], [35.8, 54.3], [36.0, 53.2], [36.7, 52.0], [37.0, 50.6], [37.6, 49.6], [38.8, 47.3], [38.6, 46.9]],
    NOV42: FL.November_1942_Maximum_East[0],
    JUL43: FL.July_1943_Kursk[0],
    DEC43: [[29.6, 60.6], [31.0, 59.95], [31.3, 59.0], [30.5, 57.8], [30.9, 56.3], [30.5, 55.3], [30.7, 54.4], [30.9, 53.2], [30.8, 52.0], [30.3, 51.3], [29.8, 50.6], [30.0, 50.2], [30.6, 49.9], [31.3, 49.6], [32.4, 49.3], [33.6, 48.9], [34.3, 48.3], [34.0, 47.6], [33.3, 46.9], [32.6, 46.6], [33.6, 46.1]],
    MAY45: FL.May_1945_Linkup_Schematic[0],
  };
  ['DEC41', 'JAN42', 'DEC43'].forEach((k) => { LINES[k] = chaikinOpen(LINES[k]); });
  Object.keys(LINES).forEach((k) => { LINES[k] = resample(LINES[k]); });
  // [time, line] keys: hold between keys, morph during [t0, t1]
  const FRONT = [
    [0, 9.6, 'NOV42'], [9.6, 11.6, 'MAY45'], [15.4, 16.8, 'JUN41'], [48.2, 52.8, 'DEC41'], [111.4, 114.6, 'JAN42'],
    [127.9, 136.4, 'NOV42'], [209.9, 213.2, 'JUL43'], [282.2, 289.0, 'MID43'], [302.6, 305.4, 'DEC43'],
  ];
  LINES.MID43 = LINES.JUL43.map((p, i) => [lerp(p[0], LINES.DEC43[i][0], 0.55), lerp(p[1], LINES.DEC43[i][1], 0.55)]);
  const frontAt = (t) => {
    let cur = LINES[FRONT[0][2]];
    for (let i = 1; i < FRONT.length; i++) {
      const [t0, t1, k] = FRONT[i]; if (t < t0) break;
      const u = ease((t - t0) / (t1 - t0)), to = LINES[k];
      cur = u >= 1 ? to : cur.map((p, j) => [lerp(p[0], to[j][0], u), lerp(p[1], to[j][1], u)]);
    }
    return cur;
  };
  const NEUTRAL = [ // carved out of the Axis side: Sweden, Switzerland, Britain & Ireland, Iberia, Turkey
    [[11.0, 58.8], [12.3, 56.1], [14.2, 55.3], [16.5, 56.2], [16.7, 57.8], [18.9, 59.6], [17.3, 61.0], [17.6, 62.6], [21, 65.5], [24, 66], [23, 68.5], [20, 69.2], [15, 66], [12, 64], [12, 61], [11.2, 59.2]],
    [[6, 46.2], [6.9, 47.6], [9.6, 47.7], [10.5, 46.8], [9, 45.8], [7, 45.8]],
    [[-12, 49.8], [1.2, 50.6], [1.9, 51.4], [2.0, 53.5], [-1, 60], [-12, 60]],
    [[-12, 35], [3.4, 35], [3.4, 42.4], [-1.8, 43.45], [-12, 44]],
    [[26.0, 40.0], [26.3, 41.75], [28.0, 42.05], [29.5, 41.3], [45, 41.3], [45, 36], [26, 36]],
  ];
  // the besieged Leningrad pocket: the city and the strip to the Ladoga shore (the sea is clipped by the land matte)
  const lenin = smooth([[29.5, 60.12], [29.75, 59.86], [30.1, 59.72], [30.55, 59.74], [30.85, 59.84], [31.05, 59.95], [31.1, 60.25], [30.85, 60.55], [30.45, 60.62], [29.95, 60.45]], 2);

  // the Stalingrad plate has no Volga drawn as water: stroke it from the pack's river line (map + territory mask)
  const VOLGA = meta.riverNamed['05:Volga'] || [];
  const volga = (c, v, color) => { if (v.span > 14 || v.lon < 38) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = color; c.lineWidth = Math.max(2 * U, 0.02 * v.k);
    VOLGA.forEach((pl) => { c.beginPath(); pl.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }); c.restore(); };
  const off = document.createElement('canvas'); off.width = W; off.height = H; const oc = off.getContext('2d');
  const geoPoly = (c, v, poly) => { c.beginPath(); poly.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); };
  /** territories: Axis side west of the line, Soviet side east, clipped to land (pack matte); a = overall strength */
  function territories(t, v, a) {
    const line = frontAt(t); K.front = line;
    if (a <= 0) return;
    const f = line[0], l = line[line.length - 1];
    const west = [[f[0], 72], ...line, [l[0], 38], [-14, 38], [-14, 72]];
    const east = [[f[0], 72], ...line, [l[0], 38], [95, 38], [95, 72]];
    oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalCompositeOperation = 'source-over'; oc.globalAlpha = 1; oc.clearRect(0, 0, W, H);
    oc.fillStyle = AXIS; geoPoly(oc, v, west); oc.fill();
    oc.fillStyle = SOV; geoPoly(oc, v, east); oc.fill();
    oc.globalAlpha = 1; oc.globalCompositeOperation = 'destination-out'; NEUTRAL.forEach((p) => { geoPoly(oc, v, p); oc.fill(); });
    oc.globalCompositeOperation = 'source-over'; if (t > 60) { oc.fillStyle = SOV; geoPoly(oc, v, lenin); oc.fill(); }
    oc.globalAlpha = 1; oc.globalCompositeOperation = 'destination-in';
    const bb = meta.plates['01'], [x0, y0] = v.p(bb[0], bb[3]), [x1, y1] = v.p(bb[2], bb[1]);
    oc.drawImage(im['land_matte.png'], x0, y0, x1 - x0, y1 - y0);
    // rivers & lakes of the plates on screen stay water (no tint)
    oc.globalCompositeOperation = 'destination-out';
    ['01', ...FINE].forEach((k, i) => { const wm = im[`plate_${k}_water.png`], pa = i === 0 ? 1 : plateAlpha(v, plates[i], plates[0]); if (!wm || pa <= 0) return;
      const b = meta.plates[k], [a0, b0] = v.p(b[0], b[3]), [a1, b1] = v.p(b[2], b[1]); oc.globalAlpha = pa; oc.drawImage(wm, a0, b0, a1 - a0, b1 - b0); });
    oc.globalAlpha = 1; volga(oc, v, '#000');
    oc.globalCompositeOperation = 'source-over';
    // recolour the terrain (hue from the territory, relief from the plate), then a light flat tint on top
    ctx.save(); ctx.globalAlpha = a * 0.9; ctx.globalCompositeOperation = 'color'; ctx.drawImage(off, 0, 0);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a * 0.34; ctx.drawImage(off, 0, 0); ctx.restore();
    // the front itself: dark halo + warm ivory line
    ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); line.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = 'rgba(10,14,18,0.55)'; ctx.lineWidth = 9 * U; ctx.stroke();
    ctx.strokeStyle = '#ffe3b8'; ctx.lineWidth = 3.6 * U; ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------------ helpers shared by the parts
  const K = { ctx, W, H, U, im, meta, PIN, v: null, t: 0, AXIS, SOV, ALLY };
  K.VX = (f) => W * f;
  K.S = (ll, dy = 0) => { const [x, y] = K.v.p(ll[0], ll[1]); return [x, y + dy * U]; };
  K.F = { su: im.g_USSR_Wartime_Flag_Illustrative, de: im.g_German_Army_Neutral_Map_Marker, ro: im.g_Romania_Tricolour, hu: im.g_Hungary_Tricolour,
    it: im.g_Kingdom_of_Italy_Wartime_Illustrative, fi: im.g_Finland, us: im.g_USA_48_Star, uk: im.g_United_Kingdom_Map_Illustration };
  K.T = (x, y, text, t0, t1, o = {}) => tag(ctx, x, y, text, { kind: o.kind || 'white', reveal: (K.t - t0) / (0.25 + text.length * 0.012), alpha: env(K.t, t0, t1, 0.1, 0.45), U, size: o.size || 30, align: o.align || 'center', flag: o.flag || null });
  K.P = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); pin(ctx, x, y, text, { alpha: env(K.t, t0, t1, 0.3, 0.5), U, side: o.side || 'right', star: !!o.star, size: o.size || 26, flag: o.flag || null }); return [x, y]; };
  K.L = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll); mapLabel(ctx, text, x, y, { size: o.size || 40, spacing: o.spacing ?? 0.22, alpha: env(K.t, t0, t1, 0.4, 0.6) * (o.alpha ?? 1), U, serif: !!o.serif, color: o.color, flag: o.flag || null }); };
  K.I = (img, x, y, h, t0, t1, o = {}) => icon(ctx, img, x, y, h * U, { alpha: env(K.t, t0, t1, o.fi ?? 0.3, o.fo ?? 0.5) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip });
  K.A = (img, x, y, h, n, t0, t1, o = {}) => army(ctx, img, x, y, h * U, n, { alpha: env(K.t, t0, t1, o.fi ?? 0.3, 0.5) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, t: K.t, march: o.march || 0, gap: o.gap ?? 0.5, U });
  K.flag = (img, x, y, h, t0, t1, o = {}) => flagEl(ctx, img, x, y, h * U, { alpha: env(K.t, t0, t1, 0.3, 0.5), scale: popIn(K.t, t0), t: K.t, U, pole: o.pole ?? 0.9 });
  K.FLL = (img, ll, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); K.flag(img, x + (o.dx || 0) * U, y, o.h || 40, t0, t1, o); };
  /** a pack graphic (counter, label, symbol) centred at x,y, w = width at 1080p */
  K.G = (img, x, y, w, t0, t1, o = {}) => {
    if (!img) return; const a = env(K.t, t0, t1, o.fi ?? 0.2, 0.45) * (o.alpha ?? 1), sc = o.pop === false ? 1 : popIn(K.t, t0); if (a <= 0 || sc <= 0) return;
    const ww = w * U * sc, hh = ww * img.height / img.width;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.shadowOffsetY = 4 * U;
    if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.drawImage(img, -ww / 2, -hh / 2, ww, hh); } else ctx.drawImage(img, x - ww / 2, y - hh / 2, ww, hh);
    ctx.restore(); if (!o.nobox) BOX(o.kind || 'text', x - ww / 2, y - hh / 2, x + ww / 2, y + hh / 2, a * (sc > 0.7 ? 1 : 0), 'g ' + (o.name || ''));
  };
  /** pack date card, top-left */
  K.date = (img, t0, t1) => { if (!img) return; const w = 330, h = w * img.height / img.width; K.G(img, (40 + w / 2) * U, (40 + h / 2) * U, w, t0, t1, { name: 'date' }); };
  /** pack portrait card (painted / archival, name printed on it), top-right */
  K.card = (img, t0, t1) => { if (!img) return; const a = env(K.t, t0, t1, 0.4, 0.5); if (a <= 0) return; const w = 250 * U, h = w * img.height / img.width, x = W - 40 * U - w, y = 40 * U + (1 - a) * 18 * U;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24 * U; ctx.shadowOffsetY = 6 * U; ctx.drawImage(img, x, y, w, h); ctx.restore(); BOX('el', x, y, x + w, y + h, a, 'card'); };
  K.dim = (a) => { if (a <= 0) return; if (a >= 0.6) BOX('cover', 0, 0, W, H, 1); ctx.fillStyle = `rgba(${STYLE.dimRGB},${a * STYLE.dimK})`; ctx.fillRect(0, 0, W, H); };
  /** polyline arrow in screen space, drawn on with progress u */
  K.arrow = (pts, u, { color = SOV, width = 8, dash = null, head = true, alpha = 1 } = {}) => {
    if (u <= 0 || alpha <= 0 || pts.length < 2) return;
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1] * clamp(u), q = [pts[0]];
    for (let i = 1; i < pts.length; i++) { if (d[i] <= L) q.push(pts[i]); else { const s = (L - d[i - 1]) / (d[i] - d[i - 1]); q.push([lerp(pts[i - 1][0], pts[i][0], s), lerp(pts[i - 1][1], pts[i][1], s)]); break; } }
    if (q.length < 2) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    if (dash) ctx.setLineDash(dash.map((x) => x * U));
    path(); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = (width + 5) * U; ctx.stroke();
    path(); ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.setLineDash([]);
    if (head) { const [x1, y1] = q[q.length - 1]; let k = q.length - 2; while (k > 0 && Math.hypot(q[k][0] - x1, q[k][1] - y1) < 6 * U) k--; const [x0, y0] = q[k];
      const an = Math.atan2(y1 - y0, x1 - x0), Lh = width * 3.4 * U; ctx.fillStyle = color; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2 * U;
      ctx.beginPath(); ctx.moveTo(x1 + Math.cos(an) * Lh * 0.55, y1 + Math.sin(an) * Lh * 0.55); ctx.lineTo(x1 + Math.cos(an + 2.45) * Lh, y1 + Math.sin(an + 2.45) * Lh); ctx.lineTo(x1 + Math.cos(an - 2.45) * Lh, y1 + Math.sin(an - 2.45) * Lh); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  };
  /** a route from the pack (lon/lat polyline + its colour / dash / arrowhead) */
  K.RT = (name, t0, t1, o = {}) => { const r = meta.routes[name]; if (!r) return; const a = env(K.t, t0, t1, 0.15, 0.5) * (o.alpha ?? 1); if (a <= 0) return;
    const col = o.color || (r.color === '#b3bac2' ? '#c3cad3' : r.color === '#d75b52' ? '#e8483c' : r.color);
    r.pts.forEach((pl) => K.arrow(pl.map((p) => K.S(p)), (K.t - t0) / (o.dur || 1.2), { color: col, width: o.width || (r.dash ? 5 : 8), dash: r.dash ? [16, 11] : null, head: o.head ?? r.tip, alpha: a })); };
  K.routePt = (name, u) => { const pl = meta.routes[name].pts[0], d = [0]; for (let i = 1; i < pl.length; i++) d.push(d[i - 1] + Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]));
    const L = d[d.length - 1] * clamp(u); let i = 1; while (i < pl.length - 1 && d[i] < L) i++; const s = (L - d[i - 1]) / Math.max(1e-9, d[i] - d[i - 1]); return [lerp(pl[i - 1][0], pl[i][0], s), lerp(pl[i - 1][1], pl[i][1], s)]; };
  K.Q = (a, b, t0, t1, o = {}) => { const [ax, ay] = K.S(a), [bx, by] = K.S(b), bend = o.bend ?? 0.18, mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
    const pts = Array.from({ length: 31 }, (_, i) => { const s = i / 30; return [(1 - s) ** 2 * ax + 2 * (1 - s) * s * mx + s * s * bx, (1 - s) ** 2 * ay + 2 * (1 - s) * s * my + s * s * by]; });
    K.arrow(pts, (K.t - t0) / (o.dur || 1.0), { color: o.color || SOV, width: o.width || 9, dash: o.dash || null, head: o.head ?? true, alpha: env(K.t, t0, t1, 0.1, 0.5) }); };
  /** glowing river highlight (pack river lines by name, e.g. '08:Dnieper') */
  K.river = (key, a, color = '#8fe3ff') => { const R = meta.riverNamed[key]; if (!R || a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = color; ctx.shadowBlur = 14 * U; ctx.strokeStyle = color;
    R.forEach((pl) => { ctx.beginPath(); pl.forEach((p, i) => { const [x, y] = K.S(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.lineWidth = 5 * U; ctx.stroke(); }); ctx.restore(); };
  /** encirclement ring (screen centre, radii) dashed, drawn on */
  K.ring = (x, y, rx, ry, u, { color = '#c3cad3', alpha = 1, width = 5 } = {}) => { if (u <= 0 || alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.setLineDash([14 * U, 9 * U]);
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = (width + 4) * U; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(u)); ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.restore(); };
  /** falling snow over the whole frame */
  K.snow = (a) => { if (a <= 0) return; ctx.save(); ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 220; i++) { const s = (i * 7919) % 1000 / 1000, r = (i * 104729) % 1000 / 1000, z = 0.4 + ((i * 31) % 10) / 12, sp = 60 + 80 * z;
      const x = ((s * W + Math.sin(K.t * 0.8 + i) * 30 * U + K.t * 25 * U * z) % (W + 20 * U)) - 10 * U, y = ((r * H + K.t * sp * U) % (H + 20 * U)) - 10 * U;
      ctx.globalAlpha = a * (0.35 + 0.5 * z); ctx.beginPath(); ctx.arc(x, y, (1.4 + 2.4 * z) * U, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore(); };
  K.flatFlag = (img, x, y, h) => { if (img) flatFlag(ctx, img, x, y, h * img.width / img.height, h, U); };

  // ------------------------------------------------------------------ camera, year plaque, sfx (concatenated from the parts)
  const moves = PARTS.flatMap((p) => p.moves);
  const cam = cameraPath([30.5, 52.6, 41], moves, 0.008);
  const PILL = PARTS.flatMap((p) => p.pills);
  const pillAt = (t) => { let cur = null, t0 = 0, nx = Infinity; for (let i = 0; i < PILL.length; i++) if (t >= PILL[i][0]) { cur = PILL[i][1]; t0 = PILL[i][0]; nx = PILL[i + 1]?.[0] ?? Infinity; } return [cur, Math.min(clamp((t - t0) / 0.25), clamp((nx - t) / 0.15))]; };
  const shakes = PARTS.flatMap((p) => p.shakes || []);
  const shakeAt = (t) => { let a = 0; shakes.forEach(([a0, a1, amp]) => { a = Math.max(a, env(t, a0, a1, 0.1, 0.7) * amp); }); a *= U; return [Math.sin(t * 71) * a, Math.cos(t * 53) * a * 0.7]; };
  const sfx = PARTS.flatMap((p) => p.sfx).concat(moves.map((m) => [m.t0, 'whoosh', Math.min(2, m.t1 - m.t0), 0.5])).sort((a, b) => a[0] - b[0]);

  function render(t) {
    const c = cam(t), sh = shakeAt(t);
    const v = new View(W, H, c, sh);
    K.v = v; K.t = t;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
    drawPlates(ctx, v, plates, under);
    volga(ctx, v, '#2d7499');
    // territories: softer in city close-ups, off over the factory-relocation map (it runs past the matte)
    const close = lerp(0.7, 1, clamp((v.span - 5) / 12));
    let ta = close * (1 - env(t, 59.2, 72.4, 1.2, 1.4));
    PARTS.forEach((p) => { if (p.terr) ta *= p.terr(t); });
    territories(t, v, ta);
    vignette(ctx, W, H, 0.6);
    let cin = 0, dimmed = 0, nomap = 0;
    PARTS.forEach((p) => { if (t < p.T0 - 1 || t > p.T1 + 1) return; const r = p.draw(K, t) || {}; cin = Math.max(cin, r.cin || 0); dimmed = Math.max(dimmed, r.dim || 0); nomap = Math.max(nomap, r.nomap || 0); });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    minimap(ctx, W, H, im[`plate_01_small${SUF}.jpg`], meta.plates['01'], v, clamp((20 - v.span) / 6) * (1 - cin) * (1 - dimmed) * (1 - nomap), U);
    const [pt, pa] = pillAt(t);
    yearPill(ctx, W, H, pt, pa * (1 - cin) * (1 - dimmed), U);
    const fo = clamp((t - 305.7) / 1.6); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  }

  return { render, duration: DURATION, sfx, silence: 9999, music: true, vo: 'data/soviet/vo_part1.wav', cues: {}, shots: [] };
}

/** how strongly drawPlates shows a finer plate in this view (same rule as atlas.drawPlates) */
function plateAlpha(v, pl, p0) {
  const vb = v.bbox(), vw = vb[2] - vb[0], vh = vb[3] - vb[1], [w, s, e, n] = pl.bb;
  const m = Math.min((vb[0] - w) / vw, (e - vb[2]) / vw, (vb[1] - s) / vh, (n - vb[3]) / vh);
  const base = v.k / (p0.img.width / (p0.bb[2] - p0.bb[0]));
  return clamp(m / 0.06) * clamp((base - 1.05) / 0.6);
}

/** open-polyline corner cutting (keeps the end points) */
function chaikinOpen(p, it = 2) {
  for (let k = 0; k < it; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(p[p.length - 1]); p = q; }
  return p;
}
