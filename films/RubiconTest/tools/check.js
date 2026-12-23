// Looks at the whole film and writes check/report.txt, check/sheet_1.jpg ... (one picture per shot) and data/shots.json (shot names and times, for sound.json).
//   node tools/check.js                  everything
//   node tools/check.js at 12.5 13 13.5  just these moments, on check/at.jpg (to study one move closely)
//   node tools/check.js shot "He counts" six moments of one shot, on check/at.jpg
'use strict';
const fs = require('fs'), path = require('path'); process.chdir(path.resolve(__dirname, '..'));
const { openFilm } = require('./browser.js'), [mode, ...rest] = process.argv.slice(2);
const save = (f, url) => { fs.mkdirSync('check', { recursive: true }); fs.writeFileSync('check/' + f, Buffer.from(url.split(',')[1], 'base64')); };
(async () => {
  const { br, p, errors, fail } = await openFilm();
  if (fail) { console.error('THE FILM DOES NOT START\n' + fail + (errors.length ? '\n' + [...new Set(errors)].slice(0, 6).join('\n') : '')); await br.close(); process.exit(1); }
  const sheet = (list, cols, w) => p.evaluate((list, cols, w) => { const h = Math.round(w * 9 / 16), pad = 26, c = document.createElement('canvas'), x = c.getContext('2d'), src = document.getElementById('c'); c.width = cols * w; c.height = Math.ceil(list.length / cols) * (h + pad); x.fillStyle = '#17131c'; x.fillRect(0, 0, c.width, c.height); x.font = '15px sans-serif'; x.fillStyle = '#f3e7cd'; list.forEach(([t, s], i) => { window.renderOut(t); const X = i % cols * w, Y = Math.floor(i / cols) * (h + pad); x.drawImage(src, X + 1, Y + pad, w - 2, h - 2); x.fillText(s.slice(0, Math.floor(w / 8.2)), X + 6, Y + 18); }); return c.toDataURL('image/jpeg', .86); }, list, cols, w);
  const S = await p.evaluate(() => window.VH_SCENES), clock = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
  if (mode === 'at' || mode === 'shot') {
    let ts = rest.map(Number); if (mode === 'shot') { const s = S.find(q => q.name.slice(4).toLowerCase() === rest.join(' ').toLowerCase()); if (!s) { console.error('no such shot. Shots: ' + S.map(q => q.name.slice(4)).join(', ')); await br.close(); process.exit(1); } ts = [.02, .2, .4, .6, .8, .98].map(k => s.t0 + k * (s.t1 - s.t0)); }
    save('at.jpg', await sheet(ts.map(t => [t, clock(t)]), Math.min(3, ts.length), 640)); console.log('check/at.jpg'); await br.close(); return;
  }
  fs.mkdirSync('data', { recursive: true }); fs.writeFileSync('data/shots.json', JSON.stringify(S.map(s => ({ name: s.name.slice(4), t0: +s.t0.toFixed(3), t1: +s.t1.toFixed(3) })), null, 1));
  const TL = await p.evaluate(() => ({ dur: FX.DUR, lines: FX.TL.lines.map(l => ({ n: l.n, who: l.who, t0: l.t0, t1: l.t1, key: l.env ? CAST.speaks[l.who] || null : undefined })) })), bad = [], look = [];
  // ---- shot by shot: people, lettering, light and sudden jumps
  await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 96; c.height = 54; const x = c.getContext('2d', { willReadFrequently: true }), src = document.getElementById('c'); window.__small = () => { x.drawImage(src, 0, 0, 96, 54); const d = x.getImageData(0, 0, 96, 54).data, o = new Float32Array(5184); for (let i = 0; i < 5184; i++) o[i] = .3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2]; return o; }; });
  const seen = {}, cost = []; let frames = 0;
  for (const s of S) {
    const L = s.t1 - s.t0, nm = `${clock(s.t0)} "${s.name.slice(4)}"`, n = Math.max(3, Math.min(24, Math.ceil(L * 3)));
    if (L > 9) look.push(`${nm} lasts ${L.toFixed(1)} s. Put a cut inside it, or be sure enough happens in it`); if (L < .7) look.push(`${nm} lasts only ${L.toFixed(2)} s`);
    const r = await p.evaluate((a, L, n) => { const out = [], T0 = performance.now(); for (let i = 0; i < n; i++) { const t = a + (i + .5) / n * L; window.AUDIT = []; window.TEXTS = []; window.renderOut(t); const A = window.AUDIT, X = window.TEXTS, f = window.__small(); window.AUDIT = window.TEXTS = null; window.renderOut(Math.min(t + 1 / 30, a + L - .001)); const h = window.__small(); let d = 0, m = 0; for (let q = 0; q < f.length; q++) { d += Math.abs(f[q] - h[q]); m += f[q]; } out.push({ t, A: A.map(q => ({ ...q, v: q.v.slice(0, 400), px: q.px.slice(0, 400), face: q.face.slice(0, 400) })), X, d: d / f.length, m: m / f.length }); } return { out, ms: performance.now() - T0 }; }, s.t0, L, n);
    frames += n * 2; cost.push([r.ms / n / 2, nm]); const who = {}, words = {}, faces = {}, med = [...r.out.map(q => q.d)].sort((a, b) => a - b)[n >> 1];
    for (const f of r.out) {
      if (f.d > Math.max(7, med * 6) && f.t > .7 && f.t < TL.dur - 1.7) look.push(`${nm} jumps at ${clock(f.t)}: something moves in a single frame`);
      if (f.m < 9 && f.t > .8 && f.t < TL.dur - 1.6) bad.push(`${nm} is almost black at ${clock(f.t)}`);
      for (const q of f.A) { const w = who[q.who] = who[q.who] || { n: 0, walkStill: 0, slide: 0, back: 0, figs: 0, moves: q.moves, fine: q.fine, crowd: q.crowd, on: 0 }; w.n++; q.v.forEach((v, i) => { const [x0, y0, x1, y1, z] = q.px[i], on = z < 1 && x0 > -40 && x0 < 1960 && y0 > -100 && y0 < 1200; if (!on) return; w.on++; w.figs++; if (q.moves && v < .15) w.walkStill++; if (!q.moves && v > .5 && v < 60) w.slide++; const dx = (x1 - x0) / .08; if (q.moves && v > .3 && v < 60 && Math.abs(dx) > 60 && Math.sign(dx) !== q.face[i]) w.back++; }); }
      for (const q of f.A) if (q.hd && q.hd[2] < 1) for (const w of f.X) if (q.hd[0] > w.x - 10 && q.hd[0] < w.x + w.w + 10 && q.hd[1] > w.y - 20 && q.hd[1] < w.y + w.h + 20) faces[q.who] = w.txt;
      for (const q of f.X) { const w = words[q.txt] = words[q.txt] || { n: 0 }; w.n++; if (q.x < 24 || q.y < 16 || q.x + q.w > 1896 || q.y + q.h > 1064) w.out = 1; for (const o of f.X) if (o !== q && o.txt < q.txt && q.x < o.x + o.w && o.x < q.x + q.w && q.y < o.y + o.h && o.y < q.y + q.h) w.over = o.txt; }
    }
    for (const [k, w] of Object.entries(who)) { if (!w.figs) { look.push(`${nm}: ${k} is placed but never in the picture`); continue; } if (w.walkStill / w.figs > .3) bad.push(`${nm}: ${k} walks or runs on the spot. Move them, or use a standing pose`); if (w.slide / w.figs > .15 && !w.fine) bad.push(`${nm}: ${k} slides along in a standing pose. Use a walking pose, or stop them`); if (w.back / w.figs > .1) bad.push(`${nm}: ${k} moves backwards (faces away from where they go)`); }
    for (const [k, w] of Object.entries(words)) { const up = w.n / n * L, needs = .5 + .25 * k.split(/\s+/).length; if (w.out) bad.push(`${nm}: "${k}" runs out of the picture`); if (w.over) bad.push(`${nm}: "${k}" covers "${w.over}"`); if (up + .35 < needs) look.push(`${nm}: "${k}" is up for about ${up.toFixed(1)} s, too short to read`); }
    for (const [k, w] of Object.entries(faces)) look.push(`${nm}: "${w}" seems to cover the face of ${k}`);
    seen[s.name] = who;
  }
  // ---- a person who speaks should be seen, with the right mouth
  for (const l of TL.lines) if (l.key !== undefined) { if (l.key === null) { bad.push(`line ${l.n}: cast.js does not say who ${l.who} is (speaks: { ${l.who}: '...' })`); continue; } const m = (l.t0 + l.t1) / 2, s = S.find(q => q.t0 <= m && m < q.t1), w = s && seen[s.name][l.key]; if (!w || !w.on) look.push(`${clock(l.t0)} ${l.who} speaks (line ${l.n}) but is not in the picture`); }
  // ---- the same time must always give the same picture
  const ts = Array.from({ length: 10 }, (_, i) => (i + .37) / 10 * TL.dur), print = o => p.evaluate(o => o.map(t => { window.renderOut(t); const d = FX.g.getImageData(0, 0, 1920, 1080).data; let h = 7; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] * 65536 + d[i + 1] * 256 + d[i + 2]) | 0; return [t, h]; }), o), A = new Map(await print(ts)), B = new Map(await print([...ts].reverse()));
  for (const t of ts) if (A.get(t) !== B.get(t)) bad.push(`${clock(t)} looks different the second time it is drawn. Look for Math.random, Date, or a set changed in one shot and never put back`);
  // ---- pictures of every shot
  const per = 30; for (let i = 0; i * per < S.length; i++) save(`sheet_${i + 1}.jpg`, await sheet(S.slice(i * per, (i + 1) * per).map(s => [s.t0 + (s.t1 - s.t0) * .6, `${clock(s.t0)} ${s.name.slice(4)}`]), 4, 480));
  const mix = fs.existsSync('data/mix.json') ? JSON.parse(fs.readFileSync('data/mix.json')) : null; if (!mix) look.push('no sound yet: run python3 tools/mix.py'); else if (Math.abs(mix.dur - TL.dur) > .02) bad.push('audio/mix.wav is older than the timeline: run python3 tools/mix.py again');
  if (errors.length) bad.push(...[...new Set(errors)].slice(0, 8).map(e => 'browser error: ' + e)); cost.sort((a, b) => b[0] - a[0]);
  const text = [`${S.length} shots, ${clock(TL.dur)}, ${(TL.dur / S.length).toFixed(1)} s per shot on average. ${frames} frames looked at; slowest ${cost[0][0].toFixed(0)} ms a frame (${cost[0][1]})`, '', bad.length ? `TO FIX (${bad.length})` : 'TO FIX: nothing found', ...bad.map(x => '  - ' + x), '', look.length ? `LOOK AT THESE (${look.length}), they may be meant` : 'LOOK AT THESE: nothing', ...look.map(x => '  - ' + x), '', 'This finds mechanical faults only. Now open check/sheet_*.jpg and judge every picture: is the subject clear, do people face the right way, does it show what is being said?'].join('\n');
  fs.writeFileSync('check/report.txt', text + '\n'); console.log(text); await br.close(); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e.stack || e); process.exit(1); });
