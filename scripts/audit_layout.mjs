// Layout audit: render frames headless with the atlas BOX hook on and report overlapping text / elements over time.
//   node scripts/audit_layout.mjs . <sample> <from> <to> <step> [W] [H] > report   (atlas.js samples; BOX hook)
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [ROOT_, sample, A, B, STEP, WW, HH] = process.argv.slice(2);
const ROOT = path.resolve(ROOT_); const { chromium } = createRequire(path.join(ROOT, 'scripts/render.mjs'))('playwright');
const W = +(WW || 960), H = +(HH || 540), U = H / 1080;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.wav': 'audio/wav' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/engine/index.html?sample=${sample}&w=${W}&h=${H}`;
const browser = await chromium.launch({ args: ['--disable-web-security'] });
const NP = 3, times = []; for (let t = +A; t <= +B + 1e-6; t += +STEP) times.push(+t.toFixed(2));
const results = {};
await Promise.all(Array.from({ length: NP }, async (_, w) => {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  await page.goto(url); await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  for (let i = w; i < times.length; i += NP) results[times[i]] = await page.evaluate((tt) => { globalThis.__BOX = []; window.renderFrame(tt); const b = globalThis.__BOX; globalThis.__BOX = null; return b; }, times[i]);
  await page.close();
}));
await browser.close(); server.close();
console.error("frames", Object.keys(results).length, "boxes@first", (results[times[0]]||[]).length, "boxes@mid", (results[times[Math.floor(times.length/2)]]||[]).length);
const area = (b) => Math.max(0, b[3] - b[1]) * Math.max(0, b[4] - b[2]);
const inter = (a, b, m = 0) => Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]) - 2 * m) * Math.max(0, Math.min(a[4], b[4]) - Math.max(a[2], b[2]) - 2 * m);
const own = (a, b) => { const n1 = a[5], n2 = b[5]; if (n1 === n2) return true; if ((n1.startsWith('badge') && n2.startsWith('diamond')) || (n2.startsWith('badge') && n1.startsWith('diamond'))) return true; return (n1.startsWith('diamond ') && n1.slice(8) === n2) || (n2.startsWith('diamond ') && n2.slice(8) === n1) || (n1.startsWith('card ') && n2.startsWith('card ')); };
const hits = {};
times.forEach((t) => { const L = results[t] || []; const off = [];
  L.forEach((b) => { if (b[3] < 0 || b[4] < 0 || b[1] > W || b[2] > H) return; if (b[0] === 'text' && (b[1] < -2 || b[3] > W + 2 || b[2] < -2 || b[4] > H + 2)) off.push(b); });
  off.forEach((b) => { const k = `OFFSCREEN | ${b[5]}`; (hits[k] ||= []).push(t); });
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (own(a, b)) continue;
    let typ = null;
    if (a[0] === 'text' && b[0] === 'text') { if (inter(a, b, 1.5 * U * 2) > 0) typ = 'TEXT/TEXT'; }
    else if (a[0] === 'text' || b[0] === 'text') { const tx = a[0] === 'text' ? a : b; if (inter(a, b) > 0.12 * area(tx)) typ = 'TEXT/EL'; }
    else if (inter(a, b) > 0.2 * Math.min(area(a), area(b))) typ = 'EL/EL';
    if (typ) { const k = `${typ} | ${a[5]}  <>  ${b[5]}`; (hits[k] ||= []).push(t); } } });
const out = Object.entries(hits).map(([k, ts]) => { const rs = []; ts.forEach((t) => { const r = rs[rs.length - 1]; if (r && t - r[1] <= +STEP * 1.5) r[1] = t; else rs.push([t, t]); }); return [k, rs]; });
out.sort((a, b) => a[1][0][0] - b[1][0][0]);
out.forEach(([k, rs]) => console.log(rs.map(([a, b]) => a === b ? `${a}` : `${a}-${b}`).join(',').padEnd(28), k));
