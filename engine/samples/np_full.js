// Why couldn't anyone reach the North Pole for 400 years? — the full episode (0:00–16:37), delivered in 3 parts
// (np_part1.js …). Look: the satellite atlas — the pack's azimuthal-equidistant polar basemaps rebuilt in NASA Blue Marble
// colour with the pack's own sea-ice outline painted as textured ice (scripts/np_plates.py); the pack's old-map basemap
// (08) for "the open polar sea"; the pack's routes, pins, flags, portrait cards, painted cutouts, overlays and SFX.
// Every map is its own stage with its own camera (map pixels of the 1920 x 1080 basemap frame); stages cross-fade.
// Assets: data/northpole (user's Drive pack, prepared by scripts/prep_northpole.py + np_plates.py; not committed).
import { clamp, lerp, ease, env, popIn, loadImages, cameraPath, vignette, icon, army, BOX, flagEl } from '../src/atlas.js';

export const DURATION = 997.2;
// master-map camera: old framings are widened by WIDEN, never tighter than MIN_DEG (degrees across the frame)
const WIDEN = 3.0, MIN_DEG = 78, MAX_DEG = 115, CLOSE_DEG = 36; // close: a crash-zoom beat on a small place
const PART_FILES = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'];
export const C = { gold: '#f0c273', cream: '#fcf0da', ink: '#14212b', navy: 'rgba(16,34,52,0.94)', red: '#ff7a68', blue: '#9fd8ee', ice: '#e8f6ff', sea: '#06233f' };
const D = '../data/northpole';

export async function create(canvas, W, H, opts = {}) {
  const ctx = canvas.getContext('2d');
  const U = opts.U ?? H / 1080;
  const OFF = opts.off || 0, END = opts.end || DURATION;
  const PARTS = await Promise.all((opts.parts || PART_FILES).map((n) => import(`./np/${n}.js`).catch((e) => ({ T0: 0, T1: 99999, IMG: [], ERR: `${n}: ${e.message}`, draw: () => ({}) }))));
  const ACT = PARTS.filter((p) => p.T1 > OFF - 2 && p.T0 < END + 2);
  const meta = await (await fetch(`${D}/np.json`)).json();
  const proj = await (await fetch(`${D}/np_proj.json`)).json();
  const words = (await (await fetch(`${D}/vo_full_words.json`)).json()).words;

  // ------------------------------------------------------------------ VO cues
  const K = { ctx, W, H, U, meta, C, t: 0, im: {} };
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, ''), WN = words.map((w) => norm(w[2])), memo = new Map();
  K.missing = [];
  K.cue = (phrase, after = 0) => { const key = phrase + '@' + after; if (memo.has(key)) return memo.get(key);
    const tk = phrase.split(/\s+/).map(norm).filter(Boolean); let r = null;
    for (let i = 0; i < words.length && r == null; i++) { if (words[i][0] < after - 0.05) continue; if (tk.every((x, j) => WN[i + j] === x)) r = words[i][0]; }
    if (r == null) { K.missing.push(`${phrase}@${after}`); console.warn('CUE MISSING', phrase, after); r = after; }
    memo.set(key, r); return r; };
  K.cueEnd = (phrase, after = 0) => { const t0 = K.cue(phrase, after), n = phrase.split(/\s+/).filter((x) => norm(x)).length; const i = words.findIndex((w) => Math.abs(w[0] - t0) < 1e-6); return i >= 0 ? words[Math.min(words.length - 1, i + n - 1)][1] : t0; };

  // ------------------------------------------------------------------ projection between maps: pixel = a*w + b (complex), w = (90-lat)(sin lon + i cos lon)
  const P = {}; Object.entries(proj).forEach(([k, v]) => { P[k] = { ar: v[0], ai: v[1], br: v[2], bi: v[3] }; });
  const fwd = (m, wr, wi) => { const p = P[m]; return [p.ar * wr - p.ai * wi + p.br, p.ar * wi + p.ai * wr + p.bi]; };
  const inv = (m, x, y) => { const p = P[m], dr = x - p.br, di = y - p.bi, n = p.ar * p.ar + p.ai * p.ai; return [(dr * p.ar + di * p.ai) / n, (di * p.ar - dr * p.ai) / n]; };
  K.conv = (pt, from, to) => (from === to || !P[from] || !P[to] ? pt : fwd(to, ...inv(from, pt[0], pt[1])));
  K.llMap = (m, lat, lon) => { const r = 90 - lat, a = lon * Math.PI / 180; return fwd(m, r * Math.sin(a), r * Math.cos(a)); };
  K.mapLL = (m, x, y) => { const [wr, wi] = inv(m, x, y); return [90 - Math.hypot(wr, wi), Math.atan2(wr, wi) * 180 / Math.PI]; };
  K.pxPerDeg = (m) => Math.hypot(P[m].ar, P[m].ai);

  // ------------------------------------------------------------------ stages (one map + camera each) from the parts' setup
  K.mv = (t, cx, cy, w, dur = 1.2) => ({ t0: t, t1: t + dur, to: [cx, cy, w] });
  K.cut = (t, cx, cy, w) => ({ t0: t, t1: t + 0.02, to: [cx, cy, w], cut: true });
  const SET = ACT.map((p) => { if (!p.setup) return {}; try { return p.setup(K) || {}; } catch (e) { p.ERR = `setup ${p.T0}: ${e.message}`; return {}; } });
  const STAGES = SET.flatMap((s) => s.stages || []).sort((a, b) => a.t0 - b.t0).filter((s) => s.t1 > OFF - 2 && s.t0 < END + 2);
  // every geo stage is drawn on the master map W (one fixed orientation); its elements stay in the pack map's own pixels (s.src)
  const PJ = proj;
  const sOf = (m) => Math.hypot(PJ[m][0], PJ[m][1]);
  const toW = (s, c, close = false) => { if (s.wcam) return c; const [x, y] = K.conv([c[0], c[1]], s.src, 'W'), d0 = c[2] / sOf(s.src), d = close ? CLOSE_DEG : clamp(d0 * WIDEN, MIN_DEG, Math.max(d0, MAX_DEG)); return [x, y, d * sOf('W')]; };
  STAGES.forEach((s) => { if (PJ.W && s.map && PJ[s.map] && !/^(W|08|09)$/.test(s.map)) { s.src = s.map; s.map = 'W'; s.rot = null; }
    if (s.map === 'W') { s.src = s.src || 'W'; s.start = toW(s, s.start, s.close); s.push = s.push ?? 0.003;
      (s.moves || []).forEach((m) => { m.to = toW(s, m.to, m.close); if (!m.cut) m.t1 = m.t0 + clamp((m.t1 - m.t0) * 0.55, 0.5, 1.4); }); } });
  STAGES.forEach((s) => { const path = cameraPath(s.start, (s.moves || []).sort((a, b) => a.t0 - b.t0).map((m) => ({ ...m, t0: m.t0 - s.t0, t1: m.t1 - s.t0 })), s.push ?? 0.006); s.cam = (t) => path(t - s.t0); s.fi = s.fi ?? 0.5; s.fo = s.fo ?? 0.5; });
  const MAPS = new Set(STAGES.map((s) => s.map).filter(Boolean));

  // ------------------------------------------------------------------ images
  const names = new Set();
  MAPS.forEach((m) => names.add(/^0[89]$/.test(m) ? `np_${m}.jpg` : `np_${m}_sat.jpg`));
  ACT.forEach((p) => (p.IMG || []).forEach((n) => names.add(n)));
  SET.forEach((s) => (s.img || []).forEach((n) => names.add(n)));
  const im = await loadImages(`${D}/img`, [...names]);
  Object.keys(im).forEach((k) => { const b = k.replace(/\.(png|jpg)$/, ''); if (b !== k && !im[b]) im[b] = im[k]; });
  K.im = im;
  const plateOf = (m) => im[/^0[89]$/.test(m) ? `np_${m}.jpg` : `np_${m}_sat.jpg`];


  // ------------------------------------------------------------------ camera of the active stage → screen
  let ST = null, CAM = [960, 540, 1920], ROT = 0, SK = 1;
  // keep the view inside the 1920 x 1080 basemap (unless the stage is rotated or marked free)
  const camOf = (s, t) => { const c = s.cam(t), w = Math.min(1920, c[2]), h = w * H / W;
    if (!s.free && !s.rot && s.map) { const pt = (opts.padTop || 0) * w / W; c[0] = clamp(c[0], w / 2, 1920 - w / 2); c[1] = clamp(c[1], Math.min(540, h / 2) - pt, Math.max(540, 1080 - h / 2)); }
    return [c[0], c[1], w, s.rot ? s.rot(t) : 0]; };
  const toScreen = (c, x, y) => { const k = W / c[2], dx = (x - c[0]) * k, dy = (y - c[1]) * k, r = c[3] || 0;
    return [W / 2 + dx * Math.cos(r) - dy * Math.sin(r) + (K.shake?.[0] || 0), H / 2 + dx * Math.sin(r) + dy * Math.cos(r) + (K.shake?.[1] || 0)]; };
  /** map point (pixels of the active stage's basemap; or of map `from`) → screen */
  const SRC = () => (ST ? ST.src || ST.map : null);
  K.S = (pt, from = null, dy = 0) => { const f = from || SRC(); const p = f && ST && f !== ST.map ? K.conv(pt, f, ST.map) : pt; const [x, y] = toScreen([...CAM, ROT], p[0], p[1]); return [x, y + dy * U]; };
  K.LL = (lat, lon, dy = 0) => K.S(K.llMap(ST.map, lat, lon), ST.map, dy);
  K.scale = () => (ST && ST.src && P[ST.src] && P[ST.map] ? SK * K.pxPerDeg(ST.map) / K.pxPerDeg(ST.src) : SK); // screen px per (source) map px
  /** pack pin position by name (from any map's pin set), in the active stage */
  K.pin = (name) => { const N = name.toUpperCase(), sm = SRC(); if (meta.pins[sm]?.[N]) return meta.pins[sm][N];
    for (const [m, set] of Object.entries(meta.pins)) if (set[N]) return K.conv(set[N], m, sm); console.warn('no pin', name); return [960, 540]; };

  function drawStage(s, a) {
    if (a <= 0) return;
    const c = camOf(s, K.t), img = s.map ? plateOf(s.map) : null;
    ctx.save(); ctx.globalAlpha = a;
    if (!img) { ctx.fillStyle = s.fill || '#081420'; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    const k = W / c[2], sc = img.width / 1920;
    ctx.fillStyle = s.map === '08' ? '#9fc2c8' : C.sea; ctx.fillRect(0, 0, W, H);
    ctx.translate(W / 2 + (K.shake?.[0] || 0), H / 2 + (K.shake?.[1] || 0)); if (c[3]) ctx.rotate(c[3]);
    const hw = c[2] / 2 * (c[3] ? 1.35 : 1.0), hh = (c[2] * H / W) / 2 * (c[3] ? 1.9 : 1.0);
    const x0 = Math.max(0, c[0] - hw), y0 = Math.max(0, c[1] - hh), x1 = Math.min(1920, c[0] + hw), y1 = Math.min(1080, c[1] + hh);
    if (x1 > x0 && y1 > y0) ctx.drawImage(img, x0 * sc, y0 * sc, (x1 - x0) * sc, (y1 - y0) * sc, (x0 - c[0]) * k, (y0 - c[1]) * k, (x1 - x0) * k, (y1 - y0) * k);
    ctx.restore();
  }

  // ------------------------------------------------------------------ drawing helpers
  const ea = (t0, t1, fi = 0.3, fo = 0.45) => env(K.t, t0, t1, fi, fo);
  K.ea = ea;
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  K.rr = rr;
  const I = (img) => (typeof img === 'string' ? im[img] : img);
  /** graphic centred at x,y (screen), w at 1080p */
  K.G = (img, x, y, w, t0, t1, o = {}) => { img = I(img); if (!img) return;
    const a = ea(t0, t1, o.fi ?? 0.2, o.fo ?? 0.4) * (o.alpha ?? 1), sc = o.pop === false ? 1 : popIn(K.t, t0); if (a <= 0 || sc <= 0) return;
    const ww = w * U * sc, hh = ww * img.height / img.width;
    ctx.save(); ctx.globalAlpha = a; if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.shadowOffsetY = 4 * U; }
    if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 30 * U; ctx.shadowOffsetY = 0; }
    if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.drawImage(img, -ww / 2, -hh / 2, ww, hh); } else ctx.drawImage(img, x - ww / 2, y - hh / 2, ww, hh);
    ctx.restore(); if (!o.nobox) BOX(o.kind || 'el', x - ww / 2, y - hh / 2, x + ww / 2, y + hh / 2, a * (sc > 0.7 ? 1 : 0), 'g ' + (img.src || '').split('/').pop());
    return [ww, hh]; };
  /** painted cutout standing at x,y (feet), h at 1080p; o.bob, o.flip, o.slide (px from the left/right) */
  K.I = (img, x, y, h, t0, t1, o = {}) => { const a = ea(t0, t1, o.fi ?? 0.3, o.fo ?? 0.45) * (o.alpha ?? 1); if (a <= 0) return;
    const sl = o.slide ? (1 - ease(clamp((K.t - t0) / 0.6))) * o.slide * U : 0;
    icon(ctx, I(img), x + sl, y, h * U, { alpha: a, scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, rise: o.bob ? (Math.sin(K.t * 2.3 + x * 0.013) * 0.5 + 0.5) * o.bob * U : 0 }); };
  /** a pack overlay (trimmed from its 1920x1080 frame) at its own place in the frame, or centred at o.at=[x,y] with width o.w */
  K.O = (name, t0, t1, o = {}) => { const img = im['i_' + name], bb = meta.icons[name]; if (!img || !bb) return;
    const a = ea(t0, t1, o.fi ?? 0.3, o.fo ?? 0.45) * (o.alpha ?? 1); if (a <= 0) return;
    let x, y, w; if (o.at) { [x, y] = o.at; w = (o.w || (bb[2] - bb[0])) * U; } else { x = (bb[0] + bb[2]) / 2 * W / 1920; y = (bb[1] + bb[3]) / 2 * H / 1080; w = (bb[2] - bb[0]) * W / 1920; }
    const sc = o.pop === false ? 1 : popIn(K.t, t0), h = w * img.height / img.width;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x + (o.dx || 0), y + (o.dy || 0)); if (o.rot) ctx.rotate(o.rot); ctx.scale(sc * (o.flip ? -1 : 1), sc);
    if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10 * U; ctx.shadowOffsetY = 3 * U; }
    if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 24 * U; ctx.shadowOffsetY = 0; }
    if (o.reveal != null) { ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w * clamp(o.reveal), h); ctx.clip(); }
    ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore();
    if (!o.nobox) BOX(o.kind || 'el', x - w / 2, y - h / 2, x + w / 2, y + h / 2, a * (sc > 0.7 ? 1 : 0), 'o ' + name); return [w, h]; };
  /** a group of painted figures */
  K.A = (img, x, y, h, n, t0, t1, o = {}) => army(ctx, I(img), x, y, h * U, n, { alpha: ea(t0, t1, o.fi ?? 0.3, 0.45) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, t: K.t, march: o.march || 0, gap: o.gap ?? 0.5, U });
  /** waving flag on a pole, cloth centred at x,y */
  K.flag = (img, x, y, h, t0, t1) => flagEl(ctx, I(img), x, y, h * U, { alpha: ea(t0, t1, 0.3, 0.45), scale: popIn(K.t, t0), t: K.t, U, pole: 0.9 });
  K.dim = (a, rgb = '4,14,24') => { if (a <= 0) return; if (a >= 0.6) BOX('cover', 0, 0, W, H, 1); ctx.fillStyle = `rgba(${rgb},${a})`; ctx.fillRect(0, 0, W, H); };
  /** full-frame picture with a slow push; o.blur → blurred, darkened backdrop */
  K.full = (img, t0, t1, o = {}) => { img = I(img); const a = ea(t0, t1, o.fi ?? 0.5, o.fo ?? 0.5); if (a <= 0 || !img) return 0;
    const s = Math.max(W / img.width, H / img.height) * (1.03 + (K.t - t0) * (o.push ?? 0.012));
    ctx.save(); ctx.globalAlpha = a; if (o.blur) ctx.filter = `blur(${o.blur * U}px) brightness(${o.bright ?? 0.55}) saturate(0.9)`;
    const fx = o.fx ?? 0.5, fy = o.fy ?? 0.5; ctx.drawImage(img, W * fx - img.width * s * fx + (K.shake?.[0] || 0), H * fy - img.height * s * fy + (K.shake?.[1] || 0), img.width * s, img.height * s); ctx.filter = 'none';
    vignette(ctx, W, H, 0.5); ctx.restore(); if (a > 0.6) BOX('cover', 0, 0, W, H, 1); return a; };
  /** rounded panel for the pack's diagrams (1920x1080 overlays); returns [x, y, scale] */
  K.panel = (a, layers, o = {}) => { if (a <= 0) return null; const w = (o.w || 1240) * U, h = w * (o.ar || 1080 / 1920), x = (o.x ?? W / 2) - w / 2, y = (o.y ?? H / 2 + 30 * U) - h / 2;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40 * U; rr(x, y, w, h, 20 * U); ctx.fillStyle = o.bg || '#cfe6f0'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.save(); rr(x, y, w, h, 20 * U); ctx.clip();
    layers.forEach(([name, t0, d = 0.5, from = 'down']) => { const u = clamp((K.t - t0) / d); const img = im['i_' + name], bb = meta.icons[name]; if (u <= 0 || !img) return;
      ctx.globalAlpha = a * u; const k = w / 1920, off = (1 - ease(u)) * 40 * U * (from === 'down' ? 1 : -1);
      ctx.drawImage(img, x + bb[0] * k, y + bb[1] * k * (h / w) / (1080 / 1920) + off, (bb[2] - bb[0]) * k, (bb[3] - bb[1]) * k * (h / w) / (1080 / 1920)); });
    ctx.restore(); ctx.globalAlpha = a; rr(x, y, w, h, 20 * U); ctx.strokeStyle = 'rgba(240,194,115,0.8)'; ctx.lineWidth = 3 * U; ctx.stroke(); ctx.restore();
    BOX('cover', 0, 0, W, H, a > 0.6 ? 1 : 0); return [x, y, w / 1920, h / 1080]; };

  /** callout tag: navy box, coloured side bar, Montserrat caps typed on. kind: gold | red | blue | white */
  const TAGC = { gold: C.gold, red: C.red, blue: C.blue, white: C.cream };
  K.T = (x, y, text, t0, t1, o = {}) => { const a = ea(t0, t1, 0.12, 0.4); if (a <= 0) return; const size = (o.size || 30) * U;
    ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${size}px Montserrat`; const tw = ctx.measureText(text).width, fl = o.flag ? I(o.flag) : null, fw = fl ? size * 1.5 + size * 0.4 : 0;
    const w = tw + size * 1.4 + fw, h = size * 1.75, x0 = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2, rev = clamp((K.t - t0) / (0.2 + text.length * 0.012));
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 14 * U; ctx.shadowOffsetY = 3 * U; rr(x0, y - h / 2, lerp(h, w, clamp(rev * 1.5)), h, 8 * U); ctx.fillStyle = C.navy; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(159,216,238,0.55)'; ctx.lineWidth = 2 * U; ctx.stroke();
    const col = o.color || TAGC[o.kind || 'white']; ctx.fillStyle = col; ctx.fillRect(x0 + size * 0.35, y - h * 0.3, 5 * U, h * 0.6);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y - h / 2, w * clamp(rev * 1.2), h); ctx.clip();
    if (fl) { const fh = size * 0.95, fwid = fh * fl.width / fl.height; ctx.drawImage(fl, x0 + size * 0.75, y - fh / 2, fwid, fh); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 1 * U; ctx.strokeRect(x0 + size * 0.75, y - fh / 2, fwid, fh); }
    ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x0 + size * 0.8 + fw, y + 1.5 * U);
    ctx.restore(); ctx.restore(); BOX('text', x0, y - h / 2, x0 + w, y + h / 2, a * (rev > 0.3 ? 1 : 0), text); return [x0, w, h]; };
  /** a pack card, redrawn as a tag (its text from the pack's SVG) */
  K.card = (name, x, y, t0, t1, o = {}) => K.T(x, y, meta.cards[name] || name, t0, t1, o);
  /** date pill top-centre (the pack's date cards) */
  K.date = (name, t0, t1) => K.T(W / 2, 64 * U, meta.cards[name] || name, t0, t1, { kind: 'gold', size: 34 });
  /** attempt counter top-left */
  K.attempt = (n, t0, t1) => K.T(44 * U, 64 * U, meta.cards[`Attempt_${String(n).padStart(2, '0')}`] || `ATTEMPT ${n}`, t0, t1, { kind: 'blue', size: 28, align: 'left' });
  /** portrait card (the pack's own), left, sliding in; o.side = 'right' */
  K.portrait = (name, t0, t1, o = {}) => { const img = im['c_' + name + '_Card'] || im[name]; if (!img) return; const a = ea(t0, t1, 0.4, 0.45); if (a <= 0) return;
    const w = (o.w || 250) * U, h = w * img.height / img.width, dir = o.side === 'right' ? 1 : -1, x = (o.x != null ? o.x * U : o.side === 'right' ? W - 44 * U - w : 44 * U) + dir * (1 - ease(clamp((K.t - t0) / 0.5))) * 90 * U, y = (o.y ?? 128) * U;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 26 * U; ctx.shadowOffsetY = 8 * U; ctx.drawImage(img, x, y, w, h); ctx.restore();
    BOX('text', x, y, x + w, y + h, a, 'portrait ' + name); return [x, y, w, h]; };
  /** "THE ICE WINS" corner stamp, bottom-left (slams in) */
  K.iceWins = (t0, t1, q = false) => { const a = ea(t0, t1, 0.05, 0.5); if (a <= 0) return; const u = clamp((K.t - t0) / 0.22), sc = lerp(2.4, 1, ease(u));
    const txt = q ? 'THE ICE WINS?' : 'THE ICE WINS', size = 46 * U; ctx.save(); ctx.globalAlpha = a * clamp(u * 3); ctx.font = `900 ${size}px Montserrat`;
    const tw = ctx.measureText(txt).width, w = tw + 70 * U, h = 92 * U, cx = 60 * U + w / 2, cy = H - 70 * U - h / 2;
    ctx.translate(cx, cy); ctx.rotate(-0.05); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(140,220,255,0.8)'; ctx.shadowBlur = 26 * U;
    rr(-w / 2, -h / 2, w, h, 10 * U); ctx.fillStyle = 'rgba(10,30,48,0.92)'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 5 * U; ctx.strokeStyle = C.blue; ctx.stroke(); rr(-w / 2 + 9 * U, -h / 2 + 9 * U, w - 18 * U, h - 18 * U, 6 * U); ctx.lineWidth = 2 * U; ctx.stroke();
    ctx.fillStyle = C.ice; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 3 * U); ctx.restore();
    BOX('text', cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, a, 'icewins'); };
  /** place pin: white dot + navy label box. pt in map px of the active stage (or a pin name) */
  K.P = (pt, text, t0, t1, o = {}) => { if (typeof pt === 'string') pt = K.pin(pt); const [x, y] = K.S(pt, o.from || null); const a = ea(t0, t1, 0.3, 0.45); if (a <= 0) return [x, y];
    const sc = popIn(K.t, t0), size = (o.size || 24) * U, side = o.side || 'right';
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8 * U;
    ctx.beginPath(); ctx.arc(0, 0, 9 * U, 0, Math.PI * 2); ctx.fillStyle = o.red ? '#e34c50' : '#ffffff'; ctx.fill(); ctx.lineWidth = 3.5 * U; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.shadowColor = 'transparent';
    let bb = null;
    if (text) { ctx.font = `800 ${size}px Montserrat`; const tw = ctx.measureText(text).width, bw = tw + size * 1.1, bh = size * 1.75, dir = side === 'left' ? -1 : 1, lx = dir * 26 * U, ly = (o.up ?? -22) * U;
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.5 * U; ctx.beginPath(); ctx.moveTo(dir * 8 * U, -6 * U * Math.sign(-ly || 1)); ctx.lineTo(lx, ly); ctx.stroke();
      const bx = side === 'left' ? lx - bw : lx, by = ly - bh / 2;
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U; rr(bx, by, bw, bh, 7 * U); ctx.fillStyle = C.navy; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(159,216,238,0.6)'; ctx.lineWidth = 2 * U; ctx.stroke(); ctx.fillStyle = C.cream; ctx.textBaseline = 'middle'; ctx.fillText(text, bx + size * 0.55, by + bh / 2 + 1 * U);
      bb = [x + bx * sc, y + by * sc, x + (bx + bw) * sc, y + (by + bh) * sc]; }
    ctx.restore(); if (bb) BOX('text', ...bb, a * (sc > 0.7 ? 1 : 0), 'pin ' + text); BOX('el', x - 12 * U, y - 12 * U, x + 12 * U, y + 12 * U, a, 'pindot'); return [x, y]; };
  /** polyline arrow in screen space, drawn on with progress u */
  K.arrow = (pts, u, { color = C.red, width = 9, dash = null, head = true, alpha = 1, glow = null } = {}) => {
    if (u <= 0 || alpha <= 0 || pts.length < 2) return;
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1] * clamp(u), q = [pts[0]];
    for (let i = 1; i < pts.length; i++) { if (d[i] <= L) q.push(pts[i]); else { const s = (L - d[i - 1]) / (d[i] - d[i - 1]); q.push([lerp(pts[i - 1][0], pts[i][0], s), lerp(pts[i - 1][1], pts[i][1], s)]); break; } }
    if (q.length < 2) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    if (dash) ctx.setLineDash(dash.map((x) => x * U));
    path(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = (width + 6) * U; ctx.stroke();
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 18 * U; }
    path(); ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.setLineDash([]); ctx.shadowColor = 'transparent';
    if (head) { const [x1, y1] = q[q.length - 1]; let k = q.length - 2; while (k > 0 && Math.hypot(q[k][0] - x1, q[k][1] - y1) < 6 * U) k--; const [x0, y0] = q[k];
      const an = Math.atan2(y1 - y0, x1 - x0), Lh = width * 3.0 * U; ctx.fillStyle = color; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5 * U;
      ctx.beginPath(); ctx.moveTo(x1 + Math.cos(an) * Lh * 0.55, y1 + Math.sin(an) * Lh * 0.55); ctx.lineTo(x1 + Math.cos(an + 2.5) * Lh, y1 + Math.sin(an + 2.5) * Lh);
      ctx.lineTo(x1 - Math.cos(an) * Lh * 0.05, y1 - Math.sin(an) * Lh * 0.05); ctx.lineTo(x1 + Math.cos(an - 2.5) * Lh, y1 + Math.sin(an - 2.5) * Lh); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  };
  const rpts = (name) => { const r = meta.routes[name]; return r ? r.pts.map((pl) => pl.map((p) => K.conv(p, r.map, SRC()))) : []; };
  /** a pack route, drawn on over o.dur seconds (u from o.u overrides) */
  K.RT = (name, t0, t1, o = {}) => { const r = meta.routes[name]; if (!r) { console.warn('no route', name); return; } const a = ea(t0, t1, 0.15, 0.5) * (o.alpha ?? 1); if (a <= 0) return;
    const u = o.u ?? (K.t - t0) / (o.dur || 1.4);
    rpts(name).forEach((pl) => K.arrow(pl.map((p) => K.S(p)), u, { color: o.color || r.color, width: o.width || 9, dash: o.dash ?? r.dash, head: o.head ?? r.tip, alpha: a, glow: o.glow })); };
  /** point along a pack route at u (map px of the active stage) */
  K.routePt = (name, u, back = false) => { let pl = rpts(name)[0]; if (back) pl = pl.slice().reverse(); const d = [0]; for (let i = 1; i < pl.length; i++) d.push(d[i - 1] + Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]));
    const L = d[d.length - 1] * clamp(u); let i = 1; while (i < pl.length - 1 && d[i] < L) i++; const s = (L - d[i - 1]) / Math.max(1e-9, d[i] - d[i - 1]); return [lerp(pl[i - 1][0], pl[i][0], s), lerp(pl[i - 1][1], pl[i][1], s)]; };
  /** cutout riding a route (u = progress) */
  K.ride = (img, name, u, h, t0, t1, o = {}) => { const [x, y] = K.S(K.routePt(name, u, o.back)); K.I(img, x + (o.dx || 0) * U, y + (o.dy || 0) * U, h, t0, t1, { bob: 3, ...o }); return [x, y]; };
  /** quadratic arrow between two map points (screen pts if o.screen) */
  K.Q = (a, b, t0, t1, o = {}) => { const [ax, ay] = o.screen ? a : K.S(a), [bx, by] = o.screen ? b : K.S(b), bend = o.bend ?? 0.18, mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
    const pts = Array.from({ length: 41 }, (_, i) => { const s = i / 40; return [(1 - s) ** 2 * ax + 2 * (1 - s) * s * mx + s * s * bx, (1 - s) ** 2 * ay + 2 * (1 - s) * s * my + s * s * by]; });
    K.arrow(pts, o.u ?? (K.t - t0) / (o.dur || 1.0), { color: o.color || C.red, width: o.width || 9, dash: o.dash || null, head: o.head ?? true, alpha: ea(t0, t1, 0.1, 0.5), glow: o.glow }); return pts; };
  /** glowing ring around a screen point */
  K.ring = (x, y, r, t0, t1, o = {}) => { const a = ea(t0, t1, 0.2, 0.4); const u = clamp((K.t - t0) / 0.4); if (a <= 0 || u <= 0) return; const p = 1 + 0.04 * Math.sin((K.t - t0) * 3.4);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = o.color || C.gold; ctx.lineWidth = (o.lw || 4) * U; ctx.shadowColor = o.color || C.gold; ctx.shadowBlur = 14 * U; ctx.setLineDash(o.dash ? o.dash.map((v) => v * U) : []);
    ctx.beginPath(); ctx.arc(x, y, r * p, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(u)); ctx.stroke(); ctx.restore(); };
  /** expanding pulse rings */
  K.pulse = (x, y, r, t0, t1, o = {}) => { const a = ea(t0, t1, 0.2, 0.4); if (a <= 0) return; ctx.save(); ctx.strokeStyle = o.color || C.ice; ctx.lineWidth = 3 * U;
    for (let i = 0; i < 3; i++) { const u = ((K.t - t0) / 1.6 + i / 3) % 1; ctx.globalAlpha = a * (1 - u) * 0.9; ctx.beginPath(); ctx.arc(x, y, r * (0.3 + u), 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); };
  /** big centred line of text (white serif) with an optional yellow sub-line */
  K.big = (text, y, t0, t1, o = {}) => { const a = ea(t0, t1, 0.25, 0.45); if (a <= 0) return; const size = (o.size || 74) * U, u = ease(clamp((K.t - t0) / 0.45));
    ctx.save(); ctx.globalAlpha = a; ctx.font = `${o.serif === false ? '900' : '700'} ${size}px ${o.serif === false ? 'Montserrat' : 'Cinzel'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 22 * U; ctx.fillStyle = o.color || C.cream; ctx.fillText(text, (o.x ?? W / 2), y * U + (1 - u) * 26 * U);
    const tw = ctx.measureText(text).width; ctx.restore(); BOX('text', (o.x ?? W / 2) - tw / 2, y * U - size * 0.6, (o.x ?? W / 2) + tw / 2, y * U + size * 0.6, a, text); };
  /** red stamp (double border) slammed in */
  K.stamp = (text, x, y, t0, t1, o = {}) => { const a = ea(t0, t1, 0.05, 0.4); if (a <= 0) return; const u = clamp((K.t - t0) / 0.2), sc = lerp(3, 1, ease(u)), size = (o.size || 52) * U;
    ctx.save(); ctx.globalAlpha = a * clamp(u * 3); ctx.font = `900 ${size}px Montserrat`; const tw = ctx.measureText(text).width, w = tw + 60 * U, h = size * 1.7;
    ctx.translate(x, y); ctx.rotate(o.rot ?? -0.08); ctx.scale(sc, sc); ctx.fillStyle = 'rgba(30,8,8,0.55)'; rr(-w / 2, -h / 2, w, h, 8 * U); ctx.fill();
    ctx.strokeStyle = o.color || '#ff5a4a'; ctx.lineWidth = 6 * U; ctx.stroke(); rr(-w / 2 + 10 * U, -h / 2 + 10 * U, w - 20 * U, h - 20 * U, 5 * U); ctx.lineWidth = 2.5 * U; ctx.stroke();
    ctx.fillStyle = o.color || '#ff5a4a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3 * U); ctx.restore();
    BOX('text', x - w / 2, y - h / 2, x + w / 2, y + h / 2, a, 'stamp ' + text); };
  /** handwritten aside */
  K.hand = (text, x, y, t0, t1, o = {}) => { const a = ea(t0, t1, 0.2, 0.4); if (a <= 0) return; const size = (o.size || 40) * U, rev = clamp((K.t - t0) / (0.3 + text.length * 0.03));
    ctx.save(); ctx.globalAlpha = a; ctx.font = `700 ${size}px Kalam`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; const tw = ctx.measureText(text).width;
    const x0 = o.align === 'left' ? x : x - tw / 2; ctx.beginPath(); ctx.rect(x0 - 4 * U, y - size, tw * rev + 8 * U, size * 2); ctx.clip();
    ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 12 * U; ctx.fillStyle = o.color || '#ffffff'; ctx.fillText(text, x, y); ctx.restore();
    BOX('text', x0, y - size * 0.6, x0 + tw, y + size * 0.6, a, text); };

  // ------------------------------------------------------------------ the FARTHEST NORTH bar (right edge): shown in `show` windows; `steps` = [t, deg, label, color, name]
  const BAR = { show: SET.flatMap((s) => s.barShow || []), steps: SET.flatMap((s) => s.barSteps || []).sort((a, b) => a[0] - b[0]) };
  const fmtDeg = (d) => { const m = Math.round(d * 60); return `${Math.floor(m / 60)}°${String(m % 60).padStart(2, '0')}′`; };
  function drawBar(t) {
    let a = 0; BAR.show.forEach(([a0, a1]) => { a = Math.max(a, env(t, a0, a1, 0.45, 0.45)); }); if (a <= 0) return;
    const w = 236 * U, h = 640 * U, x = W - 40 * U - w + (1 - ease(a)) * 280 * U, y = 190 * U, ry0 = y + 118 * U, ry1 = y + h - 62 * U, railX = x + 44 * U;
    const yOf = (deg) => lerp(ry1, ry0, clamp((deg - 79) / 11));
    ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.5);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24 * U; rr(x, y, w, h, 26 * U); ctx.fillStyle = 'rgba(14,38,62,0.93)'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(159,216,238,0.45)'; ctx.lineWidth = 2 * U; ctx.stroke();
    ctx.fillStyle = C.cream; ctx.font = `900 ${22 * U}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FARTHEST NORTH', x + w / 2, y + 36 * U);
    ctx.fillStyle = '#dcf5ff'; ctx.font = `800 ${19 * U}px Montserrat`; ctx.textAlign = 'left'; ctx.fillText('90°N · THE POLE', x + 24 * U, y + 80 * U); ctx.fillText('79°N', x + 24 * U, y + h - 30 * U);
    // pole star at the top of the rail
    ctx.beginPath(); ctx.arc(railX + 3 * U, ry0 - 6 * U, 8 * U, 0, Math.PI * 2); ctx.fillStyle = '#e34c50'; ctx.fill(); ctx.lineWidth = 2.5 * U; ctx.strokeStyle = '#fff'; ctx.stroke();
    rr(railX - 3 * U, ry0, 12 * U, ry1 - ry0, 6 * U); ctx.fillStyle = '#83bfcd'; ctx.fill();
    const done = BAR.steps.filter((s) => s[0] <= t); const cur = done[done.length - 1];
    // earlier records: small ticks in their own colour
    done.slice(0, -1).forEach((s) => { const yy = yOf(s[1]); ctx.fillStyle = s[3]; ctx.fillRect(railX - 10 * U, yy - 3 * U, 32 * U, 6 * U); });
    let deg = 79.0, label = '', col = '#f0b429', nm = '';
    if (cur) { const prev = done.length > 1 ? done[done.length - 2][1] : 79.0, u = ease(clamp((t - cur[0]) / 1.8)); deg = lerp(prev, cur[1], u); label = cur[2]; col = cur[3]; nm = cur[4] || ''; }
    const fy = yOf(deg), wave = Math.sin(t * 5) * 2 * U;
    ctx.beginPath(); ctx.moveTo(railX + 3 * U, fy - 22 * U); ctx.lineTo(railX + 56 * U, fy - 22 * U + wave); ctx.lineTo(railX + 44 * U, fy - 11 * U + wave * 0.5); ctx.lineTo(railX + 56 * U, fy + 0 * U + wave); ctx.lineTo(railX + 3 * U, fy);
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.5 * U; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.moveTo(railX + 3 * U, fy - 26 * U); ctx.lineTo(railX + 3 * U, fy + 10 * U); ctx.stroke();
    if (cur) { const u2 = clamp((t - cur[0] - 0.4) / 0.5); ctx.globalAlpha = Math.min(1, a * 1.5) * u2;
      ctx.fillStyle = '#feefcb'; ctx.font = `900 ${30 * U}px Montserrat`; ctx.fillText(fmtDeg(deg), railX + 66 * U, fy - 12 * U);
      ctx.font = `800 ${17 * U}px Montserrat`; ctx.fillStyle = C.blue; if (nm) ctx.fillText(nm, railX + 68 * U, fy + 16 * U); if (label) ctx.fillText(label, railX + 68 * U, fy + 38 * U); }
    ctx.restore(); BOX('text', x, y, x + w, y + h, a > 0.6 ? 1 : 0, 'bar');
  }
  K.barRect = () => [W - 40 * U - 236 * U, 190 * U, W - 40 * U, 830 * U];

  // ------------------------------------------------------------------ sfx, shakes
  const shakes = SET.flatMap((s) => s.shakes || []);
  const shakeAt = (t) => { let a = 0; shakes.forEach(([a0, a1, amp]) => { a = Math.max(a, env(t, a0, a1, 0.08, 0.6) * amp); }); a *= U; return [Math.sin(t * 71) * a, Math.cos(t * 53) * a * 0.7]; };
  const moves = STAGES.flatMap((s) => (s.moves || []).filter((m) => !m.cut));
  const sfx = SET.flatMap((s) => s.sfx || []).concat(moves.map((m) => [m.t0, 'whoosh', Math.min(2, m.t1 - m.t0), 0.5]))
    .concat(STAGES.filter((s, i) => i > 0 && !s.quiet).map((s) => [s.t0 - 0.25, 'whoosh', 0.7, 0.35])).sort((a, b) => a[0] - b[0]);

  function render(t0) {
    const t = t0 + OFF;
    K.t = t; K.shake = shakeAt(t);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#04101c'; ctx.fillRect(0, 0, W, H);
    // stages: draw every stage alive at t, later over earlier; the latest started one is active for K.S
    const live = STAGES.filter((s) => t >= s.t0 - s.fi && t <= s.t1 + s.fo);
    ST = null; live.forEach((s) => { if (t >= s.t0 - (s.fi > 0 ? 0 : 0.001) || !ST) ST = s; });
    live.forEach((s) => drawStage(s, s === live[0] ? 1 : clamp((t - (s.t0 - s.fi)) / Math.max(0.01, s.fi)) * clamp((s.t1 + s.fo - t) / Math.max(0.01, s.fo))));
    if (ST) { const c = camOf(ST, t); CAM = c.slice(0, 3); ROT = c[3]; SK = W / c[2]; }
    vignette(ctx, W, H, 0.4);
    const errs = [];
    ACT.forEach((p) => { if (p.ERR) { errs.push(p.ERR); return; } if (t < p.T0 - 1 || t > p.T1 + 1) return;
      ctx.save(); try { p.draw(K, t); } catch (e) { errs.push(`${p.T0}: ${e.message}`); console.error(e); } ctx.restore(); });
    ctx.setTransform(1, 0, 0, 1, 0, 0); drawBar(t);
    if (errs.length) { ctx.font = `700 ${22 * U}px monospace`; ctx.fillStyle = '#ff3030'; errs.forEach((e, i) => ctx.fillText('ERROR ' + e.slice(0, 120), 20 * U, H - 30 * U - i * 28 * U)); }
    const fo = Math.max(clamp((t - (END - 1.2)) / 1.1), OFF > 0 ? 1 - clamp((t - OFF) / 0.8) : 0); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  }

  const sfxR = sfx.map(([tt, ...r]) => [tt - OFF, ...r]).filter(([tt]) => tt >= 0 && tt < END - OFF);
  return { render, duration: END - OFF, sfx: sfxR, silence: 9999, music: true, vo: opts.vo || 'data/northpole/vo_full.mp3', cues: {}, shots: [], missing: K.missing };
}
