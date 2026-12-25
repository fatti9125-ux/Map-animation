// WHY WAS IT ALMOST IMPOSSIBLE TO ESCAPE THE IRON CURTAIN? The whole film, 14:26. One canvas film: painted people scenes (ic5/ink.js) cut with cartoon-atlas maps
// (ironcurtain_map.js for 0:00-2:09, ic5/maps5.js to 5:09, ic5/maps6.js after that; people scenes: ink.js, ink6.js, ink7.js). Sound: the voice-over and single, clean effects only (scripts/sfx_mix.py). No music, no crowd or wind bed.
import { clamp } from '../src/cartoon.js';
import { create as oldMaps, flag } from './ironcurtain_map.js';
import { loadCast, setPlateScale } from './ic5/kit2d.js';
import { setFlag, keepSets } from './ic5/sets2d.js';
import { scenes } from './ic5/ink.js';
import { maps } from './ic5/maps5.js';
import { scenes6 } from './ic5/ink6.js';
import { scenes7 } from './ic5/ink7.js';
import { maps6 } from './ic5/maps6.js';

const TL = '../data/ironcurtain/timeline6.json';
export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d'), tl = await fetch(TL).then(r => r.json()), base = await oldMaps(canvas, W, H, { timeline: TL });
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), WS = tl.words.map(w => norm(w.w));
  /** time of a phrase; from: search after this time, or a small number n = skip the first n matches */
  const at = (phr, off = 0, from = 0) => { const p = phr.split(/\s+/).map(norm); let skip = Number.isInteger(from) && from < 3 ? from : 0; for (let i = 0; i < WS.length; i++) if ((skip ? true : from < 3 || tl.words[i].t0 >= from - .3) && p.every((q, j) => WS[i + j] === q)) { if (skip) { skip--; continue; } return tl.words[i].t0 + off; } throw new Error('no phrase: ' + phr); };
  const sfx = [], fx = (t, kind, vol = .5, dur) => sfx.push([+Math.max(0, t).toFixed(3), kind, vol, ...(dur ? [dur] : [])]);
  if (W > 2400) { setPlateScale(2); keepSets(8); }   // 4K: sharper painted backdrops, fewer kept in memory
  await loadCast(); setFlag(flag);
  const shots = [], shot = (name, t0, draw) => shots.push({ name, t0, draw }), map = (name, t0) => shots.push({ name, t0, map: 1 });
  const m5 = await maps({ canvas, ctx, W, H, at, fx, base }); map.board = m5.board;
  Object.assign(m5.D, (await maps6({ canvas, ctx, W, H, at, fx, base })).D);
  const A = { g: ctx, at, shot, fx, map, W, H }; A.X = scenes(A); scenes6(A); scenes7(A);
  shots.forEach((s, i) => { s.t1 = i + 1 < shots.length ? shots[i + 1].t0 : tl.dur; if (s.t1 <= s.t0) throw new Error(`shots out of order: ${s.name} ${s.t0} ${s.t1}`); });
  // the older map beats carry their own effects: keep the ones that fall inside a map shot, in the new clean sound names
  const NAME = { tick: 'tickroll', type: 'tickroll', drop: 'pop', rumble: 'boots', bonk: 'thud', rise: 'rise', wipe: 'whoosh', scratch: 'draw' }, VOL = { whoosh: .4, pop: .35, stamp: .5, draw: .45, patter: .4, slide: .35, tickroll: .3 };
  for (const [t, n] of base.sfx) { const s = shots.find(q => t >= q.t0 - .05 && t < q.t1); if (s && s.map && !m5.D[s.name]) { const k = NAME[n] || n; fx(t, k, VOL[k] || .4); } }
  const FADE = .8;
  return { duration: tl.dur, sfx: sfx.sort((a, b) => a[0] - b[0]), shots: shots.map(({ name, t0, t1, map }) => ({ name, t0, t1, map: !!map })), cues: {}, vo: 'data/ironcurtain/vo_full.mp3', clean: { lead: .6 },
    render(t) {
      let i = shots.findIndex(s => t < s.t1 - 1e-6); if (i < 0) i = shots.length - 1; const s = shots[i], u = t - s.t0, k = clamp(u / (s.t1 - s.t0));
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]); ctx.lineJoin = ctx.lineCap = 'round'; ctx.textBaseline = 'alphabetic';
      if (s.map) { if (m5.D[s.name]) m5.D[s.name](t); else base.render(t); } else s.draw(t, u, k);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const f = clamp((t - tl.dur + FADE) / FADE); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
    } };
}
