// Flat painted 2D scenes in the look measured from the user's clips: light clean backdrops (thin ink line, soft airbrush shade, bright sky),
// round-head people with dot eyes and NO brows or mouth at rest. People come from films/IronCurtain (cast.js + engine/roundcast.js), drawn with PUP.draw2D and cached as sprites.
const BASE = '../films/IronCurtain/';
const FILES = ['engine/three_bundle.js', 'engine/engine.js', 'engine/puppets.js', 'engine/roundcast.js', 'engine/faces.js', 'cast.js', 'engine/cast_core.js'];
export const INK = '#241d1c';
export const lerp = (a, b, q) => a + (b - a) * q, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const hash = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export const mix = (a, b, k) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
export const lite = (c, k) => mix(c, '#ffffff', k), dark = (c, k) => mix(c, '#1a1420', k);
const seq = src => new Promise((r, j) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = r; s.onerror = () => j(new Error('load ' + src)); document.head.appendChild(s); });

export async function loadCast() {
  for (const f of FILES) await seq(BASE + f);
  const E = PUP.EX;   // calm versions: brows only, or one small mouth. Used most of the time; the big faces are saved for two or three moments in the film
  Object.assign(E, { dots: { noBrow: 1 }, frown0: { br: 13, by: -6 }, sad0: { br: -15, by: 2 }, smile0: { noBrow: 1, m: 'smile' }, oh: { noBrow: 1, m: 'o', wide: .4 } });
  const p = CAST.people, S = ['#f3cfb0', '#eec09a', '#f6d9c0'];
  // lighter skins, as in the clips' daylight; clothes stay in their side's colours
  const sk = { schumann: 2, vopo1: 0, vopo2: 1, vopo3: 0, borderguard: 1, man1: 0, man2: 2, man3: 1, woman1w: 0, woman2w: 2, boyw: 2, photographer: 1, student1: 0, student2: 2, prof: 1, official: 0, reporter1: 2, reporter2: 1, worker1: 1, worker2: 0, eman: 0, ewoman: 2, echild: 2 };
  for (const k in sk) p[k].skin = S[sk[k]]; p.churchill.skin = '#f6d3bd';
  p.vopo2.itemF = undefined; p.vopo1.itemF = undefined; p.vopo3.itemF = undefined;
  p.vopoG = { ...p.vopo1, itemF: 'ppsh' };
  p.doctor = { col: '#f2f2ee', long: 1, sleeve: '#f2f2ee', belt: '#dcdcd6', shoe: '#2a2020', gear: 'receding', hair: '#6a5038', skin: S[0], glasses: 1 };
  p.engineer = { col: '#4a6a8a', sleeve: '#4a6a8a', leg: '#3a4458', belt: '#3a2a20', shoe: '#2a2020', gear: 'crop', hair: '#2c2018', skin: S[1] };
  p.teacher = { col: '#7a4a5c', long: 1, sleeve: '#7a4a5c', belt: '#4a2a38', shoe: '#2a2020', gear: 'modern', hair: '#8a5a30', skin: S[2], glasses: 1 };
  p.smith = { col: '#3f5f86', sleeve: '#3f5f86', leg: '#3f5f86', belt: '#3a2a20', shoe: '#2a2020', gear: 'peak', hat: '#3a5070', band: '#2a3a54', hair: '#4a3424', skin: S[0] };
  p.youngm = { col: '#b5653a', sleeve: '#b5653a', leg: '#4a4a52', belt: '#3a2a20', shoe: '#2a2020', gear: 'crop', hair: '#c08a40', skin: S[2] };
  p.youngw = { col: '#c9953a', long: 1, sleeve: '#c9953a', belt: '#7a5420', shoe: '#2a2020', gear: 'braid', hair: '#5a3420', skin: S[0] };
  p.granny = { col: '#6a5a78', long: 1, sleeve: '#6a5a78', belt: '#4a3e58', shoe: '#2a2020', gear: 'kerchief', scarf: '#d8d0c0', skin: S[1] };
  p.minister = { lead: { dw: 124, top: -150, cheek: 126, jaw: 104, chin: 146, cw: 56 }, old: 1, col: '#4c5160', sleeve: '#4c5160', leg: '#4c5160', belt: '#4c5160', shoe: '#1c1a1c', tie: '#8a2c2c', gear: 'receding', hair: '#c2bcae', skin: S[0], glasses: 1 };
  p.colonel = { ...p.vopo1, col: '#6d7460', sleeve: '#6d7460', gear: 'peak', mous: '#5a4a3a', skin: S[1] };
}
const { PI } = Math, POSE = () => PUP.pose;
export const pose = {
  stand: o => ({ armF: -.15, foreF: -.35, armB: .1, foreB: -.3, ...o }), folded: () => ({ armF: -.55, foreF: -1.7, armB: -.45, foreB: -1.6 }), point: (k = 1) => ({ armF: lerp(-.3, -1.5, k), foreF: lerp(-.5, -.12, k), armB: .1, foreB: -.3 }),
  up: () => ({ armF: -2.6, foreF: -.4, armB: -2.5, foreB: -.4 }), wave: q => ({ armF: -2.5, foreF: -.5 + .5 * Math.sin(q), armB: .1, foreB: -.3 }), carry: () => ({ armF: -.05, foreF: -.05, armB: .12, foreB: -.1 }), chin: () => ({ armF: -1.5, foreF: -1.5, armB: -.2, foreB: -1.3 }),
  rifle: () => ({ armF: -.55, foreF: -1.1, itemF: 1.62, armB: -.5, foreB: -.9 }), cam: () => ({ armF: -1.2, foreF: -1.1, armB: -1.1, foreB: -1.1, itemF: 1.5 }), hold: () => ({ armF: -1.1, foreF: -.6, armB: -1, foreB: -.5 }), head: () => ({ armF: -1.95, foreF: -1.15, armB: -1.9, foreB: -1.2 }), reach: () => ({ armF: -1.75, foreF: -.25, armB: -1.6, foreB: -.3 }) };
let ZOOM = 1; export const setZoom = z => { ZOOM = z; };
const FIG = {}, SPR = new Map(), H0 = 730;   // puppet px from the sole to the crown of a bare head
const fig = k => FIG[k] || (FIG[k] = CAST.actor(k));
/** a cached sprite: { c, ox, oy, s } drawn so that the sole centre is at ox, oy */
function sprite(who, ps, face, gaze, h) {
  const hz = h * ZOOM, q = hz > 560 ? 1000 : hz > 250 ? 560 : 260, k = who + '|' + face + '|' + gaze + '|' + q + '|' + JSON.stringify(ps, (a, b) => typeof b === 'number' ? Math.round(b * 12) : b);
  let r = SPR.get(k); if (r) { SPR.delete(k); SPR.set(k, r); return r; }
  const s = q / H0, w = Math.round(1080 * s), hh = Math.round(1130 * s), c = document.createElement('canvas'); c.width = w; c.height = hh; const g = c.getContext('2d'), P = fig(who), oy = hh - 40 * s;
  PUP.draw2D(g, P, POSE().stand(0, { torso: 0, head: 0, ...ps, y: PUP.HIP, face, gaze }), w / 2, oy, s); r = { c, ox: w / 2, oy, s }; SPR.set(k, r); if (SPR.size > 260) SPR.delete(SPR.keys().next().value); return r;
}
/** draw one person. x, y: the feet; h: height without a hat; f: 1 faces right, -1 left; go: walk phase (body rocks and hops, as in the clips); t: time for a slow breath */
export function person(g, who, x, y, h, o = {}) {
  const { f = 1, face = CAST.people[who].lead ? 'neutral' : 'dots', gaze = [0, 0], p = null, go = null, t = 0, tilt = 0, dy = 0, a = 1, sh = 1, sq = 1 } = o; let ps = p || pose.stand(), rot = tilt, up = dy;
  if (go != null) { ps = { ...ps, ...(p ? {} : { armF: -.1 + .42 * Math.round(3 * Math.sin(go)) / 3, armB: .05 - .42 * Math.round(3 * Math.sin(go)) / 3 }) }; rot += .055 * Math.sin(go); up += Math.abs(Math.sin(go)) * h * .035; }
  const S = sprite(who, ps, face, gaze, h), k = h / (H0 * S.s), br = go == null ? 1 + .006 * Math.sin(t * 2 + hash(x | 0) * 6) : 1;
  if (sh) { g.save(); g.globalAlpha = .26 * a * sh * clamp(1 - up / (h * .9)); g.fillStyle = '#17131c'; g.beginPath(); g.ellipse(x, y, h * .2, h * .035, 0, 0, 7); g.fill(); g.restore(); }
  g.save(); g.globalAlpha *= a; g.translate(x, y - up); g.rotate(rot); g.scale(f * k, k * br * sq); g.drawImage(S.c, -S.ox, -S.oy); g.restore();
}
export const handAt = (x, y, h, f = 1, side = 1) => [x + f * side * h * .125, y - h * .19];   // where the 'carry' hand hangs
/** many people: list of [who, x, y, h, o]; painted back to front */
export const people = (g, L) => L.filter(Boolean).sort((a, b) => a[2] - b[2]).forEach(q => person(g, ...q));

// ---------------------------------------------------------------- paint helpers for backdrops
export const X0 = -160, Y0 = -90, PW = 2240, PH = 1260, PS = 1.3;
export function plate(fn, w = PW, h = PH, x0 = X0, y0 = Y0, s = PS) { const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s); const g = c.getContext('2d'); g.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); g.lineJoin = g.lineCap = 'round'; fn(g); return { c, x0, y0, w, h }; }
export const put = (g, P) => g.drawImage(P.c, P.x0, P.y0, P.w, P.h);
export const vg = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(cs.length > 1 ? i / (cs.length - 1) : 0, c)); return q; };
export const hg = (g, x0, x1, ...cs) => { const q = g.createLinearGradient(x0, 0, x1, 0); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
export function poly(g, pts, fill, lw = 3, st = INK) { g.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p)) : g.moveTo(...p)); if (fill) { g.closePath(); g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } }
export const box = (g, x, y, w, h, fill, lw = 3, r = 0) => { g.beginPath(); r ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
export const line = (g, pts, lw = 3, st = INK, a = 1) => { g.save(); g.globalAlpha *= a; poly(g, pts, null, lw, st); g.restore(); };
export const blob = (g, x, y, rx, ry, c, a = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(rx, ry); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
export function sky(g, kind = 'day', y1 = 640) {
  const K = { day: ['#58b4ea', '#9ed6f3', '#e4f4fb'], grey: ['#9fb6c6', '#c4d2da', '#e6ebec'], dawn: ['#7f8fc4', '#e2a9a4', '#fbe0b4'], dusk: ['#5b5c96', '#c98390', '#f3bf86'], night: ['#141530', '#24264a', '#3e4268'] }[kind]; g.fillStyle = vg(g, Y0, y1, ...K); g.fillRect(X0 - 4000, Y0, PW + 9000, y1 - Y0 + 60);
  const c = kind === 'night' ? '#565a86' : '#ffffff'; for (let i = 0; i < 26; i++) blob(g, X0 + hash(i + 3) * (PW + 300), 10 + hash(i * 3.3) * y1 * .62, 180 + hash(i * 5) * 260, 12 + hash(i * 7) * 26, c, kind === 'night' ? .16 : .34);
  if (kind === 'night') for (let i = 0; i < 70; i++) { g.globalAlpha = .3 + .6 * hash(i * 2.2); g.fillStyle = '#fff'; g.beginPath(); g.arc(X0 + hash(i * 1.9) * PW, Y0 + hash(i * 4.7) * 420, 1.2 + hash(i) * 1.6, 0, 7); g.fill(); g.globalAlpha = 1; }
}
export function tree(g, x, y, h, col = '#4f8a3a', tr = '#7a5a40') { const r = h * .2; poly(g, [[x - h * .055, y], [x - h * .03, y - h * .2, x - h * .05, y - h * .45], [x + h * .05, y - h * .45], [x + h * .03, y - h * .2, x + h * .065, y]], hg(g, x - h * .05, x + h * .06, lite(tr, .15), dark(tr, .3)), 2.5);
  const L = [[0, -.82, 1.05], [-.2, -.68, .95], [.21, -.68, .95], [-.3, -.52, .75], [.31, -.52, .75], [0, -.56, 1.1], [-.1, -.9, .6], [.13, -.92, .6]]; g.fillStyle = INK; for (const [a, b, c] of L) { g.beginPath(); g.arc(x + a * h, y + b * h, r * c + 3, 0, 7); g.fill(); } L.forEach(([a, b, c]) => { g.fillStyle = col; g.beginPath(); g.arc(x + a * h, y + b * h, r * c, 0, 7); g.fill(); });
  g.save(); g.beginPath(); for (const [a, b, c] of L) { g.moveTo(x + a * h + r * c, y + b * h); g.arc(x + a * h, y + b * h, r * c, 0, 7); } g.clip(); blob(g, x - h * .15, y - h * .95, h * .5, h * .34, lite(col, .4), .8); blob(g, x + h * .2, y - h * .38, h * .55, h * .26, dark(col, .6), .75); for (let i = 0; i < 16; i++) line(g, [[x + (hash(i + x) - .5) * h * .7, y - h * (.45 + .5 * hash(i * 3 + x))], ...[0].map(() => [x + (hash(i + x) - .5) * h * .7 + 10, y - h * (.45 + .5 * hash(i * 3 + x)) + 8, x + (hash(i + x) - .5) * h * .7 + 20, y - h * (.45 + .5 * hash(i * 3 + x))])], 2, dark(col, .35), .5); g.restore(); }
export const bush = (g, x, y, w, col = '#4f8a3a') => { const L = [[-.35, -.12, .16], [-.12, -.22, .22], [.15, -.2, .2], [.36, -.1, .15]]; for (const e of [3, 0]) L.forEach(([a, b, r]) => { g.fillStyle = e ? INK : col; g.beginPath(); g.arc(x + a * w, y + b * w, r * w + e, Math.PI * .98, .06); g.lineTo(x + a * w + r * w, y + e); g.lineTo(x + a * w - r * w, y + e); g.fill(); }); blob(g, x, y - w * .28, w * .4, w * .12, lite(col, .4), .6); };
export function hills(g, y, col, amp = 40, seed = 1, lw = 2.5) { const p = [[X0, y + 700]]; for (let x = X0; x <= X0 + PW + 4; x += 28) p.push([x, y - amp * (.5 * Math.sin(x * .0031 + seed * 2.1) + .35 * Math.sin(x * .0067 + seed * 5) + .1 * Math.sin(x * .02 + seed))]); p.push([X0 + PW, y + 700]); poly(g, p, vg(g, y - amp, y + 260, lite(col, .12), col), 0); g.beginPath(); p.slice(1, -1).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.lineWidth = lw; g.strokeStyle = INK; g.globalAlpha = .75; g.stroke(); g.globalAlpha = 1; }
export function tufts(g, y0, y1, n, col = '#5d7a34', seed = 1) { for (let i = 0; i < n; i++) { const d = hash(i * 1.3 + seed), y = lerp(y0, y1, d), x = X0 + hash(i * 2.7 + seed) * PW, s = 6 + 16 * d; line(g, [[x - s * .5, y - s], [x, y]], 2, col, .7); line(g, [[x + s * .1, y - s * 1.25], [x, y]], 2, col, .7); line(g, [[x + s * .6, y - s * .9], [x, y]], 2, col, .7); } }
export function cobbles(g, y0, y1, col = '#9c9a9b', seed = 1) { g.fillStyle = vg(g, y0, y1, lite(col, .16), col); g.fillRect(X0, y0, PW, y1 - y0); let y = y0, r = 0; while (y < y1) { const d = (y - y0) / (y1 - y0), h = 10 + 38 * d, w = h * 1.9; for (let x = X0 - hash(r + seed) * w; x < X0 + PW; x += w) { const j = hash(x * .37 + r * 9 + seed), a = 2 + h * .06; g.beginPath(); g.roundRect(x + a + j * 3, y + a, w * (.9 + .08 * j) - a, h * .86 - a * .4, h * .3); g.globalAlpha = .5; g.fillStyle = mix(col, j > .5 ? '#ffffff' : '#5a5660', .1 + .14 * Math.abs(j - .5) * 2); g.fill(); g.globalAlpha = .3; g.lineWidth = 1.6; g.strokeStyle = '#4a4650'; g.stroke(); g.globalAlpha = 1; } y += h * .9; r++; } }
/** a house front as a quad with upright sides, so it can face us or run away down the street. q: [xL, topL, botL, xR, topR, botR] */
export function house(g, q, o = {}) {
  const [xl, tl, bl, xr, tr, br] = q, { col = '#e9dfcd', rows = 3, cols = 4, door = -1, roof = '#a5493c', lit = 0, frame = '#f7f3ea', glass = '#5e7488', eave = 34, seed = 1, shop = 0, bricked = 0, attic = 1, cwin = .5, night = 0 } = o;
  const Hl = bl - tl, Hr = br - tr, P = (u, v) => { const k = u * Hl / ((1 - u) * Hr + u * Hl); return [lerp(xl, xr, k), lerp(lerp(tl, tr, k), lerp(bl, br, k), v)]; }, Q = (u0, v0, u1, v1) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
  if (roof) { const e = eave * (Hl + Hr) / 2 / 500; poly(g, [[xl - (xr > xl ? 8 : -8), tl + 6], [xl + (xr - xl) * .05, tl - e * 2.2], [xr - (xr - xl) * .05, tr - e * 2.2], [xr + (xr > xl ? 8 : -8), tr + 6]], vg(g, Math.min(tl, tr) - e * 2.2, Math.max(tl, tr), lite(roof, .12), dark(roof, .15)), 3); for (let i = 1; i < 14; i++) line(g, [[lerp(xl, xr, i / 14 * .9 + .05), lerp(tl, tr, i / 14) - e * 2.1], [lerp(xl, xr, i / 14), lerp(tl, tr, i / 14) + 4]], 1.4, dark(roof, .4), .45);
    if (attic) for (let i = 0; i < Math.max(1, cols - 2); i++) { const u = (i + .5) / Math.max(1, cols - 2), x = lerp(xl, xr, u), y = lerp(tl, tr, u), s = e; poly(g, [[x - s * .6, y - s * .2], [x - s * .6, y - s * 1.35], [x, y - s * 1.95], [x + s * .6, y - s * 1.35], [x + s * .6, y - s * .2]], lite(col, .05), 2.4); box(g, x - s * .33, y - s * 1.25, s * .66, s * .85, lit > hash(i * 9 + seed) ? '#ffdf8a' : glass, 2); } }
  poly(g, Q(0, 0, 1, 1), vg(g, Math.min(tl, tr), Math.max(bl, br), lite(col, .1), col, dark(col, .14)), 3);
  g.save(); g.beginPath(); Q(0, 0, 1, 1).forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.clip(); for (let i = 0; i < 9; i++) { const p = P(hash(i * 3 + seed), hash(i * 7 + seed)); blob(g, p[0], p[1], 60, 34, i % 2 ? dark(col, .3) : '#ffffff', .16); } g.restore();
  line(g, [P(0, 1 - 1 / rows * .98), P(1, 1 - 1 / rows * .98)], 2, dark(col, .4), .8); line(g, [P(0, .035), P(1, .035)], 2, dark(col, .4), .8); poly(g, Q(0, .965, 1, 1), dark(col, .32), 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const u0 = (c + .5 - cwin / 2) / cols, u1 = (c + .5 + cwin / 2) / cols, base = r === rows - 1, v0 = (r + .24) / rows, v1 = (r + .8) / rows, on = lit > hash(r * 11 + c * 5 + seed * 3);
    if (base && c === door) { poly(g, Q(u0 - .015, v0 - .02, u1 + .015, .966), frame, 2.6); poly(g, Q(u0, v0, u1, .966), '#6d4a34', 2.6); line(g, [P((u0 + u1) / 2, v0), P((u0 + u1) / 2, .966)], 2); const k = P(lerp(u0, u1, .6), (v0 + 1.1) / 2); g.fillStyle = '#e0b84a'; g.beginPath(); g.arc(k[0], k[1], 4, 0, 7); g.fill(); continue; }
    if (bricked) { poly(g, Q(u0, v0, u1, v1), '#b0674e', 2.6); for (let i = 1; i < 6; i++) line(g, [P(u0, lerp(v0, v1, i / 6)), P(u1, lerp(v0, v1, i / 6))], 1.6, '#e2c8b4', .8); continue; }
    poly(g, Q(u0 - .01, v0 - .012, u1 + .01, v1 + .012), frame, 2.4); const a = P(u0, v0), b = P(u1, v1); poly(g, Q(u0, v0, u1, v1), on ? vg(g, a[1], b[1], '#fff0b0', '#f5c862') : vg(g, a[1], b[1], dark(glass, .25), lite(glass, .25)), 2.2); line(g, [P((u0 + u1) / 2, v0), P((u0 + u1) / 2, v1)], 4, frame); line(g, [P(u0, lerp(v0, v1, .36)), P(u1, lerp(v0, v1, .36))], 4, frame); poly(g, Q(u0 - .02, v1 + .008, u1 + .02, v1 + .03), lite(col, .25), 2); }
}
export const night = (g, a = .5, c = '#15173a') => { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a; g.fillStyle = c; g.fillRect(X0, Y0, PW, PH); g.restore(); };
export function lamp(g, x, y, h, on) { line(g, [[x, y], [x, y - h]], 9); line(g, [[x, y], [x, y - h]], 4, '#7a808a'); poly(g, [[x - 14, y], [x - 8, y - 40], [x + 8, y - 40], [x + 14, y]], '#6a707a', 2.5); line(g, [[x, y - h], [x + 6, y - h - 26, x + 44, y - h - 22]], 8); line(g, [[x, y - h], [x + 6, y - h - 26, x + 44, y - h - 22]], 3.5, '#7a808a'); poly(g, [[x + 30, y - h - 26], [x + 70, y - h - 26], [x + 80, y - h - 10], [x + 24, y - h - 10]], '#5a606a', 2.5); box(g, x + 32, y - h - 10, 40, 9, on ? '#fff2b8' : '#e8ecee', 2); if (on) { blob(g, x + 52, y - h, 190, 160, '#ffe7a0', .6); } }
