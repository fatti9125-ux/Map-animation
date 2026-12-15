// "Atlas" style kit — the look of the long-form history reference (docs/analysis/mongols-empire-longform-16x9.md):
// grey relief plates with a near-black sea, translucent territory floods with thin white borders, painted
// portrait diamonds + cards, painted isometric icons, gold-ringed badges, a year pill, typewriter tags,
// a locator minimap, cinematic stills with a slow push, and dissolves instead of cuts.
// Geography is plain lon/lat (equirectangular, same px/deg on both axes), matching the supplied 8K plates.

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const ease = (u) => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); };
export const easeOut = (u) => 1 - Math.pow(1 - clamp(u), 3);
/** fade-in over [a, a+fi], hold, fade-out over [b-fo, b] */
export const env = (t, a, b, fi = 0.35, fo = 0.35) => (t < a || t > b ? 0 : Math.min(fi > 0 ? clamp((t - a) / fi) : 1, fo > 0 ? clamp((b - t) / fo) : 1));
export const popIn = (t, a, d = 0.3) => { const u = clamp((t - a) / d); return u <= 0 ? 0 : 1 + Math.sin(u * Math.PI) * 0.08 * (1 - u) - (1 - easeOut(u)) * 0.2; };

export const COL = {
  sea: '#101c24', gold: '#d9b26b', goldDeep: '#b8923f', ink: '#0a1619', card: 'rgba(10,22,26,0.9)',
  white: '#f4ead5', ivory: '#f4ead5', ottoman: '#c8473c', byz: '#7a5aa0', beylik: '#c9b48a', yellow: '#36c2b4',
  teal: '#36c2b4', tealDeep: '#1d7f78', mint: '#a6efe5',
};
/** map look: 'atlas' (grey relief, near-black sea — the default) or 'teal' (muted teal sea, sandy print-textured land,
 *  near-opaque territory colours; plates come from the *_teal.jpg variants). */
export const STYLE = { map: 'atlas', fill: 1, vig: 1, suffix: '', dimRGB: '8,11,14', dimK: 1, grey: 1 };
export function setMapStyle(name) {
  if (name === 'teal') Object.assign(STYLE, { map: 'teal', fill: 1.45, vig: 0.55, suffix: '_teal', dimRGB: '14,40,46', dimK: 0.82 }), (COL.sea = '#58808a');
  // 'sat': Blue Marble satellite (deep-blue sea, green/brown land), vivid near-opaque territories, every element
  // stays in full colour (no greyed portraits / defeated sides) and focus dims stay light so the map keeps its colour
  if (name === 'sat') Object.assign(STYLE, { map: 'sat', fill: 1.5, vig: 0.5, suffix: '_sat', dimRGB: '2,24,40', dimK: 0.62, grey: 0 }), (COL.sea = '#032c46');
  return STYLE;
}
const fillA = (a) => (STYLE.fill === 1 ? a : Math.min(0.9, a * STYLE.fill));
/** layout audit hook (debug only): when globalThis.__BOX is an array, visible items push [kind, x0, y0, x1, y1, name].
 *  kind: 'text' | 'el' | 'cover' (a full-frame dim / still that hides what was drawn before it). */
export function BOX(kind, x0, y0, x1, y1, a, name = '') {
  const B = globalThis.__BOX; if (!B || globalThis.__BOXOFF || a < 0.5) return;
  if (kind === 'cover') { B.length = 0; return; }
  const m = B.ctxm; if (m) { const p = (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; const [ax, ay] = p(x0, y0), [bx, by] = p(x1, y1); x0 = ax; y0 = ay; x1 = bx; y1 = by; }
  B.push([kind, Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1), name]);
}
// typography: Cinzel (classical caps) for places, years and names on cards; Oswald (condensed) for tags and pins
export const FONT = { title: 'Cinzel', ui: 'Oswald' };

export function loadImages(base, names) {
  const out = {};
  return Promise.all(names.map((n) => new Promise((res) => {
    const im = new Image();
    im.onload = () => { out[n] = im; res(); };
    im.onerror = () => { out[n] = null; res(); };
    im.src = `${base}/${n}${/\.(jpg|png)$/.test(n) ? '' : '.png'}`;
  }))).then(() => out);
}

// ---------------------------------------------------------------- camera / view
/** moves: [{t0, t1, to:[lon,lat,span]}] in time order; between moves the camera keeps a slow push-in. */
export function cameraPath(start, moves, push = 0.010) {
  return (t) => {
    let s = start.slice(), tEnd = 0;
    for (const m of moves) {
      const at = (tt) => [s[0], s[1], s[2] * Math.exp(-push * Math.max(0, tt - tEnd))];
      if (t < m.t0) return at(t);
      const b = at(m.t0);
      if (t < m.t1) { const u = ease((t - m.t0) / (m.t1 - m.t0)); return [lerp(b[0], m.to[0], u), lerp(b[1], m.to[1], u), Math.exp(lerp(Math.log(b[2]), Math.log(m.to[2]), u))]; }
      s = m.to.slice(); tEnd = m.t1;
    }
    return [s[0], s[1], s[2] * Math.exp(-push * Math.max(0, t - tEnd))];
  };
}

export class View {
  constructor(W, H, cam, shake = [0, 0]) {
    this.W = W; this.H = H; this.lon = cam[0]; this.lat = cam[1]; this.span = cam[2];
    this.k = W / cam[2]; this.ox = shake[0]; this.oy = shake[1];
    // STYLE.cosLat: local equirectangular (1 deg of latitude = 1/cos(lat) deg of longitude on screen), for packs whose
    // plates are cos-lat corrected around their own centre latitude. Off: square degrees (Ottoman pack).
    this.ky = STYLE.cosLat ? 1 / Math.cos(cam[1] * Math.PI / 180) : 1;
  }
  p(lon, lat) { return [(lon - this.lon) * this.k + this.W / 2 + this.ox, (this.lat - lat) * this.k * this.ky + this.H / 2 + this.oy]; }
  bbox() { const hw = this.span / 2, hh = (this.H / (this.k * this.ky)) / 2; return [this.lon - hw, this.lat - hh, this.lon + hw, this.lat + hh]; }
}

/** plates: [{img, bb:[w,s,e,n]}] coarse -> fine. The coarsest is always drawn; finer ones fade in when they cover the view and add detail. */
export function drawPlates(ctx, v, plates, under = null) {
  ctx.fillStyle = COL.sea; ctx.fillRect(0, 0, v.W, v.H);
  (Array.isArray(under) ? under : [under]).forEach((u) => { if (!u || !u.img) return; const [w, s, e, n] = u.bb, [x0, y0] = v.p(w, n), [x1, y1] = v.p(e, s); ctx.drawImage(u.img, x0, y0, x1 - x0, y1 - y0); }); // wide low-res base(s) under the plates
  const vb = v.bbox(), vw = vb[2] - vb[0], vh = vb[3] - vb[1];
  const alphas = plates.map((pl, i) => {
    if (!pl.img) return 0;
    if (i === 0) return 1;
    const [w, s, e, n] = pl.bb;
    const m = Math.min((vb[0] - w) / vw, (e - vb[2]) / vw, (vb[1] - s) / vh, (n - vb[3]) / vh);
    const base = v.k / (plates[0].img.width / (plates[0].bb[2] - plates[0].bb[0]));
    return clamp(m / 0.06) * clamp((base - 1.05) / 0.6);
  });
  // a fully opaque finer plate covers the whole view: skip everything under it (big speed-up with many 8K plates)
  let first = 0; alphas.forEach((a, i) => { if (a >= 1) first = i; });
  plates.forEach((pl, i) => {
    if (!pl.img || i < first) return;
    const [w, s, e, n] = pl.bb;
    const a = alphas[i];
    if (a <= 0) return;
    const [x0, y0] = v.p(w, n), [x1, y1] = v.p(e, s);
    // crop the source to the visible part (big speed-up for 8K plates)
    const sx = Math.max(0, (-x0) / (x1 - x0)), sy = Math.max(0, (-y0) / (y1 - y0));
    const ex = Math.min(1, (v.W - x0) / (x1 - x0)), ey = Math.min(1, (v.H - y0) / (y1 - y0));
    if (ex <= sx || ey <= sy) return;
    const iw = pl.img.width, ih = pl.img.height;
    ctx.globalAlpha = a;
    ctx.drawImage(pl.img, sx * iw, sy * ih, (ex - sx) * iw, (ey - sy) * ih, lerp(x0, x1, sx), lerp(y0, y1, sy), (ex - sx) * (x1 - x0), (ey - sy) * (y1 - y0));
    ctx.globalAlpha = 1;
  });
}

/** Chaikin corner-cutting: turns a hand-drawn polygon into a soft, natural-looking border. */
export function smooth(poly, it = 3) {
  let p = poly;
  for (let k = 0; k < it; k++) { const q = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }); p = q; }
  return p;
}

export function geoPath(ctx, v, polys) {
  ctx.beginPath();
  for (const poly of polys) poly.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
}

/** territory fill: translucent flat colour + thin white border. reveal: {lon, lat, u} radial flood from a seed (u 0..1). */
export function fillGeo(ctx, v, polys, { color, alpha = 0.55, edge = 'rgba(255,255,255,0.85)', lw = 2, reveal = null, hatch = false, glow = 0, clip = null } = {}, U = 1) {
  if (!polys || alpha <= 0) return;
  alpha = fillA(alpha);
  ctx.save();
  if (clip) { geoPath(ctx, v, clip); ctx.clip('nonzero'); } // e.g. land mask: hand-drawn regions get crisp coasts
  if (reveal && reveal.u < 1) {
    const [cx, cy] = v.p(reveal.lon, reveal.lat), R = Math.hypot(v.W, v.H) * (reveal.r || 1) * ease(reveal.u);
    if (R <= 0) { ctx.restore(); return; }
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  }
  geoPath(ctx, v, polys);
  if (glow) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = glow * U; ctx.globalAlpha = alpha * 0.5; ctx.fillStyle = color; ctx.fill('evenodd'); ctx.restore(); }
  ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fill('evenodd');
  if (hatch) {
    ctx.save(); ctx.clip('evenodd'); ctx.globalAlpha = Math.min(1, alpha * 1.3); ctx.strokeStyle = typeof hatch === 'string' ? hatch : 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3 * U;
    ctx.beginPath(); for (let x = -v.H; x < v.W + v.H; x += 16 * U) { ctx.moveTo(x, 0); ctx.lineTo(x + v.H, v.H); } ctx.stroke(); ctx.restore();
  }
  geoPath(ctx, v, polys); // (hatching replaced the current path)
  ctx.globalAlpha = clamp(alpha * 1.6); ctx.strokeStyle = edge; ctx.lineWidth = lw * U; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}


/** Union of several territory layers in one colour, drawn on an offscreen layer so overlaps don't double up and only
 *  the outer edge gets a border. layers: [{polys, reveal?, alpha?}] (alpha multiplies that layer's own coverage).
 *  clip: optional land mask so coarse historical outlines end at the coastline. */
let _off = null;
export function fillUnion(ctx, v, layers, { color, alpha = 0.58, edge = 'rgba(255,255,255,0.9)', lw = 2, clip = null, glow = 0, hatch = false } = {}, U = 1) {
  const live = layers.filter((l) => l && l.polys && (l.alpha ?? 1) > 0 && !(l.reveal && l.reveal.u <= 0));
  if (!live.length || alpha <= 0) return;
  alpha = fillA(alpha);
  if (!_off || _off.width !== v.W || _off.height !== v.H) { _off = document.createElement('canvas'); _off.width = v.W; _off.height = v.H; }
  const o = _off.getContext('2d');
  o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, v.W, v.H);
  o.save();
  if (clip) { geoPath(o, v, clip); o.clip('nonzero'); } // per-layer `clip` narrows further (hand-drawn regions -> fine coastline)
  const each = (fn) => live.forEach((l) => {
    o.save();
    if (l.clip) { geoPath(o, v, l.clip); o.clip('nonzero'); }
    // `deg`: a partial reveal that stays clipped to a circle of that many degrees (one region of a larger trace)
    if (l.reveal && (l.reveal.u < 1 || l.reveal.deg)) { const [cx, cy] = v.p(l.reveal.lon, l.reveal.lat), R = (l.reveal.deg ? Math.abs(v.p(l.reveal.lon + l.reveal.deg, l.reveal.lat)[0] - cx) : Math.hypot(v.W, v.H) * (l.reveal.r || 1)) * ease(l.reveal.u); o.beginPath(); o.arc(cx, cy, R, 0, Math.PI * 2); o.clip(); }
    o.globalAlpha = l.alpha ?? 1; geoPath(o, v, l.polys); fn(l); o.restore();
  });
  // each fill is grown by a few px (stroke in the fill colour) so hairline gaps between neighbouring traces close;
  // the edge pass is widened by the same amount so only the outer border shows
  const grow = 6 * U * (STYLE.grow || 1);
  each(() => { o.strokeStyle = edge; o.lineWidth = lw * 2 * U + grow; o.lineJoin = 'round'; o.stroke(); });
  each(() => { o.fillStyle = color; o.fill('nonzero'); o.strokeStyle = color; o.lineWidth = grow; o.lineJoin = 'round'; o.stroke(); });
  if (hatch) { o.globalCompositeOperation = 'source-atop'; o.strokeStyle = typeof hatch === 'string' ? hatch : 'rgba(255,255,255,0.4)'; o.lineWidth = 3 * U; o.beginPath(); for (let x = -v.H; x < v.W + v.H; x += 16 * U) { o.moveTo(x, 0); o.lineTo(x + v.H, v.H); } o.stroke(); o.globalCompositeOperation = 'source-over'; }
  o.restore();
  ctx.save();
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow * U; }
  ctx.globalAlpha = alpha; ctx.drawImage(_off, 0, 0);
  ctx.restore();
}

export function vignette(ctx, W, H, a = 0.55) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a * STYLE.vig})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
export function dim(ctx, W, H, a) { if (a <= 0) return; if (a >= 0.6) BOX('cover', 0, 0, W, H, 1); ctx.fillStyle = `rgba(${STYLE.dimRGB},${a * STYLE.dimK})`; ctx.fillRect(0, 0, W, H); }

// ---------------------------------------------------------------- text
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function spaced(ctx, text, sp) { ctx.letterSpacing = `${sp}px`; return ctx.measureText(text).width; }

/** big letter-spaced map label (region / continent), Cinzel caps, ivory with a dark halo. */
export function mapLabel(ctx, text, x, y, { size = 30, alpha = 1, italic = false, spacing = 0.18, color = COL.ivory, serif = false, U = 1, flag = null } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `${serif ? 700 : 900} ${size * (serif ? 0.95 : 1) * U}px Cinzel`;
  ctx.letterSpacing = `${size * spacing * 0.8 * U}px`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = size * 0.35 * U;
  ctx.strokeStyle = 'rgba(8,16,20,0.8)'; ctx.lineWidth = size * 0.2 * U; ctx.strokeText(text, x, y); ctx.shadowColor = 'transparent';
  ctx.fillStyle = serif ? '#cfe9ee' : color; ctx.fillText(text, x, y);
  const tw = ctx.measureText(text).width; BOX('text', x - tw / 2, y - size * 0.5 * U, x + tw / 2, y + size * 0.5 * U, alpha, text);
  if (flag) { const fh = size * 0.78 * U, fw = fh * flag.width / flag.height, fx = x - tw / 2 - 16 * U - fw; flatFlag(ctx, flag, fx, y - fh / 2, fw, fh, U); BOX('el', fx, y - fh / 2, fx + fw, y + fh / 2, alpha, 'flag'); }
  ctx.restore();
}

/** year plaque, bottom centre: chamfered dark-teal plate, turquoise rim + gold hairline, ivory Cinzel numerals, diamond studs. */
export function yearPill(ctx, W, H, text, alpha, U) {
  if (alpha <= 0 || !text) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `900 ${42 * U}px Cinzel`; ctx.letterSpacing = `${2 * U}px`;
  const w = ctx.measureText(text).width + 120 * U, h = 72 * U, x = W / 2 - w / 2, y = H - 46 * U - h, c = 18 * U;
  const plate = (inset) => { const a = x + inset, b = y + inset, ww = w - inset * 2, hh = h - inset * 2, cc = c - inset * 0.6; ctx.beginPath(); ctx.moveTo(a + cc, b); ctx.lineTo(a + ww - cc, b); ctx.lineTo(a + ww, b + hh / 2); ctx.lineTo(a + ww - cc, b + hh); ctx.lineTo(a + cc, b + hh); ctx.lineTo(a, b + hh / 2); ctx.closePath(); };
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 20 * U; ctx.shadowOffsetY = 5 * U;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#11353a'); g.addColorStop(1, '#071417');
  plate(0); ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = COL.teal; ctx.lineWidth = 2.5 * U; ctx.stroke();
  plate(6 * U); ctx.strokeStyle = 'rgba(217,178,107,0.55)'; ctx.lineWidth = 1.2 * U; ctx.stroke();
  [x + 30 * U, x + w - 30 * U].forEach((dx) => { const r = 6 * U, cy = y + h / 2; ctx.beginPath(); ctx.moveTo(dx, cy - r); ctx.lineTo(dx + r, cy); ctx.lineTo(dx, cy + r); ctx.lineTo(dx - r, cy); ctx.closePath(); ctx.fillStyle = COL.teal; ctx.fill(); });
  ctx.fillStyle = '#f6e6c4'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, W / 2 + 1 * U, y + h / 2 + 3 * U);
  BOX('text', x, y, x + w, y + h, alpha, 'YEAR ' + text);
  ctx.restore();
}

/** typewriter tag (Oswald caps). kind 'white' = fact (ivory on ink, turquoise bar), 'yellow' = estimate / key number
 *  (ink on turquoise), 'dark' = note / caveat (mint on ink, turquoise rim). */
export function tag(ctx, x, y, text, { kind = 'white', reveal = 1, alpha = 1, size = 34, align = 'center', U = 1, flag = null } = {}) {
  if (alpha <= 0 || reveal <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `600 ${size * 1.04 * U}px Oswald`; ctx.letterSpacing = `${size * 0.04 * U}px`;
  const full = ctx.measureText(text).width, n = Math.max(1, Math.ceil(text.length * clamp(reveal)));
  const h = size * 1.62 * U, fh = size * 0.92 * U, fw = flag ? fh * flag.width / flag.height + 12 * U : 0;
  const shown = text.slice(0, n), bar = kind === 'white' ? 8 * U : 0, padX = 20 * U, w = full + padX * 2 + bar + fw;
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  const bw = lerp(h, w, clamp(reveal * 1.6));
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.shadowOffsetY = 4 * U;
  rr(ctx, x0, y - h / 2, bw, h, 3 * U);
  ctx.fillStyle = kind === 'yellow' ? COL.teal : 'rgba(9,20,24,0.93)'; ctx.fill();
  ctx.shadowColor = 'transparent';
  if (kind === 'dark') { ctx.strokeStyle = 'rgba(54,194,180,0.8)'; ctx.lineWidth = 2 * U; ctx.stroke(); }
  if (bar) { ctx.fillStyle = COL.teal; ctx.fillRect(x0, y - h / 2, bar, h); }
  ctx.fillStyle = kind === 'yellow' ? '#071417' : kind === 'dark' ? COL.mint : COL.ivory; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.save(); rr(ctx, x0, y - h / 2, bw, h, 3 * U); ctx.clip(); ctx.fillText(shown, x0 + bar + padX + fw, y + 2 * U);
  if (flag) flatFlag(ctx, flag, x0 + bar + padX, y - fh / 2, fw - 12 * U, fh, U);
  ctx.restore();
  BOX('text', x0, y - h / 2, x0 + w, y + h / 2, alpha * (reveal > 0.3 ? 1 : 0), text);
  ctx.restore();
}

/** name tag under a portrait: ink plate, ivory Oswald caps, turquoise underline. */
export function nameTag(ctx, x, y, text, alpha, U, size = 22) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `600 ${size * 1.05 * U}px Oswald`; ctx.letterSpacing = `${size * 0.08 * U}px`;
  const w = ctx.measureText(text).width + 24 * U, h = size * 1.5 * U;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U;
  ctx.fillStyle = 'rgba(9,20,24,0.94)'; ctx.fillRect(x - w / 2, y, w, h); ctx.shadowColor = 'transparent';
  ctx.fillStyle = COL.teal; ctx.fillRect(x - w / 2, y + h - 3 * U, w, 3 * U);
  ctx.fillStyle = COL.ivory; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x + size * 0.04 * U, y + h / 2);
  BOX('text', x - w / 2, y, x + w / 2, y + h, alpha, text);
  ctx.restore();
}

// ---------------------------------------------------------------- portraits
function bustBack(ctx, s, grey) {
  const g = ctx.createLinearGradient(0, -s, 0, s);
  g.addColorStop(0, grey ? '#4a4d50' : '#35505a'); g.addColorStop(1, grey ? '#26282a' : '#18252c');
  return g;
}
function drawBust(ctx, img, s, grey, name) {
  if (img) {
    const r = img.width / img.height, h = s * 1.75, w = h * r;
    ctx.filter = grey && STYLE.grey ? 'grayscale(1) brightness(0.8)' : 'none';
    ctx.drawImage(img, -w / 2, -s * 0.78, w, h);
    ctx.filter = 'none';
  } else { // placeholder until the painted portrait arrives
    ctx.fillStyle = 'rgba(54,194,180,0.85)'; ctx.font = `900 ${s * 0.9}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 0);
  }
}
/** painted bust in a white-outlined diamond, name tag below. s = half-diagonal in px. */
export function diamond(ctx, img, x, y, s, { label = '', alpha = 1, grey = 0, scale = 1, glow = 0, U = 1 } = {}) {
  if (alpha <= 0 || scale <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(scale, scale);
  const dpath = () => { ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0); ctx.closePath(); };
  if (glow > 0) { ctx.save(); ctx.globalAlpha = alpha * glow; const g = ctx.createRadialGradient(0, 0, s * 0.3, 0, 0, s * 1.9); g.addColorStop(0, 'rgba(54,194,180,0.55)'); g.addColorStop(1, 'rgba(54,194,180,0)'); ctx.fillStyle = g; ctx.fillRect(-s * 2, -s * 2, s * 4, s * 4); ctx.restore(); }
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16 * U; ctx.shadowOffsetY = 5 * U;
  dpath(); ctx.fillStyle = bustBack(ctx, s, grey * STYLE.grey > 0.5); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); dpath(); ctx.clip(); drawBust(ctx, img, s, grey * STYLE.grey > 0.5); ctx.restore();
  dpath(); ctx.strokeStyle = COL.gold; ctx.lineWidth = Math.max(3, s * 0.07); ctx.lineJoin = 'miter'; ctx.stroke();
  ctx.save(); ctx.scale(0.9, 0.9); dpath(); ctx.restore(); ctx.strokeStyle = 'rgba(54,194,180,0.9)'; ctx.lineWidth = Math.max(1.5, s * 0.022); ctx.stroke();
  ctx.restore();
  BOX('el', x - s * scale, y - s * scale, x + s * scale, y + s * scale, alpha * (scale > 0.7 ? 1 : 0), 'diamond ' + label);
  if (label) nameTag(ctx, x, y + s * scale * 1.02, label, alpha * clamp((scale - 0.6) / 0.4), U, Math.max(16, s * 0.2 / U));
}

/** big rounded-square portrait card (top-right), italic name at the bottom. */
export function portraitCard(ctx, W, img, name, alpha, U, { grey = 0, x = null, y = 34, size = 300 } = {}) {
  if (alpha <= 0) return;
  const s = size * U, X = x ?? W - 40 * U - s, Y = y * U + (1 - alpha) * 18 * U;
  BOX('el', X, Y, X + s, Y + s, alpha, 'card ' + name);
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24 * U; ctx.shadowOffsetY = 6 * U;
  rr(ctx, X, Y, s, s, 18 * U); ctx.fillStyle = bustBack(ctx, s, grey * STYLE.grey > 0.5); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rr(ctx, X, Y, s, s, 18 * U); ctx.clip(); ctx.translate(X + s / 2, Y + s * 0.56); drawBust(ctx, img, s * 0.52, grey * STYLE.grey > 0.5);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, Y + s * 0.62, 0, Y + s); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = g; ctx.fillRect(X, Y, s, s);
  ctx.restore();
  rr(ctx, X, Y, s, s, 18 * U); ctx.strokeStyle = 'rgba(54,194,180,0.85)'; ctx.lineWidth = 2.5 * U; ctx.stroke();
  ctx.font = `700 ${28 * U}px Cinzel`; ctx.letterSpacing = `${1.5 * U}px`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = COL.ivory;
  ctx.fillText(name, X + s / 2, Y + s - 24 * U);
  ctx.fillStyle = COL.teal; ctx.fillRect(X + s / 2 - 28 * U, Y + s - 14 * U, 56 * U, 2.5 * U);
  ctx.restore();
}

// ---------------------------------------------------------------- icons & marks
/** painted cutout, anchored at the bottom centre, with a soft ground shadow. h = height in px. */
export function icon(ctx, img, x, y, h, { alpha = 1, scale = 1, flip = false, grey = 0, rise = 0 } = {}) {
  if (!img || alpha <= 0 || scale <= 0) return;
  const w = h * img.width / img.height;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y - rise); ctx.scale(scale * (flip ? -1 : 1), scale);
  ctx.save(); ctx.globalAlpha = alpha * 0.45; ctx.fillStyle = '#000'; ctx.filter = `blur(${h * 0.05}px)`; ctx.beginPath(); ctx.ellipse(0, rise / scale, w * 0.42, h * 0.07, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  if (grey * STYLE.grey) ctx.filter = `grayscale(${grey * STYLE.grey})`;
  ctx.drawImage(img, -w / 2, -h, w, h);
  ctx.restore();
  BOX('el', x - w / 2 * scale, y - rise - h * scale, x + w / 2 * scale, y - rise, alpha * (scale > 0.7 ? 1 : 0), 'icon ' + (img.src || '').split('/').pop());
}

/** thin gold highlight ring + faint outer ring, drawn on over ~0.3 s, slow pulse after. */
export function ring(ctx, x, y, r, t, t0, { alpha = 1, color = COL.teal, U = 1 } = {}) {
  const u = clamp((t - t0) / 0.35); if (u <= 0 || alpha <= 0) return;
  const p = 1 + 0.04 * Math.sin((t - t0) * 3.2);
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = 3.5 * U;
  ctx.beginPath(); ctx.arc(x, y, r * p, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * easeOut(u)); ctx.stroke();
  ctx.globalAlpha = alpha * 0.35 * u; ctx.lineWidth = 2 * U; ctx.beginPath(); ctx.arc(x, y, r * 1.6 * p, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
/** expanding pulse ring (one-shot). */
export function pulse(ctx, x, y, r, t, t0, { dur = 1.2, color = COL.teal, U = 1, lw = 3 } = {}) {
  const u = (t - t0) / dur; if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = color; ctx.lineWidth = lw * U;
  ctx.beginPath(); ctx.arc(x, y, r * easeOut(u), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}
/** concentric rings of small dots, growing out (gathering / spreading) or shrinking in (encircling). */
export function dotRings(ctx, x, y, R, u, { rings = 4, alpha = 1, color = COL.gold, U = 1, inward = false } = {}) {
  if (alpha <= 0 || u <= 0) return;
  ctx.save(); ctx.fillStyle = color;
  for (let i = 1; i <= rings; i++) {
    const k = clamp(u * rings - (i - 1) * 0.6), rr0 = R * (i / rings) * (inward ? lerp(1.6, 1, ease(k)) : ease(k));
    if (k <= 0) continue;
    const n = Math.round(10 + i * 9);
    ctx.globalAlpha = alpha * clamp(k * 2) * 0.9;
    for (let j = 0; j < n; j++) { const a = (j / n) * Math.PI * 2 + i * 0.3; ctx.beginPath(); ctx.arc(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0, 3.2 * U, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}

/** round gold-ringed badge with "?" or an image, pops in. */
export function badge(ctx, x, y, r, { img = null, text = '?', alpha = 1, scale = 1, glow = 0, U = 1, lit = 1 } = {}) {
  if (alpha <= 0 || scale <= 0) return;
  BOX('el', x - r * scale, y - r * scale, x + r * scale, y + r * scale, alpha, 'badge ' + text);
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(scale, scale);
  if (glow > 0) { const g = ctx.createRadialGradient(0, 0, r * 0.8, 0, 0, r * 2); g.addColorStop(0, `rgba(54,194,180,${0.45 * glow})`); g.addColorStop(1, 'rgba(54,194,180,0)'); ctx.fillStyle = g; ctx.fillRect(-r * 2, -r * 2, r * 4, r * 4); }
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16 * U;
  const g = ctx.createRadialGradient(0, -r * 0.3, 0, 0, 0, r); g.addColorStop(0, '#16393d'); g.addColorStop(1, '#071417');
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = r * 0.09; ctx.strokeStyle = lit ? COL.teal : 'rgba(54,194,180,0.45)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2); ctx.lineWidth = r * 0.025; ctx.strokeStyle = 'rgba(217,178,107,0.6)'; ctx.stroke();
  if (img) { const s = r * 1.25; ctx.drawImage(img, -s / 2, -s / 2, s, s * img.height / img.width); }
  else { ctx.fillStyle = lit ? COL.ivory : 'rgba(244,234,213,0.5)'; ctx.font = `900 ${r * (text.length > 2 ? 0.5 : text.length > 1 ? 0.7 : 1.0)}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px'; ctx.fillText(text, 0, r * 0.06); }
  ctx.restore();
}

/** route line (screen points, quadratic via middle control), drawn on with progress u, arrowhead leads. */
export function route(ctx, a, c, b, u, { color = '#ecd9a8', width = 6, dash = [22, 16], alpha = 1, U = 1, head = true } = {}) {
  if (u <= 0 || alpha <= 0) return;
  const N = 60, pts = [];
  for (let i = 0; i <= N; i++) { const s = (i / N) * clamp(u); pts.push([(1 - s) ** 2 * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1]]); }
  ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.setLineDash(dash.map((d) => d * U)); ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = (width + 4) * U;
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.setLineDash([]);
  if (head && pts.length > 2) {
    const [x1, y1] = pts[pts.length - 1], [x0, y0] = pts[pts.length - 3], ang = Math.atan2(y1 - y0, x1 - x0), L = width * 3.6 * U;
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(ang) * L * 0.5, y1 + Math.sin(ang) * L * 0.5);
    ctx.lineTo(x1 + Math.cos(ang + 2.5) * L, y1 + Math.sin(ang + 2.5) * L); ctx.lineTo(x1 + Math.cos(ang - 2.5) * L, y1 + Math.sin(ang - 2.5) * L); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/** map pin: gold ring dot + dark label pill. */
export function pin(ctx, x, y, text, { alpha = 1, U = 1, side = 'right', star = false, size = 26, flag = null } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8 * U;
  if (star) {
    ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.45 : 1) * 17 * U, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath();
    ctx.fillStyle = COL.gold; ctx.fill(); ctx.lineWidth = 2.5 * U; ctx.strokeStyle = '#1a1a1a'; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(x, y, 11 * U, 0, Math.PI * 2); ctx.fillStyle = '#0a1619'; ctx.fill(); ctx.lineWidth = 3 * U; ctx.strokeStyle = COL.teal; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 4.5 * U, 0, Math.PI * 2); ctx.fillStyle = COL.ivory; ctx.fill();
  }
  ctx.shadowColor = 'transparent';
  if (text) {
    ctx.font = `500 ${size * 1.04 * U}px Oswald`; ctx.letterSpacing = `${size * 0.03 * U}px`;
    const fh = size * 0.86 * U, fw = flag ? fh * flag.width / flag.height + 10 * U : 0;
    const w = ctx.measureText(text).width + 24 * U + fw, h = size * 1.5 * U, lx = side === 'right' ? x + 20 * U : x - 20 * U - w;
    rr(ctx, lx, y - h / 2, w, h, 3 * U); ctx.fillStyle = 'rgba(9,20,24,0.9)'; ctx.fill();
    ctx.fillStyle = COL.teal; ctx.fillRect(side === 'right' ? lx : lx + w - 3 * U, y - h / 2, 3 * U, h);
    ctx.fillStyle = COL.ivory; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(text, lx + 12 * U + fw, y + 1 * U);
    if (flag) flatFlag(ctx, flag, lx + 11 * U, y - fh / 2, fw - 10 * U, fh, U);
    BOX('text', lx, y - h / 2, lx + w, y + h / 2, alpha, 'pin ' + text);
  }
  BOX('el', x - 12 * U, y - 12 * U, x + 12 * U, y + 12 * U, alpha, 'pindot ' + text);
  ctx.restore();
}

/** locator minimap card (bottom-left): small overview plate + yellow ring at the view centre. */
export function minimap(ctx, W, H, small, bb, v, alpha, U) {
  if (!small || alpha <= 0) return;
  const w = 300 * U, h = w * 9 / 16, x = 40 * U, y = H - 40 * U - h;
  BOX('el', x, y, x + w, y + h, alpha, 'minimap');
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U;
  rr(ctx, x, y, w, h, 12 * U); ctx.fillStyle = '#11181d'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rr(ctx, x, y, w, h, 12 * U); ctx.clip(); ctx.filter = 'brightness(0.62) saturate(0.6)'; ctx.drawImage(small, x, y, w, h); ctx.restore();
  rr(ctx, x, y, w, h, 12 * U); ctx.strokeStyle = 'rgba(54,194,180,0.6)'; ctx.lineWidth = 2 * U; ctx.stroke();
  const mx = x + ((v.lon - bb[0]) / (bb[2] - bb[0])) * w, my = y + ((bb[3] - v.lat) / (bb[3] - bb[1])) * h;
  ctx.strokeStyle = COL.teal; ctx.lineWidth = 2.5 * U; ctx.beginPath(); ctx.arc(mx, my, 9 * U, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = COL.teal; ctx.beginPath(); ctx.arc(mx, my, 3 * U, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** full-screen cinematic still: cover-fit, slow push, slight desaturation, vignette. */
export function cinematic(ctx, W, H, img, t, t0, alpha, { push = 0.022, fx = 0.5, fy = 0.5, _full = 0 } = {}) {
  if (!img || alpha <= 0) return;
  if (STYLE.frame && !_full) { ctx.save(); ctx.translate(-STYLE.frame.x, -STYLE.frame.y); cinematic(ctx, STYLE.frame.W, STYLE.frame.H, img, t, t0, alpha, { push, fx, fy, _full: 1 }); ctx.restore(); return; }
  if (alpha >= 0.6) BOX('cover', 0, 0, W, H, 1);
  const s = Math.max(W / img.width, H / img.height) * (1.02 + push * Math.max(0, t - t0));
  const w = img.width * s, h = img.height * s;
  ctx.save(); ctx.globalAlpha = alpha; ctx.filter = 'saturate(0.72) contrast(1.05) brightness(0.92)';
  ctx.drawImage(img, (W - w) * fx, (H - h) * fy, w, h); ctx.filter = 'none';
  vignette(ctx, W, H, 0.65); ctx.restore();
}

/** VS card pair: left & right rounded panels (colour gradients) with portraits + names, crossed-swords coin in the middle. */
export function vsCard(ctx, W, H, L, R, alpha, U, imgs = {}) {
  if (alpha <= 0) return;
  const s = 1 - (1 - alpha) * 0.06, pw = 520 * U, ph = 420 * U, gap = 150 * U, cy = H * 0.47;
  BOX('el', W / 2 - gap / 2 - pw, cy - ph / 2, W / 2 + gap / 2 + pw, cy + ph / 2, alpha, 'vsCard'); globalThis.__BOXOFF = true;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(W / 2, cy); ctx.scale(s, s); ctx.translate(-W / 2, -cy);
  [[L, W / 2 - gap / 2 - pw], [R, W / 2 + gap / 2]].forEach(([side, x]) => {
    const y = cy - ph / 2, g = ctx.createLinearGradient(0, y, 0, y + ph);
    g.addColorStop(0, side.c0); g.addColorStop(1, 'rgba(16,20,24,0.95)');
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 26 * U; rr(ctx, x, y, pw, ph, 14 * U); ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = side.edge || 'rgba(54,194,180,0.75)'; ctx.lineWidth = 2.5 * U; ctx.stroke();
    if (side.flag) { const fh = 46 * U, fw = fh * side.flag.width / side.flag.height; ctx.drawImage(side.flag, x + pw / 2 - fw / 2, y + 22 * U, fw, fh); }
    const items = side.items || [];
    items.forEach((it, i) => {
      const ix = x + pw * ((i + 1) / (items.length + 1));
      if (it.cut) icon(ctx, it.cut, ix, y + ph * 0.74, ph * 0.5);
      else diamond(ctx, it.img, ix, y + ph * 0.43, 92 * U, { label: it.label, U });
    });
    ctx.font = `900 ${36 * U}px Cinzel`; ctx.letterSpacing = `${2 * U}px`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = COL.ivory;
    ctx.lineWidth = 6 * U; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.strokeText(side.name, x + pw / 2, y + ph - 30 * U); ctx.fillText(side.name, x + pw / 2, y + ph - 30 * U);
  });
  if (imgs.swords) { const r = 62 * U; ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, Math.PI * 2); ctx.fillStyle = '#0d2a2d'; ctx.fill(); ctx.lineWidth = 3 * U; ctx.strokeStyle = COL.teal; ctx.stroke(); ctx.drawImage(imgs.swords, W / 2 - r, cy - r, r * 2, r * 2); }
  ctx.restore(); globalThis.__BOXOFF = false;
}

/** shared 'card' panel (dark, gold hairline) with a title + body lines. */
export function infoCard(ctx, x, y, w, lines, alpha, U, { title = '' } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  const lh = 46 * U, h = (title ? 70 * U : 24 * U) + lines.length * lh + 20 * U;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 20 * U; rr(ctx, x, y, w, h, 14 * U); ctx.fillStyle = COL.card; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(54,194,180,0.6)'; ctx.lineWidth = 2 * U; ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px';
  let yy = y + 20 * U;
  if (title) { ctx.font = `900 ${28 * U}px Cinzel`; ctx.fillStyle = COL.teal; ctx.fillText(title, x + 26 * U, yy + 18 * U); yy += 54 * U; ctx.fillStyle = 'rgba(54,194,180,0.35)'; ctx.fillRect(x + 26 * U, yy - 10 * U, w - 52 * U, 2 * U); }
  lines.forEach((l, i) => { ctx.font = `${l.b ? 700 : 500} ${31 * U}px Oswald`; ctx.fillStyle = l.c || COL.white; ctx.fillText(l.t ?? l, x + 26 * U, yy + lh * i + lh / 2); });
  ctx.restore();
}

/** big centred quote / title line on a dim: Cinzel, ivory, with turquoise rules either side. */
export function bigLine(ctx, W, y, text, alpha, U, { size = 64, color = COL.ivory, rule = true } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `900 ${size * U}px Cinzel`; ctx.letterSpacing = `${size * 0.06 * U}px`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(text).width;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18 * U; ctx.fillStyle = color; ctx.fillText(text, W / 2, y); ctx.shadowColor = 'transparent';
  BOX('text', W / 2 - w / 2, y - size * 0.55 * U, W / 2 + w / 2, y + size * 0.55 * U, alpha, text);
  if (rule) { ctx.fillStyle = COL.teal; const L = 90 * U * alpha; ctx.fillRect(W / 2 - w / 2 - 40 * U - L, y - 1.5 * U, L, 3 * U); ctx.fillRect(W / 2 + w / 2 + 40 * U, y - 1.5 * U, L, 3 * U); }
  ctx.restore();
}

/** horizontal comparison bars: items [{label, value, color}] scaled to max; grows with u. */
export function bars(ctx, x, y, w, items, u, alpha, U, { max = null, unit = '' } = {}) {
  if (alpha <= 0) return;
  const m = max ?? Math.max(...items.map((i) => i.value)), bh = 54 * U, gap = 26 * U;
  ctx.save(); ctx.globalAlpha = alpha;
  items.forEach((it, i) => {
    const yy = y + i * (bh + gap), bw = w * (it.value / m) * ease(clamp(u * 1.3 - i * 0.25));
    ctx.font = `600 ${26 * U}px Oswald`; ctx.letterSpacing = `${1 * U}px`; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillStyle = COL.ivory;
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8 * U; ctx.fillText(it.label, x, yy - 6 * U); ctx.shadowColor = 'transparent';
    BOX('text', x, yy - 36 * U, x + ctx.measureText(it.label).width, yy - 6 * U, alpha, it.label); BOX('el', x, yy, x + w, yy + bh, alpha, 'bar');
    ctx.fillStyle = 'rgba(9,20,24,0.85)'; ctx.fillRect(x, yy, w, bh);
    ctx.fillStyle = it.color || COL.teal; ctx.fillRect(x, yy, bw, bh);
    if (it.text && bw > 10 * U) { ctx.font = `700 ${28 * U}px Oswald`; ctx.textBaseline = 'middle'; ctx.fillStyle = '#071417'; const tw = ctx.measureText(it.text).width; if (bw > tw + 30 * U) ctx.fillText(it.text, x + 14 * U, yy + bh / 2 + 1 * U); else { ctx.fillStyle = COL.ivory; ctx.fillText(it.text, x + bw + 12 * U, yy + bh / 2 + 1 * U); } }
  });
  ctx.restore();
}

/** timeline ruler with two end years and a filling bar (used for "600 years"). */
export function timeline(ctx, W, y, a, b, u, alpha, U, { label = '' } = {}) {
  if (alpha <= 0) return;
  const x0 = W * 0.2, x1 = W * 0.8, k = ease(u);
  BOX('el', x0 - 60 * U, y - 80 * U, x1 + 60 * U, y + (label ? 80 : 14) * U, alpha, 'timeline');
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(9,20,24,0.85)'; ctx.fillRect(x0, y - 7 * U, x1 - x0, 14 * U);
  ctx.fillStyle = COL.ottoman; ctx.fillRect(x0, y - 7 * U, (x1 - x0) * k, 14 * U);
  ctx.font = `900 ${46 * U}px Cinzel`; ctx.textBaseline = 'bottom'; ctx.fillStyle = COL.ivory; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12 * U;
  ctx.textAlign = 'center'; ctx.fillText(a, x0, y - 26 * U); ctx.globalAlpha = alpha * clamp(k * 3 - 2); ctx.fillText(b, x1, y - 26 * U); ctx.globalAlpha = alpha;
  [x0, x1].forEach((x) => { ctx.beginPath(); ctx.arc(x, y, 12 * U, 0, Math.PI * 2); ctx.fillStyle = COL.teal; ctx.fill(); });
  if (label) { ctx.globalAlpha = alpha * clamp(k * 2 - 1); ctx.font = `600 ${34 * U}px Oswald`; ctx.letterSpacing = `${3 * U}px`; ctx.textBaseline = 'top'; ctx.fillStyle = COL.mint; ctx.fillText(label, W / 2, y + 30 * U); }
  ctx.restore();
}

/** draw an image centred at x,y with height h (no shadow), alpha/scale. */
export function sprite(ctx, img, x, y, h, { alpha = 1, scale = 1, rot = 0 } = {}) {
  if (!img || alpha <= 0 || scale <= 0) return;
  const w = h * img.width / img.height;
  BOX('el', x - w / 2 * scale, y - h / 2 * scale, x + w / 2 * scale, y + h / 2 * scale, alpha * (scale > 0.7 ? 1 : 0), 'sprite ' + (img.src || '').split('/').pop());
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale); ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore();
}

// ---------------------------------------------------------------- flags & armies
/** small flat flag (inline in pins, tags, labels): cloth + thin light rim. */
export function flatFlag(ctx, img, x, y, w, h, U = 1) {
  if (!img) return;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 4 * U; ctx.drawImage(img, x, y, w, h); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.2 * U; ctx.strokeRect(x, y, w, h); ctx.restore();
}
const _flags = {};
/** procedural national flags (300×200) for powers the asset pack has no standard for. */
export function flagImg(code) {
  if (_flags[code]) return _flags[code];
  const c = document.createElement('canvas'); c.width = 300; c.height = 200; const g = c.getContext('2d');
  const hs = (cols) => cols.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, Math.floor(i * 200 / cols.length), 300, Math.ceil(200 / cols.length) + 1); });
  const vs = (cols) => cols.forEach((col, i) => { g.fillStyle = col; g.fillRect(Math.floor(i * 300 / cols.length), 0, Math.ceil(300 / cols.length) + 1, 200); });
  const star = (x, y, r, col) => { g.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.4 : r, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fillStyle = col; g.fill(); };
  if (code === 'hu') hs(['#ce2939', '#ffffff', '#477050']);
  else if (code === 'at') hs(['#c8102e', '#ffffff', '#c8102e']);
  else if (code === 'ru') hs(['#ffffff', '#0039a6', '#d52b1e']);
  else if (code === 'de1914') hs(['#000000', '#ffffff', '#dd0000']);
  else if (code === 'fr') vs(['#0055a4', '#ffffff', '#ef4135']);
  else if (code === 'sy') { hs(['#007a3d', '#ffffff', '#000000']); [105, 150, 195].forEach((x) => star(x, 100, 22, '#ce1126')); }
  else if (code === 'eg') { hs(['#ce1126', '#ffffff', '#000000']); g.fillStyle = '#c09300';
    g.beginPath(); g.moveTo(150, 72); g.lineTo(122, 84); g.lineTo(130, 118); g.lineTo(150, 128); g.lineTo(170, 118); g.lineTo(178, 84); g.closePath(); g.fill();
    g.beginPath(); g.arc(150, 76, 9, 0, Math.PI * 2); g.fill(); g.fillRect(138, 124, 24, 6); }
  else if (code === 'gr') { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#0d5eaf'; g.fillRect(0, i * 200 / 9, 300, 200 / 9 + 1); }
    const q = 200 * 5 / 9; g.fillStyle = '#0d5eaf'; g.fillRect(0, 0, q, q); g.fillStyle = '#ffffff'; g.fillRect(q * 0.4, 0, q * 0.2, q); g.fillRect(0, q * 0.4, q, q * 0.2); }
  else if (code === 'uk') { g.fillStyle = '#012169'; g.fillRect(0, 0, 300, 200);
    g.save(); g.beginPath(); g.rect(0, 0, 300, 200); g.clip(); g.lineCap = 'butt';
    g.strokeStyle = '#ffffff'; g.lineWidth = 40; g.beginPath(); g.moveTo(0, 0); g.lineTo(300, 200); g.moveTo(300, 0); g.lineTo(0, 200); g.stroke();
    g.strokeStyle = '#c8102e'; g.lineWidth = 13; g.beginPath(); g.moveTo(0, 0); g.lineTo(300, 200); g.moveTo(300, 0); g.lineTo(0, 200); g.stroke(); g.restore();
    g.fillStyle = '#ffffff'; g.fillRect(125, 0, 50, 200); g.fillRect(0, 75, 300, 50); g.fillStyle = '#c8102e'; g.fillRect(135, 0, 30, 200); g.fillRect(0, 85, 300, 30); }
  else { g.fillStyle = '#777'; g.fillRect(0, 0, 300, 200); }
  return (_flags[code] = c);
}
/** waving flag on a short pole; (x, y) = centre of the cloth, h = cloth height in px. */
export function flagEl(ctx, img, x, y, h, { alpha = 1, scale = 1, t = 0, grey = 0, U = 1, pole = 0.9 } = {}) {
  if (!img || alpha <= 0 || scale <= 0) return;
  h *= scale; const w = h * img.width / img.height, x0 = x - w / 2, y0 = y - h / 2, N = 22, amp = h * 0.07;
  ctx.save(); ctx.globalAlpha = alpha; if (grey * STYLE.grey) ctx.filter = `grayscale(${grey * STYLE.grey})`;
  // pole + gold finial
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8 * U;
  ctx.strokeStyle = '#2b2118'; ctx.lineWidth = 4.5 * U; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 - 2 * U, y0 - 8 * U); ctx.lineTo(x0 - 2 * U, y0 + h * (1 + pole)); ctx.stroke();
  ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 1.6 * U; ctx.beginPath(); ctx.moveTo(x0 - 3 * U, y0 - 6 * U); ctx.lineTo(x0 - 3 * U, y0 + h * (1 + pole) - 2 * U); ctx.stroke();
  ctx.beginPath(); ctx.arc(x0 - 2 * U, y0 - 11 * U, 5 * U, 0, Math.PI * 2); ctx.fillStyle = COL.gold; ctx.fill();
  // cloth in vertical strips, travelling wave growing away from the pole, with light/shade
  ctx.shadowBlur = 10 * U; ctx.shadowOffsetY = 3 * U;
  const iw = img.width / N, dw = w / N;
  for (let i = 0; i < N; i++) {
    const u = i / N, ph = t * 5.2 - i * 0.55, dy = Math.sin(ph) * amp * u, dx = x0 + i * dw;
    ctx.drawImage(img, i * iw, 0, iw, img.height, dx, y0 + dy, dw + 0.8, h);
    if (i === 0) ctx.shadowColor = 'transparent';
    const sh = Math.cos(ph) * 0.16 * (0.3 + u);
    ctx.fillStyle = sh > 0 ? `rgba(255,255,255,${sh})` : `rgba(0,0,0,${-sh * 1.4})`; ctx.fillRect(dx, y0 + dy, dw + 0.8, h);
  }
  ctx.restore();
  BOX('el', x0 - 8 * U, y0 - 16 * U, x0 + w, y0 + h * (1 + pole), alpha * (scale > 0.7 ? 1 : 0), 'flag');
}
/** a small army: n painted cutouts in two staggered ranks (back rank smaller and darker), anchored at the front rank's feet.
 *  march > 0 adds a step bob. Returns the formation's width in px. */
export function army(ctx, img, x, y, h, n, { alpha = 1, scale = 1, flip = false, grey = 0, t = 0, march = 0, gap = 0.5, U = 1 } = {}) {
  if (!img || alpha <= 0 || scale <= 0 || n <= 0) return 0;
  const w = h * img.width / img.height, front = Math.ceil(n / 2), back = n - front, dx = w * gap;
  const span = (front - 1) * dx + w;
  globalThis.__BOXOFF = true;
  const unit = (ux, uy, hh, i, dark) => { const bob = march ? Math.abs(Math.sin(t * 7 + i * 1.7)) * hh * 0.025 * march : 0;
    ctx.save(); if (dark) ctx.filter = `brightness(${dark})`; icon(ctx, img, ux, uy - bob, hh, { alpha, scale, flip, grey }); ctx.restore(); };
  for (let i = 0; i < back; i++) unit(x - (back - 1) * dx / 2 + i * dx + (flip ? -1 : 1) * dx * 0.25, y - h * 0.16 * scale, h * 0.86, i + 7, 0.82);
  for (let i = 0; i < front; i++) unit(x - (front - 1) * dx / 2 + i * dx, y, h, i, 0);
  globalThis.__BOXOFF = false;
  BOX('el', x - span / 2 * scale, y - h * 1.08 * scale, x + span / 2 * scale, y, alpha * (scale > 0.7 ? 1 : 0), 'army ' + (img.src || '').split('/').pop());
  return span;
}
