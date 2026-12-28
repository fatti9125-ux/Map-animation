// Cartoon-atlas house style (see docs/analysis/punic-cartoon-atlas-16x9.md):
// flat navy sea + satellite land plate, smoothed white coastlines whose width grows with zoom, flat faction fills,
// hand-lettered pins, emblem tags, flip-tile years, block arrows, outlined titles; round-headed dot-eyed cast with
// thin stick arms; illustrated sets; khaki battle board. All drawings are original.

export const NAVY = '#0a082d';
export const FAC = { red: '#b63a28', blue: '#3c60cb', peri: '#7d94be', plum: '#745276', teal: '#5fb2a8', mustard: '#cbb620', olive: '#cbd08d', slate: '#5e6a8e', green: '#5ccf5c' };
const INK = '#1c1714';

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eout = (x) => 1 - Math.pow(1 - clamp(x), 3);
/** pop-in scale with a small overshoot, 0 before t0, 1 after ~0.3 s */
export const pop = (t, t0, d = 0.28) => { const x = clamp((t - t0) / d); if (x <= 0) return 0; const s = 1.70158 * 1.4; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
export const fade = (t, t0, t1, fi = 0.25, fo = 0.25) => clamp((t - t0) / fi) * (t1 == null ? 1 : clamp((t1 - t) / fo));

export function loadImg(src) { return new Promise((r, j) => { const im = new Image(); im.onload = () => r(im); im.onerror = j; im.src = src; }); }

// ------------------------------------------------------------------------------------------------ text
/** outlined text: white fill with a dark rounded outline (the style's universal lettering). */
export function otext(ctx, s, x, y, { font, size, fill = '#fff', stroke = INK, lw = 0.16, align = 'center', base = 'alphabetic', rot = 0, alpha = 1, scale = 1, shadow = 0.35, spacing = 0 } = {}) {
  if (alpha <= 0 || scale <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  ctx.font = `${font.replace('$', size)}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.letterSpacing = `${spacing}px`;
  ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (shadow) { ctx.fillStyle = `rgba(0,0,0,${shadow})`; ctx.strokeStyle = `rgba(0,0,0,${shadow})`; ctx.lineWidth = size * lw * 2; ctx.strokeText(s, size * 0.03, size * 0.06); }
  ctx.strokeStyle = stroke; ctx.lineWidth = size * lw * 2; ctx.strokeText(s, 0, 0);
  ctx.fillStyle = fill; ctx.fillText(s, 0, 0);
  ctx.restore();
}
export const F = { title: '400 $px "Lilita One"', hand: '400 $px "Patrick Hand"', caps: '600 $px Oswald', capsB: '700 $px Oswald', speech: '600 $px Fredoka' };

/** typed-on substring helper */
export const typed = (s, t, t0, cps = 28) => s.slice(0, Math.max(0, Math.floor((t - t0) * cps)));

// ------------------------------------------------------------------------------------------------ map
/** map = { img, meta } from prep_cartoon.py; cam = { x, y, s } (plate px centre, screen px per plate px) */
export async function loadMap(dir) {
  const [img, meta] = await Promise.all([loadImg(`${dir}/plate.jpg`), fetch(`${dir}/map.json`).then((r) => r.json())]);
  const paths = {};
  for (const [k, polys] of Object.entries(meta.layers)) {
    const p = new Path2D();
    for (const poly of polys) { p.moveTo(poly[0][0], poly[0][1]); for (let i = 1; i < poly.length; i++) p.lineTo(poly[i][0], poly[i][1]); p.closePath(); }
    paths[k] = p;
  }
  const n = 256 * 2 ** meta.z;
  const ll = (lon, lat) => { const r = (lat * Math.PI) / 180; return [((lon + 180) / 360) * n - meta.X0, ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n - meta.Y0]; };
  return { img, meta, paths, ll };
}

/** camera keyframes [[t, x, y, s], ...] (plate px); moves ease with the 'cam' shape; returns {x,y,s,v} (v = zoom speed for blur) */
export function camAt(keys, t) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], s: keys[0][3], v: 0 };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b[0]) {
      const u = (t - a[0]) / (b[0] - a[0]);
      const e = ease(u);
      const ls = Math.log(a[3]) + (Math.log(b[3]) - Math.log(a[3])) * e;
      const de = 6 * u * (1 - u) * Math.abs(Math.log2(b[3] / a[3])) / (b[0] - a[0]);
      const dp = 6 * u * (1 - u) * Math.hypot(b[1] - a[1], b[2] - a[2]) * Math.exp(ls) / (b[0] - a[0]);
      return { x: a[1] + (b[1] - a[1]) * e, y: a[2] + (b[2] - a[2]) * e, s: Math.exp(ls), v: de, pv: dp };
    }
  }
  const z = keys[keys.length - 1]; return { x: z[1], y: z[2], s: z[3], v: 0 };
}

export function applyCam(ctx, cam, W, H) { ctx.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, H / 2 - cam.y * cam.s); }
export const toScreen = (cam, W, H, p) => [W / 2 + (p[0] - cam.x) * cam.s, H / 2 + (p[1] - cam.y) * cam.s];

/** coast/border width in screen px: grows with zoom (measured: w ~ zoom^0.7) */
export const lineW = (cam, sWide, U) => 4.2 * U * Math.pow(cam.s / sWide, 0.7);

/**
 * draw the map: navy, plate, faction fills, white coast + borders.
 * fills: [{ layer, color, alpha, clip(ctx) (optional extra clip in plate px), grow: {at:[x,y], r} }]
 */
export function drawMap(ctx, M, cam, W, H, U, { sWide, fills = [] }) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); applyCam(ctx, cam, W, H);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(M.img, 0, 0);
  const lw = lineW(cam, sWide, U) / cam.s;
  for (const f of fills) {
    if ((f.alpha ?? 1) <= 0) continue;
    ctx.save();
    if (f.grow) { ctx.beginPath(); ctx.arc(f.grow.at[0], f.grow.at[1], Math.max(0.01, f.grow.r), 0, Math.PI * 2); ctx.clip(); }
    if (f.clip) f.clip(ctx);
    if (f.grow) { ctx.save(); ctx.clip(M.paths[f.layer]); ctx.drawImage(M.img, 0, 0); ctx.restore(); }
    ctx.globalAlpha = 0.9 * (f.alpha ?? 1); ctx.fillStyle = f.color; ctx.fill(M.paths[f.layer]);
    ctx.restore();
  }
  // halo + white lines: the coast, then every faction outline (borders between factions)
  const strokeAll = (style, w) => {
    ctx.strokeStyle = style; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.stroke(M.paths.coast);
    for (const f of fills) if ((f.alpha ?? 1) > 0.5 && !f.grow && !f.clip) ctx.stroke(M.paths[f.layer]);
  };
  strokeAll('rgba(4,3,20,0.35)', lw * 2.1);
  strokeAll('#ffffff', lw);
  // advancing edge of a growing fill gets its own white line
  for (const f of fills) if (f.grow && f.grow.r > 0) {
    ctx.save(); ctx.clip(M.paths[f.over || f.layer]); ctx.beginPath(); ctx.arc(f.grow.at[0], f.grow.at[1], f.grow.r, 0, Math.PI * 2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = lw * 0.9; ctx.stroke(); ctx.restore();
  }
  // border line where a grown area meets another fill for good (edge: plate px points, null = new line), shown as far as the growth has reached
  for (const f of fills) if (f.edge && f.grow && f.grow.r > 0) {
    ctx.save(); ctx.beginPath(); ctx.arc(f.grow.at[0], f.grow.at[1], f.grow.r, 0, Math.PI * 2); ctx.clip(); ctx.clip(M.paths[f.edgeIn || f.layer]);
    for (const [st, w] of [['rgba(4,3,20,0.35)', lw * 2.1], ['#fff', lw]]) { ctx.beginPath(); f.edge.forEach((p, i) => p && (f.edge[i - 1] ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = st; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
  // faint corner vignette
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,10,0.32)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/** motion blur for crash zooms / whip pans: re-draw the frame scaled a few times at low alpha */
export function zoomBlur(ctx, canvas, W, H, amount) {
  if (amount < 0.02) return;
  const n = 6, a = Math.min(1.2, amount);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 1; i <= n; i++) {
    const k = 1 + a * 0.006 * i; ctx.globalAlpha = 0.5 / (i + 1);
    ctx.drawImage(canvas, W / 2 - (W * k) / 2, H / 2 - (H * k) / 2, W * k, H * k);
  }
  ctx.restore();
}

// ------------------------------------------------------------------------------------------------ map elements
/** city pin: white disc, dark ring, diagonal leader, hand-lettered name */
export function cityPin(ctx, x, y, name, t, t0, U, { size = 46, side = 'ur', r = 11 } = {}) {
  const k = pop(t, t0); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.arc(0, 0, r * U, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3 * U; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  const lt = clamp((t - t0 - 0.12) / 0.2); if (lt <= 0) return;
  const dx = side.includes('l') ? -1 : 1, dy = side.includes('d') ? 1 : -1;
  const ax = dx * (r + 6) * U, ay = dy * (r + 4) * U, bx = dx * (r + 30) * U * lt, by = dy * (r + 20) * U * lt;
  ctx.save(); ctx.translate(x, y);
  ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 6 * U; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * U; ctx.stroke();
  ctx.restore();
  otext(ctx, typed(name, t, t0 + 0.25, 30), x + bx + dx * 6 * U, y + by + (dy < 0 ? 0 : size * 0.75) * U, { font: F.hand, size: size * U, align: dx > 0 ? 'left' : 'right', lw: 0.12 });
}

/** original faction emblem tiles */
export function emblem(ctx, kind, x, y, h, { alpha = 1 } = {}) {
  const w = h * 1.25;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w / 2 + h * 0.05, -h / 2 + h * 0.07, w, h);
  if (kind === 'caesar') {
    ctx.fillStyle = '#9e1f1a'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = '#e8b93a'; ctx.lineWidth = h * 0.06; ctx.strokeRect(-w / 2 + h * 0.08, -h / 2 + h * 0.08, w - h * 0.16, h - h * 0.16);
    // laurel wreath: two arcs of leaves + a white star (Venus, the family's claimed ancestor)
    for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) {
      const a = Math.PI / 2 + sd * (0.35 + i * 0.36), rr = h * 0.3;
      const lx = Math.cos(a) * rr, ly = Math.sin(a) * rr * 0.95 - h * 0.02;
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + sd * 1.1); ctx.fillStyle = '#e8b93a';
      ctx.beginPath(); ctx.ellipse(0, 0, h * 0.075, h * 0.035, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    star(ctx, 0, -h * 0.02, h * 0.15, h * 0.065, '#fff');
  } else {
    ctx.fillStyle = '#f4f1e8'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = '#2b4bb0'; ctx.lineWidth = h * 0.07; ctx.strokeRect(-w / 2 + h * 0.06, -h / 2 + h * 0.06, w - h * 0.12, h - h * 0.12);
    ctx.fillStyle = '#2b4bb0'; ctx.font = `700 ${h * 0.36}px Cinzel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px';
    ctx.fillText('SPQR', 0, h * 0.03);
    ctx.fillRect(-w * 0.32, -h * 0.24, w * 0.64, h * 0.035); ctx.fillRect(-w * 0.32, h * 0.22, w * 0.64, h * 0.035);
  }
  ctx.lineWidth = Math.max(1, h * 0.04); ctx.strokeStyle = INK; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}
function star(ctx, x, y, R, r, col) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}

/** commander tag: emblem tile + condensed caps name */
export function tag(ctx, kind, name, x, y, t, t0, U, { size = 34, side = 'r', alpha = 1 } = {}) {
  const k = pop(t, t0); if (k <= 0) return;
  const h = size * 1.05 * U, w = h * 1.25;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(k, k);
  emblem(ctx, kind, 0, 0, h);
  otext(ctx, name, side === 'r' ? w / 2 + 8 * U : -w / 2 - 8 * U, size * 0.36 * U, { font: F.caps, size: size * U, align: side === 'r' ? 'left' : 'right', lw: 0.13, shadow: 0.3 });
  ctx.restore();
}

/** cream flip tiles for a year, e.g. yearTiles(ctx,'49','BC', ...) — digits flip in one by one */
export function yearTiles(ctx, digits, era, x, y, t, t0, U, { h = 96 } = {}) {
  h *= U; const w = h * 0.78, gap = h * 0.1;
  for (let i = 0; i < digits.length; i++) {
    const ti = t0 + i * 0.14, k = clamp((t - ti) / 0.22); if (k <= 0) continue;
    const xi = x + i * (w + gap);
    ctx.save(); ctx.translate(xi + w / 2, y + h / 2); ctx.scale(1, Math.abs(Math.cos((1 - k) * Math.PI / 2)) || 0.01);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-w / 2 + 4 * U, -h / 2 + 6 * U, w, h);
    ctx.fillStyle = '#f3ecd2'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.lineWidth = 3 * U; ctx.strokeStyle = INK; ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-w / 2, -1 * U, w, 2 * U);
    ctx.fillStyle = INK; ctx.font = `400 ${h * 0.82}px "Lilita One"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px'; ctx.fillText(digits[i], 0, h * 0.05);
    ctx.restore();
  }
  const ke = clamp((t - t0 - digits.length * 0.14) / 0.22);
  if (ke > 0 && era) {
    const xe = x + digits.length * (w + gap), we = h * 0.9, he = h * 0.5;
    ctx.save(); ctx.globalAlpha = ke; ctx.fillStyle = '#f3ecd2'; ctx.fillRect(xe, y + h - he, we, he); ctx.lineWidth = 3 * U; ctx.strokeStyle = INK; ctx.strokeRect(xe, y + h - he, we, he);
    ctx.fillStyle = INK; ctx.font = `400 ${he * 0.78}px "Lilita One"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(era, xe + we / 2, y + h - he / 2 + he * 0.05); ctx.restore();
  }
}

/** chunky red block arrow from a to b, drawn on over d seconds */
export function blockArrow(ctx, ax, ay, bx, by, t, t0, U, { w = 26, d = 0.45, col = '#d8261c', alpha = 1 } = {}) {
  const k = eout((t - t0) / d); if (k <= 0) return;
  const L = Math.hypot(bx - ax, by - ay) * k, ang = Math.atan2(by - ay, bx - ax);
  w *= U; const hw = w * 1.9, hl = w * 1.7;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(ax, ay); ctx.rotate(ang);
  const sh = Math.max(0, L - hl);
  ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(sh, -w / 2); ctx.lineTo(sh, -hw / 2); ctx.lineTo(L, 0); ctx.lineTo(sh, hw / 2); ctx.lineTo(sh, w / 2); ctx.lineTo(0, w / 2); ctx.closePath();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.save(); ctx.translate(3 * U, 5 * U); ctx.fill(); ctx.restore();
  ctx.fillStyle = col; ctx.fill(); ctx.lineJoin = 'round'; ctx.lineWidth = 3.5 * U; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

/** cone mountains (terrain symbol) */
export function mountains(ctx, pts, t, t0, U, { h = 60 } = {}) {
  pts.forEach(([x, y, sc = 1], i) => {
    const k = pop(t, t0 + i * 0.04); if (k <= 0) return;
    const hh = h * U * sc * k, ww = hh * 0.62;
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath(); ctx.moveTo(-ww, 0); ctx.lineTo(0, -hh); ctx.lineTo(ww, 0); ctx.closePath();
    const g = ctx.createLinearGradient(-ww, 0, ww, 0); g.addColorStop(0, '#eef4ff'); g.addColorStop(0.5, '#cfdcf3'); g.addColorStop(0.51, '#9fb2d6'); g.addColorStop(1, '#8ea2c9');
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2 * U; ctx.strokeStyle = '#3a4a6e'; ctx.stroke();
    ctx.restore();
  });
}

// ------------------------------------------------------------------------------------------------ cast
// A person: big round head directly on a pillar body, flat hem, no legs, thin stick arms from the shoulders.
// spec: { skin, kind: 'toga'|'tunic'|'general'|'worker', col (tunic/cloak), helmet: {col, crest}, hair: {col, style}, lead: 'caesar'|null }
// pose: { l, r: arm targets as [dx, dy] in head-diameter units from the shoulder, or presets; brows: 'neutral'|'angry'|'worried'|'up';
//         mouth: null|'o'|'open'|'smile'|'line'; look: [-1..1], blink: 0..1, tilt }
const ARM = { rest: [0.2, 0.55], out: [0.62, 0.06], up: [0.42, -0.5], point: [0.7, -0.08], wave: [0.35, -0.62], hip: [0.32, 0.3], cheer: [0.62, -0.5], front: [0.05, 0.42] };

export function person(ctx, x, yb, h, spec, pose = {}, { flip = false, alpha = 1 } = {}) {
  const D = h * 0.47;
  const hcx = 0, hcy = -h + D / 2;
  const top = hcy + D * 0.3, wt = D * 0.62, wb = D * 0.74;
  const skin = spec.skin || '#f5dac5';
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, yb); if (flip) ctx.scale(-1, 1);
  ctx.rotate(pose.tilt || 0);
  // contact shadow
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(0, 0, wb * 0.75, D * 0.08, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  const lw = Math.max(1.2, h * 0.008);
  // cloak behind body (generals)
  if (spec.kind === 'general') {
    ctx.beginPath(); ctx.moveTo(-wt * 0.55, top + D * 0.05); ctx.quadraticCurveTo(-wb * 0.85, -h * 0.12, -wb * 0.72, -h * 0.015);
    ctx.lineTo(wb * 0.72, -h * 0.015); ctx.quadraticCurveTo(wb * 0.85, -h * 0.12, wt * 0.55, top + D * 0.05); ctx.closePath();
    ctx.fillStyle = spec.cloak || '#a3221c'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  }
  // body pillar
  const body = new Path2D();
  body.moveTo(-wt / 2, top); body.quadraticCurveTo(-wt * 0.56, top + D * 0.02, -wb / 2, 0 - h * 0.005);
  body.lineTo(wb / 2, -h * 0.005); body.quadraticCurveTo(wt * 0.56, top + D * 0.02, wt / 2, top); body.closePath();
  ctx.save(); ctx.clip(body);
  const bh = -top;
  if (spec.kind === 'toga') {
    ctx.fillStyle = '#f7f5f0'; ctx.fillRect(-wb, top, wb * 2, bh);
    ctx.strokeStyle = spec.col || '#6b2a5e'; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.lineWidth = D * (0.07 - i * 0.012);
      ctx.beginPath(); ctx.moveTo(-wt * 0.6, top + bh * (0.08 + i * 0.22)); ctx.quadraticCurveTo(wt * 0.1, top + bh * (0.25 + i * 0.22), wb * 0.62, top + bh * (0.5 + i * 0.2)); ctx.stroke();
    }
    ctx.fillStyle = spec.col || '#6b2a5e'; ctx.fillRect(-wb, -bh * 0.06, wb * 2, bh * 0.035);
    shade(ctx, wb, top, bh, D);
  } else if (spec.kind === 'worker') {
    ctx.fillStyle = spec.col || '#c9a77c'; ctx.fillRect(-wb, top, wb * 2, bh);
    ctx.fillStyle = '#7a5a36'; ctx.fillRect(-wb, top + bh * 0.48, wb * 2, bh * 0.05);
    shade(ctx, wb, top, bh, D);
  } else if (spec.kind === 'tunic') {
    ctx.fillStyle = spec.col || '#b52a22'; ctx.fillRect(-wb, top, wb * 2, bh);
    // grey mail shoulders, dark belt, sword
    ctx.fillStyle = '#8d8f96'; ctx.fillRect(-wb, top, wb * 2, bh * 0.22);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-wb + i * wb * 0.25, top + bh * 0.05, wb * 0.08, bh * 0.15); }
    ctx.fillStyle = '#4a3322'; ctx.fillRect(-wb, top + bh * 0.55, wb * 2, bh * 0.07);
    ctx.fillStyle = '#d9b44a'; ctx.fillRect(-wb * 0.1, top + bh * 0.55, wb * 0.2, bh * 0.07);
    ctx.fillStyle = skin; ctx.fillRect(-wb, -bh * 0.09, wb * 2, bh * 0.09);
    shade(ctx, wb, top, bh, D);
  } else if (spec.kind === 'general') {
    // muscled bronze breastplate, striped skirt (pteruges), skin band at the hem
    const g = ctx.createLinearGradient(-wb / 2, 0, wb / 2, 0); g.addColorStop(0, '#b08a3c'); g.addColorStop(0.45, '#e2c272'); g.addColorStop(1, '#9c7632');
    ctx.fillStyle = g; ctx.fillRect(-wb, top, wb * 2, bh * 0.7);
    ctx.strokeStyle = 'rgba(90,60,20,0.55)'; ctx.lineWidth = lw * 1.1; ctx.lineCap = 'round';
    const my = top + bh * 0.1;
    ctx.beginPath(); ctx.moveTo(0, my); ctx.lineTo(0, top + bh * 0.62); ctx.stroke();
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(s * wt * 0.2, my + bh * 0.1, wt * 0.2, bh * 0.07, 0, 0, Math.PI); ctx.stroke();
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(s * wt * 0.12, my + bh * (0.26 + i * 0.1), wt * 0.1, bh * 0.035, 0, 0, Math.PI); ctx.stroke(); }
    }
    for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? '#7d1712' : '#efe3c2'; ctx.fillRect(-wb + i * wb * 0.17, top + bh * 0.7, wb * 0.17, bh * 0.22); }
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-wb, top + bh * 0.7, wb * 2, bh * 0.02);
    ctx.fillStyle = skin; ctx.fillRect(-wb, top + bh * 0.92, wb * 2, bh * 0.08);
  }
  ctx.restore();
  ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(body);
  // arms (behind-head drawing order is fine: they start below the head)
  const sh = (s) => [s * wt * 0.38, top + D * 0.2];
  const arm = (s, a) => {
    const v = Array.isArray(a) ? a : ARM[a || 'rest'];
    const [sx, sy] = sh(s); const ex = sx + s * v[0] * D, ey = sy + v[1] * D;
    const mx = (sx + ex) / 2 + s * D * 0.08 * (v[1] > 0 ? 1 : -0.4), my = (sy + ey) / 2 + D * 0.05;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey);
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, h * 0.012); ctx.lineCap = 'round'; ctx.stroke();
    return [ex, ey];
  };
  const hl = arm(-1, pose.l), hr = arm(1, pose.r);
  // head
  ctx.save(); ctx.translate(hcx, hcy);
  if (spec.lead === 'caesar') caesarHead(ctx, D, lw, skin, pose); else plainHead(ctx, D, lw, skin, spec, pose);
  ctx.restore();
  ctx.restore();
  const fx = flip ? -1 : 1;
  return { hand: { l: [x + fx * hl[0], yb + hl[1]], r: [x + fx * hr[0], yb + hr[1]] }, mouth: [x, yb + hcy + D * 0.25], top: yb - h };
}
function shade(ctx, wb, top, bh, D) {
  const g = ctx.createLinearGradient(-wb / 2, 0, wb / 2, 0); g.addColorStop(0, 'rgba(0,0,0,0.12)'); g.addColorStop(0.35, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = g; ctx.fillRect(-wb, top, wb * 2, bh);
}
function headDisc(ctx, D, lw, skin, sx = 1, sy = 1) {
  ctx.beginPath(); ctx.ellipse(0, 0, (D / 2) * sx, (D / 2) * sy, 0, 0, Math.PI * 2);
  const g = ctx.createRadialGradient(-D * 0.12, -D * 0.15, D * 0.1, 0, 0, D * 0.55); g.addColorStop(0, lighten(skin, 0.06)); g.addColorStop(0.75, skin); g.addColorStop(1, darken(skin, 0.1));
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
}
function brows(ctx, D, kind, lx, ly) {
  ctx.strokeStyle = INK; ctx.lineWidth = D * 0.032; ctx.lineCap = 'round';
  const sets = { neutral: [0, 0], angry: [0.09, 0.09], worried: [-0.08, -0.08], up: [-0.02, -0.02] };
  const [ai] = sets[kind || 'neutral'] || sets.neutral;
  const lift = kind === 'up' ? -D * 0.05 : 0;
  for (const s of [-1, 1]) {
    const cx = lx + s * D * 0.11, cy = ly + lift;
    ctx.beginPath(); ctx.moveTo(cx - s * D * 0.055, cy + ai * D * 0.25); ctx.lineTo(cx + s * D * 0.055, cy - ai * D * 0.25); ctx.stroke();
  }
}
function plainHead(ctx, D, lw, skin, spec, pose) {
  const look = (pose.look || 0) * D * 0.08;
  // back of the helmet behind the head
  headDisc(ctx, D, lw, skin);
  if (spec.hair && !spec.helmet) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, D / 2, D / 2, 0, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = spec.hair.col;
    if (spec.hair.style === 'cap') { ctx.beginPath(); ctx.ellipse(0, -D * 0.28, D * 0.62, D * 0.36, 0, 0, Math.PI * 2); ctx.fill(); }
    else if (spec.hair.style === 'sides') { for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * D * 0.42, -D * 0.06, D * 0.16, D * 0.2, s * 0.3, 0, Math.PI * 2); ctx.fill(); } }
    else if (spec.hair.style === 'short') { ctx.beginPath(); ctx.ellipse(0, -D * 0.36, D * 0.55, D * 0.24, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore(); ctx.beginPath(); ctx.ellipse(0, 0, D / 2, D / 2, 0, 0, Math.PI * 2); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  }
  // face: tiny dot eyes close together below the middle, short brows
  const ey = D * 0.06, ex = look;
  const bl = pose.blink || 0;
  ctx.fillStyle = INK;
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(ex + s * D * 0.1, ey, D * 0.032, D * 0.04 * (1 - bl * 0.9), 0, 0, Math.PI * 2); ctx.fill();
  }
  brows(ctx, D, pose.brows, ex, ey - D * 0.11);
  if (pose.mouth) mouthShape(ctx, D, pose.mouth, ex, ey + D * 0.17);
  if (spec.helmet) helmet(ctx, D, lw, spec.helmet);
}
function mouthShape(ctx, D, m, x, y) {
  ctx.fillStyle = '#3a1414'; ctx.strokeStyle = INK; ctx.lineWidth = D * 0.02; ctx.lineCap = 'round';
  if (m === 'o') { ctx.beginPath(); ctx.ellipse(x, y, D * 0.04, D * 0.05, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'open') { ctx.beginPath(); ctx.ellipse(x, y, D * 0.07, D * 0.06, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#d65a5a'; ctx.beginPath(); ctx.ellipse(x, y + D * 0.025, D * 0.045, D * 0.025, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'smile') { ctx.beginPath(); ctx.arc(x, y - D * 0.03, D * 0.06, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); }
  else if (m === 'line') { ctx.beginPath(); ctx.moveTo(x - D * 0.04, y); ctx.lineTo(x + D * 0.04, y); ctx.stroke(); }
}
function helmet(ctx, D, lw, hm) {
  // bronze dome with cheek guards framing a small face window; crest on top
  const col = hm.col || '#b9a25e';
  if (hm.crest) {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(-D * 0.34, -D * 0.42); ctx.quadraticCurveTo(-D * 0.1, -D * 0.95, D * 0.38, -D * 0.62); ctx.quadraticCurveTo(D * 0.1, -D * 0.6, -D * 0.34, -D * 0.42);
    ctx.fillStyle = hm.crest; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = lw * 0.8;
    for (let i = 0; i < 7; i++) { const u = i / 6; ctx.beginPath(); ctx.moveTo(-D * 0.3 + u * D * 0.62, -D * (0.47 + 0.25 * Math.sin(u * Math.PI))); ctx.lineTo(-D * 0.26 + u * D * 0.62, -D * (0.6 + 0.28 * Math.sin(u * Math.PI))); ctx.stroke(); }
    ctx.restore();
  }
  const hp = new Path2D();
  hp.moveTo(-D * 0.56, D * 0.18); hp.quadraticCurveTo(-D * 0.6, -D * 0.62, 0, -D * 0.6); hp.quadraticCurveTo(D * 0.6, -D * 0.62, D * 0.56, D * 0.18);
  hp.lineTo(D * 0.5, D * 0.42); hp.quadraticCurveTo(D * 0.32, D * 0.44, D * 0.27, D * 0.2); hp.lineTo(D * 0.25, -D * 0.12); hp.quadraticCurveTo(0, -D * 0.18, -D * 0.25, -D * 0.12);
  hp.lineTo(-D * 0.27, D * 0.2); hp.quadraticCurveTo(-D * 0.32, D * 0.44, -D * 0.5, D * 0.42); hp.closePath();
  const g = ctx.createLinearGradient(-D * 0.5, -D * 0.5, D * 0.5, D * 0.3); g.addColorStop(0, lighten(col, 0.18)); g.addColorStop(0.6, col); g.addColorStop(1, darken(col, 0.18));
  ctx.fillStyle = g; ctx.fill(hp); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(hp);
  ctx.strokeStyle = darken(col, 0.3); ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(-D * 0.52, -D * 0.08); ctx.quadraticCurveTo(0, -D * 0.3, D * 0.52, -D * 0.08); ctx.stroke();
}
function caesarHead(ctx, D, lw, skin, pose) {
  // original lead design: long sculpted head, receding hairline with grey-brown side hair, laurel wreath,
  // narrow eyes under heavy lids, small angular nose, ears, a firm mouth.
  headDisc(ctx, D, lw, skin, 0.92, 1.06);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, D * 0.46, D * 0.53, 0, 0, Math.PI * 2); ctx.clip();
  // short dark-brown hair combed forward into a jagged fringe (original identity cue)
  ctx.fillStyle = '#4a3426';
  ctx.beginPath(); ctx.moveTo(-D * 0.5, D * 0.0); ctx.quadraticCurveTo(-D * 0.5, -D * 0.62, 0, -D * 0.6); ctx.quadraticCurveTo(D * 0.5, -D * 0.62, D * 0.5, D * 0.0);
  ctx.lineTo(D * 0.42, -D * 0.06);
  const fr = [[0.36, -0.2], [0.27, -0.1], [0.18, -0.21], [0.08, -0.11], [-0.02, -0.22], [-0.12, -0.12], [-0.22, -0.22], [-0.31, -0.11], [-0.42, -0.06]];
  for (const [fx, fy] of fr) ctx.lineTo(fx * D, fy * D);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = D * 0.012;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo((-0.3 + i * 0.12) * D, -D * 0.5); ctx.quadraticCurveTo((-0.28 + i * 0.12) * D, -D * 0.34, (-0.33 + i * 0.12) * D, -D * 0.22); ctx.stroke(); }
  ctx.fillStyle = 'rgba(160,100,80,0.18)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * D * 0.22, D * 0.2, D * 0.1, D * 0.06, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  // ears
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * D * 0.46, D * 0.05, D * 0.06, D * 0.1, 0, 0, Math.PI * 2); ctx.fillStyle = darken(skin, 0.05); ctx.fill(); ctx.lineWidth = lw * 0.9; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, D * 0.46, D * 0.53, 0, 0, Math.PI * 2); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // laurel wreath
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + s * (0.25 + i * 0.22), rx = D * 0.47, ry = D * 0.42;
    const lx = Math.cos(a) * rx, ly = Math.sin(a) * ry - D * 0.08;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + s * 1.3); ctx.beginPath(); ctx.ellipse(0, 0, D * 0.07, D * 0.03, 0, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? '#5e8a2c' : '#77a83a'; ctx.fill(); ctx.lineWidth = lw * 0.6; ctx.strokeStyle = '#2d4a12'; ctx.stroke(); ctx.restore();
  }
  // eyes: narrow white almonds with dark pupils, heavy upper lids
  const look = (pose.look || 0) * D * 0.03, ey = D * 0.04;
  for (const s of [-1, 1]) {
    const cx = s * D * 0.15;
    ctx.beginPath(); ctx.ellipse(cx, ey, D * 0.075, D * 0.03 * (1 - (pose.blink || 0)), 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx + look, ey + D * 0.004, D * 0.022, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
    ctx.lineWidth = D * 0.022; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(cx - D * 0.085, ey - D * 0.005); ctx.quadraticCurveTo(cx, ey - D * 0.045, cx + D * 0.085, ey - D * 0.002); ctx.stroke();
    // brows: heavy and level, inner end lower when stern
    const st = pose.brows === 'angry' ? 0.04 : pose.brows === 'up' ? -0.03 : 0.012;
    ctx.lineWidth = D * 0.03; ctx.beginPath(); ctx.moveTo(cx - s * D * 0.09, ey - D * 0.085 + s * 0); ctx.lineTo(cx + s * D * 0.08, ey - D * 0.085 + st * D * (s > 0 ? -1 : -1) * -1); ctx.stroke();
  }
  // nose + mouth
  ctx.strokeStyle = darken(skin, 0.45); ctx.lineWidth = D * 0.018; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(D * 0.01, ey + D * 0.03); ctx.lineTo(D * 0.05, ey + D * 0.15); ctx.lineTo(-D * 0.02, ey + D * 0.165); ctx.stroke();
  ctx.strokeStyle = INK;
  if (pose.mouth === 'open') mouthShape(ctx, D * 0.9, 'open', 0, ey + D * 0.27);
  else { ctx.lineWidth = D * 0.02; ctx.beginPath(); ctx.moveTo(-D * 0.07, ey + D * 0.27); ctx.quadraticCurveTo(0, ey + D * (pose.mouth === 'smile' ? 0.3 : 0.26), D * 0.08, ey + D * 0.255); ctx.stroke(); }
}

/** separate extreme-shock drawing (close-up), identity kept by helmet + crest */
export function shockHead(ctx, x, y, D, t, { col = '#b9a25e', crest = '#c22a22', skin = '#f2cfb3' } = {}) {
  const lw = D * 0.012, j = Math.sin(t * 60) * D * 0.004;
  ctx.save(); ctx.translate(x + j, y);
  headDisc(ctx, D, lw * 1.6, skin, 1.02, 1.08);
  // eyes: huge white, red veins, small pupils
  for (const s of [-1, 1]) {
    const cx = s * D * 0.17, cy = -D * 0.02, R = D * 0.15;
    ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 1.12, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw * 2.2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = '#d0453c'; ctx.lineWidth = lw * 0.8;
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + s; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R * 0.95, cy + Math.sin(a) * R); ctx.quadraticCurveTo(cx + Math.cos(a + 0.3) * R * 0.7, cy + Math.sin(a + 0.3) * R * 0.7, cx + Math.cos(a) * R * 0.5, cy + Math.sin(a) * R * 0.5); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(cx + s * D * 0.01, cy, R * 0.22, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
    ctx.lineWidth = lw * 2.5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(cx - R * 0.9, cy - R * 1.45); ctx.quadraticCurveTo(cx, cy - R * 1.9 - s * 0, cx + R * 0.9, cy - R * 1.5); ctx.stroke();
  }
  // mouth: tall open, teeth top + bottom, pink tongue
  const my = D * 0.3, mw = D * 0.16, mh = D * 0.17;
  ctx.beginPath(); ctx.ellipse(0, my, mw, mh, 0, 0, Math.PI * 2); ctx.fillStyle = '#4a1010'; ctx.fill(); ctx.lineWidth = lw * 2.2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.fillStyle = '#fff'; for (let i = -3; i <= 3; i++) { ctx.fillRect(i * mw * 0.28 - mw * 0.11, my - mh, mw * 0.22, mh * 0.28); ctx.fillRect(i * mw * 0.28 - mw * 0.11, my + mh * 0.72, mw * 0.22, mh * 0.3); }
  ctx.fillStyle = '#e07a86'; ctx.beginPath(); ctx.ellipse(0, my + mh * 0.55, mw * 0.7, mh * 0.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // sweat drop + shake lines
  ctx.fillStyle = '#8fd0ff'; ctx.beginPath(); ctx.ellipse(D * 0.45, -D * 0.28, D * 0.03, D * 0.05, 0, 0, Math.PI * 2); ctx.fill();
  helmet(ctx, D * 1.0, lw * 1.6, { col, crest });
  ctx.restore();
}

/** side-view horse with big offset googly eyes */
export function horse(ctx, x, yb, h, t, { coat = '#c06a2e', mane = '#6a2e14', look = 0, flip = false } = {}) {
  ctx.save(); ctx.translate(x, yb); if (flip) ctx.scale(-1, 1);
  const L = h * 1.15, lw = Math.max(1.5, h * 0.008);
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(0, 0, L * 0.55, h * 0.04, 0, 0, Math.PI * 2); ctx.fill();
  const leg = (lx, ph, back) => {
    const k = Math.sin(t * 0 + ph) * 0;
    ctx.beginPath(); ctx.moveTo(lx, -h * 0.5); ctx.lineTo(lx + (back ? -h * 0.03 : h * 0.02) + k, -h * 0.25); ctx.lineTo(lx + k, -h * 0.03);
    ctx.lineWidth = h * 0.075; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = h * 0.058; ctx.strokeStyle = back ? darken(coat, 0.12) : coat; ctx.stroke();
    ctx.fillStyle = '#3a2a22'; ctx.beginPath(); ctx.ellipse(lx + k, -h * 0.02, h * 0.04, h * 0.025, 0, 0, Math.PI * 2); ctx.fill();
  };
  leg(-L * 0.3, 0, true); leg(L * 0.22, 1, true);
  // tail
  ctx.beginPath(); ctx.moveTo(-L * 0.42, -h * 0.62); ctx.quadraticCurveTo(-L * 0.62, -h * 0.5 + Math.sin(t * 2) * h * 0.02, -L * 0.55, -h * 0.28); ctx.lineWidth = h * 0.07; ctx.strokeStyle = mane; ctx.stroke();
  // body
  ctx.beginPath(); ctx.ellipse(-L * 0.05, -h * 0.58, L * 0.42, h * 0.17, -0.03, 0, Math.PI * 2); ctx.fillStyle = coat; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // neck + head
  const neck = new Path2D(); neck.moveTo(L * 0.2, -h * 0.68); neck.quadraticCurveTo(L * 0.3, -h * 0.95, L * 0.36, -h * 1.02); neck.lineTo(L * 0.46, -h * 0.92); neck.quadraticCurveTo(L * 0.38, -h * 0.72, L * 0.34, -h * 0.5); neck.closePath();
  ctx.fillStyle = coat; ctx.fill(neck); ctx.stroke(neck);
  const head = new Path2D(); head.moveTo(L * 0.34, -h * 1.0); head.quadraticCurveTo(L * 0.46, -h * 1.08, L * 0.5, -h * 0.98); head.lineTo(L * 0.62, -h * 0.78); head.quadraticCurveTo(L * 0.64, -h * 0.7, L * 0.56, -h * 0.7); head.lineTo(L * 0.42, -h * 0.84); head.closePath();
  ctx.fillStyle = coat; ctx.fill(head); ctx.stroke(head);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(L * 0.6, -h * 0.75, h * 0.012, h * 0.008, 0, 0, Math.PI * 2); ctx.fill();
  // ears + mane
  ctx.beginPath(); ctx.moveTo(L * 0.38, -h * 1.0); ctx.lineTo(L * 0.37, -h * 1.12); ctx.lineTo(L * 0.43, -h * 1.03); ctx.closePath(); ctx.fillStyle = coat; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(L * 0.37, -h * 1.02); ctx.quadraticCurveTo(L * 0.22, -h * 0.92, L * 0.18, -h * 0.7); ctx.lineWidth = h * 0.05; ctx.strokeStyle = mane; ctx.lineCap = 'round'; ctx.stroke();
  leg(-L * 0.2, 2, false); leg(L * 0.3, 3, false);
  // googly eyes, high and offset
  for (const [ex, ey, r] of [[L * 0.44, -h * 0.99, h * 0.055], [L * 0.52, -h * 0.965, h * 0.05]]) {
    ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(ex + look * r * 0.45, ey + r * 0.1, r * 0.42, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  }
  ctx.restore();
}

/** speech: white rounded lettering with dark outline above the speaker + a short tick toward the mouth; no balloon */
export function speech(ctx, lines, x, y, t, t0, t1, U, { size = 40, tick = [0, 1] } = {}) {
  const a = fade(t, t0, t1, 0.08, 0.12); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  lines.forEach((ln, i) => otext(ctx, ln, x, y + i * size * 1.08 * U, { font: F.speech, size: size * U, lw: 0.13, shadow: 0.25 }));
  const by = y + (lines.length - 1) * size * 1.08 * U + size * 0.35 * U;
  ctx.lineCap = 'round';
  for (const [c, w] of [[INK, 7], ['#fff', 3.5]]) { ctx.strokeStyle = c; ctx.lineWidth = w * U; ctx.beginPath(); ctx.moveTo(x + tick[0] * 6 * U, by); ctx.lineTo(x + tick[0] * 18 * U, by + 22 * U * tick[1]); ctx.stroke(); }
  ctx.restore();
}

// ------------------------------------------------------------------------------------------------ colour utils
function hex(c) { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
export function lighten(c, k) { const [r, g, b] = hex(c); return `rgb(${r + (255 - r) * k | 0},${g + (255 - g) * k | 0},${b + (255 - b) * k | 0})`; }
export function darken(c, k) { const [r, g, b] = hex(c); return `rgb(${r * (1 - k) | 0},${g * (1 - k) | 0},${b * (1 - k) | 0})`; }

/** cheap deterministic value noise texture for sets */
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
