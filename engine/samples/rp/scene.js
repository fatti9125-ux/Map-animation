// A short way to write acted shots (used by p3 .. p6). A shot starts on a spoken phrase; its marks a, b, c … are later phrases (or seconds) and drive faces, arms, titles and sounds together.
//   S('And he writes', 'tent:dusk', [x, y, zoom], [x, y, zoom], u => [P(…), R(…)], { m: ['Alexander the Great'], T: [['TOO OLD', 960, 160, 110, 'a']], s: [[0, 'pop', .5]] })
//   P(who, x, y, h, 'worried a:shock a+.6:sad', 'idle a:recoil', opts)   a person;  R(…)  the same on a horse;  M('phrase', marks, (t, a, m, e) => …)  a map shot
import * as K from './kit.js';
import * as S0 from './sets.js';
export function scenes(A, Mp) {
  const { g, at, shot, fx, X } = A; let cur = 331, m = [], T0 = 0;
  const val = v => { if (typeof v === 'number') return v; const q = /^([a-h])([+-][\d.]+)?$/.exec(v); if (q) return m[q[1].charCodeAt(0) - 97] + +(q[2] || 0); if (/^[\d.]+$/.test(v)) return +v; throw new Error('bad mark ' + v); };
  const start = (phr, off) => { if (typeof phr === 'number') return cur = phr; const t = at(phr, 0, cur); cur = t; return t + off; };
  const marks = (L, t0) => (L || []).map(p => typeof p === 'number' ? p : at(p, -.06, cur) - t0);
  const tr = s => { if (s == null || typeof s !== 'string' || !/[: ]/.test(s)) return s ?? undefined; return s.trim().split(/\s+/).map((q, i) => { const j = q.indexOf(':'); return j < 0 ? [i ? 0 : 0, q] : [val(q.slice(0, j)), q.slice(j + 1)]; }); };
  const opts = o => { const r = { ...o }; if (r.say && r.say !== 1) r.say = r.say.map(([a, b]) => [val(a), val(b)]); if (Array.isArray(r.gaze) && Array.isArray(r.gaze[0])) r.gaze = r.gaze.map(([a, b]) => [val(a), b]); if (r.in) r.in = [r.in[0], val(r.in[1]), r.in[2]]; return r; };
  const ok = w => { if (w[0] !== '@' && !CAST.people[w]) throw new Error('no such person: ' + w); return w; };
  const P = (who, x, y, h, face, act, o = {}) => [ok(who), x, y, h, { face: tr(face), do: tr(act), ...opts(o) }];
  const R = (who, x, y, h, face, act, o = {}) => { const go = o.go || 'stand', sp = { gallop: 11, trot: 8, walk: 5, stand: 0 }[go]; return [ok(who), x, y, h, { m: 1, face: tr(face), do: tr(act || 'rein'), ph: K.CLK.t * sp + (o.i || x * .01), ...opts(o), go }]; };
  /** a block of standing or marching people of any kind */
  const block = (who, x0, y0, o = {}) => { const { cols = 5, rows = 2, h = 300, f = 1, dx = 130, dy = 54, go = null, mood = 'calm', do: act, some = 1, face, gaze, run, seed = 0 } = o; return Array.from({ length: cols * rows }, (_, i) => { const r = Math.floor(i / cols), c = i % cols; return [ok(who[(i * 2 + r) % who.length]), x0 - f * (c * dx + (r % 2) * dx * .5) + K.hash(i + seed) * 14, y0 - r * dy + K.hash(i * 3 + seed) * 6, h * (1 - r * .06), { f, i: i * 7 + r * 3 + seed, go: go != null ? go + c * 1.3 + r * 2.1 : null, run, mood, face: tr(face), gaze, do: act && (i * 2 + r) % some === 0 ? tr(act) : undefined }]; }); };
  const sounds = (t0, L) => { for (const [k, kind, v, d] of L || []) fx(t0 + val(k), kind, v, d); };
  const S = (phr, set, ca, cb, list, o = {}) => {
    const t0 = start(phr, o.off ?? -.12), mk = marks(o.m, t0); m = mk;
    for (const [s, , , size, k = 0, q = {}] of o.T || []) if (s && q.snd !== 0) fx(t0 + val(k), q.snd || (size >= 118 ? 'stamp' : 'pop'), size >= 118 ? .5 : .45);
    if (o.score) { const [, , k, chg] = o.score; if (chg) { fx(t0 + val(k), 'pop', .5); fx(t0 + val(k) + .6, 'stamp', .7); } }
    sounds(t0, o.s); const cr = o.crash != null ? val(o.crash) : null, jo = o.jolt != null ? val(o.jolt) : null;
    return shot(typeof phr === 'string' ? phr : 'shot ' + phr, t0, (t, u, k) => { m = mk; T0 = t0; if (cr != null) X.crash(u, cr, ca, cb); else X.cam(ca, cb, k); if (jo != null) X.jolt(u, jo, o.amp || 12, .45); if (set) K.put(g, S0.set(...set.split(':'))); o.bg?.(t, u, k, m); const L = list?.(u, t, k, m); if (L) { const F = L, bad = F.find(q => q && q[0][0] !== '#' && q[0][0] !== '@' && !CAST.people[q[0]]); if (bad) throw new Error(phr + ': no such person: ' + bad[0]); o.dust ? X.dusty(F, t) : X.draw(F); } o.fg?.(t, u, k, m); if (o.tint) X.tint(...o.tint);
      for (const [s, x, y, size, q = 0, z = {}] of o.T || []) X.T(s, x, y, size, t, t0 + val(q), { ...z, a: z.to != null ? 1 - K.clamp((u - val(z.to)) / .15) : z.a }); if (o.score) { const [r, p, q, chg] = o.score; X.score(r, p, t, t0 + val(q), chg ? { chg } : { still: 1 }); } o.top?.(t, u, k, m); }, { whip: o.whip, dive: o.dive, ...(cr != null ? { crash: cr } : {}) });
  };
  const M = (phr, mks, draw, o = {}) => { const t0 = start(phr, o.off ?? -.12), mk = marks(mks, t0); m = mk; sounds(t0, o.s); for (const [s, , , size, k = 0, q = {}] of o.T || []) if (q.snd !== 0) fx(t0 + val(k), q.snd || (size >= 118 ? 'stamp' : 'pop'), .45); if (o.score?.[3]) { fx(t0 + val(o.score[2]), 'pop', .5); fx(t0 + val(o.score[2]) + .6, 'stamp', .7); }
    const abs = mk.map(q => t0 + q); const s = shot(phr, t0, (t, u) => { m = mk; draw(t, t0, abs, s.t1); for (const [q, x, y, size, w = 0, z = {}] of o.T || []) X.T(q, x, y, size, t, t0 + val(w), { ...z, a: z.to != null ? 1 - K.clamp((u - val(z.to)) / .15) : z.a }); if (o.score) { const [r, p, q, chg] = o.score; X.score(r, p, t, t0 + val(q), chg ? { chg } : { still: 1 }); } }, { map: 1, whip: o.whip }); return s; };
  const legion = (x, y, o = {}) => X.legion(x, y, { ...o, face: tr(o.face), do: tr(o.do) });
  return { S, M, P, R, block, legion, val, Mp, cur: () => cur, set: S0.set };
}
