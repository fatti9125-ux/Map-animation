// ROME AND PERSIA FOUGHT FOR 700 YEARS. The first part, 0:00-5:34 (Valerian on his knees, Crassus at Carrhae, Antony, Augustus and the eagles). One canvas film:
// painted people scenes (rp/p1.js, rp/p2.js) cut with cartoon-atlas maps (rp/maps.js). Sound: the voice-over and single, clean effects only (scripts/sfx_mix.py).
import { clamp } from '../src/cartoon.js';
import { loadRP, setPlateScale } from './rp/kit.js';
import { keepSets } from './ic5/sets2d.js';
import { maps } from './rp/maps.js';
import { tools } from './rp/tools.js';
import { part1 } from './rp/p1.js';
import { part2 } from './rp/p2.js';

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d'), tl = await fetch('../data/romepersia/timeline.json').then(r => r.json());
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), WS = tl.words.map(w => norm(w.w));
  /** time of a phrase; from: search after this time */
  const at = (phr, off = 0, from = 0) => { const p = phr.split(/\s+/).map(norm); for (let i = 0; i < WS.length; i++) if (tl.words[i].t0 >= from - .3 && p.every((q, j) => WS[i + j] === q)) return tl.words[i].t0 + off; throw new Error('no phrase: ' + phr); };
  const sfx = [], fx = (t, kind, vol = .5, dur) => sfx.push([+Math.max(0, t).toFixed(3), kind, vol, ...(dur ? [dur] : [])]);
  if (W > 2400) { setPlateScale(2); keepSets(3); }
  await loadRP();
  const shots = [], shot = (name, t0, draw) => shots.push({ name, t0, draw }), map = (name, t0) => shots.push({ name, t0, map: 1 });
  const { D } = await maps({ canvas, ctx, W, H, at, fx }), A = { g: ctx, at, shot, fx, map, W, H }; A.X = tools(A); part1(A); part2(A);
  shots.forEach((s, i) => { s.t1 = i + 1 < shots.length ? shots[i + 1].t0 : tl.dur; if (s.t1 <= s.t0) throw new Error(`shots out of order: ${s.name} ${s.t0} ${s.t1}`); if (s.map && !D[s.name]) throw new Error('no map: ' + s.name); });
  const FADE = .8;
  return { duration: tl.dur, sfx: sfx.sort((a, b) => a[0] - b[0]), shots: shots.map(({ name, t0, t1, map }) => ({ name, t0, t1, map: !!map })), cues: {}, vo: 'data/romepersia/vo_full.mp3', clean: { lead: .5, voice_end: 331.75 },
    render(t) {
      let i = shots.findIndex(s => t < s.t1 - 1e-6); if (i < 0) i = shots.length - 1; const s = shots[i], u = t - s.t0, k = clamp(u / (s.t1 - s.t0));
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]); ctx.lineJoin = ctx.lineCap = 'round'; ctx.textBaseline = 'alphabetic';
      if (s.map) D[s.name](t); else s.draw(t, u, k);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const f = clamp((t - tl.dur + FADE) / FADE); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
    } };
}
