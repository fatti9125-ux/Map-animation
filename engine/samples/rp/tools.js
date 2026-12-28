// Shared scene tools: camera, titles, flag tags, and the standing groups (legion block, line of riders, the hollow square, the circling archers).
import * as K from './kit.js';
import * as S from './sets.js';
import { otext, F, pop, eout, ease, blockArrow } from '../../src/cartoon.js';
import { rtag, score } from './maps.js';
const { lerp, clamp, smooth, hash } = K;
export function tools({ g, W, H }) {
  const U = H / 1080, X = { U };
  X.cam = (a, b, k) => { const e = smooth(k), z = lerp(a[2], b[2], e), x = clamp(lerp(a[0], b[0], e), -150 + 960 / z, 2070 - 960 / z), y = clamp(lerp(a[1], b[1], e), -80 + 540 / z, 1160 - 540 / z); K.setZoom(z * U); g.setTransform(z * U, 0, 0, z * U, W / 2 - x * z * U, H / 2 - y * z * U); };
  X.still = (k, z = .05, x = 960, y = 560, z0 = 1) => X.cam([x, y, z0], [x, y, z0 * (1 + z)], k * .9);
  X.flat = () => { K.setZoom(U); g.setTransform(U, 0, 0, U, 0, 0); };
  X.T = (s, x, y, size, t, t0, o = {}) => { if (t < t0) return; X.flat(); otext(g, s, x, y, { font: o.caps ? F.caps : F.title, size, scale: pop(t, t0, .26), rot: o.rot ?? -.02, lw: o.caps ? .15 : .12, fill: o.fill || '#fff', align: o.align || 'center', alpha: o.a ?? 1 }); };
  X.Tag = (code, name, x, y, t, t0, size = 64, side = 'r') => { X.flat(); rtag(g, code, name, x, y, t, t0, 1, { size, side }); };
  X.arrow = (ax, ay, bx, by, t, t0, w = 26, col) => { X.flat(); blockArrow(g, ax, ay, bx, by, t, t0, 1, { w, ...(col ? { col } : {}) }); };
  X.score = (r, p, t, t0, o) => { X.flat(); score(g, 1920, r, p, t, t0, 1, o); };
  X.tint = (c, a) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a; g.fillStyle = c; g.fillRect(0, 0, W, H); g.restore(); };
  /** crash in on a face: camera A drifts until t0, then jumps to B in d seconds with a zoom blur (the clips do it in 5-7 frames), then creeps */
  X.crash = (u, t0, A, B, d = .2) => { if (u < t0) return X.cam(A, [A[0], A[1], A[2] * 1.03], u / t0); const q = clamp((u - t0) / d), e = 1 - (1 - q) ** 3; X.cam(A.map((v, i) => i === 2 ? v * 1.03 : v), [B[0], B[1], B[2] * (1 + .035 * Math.max(0, u - t0 - d))], 0.5 - Math.sin(Math.asin(1 - 2 * e) / 3)); if (q < 1) X.post = { zoom: .16 * Math.sin(Math.PI * Math.min(1, q + .12)) }; };
  /** quick shake of the camera after a hit at t0 */
  X.jolt = (u, t0, amp = 10, d = .35) => { const q = u - t0; if (q > 0 && q < d) { const a = amp * (1 - q / d); g.translate(Math.sin(q * 90) * a, Math.cos(q * 77) * a * .7); } };
  /** a short spoken line beside the speaker, white with a small tail, as in the clips. x, y: middle of the text; (px, py): towards the mouth, all in screen units of 1920 */
  X.say = (s, x, y, t, t0, t1, px, py, o = {}) => { if (t < t0 || t > t1) return; X.flat(); if (px != null) { const q = clamp((t - t0) / .12), dx = px - x, dy = py - y, L = Math.hypot(dx, dy) || 1, a = [x + dx / L * (o.off || 44), y + dy / L * (o.off || 44)], b = [lerp(a[0], px, q), lerp(a[1], py, q)]; K.line(g, [a, b], 13, '#241d1c'); K.line(g, [a, b], 6, '#fff'); } otext(g, s, x, y, { font: F.title, size: o.size || 64, scale: pop(t, t0, .18), rot: o.rot ?? 0, lw: .14, fill: o.fill || '#fff', align: 'center' }); };
  const hold = o => PUP.pose.hold(0, o), stand0 = K.pose.stand({ itemF: .45 });
  X.hold = hold; X.LEG = ['leg1', 'leg2', 'leg3', 'leg1', 'leg3']; X.PAR = ['par1', 'par2', 'par3'];
  /** a block of legionaries. x0, y0: front corner; dir: which way the ranks run back. mood, do: what they feel and do (act.js); some: only every n-th man does it */
  X.legion = (x0, y0, o = {}) => { const { cols = 6, rows = 3, h = 300, f = 1, dx = 118, dy = 52, t = 0, go = null, std = 0, face, p, mood = go != null ? 'stern' : 'calm', do: act, some = 1, run, gaze } = o; return Array.from({ length: cols * rows }, (_, i) => { const r = Math.floor(i / cols), c = i % cols, w = std && r === rows - 1 && c === 1 ? 'eagle' : std && r === rows - 1 && c === 3 ? 'signum' : X.LEG[(i * 3 + r) % 5]; return [w, x0 - f * (c * dx + (r % 2) * dx * .5) + hash(i) * 12, y0 - r * dy + hash(i * 3) * 6, h * (1 - r * .06), { f, p, i: i * 7 + r * 3 + (o.seed || 0), go: go != null ? go + c * 1.3 + r * 2.1 : null, run, mood, face, gaze, do: act && (i * 2 + r) % some === 0 ? act : undefined }]; }); };
  /** a line of riders */
  X.riders = (who, n, x0, y0, o = {}) => { const { h = 240, f = 1, dx = 330, dy = 60, per = 5, go = 'stand', t = 0, arms = 'rein', v = 0, sp = 11, mood = go === 'gallop' ? 'war' : 'stern', face } = o; return Array.from({ length: n }, (_, i) => { const r = Math.floor(i / per), c = i % per, w = Array.isArray(who) ? who[(i * 2 + r) % who.length] : who; return [w, x0 - f * (c * dx + (r % 2) * dx * .5) + hash(i * 1.7) * 30 + f * v * t, y0 - r * dy + hash(i * 3.1) * 14, h * (1 - r * .07), { m: 1, i: i * 3 + 1, f, go, ph: t * sp + i * 1.9, mood, face, arms: typeof arms === 'function' ? arms(i) : arms }]; }); };
  /** the hollow square seen from a little above. s: size; o.tight 0..1 pulls the men together */
  const SQ = X.SQ = { x: 960, y: 700, a: 330, b: 105 };
  X.square = (t, o = {}) => { const { x = SQ.x, y = SQ.y, a = SQ.a, b = SQ.b, h = 92, tight = 0, wall = 1, walk = 0, open = 0, mood = 'stern', do: act, lead = {} } = o, L = [], F1 = [], sp = (1 - .2 * tight);
    const put = (X0, Y0, f, i, front) => { const w = X.LEG[i % 5]; L.push([w, X0, Y0, h * (.82 + .3 * (Y0 - (y - b)) / (2 * b)), { f, i: i * 3 + front, mood, do: act, go: walk ? t * 8 + i * 1.7 : null }]); if (front && wall) L.push(['#sh', X0, Y0 + 5, h * (.82 + .3 * (Y0 - (y - b)) / (2 * b)) * .62, { f }]); };
    for (let i = 0; i < 13; i++) { const u = i / 12 * 2 - 1; put(x + u * a * .86 * sp, y - b * sp, u < 0 ? -1 : 1, i, 0); put(x + u * a * .9 * sp, y - b * sp + 17, u < 0 ? -1 : 1, i + 2, 0); }
    for (let i = 1; i < 6; i++) { const v = i / 6 * 2 - 1; for (const d of [-1, 1]) for (const q of [0, 1]) { if (open && d > 0 && i > 1 && i < 5) continue; put(x + d * (a * (.9 + .1 * v) - q * 34) * sp, y + v * b * sp, d, i + q, 0); } }
    for (let i = 0; i < 14; i++) { const u = i / 13 * 2 - 1; put(x + u * a * .95 * sp, y + b * sp - 18, u < 0 ? -1 : 1, i + 1, 0); put(x + u * a * sp, y + b * sp, u < 0 ? -1 : 1, i, 1); }
    if (o.inside !== 0) { L.push(['eagle', x - 90, y - 24, h * .95, { mood }], ['signum', x + 100, y - 30, h * .95, { mood, f: -1 }], ['crassus', x, y - 4, h * 1.08, { f: o.look || 1, ...lead }]); if (!o.noson) L.push(['publius', x + 60, y + 26, h * .72, { m: 1, f: 1, go: 'stand' }], ['cavR', x - 120, y + 34, h * .68, { m: 1, f: -1, go: 'stand', arms: 'up' }]); } void F1; return L; };
  /** archers galloping round the square and shooting inwards */
  X.circle = (t, o = {}) => { const { n = 16, x = SQ.x, y = SQ.y + 8, rx = 720, ry = 262, h = 92, v = .42, shoot = 1, who = X.PAR } = o; return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI + hash(i) * .14 + t * v, px = x + Math.cos(a) * rx * (1 + .05 * hash(i * 3)), py = y + Math.sin(a) * ry * (1 + .06 * hash(i * 5)), f = Math.sin(a) > 0 ? -1 : 1, back = (x - px) * f < 0; return [who[i % who.length], px, py, h * (.74 + .42 * (py - (y - ry)) / (2 * ry)), { m: 1, f, go: 'gallop', ph: t * 11 + i * 2, i, mood: o.mood || 'mean', arms: shoot ? 'shoot' : i % 3 ? 'rein' : 'raise', turn: shoot && back ? 1 : 0 }]; }); };
  /** arrows from the circle into the square */
  X.shots = (t, o = {}) => { const { n = 26, x = SQ.x, y = SQ.y, rx = 700, ry = 250, L = 34, up = 90, tx = 300, ty = 90 } = o; for (let i = 0; i < n; i++) { const c = (t * .85 + hash(i * 2.3)) % 1, id = Math.floor(t * .85 + hash(i * 2.3)); if (c > .62) continue; const q = c / .62, a = hash(i * 5.1 + id) * 6.283, ax = x + Math.cos(a) * rx, ay = y + Math.sin(a) * ry - 90, bx = x + (hash(i * 3.3 + id) - .5) * 2 * tx, by = y + (hash(i * 4.7 + id) - .5) * 2 * ty - 40, P = z => [lerp(ax, bx, z), lerp(ay, by, z) - 4 * up * z * (1 - z)], p = P(q), p2 = P(q + .02); S.arrow(g, p[0], p[1], L, Math.atan2(p2[1] - p[1], p2[0] - p[0])); } };
  /** draw a mixed list; '#sh' entries are shields standing in the front rank */
  X.draw = L => { const Q = L.filter(Boolean).sort((a, b) => a[2] - b[2]); for (const q of Q) q[0] === '#sh' ? S.scutum(g, q[1] + (q[4].f || 1) * q[3] * .1, q[2], q[3]) : (q[4] && q[4].m || q[0][0] === '@' ? K.mount : K.person)(g, ...q); };
  /** a rider at x with dust behind the hooves */
  X.dusty = (L, t, a = .5) => { for (const q of L) if (q && q[4].m && q[4].go === 'gallop') S.dust(g, q[1] - (q[4].f || 1) * q[3] * .5, q[2] - q[3] * .03, q[3] * .42, t + q[1] * .001, a, '#ead2a2', 4, -(q[4].f || 1)); X.draw(L); };
  X.stuck = (x, y, L, n, sx, sy, seed = 0, a0 = 1.9) => { for (let i = 0; i < n; i++) S.arrow(g, x + (hash(i * 2.1 + seed) - .5) * sx, y + (hash(i * 4.3 + seed) - .5) * sy, L * (.85 + .3 * hash(i)), a0 + (hash(i * 3.7 + seed) - .5) * .7, { stuck: 1, col: i % 4 ? '#f4efe2' : '#c2392c' }); };
  X.K = K; X.S = S; X.eout = eout; X.ease = ease; X.pop = pop; X.stand0 = stand0; return X;
}
