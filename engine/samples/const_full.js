// Why couldn't anyone take Constantinople for 1,000 years? — the full episode (0:00–21:58). const_rest.js renders 4:51 → end.
// Look: the satellite atlas matched to the user's "How Did America Become Independent" reference — NASA Blue Marble colour
// (deep-blue sea, green/brown land) with the pack's own coastlines and hill-shading (scripts/sat_plates.py), vivid
// territories, flags at every power, pins, the pack's own navy-and-gold graphics (date pills, labels, stat cards, the
// WALLS / SEA / CHAIN defence icons), painted portraits and cutouts. Close-ups of the city use the pack's peninsula
// schematic recoloured to the same satellite palette; its stage layers (water glows, walls, chain, arrows) are drawn on.
// Assets: data/const (user's Drive pack, prepared by scripts/prep_const.py + sat_plates.py; not committed).
import { clamp, lerp, ease, env, popIn, loadImages, cameraPath, View, drawPlates, vignette, icon, army, BOX, STYLE, setMapStyle, minimap, flagEl, diamond } from '../src/atlas.js';

export const DURATION = 1318.8;
// parts load one by one: a part that fails to load becomes empty (and says so on screen) instead of breaking the rest
const PART_FILES = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'];
let PARTS = null;
const PLATES0 = ['01', '03', '07', '02']; // plates of the parts that don't list their own
export const C = { gold: '#f0c273', cream: '#fcf0da', ink: '#18242c', navy: 'rgba(24,38,46,0.95)', red: '#e07766', blue: '#9ed2e5', purple: '#8e5bd0' };

export async function create(canvas, W, H, opts = {}) {
  setMapStyle('sat'); STYLE.cosLat = true;
  const ctx = canvas.getContext('2d');
  const U = opts.U ?? H / 1080;
  const OFF = opts.off || 0, END = opts.end || DURATION;
  // portrait (shorts): the parts draw in a frame as wide as the screen and 1080·U tall, centred on the map, so screen-anchored
  // graphics stay visible; full-screen layers (map, illustrations, dims, snow, the city schematic) still cover the whole canvas.
  // Landscape: the frame IS the canvas.
  const FW = W, FH = opts.zoom ? 1080 * U : H, FX = (W - FW) / 2, FY = (H - FH) / 2 + (opts.dy || 0);
  PARTS = await Promise.all(PART_FILES.map((n) => import(`./cst/${n}.js`).catch((e) => ({ T0: 0, T1: 99999, IMG: [], ERR: `${n}: ${e.message}`, draw: () => ({}) }))));
  const ACT = PARTS.filter((p) => p.T1 > OFF - 2 && p.T0 < END + 2); // parts inside the rendered range (only their images load)
  const meta = await (await fetch('../data/const/const.json')).json();
  const words = (await (await fetch('../data/const/vo_full_words.json')).json()).words;
  const PLATES = [...new Set(ACT.flatMap((p) => p.PLATES || PLATES0))].sort((a, b) => (meta.plates[b][2] - meta.plates[b][0]) - (meta.plates[a][2] - meta.plates[a][0]));
  const names = new Set([...PLATES.map((k) => `plate_${k}_sat.jpg`), 'plate_01_small_sat.jpg', 'plate_base_sat.jpg', 'city_sat.jpg', 'matte_03.png']);
  const svgs = new Set();
  ACT.forEach((p) => p.IMG.forEach((n) => (n.endsWith('.svg') ? svgs.add(n) : names.add(n))));
  const im = await loadImages('../data/const/img', [...names]);
  await Promise.all([...svgs].map((n) => new Promise((res) => { const i = new Image(); i.onload = () => { im[n] = i; res(); }; i.onerror = () => res(); i.src = `../data/const/img/${n}`; })));
  Object.keys(im).forEach((k) => { const b = k.replace(/\.(png|jpg|svg)$/, ''); if (b !== k && !im[b]) im[b] = im[k]; });
  const plates = PLATES.map((k) => ({ img: im[`plate_${k}_sat.jpg`], bb: meta.plates[k] }));
  const under = { img: im['plate_base_sat.jpg'], bb: [-40.0, -26.0, 110.0, 84.0] };
  // the land mattes are greyscale (white = land): turn each into an alpha mask once, for destination-in clipping
  Object.keys(im).filter((k) => /^matte_\d\d\.png$/.test(k)).forEach((k) => { const m = im[k], c = document.createElement('canvas'); c.width = m.width; c.height = m.height; const g = c.getContext('2d'); g.drawImage(m, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), px = d.data; for (let i = 0; i < px.length; i += 4) { px[i + 3] = px[i]; px[i] = px[i + 1] = px[i + 2] = 255; }
    g.putImageData(d, 0, 0); im[k.slice(0, -4)] = c; });
  const PIN = meta.pins;

  // ------------------------------------------------------------------ the Roman standard (procedural labarum: purple field, gold chi-rho)
  const labarum = (() => { const c = document.createElement('canvas'); c.width = 600; c.height = 400; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 400); gr.addColorStop(0, '#7b3fb8'); gr.addColorStop(1, '#5a2a8c'); g.fillStyle = gr; g.fillRect(0, 0, 600, 400);
    g.strokeStyle = '#f0c273'; g.lineWidth = 10; g.strokeRect(18, 18, 564, 364);
    g.lineCap = 'round'; g.lineWidth = 30; g.beginPath(); g.moveTo(215, 95); g.lineTo(385, 305); g.moveTo(385, 95); g.lineTo(215, 305); g.stroke();
    g.beginPath(); g.moveTo(300, 70); g.lineTo(300, 330); g.stroke(); g.lineWidth = 26; g.beginPath(); g.arc(328, 125, 46, -Math.PI / 2, Math.PI / 2); g.lineTo(300, 171); g.stroke();
    return c; })();

  // ------------------------------------------------------------------ city schematic: layers as Path2D + sampled polylines (draw-on)
  const NS = 'http://www.w3.org/2000/svg';
  const CITY = {};
  Object.entries(meta.city).forEach(([name, els]) => {
    CITY[name] = els.map((e) => {
      const o = { ...e, sw: +(e['stroke-width'] || 0), op: +(e.opacity ?? 1), fop: +(e['fill-opacity'] ?? 1) };
      if (e.k === 'path') {
        o.p2 = new Path2D(e.d); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', e.d);
        let L = 0; try { L = p.getTotalLength(); } catch (err) { L = 0; }
        o.len = L; o.pts = L > 0 ? Array.from({ length: 121 }, (_, i) => { const q = p.getPointAtLength((L * i) / 120); return [q.x, q.y]; }) : [];
        o.dash = e['stroke-dasharray'] ? e['stroke-dasharray'].split(/[ ,]+/).map(Number) : null;
      }
      return o;
    });
  });

  // ------------------------------------------------------------------ helpers shared by the parts
  const K = { ctx, W: FW, H: FH, U, im, meta, PIN, C, v: null, t: 0, labarum, CITY, portrait: !!opts.zoom, fx: FX, fy: FY };
  K.VX = (f) => -FX + W * f; // x at fraction f of the VISIBLE width (frame coords)
  K.VY = (f) => -FY + H * f;
  // ---- VO cues: K.cue('exact phrase', notBefore) = start time of the first match at or after notBefore (word timings)
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, ''), WN = words.map((w) => norm(w[2])), memo = new Map();
  K.missing = [];
  K.cue = (phrase, after = 0) => { const key = phrase + '@' + after; if (memo.has(key)) return memo.get(key);
    const tk = phrase.split(/\s+/).map(norm).filter(Boolean); let r = null;
    for (let i = 0; i < words.length && r == null; i++) { if (words[i][0] < after - 0.05) continue; if (tk.every((x, j) => WN[i + j] === x)) r = words[i][0]; }
    if (r == null) { K.missing.push(`${phrase}@${after}`); console.warn('CUE MISSING', phrase, after); r = after; }
    memo.set(key, r); return r; };
  K.cueEnd = (phrase, after = 0) => { const t0 = K.cue(phrase, after), n = phrase.split(/\s+/).filter((x) => norm(x)).length; const i = words.findIndex((w) => Math.abs(w[0] - t0) < 1e-6); return i >= 0 ? words[Math.min(words.length - 1, i + n - 1)][1] : t0; };
  const ea = (t0, t1, fi = 0.3, fo = 0.45) => env(K.t, t0, t1, fi, fo);
  K.ea = ea;
  K.S = (ll, dy = 0) => { const [x, y] = K.v.p(ll[0], ll[1]); return [x - FX, y - FY + dy * U]; };
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  K.rr = rr;
  /** a pack graphic (label, date pill, stat card, badge, HUD icon …) centred at x,y; w = width at 1080p */
  K.G = (img, x, y, w, t0, t1, o = {}) => {
    if (typeof img === 'string') img = im[img]; if (!img) return;
    const a = ea(t0, t1, o.fi ?? 0.2, o.fo ?? 0.4) * (o.alpha ?? 1), sc = o.pop === false ? 1 : popIn(K.t, t0); if (a <= 0 || sc <= 0) return;
    const ww = w * U * sc, hh = ww * img.height / img.width;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.shadowOffsetY = 4 * U;
    if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 30 * U; ctx.shadowOffsetY = 0; }
    ctx.drawImage(img, x - ww / 2, y - hh / 2, ww, hh); ctx.restore();
    if (!o.nobox) BOX(o.kind || 'text', x - ww / 2, y - hh / 2, x + ww / 2, y + hh / 2, a * (sc > 0.7 ? 1 : 0), 'g ' + (img.src || '').split('/').pop());
    return [ww, hh];
  };
  K.GL = (img, ll, w, t0, t1, o = {}) => { const [x, y] = K.S(ll); return K.G(img, x + (o.dx || 0) * U, y + (o.dy || 0) * U, w, t0, t1, o); };
  /** date pill (the pack's own) at the top centre */
  K.date = (img, t0, t1, w = 230) => K.G(img, FW / 2, 78 * U, w, t0, t1, { fi: 0.25 });
  /** portrait card (the pack's own) at the right, sliding in */
  K.card = (img, t0, t1, o = {}) => { if (typeof img === 'string') img = im[img]; if (!img) return; const a = ea(t0, t1, 0.4, 0.45); if (a <= 0) return;
    const w = (o.w || 290) * U, h = w * img.height / img.width, x = (o.x ?? FW - 60 * U - w) + (1 - ease(clamp((K.t - t0) / 0.5))) * 80 * U, y = (o.y ?? 150) * U;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 26 * U; ctx.shadowOffsetY = 8 * U; ctx.drawImage(img, x, y, w, h); ctx.restore();
    BOX('text', x, y, x + w, y + h, a, 'card'); };
  /** place pin in the pack's style: cream dot, short leader, navy box with a gold rim and cream caps */
  K.P = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); const a = ea(t0, t1, 0.3, 0.45); if (a <= 0) return [x, y];
    const sc = popIn(K.t, t0), size = (o.size || 25) * U, side = o.side || 'right';
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8 * U;
    if (o.star) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.45 : 1) * 17 * U, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill(); ctx.lineWidth = 3 * U; ctx.strokeStyle = C.ink; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(0, 0, 9 * U, 0, Math.PI * 2); ctx.fillStyle = '#ffe5ac'; ctx.fill(); ctx.lineWidth = 3.5 * U; ctx.strokeStyle = C.ink; ctx.stroke(); }
    ctx.shadowColor = 'transparent';
    if (text) {
      ctx.font = `800 ${size}px Montserrat`; const tw = ctx.measureText(text).width, bw = tw + size * 1.1, bh = size * 1.75, dir = side === 'left' ? -1 : 1, lx = dir * 26 * U, ly = -22 * U;
      ctx.strokeStyle = '#c0a57b'; ctx.lineWidth = 2.5 * U; ctx.beginPath(); ctx.moveTo(dir * 8 * U, -6 * U); ctx.lineTo(lx, ly); ctx.stroke();
      const bx = side === 'left' ? lx - bw : lx, by = ly - bh / 2;
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U; rr(bx, by, bw, bh, 7 * U); ctx.fillStyle = C.navy; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#a78b63'; ctx.lineWidth = 2 * U; ctx.stroke();
      ctx.fillStyle = C.cream; ctx.textBaseline = 'middle'; ctx.fillText(text, bx + size * 0.55, by + bh / 2 + 1 * U);
      ctx.restore(); BOX('text', x + (bx) * sc, y + by * sc, x + (bx + bw) * sc, y + (by + bh) * sc, a * (sc > 0.7 ? 1 : 0), 'pin ' + text);
    } else ctx.restore();
    BOX('el', x - 12 * U, y - 12 * U, x + 12 * U, y + 12 * U, a, 'pindot');
    return [x, y]; };
  /** callout tag: navy box, gold side bar, Montserrat caps typed on. kind: gold | red | blue | white */
  const TAGC = { gold: C.gold, red: '#ff8c78', blue: '#b4def0', white: C.cream };
  K.T = (x, y, text, t0, t1, o = {}) => { const a = ea(t0, t1, 0.12, 0.4); if (a <= 0) return; const size = (o.size || 30) * U;
    ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${size}px Montserrat`; const tw = ctx.measureText(text).width, fw = o.flag ? size * 1.5 + size * 0.4 : 0;
    const w = tw + size * 1.4 + fw, h = size * 1.75, x0 = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2, rev = clamp((K.t - t0) / (0.2 + text.length * 0.012));
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 14 * U; ctx.shadowOffsetY = 3 * U; rr(x0, y - h / 2, lerp(h, w, clamp(rev * 1.5)), h, 8 * U); ctx.fillStyle = C.navy; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(167,139,99,0.9)'; ctx.lineWidth = 2 * U; ctx.stroke();
    const col = TAGC[o.kind || 'white']; ctx.fillStyle = col; ctx.fillRect(x0 + size * 0.35, y - h * 0.3, 5 * U, h * 0.6);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y - h / 2, w * clamp(rev * 1.2), h); ctx.clip();
    if (o.flag) { const fh = size * 0.95, fwid = fh * o.flag.width / o.flag.height; ctx.drawImage(o.flag, x0 + size * 0.75, y - fh / 2, fwid, fh); }
    ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x0 + size * 0.8 + fw, y + 1.5 * U);
    ctx.restore(); ctx.restore(); BOX('text', x0, y - h / 2, x0 + w, y + h / 2, a * (rev > 0.3 ? 1 : 0), text); };
  K.I = (img, x, y, h, t0, t1, o = {}) => icon(ctx, typeof img === 'string' ? im[img] : img, x, y, h * U, { alpha: ea(t0, t1, o.fi ?? 0.3, o.fo ?? 0.45) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip,
    rise: o.bob ? (Math.sin(K.t * 2.3 + x * 0.013) * 0.5 + 0.5) * o.bob * U : 0 });
  /** icon riding along a pack route: u = progress 0..1 (ships, armies); o.dy lifts it above the line */
  K.ride = (img, route, u, h, t0, t1, o = {}) => { const [x, y] = K.S(K.routePt(route, clamp(u)), o.dy || 0); K.I(img, x + (o.dx || 0) * U, y, h, t0, t1, { bob: 4, ...o }); };
  /** falling snow over the whole frame (the pack's two snow layers, scrolled) */
  K.snow = (a) => { if (a <= 0) return; ctx.save(); ctx.translate(-FX, -FY); [['g_Snow_Far', 40, 0.7], ['g_Snow_Near', 90, 1]].forEach(([n, sp, k]) => { const img = im[n]; if (!img) return; const y = ((K.t * sp * U) % H);
    ctx.save(); ctx.globalAlpha = a * k; ctx.drawImage(img, 0, y - H, W, H); ctx.drawImage(img, 0, y, W, H); ctx.restore(); }); ctx.restore(); };
  /** the pack's SIEGE n badge, top-left */
  K.siege = (n, t0, t1) => K.G(`g_Siege_0${n}`, 200 * U, 80 * U, 300, t0, t1, { nobox: false });
  K.A = (img, x, y, h, n, t0, t1, o = {}) => army(ctx, typeof img === 'string' ? im[img] : img, x, y, h * U, n, { alpha: ea(t0, t1, o.fi ?? 0.3, 0.45) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, t: K.t, march: o.march || 0, gap: o.gap ?? 0.5, U });
  /** standard on a pole (the pack's symbolic standards, or the procedural Roman labarum); (x, y) = cloth centre */
  K.flag = (img, x, y, h, t0, t1) => { if (typeof img === 'string') img = im[img]; flagEl(ctx, img, x, y, h * U, { alpha: ea(t0, t1, 0.3, 0.45), scale: popIn(K.t, t0), t: K.t, U, pole: 0.9 }); };
  K.FL = (img, ll, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); K.flag(img, x + (o.dx || 0) * U, y, o.h || 46, t0, t1); };
  K.D = (img, x, y, s, label, t0, t1) => diamond(ctx, typeof img === 'string' ? im[img] : img, x, y, s * U, { label, alpha: ea(t0, t1, 0.25, 0.45), scale: popIn(K.t, t0), U });
  K.dim = (a, rgb = '6,16,24') => { if (a <= 0) return; if (a >= 0.6) BOX('cover', 0, 0, W, H, 1); ctx.fillStyle = `rgba(${rgb},${a})`; ctx.fillRect(-FX, -FY, W, H); };
  /** full-frame illustration with a slow push; o.blur blurs and darkens it (a backdrop for diagrams and cards) */
  K.full = (img, t0, t1, o = {}) => { if (typeof img === 'string') img = im[img]; const a = ea(t0, t1, o.fi ?? 0.6, o.fo ?? 0.6); if (a <= 0 || !img) return 0;
    const s = Math.max(W / img.width, H / img.height) * (1.03 + (K.t - t0) * (o.push ?? 0.012));
    ctx.save(); ctx.translate(-FX, -FY); ctx.globalAlpha = a; if (o.blur) ctx.filter = `blur(${o.blur * U}px) brightness(${o.bright ?? 0.55}) saturate(0.9)`;
    ctx.drawImage(img, W * (o.fx ?? 0.5) - img.width * s * (o.fx ?? 0.5), H * (o.fy ?? 0.5) - img.height * s * (o.fy ?? 0.5), img.width * s, img.height * s); ctx.filter = 'none';
    vignette(ctx, W, H, 0.55); ctx.restore(); if (a > 0.6) BOX('cover', 0, 0, W, H, 1); return a; };
  /** polyline arrow in screen space, drawn on with progress u (pack style: dark under-stroke, coloured stroke, dark-rimmed tip) */
  K.arrow = (pts, u, { color = C.red, width = 10, dash = null, head = true, alpha = 1 } = {}) => {
    if (u <= 0 || alpha <= 0 || pts.length < 2) return;
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1] * clamp(u), q = [pts[0]];
    for (let i = 1; i < pts.length; i++) { if (d[i] <= L) q.push(pts[i]); else { const s = (L - d[i - 1]) / (d[i] - d[i - 1]); q.push([lerp(pts[i - 1][0], pts[i][0], s), lerp(pts[i - 1][1], pts[i][1], s)]); break; } }
    if (q.length < 2) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    if (dash) ctx.setLineDash(dash.map((x) => x * U));
    path(); ctx.strokeStyle = 'rgba(18,28,35,0.85)'; ctx.lineWidth = (width + 7) * U; ctx.stroke();
    path(); ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.setLineDash([]);
    if (head) { const [x1, y1] = q[q.length - 1]; let k = q.length - 2; while (k > 0 && Math.hypot(q[k][0] - x1, q[k][1] - y1) < 6 * U) k--; const [x0, y0] = q[k];
      const an = Math.atan2(y1 - y0, x1 - x0), Lh = width * 3.0 * U; ctx.fillStyle = color; ctx.strokeStyle = 'rgba(18,28,35,0.9)'; ctx.lineWidth = 3 * U;
      ctx.beginPath(); ctx.moveTo(x1 + Math.cos(an) * Lh * 0.55, y1 + Math.sin(an) * Lh * 0.55); ctx.lineTo(x1 + Math.cos(an + 2.5) * Lh, y1 + Math.sin(an + 2.5) * Lh);
      ctx.lineTo(x1 - Math.cos(an) * Lh * 0.05, y1 - Math.sin(an) * Lh * 0.05); ctx.lineTo(x1 + Math.cos(an - 2.5) * Lh, y1 + Math.sin(an - 2.5) * Lh); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  };
  /** a pack route (lon/lat polylines), drawn on over o.dur seconds */
  K.RT = (name, t0, t1, o = {}) => { const r = meta.routes[name]; if (!r) return; const a = ea(t0, t1, 0.15, 0.5) * (o.alpha ?? 1); if (a <= 0) return;
    r.pts.forEach((pl) => K.arrow(pl.map((p) => K.S(p)), (K.t - t0) / (o.dur || 1.2), { color: o.color || r.color, width: o.width || 11, head: o.head ?? r.tip, alpha: a })); };
  K.routePt = (name, u) => { const pl = meta.routes[name].pts[0], d = [0]; for (let i = 1; i < pl.length; i++) d.push(d[i - 1] + Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]));
    const L = d[d.length - 1] * clamp(u); let i = 1; while (i < pl.length - 1 && d[i] < L) i++; const s = (L - d[i - 1]) / Math.max(1e-9, d[i] - d[i - 1]); return [lerp(pl[i - 1][0], pl[i][0], s), lerp(pl[i - 1][1], pl[i][1], s)]; };
  /** a quadratic arrow between two lon/lat points */
  K.Q = (a, b, t0, t1, o = {}) => { const [ax, ay] = Array.isArray(a[0]) ? a[0] : K.S(a), [bx, by] = K.S(b), bend = o.bend ?? 0.18, mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
    const pts = Array.from({ length: 31 }, (_, i) => { const s = i / 30; return [(1 - s) ** 2 * ax + 2 * (1 - s) * s * mx + s * s * bx, (1 - s) ** 2 * ay + 2 * (1 - s) * s * my + s * s * by]; });
    K.arrow(pts, (K.t - t0) / (o.dur || 1.0), { color: o.color || C.red, width: o.width || 10, dash: o.dash || null, head: o.head ?? true, alpha: ea(t0, t1, 0.1, 0.5) }); };
  /** glowing line along lon/lat points (water channels, borders) */
  K.glow = (lls, a, { color = C.blue, width = 10 } = {}) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = color; ctx.shadowBlur = 24 * U; ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.beginPath(); lls.forEach((p, i) => { const [x, y] = K.S(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore(); };
  /** a one-off burst graphic (shatter, smoke, fracture): pops, grows and fades over d seconds */
  K.burst = (img, x, y, w, t0, d = 0.9) => { if (typeof img === 'string') img = im[img]; const u = clamp((K.t - t0) / d); if (!img || u <= 0 || u >= 1) return;
    const ww = w * U * (0.6 + 0.6 * ease(u)), hh = ww * img.height / img.width; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.drawImage(img, x - ww / 2, y - hh / 2, ww, hh); ctx.restore(); };

  // ---- territories on plate 03: hand-drawn polygons clipped to the land matte, or the pack's land-clipped masks, tinted
  const off = document.createElement('canvas'); off.width = W; off.height = H; const oc = off.getContext('2d');
  const plateRect = (k) => { const [w, s, e, n] = meta.plates[k], [x0, y0] = K.v.p(w, n), [x1, y1] = K.v.p(e, s); return [x0, y0, x1 - x0, y1 - y0]; };
  K.terr = (polys, color, a, o = {}) => { if (a <= 0) return; oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalCompositeOperation = 'source-over'; oc.clearRect(0, 0, W, H);
    if (o.img) { const r = plateRect(o.plate || '03'); oc.drawImage(typeof o.img === 'string' ? im[o.img] : o.img, ...r); oc.globalCompositeOperation = 'source-in'; oc.fillStyle = color; oc.fillRect(0, 0, W, H); }
    else { oc.fillStyle = color; oc.beginPath(); polys.forEach((pl) => pl.forEach(([lo, la], i) => { const [x, y] = K.v.p(lo, la); i ? oc.lineTo(x, y) : oc.moveTo(x, y); })); oc.fill();
      oc.globalCompositeOperation = 'destination-in'; oc.drawImage(im['matte_' + (o.plate || '03')], ...plateRect(o.plate || '03')); }
    if (o.reveal) { const [cx, cy] = K.v.p(o.reveal[0], o.reveal[1]), R = Math.hypot(W, H) * ease(o.reveal[2]); oc.globalCompositeOperation = 'destination-in'; oc.beginPath(); oc.arc(cx, cy, Math.max(1, R), 0, Math.PI * 2); oc.fill(); }
    oc.globalCompositeOperation = 'source-over';
    // fill with a thin light rim (drop-shadow of the shape's own edge)
    ctx.save(); ctx.globalAlpha = a * (o.img ? 0.95 : 0.66); ctx.filter = `drop-shadow(0 0 ${1.6 * U}px rgba(255,255,255,0.95))`; ctx.drawImage(off, -FX, -FY); ctx.restore(); };

  // ---- the city schematic (1920 x 1080 frame)
  let cityS = 1, cityX = 0, cityY = 0;
  K.CS = (x, y) => [x * cityS + cityX - FX, y * cityS + cityY - FY];
  // portrait: the schematic is scaled to nearly the frame width (landscape: to the frame height)
  K.cityBase = (a) => { if (a <= 0) return; const c = cityCam(K.t).slice(); c[2] = Math.min(0.985, c[2]);
    c[0] = clamp(c[0], 960 * c[2] + 2, 1920 - 960 * c[2] - 2); c[1] = clamp(c[1], 540 * c[2] + 2, 1080 - 540 * c[2] - 2); cityS = (K.portrait ? (FW / 1920) * 1.12 : FH / 1080) / c[2]; cityX = FX + FW / 2 - c[0] * cityS; cityY = FY + FH / 2 - c[1] * cityS;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
    if (K.portrait) { // the schematic is landscape: fill the rest of the tall frame with a blurred, darkened copy of it
      const bs = Math.max(W / 1920, H / 1080) * 1.05; ctx.filter = `blur(${18 * U}px) brightness(0.55)`; ctx.drawImage(im.city_sat, W / 2 - 960 * bs, H / 2 - 540 * bs, 1920 * bs, 1080 * bs); ctx.filter = 'none';
      ctx.drawImage(im.city_sat, 0, 0, 1920, 1080, cityX, cityY, 1920 * cityS, 1080 * cityS);
      const fade = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(6,16,24,0.55)'); g.addColorStop(1, 'rgba(6,16,24,0)'); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
      fade(cityY - 2, cityY + 40 * U); fade(cityY + 1080 * cityS + 2, cityY + 1080 * cityS - 40 * U);
    } else ctx.drawImage(im.city_sat, cityX, cityY, 1920 * cityS, 1080 * cityS);
    ctx.restore(); if (a > 0.6) BOX('cover', 0, 0, W, H, 1); };
  K.CL = (name, u = 1, a = 1, o = {}) => { const L = CITY[name]; if (!L || a <= 0 || u <= 0) return;
    ctx.save(); ctx.setTransform(cityS, 0, 0, cityS, cityX, cityY); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 26 * U / cityS; }
    L.forEach((e) => {
      if (e.k === 'path') {
        if (e.fill && e.fill !== 'none') { ctx.globalAlpha = a * e.op * e.fop * (o.fa ?? 1) * clamp(u * 1.4 - 0.2); ctx.fillStyle = o.fill || e.fill; ctx.fill(e.p2); }
        if (e.stroke && e.stroke !== 'none' && e.sw > 0) {
          ctx.globalAlpha = a * e.op; ctx.strokeStyle = o.stroke && e.sw < 20 && !/^#(21|12|37|1c)/.test(e.stroke) ? o.stroke : e.stroke; ctx.lineWidth = e.sw * (o.wk || 1);
          if (e.dash) ctx.setLineDash(e.dash);
          if (u >= 1 || !e.pts.length) ctx.stroke(e.p2);
          else { const n = Math.max(2, Math.round(u * 120)); ctx.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = e.pts[i]; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
          ctx.setLineDash([]);
          if (e.tip && e.pts.length) { const n = Math.max(2, Math.round(clamp(u) * 120)), [x1, y1] = e.pts[n], [x0, y0] = e.pts[Math.max(0, n - 4)], an = Math.atan2(y1 - y0, x1 - x0), Lh = e.sw * 3.1;
            ctx.fillStyle = e.tip; ctx.strokeStyle = '#1c2730'; ctx.lineWidth = e.sw * 0.35; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(an) * Lh * 0.5, y1 + Math.sin(an) * Lh * 0.5);
            ctx.lineTo(x1 + Math.cos(an + 2.5) * Lh, y1 + Math.sin(an + 2.5) * Lh); ctx.lineTo(x1 + Math.cos(an - 2.5) * Lh, y1 + Math.sin(an - 2.5) * Lh); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        }
      } else if (e.k === 'circle') { ctx.globalAlpha = a * e.op * clamp(u * 2); ctx.beginPath(); ctx.arc(+e.cx, +e.cy, +e.r, 0, Math.PI * 2); if (e.fill && e.fill !== 'none') { ctx.fillStyle = e.fill; ctx.fill(); } if (e.stroke) { ctx.strokeStyle = e.stroke; ctx.lineWidth = e.sw; ctx.stroke(); } }
    });
    ctx.restore(); };
  /** wall cutaway panel: the pack's cutaway layers (1920 x 1080 frame) staged inside a rounded panel */
  K.cutPanel = (a, layers) => { if (a <= 0) return; const w = Math.min(1580 * U, FW - 40 * U), h = w * 1080 / 1920, x = (FW - w) / 2, y = (FH - h) / 2 + 20 * U;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40 * U; rr(x, y, w, h, 18 * U); ctx.fillStyle = '#1b2830'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.save(); rr(x, y, w, h, 18 * U); ctx.clip();
    layers.forEach(([img, t0, d = 0.5]) => { const u = clamp((K.t - t0) / d); if (u <= 0 || !im[img]) return; ctx.globalAlpha = a * u; ctx.drawImage(im[img], x, y + (1 - ease(u)) * 18 * U, w, h); });
    ctx.restore(); ctx.globalAlpha = a; rr(x, y, w, h, 18 * U); ctx.strokeStyle = 'rgba(240,194,115,0.75)'; ctx.lineWidth = 3 * U; ctx.stroke(); ctx.restore();
    BOX('cover', 0, 0, W, H, a > 0.6 ? 1 : 0); return [x, y, w / 1920]; };

  // ------------------------------------------------------------------ camera (map and city), sfx — parts with setup(K) build theirs from VO cues
  const SET = PARTS.map((p) => { if (!p.setup) return p; try { return p.setup(K); } catch (e) { p.ERR = `setup ${p.T0}: ${e.message}`; return {}; } });
  const byT = (a, b) => a.t0 - b.t0;
  const moves = SET.flatMap((p) => p.moves || []).sort(byT);
  const cam = cameraPath([29.4, 41.0, 16], moves, 0.004);
  const cityCam = cameraPath([960, 540, 1], SET.flatMap((p) => p.cityMoves || []).sort(byT), 0.004);
  const shakes = SET.flatMap((p) => p.shakes || []);
  const shakeAt = (t) => { let a = 0; shakes.forEach(([a0, a1, amp]) => { a = Math.max(a, env(t, a0, a1, 0.1, 0.7) * amp); }); a *= U; return [Math.sin(t * 71) * a, Math.cos(t * 53) * a * 0.7]; };
  const sfx = SET.flatMap((p) => p.sfx || []).concat(moves.filter((m) => !m.cut).map((m) => [m.t0, 'whoosh', Math.min(2, m.t1 - m.t0), 0.5])).sort((a, b) => a[0] - b[0]);

  function render(t0) {
    const t = t0 + OFF;
    const c = cam(t), sh = shakeAt(t), cz = opts.zoom ? [c[0], c[1], c[2] / opts.zoom] : c;
    const v = new View(W, H, opts.camAt ? opts.camAt(t, cz) : cz, [sh[0], sh[1] + (opts.dy || 0)]);
    K.v = v; K.t = t; K.shake = shakeAt(t);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
    drawPlates(ctx, v, plates, under);
    vignette(ctx, W, H, 0.42);
    let cin = 0, mini = 1;
    const errs = [];
    ACT.forEach((p) => { if (p.ERR) { errs.push(p.ERR); return; } if (t < p.T0 - 1 || t > p.T1 + 1) return;
      ctx.save(); ctx.translate(FX, FY); let r = {}; try { r = p.draw(K, t) || {}; } catch (e) { errs.push(`${p.T0}: ${e.message}`); } ctx.restore();
      cin = Math.max(cin, r.cin || 0); if (r.mini != null) mini = Math.min(mini, r.mini); });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    minimap(ctx, W, H, im.plate_01_small_sat, meta.plates['01'], v, clamp((10 - v.span) / 3) * (1 - cin) * mini * (K.portrait ? 0 : 1), U);
    if (errs.length) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${22 * U}px monospace`; ctx.fillStyle = '#ff3030'; errs.forEach((e, i) => ctx.fillText('ERROR ' + e.slice(0, 120), 20 * U, H - 30 * U - i * 28 * U)); }
    const fo = Math.max(clamp((t - (END - 1.4)) / 1.3), OFF > 0 ? 1 - clamp((t - OFF) / 0.8) : 0); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  }

  const sfxR = sfx.map(([tt, ...r]) => [tt - OFF, ...r]).filter(([tt]) => tt >= 0 && tt < END - OFF);
  return { render, duration: END - OFF, sfx: sfxR, silence: 9999, music: true, vo: opts.vo || 'data/const/vo_full.wav', cues: {}, shots: [], missing: K.missing };
}
