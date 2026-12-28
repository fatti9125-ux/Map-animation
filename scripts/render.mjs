// Render a sample to MP4 (or a few PNG stills) by driving the canvas engine in headless Chromium.
//   node scripts/render.mjs --sample lesotho --out out/lesotho.mp4 [--w 1920 --h 1080] [--workers 4]
//   node scripts/render.mjs --sample lesotho --stills 1,5,9.5 --outdir out/stills
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith('--')) acc.push([a.slice(2), arr[i + 1] && !arr[i + 1].startsWith('--') ? arr[i + 1] : true]);
  return acc;
}, []));
const W = +(args.w || 1920), H = +(args.h || 1080), FPS = 30;
const sample = args.sample || 'lesotho';

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/engine/index.html?sample=${sample}&w=${W}&h=${H}`;

const browser = await chromium.launch({ args: ['--disable-web-security'] });
async function openPage() {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on('pageerror', (e) => { console.error('pageerror:', e.message); if (!page.ready) process.exit(1); });
  page.on('console', (m) => { if (m.type() === 'error') console.error('console:', m.text()); });
  await page.goto(url);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 }); page.ready = 1;
  return page;
}

if (args.cues) {
  const page = await openPage();
  const T = await page.evaluate(() => ({ cues: window.SCENE.cues, shots: window.SCENE.shots }));
  console.log(JSON.stringify(T.shots)); console.log(Object.entries(T.cues).map(([k, v]) => `${k}=${(+v).toFixed(2)}`).join('  '));
} else if (args.dry) { // draw every frame without saving it: finds a frame that throws before a long render does
  const probe = await openPage(), total = Math.round((await probe.evaluate(() => window.SCENE.duration)) * FPS); await probe.close();
  const bad = (await Promise.all(Array.from({ length: 4 }, async (_, w) => { const page = await openPage(); return page.evaluate(async ([w, n, fps]) => { const e = [], a = Math.floor(n * w / 4), b = Math.floor(n * (w + 1) / 4), x = document.getElementById('c').getContext('2d'); for (let f = a; f < b; f++) { try { window.SCENE.render(f / fps); } catch (q) { e.push([+(f / fps).toFixed(2), String(q.stack || q).split('\n').slice(0, 2).join(' ')]); } if (f % 20 === 0) { x.getImageData(0, 0, 1, 1); await new Promise((r) => setTimeout(r)); } } return e; }, [w, total, FPS]); }))).flat();
  console.log(`${total} frames, ${bad.length} with an error`); const seen = new Set(); for (const [t, m] of bad) if (!seen.has(m)) { seen.add(m); console.log(t, m); }
} else if (args.stills) {
  const outdir = path.resolve(args.outdir || 'out/stills');
  fs.mkdirSync(outdir, { recursive: true });
  const page = await openPage();
  for (const t of String(args.stills).split(',').map(Number)) {
    const png = !!args.png; // --png: lossless stills (thumbnails)
    const data = await page.evaluate(([tt, p]) => { if (!p) return window.grab(tt, 0.9); window.renderFrame(tt); return document.getElementById('c').toDataURL('image/png'); }, [t, png]);
    fs.writeFileSync(path.join(outdir, `t${t.toFixed(2)}.${png ? 'png' : 'jpg'}`), Buffer.from(data.split(',')[1], 'base64'));
  }
  console.log('stills ->', outdir);
} else {
  const out = path.resolve(args.out || `out/${sample}.mp4`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const probe = await openPage();
  const meta = await probe.evaluate(() => ({ duration: window.SCENE.duration, sfx: window.SCENE.sfx, silence: window.SCENE.silence, music: window.SCENE.music, vo: window.SCENE.vo, clean: window.SCENE.clean }));
  await probe.close();
  fs.writeFileSync(out.replace(/\.mp4$/, '.sfx.json'), JSON.stringify(meta));
  const total = Math.round(meta.duration * FPS);
  // optional --from/--to (seconds): render only that range (for patching a finished render)
  const F0 = args.from ? Math.round(+args.from * FPS) : 0, F1 = args.to ? Math.min(total, Math.round(+args.to * FPS)) : total;
  const workers = +(args.workers || 4);
  const per = Math.ceil((F1 - F0) / workers);
  const parts = [];
  const t0 = Date.now();
  await Promise.all(Array.from({ length: workers }, async (_, w) => {
    const from = F0 + w * per, to = Math.min(F1, from + per);
    if (from >= to) return;
    const part = out.replace(/\.mp4$/, `.part${w}.mp4`);
    parts[w] = part;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', part], { stdio: ['pipe', 'inherit', 'inherit'] });
    const page = await openPage();
    for (let f = from; f < to; f++) {
      const data = await page.evaluate((tt) => window.grab(tt, 0.94), f / FPS);
      if (!ff.stdin.write(Buffer.from(data.split(',')[1], 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
      if (w === 0 && f % 60 === 0) console.log(`frame ${f}/${to} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    }
    ff.stdin.end();
    await new Promise((r) => ff.on('close', r));
    await page.close();
  }));
  const list = out.replace(/\.mp4$/, '.parts.txt');
  fs.writeFileSync(list, parts.filter(Boolean).map((p) => `file '${p}'`).join('\n'));
  await new Promise((r) => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out.replace(/\.mp4$/, '.silent.mp4')], { stdio: 'inherit' }).on('close', r));
  parts.filter(Boolean).forEach((p) => fs.unlinkSync(p)); fs.unlinkSync(list);
  console.log(`video -> ${out.replace(/\.mp4$/, '.silent.mp4')} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close();
server.close();
