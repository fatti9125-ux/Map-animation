// Core of the map-explainer engine: camera, tile basemap, geo overlays, text, transitions.
// Everything is a pure function of time t (seconds) so frames can be rendered in any order.

export const FPS = 30;

// ---------- math / easing ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const inv = (t, t0, t1) => clamp((t - t0) / (t1 - t0));
export const ease = {
  linear: (u) => u,
  in: (u) => u * u * u,
  out: (u) => 1 - Math.pow(1 - u, 3),
  outQuart: (u) => 1 - Math.pow(1 - u, 4),
  inOut: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  outBack: (u, s = 1.9) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2),
  // Measured from the reference reels (optical flow): velocity ramps up for ~38% of the move,
  // peaks, then decays in a long tail. v(u) ~ u^1.6 (1-u)^2.6, integrated -> position.
  cam: null,
};
{
  const N = 512, a = 1.6, b = 2.6, acc = [0];
  for (let i = 1; i <= N; i++) { const u = (i - 0.5) / N; acc.push(acc[i - 1] + Math.pow(u, a) * Math.pow(1 - u, b)); }
  const tot = acc[N];
  ease.cam = (u) => { const x = clamp(u) * N, i = Math.floor(x); return i >= N ? 1 : lerp(acc[i], acc[i + 1], x - i) / tot; };
}
// 0 -> overshoot (~1.12) -> 1 pop used for every icon / sticker entrance
export function pop(t, t0, dur = 0.2) {
  if (t < t0) return 0;
  const u = (t - t0) / dur;
  return u >= 1 ? 1 : Math.max(0, ease.outBack(u));
}
// fade in at t0, fade out at t1 (each over d seconds)
export function life(t, t0, t1, d = 0.15) {
  if (t < t0 || t > t1 + d) return 0;
  return Math.min(clamp((t - t0) / d), 1 - clamp((t - t1) / d));
}
export function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export const mix = (c1, c2, u) => {
  const a = hexToRgb(c1), b = hexToRgb(c2);
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u))).join(',')})`;
};
// lighten any '#rrggbb' or 'rgb(r,g,b)' colour toward white, return rgba string
export function lighten(c, k, a = 1) {
  const v = c[0] === '#' ? hexToRgb(c) : c.match(/\d+/g).slice(0, 3).map(Number);
  return `rgba(${v.map((x) => Math.round(lerp(x, 255, k))).join(',')},${a})`;
}
// deterministic noise
export function rand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// ---------- projection ----------
export function merc(lon, lat) {
  const s = Math.sin((lat * Math.PI) / 180);
  return [(lon + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)];
}

export class Camera {
  constructor(keys) {
    this.keys = keys.map((k) => ({ ...k, m: merc(k.lon, k.lat) }));
    this.shakes = [];
  }
  shake(t0, dur = 0.25, amp = 14) {
    this.shakes.push({ t0, dur, amp });
    return this;
  }
  at(t) {
    const K = this.keys;
    let i = 0;
    while (i < K.length - 2 && t > K[i + 1].t) i++;
    const a = K[i], b = K[i + 1];
    const u = (ease[b.ease || 'cam'] || ease.cam)(inv(t, a.t, b.t));
    const cam = {
      x: lerp(a.m[0], b.m[0], u),
      y: lerp(a.m[1], b.m[1], u),
      z: lerp(a.z, b.z, u),
      rot: lerp(a.rot || 0, b.rot || 0, u),
      sx: 0, sy: 0,
    };
    for (const s of this.shakes) {
      const v = inv(t, s.t0, s.t0 + s.dur);
      if (v > 0 && v < 1) {
        const k = s.amp * (1 - v);
        cam.sx += Math.sin(t * 97) * k;
        cam.sy += Math.cos(t * 83) * k;
      }
    }
    return cam;
  }
}

export class View {
  constructor(W, H, cam) {
    this.W = W; this.H = H; this.cam = cam;
    this.S = 256 * Math.pow(2, cam.z) * (cam.k || 1); // k: output px per design px (e.g. 2 at 4K)
    this.cos = Math.cos(cam.rot); this.sin = Math.sin(cam.rot);
  }
  // lon/lat -> screen px
  p(lon, lat) {
    const [mx, my] = merc(lon, lat);
    return this.pm(mx, my);
  }
  pm(mx, my) {
    const dx = (mx - this.cam.x) * this.S, dy = (my - this.cam.y) * this.S;
    return [this.W / 2 + dx * this.cos - dy * this.sin + this.cam.sx,
            this.H / 2 + dx * this.sin + dy * this.cos + this.cam.sy];
  }
  // map-relative scale factor: 1 at zoom zRef, clamped
  scaleAt(zRef, lo = 0.25, hi = 3) {
    return clamp(Math.pow(2, this.cam.z - zRef), lo, hi);
  }
}

// ---------- tile basemap ----------
export class TileLayer {
  constructor(src, zmin, zmax, manifest, bbox = null) {
    this.src = src; this.zmin = zmin; this.zmax = zmax;
    this.imgs = new Map();
    this.list = manifest.filter((k) => {
      if (!k.startsWith(src + '/')) return false;
      const [, z, xy] = k.split('/'); const zz = +z;
      if (zz < zmin || zz > zmax) return false;
      if (!bbox) return true;
      const [x, y] = xy.replace(/\.(jpg|png)$/, '').split('_').map(Number), n = 2 ** zz;
      const lon0 = (x / n) * 360 - 180, lon1 = ((x + 1) / n) * 360 - 180;
      const lat = (yy) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * yy) / n))) * 180) / Math.PI;
      return lon1 >= bbox[0] && lon0 <= bbox[2] && lat(y) >= bbox[1] && lat(y + 1) <= bbox[3];
    });
    this.filter = null;
  }
  async load(base) {
    await Promise.all(this.list.map((k) => new Promise((res) => {
      const im = new Image();
      im.onload = () => { this.imgs.set(k.replace(/\.(jpg|png)$/, ''), im); res(); };
      im.onerror = res;
      im.src = `${base}/${k}`;
    })));
  }
  draw(ctx, view, alpha = 1) {
    if (alpha <= 0) return;
    const tzTop = clamp(Math.ceil(view.cam.z - 0.2), this.zmin, this.zmax);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingQuality = 'high';
    const R = Math.hypot(view.W, view.H) / 2 + 40;
    for (let tz = Math.max(this.zmin, tzTop - 3); tz <= tzTop; tz++) {
      const n = Math.pow(2, tz);
      const span = R / view.S; // normalized radius
      const x0 = Math.floor((view.cam.x - span) * n), x1 = Math.floor((view.cam.x + span) * n);
      const y0 = Math.floor((view.cam.y - span) * n), y1 = Math.floor((view.cam.y + span) * n);
      const size = view.S / n;
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
        const im = this.imgs.get(`${this.src}/${tz}/${x}_${y}`);
        if (!im) continue;
        const [px, py] = view.pm(x / n, y / n);
        ctx.setTransform(view.cos, view.sin, -view.sin, view.cos, px, py);
        ctx.drawImage(im, -0.5, -0.5, size + 1, size + 1);
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.restore();
  }
}

// ---------- geo overlays ----------
export function geoPath(view, polys, dy = 0) {
  const path = new Path2D();
  for (const poly of polys) for (const ring of poly) {
    ring.forEach(([lon, lat], i) => {
      const [x, y] = view.p(lon, lat);
      i ? path.lineTo(x, y + dy) : path.moveTo(x, y + dy);
    });
    path.closePath();
  }
  return path;
}

// Region colour track: [{t, color}] ; each change = white flash (3f) then ease to colour (15f)
export function regionColor(track, t) {
  let cur = null, prev = null, tc = -1;
  for (const k of track) if (t >= k.t) { prev = cur; cur = k.color; tc = k.t; }
  if (cur === null) return null;
  const dt = t - tc;
  const flash = 3 / FPS, settle = 16 / FPS;
  if (dt < flash) return { color: '#ffffff', a: prev === 'none' || prev === null ? dt / flash : 1, w: 1 };
  if (cur === 'none') return { color: '#ffffff', a: 1 - clamp((dt - flash) / settle), w: 1 };
  const u = ease.out(clamp((dt - flash) / settle));
  return { color: mix('#ffffff', cur, u), a: 1, w: 1 - u };
}

export function fillRegion(ctx, path, rc, { alpha = 0.8, outline = 'rgba(20,20,20,0.75)', lw = 2, glow = 0, rim = null } = {}) {
  if (!rc || rc.a <= 0) return;
  ctx.save();
  // tint = multiply pass (keeps terrain texture) + normal pass (keeps saturation);
  // during the white flash the normal pass dominates.
  const w = rc.w || 0;
  ctx.fillStyle = rc.color;
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = rc.a * (1 - w) * Math.min(1, alpha * 1.15);
  ctx.fill(path, 'evenodd');
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = rc.a * alpha * lerp(0.55, 1, w);
  ctx.fill(path, 'evenodd');
  ctx.globalAlpha = rc.a;
  if (glow) { ctx.shadowColor = rc.color; ctx.shadowBlur = glow; }
  ctx.lineJoin = 'round';
  ctx.strokeStyle = rim ? lighten(rc.color, 0.45, rim) : outline;
  ctx.lineWidth = lw;
  ctx.stroke(path);
  ctx.restore();
}

// ---------- text ----------
export function textFx(ctx, str, x, y, o = {}) {
  const {
    font = '700 60px "Playfair Display"', color = '#fff', t = 1e9, t0 = 0, per = 1 / FPS,
    align = 'center', glow = null, glowBlur = 22, stroke = null, strokeW = 6, shadow = true,
    alpha = 1, rot = 0, scale = 1, curve = 0, out = null, halo = false,
  } = o;
  ctx.save();
  ctx.font = font;
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  const chars = [...str];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0);
  let cx = align === 'center' ? -total / 2 : align === 'right' ? -total : 0;
  chars.forEach((c, i) => {
    const w = widths[i];
    const lt = t - (t0 + i * per);
    let u = clamp(lt / (4 / FPS));
    if (out) u *= 1 - clamp((t - out.t - i * 0.6 * per) / out.dur);
    if (u <= 0) { cx += w; return; }
    const s = lerp(1.6, 1, ease.out(u));
    const gx = cx + w / 2;
    const gy = curve ? -curve * (1 - Math.pow((gx / (total / 2 || 1)), 2)) : 0;
    ctx.save();
    ctx.translate(gx, gy);
    if (curve) ctx.rotate(Math.atan(curve * 2 * gx / Math.pow(total / 2, 2)) * 1);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha * u;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    if (halo) { // dark soft halo so text always reads on any background
      ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(8,10,14,0.55)'; ctx.lineWidth = parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]) * 0.22;
      ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 18; ctx.strokeText(c, 0, 0); ctx.restore();
    }
    if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; }
    if (stroke) { ctx.lineJoin = 'round'; ctx.strokeStyle = stroke; ctx.lineWidth = strokeW; ctx.strokeText(c, 0, 0); }
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = glowBlur; ctx.shadowOffsetY = 0; ctx.fillStyle = color; ctx.fillText(c, 0, 0); }
    ctx.fillStyle = color; ctx.fillText(c, 0, 0);
    ctx.restore();
    cx += w;
  });
  ctx.restore();
}

// Caption system (genre-standard): one centred line, off-white, soft shadow, no box,
// 1–5 word chunks, instant swap + 3-frame fade/rise in.
export function drawCaption(ctx, W, H, caps, t, { size = 46, yFrac = 0.86, pill = false } = {}) {
  let cur = null;
  for (let i = 0; i < caps.length; i++) {
    const end = caps[i + 1] ? caps[i + 1][0] : caps[i][0] + (caps[i][2] || 2.5);
    if (t >= caps[i][0] && t < end) cur = caps[i];
  }
  if (!cur || !cur[1]) return;
  const u = clamp((t - cur[0]) / (3 / FPS));
  ctx.save();
  ctx.font = `500 ${size}px Roboto`;
  ctx.textAlign = 'center';
  ctx.globalAlpha = lerp(0.35, 1, u);
  const y = H * yFrac + lerp(8, 0, u);
  if (pill) { // dark rounded backing + outline: readable on any background
    ctx.font = `700 ${size}px Roboto`;
    const w = ctx.measureText(cur[1]).width + size * 1.1, h = size * 1.55;
    ctx.fillStyle = 'rgba(8,10,14,0.72)';
    ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, y - size * 1.08, w, h, h / 2); ctx.fill();
    ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.12; ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText(cur[1], W / 2, y);
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(cur[1], W / 2, y);
    ctx.restore(); return;
  }
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
  ctx.fillStyle = '#E9EEF0';
  ctx.fillText(cur[1], W / 2, y);
  ctx.restore();
}

// ---------- strokes ----------
// draw a polyline progressively (0..1); returns the head point
export function drawOn(ctx, pts, u, style = {}) {
  if (u <= 0) return null;
  const { color = '#fff', width = 6, glow = null, dash = null, cap = 'round' } = style;
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let rem = L * clamp(u);
  ctx.save();
  ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = width * 3; }
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  let head = pts[0], ang = 0;
  for (let i = 1; i < pts.length && rem > 0; i++) {
    const d = seg[i - 1], k = Math.min(1, rem / d);
    head = [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
    ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
    ctx.lineTo(...head); rem -= d;
  }
  ctx.stroke();
  ctx.restore();
  return { head, ang };
}
export function bezierPts(p0, c, p1, n = 40) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    out.push([
      (1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * c[0] + u * u * p1[0],
      (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * c[1] + u * u * p1[1],
    ]);
  }
  return out;
}
export function arrowHead(ctx, head, ang, size, color, glow) {
  if (!head) return;
  ctx.save();
  ctx.translate(...head); ctx.rotate(ang);
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = size; }
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(size, 0); ctx.lineTo(-size * 0.7, size * 0.75); ctx.lineTo(-size * 0.35, 0); ctx.lineTo(-size * 0.7, -size * 0.75); ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// hand-drawn ellipse (slightly wobbly, overshooting its start), drawn on 0..1
export function handEllipse(ctx, cx, cy, rx, ry, u, color = '#FCEB09', width = 7, seed = 3) {
  const pts = [];
  const N = 70;
  for (let i = 0; i <= N * 1.12; i++) {
    const a = -Math.PI * 0.6 + (i / N) * Math.PI * 2;
    const w = 1 + 0.045 * Math.sin(i * 0.31 + seed) + (i / N) * 0.06;
    pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
  }
  drawOn(ctx, pts, u, { color, width, glow: 'rgba(252,235,9,0.6)' });
}

// ---------- images / sprites ----------
export function svgImage(svg) {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}
// draw image centred at (x, y) with height h, bottom-anchored if anchor='bottom'
export function sprite(ctx, im, x, y, h, { s = 1, rot = 0, alpha = 1, anchor = 'bottom', flip = false, shadow = true } = {}) {
  if (!im || s <= 0 || alpha <= 0) return;
  const w = (h * im.width) / im.height;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (flip ? -1 : 1), s);
  ctx.globalAlpha = alpha;
  if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = h * 0.06; ctx.shadowOffsetY = h * 0.02; }
  ctx.drawImage(im, -w / 2, anchor === 'bottom' ? -h : -h / 2, w, h);
  ctx.restore();
}
export function contactShadow(ctx, x, y, w, alpha = 0.35) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, w / 2);
  g.addColorStop(0, `rgba(0,0,0,${alpha})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.setTransform(1, 0, 0, 0.28, 0, y * 0.72);
  ctx.beginPath(); ctx.arc(x, y, w / 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ---------- post / transitions ----------
let tmp = null;
function tmpCanvas(W, H) {
  if (!tmp || tmp.width !== W) { tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; }
  return tmp;
}
// radial zoom blur (k = strength, 0..1)
export function zoomBlur(ctx, W, H, k, cx = W / 2, cy = H / 2) {
  if (k < 0.01) return;
  const c = tmpCanvas(W, H), t = c.getContext('2d');
  t.clearRect(0, 0, W, H); t.drawImage(ctx.canvas, 0, 0);
  const n = 7;
  ctx.save();
  for (let i = 1; i <= n; i++) {
    const s = 1 + (k * 0.09 * i) / n;
    ctx.globalAlpha = 0.5 / i + 0.08;
    ctx.setTransform(s, 0, 0, s, cx * (1 - s), cy * (1 - s));
    ctx.drawImage(c, 0, 0);
  }
  ctx.restore();
}
// directional blur along (dx, dy) px
export function dirBlur(ctx, W, H, dx, dy) {
  const L = Math.hypot(dx, dy);
  if (L < 2) return;
  const c = tmpCanvas(W, H), t = c.getContext('2d');
  t.clearRect(0, 0, W, H); t.drawImage(ctx.canvas, 0, 0);
  const n = 8;
  ctx.save();
  for (let i = 1; i <= n; i++) {
    ctx.globalAlpha = 0.45 / Math.sqrt(i);
    ctx.drawImage(c, (dx * i) / n - dx / 2, (dy * i) / n - dy / 2);
  }
  ctx.restore();
}
// feathered black blob sweeping right->left; covers the frame at u=0.5
export function blobWipe(ctx, W, H, u) {
  if (u <= 0 || u >= 1) return;
  const x = lerp(W * 2.1, -W * 1.1, ease.inOut(u));
  ctx.save();
  ctx.translate(x, H / 2);
  ctx.scale(1.25, 1);
  const R = H * 1.25;
  const g = ctx.createRadialGradient(0, 0, R * 0.55, 0, 0, R);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function vignette(ctx, W, H, a = 0.35) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
export function paperTexture(W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const img = x.createImageData(W, H);
  for (let i = 0; i < W * H; i++) {
    const px = i % W, py = (i / W) | 0;
    const n = rand(i * 0.37) * 0.6 + 0.4 * (Math.sin(px * 0.013 + py * 0.007) * 0.5 + 0.5) * rand(px * 3.1 + py * 0.11);
    const v = 200 + n * 55;
    img.data[i * 4] = v; img.data[i * 4 + 1] = v * 0.96; img.data[i * 4 + 2] = v * 0.86; img.data[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return c;
}


// ---------- historical relief map (tan land + hillshade, flat teal-grey sea, paper grain) ----------
export function drawRelief(ctx, view, landPolys, relief, paper, { land = '#d2bb8f', sea = '#6f939a', alpha = 1, shade = 'brightness(1.5) contrast(1.35)' } = {}) {
  if (alpha <= 0) return;
  const W = view.W, H = view.H;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = sea; ctx.fillRect(0, 0, W, H);
  const lp = geoPath(view, landPolys);
  // darker coastal halo in the sea
  ctx.save(); ctx.filter = `blur(${Math.round(H * 0.008)}px)`;
  ctx.strokeStyle = 'rgba(38,66,74,0.45)'; ctx.lineWidth = H * 0.012; ctx.stroke(lp); ctx.restore();
  ctx.save(); ctx.clip(lp);
  ctx.fillStyle = land; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply';
  ctx.filter = shade;
  relief.draw(ctx, view);
  ctx.filter = 'none';
  ctx.restore();
  ctx.strokeStyle = 'rgba(70,55,35,0.55)'; ctx.lineWidth = Math.max(1, H * 0.0011); ctx.stroke(lp);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.35 * alpha;
  ctx.drawImage(paper, 0, 0, W, H);
  ctx.restore();
}
