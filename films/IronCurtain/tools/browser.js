// Opens the film in a hidden Chrome or Edge. Used by check.js.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { pathToFileURL } = require('url');
const need = n => { for (const b of [path.resolve('.'), process.env.VIDEOHUB_DIR].filter(Boolean)) try { return require(require.resolve(n, { paths: [b] })); } catch (e) { } console.error(`${n} is missing: run "npm install" in the film folder.`); process.exit(2); };
function findBrowser() {
  const home = os.homedir(), c = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', path.join(home, 'AppData/Local/Google/Chrome/Application/chrome.exe'), 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].filter(Boolean);
  for (const d of (process.env.PATH || '').split(path.delimiter)) for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) c.push(path.join(d, n));
  return c.find(f => { try { return fs.statSync(f).isFile(); } catch (e) { return false; } });
}
async function openFilm() {
  const exe = findBrowser(); if (!exe) { console.error('No Chrome, Edge or Chromium found. Install one, or set CHROME to its program file.'); process.exit(2); }
  const br = await need('puppeteer-core').launch({ executablePath: exe, headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars', '--mute-audio', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), ...(process.platform === 'linux' && process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : [])] });
  const p = await br.newPage(), errors = []; p.on('pageerror', e => errors.push(String(e.message || e))); p.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) errors.push(m.text()); });
  await p.setViewport({ width: 1920, height: 1080 }); await p.goto(pathToFileURL(path.resolve('index.html')).href);
  try { await p.waitForFunction('window.READY === true || !!window.FAIL', { timeout: 600000 }); } catch (e) { errors.push('the film did not finish loading'); }
  return { br, p, errors, fail: await p.evaluate(() => window.FAIL || (window.READY ? null : 'the film never became ready')) };
}
module.exports = { openFilm, findBrowser, need };
