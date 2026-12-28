// ROME AND PERSIA FOUGHT FOR 700 YEARS. The whole film, 17:13 (Valerian on his knees, Crassus, Antony, Augustus, Trajan, Shapur, Julian, Dara, the last great war, the third army). One canvas film:
// painted people scenes (rp/p1.js .. p6.js) cut with cartoon-atlas maps (rp/maps.js). Sound: the voice-over and single, clean effects only (scripts/sfx_mix.py).
import { clamp } from '../src/cartoon.js';
import { loadRP, setPlateScale, clock } from './rp/kit.js';
import { keepSets } from './ic5/sets2d.js';
import { maps } from './rp/maps.js';
import { tools } from './rp/tools.js';
import { part1 } from './rp/p1.js';
import { part2 } from './rp/p2.js';
import { scenes } from './rp/scene.js';
import { part3 } from './rp/p3.js';
import { part4 } from './rp/p4.js';
import { part5 } from './rp/p5.js';
import { part6 } from './rp/p6.js';

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d'), tl = await fetch('../data/romepersia/timeline.json').then(r => r.json());
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), WS = tl.words.map(w => norm(w.w));
  /** time of a phrase; from: search after this time */
  const at = (phr, off = 0, from = 0) => { const p = phr.split(/\s+/).map(norm); for (let i = 0; i < WS.length; i++) if (tl.words[i].t0 >= from - .3 && p.every((q, j) => WS[i + j] === q)) return tl.words[i].t0 + off; throw new Error('no phrase: ' + phr); };
  const sfx = [], fx = (t, kind, vol = .5, dur) => sfx.push([+Math.max(0, t).toFixed(3), kind, vol, ...(dur ? [dur] : [])]);
  if (W > 2400) { setPlateScale(2); keepSets(3); }
  await loadRP();
  const shots = [], shot = (name, t0, draw, o) => { const s = { name, t0, draw, ...o }; shots.push(s); return s; }, map = (name, t0) => shots.push({ name, t0, map: 1 });
  const { D, Mp } = await maps({ canvas, ctx, W, H, at, fx }), A = { g: ctx, at, shot, fx, map, W, H }; A.X = tools(A); part1(A); part2(A); const Q = scenes(A, Mp); for (const p of [part3, part4, part5, part6]) p(A, Q);
  shots.forEach((s, i) => { s.t1 = i + 1 < shots.length ? shots[i + 1].t0 : tl.dur; if (s.t1 <= s.t0) throw new Error(`shots out of order: ${s.name} ${s.t0} ${s.t1}`); if (s.map && !s.draw && !D[s.name]) throw new Error('no map: ' + s.name); });
  const FADE = .8;
  // whip-pans, pin dives and crash-ins get one short whoosh, unless something already whooshes there
  for (const q of shots) { const at = q.whip || q.dive ? q.t0 - .08 : q.crash != null ? q.t0 + q.crash - .05 : null; if (at != null && !sfx.some(f => f[1] === 'whoosh' && Math.abs(f[0] - at) < .35)) fx(at, 'whoosh', .34); }
  return { duration: tl.dur, sfx: sfx.sort((a, b) => a[0] - b[0]), shots: shots.map(({ name, t0, t1, map }) => ({ name, t0, t1, map: !!map })), cues: {}, vo: 'data/romepersia/vo_edit.wav', clean: { lead: .5, voice_end: 1031.3 },
    render(t) {
      let i = shots.findIndex(s => t < s.t1 - 1e-6); if (i < 0) i = shots.length - 1; const s = shots[i], u = t - s.t0, k = clamp(u / (s.t1 - s.t0));
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]); ctx.lineJoin = ctx.lineCap = 'round'; ctx.textBaseline = 'alphabetic';
      clock(t, u); A.X.post = null; if (s.map && !s.draw) D[s.name](t); else s.draw(t, u, k);
      const nx = shots[i + 1], P = A.X.post, wi = s.whip && u < .13 ? 1 - u / .13 : nx?.whip && s.t1 - t < .1 ? -(1 - (s.t1 - t) / .1) : 0, dv = s.dive && u < .28 ? 1 - u / .28 : 0; ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (P?.zoom > .01) for (let j = 1; j <= 5; j++) { const z = 1 + P.zoom * j / 5; ctx.globalAlpha = .3; ctx.drawImage(canvas, W / 2 - W / 2 * z, H / 2 - H / 2 * z, W * z, H * z); }   // zoom blur of a crash-in
      if (wi) for (let j = 1; j <= 6; j++) { ctx.globalAlpha = .34; ctx.drawImage(canvas, wi * W * .05 * j * (s.whip && u < .13 ? s.whip : nx.whip), 0); }   // whip-pan between two shots
      if (dv) { ctx.globalAlpha = dv * .85; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); }   // out of the white map pin into the scene
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const f = clamp((t - tl.dur + FADE) / FADE); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
    } };
}
