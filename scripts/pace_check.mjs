// Pace check: find stretches where nothing new happens on screen for longer than MAX seconds.
//   node scripts/pace_check.mjs . <sample> <from> <to> [step=0.5] [max=3] > report
// An "event" between two samples = an element appears or disappears (atlas BOX hook names) or the picture changes
// clearly (mean abs difference of a 64x36 grey thumbnail above a threshold: camera moves, arrows drawing on, cuts).
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [ROOT_, sample, A, B, STEP_, MAX_] = process.argv.slice(2);
const STEP = +(STEP_ || 0.5), MAX = +(MAX_ || 3);
const ROOT = path.resolve(ROOT_); const { chromium } = createRequire(path.join(ROOT, 'scripts/render.mjs'))('playwright');
const W = +(process.env.PW || 480), H = +(process.env.PH || 270);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wav': 'audio/wav' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/engine/index.html?sample=${sample}&w=${W}&h=${H}`;
const browser = await chromium.launch({ args: ['--disable-web-security'] });
const times = []; for (let t = +A; t <= +B + 1e-6; t += STEP) times.push(+t.toFixed(2));
const NP = 3, res = {};
await Promise.all(Array.from({ length: NP }, async (_, w) => {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  await page.goto(url); await page.waitForFunction(() => window.READY === true, null, { timeout: 180000 });
  const chunk = Math.ceil(times.length / NP), mine = times.slice(w * chunk, (w + 1) * chunk);
  for (const t of mine) res[t] = await page.evaluate((tt) => {
    globalThis.__BOX = []; window.renderFrame(tt); const b = globalThis.__BOX; globalThis.__BOX = null;
    const cv = document.querySelector('canvas'), c = document.createElement('canvas'); c.width = 64; c.height = 36; const g = c.getContext('2d'); g.drawImage(cv, 0, 0, 64, 36);
    const d = g.getImageData(0, 0, 64, 36).data, px = []; for (let i = 0; i < d.length; i += 4) px.push((d[i] + d[i + 1] + d[i + 2]) / 3);
    return { names: [...new Set(b.map((x) => x[5]))], px };
  }, t);
  await page.close();
}));
await browser.close(); server.close();
const ev = [times[0]], why = {};
for (let i = 1; i < times.length; i++) {
  const a = res[times[i - 1]], b = res[times[i]]; if (!a || !b) continue;
  const sa = new Set(a.names), sb = new Set(b.names), add = b.names.filter((n) => !sa.has(n)), rem = a.names.filter((n) => !sb.has(n));
  let d = 0; for (let k = 0; k < a.px.length; k++) d += Math.abs(a.px[k] - b.px[k]); d /= a.px.length;
  if (add.length || rem.length || d > 1.6) { ev.push(times[i]); why[times[i]] = add.length ? '+' + add[0] : rem.length ? '-' + rem[0] : `diff ${d.toFixed(1)}`; }
}
ev.push(times[times.length - 1]);
let bad = 0;
for (let i = 1; i < ev.length; i++) { const g = ev[i] - ev[i - 1]; if (g > MAX + 1e-6) { bad++; console.log(`STATIC ${ev[i - 1].toFixed(1)}-${ev[i].toFixed(1)}  (${g.toFixed(1)} s)  next: ${why[ev[i]] || 'end'}`); } }
console.log(`events ${ev.length - 2}, static gaps > ${MAX}s: ${bad}`);
