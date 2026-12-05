// "The Anthrax Island" (Vozrozhdeniya) — first 5 minutes, 16:9 long-form, timed to the real voice-over.
// Every cue is looked up from the word-level transcript (data/vo/vozrozhdeniya.json) with at('phrase').
import {
  FPS, clamp, lerp, inv, ease, pop, life, rand, Camera, View, TileLayer, geoPath, regionColor,
  fillRegion, textFx, drawOn, bezierPts, arrowHead, handEllipse, sprite, contactShadow, merc,
  zoomBlur, vignette, paperTexture, drawRelief, blobWipe,
} from '../src/core.js';
import { buildKit, mapFace, stickArms, pegPt, shovel, flagCard, person, starBurst } from '../src/characters.js';
import { routePts, pointAlong, ruler, pin, badge, counter, stamp2, wipeX, wipeLine, neonEdge, wipeFill, nightGrade } from '../src/mograph.js';

export const DURATION = 301.5;
const Y = '#F6EA1E', RED = '#c8283a', SOV = '#b3261e';
const ISLAND = [59.28, 45.13], KANTUBEK = [59.35, 45.22], RANGE = [59.25, 45.04];
const ARALSK = [61.67, 46.8], SVERD = [60.6, 56.84], ARAL_C = [60.0, 45.2];
const TRAIN = [SVERD, [61.4, 55.15], [63.0, 54.0], [63.6, 53.2], [64.0, 51.0], [63.2, 48.8], [62.3, 47.6], ARALSK];
const BARGE = [ARALSK, [60.9, 46.35], [60.1, 45.8], [59.6, 45.4], [59.36, 45.2]];
const SHIP = [[58.75, 44.25], [59.35, 44.62], [59.62, 45.05], [59.75, 45.5], [60.3, 46.05], [61.1, 46.5], [61.6, 46.76]];

function llAlong(list, u) {
  const L = []; let tot = 0;
  for (let i = 1; i < list.length; i++) { const d = Math.hypot(list[i][0] - list[i - 1][0], list[i][1] - list[i - 1][1]); L.push(d); tot += d; }
  let r = tot * Math.max(0, Math.min(1, u));
  for (let i = 1; i < list.length; i++) { if (r <= L[i - 1]) { const k = r / L[i - 1]; return [list[i - 1][0] + (list[i][0] - list[i - 1][0]) * k, list[i - 1][1] + (list[i][1] - list[i - 1][1]) * k]; } r -= L[i - 1]; }
  return list[list.length - 1];
}

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const U = H / 1080;
  const [manifest, geo, vo] = await Promise.all([
    fetch('../data/tiles/manifest.json').then((r) => r.json()),
    fetch('../data/geo/aral.json').then((r) => r.json()),
    fetch('../data/vo/vozrozhdeniya.json').then((r) => r.json()),
  ]);
  const BB = [25, 30, 95, 70];
  const gibs = new TileLayer('gibs', 2, 8, manifest, BB), eox = new TileLayer('eox', 8, 11, manifest, [55, 42, 64, 49]);
  const relief = new TileLayer('relief', 4, 10, manifest, BB);
  await Promise.all([gibs.load('../data/tiles'), eox.load('../data/tiles'), relief.load('../data/tiles')]);
  const kit = await buildKit();
  const paper = paperTexture(W >> 1, H >> 1);
  const satC = document.createElement('canvas'); satC.width = W; satC.height = H;
  const sctx = satC.getContext('2d');

  // ---------------------------------------------------------------- transcript lookup
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const words = vo.words.map(([t, e, w]) => ({ t, e, w: norm(w) }));
  let cursor = 0;
  function at(phrase, fallback) {
    const toks = phrase.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      if (words[i].t < cursor - 0.01) continue;
      let ok = true;
      for (let j = 0; j < toks.length; j++) if (!words[i + j] || words[i + j].w !== toks[j]) { ok = false; break; }
      if (ok) { cursor = words[i].t; return words[i].t; }
    }
    console.warn('cue not found:', phrase); cursor = fallback; return fallback;
  }

  // ---------------------------------------------------------------- cue sheet (word-locked)
  const T = {};
  T.spring = at('In the spring', 0); T.train = at('a train two dozen', 2.5); T.secret = at('in secret', 7);
  T.carrying = at('It was carrying', 8.9); T.anthrax = at('of anthrax', 11.5); T.dest = at('Its destination', 13);
  T.island0 = at('an island in', 14.5); T.remote = at('a place so remote', 17); T.buried = at('stay buried forever', 22.5);
  T.problem = at('There was just one problem', 25); T.leaving = at('The sea was leaving', 27);
  T.tSecret = at('a secret island', 29.5); T.tShip = at('a ship that sailed', 31); T.tDay = at('and the day', 34.2);
  T.archive = at('This is the night archive', 37.5); T.file = at("Tonight's file", 40); T.act1 = at('Act one', 44.5);
  T.y65 = at('65 years ago', 48.5); T.fourth = at('fourth largest', 51); T.km68 = at('68,000', 53.5);
  T.kaz = at('Kazakhstan', 57.5); T.uzb = at('Uzbekistan', 58.8); T.near = at('Near its middle', 61);
  T.hopeful = at('hopeful name', 64.5); T.rebirth = at('it means rebirth', 67.5); T.military = at('The Soviet military', 70.4);
  T.distance = at('Distance', 74); T.water = at('water on every side', 75); T.nobody = at('nobody nearby', 77);
  T.y1936 = at('In the summer of 1936', 79.2); T.redArmy = at('the Red Army', 82); T.bio = at('biological weapons', 85.5);
  T.y1948 = at('In 1948', 88.3); T.lab = at('top-secret laboratory', 89.5); T.y1954 = at('By 1954', 92.5);
  T.code = at('Aralsk-7', 95.5); T.town = at('A whole town', 99); T.kant = at('Kantubek', 102); T.p1500 = at('About 1500', 103);
  T.sci = at('scientists', 105.5); T.sold = at('soldiers', 107); T.fam = at('their families', 108); T.range = at('on the test range', 110);
  T.deadly = at('deadliest', 112.5); T.rule = at('There was one safety rule', 116.5); T.colonel = at('A former Soviet colonel', 118.5);
  T.wind = at('when the wind was blowing south', 122.5); T.away = at('away from where people lived', 125); T.worked = at('The rule worked', 128);
  T.stayed = at('stayed exactly', 131); T.act2 = at('Act 2', 134.3); T.banned = at('Ships were banned', 137.5);
  T.km40 = at('40 kilometers', 140); T.y1971 = at('in the summer of 1971', 143); T.levberg = at('called the', 147);
  T.onboard = at('On board was', 152.4); T.samples = at('collect samples', 155.5); T.twice = at('twice a day', 157.8);
  T.passed = at('At one point', 160); T.km15 = at('15 kilometers from the island', 163.5); T.aug6 = at('On August 6th', 166.2);
  T.fever = at('Fever', 169.7); T.headache = at('headache', 170.6); T.muscles = at('aching muscles', 171.6);
  T.aug11 = at('On August 11th', 174); T.docked = at('the ship docked', 175.5); T.rash = at('Then a rash appeared', 177.9);
  T.smallpox = at('It was smallpox', 180); T.ten = at('Ten people caught it', 181.5); T.three = at('Three of them died', 183.2);
  T.quar = at('Homes were quarantined', 185.4); T.traffic = at('all traffic', 187.5); T.vacc = at('About 50,000 people', 191.5);
  T.weeks = at('in under two weeks', 196); T.secret2 = at('The outbreak stayed secret', 197); T.general = at('Years later', 200.7);
  T.g400 = at('400 grams', 205); T.argue = at('Some experts still argue', 209.5); T.but15 = at('But the island was', 214.5);
  T.windRules = at("the wind doesn't follow rules", 219.5); T.act3 = at('Act 3', 222.9); T.backTrain = at('Which brings us back', 225);
  T.treaty = at('By 1988', 228); T.stock = at('Yet it still kept', 233.4); T.sverd = at('Sverdlovsk', 237.5);
  T.worried = at('And it was worried', 240.3); T.inspect = at('If Western inspectors', 242); T.disappear = at('had to disappear', 245.5);
  T.poured = at('So scientists poured', 248.6); T.l250 = at('250', 253); T.bleach = at('filled them with bleach', 255.4);
  T.loaded = at('They loaded them', 257.5); T.journey = at('for a journey', 261.5); T.miles = at('a thousand miles', 264);
  T.noone = at('no one would ever go', 266); T.onIsland = at('soldiers dug', 270.5); T.pits = at('11 pits', 271.6);
  T.sludge = at('poured the sludge', 272.5); T.covered = at('Then they covered it up', 276.4); T.left = at('left it to the sea', 279);
  T.act4 = at('Act 4', 282.5); T.already = at('But the sea had already', 285); T.y1960 = at('In the early 1960s', 288);
  T.diverted = at('diverted the two rivers', 291); T.amu = at('the Amu', 296); T.syr = at('and the', 297.5); T.cotton = at('to grow cotton', 298.5);

  // ---------------------------------------------------------------- camera (hold -> snap -> hold)
  const uTrain1 = (t) => ease.cam(inv(t, T.train + 0.4, T.dest + 1.0)) * 0.98 + 0.02;
  const KEYS = [];
  let last = { lon: 70, lat: 52, z: 3.2 };
  const hold = (t) => KEYS.push({ t, ...last, ease: 'linear' });
  const shot = (t, lon, lat, z, dur = 0.7, e = 'cam') => { hold(t); last = { lon, lat, z }; KEYS.push({ t: t + dur, lon, lat, z, ease: e }); };
  const drift = (t, dz) => { last = { ...last, z: last.z + dz }; KEYS.push({ t, ...last, ease: 'linear' }); };
  KEYS.push({ t: 0, ...last, ease: 'linear' });
  drift(T.train - 0.05, 0.06);
  shot(T.train, 62, 52.5, 4.6, 1.6);                          // glide to the route
  drift(T.carrying - 0.1, 0.05);
  shot(T.carrying, ...llAlong(TRAIN, uTrain1(T.carrying + 0.6)), 6.4, 0.6);   // crash into the train
  for (let k2 = 1; k2 <= 6; k2++) {                                              // ride along with it
    const tk = T.carrying + 0.6 + k2 * ((T.dest - 0.1 - T.carrying - 0.6) / 6);
    last = { ...last, lon: llAlong(TRAIN, uTrain1(tk))[0], lat: llAlong(TRAIN, uTrain1(tk))[1] };
    KEYS.push({ t: tk, ...last, ease: 'linear' });
  }
  shot(T.dest, 60.2, 46.2, 6.2, 1.2);
  shot(T.remote, 59.3, 45.15, 9.3, 1.4);
  drift(T.problem, 0.08);
  shot(T.leaving, 60.0, 45.4, 7.0, 0.9);
  shot(T.tSecret, 59.3, 45.15, 9.2, 0.45); shot(T.tShip, 59.55, 45.05, 8.6, 0.45); shot(T.tDay, 59.3, 45.1, 9.6, 0.45);
  shot(T.y65, 60.0, 45.6, 5.9, 1.2);                            // act 1 opens wide
  drift(T.kaz - 0.2, 0.05);
  shot(T.kaz, 61.0, 45.0, 5.5, 0.8);
  shot(T.near, 59.3, 45.15, 9.4, 1.5);
  drift(T.military - 0.1, 0.05);
  shot(T.military, 59.3, 45.15, 9.7, 0.5);
  shot(T.distance, 60.0, 45.6, 7.4, 0.8);
  shot(T.y1936, 59.3, 45.15, 9.8, 0.9);
  drift(T.y1948 - 0.1, 0.05);
  shot(T.y1948, 59.3, 45.15, 10.2, 0.5);
  shot(T.town, 59.33, 45.17, 10.4, 0.6);
  drift(T.range - 0.1, 0.04);
  shot(T.range, 59.27, 45.08, 10.4, 0.5);
  shot(T.rule, 59.3, 45.15, 9.8, 0.6);
  shot(T.wind, 59.3, 45.15, 9.3, 0.8);
  drift(T.act2 - 0.1, 0.06);
  shot(T.banned, 59.5, 45.3, 8.0, 0.9);
  shot(T.y1971, 59.9, 45.5, 7.4, 0.8);
  shot(T.onboard, 59.2, 44.42, 9.4, 0.9);
  drift(T.passed - 0.1, 0.05);
  shot(T.passed, 59.55, 45.15, 8.7, 0.9);
  drift(T.aug6 - 0.1, 0.03);
  shot(T.aug11, 61.0, 46.4, 7.6, 1.0);
  shot(T.rash, 61.67, 46.8, 9.3, 0.7);
  drift(T.quar - 0.1, 0.05);
  shot(T.quar, 61.67, 46.8, 10.3, 0.6);
  shot(T.vacc, 61.67, 46.8, 9.4, 0.6);
  shot(T.secret2, 61.4, 46.5, 8.6, 0.7);
  shot(T.general, 59.3, 45.15, 9.2, 1.0);
  shot(T.argue, 59.9, 45.7, 7.8, 0.8);
  shot(T.but15, 59.5, 45.2, 8.7, 0.7);
  drift(T.act3 - 0.1, 0.05);
  shot(T.backTrain, ...llAlong(TRAIN, 0.55), 5.2, 1.2);
  shot(T.treaty, 60.0, 52.0, 4.4, 0.8);
  shot(T.sverd, 60.6, 56.84, 6.6, 1.0);
  drift(T.poured - 0.1, 0.05);
  shot(T.poured, 60.6, 56.84, 7.6, 0.6);
  shot(T.loaded, 61.0, 56.0, 6.9, 0.8);
  shot(T.journey, 62.0, 51.5, 4.8, 1.2);
  shot(T.onIsland, 59.27, 45.08, 10.5, 1.4);
  drift(T.covered - 0.1, 0.04);
  shot(T.left, 59.4, 45.2, 8.7, 1.2);
  drift(T.act4 - 0.1, 0.05);
  shot(T.already, 60.0, 45.4, 6.5, 1.0);
  shot(T.y1960, 64.0, 42.5, 5.0, 1.2);
  drift(DURATION, 0.08);
  KEYS.sort((a, b) => a.t - b.t);
  const cam = new Camera(KEYS).shake(T.anthrax, 0.2, 5).shake(T.three, 0.25, 6);

  // ---------------------------------------------------------------- stages
  // satellite <-> relief via vertical line wipe; act/title cards are full-screen overlays
  const wipes = [[T.y1936 - 0.2, 'relief'], [T.act2 + 2.0, 'sat'], [T.act3 + 2.0, 'relief'], [T.act4 + 2.0, 'sat']];
  const stageAt = (t) => { let s = 'sat'; for (const [wt, st] of wipes) if (t >= wt + 0.4) s = st; return s; };
  const cards = [
    { t0: T.archive - 0.3, t1: T.act1 - 0.2, kind: 'archive' },
    { t0: T.act1 - 0.2, t1: T.y65 - 0.15, kind: 'act', n: 'ACT ONE', title: 'The Perfect Hiding Place' },
    { t0: T.act2 - 0.2, t1: T.banned - 0.2, kind: 'act', n: 'ACT TWO', title: 'The Ship That Came Too Close' },
    { t0: T.act3 - 0.2, t1: T.backTrain - 0.15, kind: 'act', n: 'ACT THREE', title: 'The Burial' },
    { t0: T.act4 - 0.2, t1: T.already - 0.15, kind: 'act', n: 'ACT FOUR', title: 'The Sea Leaves' },
  ];
  // how much of the historic (1960) sea is shown on satellite: 1 = full sea, 0 = today's remnants
  function seaLevel(t) {
    if (t < T.leaving) return 1;
    if (t < T.tSecret) return 1 - ease.cam(inv(t, T.leaving + 0.3, T.leaving + 2.0));
    if (t < T.tDay) return 1;
    if (t < T.archive) return 1 - ease.cam(inv(t, T.tDay + 0.3, T.tDay + 2.2));
    if (t < T.already) return 1;
    return 1 - 0.35 * ease.cam(inv(t, T.already + 0.5, T.already + 3.0));
  }

  function satellite(v, t) {
    sctx.fillStyle = '#0f4351'; sctx.fillRect(0, 0, W, H);
    gibs.draw(sctx, v); eox.draw(sctx, v, clamp((v.cam.z - 8.1) / 0.6));
    // restore the 1960 sea over today's dry bed
    const lvl = seaLevel(t);
    if (lvl > 0) {
      const p = geoPath(v, geo.aral_hist);
      sctx.save(); sctx.globalAlpha = lvl;
      const [cx, cy] = v.p(...ARAL_C);
      const g = sctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.6 * Math.pow(2, v.cam.z - 6));
      g.addColorStop(0, '#1b5f73'); g.addColorStop(1, '#2d7f8c');
      sctx.fillStyle = g; sctx.fill(p, 'evenodd');
      sctx.globalAlpha = lvl * 0.5; sctx.strokeStyle = '#9fe0e8'; sctx.lineWidth = 2 * U; sctx.stroke(p);
      sctx.restore();
    }
    ctx.drawImage(satC, 0, 0);
  }
  function reliefMap(v) { drawRelief(ctx, v, geo.land, relief, paper, { land: '#cfb98c', sea: '#6b939a', shade: v.cam.z > 8.5 ? 'brightness(1.65) contrast(1.0)' : 'brightness(1.5) contrast(1.2)' }); }

  // ---------------------------------------------------------------- small helpers
  const P = (ll) => null;
  const islandPath = (v, dy = 0) => geoPath(v, geo.island, dy);
  const ring = (v, center, km, t0, t, color = '#ff3b4d', dash = true) => {
    const pts = []; const [lo, la] = center;
    for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2; pts.push(v.p(lo + (Math.cos(a) * km) / (111.3 * Math.cos((la * Math.PI) / 180)), la + (Math.sin(a) * km) / 111.3)); }
    drawOn(ctx, pts, ease.cam(inv(t, t0, t0 + 0.8)), { color, width: 4 * U, dash: dash ? [14 * U, 10 * U] : null, glow: color });
    return pts;
  };
  const label = (str, x, y, t, t0, o = {}) => textFx(ctx, str, x, y, { font: `800 ${(o.size || 54) * U}px Montserrat`, t, t0, per: 0.03, glow: o.glow || 'rgba(0,0,0,0.6)', glowBlur: 18 * U, align: o.align || 'center', alpha: o.alpha ?? 1, color: o.color || '#fff', rot: o.rot || 0 });
  const serif = (str, x, y, t, t0, o = {}) => textFx(ctx, str, x, y, { font: `700 ${(o.size || 52) * U}px "Libre Baskerville"`, t, t0, per: 0.03, color: o.color || '#fff', align: o.align || 'center', alpha: o.alpha ?? 1, shadow: true });
  const hand = (str, x, y, t, t0, o = {}) => textFx(ctx, str, x, y, { font: `700 ${(o.size || 48) * U}px Kalam`, t, t0, per: 0.03, rot: o.rot ?? -0.05, alpha: o.alpha ?? 1, align: o.align || 'center', color: o.color || '#fff' });
  const peg = (img, x, y, h, t, t0, opt = {}) => {
    const s = pop(t, t0, 0.25) * (opt.out ? 1 - inv(t, opt.out, opt.out + 0.25) : 1);
    if (s <= 0) return;
    contactShadow(ctx, x, y, h * 0.55, 0.45);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
    sprite(ctx, img, x, y, h, { shadow: false });
    stickArms(ctx, x, y, h, { left: opt.left || 'rest', right: opt.right || 'rest', lt: opt.lt, rt: opt.rt, t });
    ctx.restore();
  };
  const bio = (x, y, r, a = 1) => {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
    ctx.fillStyle = '#f2c230'; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = r * 0.1;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1b1b1b';
    for (let i = 0; i < 3; i++) { const a2 = -Math.PI / 2 + (i * Math.PI * 2) / 3; ctx.beginPath(); ctx.arc(Math.cos(a2) * r * 0.42, Math.sin(a2) * r * 0.42, r * 0.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const cloud = (x, y, r, t, t0, color = 'rgba(170,200,90,0.55)') => {
    const u = clamp((t - t0) / 1.6); if (u <= 0 || u >= 1) return;
    ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * u);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x + Math.cos(i * 0.9) * r * u * 0.8, y - r * u * 0.5 + Math.sin(i * 1.7) * r * 0.3 * u, r * (0.4 + 0.5 * u) * (0.7 + rand(i) * 0.4), 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  };
  const windArrows = (v, t, t0, t1, center, spanDeg, dir = [0, 1], color = 'rgba(255,255,255,0.85)') => {
    const a = life(t, t0, t1, 0.3); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    for (let i = 0; i < 9; i++) {
      const ox = (rand(i) - 0.5) * spanDeg * 1.4, oy = (rand(i + 5) - 0.5) * spanDeg;
      const ph = ((t - t0) * 0.45 + rand(i + 9)) % 1;
      const p0 = v.p(center[0] + ox, center[1] + oy + spanDeg * 0.5 * (0.5 - ph) * dir[1] * -1);
      const len = 90 * U, wob = Math.sin(t * 3 + i) * 12 * U;
      const pts = bezierPts(p0, [p0[0] + dir[0] * len * 0.5 + wob, p0[1] + dir[1] * len * 0.5], [p0[0] + dir[0] * len, p0[1] + dir[1] * len]);
      ctx.globalAlpha = a * Math.sin(Math.PI * ph);
      const h = drawOn(ctx, pts, 1, { color, width: 4 * U });
      if (h) arrowHead(ctx, h.head, h.ang, 12 * U, color);
    }
    ctx.restore();
  };
  const trainAt = (v, u, scale = 1, alpha = 1) => {
    const pts = routePts(v, TRAIN, 8);
    for (let i = 7; i >= 0; i--) {
      const q = pointAlong(pts, clamp(u - i * 0.012 * scale));
      const img = i === 0 ? kit.loco : kit.wagon;
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(q.p[0], q.p[1]); ctx.rotate(q.ang + Math.PI);
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 6 * U;
      const hh = 26 * U * scale, ww = hh * (img.width / img.height);
      ctx.drawImage(img, -ww / 2, -hh / 2, ww, hh); ctx.restore();
    }
  };
  const doc = (x, y, w, t, t0, title, sub, o = {}) => {
    const s = pop(t, t0, 0.3) * (o.out ? 1 - inv(t, o.out, o.out + 0.25) : 1); if (s <= 0) return;
    const h = w * 1.3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.04); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24 * U; ctx.shadowOffsetY = 8 * U;
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#efe0bd'); g.addColorStop(1, '#d9c194');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6 * U); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#2c2214'; ctx.textAlign = 'center'; ctx.font = `700 ${w * 0.11}px "Libre Baskerville"`; ctx.fillText(title, 0, -h * 0.3);
    if (sub) { ctx.font = `400 ${w * 0.075}px "Libre Baskerville"`; ctx.fillText(sub, 0, -h * 0.18); }
    ctx.strokeStyle = 'rgba(44,34,20,0.5)'; ctx.lineWidth = 2 * U;
    for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-w * 0.36, -h * 0.06 + i * h * 0.07); ctx.lineTo(w * (0.2 + rand(i) * 0.16), -h * 0.06 + i * h * 0.07); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(w * 0.05, h * 0.4); ctx.bezierCurveTo(w * 0.15, h * 0.3, w * 0.22, h * 0.46, w * 0.34, h * 0.36); ctx.stroke();
    ctx.restore();
  };
  const closeup = (img, side, t, t0, t1, o = {}) => { // big peg-doll close-up entering from a frame edge (like the reference)
    const a = life(t, t0, t1, 0.25); if (a <= 0) return;
    const h = (o.h || 560) * U, slide = (1 - ease.cam(clamp(inv(t, t0, t0 + 0.45)))) * h * 0.8;
    const x = side < 0 ? W * 0.17 - slide : W * 0.83 + slide, y = H + h * 0.16;
    ctx.save(); ctx.globalAlpha = a;
    sprite(ctx, img, x, y, h, { shadow: true });
    stickArms(ctx, x, y, h, { left: o.left || 'rest', right: o.right || 'rest', lt: o.lt, rt: o.rt, t });
    ctx.restore();
    return { x, y, h };
  };

  // ---------------------------------------------------------------- the episode
  function overlays(t, v) {
    const [ix, iy] = v.p(...ISLAND);
    const iz = v.scaleAt(9.6, 0.25, 1.6);

    // ===== COLD OPEN =====
    if (t < T.archive) {
      if (t < T.dest + 1.5) {
        const pU = geoPath(v, geo.ussr);
        wipeFill(ctx, pU, SOV, inv(t, 0.4, 2.2), ...[v.p(25, 55)[0], v.p(95, 55)[0]], H, 0.28, U);
        if (t > 2.2) fillRegion(ctx, pU, { color: SOV, a: 1 }, { alpha: 0.28 * (1 - inv(t, T.carrying, T.carrying + 0.5)), lw: 3 * U, rim: 0.8, glow: 10 * U });
        serif('1988', W / 2, H * 0.15, t, 0.3, { size: 96, alpha: 1 - inv(t, T.carrying, T.carrying + 0.4) });
        pin(ctx, ...v.p(...SVERD), t, T.train + 0.3, { label: 'Sverdlovsk', U, side: 1, alpha: 1 - inv(t, T.dest + 0.8, T.dest + 1.2) });
        const rp = routePts(v, TRAIN, 8);
        drawOn(ctx, rp, ease.cam(inv(t, T.train + 0.4, T.dest + 1.0)), { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U], glow: 'rgba(255,207,90,0.7)' });
        trainAt(v, uTrain1(t), v.cam.z > 6 ? 3.2 : 1.8);
        stamp2(ctx, 'TOP SECRET', W * 0.7, H * 0.72, 70 * U, t, T.secret, { alpha: 1 - inv(t, T.carrying - 0.2, T.carrying + 0.1) });
        // anthrax cargo
        if (t > T.carrying) {
          const q = { p: v.p(...llAlong(TRAIN, uTrain1(t))) };
          for (let i = 0; i < 5; i++) {
            const s = pop(t, T.anthrax - 0.2 + i * 0.08) * (1 - inv(t, T.dest - 0.2, T.dest + 0.2));
            if (s > 0) sprite(ctx, kit.canister, q.p[0] - 160 * U + i * 70 * U, q.p[1] - 150 * U, 90 * U * s, { anchor: 'center' });
          }
          bio(q.p[0] + 230 * U, q.p[1] - 160 * U, 46 * U * pop(t, T.anthrax) * (1 - inv(t, T.dest - 0.2, T.dest + 0.2)));
          counter(ctx, q.p[0], q.p[1] - 260 * U, t, T.carrying + 0.6, 0.8, 0, 100, { suffix: 's of tons', size: 56, U, alpha: 1 - inv(t, T.dest - 0.2, T.dest + 0.1) });
        }
      }
      if (t > T.dest) {
        pin(ctx, ix, iy, t, T.island0, { U, alpha: 1 - inv(t, T.remote, T.remote + 0.3) });
        const sA = life(t, T.remote + 0.8, T.archive - 0.3, 0.3);
        if (sA > 0) {
          ctx.save(); ctx.globalAlpha = sA;
          fillRegion(ctx, islandPath(v), { color: '#d9b56a', a: 1 }, { alpha: 0.5, lw: 3 * U, rim: 0.9, glow: 12 * U });
          ring(v, ISLAND, 16, T.remote + 1.0, t, '#ff3b4d');
          hand('remote. guarded.', ix + 230 * U * iz, iy - 170 * U * iz, t, T.remote + 1.4, { size: 46 });
          mapFace(ctx, ix, iy - 4 * U, 120 * U * iz, {
            s: pop(t, T.remote + 0.6), look: t > T.leaving ? [0.8, 0.5] : [0.4, 0.2],
            mood: t > T.leaving ? 'shock' : t > T.problem ? 'worried' : 'sly', sweat: t > T.problem,
          });
          if (t > T.buried) { const k = clamp(inv(t, T.buried, T.buried + 0.6)); for (let i = 0; i < 3; i++) sprite(ctx, kit.canister, ix + (i - 1) * 46 * U * iz, iy + 110 * U * iz, 54 * U * iz * pop(t, T.buried + i * 0.1), { anchor: 'center', alpha: 1 - inv(t, T.problem - 0.3, T.problem) }); }
          ctx.restore();
        }
        // teaser montage
        if (t > T.tSecret && t < T.archive) {
          stamp2(ctx, 'CLASSIFIED', W * 0.5, H * 0.3, 64 * U, t, T.tSecret + 0.1, { alpha: 1 - inv(t, T.tShip - 0.15, T.tShip) });
          if (t > T.tShip && t < T.tDay) {
            const sp = pointAlong(routePts(v, SHIP, 6), ease.cam(inv(t, T.tShip, T.tDay)) * 0.5 + 0.1);
            sprite(ctx, kit.ship, sp.p[0], sp.p[1], 54 * U, { anchor: 'center' });
            ring(v, ISLAND, 15, T.tShip + 0.2, t, '#ffcf5a');
          }
          if (t > T.tDay) for (let i = 0; i < 6; i++) { const [px, py] = v.p(RANGE[0] + (rand(i) - 0.5) * 0.1, RANGE[1] + (rand(i + 3) - 0.5) * 0.06); ctx.save(); ctx.globalAlpha = pop(t, T.tDay + 0.6 + i * 0.1); ctx.fillStyle = '#2a1d12'; ctx.beginPath(); ctx.ellipse(px, py, 26 * U * iz, 12 * U * iz, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); bio(px, py - 26 * U * iz, 12 * U * iz, pop(t, T.tDay + 0.9 + i * 0.1)); }
        }
      }
    }

    // ===== ACT 1 =====
    if (t > T.y65 && t < T.act2) {
      const pA = geoPath(v, geo.aral_hist);
      if (t < T.near + 0.5) {
        neonEdge(ctx, pA, Math.sin(Math.PI * clamp(inv(t, T.y65 + 0.6, T.y65 + 1.6))), '#9ff5ff', U);
        const [ax, ay] = v.p(60.0, 46.6);
        label('Aral Sea', ax, ay, t, T.y65 + 0.5, { size: 64, glow: '#29a6c9', alpha: 1 - inv(t, T.kaz - 0.3, T.kaz) });
        const [bx, by] = v.p(65.2, 45.0);
        const rk = Math.round(lerp(1, 4, ease.out(inv(t, T.fourth, T.fourth + 0.8))));
        if (t > T.fourth && t < T.kaz) { ctx.save(); ctx.globalAlpha = 1 - inv(t, T.kaz - 0.3, T.kaz); badgeRank(bx, by, rk, t, T.fourth); hand('largest lake on Earth', bx, by + 92 * U, t, T.fourth + 0.4, { size: 40 }); ctx.restore(); }
        const [cx, cy] = v.p(57.2, 44.0);
        counter(ctx, cx, cy, t, T.km68, 0.9, 0, 68000, { suffix: ' km²', size: 58, U, alpha: 1 - inv(t, T.kaz - 0.3, T.kaz) });
        // the two countries
        const fade = 1 - inv(t, T.near, T.near + 0.4);
        if (t > T.kaz - 0.1) {
          ctx.save(); ctx.globalAlpha = fade;
          fillRegion(ctx, geoPath(v, geo.kazakhstan), regionColor([{ t: T.kaz, color: '#d9b13b' }], t), { alpha: 0.45, lw: 3 * U, rim: 0.9, glow: 8 * U });
          fillRegion(ctx, geoPath(v, geo.uzbekistan), regionColor([{ t: T.uzb, color: '#3fb26b' }], t), { alpha: 0.45, lw: 3 * U, rim: 0.9, glow: 8 * U });
          fillRegion(ctx, pA, { color: '#2d7f8c', a: 1 }, { alpha: 0.0, lw: 2 * U, rim: 1 });
          const [kx, ky] = v.p(68.5, 48.6), [ux, uy] = v.p(63.6, 41.4);
          label('Kazakhstan', kx, ky + 90 * U, t, T.kaz, { size: 44 });
          label('Uzbekistan', ux, uy + 80 * U, t, T.uzb, { size: 44 });
          mapFace(ctx, kx, ky, 120 * U, { s: pop(t, T.kaz + 0.2), look: [-0.9, 0.4], mood: 'neutral' });
          mapFace(ctx, ux, uy, 110 * U, { s: pop(t, T.uzb + 0.2), look: [-0.6, -0.8], mood: 'happy' });
          ctx.restore();
        }
      }
      if (t > T.near && t < T.y1936) {
        const a = life(t, T.near + 0.6, T.y1936 - 0.3, 0.3);
        ctx.save(); ctx.globalAlpha = a;
        fillRegion(ctx, islandPath(v), regionColor([{ t: T.near + 0.8, color: '#e6c27a' }], t), { alpha: 0.45, lw: 3 * U, rim: 0.9, glow: 12 * U });
        label('Vozrozhdeniya', ix, iy - 170 * U * iz, t, T.hopeful, { size: 56, glow: '#e6a43a', alpha: 1 - inv(t, T.distance - 0.3, T.distance) });
        if (t > T.rebirth && t < T.distance) { hand('= "Rebirth"', ix + 40 * U, iy - 110 * U * iz, t, T.rebirth + 0.3, { size: 46, color: Y, alpha: 1 - inv(t, T.distance - 0.3, T.distance) }); }
        mapFace(ctx, ix, iy, 110 * U * iz, { s: pop(t, T.near + 1.2), look: t > T.military ? [0.9, 0.3] : [0, 0.2], mood: t > T.military ? 'worried' : 'happy' });
        // military eyes it
        if (t > T.military) {
          const c = closeup(kit.officer, 1, t, T.military, T.y1936 - 0.4, { h: 620, left: 'up' });
          if (c) { ctx.save(); ctx.globalAlpha = 1 - inv(t, T.y1936 - 0.6, T.y1936 - 0.3); hand('perfect.', c.x - 160 * U, H * 0.3, t, T.military + 0.8, { size: 54, color: Y }); ctx.restore(); }
        }
        if (t > T.distance) {
          [[61.67, 46.8, 'Aralsk'], [58.0, 43.9, ''], [61.2, 44.2, '']].forEach(([lo, la, nm], i) => {
            const p1 = v.p(lo, la); drawOn(ctx, [[ix, iy], p1], ease.cam(inv(t, T.distance + i * 0.12, T.distance + 0.6 + i * 0.12)), { color: '#fff', width: 3 * U, dash: [10 * U, 8 * U] });
          });
          counter(ctx, ...v.p(60.7, 46.25), t, T.distance + 0.4, 0.7, 0, 190, { suffix: ' km', size: 44, U });
        }
        if (t > T.water) for (let i = 0; i < 3; i++) { const r = ((t - T.water) * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - r) * 0.8; ctx.strokeStyle = '#9fe0e8'; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.ellipse(ix, iy, (80 + 260 * r) * U * iz, (90 + 290 * r) * U * iz, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        if (t > T.nobody) badge(ctx, ix - 260 * U, iy - 80 * U, 40 * U, t, T.nobody + 0.3, false);
        ctx.restore();
      }
      if (t > T.y1936 - 0.2) {
        // relief era: Aralsk-7
        const pI = islandPath(v);
        fillRegion(ctx, pI, { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
        if (t < T.y1948 + 0.6) {
          const bp = routePts(v, BARGE, 6), q = pointAlong(bp, ease.cam(inv(t, T.redArmy - 0.3, T.redArmy + 2.2)));
          drawOn(ctx, bp, ease.cam(inv(t, T.redArmy - 0.3, T.redArmy + 2.2)), { color: '#7a2020', width: 3 * U, dash: [10 * U, 8 * U] });
          sprite(ctx, kit.ship, q.p[0], q.p[1], 40 * U, { anchor: 'center', flip: true });
          flagCard(ctx, kit.flagSU || kit.flagFr, q.p[0], q.p[1] - 60 * U, 1, { s: 0 });
          for (let i = 0; i < 4; i++) peg(kit.soldier, ix - 90 * U * iz + i * 50 * U * iz, iy + 40 * U * iz, 70 * U * iz, t, T.redArmy + 2.0 + i * 0.08, { out: T.y1948 + 0.2 });
          if (t > T.bio) { bio(ix + 170 * U * iz, iy - 60 * U * iz, 34 * U * pop(t, T.bio)); hand('bio-weapons test', ix + 170 * U * iz, iy - 120 * U * iz, t, T.bio + 0.2, { size: 40, alpha: 1 - inv(t, T.y1948, T.y1948 + 0.3) }); }
        }
        if (t > T.lab) {
          const [lx, ly] = v.p(59.3, 45.12);
          sprite(ctx, kit.lab, lx, ly, 110 * U * iz * pop(t, T.lab), {});
          stamp2(ctx, 'TOP SECRET', lx + 10 * U, ly - 60 * U * iz, 40 * U, t, T.lab + 0.6, { alpha: 1 - inv(t, T.y1954, T.y1954 + 0.3) });
        }
        if (t > T.code) { stamp2(ctx, 'ARALSK-7', W * 0.5, H * 0.32, 74 * U, t, T.code, { color: '#b3261e', rot: -0.06, alpha: 1 - inv(t, T.town + 0.2, T.town + 0.5) }); }
        if (t > T.town - 0.1) {
          for (let i = 0; i < 12; i++) {
            const [hx, hy] = v.p(KANTUBEK[0] - 0.06 + (i % 4) * 0.035 + (Math.floor(i / 4) % 2) * 0.017, KANTUBEK[1] + 0.025 - Math.floor(i / 4) * 0.022);
            sprite(ctx, kit.house, hx, hy, 34 * U * iz * pop(t, T.town + 0.3 + i * 0.06), {});
          }
          pin(ctx, ...v.p(KANTUBEK[0] + 0.1, KANTUBEK[1] + 0.05), t, T.kant, { label: 'Kantubek', U, side: 1, alpha: 1 - inv(t, T.range, T.range + 0.3) });
          counter(ctx, W * 0.82, H * 0.2, t, T.p1500, 0.8, 0, 1500, { suffix: ' people', size: 54, U, alpha: 1 - inv(t, T.range, T.range + 0.3) });
          const crew = [[T.sci, kit.sci], [T.sci + 0.1, kit.sciSmile], [T.sold, kit.soldier], [T.sold + 0.1, kit.soldierStern], [T.fam, kit.v1s], [T.fam + 0.08, kit.v0s], [T.fam + 0.16, kit.v1]];
          crew.forEach(([t0, img], i) => { const [px, py] = v.p(KANTUBEK[0] - 0.05 + i * 0.02, KANTUBEK[1] - 0.05 + (i % 2) * 0.012); peg(img, px, py, 64 * U * iz, t, t0, { out: T.range - 0.1 }); });
        }
        if (t > T.range) {
          const [rx, ry] = v.p(...RANGE);
          for (let i = 0; i < 5; i++) cloud(rx + (i - 2) * 46 * U * iz, ry + (i % 2) * 20 * U, 46 * U * iz, t, T.range + 0.4 + i * 0.45);
          if (t < T.rule) { hand('test range', rx + 180 * U * iz, ry + 60 * U, t, T.range + 0.3, { size: 44 }); bio(rx, ry - 70 * U * iz, 30 * U * pop(t, T.deadly)); }
        }
        if (t > T.rule) {
          doc(W * 0.24, H * 0.42, 260 * U, t, T.rule, 'SAFETY RULE', 'No. 1', { out: T.wind - 0.2 });
          closeup(kit.officer, 1, t, T.colonel, T.wind + 0.2, { h: 600, right: 'up' });
        }
        if (t > T.wind - 0.2) {
          windArrows(v, t, T.wind, T.act2, [ISLAND[0], ISLAND[1]], 0.45, [0, 1]);
          const [nx, ny] = v.p(KANTUBEK[0], KANTUBEK[1] + 0.12), [sx, sy] = v.p(RANGE[0], RANGE[1] - 0.16);
          hand('N', nx, ny - 40 * U, t, T.wind, { size: 40 });
          badge(ctx, nx + 150 * U, ny, 34 * U, t, T.away, true);
          label('people', nx + 260 * U, ny + 12 * U, t, T.away + 0.2, { size: 34, align: 'left' });
          cloud(sx, sy, 60 * U, t, T.wind + 0.4);
          if (t > T.worked) for (let i = 0; i < 8; i++) { const [px, py] = v.p(KANTUBEK[0] - 0.05 + i * 0.017, KANTUBEK[1] + 0.02); person(ctx, px, py, 26 * U * iz, { s: pop(t, T.worked + i * 0.05) }); }
          if (t > T.stayed) { const sp = pointAlong(routePts(v, SHIP, 6), 0.18 + 0.05 * ease.cam(inv(t, T.stayed, T.act2))); sprite(ctx, kit.ship, sp.p[0], sp.p[1], 40 * U * pop(t, T.stayed + 0.5), { anchor: 'center' }); hand('?', sp.p[0] + 40 * U, sp.p[1] - 60 * U, t, T.stayed + 0.8, { size: 70 }); }
        }
      }
    }

    // ===== ACT 2 =====
    if (t > T.banned - 0.2 && t < T.act3) {
      const shipPts = routePts(v, SHIP, 8);
      fillRegion(ctx, islandPath(v), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 10 * U });
      if (t < T.y1971 + 2) { ring(v, ISLAND, 40, T.banned + 0.3, t, '#ff3b4d'); label('40 km', ...v.p(59.85, 45.55), t, T.km40, { size: 46, color: '#ff6b7a', alpha: 1 - inv(t, T.y1971 + 1.5, T.y1971 + 1.9) }); }
      // the Lev Berg
      const su = t < T.passed ? 0.08 + 0.1 * ease.cam(inv(t, T.y1971, T.passed)) : t < T.aug11 ? 0.18 + 0.24 * ease.cam(inv(t, T.passed, T.passed + 3.5)) : 0.42 + 0.58 * ease.cam(inv(t, T.aug11, T.docked + 1.5));
      if (t < T.secret2) {
        const sp = pointAlong(shipPts, su);
        drawOn(ctx, shipPts, su, { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U], glow: 'rgba(255,207,90,0.6)' });
        const big = t > T.onboard && t < T.passed + 0.4;
        sprite(ctx, kit.ship, sp.p[0], sp.p[1], (big ? 170 : 54) * U, { anchor: 'center', flip: false });
        if (t > T.levberg && t < T.onboard) serif('Lev Berg', sp.p[0], sp.p[1] - 60 * U, t, T.levberg + 0.2, { size: 42 });
        if (big) {
          peg(kit.woman, sp.p[0] + 10 * U, sp.p[1] - 22 * U, 120 * U, t, T.onboard + 0.4, { right: 'hold', rt: [sp.p[0] + 70 * U, sp.p[1] - 90 * U] });
          if (t > T.samples) { ctx.save(); ctx.fillStyle = 'rgba(180,230,240,0.85)'; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2 * U; ctx.beginPath(); ctx.roundRect(sp.p[0] + 62 * U, sp.p[1] - 118 * U, 18 * U, 30 * U, 4 * U); ctx.fill(); ctx.stroke(); ctx.restore(); }
          hand('2× a day', sp.p[0] + 230 * U, sp.p[1] - 150 * U, t, T.twice, { size: 50, color: Y });
        }
        if (t > T.passed + 0.5) {
          const [ex, ey] = v.p(59.62, 45.05);
          drawOn(ctx, [[ix, iy], [ex, ey]], ease.cam(inv(t, T.km15, T.km15 + 0.5)), { color: Y, width: 4 * U, dash: [10 * U, 8 * U] });
          counter(ctx, ex + 90 * U, ey - 70 * U, t, T.km15 + 0.3, 0.6, 0, 15, { suffix: ' km', size: 52, U, alpha: 1 - inv(t, T.aug11, T.aug11 + 0.3) });
          mapFace(ctx, ix, iy, 90 * U * iz, { s: pop(t, T.km15), mood: 'shock', look: [0.9, -0.1] });
          windArrows(v, t, T.km15 + 0.3, T.aug11, [59.45, 45.1], 0.2, [1, 0], 'rgba(200,240,120,0.8)');
        }
      }
      // she falls ill
      if (t > T.aug6 && t < T.aug11 + 0.2) {
        serif('August 6', W * 0.5, H * 0.14, t, T.aug6, { size: 56, color: Y });
        const c = closeup(kit.womanSick, -1, t, T.aug6 + 0.1, T.aug11, { h: 620, left: 'up', right: 'up' });
        [[T.fever, 'fever'], [T.headache, 'headache'], [T.muscles, 'aching muscles']].forEach(([t0, s], i) => {
          const bx = W * 0.46 + i * 220 * U, by = H * 0.5;
          const sc = pop(t, t0);
          if (sc <= 0) return;
          ctx.save(); ctx.translate(bx, by); ctx.scale(sc, sc); ctx.fillStyle = 'rgba(20,24,30,0.7)'; ctx.strokeStyle = '#ff6b5a'; ctx.lineWidth = 4 * U; ctx.shadowColor = '#ff6b5a'; ctx.shadowBlur = 14 * U;
          ctx.beginPath(); ctx.arc(0, 0, 80 * U, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
          hand(s, bx, by + 12 * U, t, t0 + 0.1, { size: i === 2 ? 30 : 40, rot: 0 });
        });
      }
      // Aralsk
      const [ax, ay] = v.p(...ARALSK);
      if (t > T.aug11) {
        pin(ctx, ax, ay, t, T.docked + 0.3, { label: 'Aralsk', date: 'August 11, 1971', U, side: 1, alpha: 1 - inv(t, T.rash, T.rash + 0.3) });
      }
      if (t > T.rash && t < T.quar) {
        const c = closeup(kit.womanSick, 1, t, T.rash, T.quar - 0.1, { h: 620 });
        if (c) { // rash dots
          ctx.save(); ctx.globalAlpha = clamp(inv(t, T.rash + 0.5, T.rash + 1.2)); ctx.fillStyle = '#d8423a';
          for (let i = 0; i < 26; i++) { const p2 = pegPt(c.x, c.y, c.h, 40 + rand(i) * 120, 90 + rand(i + 4) * 80); ctx.beginPath(); ctx.arc(p2[0], p2[1], 4 * U, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        }
        stamp2(ctx, 'SMALLPOX', W * 0.36, H * 0.36, 80 * U, t, T.smallpox + 0.4, { rot: -0.1 });
        for (let i = 0; i < 10; i++) {
          const px = W * 0.12 + i * 64 * U, py = H * 0.78, dead = i >= 7 && t > T.three + 0.3 + (i - 7) * 0.15;
          if (t < T.ten) continue;
          ctx.save(); if (dead) { ctx.translate(px, py); ctx.rotate(-1.3 * clamp((t - T.three - 0.3 - (i - 7) * 0.15) / 0.25)); ctx.translate(-px, -py); }
          sprite(ctx, dead ? kit.w1d : [kit.v0w, kit.v1w][i % 2], px, py, 96 * U * pop(t, T.ten + i * 0.06), { shadow: false });
          ctx.restore();
        }
      }
      if (t > T.quar && t < T.general) {
        const zq = v.scaleAt(10, 0.3, 1.5);
        for (let i = 0; i < 14; i++) { const [hx, hy] = v.p(ARALSK[0] - 0.05 + (i % 5) * 0.025, ARALSK[1] + 0.03 - Math.floor(i / 5) * 0.022); sprite(ctx, kit.house, hx, hy, 64 * U * zq * pop(t, T.quar - 0.2 + i * 0.03), {}); }
        stamp2(ctx, 'QUARANTINE', ax, ay - 140 * U * zq, 52 * U, t, T.quar + 0.6, { alpha: 1 - inv(t, T.vacc, T.vacc + 0.3) });
        if (t > T.traffic) [[-0.12, 0], [0.12, 0], [0, 0.07], [0, -0.07]].forEach(([dx, dy], i) => { const [bx, by] = v.p(ARALSK[0] + dx, ARALSK[1] + dy); badge(ctx, bx, by, 26 * U, t, T.traffic + 0.2 + i * 0.1, false, 1 - inv(t, T.vacc, T.vacc + 0.3)); });
        if (t > T.vacc - 0.2) {
          counter(ctx, W * 0.5, H * 0.16, t, T.vacc + 0.2, 1.0, 0, 50000, { suffix: ' vaccinated', size: 56, U, alpha: 1 - inv(t, T.secret2, T.secret2 + 0.3) });
          hand('in under 2 weeks', W * 0.5, H * 0.24, t, T.weeks, { size: 42, alpha: 1 - inv(t, T.secret2, T.secret2 + 0.3) });
          for (let i = 0; i < 16; i++) { const [qx, qy] = v.p(ARALSK[0] - 0.09 + i * 0.011, ARALSK[1] - 0.04); peg([kit.v0, kit.v1, kit.v0s, kit.v1s][i % 4], qx, qy, 96 * U, t, T.vacc + 0.3 + i * 0.05, { out: T.secret2 }); }
          peg(kit.doctor, ...v.p(ARALSK[0] + 0.1, ARALSK[1] - 0.035), 130 * U, t, T.vacc + 0.2, { out: T.secret2, right: 'up' });
        }
        if (t > T.secret2) stamp2(ctx, 'SECRET FOR DECADES', W * 0.5, H * 0.45, 60 * U, t, T.secret2 + 0.3, { rot: -0.08, alpha: 1 - inv(t, T.general - 0.3, T.general) });
      }
      if (t > T.general - 0.1) {
        closeup(kit.officer, -1, t, T.general, T.argue, { h: 600, right: 'hold', rt: [W * 0.3, H * 0.6] });
        doc(W * 0.34, H * 0.55, 200 * U, t, T.general + 0.6, 'MEMOIRS', 'a Soviet general', { out: T.argue - 0.3 });
        counter(ctx, ix + 220 * U, iy - 130 * U, t, T.g400, 0.6, 0, 400, { suffix: ' g', size: 64, U, color: '#ff6b5a', alpha: 1 - inv(t, T.argue, T.argue + 0.3) });
        cloud(ix, iy, 90 * U, t, T.g400 + 0.3, 'rgba(220,120,110,0.5)');
        if (t > T.argue) {
          const sp = pointAlong(shipPts, 0.42);
          sprite(ctx, kit.ship, sp.p[0], sp.p[1], 60 * U, { anchor: 'center' });
          for (let i = 0; i < 3; i++) hand('?', sp.p[0] + (i - 1) * 60 * U, sp.p[1] - 80 * U - (i % 2) * 20 * U, t, T.argue + 0.4 + i * 0.12, { size: 64 });
          peg(kit.sciWorried, W * 0.12, H * 0.82, 200 * U, t, T.argue + 0.3, { out: T.but15, right: 'up' });
        }
        if (t > T.but15) {
          const [ex, ey] = v.p(59.62, 45.05);
          drawOn(ctx, [[ix, iy], [ex, ey]], ease.cam(inv(t, T.but15 + 0.3, T.but15 + 0.8)), { color: Y, width: 4 * U, dash: [10 * U, 8 * U] });
          label('15 km', ex + 90 * U, ey - 60 * U, t, T.but15 + 0.6, { size: 46, color: Y });
          sprite(ctx, kit.ship, ex + 10 * U, ey, 60 * U, { anchor: 'center' });
          windArrows(v, t, T.windRules - 0.6, T.act3, [59.45, 45.1], 0.22, [1, 0], 'rgba(200,240,120,0.85)');
          mapFace(ctx, ix, iy, 90 * U * iz, { s: pop(t, T.but15 + 0.2), mood: 'sly', look: [0.9, 0] });
        }
      }
    }

    // ===== ACT 3 =====
    if (t > T.backTrain - 0.2 && t < T.act4) {
      const rp = routePts(v, TRAIN, 8);
      if (t < T.sverd) {
        drawOn(ctx, rp, 1, { color: '#ffcf5a', width: 3 * U, dash: [12 * U, 9 * U] });
        trainAt(v, 0.5 + 0.1 * ease.cam(inv(t, T.backTrain, T.treaty + 1)), 2.2);
      }
      const pU = geoPath(v, geo.ussr);
      if (t > T.treaty && t < T.poured) {
        fillRegion(ctx, pU, { color: SOV, a: 1 }, { alpha: 0.42, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
        const [ux, uy] = v.p(78, 60);
        mapFace(ctx, ux, uy, 200 * U, { s: pop(t, T.treaty + 0.3), mood: t > T.worried ? 'worried' : t > T.stock ? 'sly' : 'happy', look: t > T.inspect ? [-0.9, 0] : [-0.5, 0.4], sweat: t > T.worried });
        doc(W * 0.25, H * 0.5, 230 * U, t, T.treaty + 0.5, 'TREATY', 'banning biological weapons', { out: T.stock + 0.2, rot: 0.05 });
        if (t > T.stock) {
          const [sx2, sy2] = v.p(...SVERD);
          pin(ctx, sx2, sy2, t, T.sverd, { label: 'Sverdlovsk', U, side: 1 });
          for (let i = 0; i < 10; i++) { const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, col = i - [0, 4, 7, 9][row]; sprite(ctx, kit.canister, sx2 - 120 * U + col * 56 * U + row * 28 * U, sy2 + 120 * U - row * 62 * U, 70 * U * pop(t, T.stock + 0.4 + i * 0.07) * (1 - inv(t, T.disappear + 0.2, T.disappear + 0.6)), { anchor: 'center' }); }
          if (t > T.inspect) for (let i = 0; i < 3; i++) { peg(kit.us, W * 0.08 + i * 90 * U, H * 0.85, 170 * U, t, T.inspect + 0.3 + i * 0.12, { out: T.poured - 0.3, right: 'up' }); }
          if (t > T.inspect) hand('inspectors?', W * 0.2, H * 0.56, t, T.inspect + 0.6, { size: 46, color: Y, alpha: 1 - inv(t, T.poured - 0.4, T.poured - 0.1) });
          if (t > T.disappear) starBurst(ctx, sx2, sy2, 120 * U, inv(t, T.disappear + 0.2, T.disappear + 0.8));
        }
      }
      if (t > T.poured && t < T.journey) {
        const [sx2, sy2] = v.p(...SVERD);
        for (let i = 0; i < 6; i++) sprite(ctx, kit.canister, sx2 - 260 * U + i * 100 * U, sy2 + 60 * U, 120 * U * pop(t, T.poured + 0.3 + i * 0.1) * (1 - inv(t, T.loaded + 0.6, T.loaded + 1.2)), { anchor: 'center' });
        peg(kit.sci, sx2 - 380 * U, sy2 + 170 * U, 220 * U, t, T.poured + 0.1, { out: T.loaded + 0.4, right: 'hold', rt: [sx2 - 300 * U, sy2 + 40 * U] });
        peg(kit.sciWorried, sx2 + 380 * U, sy2 + 170 * U, 220 * U, t, T.poured + 0.3, { out: T.loaded + 0.4, left: 'hold', lt: [sx2 + 300 * U, sy2 + 40 * U] });
        counter(ctx, W * 0.5, H * 0.2, t, T.l250, 0.6, 0, 250, { suffix: ' litres each', size: 52, U, alpha: 1 - inv(t, T.loaded, T.loaded + 0.3) });
        if (t > T.bleach) hand('+ bleach', W * 0.5, H * 0.28, t, T.bleach + 0.3, { size: 54, color: '#c8f0ff', alpha: 1 - inv(t, T.loaded, T.loaded + 0.3) });
        if (t > T.loaded) trainAt(v, 0.02 + 0.05 * ease.cam(inv(t, T.loaded, T.journey)), 3.0);
      }
      if (t > T.journey && t < T.onIsland + 0.6) {
        const u = ease.cam(inv(t, T.journey, T.onIsland));
        drawOn(ctx, rp, u, { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U], glow: 'rgba(255,207,90,0.7)' });
        trainAt(v, Math.max(0.1, u), 2.0);
        counter(ctx, W * 0.75, H * 0.3, t, T.miles, 0.8, 0, 1000, { suffix: ' miles', size: 60, U, alpha: 1 - inv(t, T.onIsland - 0.3, T.onIsland) });
        pin(ctx, ix, iy, t, T.noone, { U });
      }
      if (t > T.onIsland - 0.2) {
        fillRegion(ctx, islandPath(v), { color: '#c9a35e', a: 1 }, { alpha: 0.25, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
        const pits = Array.from({ length: 11 }, (_, i) => [RANGE[0] - 0.075 + (i % 4) * 0.05 + (Math.floor(i / 4) % 2) * 0.025, RANGE[1] + 0.055 - Math.floor(i / 4) * 0.045]);
        pits.forEach(([lo, la], i) => {
          const [px, py] = v.p(lo, la), s = pop(t, T.pits + i * 0.12), cover = clamp(inv(t, T.covered + i * 0.08, T.covered + 0.5 + i * 0.08));
          if (s <= 0) return;
          ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
          ctx.fillStyle = '#3a2a18'; ctx.beginPath(); ctx.ellipse(0, 0, 20 * U * iz, 9 * U * iz, 0, 0, Math.PI * 2); ctx.fill();
          if (t > T.sludge + i * 0.06) { ctx.fillStyle = `rgba(160,190,70,${0.85 * (1 - cover)})`; ctx.beginPath(); ctx.ellipse(0, 1 * U, 15 * U * iz, 6 * U * iz, 0, 0, Math.PI * 2); ctx.fill(); }
          if (cover > 0) { ctx.fillStyle = `rgba(214,186,130,${cover})`; ctx.beginPath(); ctx.ellipse(0, 0, 21 * U * iz, 10 * U * iz, 0, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        });
        counter(ctx, W * 0.82, H * 0.18, t, T.pits, 0.8, 0, 11, { suffix: ' pits', size: 60, U, alpha: 1 - inv(t, T.covered, T.covered + 0.3) });
        const dig = [[-0.12, 0.02], [0.13, 0.03], [-0.1, -0.08], [0.12, -0.07], [0, 0.1]];
        dig.forEach(([dx, dy], i) => {
          const [px, py] = v.p(RANGE[0] + dx * 1.3, RANGE[1] + dy * 1.2), h = 64 * U * iz, s = pop(t, T.onIsland + i * 0.1) * (1 - inv(t, T.left, T.left + 0.3));
          if (s <= 0) return;
          const a = -0.5 + Math.sin(t * 6 + i) * 0.35, hp = pegPt(px, py, h, 192, 200 + Math.sin(t * 6 + i) * 10);
          contactShadow(ctx, px, py, h * 0.55, 0.45);
          ctx.save(); ctx.translate(px, py); ctx.scale(s, s); ctx.translate(-px, -py);
          sprite(ctx, kit.soldier, px, py, h, { shadow: false });
          stickArms(ctx, px, py, h, { left: 'hold', lt: [hp[0] - Math.sin(a) * h * 0.14, hp[1] + Math.cos(a) * h * 0.14], right: 'hold', rt: hp });
          shovel(ctx, hp[0], hp[1], h * 0.62, a); ctx.restore();
        });
        if (t > T.left) mapFace(ctx, ix, iy - 120 * U * iz, 110 * U * iz, { s: pop(t, T.left), mood: 'worried', look: [0.6, -0.6], mouth: 'wavy', sweat: true });
      }
    }

    // ===== ACT 4 (start) =====
    if (t > T.already - 0.2) {
      const pA = geoPath(v, geo.aral_hist);
      neonEdge(ctx, pA, 0.35 + 0.25 * Math.sin(t * 3), '#9ff5ff', U);
      const [ax, ay] = v.p(60.0, 45.3);
      mapFace(ctx, ax, ay, 170 * U * v.scaleAt(6.5, 0.4, 1.3), { s: pop(t, T.already + 0.5), mood: t > T.cotton ? 'sad' : 'worried', look: t > T.diverted ? [0.6, 0.7] : [0, 0.3] });
      if (t > T.y1960) {
        serif('early 1960s', W * 0.5, H * 0.12, t, T.y1960, { size: 52, color: Y });
        const draw = (name, t0, col) => (geo.rivers[name] || []).forEach((line) => {
          const pts = line.map(([lo, la]) => v.p(lo, la));
          drawOn(ctx, pts, ease.cam(inv(t, t0, t0 + 1.2)), { color: col, width: 6 * U, glow: 'rgba(80,200,255,0.9)' });
        });
        draw('Amu Darya', T.diverted - 0.4, '#4fc3ff'); draw('Syr Darya', T.diverted - 0.2, '#4fc3ff');
        label('Amu Darya', ...v.p(61.3, 40.6), t, T.amu, { size: 40, glow: '#2a9bd1' });
        label('Syr Darya', ...v.p(66.4, 44.4), t, T.syr + 0.2, { size: 40, glow: '#2a9bd1' });
        if (t > T.cotton) {
          for (let i = 0; i < 14; i++) {
            const [cx, cy] = v.p(60.5 + (rand(i) - 0.5) * 6 + (i % 2) * 4, 41.0 + (rand(i + 7) - 0.5) * 2.4);
            const s = pop(t, T.cotton + 0.2 + i * 0.05);
            if (s <= 0) continue;
            ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
            ctx.fillStyle = '#fff'; ctx.strokeStyle = '#6b5a3e'; ctx.lineWidth = 2 * U;
            for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(Math.cos(k * 1.57) * 9 * U, Math.sin(k * 1.57) * 9 * U, 9 * U, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
            ctx.restore();
          }
          hand('cotton', ...v.p(63.5, 40.0), t, T.cotton + 0.4, { size: 46 });
        }
      }
    }
  }
  function rulers(t) {
    ruler(ctx, W, H, [{ t: T.y1936, v: 1936 }, { t: T.y1948 + 0.6, v: 1948, d: 0.6 }, { t: T.y1954 + 0.6, v: 1954, d: 0.5 }], t, { y: 0.1, show: [T.y1936 + 0.3, T.town], U });
    ruler(ctx, W, H, [{ t: T.y1971, v: 1971 }], t, { y: 0.1, show: [T.y1971, T.onboard], U });
    ruler(ctx, W, H, [{ t: T.treaty, v: 1988 }], t, { y: 0.1, show: [T.treaty, T.worried], U });
  }
  function badgeRank(x, y, rk, t, t0) {
    const s = pop(t, t0); if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = Y; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 14 * U;
    ctx.beginPath(); ctx.arc(0, 0, 56 * U, 0, Math.PI * 2); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#1b1b1b'; ctx.font = `900 ${50 * U}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('#' + rk, 0, 3 * U);
    ctx.restore();
  }

  // ---------------------------------------------------------------- title / act cards
  function drawCard(c, t) {
    const a = clamp(inv(t, c.t0, c.t0 + 0.35)) * (1 - clamp(inv(t, c.t1 - 0.35, c.t1)));
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7);
    g.addColorStop(0, '#1a1f29'); g.addColorStop(1, '#05070a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = a * 0.12; ctx.globalCompositeOperation = 'screen'; ctx.drawImage(paper, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a;
    if (c.kind === 'archive') {
      // folder
      const s = ease.cam(clamp(inv(t, c.t0 + 0.2, c.t0 + 0.8))), fw = 980 * U, fh = 470 * U;
      ctx.save(); ctx.translate(W / 2, H * 0.55 + (1 - s) * 60 * U); ctx.rotate(-0.03);
      ctx.fillStyle = '#c9a86a'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40 * U;
      ctx.beginPath(); ctx.roundRect(-fw / 2, -fh / 2, fw, fh, 10 * U); ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.beginPath(); ctx.roundRect(-fw / 2, -fh / 2 - 40 * U, 220 * U, 60 * U, 10 * U); ctx.fill();
      ctx.restore();
      textFx(ctx, 'THE NIGHT ARCHIVE', W / 2, H * 0.24, { font: `700 ${64 * U}px "Libre Baskerville"`, t, t0: c.t0 + 0.2, per: 0.04, color: '#e9e2d0', glow: 'rgba(255,220,150,0.35)', glowBlur: 24 * U });
      if (t > T.file) {
        textFx(ctx, "TONIGHT'S FILE", W / 2, H * 0.47, { font: `700 ${30 * U}px Montserrat`, t, t0: T.file, per: 0.02, color: '#3a2a16', shadow: false });
        textFx(ctx, 'The Anthrax Island', W / 2, H * 0.58, { font: `700 ${60 * U}px "Libre Baskerville"`, t, t0: T.file + 0.6, per: 0.04, color: '#2c2214', shadow: false });
        stamp2(ctx, 'CLASSIFIED', W / 2 + 300 * U, H * 0.7, 40 * U, t, T.file + 1.6, { rot: -0.12 });
      }
    } else {
      textFx(ctx, c.n, W / 2, H * 0.42, { font: `800 ${34 * U}px Montserrat`, t, t0: c.t0 + 0.2, per: 0.03, color: Y });
      ctx.fillStyle = Y; ctx.fillRect(W / 2 - 60 * U * ease.cam(clamp(inv(t, c.t0 + 0.3, c.t0 + 0.8))), H * 0.45, 120 * U * ease.cam(clamp(inv(t, c.t0 + 0.3, c.t0 + 0.8))), 3 * U);
      textFx(ctx, c.title, W / 2, H * 0.56, { font: `700 ${74 * U}px "Libre Baskerville"`, t, t0: c.t0 + 0.5, per: 0.035, color: '#f0eadb', glow: 'rgba(255,220,150,0.3)', glowBlur: 20 * U });
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- frame
  function render(t) {
    const cNow = cam.at(t), cPrev = cam.at(t - 1 / FPS);
    const v = new View(W, H, cNow);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    const st = stageAt(t);
    const w = wipes.find(([wt]) => t >= wt && t < wt + 0.4);
    if (w) {
      const prev = w[1] === 'sat' ? 'relief' : 'sat';
      prev === 'sat' ? satellite(v, t) : reliefMap(v);
      const x = wipeX(W, inv(t, w[0], w[0] + 0.4));
      ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); w[1] === 'sat' ? satellite(v, t) : reliefMap(v); ctx.restore();
    } else st === 'sat' ? satellite(v, t) : reliefMap(v);
    vignette(ctx, W, H, 0.42);
    nightGrade(ctx, W, H, 0.18); // "night archive" mood
    overlays(t, v);
    rulers(t);
    const dz = Math.abs(cNow.z - cPrev.z) * FPS;
    if (dz > 2.2 && dz < 40) zoomBlur(ctx, W, H, clamp((dz - 2.2) / 5) * 0.55);
    if (w) wipeLine(ctx, W, H, inv(t, w[0], w[0] + 0.4), U);
    for (const c of cards) drawCard(c, t);
    ctx.save(); ctx.font = `500 ${13 * U}px Roboto`; ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.textAlign = 'right';
    ctx.fillText('Imagery: NASA GIBS · Sentinel-2 cloudless 2018 by EOX (CC BY-NC-SA 4.0) · Natural Earth', W - 12 * U, H - 10 * U);
    ctx.restore();
  }

  const sfx = [];
  for (let i = 1; i < KEYS.length; i++) { const a = KEYS[i - 1], b = KEYS[i]; if (b.ease === 'cam' && Math.abs(b.z - a.z) > 0.3) sfx.push([a.t, 'whoosh', Math.max(0.5, b.t - a.t), clamp(Math.abs(b.z - a.z) / 3, 0.3, 1)]); }
  for (const k of ['secret', 'lab', 'code', 'smallpox', 'quar', 'secret2']) sfx.push([T[k] + 0.4, 'stamp']);
  for (const k of ['island0', 'kant', 'docked', 'sverd', 'noone']) sfx.push([T[k], 'pop']);
  for (const k of ['km68', 'p1500', 'vacc', 'g400', 'l250', 'miles', 'pits', 'km15']) sfx.push([T[k], 'tick']);
  for (const w2 of wipes) sfx.push([w2[0], 'wipe']);
  for (const c of cards) sfx.push([c.t0, 'wipe']);
  return { render, duration: DURATION, sfx, music: true, vo: 'data/vo/vozrozhdeniya.mp3', cues: T };
}
