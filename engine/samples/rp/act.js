// THE ACTING LAYER, measured on the Punic clips. People there are paper figures: the body is one piece that rocks, hops, leans and squashes from the feet; the arms are thrown
// into a gesture in 3-5 frames, overshoot and stay there; the face is a whole new drawing, swapped in one frame on the word and then HELD; big faces shake a little while they last.
// A shot gives an actor two short tracks in shot seconds: face: [[0, 'smug'], [1.1, 'shock']] and do: [[0, 'folded'], [1.1, 'scared']]. Everything else (blink, glance, breath, pop) comes by itself.
import { hash, clamp, lerp, pose as P } from '../ic5/kit2d.js';
export const CLK = { t: 0, u: 0 };
export const clock = (t, u) => { CLK.t = t; CLK.u = u; };
export const MOODS = {
  calm: ['neutral', 'smile', 'neutral', 'determined', 'neutral'], stern: ['determined', 'angry', 'determined', 'suspicious', 'angry'], war: ['angry', 'shout', 'angry', 'teeth', 'shout'],
  fear: ['worried', 'scared', 'gasp', 'nervous', 'scared'], terror: ['scared', 'shock', 'gasp', 'scared', 'shock'], sad: ['sad', 'worried', 'sad', 'tired', 'sad'], joy: ['happy', 'smile', 'happy', 'happy', 'relief'],
  tired: ['tired', 'strain', 'tired', 'worried', 'tired'], smug: ['smug', 'smile', 'smug', 'happy', 'smug'], mean: ['smug', 'angry', 'happy', 'determined', 'smug'], doubt: ['suspicious', 'confused', 'worried', 'suspicious', 'confused'], hit: ['strain', 'teeth', 'scared', 'strain', 'worried'] };
export const mood = (m, i) => { const L = MOODS[m]; return L ? L[((i % 5) + 5) % 5] : m; };
const { sin, cos, abs, exp, PI, max, min, floor } = Math, out = x => 1 - (1 - clamp(x)) ** 3;
const back = x => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };   // goes past the pose, then settles
const wantsHold = who => { const d = CAST.people[who] || {}; return /pilum|spear|kontos|gladius|sword|staff|signum|aquila/.test(d.itemF || '') || /shield|scutum/.test(d.itemB || ''); };
const track = (v, u) => { if (!Array.isArray(v) || !Array.isArray(v[0])) return { v, t0: -9, prev: v, p0: -9 }; let i = 0; while (i + 1 < v.length && u >= v[i + 1][0]) i++; return { v: v[i][1], t0: i ? v[i][0] : -9, prev: i ? v[i - 1][1] : v[i][1], p0: i > 1 ? v[i - 1][0] : -9, next: v[i + 1] && v[i + 1][0] }; };

// one action at time q since it began: arms in pose angles, thF / thB = where the held thing points on screen (0 up, 1.4 forward), l lean, y hop, s squash, n nod
const A2 = (armF, foreF, armB, foreB, o = {}) => ({ armF, foreF, armB, foreB, ...o });
export const DO = {
  idle: () => A2(-.15, -.35, .1, -.3), hold: () => A2(-.55, -1.1, -.5, -.9, { thF: -.03, thB: 0 }),
  talk: (q, t, i) => { const b = max(0, sin(t * 6.4 + i)) ** 2, c = max(0, sin(t * 3.1 + i * 2)); return A2(-.75 - .55 * b, -1.15 + .5 * b, -.3 - .4 * c, -.9, { thF: 0, n: -.05 + .09 * sin(t * 6.4 + i), l: .025 * sin(t * 3.2 + i), y: .008 * b }); },
  point: (q, t) => A2(-1.52 - .05 * sin(t * 7) * exp(-q * 1.2), -.1, -.1, -.6, { thF: 1.4, l: .07 }), order: (q, t) => A2(-1.58 + .12 * max(0, sin(t * 8)), -.12, -.9, -1.5, { thF: 1.4, l: .1, n: -.04, y: .02 * max(0, sin(t * 8)) }),
  back: () => A2(-.2, -.4, -1.5, -.15, { l: -.05 }), folded: (q, t) => A2(-.55, -1.7, -.45, -1.6, { l: -.03 }), chin: (q, t) => A2(-1.5, -1.5, -.2, -1.3, { n: .05 + .03 * sin(t * 2) }), reach: (q, t) => A2(-1.6 + .1 * sin(t * 5), -.3, -1.45 + .1 * sin(t * 5 + 1), -.35, { l: .08 }),
  grab: (q, t) => A2(-1.35 + .3 * sin(t * 10), -.5 - .5 * max(0, sin(t * 10)), -1.25 + .3 * sin(t * 10 + 2), -.5 - .5 * max(0, sin(t * 10 + 2)), { l: .12 }),
  raise: (q, t, i) => A2(-2.7 + .35 * sin(t * 10 + i), -.25, -.5, -.9, { thF: .15 + .25 * sin(t * 10 + i), thB: 0, y: .035 * abs(sin(t * 10 + i)), l: .04 }),
  cheer: (q, t, i) => A2(-2.75 + .4 * sin(t * 10 + i), -.3, -2.6 + .35 * sin(t * 10 + i + 1.4), -.3, { up: 1, thF: .1, y: .07 * abs(sin(t * 5 + i)), l: .05 * sin(t * 5 + i) }),
  up: () => A2(-2.7, -.25, -2.55, -.3, { up: 1 }), out: (q, t) => A2(-1.35, -.2, -3.5, -.3, { up: 1, l: -.05 }), wave: (q, t, i) => A2(-2.6, -.4 + .6 * sin(t * 11 + i), 0, -.3, { l: .03 * sin(t * 5.5 + i), y: .02 * abs(sin(t * 5.5 + i)) }),
  panic: (q, t, i) => A2(-2.6 + .55 * sin(t * 13 + i), -.4, -2.6 + .55 * sin(t * 13 + i + 2.2), -.3, { up: 1, thF: .3, y: .05 * abs(sin(t * 6.5 + i)), l: .09 * sin(t * 6.5 + i) }),
  scared: (q, t, i) => A2(-1.95, -1.15, -1.9, -1.2, { l: -.09, sh: .7, s: -.02 }), recoil: () => A2(-1.2, -.9, -3.3, -.3, { up: 1, l: -.16, s: .02 }),
  cower: (q, t, i) => A2(-.9, -1.4, -1.15, -.85, { thF: .3, thB: -.12, l: .1, s: -.1, sh: .6, n: .12 }), brace: (q, t, i) => A2(-.7, -1.2, -.95, -.6, { thF: .5, thB: 0, l: .11 + .035 * sin(t * 9 + i), s: -.05 }),
  sink: (q, t) => A2(.02, -.1, .12, -.1, { n: .24 * out(q / .5), l: .06 * out(q / .5), s: -.06 * out(q / .6) }), tied: (q, t) => A2(-.75, -.95, -.7, -1.15, { n: .1, l: .03 }), pull: (q, t) => A2(-.75 + .22 * sin(t * 12), -.95, -.7 + .22 * sin(t * 12), -1.15, { l: .06 * sin(t * 6), n: -.06, sh: .4 }),
  laugh: (q, t, i) => A2(-.55, -1.6, .3, -.9, { n: -.16 + .05 * sin(t * 17 + i), l: -.05, y: .018 * abs(sin(t * 8.5 + i)), thF: 0 }), fist: (q, t, i) => A2(-1.95 + .45 * sin(t * 9 + i), -1.1, -.2, -.6, { thF: .2, thB: 0, l: .07 + .03 * sin(t * 9 + i), y: .015 * abs(sin(t * 9 + i)) }),
  push: (q, t, i) => { const b = max(0, sin(t * 7 + i)); return A2(-1.35 - .15 * b, -.45 + .35 * b, -1.3 - .15 * b, -.5 + .35 * b, { l: .1 + .09 * b }); }, plead: (q, t) => A2(-1.65 + .16 * sin(t * 6), -.35, -1.5 + .16 * sin(t * 6 + 1), -.35, { l: .1, n: -.1 }),
  stab: (q, t, i) => { const b = max(0, sin(t * 11 + i)); return A2(lerp(-.6, -1.45, b), lerp(-1.6, -.1, b), -.95, -.7, { thF: 1.35, thB: 0, l: .05 + .12 * b, y: .02 * b }); }, chop: (q, t, i) => { const b = max(0, sin(t * 11 + i)); return A2(lerp(-2.7, -1.1, b), lerp(-.7, -.2, b), -.95, -.7, { thF: lerp(-.3, 1.5, b), thB: 0, l: -.03 + .16 * b }); },
  nod: (q, t) => A2(-.5, -1.6, -.4, -1.5, { n: .11 * max(0, sin(t * 7)) }), no: (q, t) => A2(-1.1, -.9 + .4 * sin(t * 10), .1, -.3, { n: .02, l: .03 * sin(t * 10) }), write: (q, t) => A2(-.95 + .06 * sin(t * 13), -.75 + .1 * sin(t * 9), -.9, -.7, { n: .13, l: .05 }), look: (q, t) => A2(-2.0, -1.75, -.1, -.4, { l: .08, n: -.05 }), hat: () => A2(-.55, -1.7, .1, -.3, { n: .2 }) };
// riders: the same idea with a seat
const R2 = { rein: { armF: -.7, foreF: -.95, armB: -.75, foreB: -.6 }, up: { armF: -.7, foreF: -.95, itemF: 1.6, armB: -.75, foreB: -.6 }, couch: { armF: -.75, foreF: -.75, itemF: 2.78, armB: -.95, foreB: -.5 }, charge: { armF: -1.3, foreF: -.5, itemF: 3.2, armB: -.7, foreB: -.7 }, point: { armF: -1.5, foreF: -.1, armB: -.7, foreB: -.6 }, aim: { armB: -1.62, foreB: -.02, itemB: 1.64, armF: -1.05, foreF: -2 }, loose: { armB: -1.62, foreB: -.02, itemB: 1.64, armF: -1.5, foreF: -.6 } };
const mixP = (a, b, k) => { const r = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) r[n] = typeof a[n] === 'number' && typeof b[n] === 'number' ? lerp(a[n], b[n], k) : b[n] ?? a[n]; return r; };
export const RIDE = { ...Object.fromEntries(Object.entries(R2).map(([k, v]) => [k, () => v])),
  order: (q, t) => ({ ...R2.point, armF: -1.5 + .16 * sin(t * 8) }), raise: (q, t, i) => ({ armF: -2.55 + .35 * sin(t * 10 + i), foreF: -.3, itemF: 2.85 - .35 * sin(t * 10 + i), armB: -.75, foreB: -.6 }), wave: (q, t, i) => ({ armF: -2.5, foreF: -.5 + .5 * sin(t * 10 + i), armB: -.75, foreB: -.6 }), laugh: (q, t) => ({ ...R2.rein, rhead: -.16 + .06 * sin(t * 17), torso: -.04 }), chin: () => ({ ...R2.rein, armF: -1.45, foreF: -1.55 }), folded: () => ({ armF: -.55, foreF: -1.7, armB: -.5, foreB: -1.6 }),
  // nock, pull to the cheek, hold, let go: one arrow each 1.15 s, everybody at another moment
  shoot: (q, t, i) => { const c = (t / 1.15 + hash(i * 7.1)) % 1; return c < .16 ? mixP(R2.loose, { ...R2.aim, armF: -.5, foreF: -.8 }, out(c / .16)) : c < .55 ? mixP({ ...R2.aim, armF: -1.5, foreF: -.5 }, R2.aim, out((c - .16) / .39)) : c < .8 ? R2.aim : R2.loose; } };

/** face, eyes and mouth at this moment: shared by people and riders */
function faceAt(who, o, i, big) {
  const { t, u } = CLK, lead = CAST.people[who]?.lead, F = track(o.face ?? (o.mood ? mood(o.mood, i) : lead ? 'neutral' : mood('calm', i)), u), s = PUP.EX[F.v] || {}, dt = u - F.t0, kk = s.k ?? .4;
  const pop = dt < .7 ? kk * exp(-dt * 8) * cos(dt * 22) : 0, set = F.t0 < -5 ? 1 : 1 - exp(-dt * 16), old = PUP.EX[F.prev]?.rot || 0, r = { face: F.v, n: lerp(old, s.rot || 0, set) - .1 * pop, sq: .075 * pop, hop: dt < .22 ? kk * .035 * sin(PI * dt / .22) : 0, sh: s.shake || 0 };
  if (big) { const per = 2.6 + 2.2 * hash(i * 3.7), b = (t + hash(i * 9.1) * per) % per; if (b < .11 || (F.next != null && F.next - u < .05)) r.blink = 1; if (s.an) r.ph = floor(t * 8 + i) % 4; }
  if (o.gaze) r.gaze = track(o.gaze, u).v; else if (big) { const p = 1.5 + 1.1 * hash(i * 5.3), n = floor(t / p + hash(i)), G = [[0, 0], [.55, 0], [0, 0], [-.45, .05], [.35, -.25]]; r.gaze = G[floor(hash(n * 3.1 + i) * 5)]; } else r.gaze = [0, 0];
  const say = o.say === 1 ? 1 : (o.say || []).some(([a, b]) => u >= a && u < b); if (say) { const m = floor(t * 9 + i); r.talk = [1, 2, 3, 0, 2, 1, 3, 2, 0, 1][floor(hash(m * 1.7 + i) * 10)]; if (!r.talk) delete r.talk; r.n += .05 * sin(t * 9); }
  return r;
}
const seedOf = (who, x, y, o) => o.i ?? floor(hash(x * .013 + y * .031) * 97);
/** everything the plain person() needs, from the tracks in o */
export function actPerson(who, x, y, h, o, px) {
  const { t, u } = CLK, f = o.f || 1, i = seedOf(who, x, y, o), big = px > 210, F = faceAt(who, o, i, big), armed = wantsHold(who), base = armed ? 'hold' : 'idle', D = track(o.do ?? base, u), ev = (n, q) => { const fn = DO[n] || DO[base]; return fn(q, t, i, o); };
  let a = ev(D.v, u - D.t0); const dt = u - D.t0; if (armed) { a = { thF: -.03, thB: 0, ...a }; }
  if (D.t0 > -5 && dt < .26) { const b = ev(D.prev, u - D.p0), k = back(dt / .26), n = x => x || 0; const m = { ...a }; if (!!a.up === !!b.up) for (const z of ['armF', 'foreF', 'armB', 'foreB', 'thF', 'thB']) if (a[z] != null || b[z] != null) m[z] = lerp(n(b[z]), n(a[z]), k); for (const z of ['l', 'n', 's']) m[z] = lerp(n(b[z]), n(a[z]), k); m.s = n(m.s) + (dt < .08 ? -.05 * sin(PI * dt / .08) : .045 * sin(PI * (dt - .08) / .18)); a = m; }   // a small dip first, then a stretch into the new pose
  if (o.p) a = { ...a, ...o.p, thF: null, thB: null };
  let lean = a.l || 0, hop = a.y || 0, rock = 0, sq = 1 + (a.s || 0) + F.sq, dx = 0; hop += F.hop;
  if (o.go != null) { const R = o.run ? 1.4 : 1, g = o.go; rock = .062 * R * sin(g); hop += .042 * R * abs(sin(g)); if (o.run) lean += .13; sq += .02 * cos(g * 2); if (!armed && !o.do && !o.p) { a.armF = -.1 + .55 * R * sin(g); a.armB = .05 - .55 * R * sin(g); if (o.run) a.foreF = a.foreB = -1; } else if (armed && !o.p) { a.armF += .08 * sin(g); } }
  else { sq += .009 * sin(t * 2.6 + i); rock = .013 * sin(t * 1.7 + i * 1.3); }
  const sh = max(F.sh, a.sh || 0); if (sh && big) dx = sh * h * .007 * sin(t * 52 + i); if (o.in) { const [side, t0, d = .34] = o.in, q = clamp((u - t0) / d), k = out(q); if (u < t0) return null; if (side === 'u') { hop += .5 * (1 - k); sq += .1 * sin(PI * q); } else { dx += (side === 'l' ? -1 : 1) * h * 2.2 * (1 - k); hop += .12 * abs(sin(q * PI * 2)) * (1 - q * .4); lean += .12 * (1 - k); } }
  const p = { armF: a.armF, foreF: a.foreF, armB: a.armB, foreB: a.foreB, head: (a.n || 0) + F.n + (o.p?.head || 0) }; if (a.up) p.up = 1; if (a.thF != null) p.itemF = a.thF - a.armF - a.foreF; else if (o.p?.itemF != null) p.itemF = o.p.itemF; if (a.thB != null) p.itemB = a.thB - a.armB - a.foreB; else if (o.p?.itemB != null) p.itemB = o.p.itemB;
  for (const z of ['ph', 'talk', 'blink']) if (F[z]) p[z] = F[z];
  if (!big) { for (const z in p) if (typeof p[z] === 'number') p[z] = Math.round(p[z] * 5) / 5; p.head = Math.round(p.head * 4) / 4; }
  return [who, x + dx, y, h, { f, face: F.face, gaze: F.gaze, p, t: 0, go: null, tilt: f * lean + rock + (o.tilt || 0), dy: hop * h + (o.dy || 0), sq, a: o.a ?? 1, sh: o.sh ?? 1 }];
}
export function actMount(who, x, y, h, o, px) {
  const { t, u } = CLK, i = seedOf(who, x, y, o), big = px > 230, F = faceAt(who, o, i, big), D = track(typeof o.arms === 'object' && !Array.isArray(o.arms) ? '=' : o.do ?? o.arms ?? 'rein', u), ev = (n, q) => n === '=' ? o.arms : (RIDE[n] || RIDE.rein)(q, t, i);
  let a = ev(D.v, u - D.t0); const dt = u - D.t0; if (D.t0 > -5 && dt < .24) a = mixP(ev(D.prev, u - D.p0), a, back(dt / .24)); a = { ...a, rhead: (a.rhead || 0) + F.n };
  for (const z of ['ph', 'talk', 'blink']) if (F[z]) a[z] = F[z]; const g = o.go || 'stand', b = g === 'gallop' ? 1 : g === 'trot' ? .5 : g === 'walk' ? .3 : 0, c = sin((o.ph || 0) + .6);
  if (!big) { for (const z in a) if (typeof a[z] === 'number') a[z] = Math.round(a[z] * 4) / 4; }
  return { ...o, arms: a, face: F.face, gaze: F.gaze, dy: h * (.05 * b * max(0, c) + F.hop) + (o.dy || 0), rot: (o.rot || 0) + (o.f || 1) * -.035 * b * c, xo: F.sh && big ? F.sh * h * .005 * sin(t * 52) : 0 };
}
