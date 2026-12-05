// Motion-graphics kit from the 16:9 long-form reference: timeline ruler, map pins with ripple,
// neon outcome badges, fireworks, mosquito swarm, rain, night grade, line wipe, neon edge pulse,
// directional fill wipe, counters, double-border stamps, routes with riders.
import { clamp, lerp, ease, inv, rand, textFx, drawOn } from './core.js';

// smooth a lon/lat waypoint list into screen points (Catmull-Rom)
export function routePts(view, ll, seg = 10) {
  const P = ll.map(([lo, la]) => view.p(lo, la));
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < seg; k++) {
      const t = k / seg, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(P[P.length - 1]);
  return out;
}
export function pointAlong(pts, u) {
  const L = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = tot * clamp(u);
  for (let i = 1; i < pts.length; i++) {
    if (r <= L[i - 1]) { const k = r / (L[i - 1] || 1); return { p: [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)], ang: Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) }; }
    r -= L[i - 1];
  }
  return { p: pts[pts.length - 1], ang: 0 };
}

// timeline ruler: keys [{t, v}] — scrubs between values with cam ease; centre label yellow
export function ruler(ctx, W, H, keys, t, { y = 0.12, show = [0, 1e9], U = 1, fmt = String } = {}) {
  const wins = Array.isArray(show[0]) ? show : [show];
  const win = wins.find((w) => t >= w[0] && t <= w[1] + 0.3) || wins[0];
  show = win;
  const a = clamp(inv(t, show[0], show[0] + 0.35)) * (1 - clamp(inv(t, show[1], show[1] + 0.3)));
  if (a <= 0) return;
  let v = keys[0].v, speed = 0;
  for (let i = 1; i < keys.length; i++) {
    const k0 = keys[i - 1], k1 = keys[i];
    if (t >= k1.t) { v = k1.v; continue; }
    if (t > k1.t - k1.d) { const u = (t - (k1.t - k1.d)) / k1.d; v = lerp(k0.v, k1.v, ease.cam(u)); speed = Math.abs(k1.v - k0.v) / k1.d; }
    break;
  }
  const slide = (1 - ease.cam(clamp(inv(t, show[0], show[0] + 0.5)))) * -W * 0.6;
  const cx = W / 2 + slide, cy = H * y, span = 230 * U;
  ctx.save(); ctx.globalAlpha = a;
  const blur = Math.min(8, speed * 0.04 + (slide ? 6 : 0));
  if (blur > 0.5) ctx.filter = `blur(${blur * U}px)`;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3 * U;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8 * U;
  ctx.beginPath(); ctx.moveTo(cx - span * 1.6, cy); ctx.lineTo(cx + span * 1.6, cy); ctx.stroke();
  const base = Math.floor(v), frac = v - base;
  for (let d = -2; d <= 3; d++) {
    const val = base + d, x = cx + (d - frac) * span;
    if (x < cx - span * 1.7 || x > cx + span * 1.7) continue;
    const near = 1 - Math.min(1, Math.abs(d - frac));
    ctx.beginPath(); ctx.moveTo(x, cy - 10 * U); ctx.lineTo(x, cy + 10 * U); ctx.stroke();
    ctx.font = `700 ${lerp(40, 60, near) * U}px "Libre Baskerville"`; ctx.textAlign = 'center';
    ctx.fillStyle = near > 0.5 ? '#F6EA1E' : 'rgba(255,255,255,0.92)';
    ctx.fillText(fmt(val), x, cy - 22 * U);
  }
  ctx.restore();
}

// red pin with ripple ring + serif label/date
export function pin(ctx, x, y, t, t0, { label = '', date = '', U = 1, side = 1, alpha = 1 } = {}) {
  if (t < t0 || alpha <= 0) return;
  const u = clamp((t - t0) / 0.3), drop = (1 - ease.outBack(u, 2)) * -40 * U;
  ctx.save(); ctx.globalAlpha = alpha;
  const r = clamp((t - t0) / 0.7);
  if (r < 1) { ctx.strokeStyle = `rgba(230,40,40,${1 - r})`; ctx.lineWidth = 5 * U; ctx.beginPath(); ctx.arc(x, y, (10 + 60 * ease.out(r)) * U, 0, Math.PI * 2); ctx.stroke(); }
  ctx.translate(x, y + drop);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 8 * U; ctx.shadowOffsetY = 3 * U;
  ctx.fillStyle = '#e02b2b';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-14 * U, -18 * U, -14 * U, -34 * U, 0, -34 * U); ctx.bezierCurveTo(14 * U, -34 * U, 14 * U, -18 * U, 0, 0); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -23 * U, 5 * U, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (label) {
    textFx(ctx, label, x + side * 20 * U, y - 8 * U, { font: `700 ${40 * U}px "Libre Baskerville"`, align: side > 0 ? 'left' : 'right', t, t0: t0 + 0.15, per: 0.025, alpha });
    if (date) textFx(ctx, date, x + side * 22 * U, y + 22 * U, { font: `700 ${22 * U}px "Libre Baskerville"`, color: '#F6EA1E', align: side > 0 ? 'left' : 'right', t, t0: t0 + 0.35, per: 0.015, alpha });
  }
}

// neon outcome badge: ring draws on, then ✓ (green) or ✕ (red)
export function badge(ctx, x, y, r, t, t0, ok = true, alpha = 1) {
  if (t < t0 || alpha <= 0) return;
  const col = ok ? '#38f27a' : '#ff3d5a';
  const s = ease.outBack(clamp((t - t0) / 0.25), 1.6);
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(10,20,25,0.45)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = r * 0.12; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = r * 0.6;
  const u = clamp((t - t0) / 0.35);
  ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); ctx.stroke();
  const m = clamp((t - t0 - 0.25) / 0.25);
  if (m > 0) {
    const pts = ok ? [[-r * 0.45, 0], [-r * 0.12, r * 0.32], [r * 0.5, -r * 0.35]] : [[-r * 0.4, -r * 0.4], [r * 0.4, r * 0.4]];
    drawOn(ctx, pts, m, { color: col, width: r * 0.16, glow: col });
    if (!ok) drawOn(ctx, [[r * 0.4, -r * 0.4], [-r * 0.4, r * 0.4]], clamp(m * 2 - 1), { color: col, width: r * 0.16, glow: col });
  }
  ctx.restore();
}

// firework burst (deterministic particles)
export function firework(ctx, x, y, t, t0, { R = 160, color = '#ff6fb5', n = 46, seed = 1 } = {}) {
  const dt = t - t0;
  if (dt < 0 || dt > 1.3) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (dt < 0.12) { ctx.fillStyle = `rgba(255,255,230,${1 - dt / 0.12})`; ctx.beginPath(); ctx.arc(x, y, R * 0.18, 0, Math.PI * 2); ctx.fill(); }
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand(seed * 31 + i) * 0.2, sp = R * (0.75 + rand(seed * 17 + i) * 0.35);
    const k = 1 - Math.exp(-dt * 4.2);
    const px = x + Math.cos(a) * sp * k, py = y + Math.sin(a) * sp * k + 60 * dt * dt * (R / 160);
    const al = clamp(1 - dt / 1.2);
    ctx.strokeStyle = color; ctx.globalAlpha = al * 0.55; ctx.lineWidth = R * 0.016;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * sp * k * 0.7, y + Math.sin(a) * sp * k * 0.7 + 40 * dt * dt * (R / 160)); ctx.lineTo(px, py); ctx.stroke();
    ctx.globalAlpha = al * (0.6 + 0.4 * Math.sin(dt * 40 + i)); ctx.fillStyle = '#fff8e8';
    ctx.beginPath(); ctx.arc(px, py, R * 0.014, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// buzzing mosquito swarm
export function mosquitoes(ctx, cx, cy, R, t, a, n = 38, U = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) {
    const f1 = 1.3 + rand(i) * 1.7, f2 = 1.1 + rand(i + 50) * 1.9;
    const x = cx + Math.sin(t * f1 + i * 2.1) * R * (0.4 + rand(i + 9) * 0.6) + Math.sin(t * 13 + i) * 4 * U;
    const y = cy + Math.cos(t * f2 + i * 1.3) * R * 0.6 * (0.4 + rand(i + 19) * 0.6) + Math.cos(t * 11 + i) * 4 * U;
    ctx.fillStyle = 'rgba(220,230,240,0.55)';
    ctx.beginPath(); ctx.ellipse(x - 3 * U, y - 3 * U, 5 * U, 2.2 * U, -0.6 + Math.sin(t * 60 + i) * 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 3 * U, y - 3 * U, 5 * U, 2.2 * U, 0.6 - Math.sin(t * 60 + i) * 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#121212'; ctx.beginPath(); ctx.ellipse(x, y, 2.4 * U, 4.6 * U, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#121212'; ctx.lineWidth = 1 * U; ctx.beginPath(); ctx.moveTo(x, y + 4 * U); ctx.lineTo(x + 2 * U, y + 9 * U); ctx.stroke();
  }
  ctx.restore();
}

export function rain(ctx, W, H, t, a, U = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a * 0.55; ctx.strokeStyle = '#cfe3ff'; ctx.lineWidth = 2 * U;
  for (let i = 0; i < 160; i++) {
    const x = ((rand(i) * W * 1.3 + t * 900 * U * (0.8 + rand(i + 3) * 0.4)) % (W * 1.3)) - W * 0.15;
    const y = ((rand(i + 7) * H + t * 1700 * U * (0.8 + rand(i + 5) * 0.4)) % (H * 1.1)) - H * 0.05;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10 * U, y + 30 * U); ctx.stroke();
  }
  ctx.restore();
}

export function nightGrade(ctx, W, H, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(40,55,90,${0.75 * a})`; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(5,10,25,${0.25 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// vertical line wipe: returns x of the line (right -> left) for u in 0..1
export const wipeX = (W, u) => lerp(W * 1.02, -W * 0.02, ease.inOut(clamp(u)));
export function wipeLine(ctx, W, H, u, U = 1) {
  if (u <= 0 || u >= 1) return;
  const x = wipeX(W, u);
  ctx.save(); ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(255,255,255,0.9)'; ctx.shadowBlur = 20 * U;
  ctx.fillRect(x - 3 * U, 0, 6 * U, H); ctx.restore();
}

// neon edge pulse on a region path (intensity 0..1)
export function neonEdge(ctx, path, k, color = '#7ff3ff', U = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
  for (const [w, a] of [[16, 0.18], [8, 0.35], [3, 0.9]]) {
    ctx.strokeStyle = color; ctx.globalAlpha = a * k; ctx.lineWidth = w * U; ctx.shadowColor = color; ctx.shadowBlur = 24 * U * k;
    ctx.stroke(path);
  }
  ctx.restore();
}

// directional fill wipe: fill path, revealed from x0 to x1 (screen) by u, white leading edge
export function wipeFill(ctx, path, color, u, x0, x1, H, alpha = 0.8, U = 1) {
  if (u <= 0) return;
  const front = lerp(x0, x1, ease.cam(clamp(u)));
  ctx.save(); ctx.clip(path, 'evenodd');
  const lo = Math.min(x0, front), hi = Math.max(x0, front);
  ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fillRect(lo, 0, hi - lo, H);
  if (u < 1) {
    const g = ctx.createLinearGradient(front - Math.sign(x1 - x0) * 120 * U, 0, front, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0.95)');
    ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(Math.min(front, front - Math.sign(x1 - x0) * 120 * U), 0, 120 * U, H);
  }
  ctx.restore();
}

export function counter(ctx, x, y, t, t0, dur, from, to, { suffix = '', size = 64, color = '#F6EA1E', U = 1, align = 'center', alpha = 1 } = {}) {
  if (t < t0 || alpha <= 0) return;
  const v = Math.round(lerp(from, to, ease.out(clamp((t - t0) / dur))));
  const s = ease.outBack(clamp((t - t0) / 0.25), 1.5);
  textFx(ctx, v.toLocaleString('en-US') + suffix, x, y, { font: `800 ${size * U}px Montserrat`, color, align, scale: s, alpha, t: 1e9 });
}

// grunge double-border stamp (rendered once to an offscreen canvas, then slammed in)
const stampCache = new Map();
function stampImage(text, size, color) {
  const key = text + size + color;
  if (stampCache.has(key)) return stampCache.get(key);
  const c = document.createElement('canvas'), x = c.getContext('2d');
  x.font = `900 ${size}px Montserrat`;
  const w = x.measureText(text).width + size * 0.9, h = size * 1.5;
  c.width = Math.ceil(w + size * 0.4); c.height = Math.ceil(h + size * 0.4);
  x.translate(c.width / 2, c.height / 2);
  x.font = `900 ${size}px Montserrat`; x.strokeStyle = color; x.fillStyle = color;
  x.lineWidth = size * 0.09; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, size * 0.15); x.stroke();
  x.lineWidth = size * 0.04; x.beginPath(); x.roundRect(-w / 2 + size * 0.14, -h / 2 + size * 0.14, w - size * 0.28, h - size * 0.28, size * 0.1); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 0, size * 0.05);
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 90; i++) { x.globalAlpha = 0.55; x.beginPath(); x.arc((rand(i) - 0.5) * w, (rand(i + 99) - 0.5) * h, size * 0.035 * (0.4 + rand(i + 7)), 0, Math.PI * 2); x.fill(); }
  stampCache.set(key, c);
  return c;
}
export function stamp2(ctx, text, x, y, size, t, t0, { rot = -0.18, color = '#d42a2a', alpha = 1 } = {}) {
  if (t < t0 || alpha <= 0) return;
  const im = stampImage(text, Math.round(size), color);
  const u = clamp((t - t0) / 0.1), s = lerp(3.5, 1, ease.in(u));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = clamp(u * 1.5) * alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 6;
  ctx.drawImage(im, -im.width / 2, -im.height / 2);
  ctx.restore();
}
