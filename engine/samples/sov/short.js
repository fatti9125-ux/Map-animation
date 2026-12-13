// Vertical 9:16 shorts cut from the Soviet episode: a spliced VO (scripts/splice_ranges.py → data/soviet/<name>.json/.wav)
// drives the episode's own scenes (time-remapped, re-laid out for portrait) plus a hook title and word-timed captions.
// Each short is a complete story: it starts on its own setup and ends on its own payoff (no "to be continued").
import { clamp } from '../../src/atlas.js';
import * as FULL from '../soviet_full.js';

const XF = 0.35; // cross-dissolve at each splice
const GOLD = '#f2c14e';
// transcription fixes for the captions (the VO says these names; whisper spells them phonetically)
const FIX = { Kimky: 'Khimki', 'Kimky.': 'Khimki.', Kalak: 'Kalach', 'Kalak.': 'Kalach.', Nieper: 'Dnieper', 'Nieper.': 'Dnieper.' };

export function makeShort({ name, title, duration, zoom = 1.45, dy = -40, camAt = null }) {
  return async function create(canvas, W, H) {
    const ctx = canvas.getContext('2d');
    const cut = await (await fetch(`../data/soviet/${name}.json`)).json();
    const S = W / 1080, U = (W / 1920) * zoom;
    const ep = await FULL.create(canvas, W, H, { U, zoom, dy: dy * S, cardY: 266 * S, camAt });
    const P = cut.pieces; // [shortStart, epStart, epEnd]
    const pieceAt = (t) => { let i = 0; while (i + 1 < P.length && t >= P[i + 1][0]) i++; return i; };
    const epT = (t) => { const i = pieceAt(t), [s, a, b] = P[i]; return Math.min(b, a + Math.max(0, t - s)); };

    // sfx: the episode's own hits inside each piece, shifted; a whoosh on every splice
    const sfx = [];
    P.forEach(([s, a, b], i) => {
      ep.sfx.forEach((e) => { if (e[0] >= a && e[0] < b - 0.1) sfx.push([+(s + e[0] - a).toFixed(2), ...e.slice(1)]); });
      if (i > 0) sfx.push([+(s - 0.15).toFixed(2), 'whoosh', 1.0, 0.45]);
    });
    sfx.sort((x, y) => x[0] - y[0]);

    // caption words: numbers re-joined ("3 .77" → "3.77"), names fixed, the first word of each piece capitalised
    const words = [];
    cut.words.forEach((w) => {
      let s = w[2].trim(); s = FIX[s] || s;
      if (/^[.,]\d/.test(s) && words.length) { const p = words[words.length - 1]; p[1] = w[1]; p[2] += s; return; }
      if (P.some((p) => Math.abs(p[0] - w[0]) < 0.12)) s = s[0].toUpperCase() + s.slice(1);
      words.push([w[0], w[1], s]);
    });
    // phrases end at punctuation or a pause; each phrase is split into even chunks of <= 3 words / ~19 chars
    const lines = [], phrases = []; let cur = [];
    words.forEach((w, i) => { cur.push(w); const nx = words[i + 1]; if (!nx || /[.,?!;:]$/.test(w[2]) || nx[0] - w[1] > 0.35) { phrases.push(cur); cur = []; } });
    phrases.forEach((ph) => {
      const chars = ph.map((x) => x[2]).join(' ').length, n = Math.max(Math.ceil(ph.length / 3), Math.ceil(chars / 19));
      for (let k = 0; k < n; k++) { const a = Math.round((k * ph.length) / n), b = Math.round(((k + 1) * ph.length) / n); if (b > a) { const c = ph.slice(a, b); lines.push([c[0][0], c[c.length - 1][1], c.map((x) => x[2]).join(' ')]); } }
    });
    lines.forEach((l, i) => { const nx = lines[i + 1]; l[1] = nx ? Math.min(nx[0], l[1] + 0.5) : l[1] + 0.8; });

    const off = document.createElement('canvas'); off.width = W; off.height = H; const octx = off.getContext('2d');

    function caption(t) {
      const l = lines.find((x) => t >= x[0] && t < x[1]); if (!l) return;
      const u = clamp((t - l[0]) / 0.1), y = H * 0.775 + (1 - u) * 8 * S;
      ctx.save(); ctx.globalAlpha = u; ctx.font = `700 ${64 * S}px Roboto`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 10 * S; ctx.strokeStyle = 'rgba(8,10,14,0.88)';
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18 * S; ctx.shadowOffsetY = 4 * S;
      const txt = l[2].replace(/[.,;:]$/, '');
      ctx.strokeText(txt, W / 2, y); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#F4EFE6'; ctx.fillText(txt, W / 2, y);
      ctx.restore();
    }
    // hook title in the episode's own type: Montserrat 900 italic, white, last line gold, a red bar under it
    function hookTitle(t) {
      const a = clamp((t - 0.1) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      const g = ctx.createLinearGradient(0, 0, 0, 440 * S); g.addColorStop(0, 'rgba(8,10,14,0.88)'); g.addColorStop(0.6, 'rgba(8,10,14,0.62)'); g.addColorStop(1, 'rgba(8,10,14,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, 440 * S);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `italic 900 ${64 * S}px Montserrat`;
      ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 16 * S; ctx.shadowOffsetY = 4 * S;
      title.forEach((ln, i) => { ctx.fillStyle = i === title.length - 1 ? GOLD : '#fff'; ctx.fillText(ln.toUpperCase(), W / 2, (118 + i * 76) * S); });
      ctx.shadowColor = 'transparent'; const yb = (118 + title.length * 76 - 30) * S;
      ctx.fillStyle = '#d0392f'; ctx.fillRect(W / 2 - 120 * S, yb - 3 * S, 240 * S, 6 * S);
      ctx.restore();
    }

    function render(t) {
      const i = pieceAt(t), u = i > 0 ? clamp((t - P[i][0]) / XF) : 1;
      if (u < 1) { ep.render(P[i - 1][2]); octx.drawImage(canvas, 0, 0); }
      ep.render(epT(t));
      if (u < 1) { ctx.save(); ctx.globalAlpha = 1 - u; ctx.drawImage(off, 0, 0); ctx.restore(); }
      hookTitle(t);
      caption(t);
      const fo = clamp((t - (duration - 0.9)) / 0.8); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
    }
    return { render, duration, sfx, silence: 9999, music: true, vo: `data/soviet/${name}.wav`, cues: {}, shots: [] };
  };
}
