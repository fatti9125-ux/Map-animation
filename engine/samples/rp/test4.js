// model sheet of the later cast (page 0-3) and riders (4-5); pages 6+: the sets of sets3.js
import * as K from './kit.js';
import * as S from './sets.js';
export async function create(canvas, W, H) { const g = canvas.getContext('2d'); await K.loadRP(); const m = {}; (await import('./cast2.js')).addCast2(m); const N = Object.keys(m), R = N.filter(n => m[n].horse); let ST = []; try { ST = (await import('./sets3.js')).NAMES; } catch (e) { void e; }
  return { duration: 400, sfx: [], shots: [], render(t) { const n = Math.floor(t), u = H / 1080; K.setZoom(u); g.setTransform(u, 0, 0, u, 0, 0); K.clock(t, .1); g.font = '26px Roboto'; g.textAlign = 'center'; if (n >= 10) { const s = ST[n - 10]; if (s) K.put(g, S.set(...s.split(':'))); g.fillStyle = '#000'; g.fillText(s, 960, 1060); return; }
    K.put(g, S.set('plain')); g.fillStyle = '#000'; if (n < 6) for (let i = 0; i < 12; i++) { const w = N[n * 12 + i]; if (!w) continue; const x = 170 + (i % 6) * 315, y = i < 6 ? 480 : 1010; K.person(g, w, x, y, 330, { i }); g.fillText(w, x, y + 34); }
    else for (let i = 0; i < 8; i++) { const w = R[(n - 6) * 8 + i]; if (!w) continue; const x = 250 + (i % 4) * 470, y = i < 4 ? 480 : 1010; K.mount(g, w, x, y, 210, { i, do: 'rein' }); g.fillText(w, x, y + 34); } } }; }
