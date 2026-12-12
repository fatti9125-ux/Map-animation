// Vertical 9:16 shorts cut from the Ottoman episode: a spliced VO (scripts/splice_ranges.py → data/ottoman/<name>.json/.wav)
// drives the episode's own scenes (time-remapped, re-laid out for portrait) plus a hook title and word-timed captions.
// Each short is a complete story: it starts on its own setup and ends on its own payoff (no "to be continued").
import { setMapStyle, clamp, COL, STYLE } from '../../src/atlas.js';
import * as FULL from '../ottoman_full.js';

const XF = 0.35; // cross-dissolve at each splice

export function makeShort({ name, title, duration, zoom = 1.45, dy = -40, hz = 0.88, zoomAt = null }) {
  return async function create(canvas, W, H) {
    setMapStyle('sat'); STYLE.fill = 1.25; STYLE.grow = 2.6; // territories a little lighter: tall frames show much more of them
    const ctx = canvas.getContext('2d');
    const cut = await (await fetch(`../data/ottoman/${name}.json`)).json();
    const U = (W / 1920) * zoom;
    const ep = await FULL.create(canvas, W, H, { U, zoom, dy: dy * (W / 1080), hz, cardY: 330 * (W / 1080), zoomAt });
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

    // captions: 1–4 words per line, broken at punctuation
    const words = [];
    cut.words.forEach((w) => { const s = w[2].trim(); if (/^[.,]\d/.test(s) && words.length) { const p = words[words.length - 1]; p[1] = w[1]; p[2] += s.replace(/^,/, ','); } else words.push([w[0], w[1], s]); });
    // phrases end at punctuation or a pause; each phrase is split into even chunks of <= 3 words / ~18 chars
    const lines = [], phrases = []; let cur = [];
    words.forEach((w, i) => { cur.push(w); const nx = words[i + 1]; if (!nx || /[.,?!;:]$/.test(w[2]) || nx[0] - w[1] > 0.35) { phrases.push(cur); cur = []; } });
    phrases.forEach((ph) => {
      const chars = ph.map((x) => x[2]).join(' ').length, n = Math.max(Math.ceil(ph.length / 3), Math.ceil(chars / 19));
      for (let k = 0; k < n; k++) { const a = Math.round((k * ph.length) / n), b = Math.round(((k + 1) * ph.length) / n); if (b > a) { const c = ph.slice(a, b); lines.push([c[0][0], c[c.length - 1][1], c.map((x) => x[2]).join(' ')]); } }
    });
    lines.forEach((l, i) => { const nx = lines[i + 1]; l[1] = nx ? Math.min(nx[0], l[1] + 0.5) : l[1] + 0.8; });

    const off = document.createElement('canvas'); off.width = W; off.height = H; const octx = off.getContext('2d');
    const S = W / 1080;

    function caption(t) {
      const l = lines.find((x) => t >= x[0] && t < x[1]); if (!l) return;
      const u = clamp((t - l[0]) / 0.1), y = H * 0.775 + (1 - u) * 8 * S;
      ctx.save(); ctx.globalAlpha = u; ctx.font = `700 ${64 * S}px Roboto`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 10 * S; ctx.strokeStyle = 'rgba(2,14,24,0.85)';
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18 * S; ctx.shadowOffsetY = 4 * S;
      const txt = l[2].replace(/[.,;:]$/, '');
      ctx.strokeText(txt, W / 2, y); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#F4EFE6'; ctx.fillText(txt, W / 2, y);
      ctx.restore();
    }
    function hookTitle(t) {
      const a = clamp((t - 0.1) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      const g = ctx.createLinearGradient(0, 0, 0, 430 * S); g.addColorStop(0, 'rgba(2,18,30,0.78)'); g.addColorStop(0.75, 'rgba(2,18,30,0.35)'); g.addColorStop(1, 'rgba(2,18,30,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, 430 * S);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `900 ${62 * S}px Cinzel`; ctx.letterSpacing = `${2 * S}px`;
      ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 16 * S; ctx.shadowOffsetY = 4 * S; ctx.fillStyle = COL.ivory;
      title.forEach((ln, i) => { ctx.fillStyle = i === title.length - 1 ? '#f3c25a' : COL.ivory; ctx.fillText(ln, W / 2, (150 + i * 78) * S); });
      ctx.shadowColor = 'transparent'; const yb = (150 + title.length * 78 - 22) * S;
      ctx.strokeStyle = COL.teal; ctx.lineWidth = 3 * S; ctx.beginPath(); ctx.moveTo(W / 2 - 150 * S, yb); ctx.lineTo(W / 2 + 150 * S, yb); ctx.stroke();
      ctx.fillStyle = COL.teal; ctx.beginPath(); ctx.moveTo(W / 2, yb - 9 * S); ctx.lineTo(W / 2 + 9 * S, yb); ctx.lineTo(W / 2, yb + 9 * S); ctx.lineTo(W / 2 - 9 * S, yb); ctx.fill();
      ctx.restore();
    }

    function render(t) {
      const i = pieceAt(t), u = i > 0 ? clamp((t - P[i][0]) / XF) : 1;
      if (u < 1) { ep.render(P[i - 1][2]); octx.drawImage(canvas, 0, 0); }
      ep.render(epT(t));
      if (u < 1) { ctx.save(); ctx.globalAlpha = 1 - u; ctx.drawImage(off, 0, 0); ctx.restore(); }
      hookTitle(t);
      caption(t);
    }
    return { render, duration, sfx, silence: 9999, music: true, vo: `data/ottoman/${name}.wav`, cues: {}, shots: [] };
  };
}
