// Print cues a sample could not find in the VO word timings: node scripts/check_cues.mjs <sample>
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve('.'); const { chromium } = createRequire(path.join(ROOT, 'scripts/render.mjs'))('playwright');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--disable-web-security'] });
const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
await page.goto(`http://127.0.0.1:${server.address().port}/engine/index.html?sample=${process.argv[2]}&w=320&h=180`);
await page.waitForFunction(() => window.READY === true, null, { timeout: 180000 });
console.log(JSON.stringify(await page.evaluate(() => window.SCENE.missing || [])));
await browser.close(); server.close();
