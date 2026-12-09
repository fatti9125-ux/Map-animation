// "The Anthrax Island" — full episode (edited VO, ~7:17), 16:9 long-form.
// Shot-based like the reference: a new shot every ~3–6 s that alternates formats
// (satellite map / relief map / illustrated 2.5D set / document macro / photo & quote card / infographic),
// each shot starting on the word that motivates it. All TEXT is queued and drawn last, in reserved lanes,
// with a dark halo — nothing is ever drawn over text and text is never placed on characters.
import {
  FPS, clamp, lerp, inv, ease, pop, life, rand, View, TileLayer, geoPath, regionColor,
  fillRegion, textFx, drawCaption, drawOn, bezierPts, arrowHead, sprite, contactShadow,
  zoomBlur, dirBlur, vignette, paperTexture, drawRelief,
} from '../src/core.js';
import { buildKit, buildKitV3, rodArms, mapFace, stickArms, pegPt, propInHand, shovel, flagCard, person, starBurst, prop, crowd as crowd0 } from '../src/characters.js';
import { routePts, pointAlong, ruler, pin, badge, counter, stamp2, wipeX, wipeLine, neonEdge, nightGrade } from '../src/mograph.js';
import { drawSet } from '../src/sets.js';

export const DURATION = 437.3;
const Y = '#F6EA1E', SOV = '#b3261e';
const ISLAND = [59.28, 45.13], KANTUBEK = [59.35, 45.22], RANGE = [59.25, 45.04];
const ARALSK = [61.67, 46.8], SVERD = [60.6, 56.84];
const TRAIN = [SVERD, [61.4, 55.15], [63.0, 54.0], [63.6, 53.2], [64.0, 51.0], [63.2, 48.8], [62.3, 47.6], ARALSK];
const SHIP = [[58.75, 44.25], [59.35, 44.62], [59.62, 45.05], [59.75, 45.5], [60.3, 46.05], [61.1, 46.5], [61.6, 46.76]];
const BOAT = [ARALSK, [60.9, 46.35], [60.1, 45.8], [59.6, 45.4], [59.36, 45.2]];

export async function create(canvas, W, H, cfg = {}) {
  const SHORT = !!cfg.short; // 9:16 summary short (spliced VO, own shot list)
  const ctx = canvas.getContext('2d');
  const U = Math.min(W, H) / 1080;
  const [manifest, geo, vo] = await Promise.all([
    fetch('../data/tiles/manifest.json').then((r) => r.json()),
    fetch('../data/geo/aral.json').then((r) => r.json()),
    fetch(SHORT ? '../data/vo/voz_short.json' : '../data/vo/voz_edit.json').then((r) => r.json()),
  ]);
  const BB = [25, 30, 95, 70];
  const gibs = new TileLayer('gibs', 2, 8, manifest, BB), eox = new TileLayer('eox', 8, 11, manifest, [55, 42, 64, 49]);
  const relief = new TileLayer('relief', 4, 10, manifest, BB);
  await Promise.all([gibs.load('../data/tiles'), eox.load('../data/tiles'), relief.load('../data/tiles')]);
  const kit = await buildKit();
  const k3 = await buildKitV3();
  // CAST = the user's 4K reference characters (peg v3: rounded-square head, boxy coat, rod arms, white hands)
  const V3MAP = { soldier: 'soldier_neutral', soldierStern: 'soldier_angry', officer: 'general_neutral', officerSmile: 'general_smile', sci: 'scientist_neutral', sciWorried: 'scientist_worried', sciSmile: 'scientist_smile', woman: 'woman_neutral', womanSmile: 'woman_smile', womanSick: 'woman_worried', doctor: 'doctor_neutral', doctorWorried: 'doctor_worried', v0: 'villager_neutral', v1: 'villagerW_neutral', v0s: 'villager_smile', v1s: 'villagerW_smile', v0w: 'villager_worried', v1w: 'villagerW_worried', w1d: 'villager_sad', hazmat: 'hazmat_neutral', official: 'official_neutral', officialWorried: 'official_worried', officialGrey: 'official_neutral', kid0: 'villagerW_smile', kid1: 'worker_smile', kid2: 'worker_neutral' };
  for (const [a, b] of Object.entries(V3MAP)) kit[a] = k3[b];
  const crowd = (c, people, o) => crowd0(c, people, { ...o, rod: true });
  const pose3 = (p) => (p === 'wave' ? 'up' : p);
  const hand3 = (x, y, h, bob = 0) => [x + 118 * h / 360, y - 108 * h / 360 + bob];
  const PLATE_NAMES = ['train', 'office', 'dock', 'deck', 'deckCabin', 'village', 'street', 'archive', 'cotton', 'room'];
  const PL = {};
  await Promise.all(PLATE_NAMES.map((n) => new Promise((res) => { const im = new Image(); im.onload = () => { PL[n] = im; res(); }; im.onerror = res; im.src = `../data/plates/${n}.jpg`; })));
  const paper = paperTexture(W >> 1, H >> 1);
  const off = document.createElement('canvas'); off.width = W; off.height = H; const octx = off.getContext('2d');

  // ------------------------------------------------------------ word cues
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const words = vo.words.map(([t, e, w]) => ({ t, e, w: norm(w) }));
  let cursor = 0;
  const at = (phrase, fb) => {
    const toks = phrase.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      if (words[i].t < cursor - 0.01) continue;
      if (toks.every((tk, j) => words[i + j] && words[i + j].w === tk)) { cursor = words[i].t; return words[i].t; }
    }
    console.warn('cue not found:', phrase); cursor = fb; return fb;
  };

  // ------------------------------------------------------------ text queue (drawn last, with halo)
  let TQ = [], LANES = { top: 0, bottom: 0 };
  const q = (fn, y = null, a = 1) => { TQ.push(fn); if (y != null) { if (y < H * 0.34) LANES.top = Math.max(LANES.top, a); else if (y > H * 0.74) LANES.bottom = Math.max(LANES.bottom, a); } };
  const vis = (t, t0) => clamp((t - t0) / 0.25);
  const title = (str, t, t0, o = {}) => q(() => textFx(ctx, str, o.x ?? W / 2, o.y ?? H * 0.13, { font: `700 ${(o.size || 62) * U}px "Libre Baskerville"`, t, t0, per: 0.03, color: o.color || '#fff', align: o.align || 'center', alpha: o.alpha ?? 1, halo: true }), o.y ?? H * 0.13, vis(t, t0));
  const sub = (str, t, t0, o = {}) => q(() => textFx(ctx, str, o.x ?? W / 2, o.y ?? H * 0.2, { font: `700 ${(o.size || 34) * U}px Montserrat`, t, t0, per: 0.02, color: o.color || Y, align: o.align || 'center', alpha: o.alpha ?? 1, halo: true }), o.y ?? H * 0.2, vis(t, t0));
  const tag = (str, x, y, t, t0, o = {}) => q(() => textFx(ctx, str, x, y, { font: `800 ${(o.size || 46) * U}px Montserrat`, t, t0, per: 0.03, glow: o.glow || null, glowBlur: 20 * U, color: o.color || '#fff', align: o.align || 'center', alpha: o.alpha ?? 1, halo: true, rot: o.rot || 0 }));
  const hand = (str, x, y, t, t0, o = {}) => q(() => textFx(ctx, str, x, y, { font: `700 ${(o.size || 44) * U}px Kalam`, t, t0, per: 0.03, rot: o.rot ?? -0.04, color: o.color || '#fff', align: o.align || 'center', alpha: o.alpha ?? 1, halo: true }));
  const num = (x, y, t, t0, dur, a, b, o = {}) => q(() => counter(ctx, x, y, t, t0, dur, a, b, { U, size: o.size || 60, suffix: o.suffix || '', color: o.color || Y, align: o.align || 'center', alpha: o.alpha ?? 1 }), y, vis(t, t0));
  const stampQ = (str, x, y, size, t, t0, o = {}) => q(() => stamp2(ctx, str, x, y, size * U, t, t0, o));
  const speech = (str, x, y, t, t0, tailTo) => q(() => {
    textFx(ctx, str, x, y, { font: `600 ${44 * U}px Fredoka`, t, t0, per: 0.03, stroke: '#1b1b1b', strokeW: 9 * U, halo: true });
    if (tailTo && t > t0 + 0.2) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4 * U; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 14 * U); ctx.lineTo(tailTo[0], tailTo[1]); ctx.stroke(); ctx.restore(); }
  });

  // ------------------------------------------------------------ drawing helpers
  const actor = (img, x, y, h, t, t0, o = {}) => {
    const s = t0 == null ? 1 : pop(t, t0, 0.25);
    if (s <= 0) return null;
    const slide = o.slide ? (1 - ease.cam(clamp((t - t0) / 0.45))) * o.slide * W : 0;
    const X = x + slide;
    contactShadow(ctx, X, y, h * 0.6, 0.45);
    ctx.save(); ctx.translate(X, y); ctx.scale(o.slide ? 1 : s, o.slide ? 1 : s); ctx.translate(-X, -y);
    sprite(ctx, img, X, y, h, { shadow: false, flip: !!o.flip });
    let rt = o.rt, lt = o.lt;
    if (o.hold) { rt = hand3(X, y, h, o.bob ? Math.sin(t * 7) * 8 * U : 0); }
    if (o.hold) propInHand(ctx, o.hold, rt[0], rt[1], h / 200, o.propRot || 0);
    rodArms(ctx, X, y, h, { left: pose3(o.left || 'rest'), right: o.hold ? 'hold' : pose3(o.right || 'rest'), lt, rt, t });
    ctx.restore();
    return { x: X, y, h };
  };
  const bio = (x, y, r, a = 1) => {
    if (r <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
    ctx.fillStyle = '#f2c230'; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = r * 0.1;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1b1b1b';
    for (let i = 0; i < 3; i++) { const a2 = -Math.PI / 2 + (i * Math.PI * 2) / 3; ctx.beginPath(); ctx.arc(Math.cos(a2) * r * 0.42, Math.sin(a2) * r * 0.42, r * 0.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const cloud = (x, y, r, t, t0, color = 'rgba(170,205,90,0.55)', dur = 1.8) => {
    const u = clamp((t - t0) / dur); if (u <= 0 || u >= 1) return;
    ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * u);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x + Math.cos(i * 0.9) * r * u * 0.9, y - r * u * 0.6 + Math.sin(i * 1.7) * r * 0.3 * u, r * (0.4 + 0.5 * u) * (0.7 + rand(i) * 0.4), 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  };
  const wind = (v, t, t0, center, span, dir, color = 'rgba(255,255,255,0.85)') => {
    ctx.save();
    for (let i = 0; i < 10; i++) {
      const ox = (rand(i) - 0.5) * span * 1.4, oy = (rand(i + 5) - 0.5) * span;
      const ph = ((t - t0) * 0.5 + rand(i + 9)) % 1;
      const p0 = v.p(center[0] + ox - dir[0] * span * 0.5 * (0.5 - ph), center[1] + oy + dir[1] * span * 0.5 * (0.5 - ph));
      const len = 90 * U;
      const pts = bezierPts(p0, [p0[0] + dir[0] * len * 0.5 + Math.sin(t * 3 + i) * 10 * U, p0[1] + dir[1] * len * 0.5], [p0[0] + dir[0] * len, p0[1] + dir[1] * len]);
      ctx.globalAlpha = clamp((t - t0) / 0.4) * Math.sin(Math.PI * ph);
      const h = drawOn(ctx, pts, 1, { color, width: 4 * U });
      if (h) arrowHead(ctx, h.head, h.ang, 12 * U, color);
    }
    ctx.restore();
  };
  const ring = (v, center, km, u, color) => {
    const pts = []; const [lo, la] = center;
    for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2; pts.push(v.p(lo + (Math.cos(a) * km) / (111.3 * Math.cos((la * Math.PI) / 180)), la + (Math.sin(a) * km) / 111.3)); }
    drawOn(ctx, pts, ease.cam(u), { color, width: 4 * U, dash: [14 * U, 10 * U], glow: color });
  };
  const trainSide = (x, y, h, n = 8) => { // side view, moving right->left
    const lw = h * (kit.loco.width / kit.loco.height), ww = h * 0.92 * (kit.wagon.width / kit.wagon.height);
    ctx.drawImage(kit.loco, x, y - h, lw, h);
    for (let i = 0; i < n; i++) ctx.drawImage(kit.wagon, x + lw + i * ww * 0.98, y - h * 0.92, ww, h * 0.92);
    return lw + n * ww;
  };
  const trainMap = (v, u, scale = 2) => {
    const pts = routePts(v, TRAIN, 8);
    for (let i = 7; i >= 0; i--) {
      const qq = pointAlong(pts, clamp(u - i * 0.012 * scale));
      const img = i === 0 ? kit.loco : kit.wagon;
      ctx.save(); ctx.translate(qq.p[0], qq.p[1]); ctx.rotate(qq.ang + Math.PI);
      const hh = 26 * U * scale, ww = hh * (img.width / img.height);
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 6 * U; ctx.drawImage(img, -ww / 2, -hh / 2, ww, hh); ctx.restore();
    }
  };
  const paperSheet = (x, y, w, h, t, t0, rot = -0.03) => {
    const s = pop(t, t0, 0.3); if (s <= 0) return false;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30 * U; ctx.shadowOffsetY = 10 * U;
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#f0e2c0'); g.addColorStop(1, '#d8c08f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6 * U); ctx.fill();
    ctx.restore(); return true;
  };
  const desk = () => { if (NOBG) return; // document backdrop: dark wood desk with lamp light
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1b12'); g.addColorStop(1, '#140d08'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,220,170,0.05)'; ctx.lineWidth = 3 * U; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.moveTo(0, rand(i) * H); ctx.bezierCurveTo(W * 0.3, rand(i) * H + 20, W * 0.6, rand(i) * H - 20, W, rand(i) * H + 10); ctx.stroke(); }
    const r = ctx.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, W * 0.6); r.addColorStop(0, 'rgba(255,200,130,0.25)'); r.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
  };
  let NOBG = false;
  const bgSet = (name, u, o = {}) => { // soft, out-of-focus scene behind cards/infographics (no plain colour, no grid)
    ctx.save(); ctx.filter = `blur(${(o.blur ?? 7) * U}px)`; drawSet(ctx, W, H, name, u, { push: 0.04, opts: o.opts || {} }); ctx.restore();
    ctx.fillStyle = `rgba(12,9,6,${o.dark ?? 0.4})`; ctx.fillRect(0, 0, W, H);
  };
  const panel = () => { if (NOBG) return; const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7); g.addColorStop(0, '#1c2433'); g.addColorStop(1, '#070a10'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(120,170,220,0.07)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 40 * U) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 40 * U) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } };

  // ------------------------------------------------------------ map rendering
  const satC = document.createElement('canvas'); satC.width = W; satC.height = H; const sctx = satC.getContext('2d');
  function seaFill(c, v, lvl) {
    if (lvl <= 0) return;
    const p = geoPath(v, geo.aral_hist);
    c.save(); c.globalAlpha = lvl; c.fillStyle = '#1f6878'; c.fill(p, 'evenodd');
    c.globalAlpha = lvl * 0.5; c.strokeStyle = '#9fe0e8'; c.lineWidth = 2 * U; c.stroke(p); c.restore();
  }
  function drawSat(c, v, lvl) {
    sctx.fillStyle = '#0f4351'; sctx.fillRect(0, 0, W, H);
    gibs.draw(sctx, v); eox.draw(sctx, v, clamp((v.cam.z - 7.6) / 0.6));
    seaFill(sctx, v, lvl);
    c.drawImage(satC, 0, 0);
  }
  function drawMap(c, v, style, lvl) {
    if (style === 'relief') drawRelief(c, v, geo.land, relief, paper, { land: '#cfb98c', sea: '#6b939a', shade: v.cam.z > 8.5 ? 'brightness(1.65) contrast(1.0)' : 'brightness(1.5) contrast(1.2)' });
    else drawSat(c, v, lvl);
  }

  // ------------------------------------------------------------ shot list
  const SHOTS = [];
  let lastKey = null;
  const shot = (t0, fmt, spec) => SHOTS.push({ t0, fmt, key: lastKey, ...spec });
  const C = {};
  const cue = (k, phrase, fb) => { lastKey = k; return (C[k] = at(phrase, fb)); };

  if (!SHORT) {
  // ===== cold open =====
  shot(cue('open', 'In the spring', 0), 'set', { set: 'railNight', push: 0.05, draw(t, lt, u, s) {
    const x = W * 1.05 - lt * W * 0.1;
    trainSide(x, H * 0.815, 165 * U, 9);
    for (let i = 0; i < 6; i++) { const px = ((W * 1.2 - lt * W * 0.35 + i * W * 0.3) % (W * 1.4)) - W * 0.2; ctx.fillStyle = '#1a140f'; ctx.fillRect(px, H * 0.42, 8 * U, H * 0.4); ctx.fillRect(px - 30 * U, H * 0.44, 68 * U, 5 * U); }
    for (let i = 0; i < 5; i++) { const pu = ((lt * 0.4 + i * 0.2) % 1); ctx.save(); ctx.globalAlpha = (1 - pu) * 0.35; ctx.fillStyle = '#cfd3da'; ctx.beginPath(); ctx.arc(x + 70 * U + pu * 120 * U, H * 0.815 - 130 * U - pu * 90 * U, (16 + pu * 50) * U, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    title('Spring 1988', t, s.t0 + 0.2, { y: H * 0.14 }); sub('USSR', t, s.t0 + 0.6, { y: H * 0.205 });
    if (t > C.secret) stampQ('TOP SECRET', W * 0.62, H * 0.42, 74, t, C.secret + 0.1, { rot: -0.08 });
  } });
  cue('secret', 'in secret', 7.2);
  shot(cue('carry', 'It was carrying', 8.9), 'set', { set: 'wagonIn', push: 0.1, draw(t, lt, u, s) {
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) sprite(ctx, kit.canister, W * (0.1 + i * 0.15) + r * 60 * U, H * (0.8 + r * 0.14), (230 + r * 50) * U * pop(t, s.t0 + 0.1 + (r * 5 + i) * 0.05), { anchor: 'bottom' });
    actor(kit.soldierStern, W * 0.9, H * 0.98, 520 * U, t, null, { hold: 'rifle' });
    if (t > C.anthrax) bio(W * 0.5, H * 0.3, 54 * U * pop(t, C.anthrax));
    num(W * 0.5, H * 0.14, t, s.t0 + 0.6, 0.8, 0, 100, { suffix: 's of tons' }); sub('of anthrax', t, C.anthrax + 0.1, { y: H * 0.205 });
  } });
  cue('anthrax', 'of anthrax', 11);
  shot(cue('dest', 'Its destination', 12.8), 'map', { style: 'sat', from: [62, 50, 5.2], cam: [60.2, 45.8, 6.3], snap: 1.4, sea: 1, draw(t, lt, u, s, v) {
    if (t > C.island0) { const [x, y] = v.p(...ISLAND); q(() => pin(ctx, x, y, t, C.island0, { U })); }
    title('an island in the middle of a sea', t, s.t0 + 1.6, { y: H * 0.13, size: 48 });
  } });
  cue('island0', 'an island in', 14);
  shot(cue('remote', 'a place so remote', 17), 'map', { style: 'sat', cam: [59.3, 45.15, 9.4], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND);
    fillRegion(ctx, geoPath(v, geo.island), { color: '#d9b56a', a: 1 }, { alpha: 0.5, lw: 3 * U, rim: 0.9, glow: 12 * U });
    ring(v, ISLAND, 16, inv(t, s.t0 + 0.3, s.t0 + 1.1), '#ff3b4d');
    mapFace(ctx, ix, iy, 120 * U, { s: pop(t, s.t0 + 0.4), mood: 'sly', look: [0.6, 0.2] });
    sub('REMOTE', t, s.t0 + 0.5, { x: W * 0.2, y: H * 0.16, size: 40 }); sub('GUARDED', t, C.guarded + 0.1, { x: W * 0.8, y: H * 0.16, size: 40, color: '#ff6b7a' });
  } });
  cue('guarded', 'so guarded', 19);
  shot(cue('buried', 'stay buried forever', 23.3), 'set', { set: 'pitNight', push: 0.08, draw(t, lt, u, s) {
    ctx.fillStyle = '#1b140c'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.8, 210 * U, 60 * U, 0, 0, Math.PI * 2); ctx.fill();
    sprite(ctx, kit.canister, W * 0.5, H * 0.66 + ease.cam(clamp(lt / 1.4)) * 140 * U, 160 * U, { anchor: 'center', alpha: 1 - clamp((lt - 1.2) / 0.3) });
    actor(kit.soldier, W * 0.22, H * 0.97, 430 * U, t, null, { hold: 'rifle' }); actor(kit.soldierStern, W * 0.8, H * 0.97, 430 * U, t, null, {});
    title('buried forever', t, s.t0 + 0.2);
  } });
  shot(cue('problem', 'There was just one problem', 24.96), 'map', { style: 'sat', cam: [59.8, 45.4, 7.1], snap: 0.6, sea: (t) => 1 - 0.85 * ease.cam(inv(t, C.leaving + 0.2, C.leaving + 2.2)), draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND);
    mapFace(ctx, ix, iy, 110 * U, { s: pop(t, s.t0 + 0.2), mood: t > C.leaving + 0.6 ? 'shock' : 'worried', sweat: true, look: [0.9, 0.3] });
    title('just one problem', t, s.t0 + 0.2, { size: 48 });
    if (t > C.leaving) sub('the sea was leaving', t, C.leaving + 0.1, { y: H * 0.2, size: 38 });
  } });
  cue('leaving', 'The sea was leaving', 27.8);
  shot(cue('tSecret', 'a secret island', 29.9), 'card', { draw(t, lt, u, s) {
    bgSet('office', u); polaroid(W * 0.5, H * 0.55, 560 * U, t, s.t0, -0.04, [59.3, 45.15, 9.8], 1);
    stampQ('CLASSIFIED', W * 0.62, H * 0.66, 56, t, s.t0 + 0.45, { rot: -0.12 });
    title('a secret island', t, s.t0 + 0.1, { size: 50 });
  } });
  shot(cue('tShip', 'a ship that sailed', 31.6), 'set', { set: 'deck', push: 0.08, draw(t, lt, u, s) {
    const x = W * 0.2 + lt * 60 * U;
    sprite(ctx, kit.ship, x, H * 0.47, 120 * U, { anchor: 'center', alpha: 0.9 });
    actor(kit.woman, W * 0.62, H * 0.98, 520 * U, t, null, { hold: 'jar' });
    title('a ship that sailed too close', t, s.t0 + 0.1, { size: 46 });
  } });
  shot(cue('tDay', 'and the day', 34.2), 'map', { style: 'sat', cam: [59.3, 45.1, 9.6], snap: 0.4, sea: 0, draw(t, lt, u, s, v) {
    pits(v, t, s.t0 + 0.3, -1, true);
    title('the day the sea gave everything back', t, s.t0 + 0.2, { size: 44 });
  } });

  // ===== the Aral Sea =====
  shot(cue('y65', '65 years ago', 38), 'map', { style: 'sat', from: [60, 45.4, 9], cam: [60.6, 45.4, 5.9], snap: 1.2, sea: 1, draw(t, lt, u, s, v) {
    neonEdge(ctx, geoPath(v, geo.aral_hist), Math.sin(Math.PI * clamp(inv(t, s.t0 + 1.0, s.t0 + 2.0))), '#9ff5ff', U);
    title('65 years ago', t, s.t0 + 0.2, { size: 50 });
    const [ax, ay] = v.p(60.0, 45.2); tag('Aral Sea', ax, ay, t, s.t0 + 1.2, { glow: '#29a6c9', size: 50 });
    if (t > C.fourth) { const bx = W * 0.82, by = H * 0.42; rankBadge(bx, by, Math.round(lerp(1, 4, ease.out(inv(t, C.fourth, C.fourth + 0.8)))), t, C.fourth); hand('largest lake on Earth', bx, by + 92 * U, t, C.fourth + 0.4, { size: 38 }); }
    if (t > C.km68) num(W * 0.18, H * 0.45, t, C.km68, 0.9, 0, 68000, { suffix: ' km²', size: 54 });
  } });
  cue('fourth', 'fourth largest', 39.6); cue('km68', '68,000', 41.2);
  shot(cue('kaz', 'Kazakhstan', 45.6), 'map', { style: 'sat', cam: [62.5, 45.2, 5.3], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.kazakhstan), regionColor([{ t: s.t0, color: '#d9b13b' }], t), { alpha: 0.45, lw: 3 * U, rim: 0.9, glow: 8 * U });
    fillRegion(ctx, geoPath(v, geo.uzbekistan), regionColor([{ t: C.uzb, color: '#3fb26b' }], t), { alpha: 0.45, lw: 3 * U, rim: 0.9, glow: 8 * U });
    const [kx, ky] = v.p(68.5, 48.4), [ux, uy] = v.p(63.8, 41.4);
    mapFace(ctx, kx, ky, 120 * U, { s: pop(t, s.t0 + 0.3), look: [-0.9, 0.4], mood: 'neutral' });
    mapFace(ctx, ux, uy, 110 * U, { s: pop(t, C.uzb + 0.3), look: [-0.6, -0.8], mood: 'happy' });
    tag('Kazakhstan', kx, ky - 110 * U, t, s.t0 + 0.2, { size: 40 }); tag('Uzbekistan', ux, uy + 125 * U, t, C.uzb, { size: 40 });
  } });
  cue('uzb', 'Uzbekistan', 47);
  shot(cue('near', 'Near its middle', 50.5), 'map', { style: 'sat', cam: [59.3, 45.15, 9.5], snap: 1.3, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND);
    fillRegion(ctx, geoPath(v, geo.island), regionColor([{ t: s.t0 + 1.3, color: '#e6c27a' }], t), { alpha: 0.45, lw: 3 * U, rim: 0.9, glow: 12 * U });
    mapFace(ctx, ix, iy, 110 * U, { s: pop(t, s.t0 + 1.6), mood: 'happy', look: [0, 0.2] });
    if (t > C.hopeful) title('Vozrozhdeniya', t, C.hopeful + 0.6, { size: 60 });
    if (t > C.rebirth) hand('Russian for "Rebirth"', W / 2, H * 0.22, t, C.rebirth + 0.4, { size: 40, color: Y, rot: 0 });
  } });
  cue('hopeful', 'hopeful name', 53.3); cue('rebirth', 'it means rebirth', 57.6);
  shot(cue('military', 'The Soviet military', 59.8), 'set', { set: 'office', push: 0.07, draw(t, lt, u, s) {
    actor(kit.officer, W * 0.62, H * 1.02, 640 * U, t, s.t0, { slide: 0.3, right: 'hold', rt: [W * 0.4, H * 0.42] });
    speech('Perfect.', W * 0.8, H * 0.3, t, s.t0 + 1.2, [W * 0.72, H * 0.38]);
  } });
  shot(cue('distance', 'Distance', 63.4), 'map', { style: 'sat', cam: [60.2, 45.6, 7.3], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND);
    [[61.67, 46.8], [58.0, 43.9], [61.2, 44.2], [58.4, 46.4]].forEach((ll, i) => drawOn(ctx, [[ix, iy], v.p(...ll)], ease.cam(inv(t, s.t0 + i * 0.1, s.t0 + 0.6 + i * 0.1)), { color: '#fff', width: 3 * U, dash: [10 * U, 8 * U] }));
    num(W * 0.8, H * 0.14, t, s.t0 + 0.3, 0.7, 0, 190, { suffix: ' km to shore', size: 44 });
    if (t > C.water) for (let i = 0; i < 3; i++) { const r = ((t - C.water) * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - r) * 0.8; ctx.strokeStyle = '#9fe0e8'; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.ellipse(ix, iy, (40 + 220 * r) * U, (46 + 250 * r) * U, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    if (t > C.nobody) { badge(ctx, W * 0.18, H * 0.18, 40 * U, t, C.nobody + 0.2, false); sub('nobody nearby', t, C.nobody + 0.3, { x: W * 0.18, y: H * 0.29, size: 30 }); }
  } });
  cue('water', 'water on every side', 64.5); cue('nobody', 'nobody nearby', 66.5);

  // ===== Aralsk-7 =====
  shot(cue('y1936', 'In the summer of 1936', 68.7), 'map', { style: 'relief', cam: [59.8, 45.6, 8.3], snap: 0.6, wipe: true, draw(t, lt, u, s, v) {
    const bp = routePts(v, BOAT, 6), uu = ease.cam(inv(t, s.t0 + 1.2, s.t0 + 4.5));
    drawOn(ctx, bp, uu, { color: '#7a2020', width: 3 * U, dash: [10 * U, 8 * U] });
    const qq = pointAlong(bp, uu); sprite(ctx, kit.ship, qq.p[0], qq.p[1], 44 * U, { anchor: 'center', flip: true });
    q(() => ruler(ctx, W, H, [{ t: s.t0, v: 1936 }], t, { y: 0.11, show: [s.t0 + 0.3, s.t1], U }), H * 0.11);
    sub('the Red Army', t, C.redArmy + 0.1, { y: H * 0.2, size: 36, color: '#ff6b5a' });
  } });
  cue('redArmy', 'the Red Army', 71.6);
  shot(cue('bio', 'biological weapons', 75.6), 'set', { set: 'desert', push: 0.07, draw(t, lt, u, s) {
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(W * 0.46, H * 0.56, 12 * U, H * 0.12);
    sprite(ctx, kit.canister, W * 0.47, H * 0.57, 120 * U, { anchor: 'bottom' });
    cloud(W * 0.47, H * 0.45, 140 * U, t, s.t0 + 0.6, 'rgba(180,210,90,0.6)', 2.2);
    actor(kit.sci, W * 0.16, H * 1.0, 480 * U, t, null, { hold: 'clipboard' }); actor(kit.soldier, W * 0.86, H * 1.0, 460 * U, t, null, {});
    bio(W * 0.5, H * 0.2, 46 * U * pop(t, s.t0 + 0.2)); sub('biological weapons tests', t, s.t0 + 0.3, { y: H * 0.32, size: 36 });
  } });
  shot(cue('y1948', 'In 1948', 77.8), 'map', { style: 'relief', cam: [59.3, 45.13, 10.2], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    const [lx, ly] = v.p(59.3, 45.1); sprite(ctx, kit.lab, lx, ly, 150 * U * pop(t, C.lab), {});
    q(() => ruler(ctx, W, H, [{ t: s.t0, v: 1948 }], t, { y: 0.11, show: [s.t0 + 0.2, s.t1], U }), H * 0.11);
    if (t > C.lab) stampQ('TOP SECRET', W * 0.8, H * 0.78, 52, t, C.lab + 0.6, { rot: -0.1 });
  } });
  cue('lab', 'top-secret laboratory', 79);
  shot(cue('y1954', 'By 1954', 82.4), 'doc', { draw(t, lt, u, s) {
    bgSet('office', u);
    q(() => textFx(ctx, 'CODE NAME', W * 0.5, H * 0.44, { font: `700 ${34 * U}px Montserrat`, t, t0: s.t0 + 0.3, per: 0.02, color: Y, halo: true }));
    stampQ('ARALSK-7', W * 0.5, H * 0.6, 92, t, C.code + 0.05, { rot: -0.07, color: '#b3261e' });
    title('1954', t, s.t0 + 0.1);
  } });
  cue('code', 'Aralsk-7', 85.5);
  shot(cue('town', 'A whole town', 88.4), 'map', { style: 'relief', cam: [59.33, 45.18, 10.4], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    const [lx, ly] = v.p(59.3, 45.1); sprite(ctx, kit.lab, lx, ly, 150 * U, {});
    for (let i = 0; i < 12; i++) { const [hx, hy] = v.p(KANTUBEK[0] - 0.06 + (i % 4) * 0.035 + (Math.floor(i / 4) % 2) * 0.017, KANTUBEK[1] + 0.025 - Math.floor(i / 4) * 0.022); sprite(ctx, kit.house, hx, hy, 60 * U * pop(t, s.t0 + 0.4 + i * 0.06), {}); }
    if (t > C.kant) { const [px, py] = v.p(KANTUBEK[0] + 0.12, KANTUBEK[1] + 0.06); q(() => pin(ctx, px, py, t, C.kant, { label: 'Kantubek', U, side: 1 })); }
  } });
  cue('kant', 'Kantubek', 91.5);
  shot(cue('p1500', 'About 1500', 92.6), 'set', { set: 'street', push: 0.06, draw(t, lt, u, s) {
    crowd(ctx, [kit.sci, kit.sciSmile], { rows: 2, perRow: 3, x0: W * 0.02, x1: W * 0.36, yBack: H * 0.7, yFront: H * 0.92, hBack: 230 * U, hFront: 300 * U, t, t0: C.sci, hold: 'clipboard', seed: 2 });
    crowd(ctx, [kit.soldier, kit.soldierStern], { rows: 2, perRow: 3, x0: W * 0.34, x1: W * 0.66, yBack: H * 0.7, yFront: H * 0.92, hBack: 230 * U, hFront: 300 * U, t, t0: C.sold, hold: 'rifle', seed: 5 });
    crowd(ctx, [kit.v0s, kit.v1s, kit.kid0, kit.kid1, kit.v1, kit.kid2], { rows: 2, perRow: 3, x0: W * 0.64, x1: W * 0.98, yBack: H * 0.7, yFront: H * 0.92, hBack: 210 * U, hFront: 290 * U, t, t0: C.fam, wave: true, seed: 9 });
    num(W / 2, H * 0.13, t, s.t0 + 0.2, 0.9, 0, 1500, { suffix: ' people', size: 60 });
    sub('scientists', t, C.sci, { x: W * 0.19, y: H * 0.22, size: 30 }); sub('soldiers', t, C.sold, { x: W * 0.5, y: H * 0.22, size: 30 }); sub('families', t, C.fam, { x: W * 0.81, y: H * 0.22, size: 30 });
  } });
  cue('sci', 'scientists', 95.4); cue('sold', 'soldiers', 96.4); cue('fam', 'their families', 97.2);
  shot(cue('range', 'on the test range', 98.8), 'set', { set: 'desert', push: 0.1, draw(t, lt, u, s) {
    for (let i = 0; i < 4; i++) { const x = W * (0.2 + i * 0.2); sprite(ctx, kit.canister, x, H * 0.66, 90 * U * pop(t, s.t0 + 0.2 + i * 0.1), { anchor: 'bottom' }); cloud(x, H * 0.52, 120 * U, t, s.t0 + 0.8 + i * 0.35, i % 2 ? 'rgba(200,220,100,0.55)' : 'rgba(170,200,80,0.55)', 2.4); }
    title('the test range', t, s.t0 + 0.1, { size: 48 });
    if (t > C.deadly) sub('some of the deadliest diseases known', t, C.deadly, { y: H * 0.2, size: 32, color: '#ff8a7a' });
  } });
  cue('deadly', 'deadliest', 101.7);
  shot(cue('rule', 'There was one safety rule', 104.7), 'doc', { draw(t, lt, u, s) {
    bgSet('desert', u, { dark: 0.3 });
    q(() => textFx(ctx, 'SAFETY RULE', W * 0.5, H * 0.42, { font: `700 ${50 * U}px "Libre Baskerville"`, t, t0: s.t0 + 0.3, per: 0.03, color: '#fff', halo: true }));
    q(() => textFx(ctx, 'No. 1', W * 0.5, H * 0.56, { font: `700 ${96 * U}px "Libre Baskerville"`, t, t0: s.t0 + 0.7, per: 0.05, color: Y, halo: true }));
  } });
  shot(cue('colonel', 'A former Soviet colonel', 107), 'set', { set: 'office', push: 0.06, draw(t, lt, u, s) {
    actor(kit.officerSmile, W * 0.3, H * 1.04, 680 * U, t, s.t0, { slide: -0.3, right: 'up' });
    q(() => { textFx(ctx, '“Only when the wind', W * 0.68, H * 0.36, { font: `700 ${46 * U}px "Libre Baskerville"`, t, t0: C.only, per: 0.025, halo: true }); textFx(ctx, 'blew south.”', W * 0.68, H * 0.45, { font: `700 ${46 * U}px "Libre Baskerville"`, t, t0: C.only + 0.5, per: 0.025, halo: true }); textFx(ctx, '— a former Soviet colonel', W * 0.68, H * 0.53, { font: `700 ${26 * U}px Montserrat`, color: Y, t, t0: C.only + 1.0, per: 0.015, halo: true }); });
  } });
  cue('only', 'They only tested', 110.9);
  shot(cue('south', 'blowing south', 112.6), 'map', { style: 'relief', cam: [59.3, 45.15, 9.9], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    wind(v, t, s.t0, ISLAND, 0.22, [0, 1], 'rgba(255,255,255,0.95)');
    const [nx, ny] = v.p(KANTUBEK[0], KANTUBEK[1] + 0.02);
    for (let i = 0; i < 8; i++) { const [px, py] = v.p(KANTUBEK[0] - 0.05 + i * 0.014, KANTUBEK[1] + 0.03); person(ctx, px, py, 46 * U, { s: pop(t, s.t0 + 0.2 + i * 0.04) }); }
    if (t > C.away) { badge(ctx, W * 0.82, H * 0.3, 40 * U, t, C.away, true); sub('people stayed north', t, C.away + 0.2, { x: W * 0.82, y: H * 0.42, size: 28 }); }
    hand('N ↑', W * 0.1, H * 0.15, t, s.t0 + 0.2, { size: 44, rot: 0 }); sub('wind', t, s.t0 + 0.3, { x: W * 0.1, y: H * 0.85, size: 30, color: '#fff' });
  } });
  cue('away', 'away from where people lived', 114.6);
  shot(cue('worked', 'The rule worked', 117.4), 'map', { style: 'relief', cam: [59.7, 45.3, 8.3], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    const sp = pointAlong(routePts(v, SHIP, 6), 0.08 + 0.12 * ease.cam(inv(t, C.stayed, s.t1)));
    if (t > C.stayed) { sprite(ctx, kit.ship, sp.p[0], sp.p[1], 50 * U * pop(t, C.stayed), { anchor: 'center' }); hand('?', sp.p[0] + 50 * U, sp.p[1] - 60 * U, t, C.stayed + 0.6, { size: 64, rot: 0 }); }
    title('as long as everyone stayed', t, s.t0 + 0.2, { size: 44 }); title('where they were supposed to be', t, s.t0 + 1.2, { size: 44, y: H * 0.2 });
  } });
  cue('stayed', 'stayed exactly', 120.4);

  // ===== the ship =====
  shot(cue('banned', 'Ships were banned', 123.9), 'map', { style: 'sat', cam: [59.6, 45.3, 8.0], snap: 0.6, sea: 1, wipe: true, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 10 * U });
    ring(v, ISLAND, 40, inv(t, s.t0 + 0.3, s.t0 + 1.2), '#ff3b4d');
    num(W * 0.82, H * 0.14, t, C.km40, 0.6, 0, 40, { suffix: ' km', size: 54, color: '#ff6b7a' }); sub('no ships', t, C.km40 + 0.3, { x: W * 0.82, y: H * 0.22, size: 30, color: '#fff' });
  } });
  cue('km40', '40 kilometers', 126.1);
  shot(cue('y1971', 'in the summer of 1971', 129.3), 'map', { style: 'sat', cam: [59.9, 45.3, 7.4], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    const pts = routePts(v, SHIP, 8), uu = 0.05 + 0.15 * ease.cam(inv(t, s.t0 + 0.4, s.t1));
    drawOn(ctx, pts, uu, { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U] });
    const sp = pointAlong(pts, uu); sprite(ctx, kit.ship, sp.p[0], sp.p[1], 60 * U, { anchor: 'center' });
    q(() => ruler(ctx, W, H, [{ t: s.t0, v: 1971 }], t, { y: 0.11, show: [s.t0 + 0.2, s.t1], U }), H * 0.11);
    if (t > C.lev) tag('the Lev Berg', W * 0.8, H * 0.82, t, C.lev + 0.2, { size: 40 });
  } });
  cue('lev', 'called the', 133.6);
  shot(cue('onboard', 'On board was', 137.3), 'set', { set: 'deck', push: 0.09, draw(t, lt, u, s) {
    const a = actor(kit.womanSmile, W * 0.58, H * 1.02, 600 * U, t, s.t0, { slide: 0.3, hold: 'jar', bob: t > C.samples });
    if (t > C.twice) { badge(ctx, W * 0.2, H * 0.32, 60 * U, t, C.twice, true); sub('twice a day', t, C.twice + 0.2, { x: W * 0.2, y: H * 0.47, size: 34 }); }
    sub('collect samples', t, C.samples, { x: W * 0.2, y: H * 0.15, size: 34, color: '#fff' });
  } });
  cue('samples', 'collect samples', 140.5); cue('twice', 'twice a day', 143.4);
  shot(cue('passed', 'At one point', 145), 'map', { style: 'sat', cam: [59.55, 45.15, 8.7], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND), [ex, ey] = v.p(59.62, 45.05);
    const pts = routePts(v, SHIP, 8), uu = 0.18 + 0.22 * ease.cam(inv(t, s.t0, C.aug6));
    drawOn(ctx, pts, uu, { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U] });
    const sp = pointAlong(pts, uu); sprite(ctx, kit.ship, sp.p[0], sp.p[1], 60 * U, { anchor: 'center' });
    fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 10 * U });
    if (t > C.km15) { drawOn(ctx, [[ix, iy], [ex, ey]], ease.cam(inv(t, C.km15, C.km15 + 0.5)), { color: Y, width: 4 * U, dash: [10 * U, 8 * U] }); num(W * 0.8, H * 0.15, t, C.km15 + 0.2, 0.6, 0, 15, { suffix: ' km', size: 60 }); wind(v, t, C.km15 + 0.3, [59.45, 45.1], 0.2, [1, 0], 'rgba(200,240,120,0.85)'); }
    mapFace(ctx, ix, iy, 100 * U, { s: pop(t, s.t0 + 0.3), mood: t > C.km15 ? 'shock' : 'worried', look: [0.9, 0] });
  } });
  cue('km15', '15 kilometers from the island', 147.6);
  shot(cue('aug6', 'On August 6th', 151.2), 'set', { set: 'deck', push: 0.06, draw(t, lt, u, s) {
    ctx.save(); ctx.fillStyle = 'rgba(40,20,60,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    actor(kit.womanSick, W * 0.3, H * 1.03, 640 * U, t, null, { left: 'up', right: 'up' });
    title('August 6, 1971', t, s.t0 + 0.1, { size: 48, x: W * 0.68 });
    [[C.fever, 'fever'], [C.head, 'headache'], [C.muscles, 'aching muscles']].forEach(([t0, str], i) => { if (t > t0) { badge(ctx, W * 0.6, H * (0.34 + i * 0.17), 34 * U, t, t0, false); sub(str, t, t0 + 0.1, { x: W * 0.66, y: H * (0.355 + i * 0.17), size: 34, align: 'left', color: '#fff' }); } });
  } });
  cue('fever', 'Fever', 154.7); cue('head', 'headache', 155.2); cue('muscles', 'aching muscles', 156.1);
  shot(cue('aug11', 'On August 11th', 157.9), 'map', { style: 'sat', cam: [61.2, 46.5, 8.0], snap: 0.8, sea: 1, draw(t, lt, u, s, v) {
    const pts = routePts(v, SHIP, 8), uu = 0.45 + 0.55 * ease.cam(inv(t, s.t0 + 0.2, s.t0 + 3.5));
    drawOn(ctx, pts, uu, { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U] });
    const sp = pointAlong(pts, uu); sprite(ctx, kit.ship, sp.p[0], sp.p[1], 60 * U, { anchor: 'center' });
    const [ax, ay] = v.p(...ARALSK); q(() => pin(ctx, ax, ay, t, C.docked, { label: 'Aralsk', date: 'August 11, 1971', U, side: -1 }));
  } });
  cue('docked', 'the ship docked', 159.5);
  shot(cue('rash', 'Then a rash appeared', 162.9), 'set', { set: 'clinic', push: 0.07, draw(t, lt, u, s) {
    const a = actor(kit.womanSick, W * 0.34, H * 1.03, 660 * U, t, null, {});
    ctx.save(); ctx.globalAlpha = clamp((t - s.t0 - 0.3) / 0.6); ctx.fillStyle = '#d8423a';
    for (let i = 0; i < 28; i++) { const p2 = [a.x + (rand(i) - 0.5) * a.h * 0.3, a.y - a.h * (0.58 + rand(i + 4) * 0.2)]; ctx.beginPath(); ctx.arc(p2[0], p2[1], 5 * U, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    actor(kit.doctorWorried, W * 0.78, H * 1.0, 560 * U, t, s.t0 + 0.4, { slide: 0.3, hold: 'clipboard' });
    stampQ('SMALLPOX', W * 0.6, H * 0.24, 80, t, C.smallpox + 0.2, { rot: -0.08 });
  } });
  cue('smallpox', 'It was smallpox', 164.8);
  shot(cue('ten', 'Ten people caught it', 167.1), 'info', { draw(t, lt, u, s) {
    bgSet('clinic', u, { dark: 0.45 });
    for (let i = 0; i < 10; i++) {
      const x = W * (0.14 + (i % 5) * 0.18), y = H * (i < 5 ? 0.5 : 0.84), dead = i >= 7 && t > C.three + 0.3 + (i - 7) * 0.15;
      ctx.save(); if (dead) { ctx.translate(x, y); ctx.rotate(-1.3 * clamp((t - C.three - 0.3 - (i - 7) * 0.15) / 0.25)); ctx.translate(-x, -y); }
      sprite(ctx, dead ? kit.w1d : [kit.v0w, kit.v1w][i % 2], x, y, 220 * U * pop(t, s.t0 + 0.1 + i * 0.06), { shadow: false });
      if (!dead) rodArms(ctx, x, y, 220 * U * pop(t, s.t0 + 0.1 + i * 0.06), { t });
      ctx.restore();
    }
    num(W * 0.3, H * 0.12, t, s.t0 + 0.2, 0.6, 0, 10, { suffix: ' infected', size: 52 });
    if (t > C.three) num(W * 0.72, H * 0.12, t, C.three + 0.2, 0.5, 0, 3, { suffix: ' died', size: 52, color: '#ff6b5a' });
  } });
  cue('three', 'Three of them died', 168.8);
  shot(cue('quar', 'Homes were quarantined', 170.3), 'set', { set: 'street', opts: {}, push: 0.06, draw(t, lt, u, s) {
    ctx.fillStyle = '#c33'; ctx.fillRect(W * 0.08, H * 0.74, W * 0.5, 14 * U); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#c33'; ctx.fillRect(W * 0.08 + i * W * 0.083, H * 0.74, W * 0.083, 14 * U); } ctx.fillStyle = '#333'; ctx.fillRect(W * 0.1, H * 0.74, 10 * U, H * 0.12); ctx.fillRect(W * 0.55, H * 0.74, 10 * U, H * 0.12);
    actor(kit.soldierStern, W * 0.72, H * 1.0, 520 * U, t, s.t0 + 0.2, { right: 'up' });
    stampQ('QUARANTINE', W * 0.34, H * 0.4, 72, t, s.t0 + 0.4, { rot: -0.06 });
    if (t > C.traffic) { badge(ctx, W * 0.15, H * 0.16, 36 * U, t, C.traffic + 0.1, false); sub('no traffic in or out', t, C.traffic + 0.2, { x: W * 0.15, y: H * 0.26, size: 28 }); }
  } });
  cue('traffic', 'all traffic', 172.4);
  shot(cue('vacc', 'About 50,000 people', 176.3), 'set', { set: 'clinic', push: 0.06, draw(t, lt, u, s) {
    crowd(ctx, [kit.v0, kit.v1, kit.v0s, kit.v1s, kit.kid0, kit.kid1], { rows: 3, perRow: 6, x0: W * 0.02, x1: W * 0.66, yBack: H * 0.74, yFront: H * 0.98, hBack: 190 * U, hFront: 300 * U, t, t0: s.t0 + 0.1, stagger: 0.03, seed: 3 });
    actor(kit.doctor, W * 0.84, H * 1.0, 560 * U, t, s.t0 + 0.2, { hold: 'syringe' });
    num(W * 0.5, H * 0.13, t, s.t0 + 0.2, 1.0, 0, 50000, { suffix: ' vaccinated', size: 56 });
    if (t > C.weeks) sub('in under two weeks', t, C.weeks, { y: H * 0.21, size: 32 });
  } });
  cue('weeks', 'in under two weeks', 179.3);
  shot(cue('secret2', 'The outbreak stayed secret', 181.4), 'doc', { draw(t, lt, u, s) {
    bgSet('clinic', u);
    q(() => textFx(ctx, 'ARALSK OUTBREAK, 1971', W * 0.5, H * 0.43, { font: `700 ${44 * U}px "Libre Baskerville"`, t, t0: s.t0 + 0.2, per: 0.02, color: '#fff', halo: true }));
    stampQ('SECRET', W * 0.5, H * 0.6, 100, t, s.t0 + 0.7, { rot: -0.1 }); title('for decades', t, s.t0 + 1.2, { y: H * 0.14 });
  } });
  shot(cue('general', 'Years later', 185.6), 'set', { set: 'office', push: 0.06, draw(t, lt, u, s) {
    actor(kit.officer, W * 0.34, H * 1.04, 640 * U, t, s.t0, { slide: -0.3, hold: 'pen' });
    q(() => textFx(ctx, 'MEMOIRS', W * 0.74, H * 0.5, { font: `700 ${54 * U}px "Libre Baskerville"`, t, t0: s.t0 + 0.7, per: 0.03, color: '#fff', halo: true }));
    sub('a Soviet general wrote...', t, s.t0 + 0.3, { y: H * 0.13, size: 34, color: '#fff' });
  } });
  shot(cue('g400', '400 grams', 188.8), 'doc', { draw(t, lt, u, s) {
    bgSet('office', u, { dark: 0.5 });
    const lines = ['...that summer, on the island,', '400 grams of smallpox', 'were set off during a test.'];
    const hl = ease.cam(clamp((t - s.t0 - 0.4) / 0.4));
    q(() => { lines.forEach((ln, i) => textFx(ctx, ln, W * 0.5, H * (0.42 + i * 0.12), { font: `${i === 1 ? 700 : 400} ${(i === 1 ? 62 : 40) * U}px "Libre Baskerville"`, color: i === 1 ? Y : '#fff', t: 1e9, halo: true })); ctx.fillStyle = Y; ctx.fillRect(W * 0.27, H * 0.575, W * 0.46 * hl, 5 * U); });
  } });
  shot(cue('argue', 'Some experts still argue', 195.2), 'set', { set: 'lab', push: 0.07, draw(t, lt, u, s) {
    actor(kit.sciWorried, W * 0.26, H * 1.03, 600 * U, t, s.t0, { slide: -0.3, right: 'up' });
    actor(kit.sci, W * 0.76, H * 1.03, 600 * U, t, s.t0 + 0.2, { slide: 0.3, hold: 'magnifier' });
    speech('Somewhere else?', W * 0.52, H * 0.2, t, s.t0 + 0.8);
  } });
  shot(cue('but15', 'But the island was', 199.1), 'map', { style: 'sat', cam: [59.5, 45.15, 8.8], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND), [ex, ey] = v.p(59.62, 45.05);
    fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 10 * U });
    drawOn(ctx, [[ix, iy], [ex, ey]], ease.cam(inv(t, s.t0 + 0.3, s.t0 + 0.8)), { color: Y, width: 4 * U, dash: [10 * U, 8 * U] });
    sprite(ctx, kit.ship, ex + 30 * U, ey, 60 * U, { anchor: 'center' });
    num(W * 0.8, H * 0.15, t, s.t0 + 0.5, 0.5, 0, 15, { suffix: ' km', size: 60 });
    wind(v, t, C.rules - 0.8, [59.45, 45.1], 0.22, [1, 0], 'rgba(200,240,120,0.9)');
    mapFace(ctx, ix, iy, 100 * U, { s: pop(t, s.t0 + 0.2), mood: 'sly', look: [0.9, 0] });
    if (t > C.rules) title("the wind doesn't follow rules", t, C.rules, { size: 44 });
  } });
  cue('rules', "the wind doesn't follow rules", 203.4);

  // ===== the burial =====
  shot(cue('back', 'Which brings us back', 206.3), 'set', { set: 'railNight', push: 0.05, draw(t, lt, u, s) {
    trainSide(W * 0.9 - lt * W * 0.12, H * 0.815, 120 * U, 9);
    title('back to that train', t, s.t0 + 0.2, { size: 48 });
  } });
  shot(cue('treaty', 'By 1988', 208.7), 'doc', { draw(t, lt, u, s) {
    bgSet('office', u);
    q(() => { textFx(ctx, 'CONVENTION', W * 0.46, H * 0.4, { font: `700 ${56 * U}px "Libre Baskerville"`, t, t0: s.t0 + 0.3, per: 0.02, color: '#fff', halo: true }); textFx(ctx, 'banning biological weapons', W * 0.46, H * 0.49, { font: `700 ${32 * U}px Montserrat`, t, t0: s.t0 + 0.6, per: 0.015, color: Y, halo: true }); });
    const pu = clamp((t - s.t0 - 1.2) / 1.0); ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * U; ctx.beginPath(); for (let i = 0; i <= 30 * pu; i++) { const x = W * 0.38 + i * 6 * U, y = H * 0.7 + Math.sin(i * 0.9) * 10 * U; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    mapFaceBadge(W * 0.82, H * 0.5, t, s.t0 + 0.5, 'happy');
    title('1988', t, s.t0 + 0.1, { y: H * 0.13 });
  } });
  shot(cue('stock', 'Yet it still kept', 215.3), 'map', { style: 'relief', cam: [66, 53.5, 5.0], snap: 0.8, wipe: true, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.ussr), { color: SOV, a: 1 }, { alpha: 0.38, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    const [sx, sy] = v.p(...SVERD);
    for (let i = 0; i < 10; i++) { const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, col = i - [0, 4, 7, 9][row]; sprite(ctx, kit.canister, sx + 120 * U + col * 50 * U + row * 25 * U, sy + 60 * U - row * 55 * U, 64 * U * pop(t, s.t0 + 0.6 + i * 0.07), { anchor: 'center' }); }
    if (t > C.sverd) q(() => pin(ctx, sx, sy, t, C.sverd, { label: 'Sverdlovsk', U, side: -1 }));
    mapFace(ctx, W * 0.78, H * 0.32, 160 * U, { s: pop(t, s.t0 + 0.3), mood: t > C.worried ? 'worried' : 'sly', sweat: t > C.worried, look: t > C.inspect ? [-0.9, 0.2] : [-0.5, 0.4] });
    if (t > C.inspect) { crowd(ctx, [kit.official, kit.officialGrey], { rows: 1, perRow: 3, x0: W * 0.0, x1: W * 0.3, yBack: H * 0.96, yFront: H * 0.96, hBack: 300 * U, hFront: 300 * U, t, t0: C.inspect + 0.2, hold: 'magnifier', seed: 4 }); sub('Western inspectors?', t, C.inspect + 0.4, { x: W * 0.16, y: H * 0.13, size: 32 }); }
    if (t > C.disappear) starBurst(ctx, sx + 200 * U, sy, 160 * U, inv(t, C.disappear + 0.1, C.disappear + 0.7));
  } });
  cue('sverd', 'Sverdlovsk', 219.5); cue('worried', 'And it was worried', 222.3); cue('inspect', 'If Western inspectors', 224); cue('disappear', 'had to disappear', 228);
  shot(cue('poured', 'So scientists poured', 230.6), 'set', { set: 'lab', push: 0.07, draw(t, lt, u, s) {
    for (let i = 0; i < 5; i++) sprite(ctx, kit.canister, W * (0.32 + i * 0.09), H * 0.76, 170 * U * pop(t, s.t0 + 0.2 + i * 0.08), { anchor: 'bottom' });
    actor(kit.sci, W * 0.14, H * 1.03, 560 * U, t, null, { hold: 'jar' });
    actor(kit.sciWorried, W * 0.88, H * 1.03, 560 * U, t, null, { hold: 'bleach' });
    num(W * 0.5, H * 0.13, t, C.l250, 0.6, 0, 250, { suffix: ' litres each', size: 52 }); sub('stainless steel', t, C.l250 + 0.5, { y: H * 0.21, size: 30 });
    if (t > C.bleach) sub('+ bleach', t, C.bleach, { x: W * 0.86, y: H * 0.3, size: 40, color: '#9fe0ff' });
  } });
  cue('l250', '250', 233.5); cue('bleach', 'filled them with bleach', 237.4);
  shot(cue('loaded', 'They loaded them', 239.8), 'set', { set: 'warehouse', push: 0.06, draw(t, lt, u, s) {
    const tw = trainSide(W * 0.45, H * 0.8, 150 * U, 4);
    for (let i = 0; i < 4; i++) { const k = clamp((lt - 0.3 - i * 0.35) / 0.5); sprite(ctx, kit.canister, lerp(W * 0.25, W * (0.62 + i * 0.12), ease.cam(k)), lerp(H * 0.9, H * 0.62, ease.cam(k)) - Math.sin(Math.PI * k) * 120 * U, 90 * U, { anchor: 'center', alpha: 1 - clamp((k - 0.95) * 20) }); }
    actor(kit.soldier, W * 0.16, H * 1.03, 520 * U, t, null, { left: 'up', right: 'up' });
    title('two dozen cars', t, s.t0 + 0.6, { size: 46 });
  } });
  shot(cue('journey', 'for a journey', 243.5), 'map', { style: 'relief', cam: [64, 51.5, 5.1], snap: 0.8, draw(t, lt, u, s, v) {
    const uu = ease.cam(inv(t, s.t0 + 0.3, s.t1 - 0.3));
    drawOn(ctx, routePts(v, TRAIN, 8), uu, { color: '#ffcf5a', width: 4 * U, dash: [12 * U, 9 * U], glow: 'rgba(255,207,90,0.7)' });
    trainMap(v, Math.max(0.1, uu), 2);
    num(W * 0.8, H * 0.15, t, C.miles, 0.8, 0, 1000, { suffix: ' miles', size: 56 });
    if (t > C.noone) { const [ix, iy] = v.p(...ISLAND); q(() => pin(ctx, ix, iy, t, C.noone, { U })); sub('the one place no one would ever go', t, C.noone + 0.2, { x: W * 0.5, y: H * 0.88, size: 30, color: '#fff' }); }
  } });
  cue('miles', 'a thousand miles', 245.4); cue('noone', 'no one would ever go', 248.6);
  shot(cue('dug', 'soldiers dug', 252.6), 'set', { set: 'pitNight', push: 0.08, draw(t, lt, u, s) {
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#1b140c'; ctx.beginPath(); ctx.ellipse(W * (0.18 + i * 0.16), H * (0.72 + (i % 2) * 0.05), 80 * U, 22 * U, 0, 0, Math.PI * 2); ctx.fill(); }
    [[0.12, 0.98], [0.42, 1.0], [0.72, 0.98]].forEach(([x, y], i) => { const h = 420 * U, px = W * x, py = H * y, a = -0.5 + Math.sin(t * 6 + i) * 0.35, hp = hand3(px, py, h, Math.sin(t * 6 + i) * 10 * U); contactShadow(ctx, px, py, h * 0.55); sprite(ctx, kit.soldier, px, py, h, { shadow: false }); shovel(ctx, hp[0], hp[1], h * 0.62, a); rodArms(ctx, px, py, h, { left: 'hold', lt: [hp[0] - Math.sin(a) * h * 0.14, hp[1] + Math.cos(a) * h * 0.14], right: 'hold', rt: hp, t }); });
    num(W * 0.5, H * 0.13, t, C.pits, 0.8, 0, 11, { suffix: ' pits', size: 60 });
  } });
  cue('pits', '11 pits', 253.3);
  shot(cue('sludge', 'poured the sludge', 255), 'map', { style: 'relief', cam: [59.26, 45.07, 10.6], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.3, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    pits(v, t, s.t0 - 0.5, t > C.covered ? C.covered : 1e9);
    if (t > C.left) { const [ix, iy] = v.p(...ISLAND); mapFace(ctx, ix, iy - 160 * U, 110 * U, { s: pop(t, C.left), mood: 'worried', mouth: 'wavy', sweat: true, look: [0.6, -0.6] }); }
    sub('into the sand', t, s.t0 + 0.4, { x: W * 0.82, y: H * 0.15, size: 34 });
    if (t > C.left) title('left to the sea', t, C.left + 0.1, { size: 46, y: H * 0.88 });
  } });
  cue('covered', 'Then they covered it up', 258.4); cue('left', 'left it to the sea', 260.6);

  // ===== the sea leaves =====
  shot(cue('already', 'But the sea had already', 263.1), 'map', { style: 'sat', cam: [60.2, 45.4, 6.4], snap: 1.0, wipe: true, sea: (t) => 1 - 0.3 * ease.cam(inv(t, C.already + 0.6, C.already + 3.0)), draw(t, lt, u, s, v) {
    const [ax, ay] = v.p(60.0, 45.3); mapFace(ctx, ax, ay, 150 * U, { s: pop(t, s.t0 + 0.6), mood: 'worried', look: [0, 0.3] });
    title('leaving for decades', t, s.t0 + 0.6, { size: 46 });
  } });
  shot(cue('y1960', 'In the early 1960s', 267.5), 'map', { style: 'sat', cam: [63.5, 42.8, 5.0], snap: 1.0, sea: 1, draw(t, lt, u, s, v) {
    const drawR = (name, t0) => (geo.rivers[name] || []).forEach((line) => drawOn(ctx, line.map(([lo, la]) => v.p(lo, la)), ease.cam(inv(t, t0, t0 + 1.2)), { color: '#4fc3ff', width: 6 * U, glow: 'rgba(80,200,255,0.9)' }));
    drawR('Amu Darya', C.diverted - 0.4); drawR('Syr Darya', C.diverted - 0.2);
    const [ax, ay] = v.p(60.0, 45.3); mapFace(ctx, ax, ay, 110 * U, { s: pop(t, s.t0 + 0.4), mood: t > C.amu ? 'worried' : 'happy', look: [0.7, 0.6] });
    title('early 1960s', t, s.t0 + 0.1, { size: 48 });
    if (t > C.amu) { const [x, y] = v.p(61.5, 40.4); tag('Amu Darya', x, y + 50 * U, t, C.amu, { size: 34, glow: '#2a9bd1' }); }
    if (t > C.syr) { const [x, y] = v.p(66.6, 44.6); tag('Syr Darya', x, y - 40 * U, t, C.syr, { size: 34, glow: '#2a9bd1' }); }
  } });
  cue('diverted', 'diverted the two rivers', 271.1); cue('amu', 'the Amu', 275.6); cue('syr', 'and the', 276.8);
  shot(cue('cotton', 'to grow cotton', 278.4), 'set', { set: 'desert', push: 0.07, draw(t, lt, u, s) {
    for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = W * (i / 11) + (r % 2) * 30 * U, y = H * (0.66 + r * 0.09), sc = pop(t, s.t0 + 0.1 + (r * 12 + i) * 0.015); if (sc <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = '#5a8a3a'; ctx.beginPath(); ctx.ellipse(0, 0, 26 * U, 14 * U, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc((k - 1) * 12 * U, -8 * U, 8 * U, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
    actor(kit.v1s, W * 0.82, H * 1.03, 500 * U, t, s.t0 + 0.3, { slide: 0.3, hold: 'jar' });
    title('cotton in the desert', t, s.t0 + 0.1, { size: 48 });
  } });
  shot(cue('without', 'Without its rivers', 280.8), 'map', { style: 'sat', cam: [60.2, 45.3, 6.6], snap: 0.6, sea: (t) => 1 - 0.55 * ease.cam(inv(t, C.without, C.crept + 2)), draw(t, lt, u, s, v) {
    const [ax, ay] = v.p(60.0, 45.4); mapFace(ctx, ax, ay, 130 * U, { s: pop(t, s.t0 + 0.2), mood: 'sad', look: [0, 0.4] });
    title('began to die', t, C.die, { size: 48 });
    if (t > C.crept) q(() => ruler(ctx, W, H, [{ t: C.crept, v: 1965 }, { t: C.crept + 3.5, v: 1990, d: 3.2 }], t, { y: 0.24, show: [C.crept, s.t1], U }), H * 0.11);
  } });
  cue('die', 'began to die', 284.6); cue('crept', 'Every year, the shoreline', 286.5);
  shot(cue('grew', 'the island grew', 291.6), 'map', { style: 'sat', cam: [59.4, 45.0, 8.0], snap: 0.6, sea: (t) => 0.45 - 0.35 * ease.cam(inv(t, C.grew, C.grew + 5)), draw(t, lt, u, s, v) {
    const k = 1 + 2.1 * ease.cam(inv(t, C.grew + 0.5, C.grew + 5));
    const [cx, cy] = v.p(...ISLAND); const p = geoPath(v, geo.island);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); fillRegion(ctx, p, { color: '#e6c27a', a: 1 }, { alpha: 0.55, lw: 3 * U / k, rim: 0.9, glow: 10 * U }); ctx.restore();
    num(W * 0.8, H * 0.15, t, C.grew + 0.5, 4.5, 200, 2000, { suffix: ' km²', size: 56 });
  } });
  shot(cue('collapsed', 'Then the Soviet Union itself collapsed', 298.1), 'map', { style: 'relief', cam: [66, 53, 5.0], snap: 0.8, wipe: true, draw(t, lt, u, s, v) {
    const crack = clamp((t - s.t0 - 0.8) / 0.6);
    fillRegion(ctx, geoPath(v, geo.ussr), { color: SOV, a: 1 }, { alpha: 0.42 * (1 - crack * 0.6), lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    if (crack > 0) { fillRegion(ctx, geoPath(v, geo.kazakhstan), { color: '#d9b13b', a: 1 }, { alpha: 0.5 * crack, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' }); fillRegion(ctx, geoPath(v, geo.uzbekistan), { color: '#3fb26b', a: 1 }, { alpha: 0.5 * crack, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' }); }
    const [ux, uy] = v.p(84, 58); mapFace(ctx, ux, uy, 180 * U, { s: pop(t, s.t0 + 0.2), mood: 'shock', look: [0, 0.5] });
    q(() => ruler(ctx, W, H, [{ t: s.t0, v: 1991 }], t, { y: 0.11, show: [s.t0 + 0.3, s.t1], U }), H * 0.11);
    if (t > C.stop) stampQ('STOP ALL WORK', W * 0.3, H * 0.6, 64, t, C.stop + 0.2, { rot: -0.08 });
  } });
  cue('stop', 'the order came', 303.2);
  shot(cue('april', 'By late April 1992', 307), 'set', { set: 'street', push: 0.06, draw(t, lt, u, s) {
    const gone = ease.cam(clamp((lt - 1.2) / 1.6));
    crowd(ctx, [kit.soldier, kit.soldierStern], { rows: 1, perRow: 4, x0: W * 0.05 - gone * W * 0.7, x1: W * 0.45 - gone * W * 0.7, yBack: H * 0.96, yFront: H * 0.96, hBack: 320 * U, hFront: 320 * U, t, t0: s.t0, hold: 'suitcase', seed: 6 });
    const fam = ease.cam(clamp((t - C.families - 0.3) / 1.6));
    crowd(ctx, [kit.v0, kit.v1, kit.kid0, kit.kid1], { rows: 1, perRow: 4, x0: W * 0.55 + fam * W * 0.7, x1: W * 0.98 + fam * W * 0.7, yBack: H * 0.96, yFront: H * 0.96, hBack: 300 * U, hFront: 300 * U, t, t0: s.t0 + 0.2, hold: 'suitcase', seed: 2 });
    title('April 1992', t, s.t0 + 0.1, { size: 50 });
  } });
  cue('families', 'so were the families', 311.5);
  shot(cue('ghost', 'Kantubek became a ghost town', 314.1), 'set', { set: 'street', opts: { ghost: true }, push: 0.08, draw(t, lt, u, s) {
    const tx = ((lt * 0.25) % 1.2) * W - W * 0.1; ctx.save(); ctx.translate(tx, H * 0.86); ctx.rotate(lt * 4); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3 * U; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(0, 0, 30 * U, i, i + 2); ctx.stroke(); } ctx.restore();
    title('a ghost town', t, s.t0 + 0.3, { size: 52 });
  } });
  shot(cue('burial', 'And the burial', 317.5), 'map', { style: 'sat', cam: [59.28, 45.08, 9.8], snap: 0.6, sea: 0.1, wipe: true, draw(t, lt, u, s, v) {
    pits(v, t, s.t0 - 3, -1, true);
    title('the outside world didn\'t know', t, s.t0 + 1.5, { size: 44 });
  } });
  shot(cue('sats', 'American satellites', 322), 'set', { set: 'space', push: 0.05, draw(t, lt, u, s) {
    const x = W * 0.25 + lt * W * 0.06; sprite(ctx, kit.spysat, x, H * 0.35, 150 * U, { anchor: 'center' });
    ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 6); ctx.fillStyle = '#9fe8ff'; ctx.beginPath(); ctx.moveTo(x, H * 0.4); ctx.lineTo(x - 120 * U, H); ctx.lineTo(x + 120 * U, H); ctx.fill(); ctx.restore();
    title('spotted unusual activity', t, s.t0 + 0.6, { size: 46, x: W * 0.66 });
  } });
  shot(cue('photo', 'on the island in 1988', 324.5), 'card', { draw(t, lt, u, s) {
    bgSet('usOffice', u); polaroid(W * 0.5, H * 0.55, 600 * U, t, s.t0, 0.03, [59.27, 45.08, 10.4], 0.1, true);
    title('1988', t, s.t0 + 0.2, { size: 50 });
  } });
  shot(cue('truth', 'But the truth only came out', 327.3), 'set', { set: 'usOffice', push: 0.06, draw(t, lt, u, s) {
    actor(kit.officialWorried, W * 0.3, H * 0.98, 600 * U, t, s.t0, { slide: -0.3, hold: 'suitcase' });
    actor(kit.official, W * 0.78, H * 0.98, 580 * U, t, s.t0 + 0.4, { slide: 0.3, hold: 'clipboard' });
    title('1992', t, s.t0 + 0.2, { size: 50 }); if (t > C.alibek) sub('a senior Soviet official defected', t, C.alibek, { y: H * 0.21, size: 30 });
    if (t > C.told) speech('Anthrax is buried there.', W * 0.5, H * 0.34, t, C.told + 0.2);
  } });
  cue('alibek', 'Ken', 333.8); cue('told', 'told them what was buried', 340.5);
  shot(cue('samples2', 'When samples were finally tested', 344.5), 'set', { set: 'lab', push: 0.07, draw(t, lt, u, s) {
    actor(kit.hazmat, W * 0.32, H * 1.03, 620 * U, t, s.t0, { slide: -0.3, hold: 'jar' });
    actor(kit.hazmat, W * 0.76, H * 1.03, 600 * U, t, s.t0 + 0.3, { slide: 0.3, hold: 'magnifier' });
    sub('about 10 years after the burial', t, C.tenYears, { y: H * 0.14, size: 34, color: '#fff' });
  } });
  cue('tenYears', '10 years after', 348.5);
  shot(cue('six', 'six of the 11 pits', 350.7), 'info', { draw(t, lt, u, s) {
    bgSet('pitNight', u, { blur: 3, dark: 0.3 });
    for (let i = 0; i < 11; i++) { const x = W * (0.12 + (i % 6) * 0.152), y = H * (i < 6 ? 0.45 : 0.75), alive = [0, 2, 3, 6, 8, 10].includes(i); ctx.fillStyle = '#2a1d12'; ctx.beginPath(); ctx.ellipse(x, y + 40 * U, 70 * U, 24 * U, 0, 0, Math.PI * 2); ctx.fill(); if (alive && t > s.t0 + 0.6) { ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 5 + i); ctx.fillStyle = 'rgba(160,240,80,0.8)'; ctx.shadowColor = '#a0f050'; ctx.shadowBlur = 30 * U; ctx.beginPath(); ctx.ellipse(x, y + 40 * U, 54 * U, 16 * U, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); bio(x, y - 20 * U, 30 * U * pop(t, s.t0 + 0.6 + i * 0.05)); } }
    num(W * 0.5, H * 0.14, t, s.t0 + 0.4, 0.8, 0, 6, { suffix: ' of 11 pits', size: 60 }); sub('still held living anthrax spores', t, s.t0 + 0.9, { y: H * 0.22, size: 32, color: '#b6ff7a' });
  } });
  shot(cue('bleach2', 'Two rounds of bleach', 356), 'info', { draw(t, lt, u, s) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6fa8d8'); g.addColorStop(0.3, '#d9eef7'); g.addColorStop(0.3, '#d6bf8a'); g.addColorStop(1, '#8a6a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#c9a86a'; ctx.fillRect(W * 0.3, H * 0.3, W * 0.4, H * 0.26 * clamp((t - C.sand) / 0.6 + (t > C.sand ? 0 : 1) * 0));
    ctx.fillStyle = '#5a7a3a'; ctx.fillRect(W * 0.3, H * 0.56, W * 0.4, H * 0.3);
    for (let i = 0; i < 2; i++) { const a = clamp((t - s.t0 - 0.3 - i * 0.6) / 0.4); ctx.save(); ctx.globalAlpha = 0.6 * a; ctx.fillStyle = '#c8f0ff'; ctx.fillRect(W * 0.3, H * (0.6 + i * 0.1), W * 0.4, H * 0.06); ctx.restore(); }
    for (let i = 0; i < 24; i++) { ctx.save(); ctx.globalAlpha = t > C.alive ? 0.6 + 0.4 * Math.sin(t * 6 + i) : 0.3; ctx.fillStyle = '#b6ff5a'; ctx.shadowColor = '#b6ff5a'; ctx.shadowBlur = 12 * U; ctx.beginPath(); ctx.arc(W * (0.32 + rand(i) * 0.36), H * (0.62 + rand(i + 3) * 0.22), 6 * U, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * U; ctx.setLineDash([10 * U, 8 * U]); ctx.strokeRect(W * 0.3, H * 0.3, W * 0.4, H * 0.56); ctx.setLineDash([]);
    sub('2× bleach', t, s.t0 + 0.4, { x: W * 0.84, y: H * 0.66, size: 34, color: '#c8f0ff' }); if (t > C.sand) sub('1.5 m of sand', t, C.sand, { x: W * 0.16, y: H * 0.44, size: 34, color: '#ffe0a0' });
    if (t > C.alive) title('still alive', t, C.alive, { size: 56, color: '#b6ff7a', y: H * 0.14 });
  } });
  cue('sand', 'a metre and a half', 358.3); cue('alive', 'it was still alive', 360.5);
  shot(cue('fear', 'Now officials had a new fear', 363), 'map', { style: 'sat', cam: [59.5, 45.2, 8.2], snap: 0.6, sea: 0.12, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND); mapFace(ctx, ix, iy, 110 * U, { s: pop(t, s.t0 + 0.2), mood: 'worried', sweat: true, look: [0.6, 0.4] });
    title("soon it wouldn't be an island", t, C.soon, { size: 44 });
    if (t > C.rodents) [['rodents', 0], ['lizards', 1], ['birds', 2]].forEach(([str, i]) => { const t0 = C.rodents + i * 0.6; const k = ease.cam(clamp((t - t0) / 2.4)); const [ax, ay] = v.p(59.3 + k * 1.4, 45.1 + k * (0.4 + i * 0.3)); ctx.save(); ctx.fillStyle = ['#7a6a5a', '#5a8a4a', '#eee'][i]; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2 * U; ctx.beginPath(); ctx.ellipse(ax, ay, 16 * U, 9 * U, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); for (let d = 1; d < 6; d++) { const kk = Math.max(0, k - d * 0.05); const [dx, dy] = v.p(59.3 + kk * 1.4, 45.1 + kk * (0.4 + i * 0.3)); ctx.fillStyle = 'rgba(180,255,90,0.6)'; ctx.beginPath(); ctx.arc(dx, dy, 4 * U, 0, Math.PI * 2); ctx.fill(); } if (t > t0) sub(str, t, t0, { x: W * (0.2 + i * 0.3), y: H * 0.88, size: 30, color: '#fff' }); });
  } });
  cue('soon', 'Soon this', 366); cue('rodents', 'Rodents', 369.2);
  shot(cue('walk', 'And anyone could simply walk in', 375.9), 'set', { set: 'desert', push: 0.08, draw(t, lt, u, s) {
    actor(kit.v0, W * 0.2 + lt * W * 0.05, H * 1.02, 480 * U, t, null, { right: 'wave' });
    title('anyone could walk in', t, s.t0 + 0.2, { size: 48 });
  } });
  shot(cue('y2001', 'In mid 2001', 378.6), 'map', { style: 'sat', cam: [59.6, 45.3, 8.0], snap: 0.6, sea: (t) => 0.1, draw(t, lt, u, s, v) {
    const k = ease.cam(clamp((t - s.t0 - 1.0) / 2.5));
    const [a, b] = [v.p(59.42, 45.2), v.p(59.9, 45.35)];
    ctx.save(); ctx.strokeStyle = '#d8c290'; ctx.lineCap = 'round'; ctx.lineWidth = 50 * U * k; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); ctx.restore();
    q(() => ruler(ctx, W, H, [{ t: s.t0, v: 2001 }], t, { y: 0.11, show: [s.t0 + 0.2, s.t1], U }), H * 0.11);
    if (t > C.joined) title('joined the mainland', t, C.joined, { size: 46, y: H * 0.88 });
  } });
  cue('joined', 'joined the mainland', 385);
  shot(cue('oct', 'In October 2001', 387.5), 'map', { style: 'sat', cam: [63.5, 42.5, 5.4], snap: 0.8, sea: 0.1, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.uzbekistan), { color: '#3fb26b', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 8 * U });
    const [ux, uy] = v.p(64.5, 41.4); mapFace(ctx, ux, uy, 120 * U, { s: pop(t, s.t0 + 0.4), mood: 'happy', look: [-0.6, -0.5] });
    flagCard(ctx, kit.flagUs, W * 0.16, H * 0.4, 110 * U, { s: pop(t, s.t0 + 0.2), rot: -0.06 });
    if (t > C.million) title('$6 million', t, C.million, { size: 60, color: Y });
    sub('to clean up the pits', t, C.million + 0.8, { y: H * 0.22, size: 30 });
  } });
  cue('million', 'six million dollars', 391.2);
  shot(cue('teams', 'In 2002', 397.4), 'set', { set: 'desert', push: 0.08, draw(t, lt, u, s) {
    for (let i = 0; i < 3; i++) { const x = W * (0.2 + i * 0.3); ctx.fillStyle = '#3a2a18'; ctx.beginPath(); ctx.ellipse(x, H * 0.72, 90 * U, 22 * U, 0, 0, Math.PI * 2); ctx.fill(); }
    crowd(ctx, [kit.hazmat], { rows: 2, perRow: 3, x0: W * 0.05, x1: W * 0.95, yBack: H * 0.8, yFront: H * 0.99, hBack: 300 * U, hFront: 400 * U, t, t0: s.t0 + 0.1, hold: 'syringe', seed: 7 });
    for (let i = 0; i < 20; i++) { const ph = (lt * 0.8 + rand(i)) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.4; ctx.fillStyle = '#e8f7ff'; ctx.beginPath(); ctx.arc(W * (0.2 + (i % 3) * 0.3) + (rand(i) - 0.5) * 120 * U, H * 0.7 - ph * 120 * U, (10 + ph * 30) * U, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    title('2002', t, s.t0 + 0.1, { size: 50 }); sub('decontaminating the burial sites', t, s.t0 + 0.6, { y: H * 0.21, size: 30 });
  } });
  shot(cue('today', 'Today', 405.6), 'map', { style: 'sat', cam: [59.6, 45.2, 7.6], from: [59.3, 45.1, 9], snap: 1.0, sea: 0, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND); tag('Vozrozhdeniya', ix, iy - 90 * U, t, s.t0 + 0.6, { size: 40 }); sub('today', t, s.t0 + 0.9, { x: ix, y: iy - 50 * U, size: 28, color: '#fff' });
    title("isn't an island anymore", t, s.t0 + 1.0, { size: 46 });
  } });
  shot(cue('aralkum', "It's part of a new desert", 413.4), 'map', { style: 'sat', cam: [60.3, 45.2, 6.5], snap: 0.8, sea: 0, draw(t, lt, u, s, v) {
    const p = geoPath(v, geo.aral_hist); ctx.save(); ctx.globalAlpha = 0.35 * clamp(lt / 0.8); ctx.fillStyle = '#e2c98a'; ctx.fill(p, 'evenodd'); ctx.restore(); neonEdge(ctx, p, 0.5, '#ffd27a', U);
    const [ax, ay] = v.p(60.0, 45.2); tag('Aralkum', ax, ay, t, C.ak + 0.1, { size: 56, glow: '#c9a35e' });
    if (t > C.made) title('a desert people made', t, C.made, { size: 46 });
  } });
  cue('ak', 'the Aralkum', 415.5); cue('made', 'a desert people made', 416.6);
  shot(cue('chose', 'The Soviets chose this place', 418.7), 'map', { style: 'sat', cam: [59.3, 45.1, 8.8], snap: 0.6, sea: (t) => 1 - ease.cam(inv(t, C.instead, C.instead + 2.5)), draw(t, lt, u, s, v) {
    if (t > C.instead) pits(v, t, C.instead + 1.0, -1, true);
    title('to keep their secret forever', t, s.t0 + 1.0, { size: 44 });
    if (t > C.back2) title('the water handed the secret back', t, C.back2, { size: 44, y: H * 0.88 });
  } });
  cue('instead', 'Instead', 425); cue('back2', 'handed the secret back', 428.3);
  shot(cue('rebirth2', 'Rebirth Island', 430.8), 'map', { style: 'sat', cam: [59.3, 45.1, 9.4], snap: 1.0, sea: 0, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND); fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 12 * U });
    mapFace(ctx, ix, iy, 110 * U, { s: pop(t, s.t0 + 0.3), mood: 'sad', look: [0, 0.3] });
    title('Rebirth Island', t, s.t0 + 0.2, { size: 64 });
    if (t > C.notway) sub('just not the way anyone hoped', t, C.notway, { y: H * 0.88, size: 34, color: '#fff' });
  } });
  cue('notway', 'just not the way', 434.5);

  } else {
  // ================================================================ 9:16 SUMMARY SHORT (~1:34)
  // layout: text lane top (0.08–0.3 H), picture in the middle, captions at 0.74 H, characters stand on 0.70 H.
  const FL = H * 0.675, CH = 540 * U;
  shot(cue('open', 'In the spring', 0.2), 'set', { set: 'railNight', push: 0.05, draw(t, lt, u, s) {
    const x = W * 1.0 - lt * W * 0.22; trainSide(x, H * 0.66, 170 * U, 9);
    title('Spring 1988', t, s.t0 + 0.2, { y: H * 0.13, size: 72 }); sub('somewhere in the USSR', t, s.t0 + 0.7, { y: H * 0.18 });
    if (t > C.secret) stampQ('TOP SECRET', W * 0.5, H * 0.4, 90, t, C.secret + 0.1, { rot: -0.08 });
  } });
  cue('secret', 'in secret', 6.5);
  shot(cue('carry', 'It was carrying', 9), 'set', { set: 'wagonIn', push: 0.1, draw(t, lt, u, s) {
    for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) sprite(ctx, kit.canister, W * (0.12 + i * 0.2) + r * 50 * U, H * (0.6 + r * 0.08), (190 + r * 40) * U * pop(t, s.t0 + 0.1 + (r * 3 + i) * 0.05), { anchor: 'bottom' });
    actor(kit.soldierStern, W * 0.8, FL, CH, t, null, { hold: 'rifle' });
    num(W * 0.5, H * 0.13, t, s.t0 + 0.3, 0.8, 0, 100, { suffix: 's of tons', size: 80 });
    if (t > C.anthrax) { sub('of ANTHRAX', t, C.anthrax + 0.1, { y: H * 0.19, size: 52, color: '#ff6b5a' }); bio(W * 0.5, H * 0.3, 70 * U * pop(t, C.anthrax)); }
  } });
  cue('anthrax', 'of anthrax', 11);
  shot(cue('island', 'Near its middle', 12.6), 'map', { style: 'sat', from: [60.3, 45.6, 6.6], cam: [59.3, 45.15, 9.2], snap: 1.2, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND);
    fillRegion(ctx, geoPath(v, geo.island), { color: '#d9b56a', a: 1 }, { alpha: 0.5, lw: 3 * U, rim: 0.9, glow: 12 * U });
    mapFace(ctx, ix, iy, 130 * U, { s: pop(t, s.t0 + 1.0), mood: 'happy', mouth: 'smile', look: [0.3, 0.2] });
    title('Vozrozhdeniya', t, s.t0 + 1.0, { y: H * 0.13, size: 74 }); if (t > C.hopeful) sub('a hopeful name', t, C.hopeful, { y: H * 0.19, size: 44 });
  } });
  cue('hopeful', 'a hopeful name', 15.5);
  shot(cue('rebirth', 'In Russian', 18.6), 'map', { style: 'relief', cam: [59.3, 45.15, 9.6], snap: 0.5, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND); fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    mapFace(ctx, ix, iy, 140 * U, { s: 1, mood: 'happy', mouth: 'grin', look: [0, 0.2] });
    title('“Rebirth”', t, s.t0 + 0.4, { y: H * 0.14, size: 96, color: Y });
  } });
  shot(cue('range', 'And on the test range', 21.3), 'set', { set: 'desert', push: 0.1, draw(t, lt, u, s) {
    for (let i = 0; i < 3; i++) { const x = W * (0.22 + i * 0.28); sprite(ctx, kit.canister, x, H * 0.62, 110 * U * pop(t, s.t0 + 0.2 + i * 0.1), { anchor: 'bottom' }); cloud(x, H * 0.5, 150 * U, t, s.t0 + 0.6 + i * 0.4, i % 2 ? 'rgba(200,220,100,0.55)' : 'rgba(170,200,80,0.55)', 2.6); }
    title('the test range', t, s.t0 + 0.1, { y: H * 0.13, size: 66 });
    if (t > C.deadly) sub('the deadliest diseases known', t, C.deadly, { y: H * 0.19, size: 40, color: '#ff8a7a' });
  } });
  cue('deadly', 'deadliest', 24);
  shot(cue('only', 'They only tested', 27), 'set', { set: 'office', push: 0.06, draw(t, lt, u, s) {
    actor(kit.officerSmile, W * 0.5, FL, CH * 1.2, t, s.t0, { slide: -0.4, right: 'up' });
    q(() => { textFx(ctx, '“Only when the wind', W * 0.5, H * 0.13, { font: `700 ${62 * U}px "Libre Baskerville"`, t, t0: s.t0 + 0.2, per: 0.025, halo: true }); textFx(ctx, 'blew south.”', W * 0.5, H * 0.19, { font: `700 ${62 * U}px "Libre Baskerville"`, t, t0: C.south, per: 0.025, halo: true }); }, H * 0.13);
  } });
  cue('south', 'blowing south', 29.5);
  shot(cue('away', 'away from where', 30.8), 'map', { style: 'relief', cam: [59.3, 45.2, 9.3], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    wind(v, t, s.t0, ISLAND, 0.2, [0, 1], 'rgba(255,255,255,0.95)');
    for (let i = 0; i < 6; i++) { const [px, py] = v.p(KANTUBEK[0] - 0.035 + i * 0.014, KANTUBEK[1] + 0.03); person(ctx, px, py, 50 * U, { s: pop(t, s.t0 + 0.2 + i * 0.04) }); }
    title('wind → south', t, s.t0 + 0.1, { y: H * 0.13, size: 64 }); sub('people stayed north', t, s.t0 + 0.5, { y: H * 0.19, size: 42 });
  } });
  shot(cue('ship', 'But in the summer', 33.2), 'set', { set: 'deck', push: 0.06, draw(t, lt, u, s) {
    actor(kit.womanSmile, W * 0.5, FL, CH * 1.15, t, s.t0, { slide: 0.4, hold: 'jar', bob: true });
    title('Summer 1971', t, s.t0 + 0.1, { y: H * 0.13, size: 70 }); if (t > C.aral) sub('research ship “Lev Berg”', t, C.aral, { y: H * 0.19, size: 42 });
  } });
  cue('aral', 'was out on', 37.5);
  shot(C.aral, 'map', { style: 'sat', from: [59.6, 45.2, 8.6], cam: [60.0, 45.3, 7.4], snap: 0.8, sea: 1, draw(t, lt, u, s, v) {
    const pts = routePts(v, SHIP, 8), uu = 0.05 + 0.15 * ease.cam(inv(t, s.t0, s.t1));
    drawOn(ctx, pts, uu, { color: '#ffcf5a', width: 5 * U, dash: [12 * U, 9 * U] });
    const sp = pointAlong(pts, uu); sprite(ctx, kit.ship, sp.p[0], sp.p[1], 90 * U, { anchor: 'center' });
    const [ix, iy] = v.p(...ISLAND); fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 10 * U });
    title('the Aral Sea', t, s.t0 + 0.1, { y: H * 0.13, size: 66 }); sub('ships: stay 40 km away', t, s.t0 + 0.4, { y: H * 0.19, size: 40, color: '#ff8a7a' });
    ring(v, ISLAND, 40, inv(t, s.t0 + 0.3, s.t0 + 1.2), '#ff3b4d');
  } });
  shot(cue('passed', 'At one point', 41.3), 'map', { style: 'sat', cam: [59.5, 45.12, 8.9], snap: 0.6, sea: 1, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND), [ex, ey] = v.p(59.62, 45.05);
    const pts = routePts(v, SHIP, 8), uu = 0.18 + 0.22 * ease.cam(inv(t, s.t0, s.t1));
    drawOn(ctx, pts, uu, { color: '#ffcf5a', width: 5 * U, dash: [12 * U, 9 * U] });
    const sp = pointAlong(pts, uu); sprite(ctx, kit.ship, sp.p[0], sp.p[1], 80 * U, { anchor: 'center' });
    fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 10 * U });
    if (t > C.km15) { drawOn(ctx, [[ix, iy], [ex, ey]], ease.cam(inv(t, C.km15, C.km15 + 0.5)), { color: Y, width: 5 * U, dash: [10 * U, 8 * U] }); num(W * 0.5, H * 0.14, t, C.km15 + 0.2, 0.6, 0, 15, { suffix: ' km', size: 96 }); wind(v, t, C.km15 + 0.3, [59.45, 45.1], 0.2, [1, 0], 'rgba(200,240,120,0.85)'); }
    mapFace(ctx, ix, iy, 120 * U, { s: pop(t, s.t0 + 0.3), mood: t > C.km15 ? 'shock' : 'worried', look: [0.9, 0] });
  } });
  cue('km15', '15 kilometers', 44);
  shot(cue('rash', 'Then a rash', 47.2), 'set', { set: 'clinic', push: 0.07, draw(t, lt, u, s) {
    const a = actor(kit.womanSick, W * 0.3, FL, CH * 1.05, t, null, {});
    ctx.save(); ctx.globalAlpha = clamp((t - s.t0 - 0.2) / 0.5); ctx.fillStyle = '#d8423a';
    for (let i = 0; i < 28; i++) { const p2 = [a.x + (rand(i) - 0.5) * a.h * 0.3, a.y - a.h * (0.58 + rand(i + 4) * 0.2)]; ctx.beginPath(); ctx.arc(p2[0], p2[1], 6 * U, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    actor(kit.doctorWorried, W * 0.75, FL, CH, t, s.t0 + 0.3, { slide: 0.3, hold: 'clipboard' });
    if (t > C.smallpox) stampQ('SMALLPOX', W * 0.5, H * 0.16, 100, t, C.smallpox + 0.1, { rot: -0.08 });
  } });
  cue('smallpox', 'It was smallpox', 48.4);
  shot(cue('ten', 'Ten people', 50), 'info', { draw(t, lt, u, s) {
    bgSet('clinic', u, { dark: 0.45 });
    for (let i = 0; i < 10; i++) {
      const x = W * (0.2 + (i % 3) * 0.3) + (i === 9 ? W * 0.3 : 0), y = H * (0.37 + Math.floor(i / 3) * 0.095), dead = i >= 7 && t > C.three + 0.3 + (i - 7) * 0.15;
      const hh = 170 * U * pop(t, s.t0 + 0.1 + i * 0.05);
      ctx.save(); if (dead) { ctx.translate(x, y); ctx.rotate(-1.3 * clamp((t - C.three - 0.3 - (i - 7) * 0.15) / 0.25)); ctx.translate(-x, -y); }
      sprite(ctx, dead ? kit.w1d : [kit.v0w, kit.v1w][i % 2], x, y, hh, { shadow: false }); if (!dead) rodArms(ctx, x, y, hh, { t });
      ctx.restore();
    }
    num(W * 0.5, H * 0.13, t, s.t0 + 0.1, 0.6, 0, 10, { suffix: ' infected', size: 80 });
    if (t > C.three) num(W * 0.5, H * 0.2, t, C.three + 0.1, 0.5, 0, 3, { suffix: ' died', size: 64, color: '#ff6b5a' });
  } });
  cue('three', 'Three of them', 52);
  shot(cue('poured', 'So scientists poured', 54), 'set', { set: 'lab', push: 0.07, draw(t, lt, u, s) {
    actor(kit.sci, W * 0.24, FL, CH, t, s.t0, { slide: -0.3, hold: 'jar' });
    actor(kit.sciWorried, W * 0.76, FL, CH, t, s.t0 + 0.2, { slide: 0.3, hold: 'bleach' });
    title('Sverdlovsk lab', t, s.t0 + 0.1, { y: H * 0.13, size: 66 }); sub('the stockpile had to vanish', t, s.t0 + 0.4, { y: H * 0.19, size: 40 });
  } });
  cue('l250', '250 litre', 56); cue('bleach', 'bleach', 60);
  shot(C.l250, 'set', { set: 'warehouse', push: 0.1, draw(t, lt, u, s) {
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) sprite(ctx, kit.canister, W * (0.14 + i * 0.24) + (r % 2) * 50 * U, H * (0.46 + r * 0.1), (150 + r * 30) * U * pop(t, s.t0 + 0.05 + (r * 4 + i) * 0.04), { anchor: 'bottom' });
    num(W * 0.5, H * 0.13, t, s.t0 + 0.1, 0.6, 0, 250, { suffix: ' litres each', size: 72 }); if (t > C.bleach) sub('+ filled with bleach', t, C.bleach, { y: H * 0.19, size: 46, color: '#9fe8ff' });
  } });
  shot(cue('dug', 'soldiers dug', 63), 'set', { set: 'pitNight', push: 0.08, draw(t, lt, u, s) {
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#1b140c'; ctx.beginPath(); ctx.ellipse(W * (0.2 + i * 0.3), H * (0.69 + (i % 2) * 0.02), 110 * U, 28 * U, 0, 0, Math.PI * 2); ctx.fill(); }
    [[0.27, 0.675], [0.73, 0.675]].forEach(([x, y], i) => { const h = CH, px = W * x, py = H * y, a = -0.5 + Math.sin(t * 6 + i) * 0.35, hp = hand3(px, py, h, Math.sin(t * 6 + i) * 10 * U); contactShadow(ctx, px, py, h * 0.55); sprite(ctx, kit.soldier, px, py, h, { shadow: false }); shovel(ctx, hp[0], hp[1], h * 0.62, a); rodArms(ctx, px, py, h, { left: 'hold', lt: [hp[0] - Math.sin(a) * h * 0.14, hp[1] + Math.cos(a) * h * 0.14], right: 'hold', rt: hp, t }); });
    num(W * 0.5, H * 0.13, t, C.pits, 0.8, 0, 11, { suffix: ' pits', size: 90 });
  } });
  cue('pits', '11 pits', 64.5);
  shot(cue('sludge', 'poured the sludge', 65.5), 'map', { style: 'relief', cam: [59.26, 45.07, 10.6], snap: 0.6, draw(t, lt, u, s, v) {
    fillRegion(ctx, geoPath(v, geo.island), { color: '#c9a35e', a: 1 }, { alpha: 0.35, lw: 3 * U, outline: 'rgba(40,26,12,0.9)' });
    pits(v, t, s.t0 + 0.1, s.t0 + 2.0);
    title('into the sand', t, s.t0 + 0.3, { y: H * 0.13, size: 66 });
  } });
  shot(cue('samples', 'When samples', 69.7), 'set', { set: 'lab', push: 0.07, draw(t, lt, u, s) {
    actor(kit.hazmat, W * 0.27, FL, CH, t, s.t0, { slide: -0.3, hold: 'jar' });
    actor(kit.hazmat, W * 0.73, FL, CH, t, s.t0 + 0.3, { slide: 0.3, hold: 'magnifier' });
    if (t > C.tenYears) { title('10 years later', t, C.tenYears, { y: H * 0.13, size: 66 }); sub('the pits were tested', t, C.tenYears + 0.3, { y: H * 0.19, size: 42 }); }
  } });
  cue('tenYears', '10 years after', 71.5);
  shot(cue('six', 'six of the', 75.5), 'info', { draw(t, lt, u, s) {
    bgSet('pitNight', u, { blur: 3, dark: 0.3 });
    for (let i = 0; i < 11; i++) { const x = W * (0.2 + (i % 3) * 0.3) + (i === 10 ? W * 0.3 : 0), y = H * (0.34 + Math.floor(i / 3) * 0.095), alive = [0, 2, 3, 6, 8, 10].includes(i); ctx.fillStyle = '#2a1d12'; ctx.beginPath(); ctx.ellipse(x, y + 40 * U, 90 * U, 28 * U, 0, 0, Math.PI * 2); ctx.fill(); if (alive && t > s.t0 + 0.6) { ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 5 + i); ctx.fillStyle = 'rgba(160,240,80,0.8)'; ctx.shadowColor = '#a0f050'; ctx.shadowBlur = 30 * U; ctx.beginPath(); ctx.ellipse(x, y + 40 * U, 70 * U, 20 * U, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); bio(x, y - 20 * U, 34 * U * pop(t, s.t0 + 0.6 + i * 0.05)); } }
    num(W * 0.5, H * 0.13, t, s.t0 + 0.3, 0.8, 0, 6, { suffix: ' of 11 pits', size: 80 }); sub('still held LIVING anthrax', t, s.t0 + 0.9, { y: H * 0.19, size: 44, color: '#b6ff7a' });
  } });
  shot(cue('joined', 'The water pulled back', 81), 'map', { style: 'sat', cam: [59.6, 45.3, 8.0], snap: 0.6, sea: (t) => 1 - ease.cam(inv(t, C.joined, C.joined + 2.5)) * 0.9, draw(t, lt, u, s, v) {
    const k = ease.cam(clamp((t - C.mainland) / 1.5));
    const [a, b] = [v.p(59.42, 45.2), v.p(59.9, 45.35)];
    ctx.save(); ctx.strokeStyle = '#d8c290'; ctx.lineCap = 'round'; ctx.lineWidth = 60 * U * k; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); ctx.restore();
    title('2001', t, s.t0 + 0.1, { y: H * 0.13, size: 80 }); if (t > C.mainland) sub('the island joined the mainland', t, C.mainland, { y: H * 0.19, size: 42 });
  } });
  cue('mainland', 'joined the mainland', 84);
  shot(cue('rebirth2', 'Rebirth Island', 86.5), 'map', { style: 'sat', cam: [59.3, 45.1, 9.3], snap: 1.0, sea: 0, draw(t, lt, u, s, v) {
    const [ix, iy] = v.p(...ISLAND); fillRegion(ctx, geoPath(v, geo.island), { color: '#e6c27a', a: 1 }, { alpha: 0.4, lw: 3 * U, rim: 0.9, glow: 12 * U });
    if (t > s.t0 + 1.4) pits(v, t, s.t0 + 1.4, -1, true);
    mapFace(ctx, ix, iy, 140 * U, { s: pop(t, s.t0 + 0.3), mood: 'sad', look: [0, 0.3] });
    title('Rebirth Island', t, s.t0 + 0.2, { y: H * 0.13, size: 80 });
    if (t > C.notway) sub('just not the way anyone hoped', t, C.notway, { y: H * 0.19, size: 40, color: '#fff' });
  } });
  cue('notway', 'just not the way', 91);
  }
  const DUR = SHORT ? vo.duration : DURATION;
  const CAPS = [];
  if (SHORT) { let cur = [], st = 0; vo.words.forEach(([ws, we, w], i) => { if (!cur.length) st = ws; cur.push(w.trim()); const nx = vo.words[i + 1]; if (cur.length >= 4 || /[.,?!]$/.test(w.trim()) || !nx || nx[0] - we > 0.35) { CAPS.push([st, cur.join(' '), we - st + 0.15]); if (!nx || nx[0] - we > 0.35) CAPS.push([we + 0.15, '']); cur = []; } }); }
  SHOTS.forEach((s, i) => { s.t1 = i < SHOTS.length - 1 ? SHOTS[i + 1].t0 : DUR; });

  // ============================================================ PHOTOREAL-PLATE CHARACTER SCENES (v3)
  // Replaces every non-map shot: real background plate + slow push, rod-arm cast on the floor,
  // parchment record cards and cream tag boxes (as in the user's reference cut). Maps are untouched.
  const plate = (name, u, o = {}) => {
    const im = PL[name]; if (!im) { ctx.fillStyle = '#222'; ctx.fillRect(0, 0, W, H); return; }
    const k = 1.04 + (o.push ?? 0.06) * u, iw = W * k, ih = iw * im.height / im.width;
    const dx = (W - iw) / 2 + (o.pan || 0) * W * (u - 0.5), dy = (H - ih) / 2 + (o.dy || 0) * H;
    ctx.save(); if (o.blur) ctx.filter = `blur(${o.blur * U}px)`; ctx.drawImage(im, dx, dy, iw, ih); ctx.restore();
    if (o.night) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(40,55,100,${0.8 * o.night})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };
  const who = (name, expr, x, yb, h, t, t0, o = {}) => {
    const img = k3[`${name}_${expr}`] || k3[`${name}_neutral`];
    let X = x;
    if (o.slide) X += (1 - ease.cam(clamp((t - t0) / 0.45))) * o.slide * W;
    if (o.exit) X += ease.cam(clamp((t - o.exit) / 1.2)) * o.exitDir * W;
    const sc = o.slide || t0 == null ? 1 : pop(t, t0, 0.25);
    if (sc <= 0) return null;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.filter = `blur(${5 * U}px)`; ctx.beginPath(); ctx.ellipse(X, yb, h * 0.28, h * 0.035, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(X, yb); ctx.scale(sc, sc); ctx.translate(-X, -yb);
    sprite(ctx, img, X, yb, h, { shadow: false });
    let rt = o.rt;
    if (o.hold) rt = [X + 118 * h / 360, yb - 108 * h / 360 + (o.bob ? Math.sin(t * 7) * 6 * U : 0)];
    rodArms(ctx, X, yb, h, { left: o.left || 'rest', right: o.hold ? 'hold' : (o.right || 'rest'), lt: o.lt, rt, t });
    if (o.hold) prop(ctx, o.hold, rt[0], rt[1], h / 260, o.propRot || 0);
    if (o.rash) { ctx.fillStyle = '#d8423a'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(X + (rand(i) - 0.5) * h * 0.32, yb - h * (0.62 + rand(i + 4) * 0.2), h * 0.008, 0, Math.PI * 2); ctx.fill(); } }
    ctx.restore();
    return { x: X, y: yb, h };
  };
  const FLOOR = H * 0.95, HH = H * 0.52;
  const card = (x, y, w, t, t0, o = {}) => q(() => { // parchment record card (drawn in the text pass: nothing covers it)
    const s = pop(t, t0, 0.3); if (s <= 0) return;
    const h = w * (o.ratio || 0.62);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.015); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 26 * U; ctx.shadowOffsetY = 8 * U;
    ctx.fillStyle = '#efe6cc'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#b9a77e'; ctx.lineWidth = 2 * U; ctx.strokeRect(-w / 2 + 10 * U, -h / 2 + 10 * U, w - 20 * U, h - 20 * U);
    const L = -w / 2 + 36 * U;
    ctx.textAlign = 'left'; ctx.fillStyle = '#6b5a3c'; ctx.font = `600 ${w * 0.028}px Montserrat`; ctx.fillText(o.kicker || '', L, -h / 2 + h * 0.2);
    ctx.fillStyle = '#2b2116'; let fs = w * 0.062; ctx.font = `700 ${fs}px "Libre Baskerville"`; const maxW = w - 72 * U; const tw = ctx.measureText(o.title || '').width; if (tw > maxW) { fs *= maxW / tw; ctx.font = `700 ${fs}px "Libre Baskerville"`; } ctx.fillText(o.title || '', L, -h / 2 + h * 0.37);
    ctx.strokeStyle = '#7a6a4a'; ctx.lineWidth = 1.5 * U; ctx.beginPath(); ctx.moveTo(L, -h / 2 + h * 0.44); ctx.lineTo(w / 2 - 36 * U, -h / 2 + h * 0.44); ctx.stroke();
    ctx.fillStyle = o.bodyColor || '#4a3e2c'; ctx.font = `${o.bodyBold ? 700 : 400} ${w * (o.bodySize || 0.034)}px ${o.bodyBold ? '"Libre Baskerville"' : 'Montserrat'}`; ctx.fillText(o.body || '', L, -h / 2 + h * 0.57);
    ctx.strokeStyle = 'rgba(120,100,70,0.25)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(L, -h / 2 + h * (0.68 + i * 0.07)); ctx.lineTo(w / 2 - 36 * U, -h / 2 + h * (0.68 + i * 0.07)); ctx.stroke(); }
    if (o.seal && t > t0 + (o.sealAt || 0.8)) { ctx.strokeStyle = '#8b1e1e'; ctx.lineWidth = 2.5 * U; ctx.strokeRect(w / 2 - 190 * U, h / 2 - 76 * U, 150 * U, 40 * U); ctx.fillStyle = '#8b1e1e'; ctx.textAlign = 'center'; ctx.font = `700 ${22 * U}px "Libre Baskerville"`; ctx.fillText(o.seal, w / 2 - 115 * U, h / 2 - 49 * U); }
    ctx.restore();
  });
  const tagBox = (str, x, y, t, t0, o = {}) => q(() => { // cream label box (reference "Anthrax", "Smallpox")
    const s = pop(t, t0, 0.22); if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = `700 ${(o.size || 36) * U}px "Libre Baskerville"`;
    const w = ctx.measureText(str).width + 34 * U, h = (o.size || 36) * 1.5 * U;
    ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 12 * U; ctx.fillStyle = o.bg || '#efe6cc'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
    ctx.fillStyle = o.color || '#2b2116'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, 2 * U); ctx.restore();
  }, y, 0);
  const sceneTitle = (str, t, t0, o = {}) => title(str, t, t0, { x: o.x ?? W * 0.06, y: o.y ?? H * 0.14, size: o.size || 58, align: o.align || 'left' });
  const polaroidOn = (bgName, t, s, camLL, sea, pits) => { plate(bgName, 0.5, { push: 0, blur: 6 }); polaroid(W * 0.5, H * 0.55, 560 * U, t, s.t0, -0.04, camLL, sea, pits); };

  const V3 = {
    open: (t, lt, u, s) => { plate('train', u, { push: 0.08 }); sceneTitle('Spring 1988', t, s.t0 + 0.2); sub('USSR', t, s.t0 + 0.6, { x: W * 0.06, y: H * 0.21, align: 'left' }); if (t > C.secret) stampQ('TOP SECRET', W * 0.7, H * 0.3, 70, t, C.secret + 0.1, { rot: -0.08 }); },
    carry: (t, lt, u, s) => { plate('office', u); who('soldier', 'neutral', W * 0.16, FLOOR, HH, t, s.t0, { slide: -0.3 }); who('scientist', 'neutral', W * 0.84, FLOOR, HH, t, s.t0 + 0.1, { slide: 0.3 }); card(W * 0.5, H * 0.44, 560 * U, t, s.t0 + 0.4, { kicker: 'FREIGHT RECORD · 1988', title: 'Freight manifest', body: t > C.anthrax ? 'ANTHRAX — hundreds of tons' : 'Contents: classified', bodyBold: t > C.anthrax, bodyColor: t > C.anthrax ? '#8b1e1e' : '#4a3e2c' }); },
    buried: (t, lt, u, s) => { plate('village', u, { night: 0.85 }); ctx.fillStyle = '#1b140c'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.86, 190 * U, 46 * U, 0, 0, Math.PI * 2); ctx.fill(); sprite(ctx, kit.canister, W * 0.5, H * 0.74 + ease.cam(clamp(lt / 1.4)) * 130 * U, 150 * U, { anchor: 'center', alpha: 1 - clamp((lt - 1.2) / 0.3) }); who('soldier', 'neutral', W * 0.2, FLOOR, HH, t, null, {}); who('soldier', 'angry', W * 0.8, FLOOR, HH, t, null, {}); sceneTitle('buried forever', t, s.t0 + 0.2, { x: W / 2, align: 'center' }); },
    tSecret: (t, lt, u, s) => { polaroidOn('office', t, s, [59.3, 45.15, 9.8], 1, false); stampQ('CLASSIFIED', W * 0.62, H * 0.66, 56, t, s.t0 + 0.45, { rot: -0.12 }); title('a secret island', t, s.t0 + 0.1, { size: 50 }); },
    tShip: (t, lt, u, s) => { plate('dock', u, { push: 0.1 }); title('a ship that sailed too close', t, s.t0 + 0.1, { size: 46 }); },
    military: (t, lt, u, s) => { plate('office', u); who('general', 'smile', W * 0.2, FLOOR, HH * 1.05, t, s.t0, { slide: -0.3, right: 'out' }); who('scientist', 'neutral', W * 0.82, FLOOR, HH, t, s.t0 + 0.2, { slide: 0.3 }); card(W * 0.52, H * 0.42, 520 * U, t, s.t0 + 0.5, { kicker: 'ARAL SEA · ASSESSMENT', title: 'Vozrozhdeniya', body: 'Remote · water on every side' }); speech('Perfect.', W * 0.22, H * 0.2, t, s.t0 + 1.4, [W * 0.22, H * 0.33]); },
    bio: (t, lt, u, s) => { plate('dock', u); who('soldier', 'neutral', W * 0.18, FLOOR, HH, t, s.t0, { slide: -0.3 }); who('scientist', 'neutral', W * 0.42, FLOOR, HH * 0.95, t, s.t0 + 0.15, { slide: -0.3, hold: 'clipboard' }); sceneTitle('1936', t, s.t0 + 0.1); tagBox('Biological weapons tests', W * 0.7, H * 0.3, t, s.t0 + 0.5); },
    y1954: (t, lt, u, s) => { plate('office', u); card(W * 0.5, H * 0.5, 640 * U, t, s.t0 + 0.1, { kicker: 'FACILITY RECORD · 1954', title: 'Aral Sea facility', body: 'Code name:' }); stampQ('ARALSK-7', W * 0.56, H * 0.6, 70, t, C.code + 0.05, { rot: -0.07, color: '#b3261e' }); sceneTitle('1954', t, s.t0 + 0.1, { x: W * 0.94, align: 'right' }); },
    p1500: (t, lt, u, s) => { plate('village', u, { push: 0.07 }); sceneTitle('Kantubek', t, s.t0 + 0.1); sub('About 1,500 residents', t, s.t0 + 0.6, { x: W * 0.06, y: H * 0.21, align: 'left', color: '#f5e6c8' }); who('scientist', 'neutral', W * 0.5, FLOOR, HH * 0.8, t, C.sci); who('soldier', 'neutral', W * 0.64, FLOOR, HH * 0.8, t, C.sold); who('villagerW', 'smile', W * 0.78, FLOOR, HH * 0.8, t, C.fam); who('worker', 'smile', W * 0.9, FLOOR, HH * 0.8, t, C.fam + 0.15); },
    range: (t, lt, u, s) => { plate('room', u); who('worker', 'neutral', W * 0.18, FLOOR, HH, t, s.t0, { slide: -0.3 }); who('woman', 'worried', W * 0.5, FLOOR, HH, t, s.t0 + 0.15, { slide: 0.2 }); who('soldier', 'neutral', W * 0.82, FLOOR, HH, t, s.t0 + 0.3, { slide: 0.3 }); sceneTitle('the test range', t, s.t0 + 0.1); if (t > C.deadly) { tagBox('Anthrax', W * 0.18, H * 0.3, t, C.deadly); tagBox('Smallpox', W * 0.5, H * 0.3, t, C.deadly + 0.3); tagBox('Plague', W * 0.82, H * 0.3, t, C.deadly + 0.6); } },
    rule: (t, lt, u, s) => { plate('office', u); card(W * 0.5, H * 0.5, 640 * U, t, s.t0, { kicker: 'TEST PROTOCOL', title: 'Safety rule No. 1', body: 'Test only when the wind blows south' }); },
    colonel: (t, lt, u, s) => { plate('office', u); who('general', 'neutral', W * 0.24, FLOOR + H * 0.12, H * 0.78, t, s.t0, { slide: -0.3, right: 'out' }); q(() => { textFx(ctx, '“Only when the wind', W * 0.68, H * 0.36, { font: `700 ${46 * U}px "Libre Baskerville"`, t, t0: C.only, per: 0.025, halo: true }); textFx(ctx, 'blew south.”', W * 0.68, H * 0.45, { font: `700 ${46 * U}px "Libre Baskerville"`, t, t0: C.only + 0.5, per: 0.025, halo: true }); textFx(ctx, '— a former Soviet colonel', W * 0.68, H * 0.53, { font: `700 ${26 * U}px Montserrat`, color: Y, t, t0: C.only + 1.0, per: 0.015, halo: true }); }); },
    onboard: (t, lt, u, s) => { plate('deckCabin', u); who('woman', 'smile', W * 0.6, FLOOR, HH, t, s.t0, { slide: 0.3, hold: 'jar', bob: t > C.samples }); sceneTitle('collect samples', t, C.samples, { size: 46 }); if (t > C.twice) tagBox('twice a day', W * 0.24, H * 0.34, t, C.twice); },
    aug6: (t, lt, u, s) => { plate('deck', u); who('woman', 'worried', W * 0.34, FLOOR, HH, t, null, { left: 'up', right: 'up' }); sceneTitle('August 1971', t, s.t0 + 0.1); [[C.fever, 'Fever'], [C.head, 'Headache'], [C.muscles, 'Aching muscles']].forEach(([t0, str], i) => { if (t > t0) tagBox(str, W * 0.74, H * (0.36 + i * 0.13), t, t0, { size: 32 }); }); },
    rash: (t, lt, u, s) => { plate('room', u); who('woman', 'worried', W * 0.28, FLOOR, HH, t, null, { rash: true }); who('doctor', 'worried', W * 0.76, FLOOR, HH, t, s.t0 + 0.4, { slide: 0.3, hold: 'clipboard' }); sceneTitle('Aralsk', t, s.t0 + 0.1, { x: W / 2, align: 'center' }); if (t > C.smallpox) tagBox('SMALLPOX', W * 0.5, H * 0.27, t, C.smallpox + 0.1, { color: '#8b1e1e' }); },
    ten: (t, lt, u, s) => { plate('room', u, { blur: 3 }); card(W * 0.5, H * 0.5, 680 * U, t, s.t0, { kicker: 'ARALSK · 1971', title: 'Public health bulletin', body: t > C.three ? '10 cases  ·  3 deaths' : '10 cases', bodyBold: true, bodySize: 0.05 }); },
    quar: (t, lt, u, s) => { plate('street', u); ctx.fillStyle = '#c33'; ctx.fillRect(W * 0.3, H * 0.8, W * 0.36, 12 * U); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#c33'; ctx.fillRect(W * 0.3 + i * W * 0.06, H * 0.8, W * 0.06, 12 * U); } who('worker', 'worried', W * 0.18, FLOOR, HH, t, s.t0, { slide: -0.3 }); who('soldier', 'angry', W * 0.82, FLOOR, HH, t, s.t0 + 0.2, { slide: 0.3, right: 'out' }); sceneTitle('QUARANTINE', t, s.t0 + 0.3, { x: W / 2, align: 'center' }); if (t > C.traffic) sub('no traffic in or out', t, C.traffic, { y: H * 0.21, size: 30 }); },
    vacc: (t, lt, u, s) => { plate('room', u); ['villager', 'villagerW', 'worker', 'woman', 'villager'].forEach((n, i) => who(n, i % 2 ? 'smile' : 'neutral', W * (0.1 + i * 0.12), FLOOR, HH * 0.85, t, s.t0 + 0.2 + i * 0.1)); who('doctor', 'neutral', W * 0.84, FLOOR, HH, t, s.t0 + 0.1, { slide: 0.3, hold: 'syringe' }); sceneTitle('Mass vaccination', t, s.t0 + 0.1, { x: W / 2, align: 'center' }); num(W / 2, H * 0.24, t, s.t0 + 0.4, 1.0, 0, 50000, { suffix: ' people', size: 46 }); if (t > C.weeks) sub('in under two weeks', t, C.weeks, { y: H * 0.31, size: 28, color: '#f5e6c8' }); },
    secret2: (t, lt, u, s) => { plate('office', u); card(W * 0.5, H * 0.5, 660 * U, t, s.t0, { kicker: 'ARALSK · 1971', title: 'Outbreak records', body: 'Origin remains disputed', seal: 'SEALED', sealAt: 1.0 }); },
    general: (t, lt, u, s) => { plate('archive', u); who('general', 'neutral', W * 0.22, FLOOR, HH, t, s.t0, { slide: -0.3, hold: 'pen' }); card(W * 0.62, H * 0.46, 560 * U, t, s.t0 + 0.4, { kicker: 'MEMOIRS · A SOVIET GENERAL', title: 'The 1971 test', body: 'Written years later' }); },
    g400: (t, lt, u, s) => { plate('archive', 0.5, { push: 0, blur: 5 }); paperSheet(W * 0.5, H * 0.55, W * 0.8, H * 0.62, t, s.t0 - 0.3, 0); const hl = ease.cam(clamp((t - s.t0 - 0.4) / 0.4)); ctx.save(); ctx.globalAlpha = 0.65; ctx.fillStyle = '#ffe94a'; ctx.fillRect(W * 0.27, H * 0.5, W * 0.46 * hl, H * 0.075); ctx.restore(); q(() => ['...that summer, on the island,', '400 grams of smallpox', 'were set off during a test.'].forEach((ln, i) => textFx(ctx, ln, W * 0.5, H * (0.44 + i * 0.1), { font: `400 ${(i === 1 ? 50 : 38) * U}px "Libre Baskerville"`, color: '#2c2214', t: 1e9, shadow: false }))); },
    argue: (t, lt, u, s) => { plate('archive', u); who('scientist', 'worried', W * 0.24, FLOOR, HH, t, s.t0, { slide: -0.3, right: 'out' }); who('official', 'neutral', W * 0.76, FLOOR, HH, t, s.t0 + 0.2, { slide: 0.3, hold: 'magnifier' }); speech('Somewhere else?', W * 0.5, H * 0.24, t, s.t0 + 0.8); },
    back: (t, lt, u, s) => { plate('train', u, { push: 0.1 }); sceneTitle('1988', t, s.t0 + 0.1); sub('back to that train', t, s.t0 + 0.4, { x: W * 0.06, y: H * 0.21, align: 'left', color: '#f5e6c8' }); },
    treaty: (t, lt, u, s) => { plate('office', u); who('general', 'smile', W * 0.16, FLOOR, HH, t, s.t0, { slide: -0.3 }); who('scientist', 'neutral', W * 0.84, FLOOR, HH, t, s.t0 + 0.2, { slide: 0.3 }); card(W * 0.5, H * 0.46, 600 * U, t, s.t0 + 0.4, { kicker: 'INTERNATIONAL TREATY', title: 'Biological Weapons', body: 'Convention — signed by the USSR' }); },
    poured: (t, lt, u, s) => { plate('room', u); for (let i = 0; i < 4; i++) sprite(ctx, kit.canister, W * (0.38 + i * 0.08), FLOOR, 160 * U * pop(t, s.t0 + 0.2 + i * 0.08), { anchor: 'bottom' }); who('scientist', 'neutral', W * 0.14, FLOOR, HH, t, null, { hold: 'jar' }); who('scientist', 'worried', W * 0.86, FLOOR, HH, t, null, { hold: 'bleach' }); num(W * 0.5, H * 0.14, t, C.l250, 0.6, 0, 250, { suffix: ' litres each', size: 52 }); if (t > C.bleach) tagBox('+ bleach', W * 0.5, H * 0.26, t, C.bleach); },
    loaded: (t, lt, u, s) => { plate('train', u, { push: 0.08 }); for (let i = 0; i < 4; i++) { const k = clamp((lt - 0.3 - i * 0.35) / 0.5); sprite(ctx, kit.canister, lerp(W * 0.12, W * (0.52 + i * 0.06), ease.cam(k)), lerp(H * 0.9, H * 0.55, ease.cam(k)) - Math.sin(Math.PI * k) * 100 * U, 80 * U, { anchor: 'center', alpha: 1 - clamp((k - 0.95) * 20) }); } who('soldier', 'neutral', W * 0.12, FLOOR, HH, t, null, { left: 'up', right: 'up' }); sceneTitle('two dozen cars', t, s.t0 + 0.6, { x: W * 0.94, align: 'right' }); },
    dug: (t, lt, u, s) => { plate('village', u, { night: 0.85 }); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#1b140c'; ctx.beginPath(); ctx.ellipse(W * (0.15 + i * 0.24), H * 0.9, 80 * U, 18 * U, 0, 0, Math.PI * 2); ctx.fill(); } [0.2, 0.5, 0.8].forEach((x, i) => { const a = -0.5 + Math.sin(t * 6 + i) * 0.35, X = W * x, hh = HH * 0.9; const hp = [X + 118 * hh / 360, FLOOR - 120 * hh / 360 + Math.sin(t * 6 + i) * 8 * U]; who('soldier', 'neutral', X, FLOOR, hh, t, null, { right: 'hold', rt: hp }); shovel(ctx, hp[0], hp[1], hh * 0.6, a); }); num(W * 0.5, H * 0.14, t, C.pits, 0.8, 0, 11, { suffix: ' pits', size: 60 }); },
    cotton: (t, lt, u, s) => { plate('cotton', u); who('worker', 'neutral', W * 0.16, FLOOR, HH, t, s.t0, { slide: -0.3 }); who('villagerW', 'smile', W * 0.84, FLOOR, HH, t, s.t0 + 0.2, { slide: 0.3 }); sceneTitle('cotton in the desert', t, s.t0 + 0.1, { x: W / 2, align: 'center' }); },
    april: (t, lt, u, s) => { plate('village', u); sceneTitle('Kantubek · 1992', t, s.t0 + 0.1); ['soldier', 'woman', 'villager'].forEach((n, i) => who(n, 'sad', W * (0.42 + i * 0.12), FLOOR, HH * 0.8, t, null, { hold: 'suitcase', exit: n === 'soldier' ? s.t0 + 1.0 : C.families + 0.3, exitDir: 1 })); },
    ghost: (t, lt, u, s) => { plate('street', u, { push: 0.1 }); const tx = ((lt * 0.25) % 1.2) * W - W * 0.1; ctx.save(); ctx.translate(tx, H * 0.88); ctx.rotate(lt * 4); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3 * U; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(0, 0, 30 * U, i, i + 2); ctx.stroke(); } ctx.restore(); sceneTitle('Kantubek', t, s.t0 + 0.2); sub('a ghost town', t, s.t0 + 0.6, { x: W * 0.06, y: H * 0.21, align: 'left', color: '#f5e6c8' }); },
    sats: (t, lt, u, s) => { plate('archive', u); card(W * 0.5, H * 0.48, 620 * U, t, s.t0 + 0.1, { kicker: 'US INTELLIGENCE · 1988', title: 'Satellite imagery', body: 'Unusual activity on the island' }); sprite(ctx, kit.spysat, W * 0.82, H * 0.2, 110 * U * pop(t, s.t0 + 0.4), { anchor: 'center' }); },
    photo: (t, lt, u, s) => { polaroidOn('archive', t, s, [59.27, 45.08, 10.4], 0.1, true); title('1988', t, s.t0 + 0.2, { size: 50 }); },
    truth: (t, lt, u, s) => { plate('archive', u); who('official', 'worried', W * 0.22, FLOOR, HH, t, s.t0, { slide: -0.3, hold: 'suitcase' }); who('official', 'neutral', W * 0.8, FLOOR, HH, t, s.t0 + 0.3, { slide: 0.3 }); sceneTitle('1992', t, s.t0 + 0.1, { x: W / 2, align: 'center' }); if (t > C.alibek) card(W * 0.52, H * 0.45, 540 * U, t, C.alibek, { kicker: '1992 · TESTIMONY', title: 'Ken Alibek', body: 'Former Soviet program official' }); },
    samples2: (t, lt, u, s) => { plate('room', u); who('hazmat', 'neutral', W * 0.26, FLOOR, HH, t, s.t0, { slide: -0.3, hold: 'jar' }); who('hazmat', 'worried', W * 0.76, FLOOR, HH, t, s.t0 + 0.3, { slide: 0.3, hold: 'magnifier' }); if (t > C.tenYears) tagBox('about 10 years later', W * 0.5, H * 0.18, t, C.tenYears); },
    six: (t, lt, u, s) => { plate('archive', u, { blur: 3 }); card(W * 0.5, H * 0.5, 700 * U, t, s.t0, { kicker: 'VOZROZHDENIYA · FOLLOW-UP', title: 'The buried hazard remained', body: '6 of 11 pits still held living spores', bodyBold: true, bodyColor: '#3d6b1f' }); },
    walk: (t, lt, u, s) => { plate('street', u); who('worker', 'neutral', W * 0.44 + lt * W * 0.03, FLOOR, HH, t, s.t0, { slide: -0.4 }); sceneTitle('anyone could walk in', t, s.t0 + 0.2, { x: W / 2, align: 'center' }); },
    bleach2: (t, lt, u, s) => { plate('street', u); ctx.fillStyle = '#2a1d10'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.88, 230 * U, 50 * U, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 18; i++) { ctx.save(); ctx.globalAlpha = t > C.alive ? 0.6 + 0.4 * Math.sin(t * 6 + i) : 0.25; ctx.fillStyle = '#b6ff5a'; ctx.shadowColor = '#b6ff5a'; ctx.shadowBlur = 12 * U; ctx.beginPath(); ctx.arc(W * 0.5 + (rand(i) - 0.5) * 360 * U, H * 0.88 + (rand(i + 3) - 0.5) * 60 * U, 5 * U, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      who('hazmat', 'neutral', W * 0.16, FLOOR, HH, t, s.t0, { slide: -0.3, hold: 'bleach' }); who('hazmat', t > C.alive ? 'worried' : 'neutral', W * 0.84, FLOOR, HH, t, s.t0 + 0.2, { slide: 0.3, hold: 'bleach' });
      tagBox('2× bleach', W * 0.3, H * 0.2, t, s.t0 + 0.3); if (t > C.sand) tagBox('1.5 m of sand removed', W * 0.66, H * 0.2, t, C.sand);
      if (t > C.alive) sceneTitle('still alive', t, C.alive, { x: W / 2, y: H * 0.36, align: 'center' }); },
    teams: (t, lt, u, s) => { plate('street', u); ['hazmat', 'hazmat', 'hazmat'].forEach((n, i) => who(n, 'neutral', W * (0.22 + i * 0.28), FLOOR, HH, t, s.t0 + 0.1 + i * 0.12, { hold: i === 1 ? 'syringe' : null })); sceneTitle('2002', t, s.t0 + 0.1, { x: W / 2, align: 'center' }); sub('Cleanup teams arrive', t, s.t0 + 0.5, { y: H * 0.22, color: '#f5e6c8', size: 34 }); },
  };
  // (v3 photo-plate remap disabled: the user preferred the illustrated peg2 version)
  // shots still not plate-based (and not maps) fall back to a blurred plate instead of any plain colour


  // ------------------------------------------------------------ shared drawers used above
  function rankBadge(x, y, rk, t, t0) {
    const s = pop(t, t0); if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = Y; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 14 * U;
    ctx.beginPath(); ctx.arc(0, 0, 56 * U, 0, Math.PI * 2); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#1b1b1b'; ctx.font = `900 ${50 * U}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('#' + rk, 0, 3 * U);
    ctx.restore();
  }
  function mapFaceBadge(x, y, t, t0, mood) { // a USSR "character" card for document scenes
    const s = pop(t, t0); if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = SOV; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20 * U;
    ctx.beginPath(); ctx.roundRect(-140 * U, -110 * U, 280 * U, 220 * U, 30 * U); ctx.fill(); ctx.restore();
    mapFace(ctx, x, y, 150 * U, { s, mood, look: [-0.8, 0.2] });
  }
  function pits(v, t, t0, coverAt, glowing = false) {
    for (let i = 0; i < 11; i++) {
      const [px, py] = v.p(RANGE[0] - 0.075 + (i % 4) * 0.05 + (Math.floor(i / 4) % 2) * 0.025, RANGE[1] + 0.055 - Math.floor(i / 4) * 0.045);
      const sc = pop(t, t0 + i * 0.1); if (sc <= 0) continue;
      const iz = v.scaleAt(10, 0.3, 1.6), cover = coverAt > 0 ? clamp((t - coverAt - i * 0.06) / 0.5) : 0;
      ctx.save(); ctx.translate(px, py); ctx.scale(sc, sc);
      ctx.fillStyle = '#3a2a18'; ctx.beginPath(); ctx.ellipse(0, 0, 22 * U * iz, 10 * U * iz, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = glowing ? `rgba(170,250,80,${0.6 + 0.3 * Math.sin(t * 5 + i)})` : `rgba(160,190,70,${0.85 * (1 - cover)})`;
      if (glowing) { ctx.shadowColor = '#b6ff5a'; ctx.shadowBlur = 20 * U; }
      ctx.beginPath(); ctx.ellipse(0, 1 * U, 16 * U * iz, 7 * U * iz, 0, 0, Math.PI * 2); ctx.fill();
      if (cover > 0) { ctx.shadowColor = 'transparent'; ctx.fillStyle = `rgba(214,186,130,${cover})`; ctx.beginPath(); ctx.ellipse(0, 0, 23 * U * iz, 11 * U * iz, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  }
  function polaroid(x, y, w, t, t0, rot, camLL, sea, withPits = false) { // satellite photo card
    const s = pop(t, t0, 0.3); if (s <= 0) return;
    const pv = new View(W, H, { x: 0, y: 0, z: camLL[2], k: U, rot: 0, sx: 0, sy: 0 });
    const m = (lon, lat) => { const sn = Math.sin((lat * Math.PI) / 180); return [(lon + 180) / 360, 0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI)]; };
    [pv.cam.x, pv.cam.y] = m(camLL[0], camLL[1]);
    octx.save(); drawSat(octx, pv, sea); octx.restore();
    if (withPits) { const save = ctx; }
    const ph = w * 0.78;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30 * U; ctx.fillStyle = '#1b1814'; ctx.fillRect(-w / 2, -w * 0.47, w, w * 0.98); ctx.shadowColor = 'transparent'; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2 * U; ctx.strokeRect(-w / 2, -w * 0.47, w, w * 0.98); ctx.shadowColor = 'transparent';
    const sh = H * 0.62, sw = sh * (w * 0.9 / ph);
    ctx.drawImage(off, (W - sw) / 2, (H - sh) / 2, sw, sh, -w * 0.45, -w * 0.42, w * 0.9, ph);
    if (withPits) for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#e02b2b'; ctx.lineWidth = 4 * U; ctx.beginPath(); ctx.arc(-w * 0.12 + i * w * 0.1, ph * 0.05 - w * 0.06 + (i % 2) * w * 0.06, w * 0.05, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }

  // ------------------------------------------------------------ camera per map shot (hold -> snap -> hold)
  let prevCam = null;
  SHOTS.forEach((s) => {
    if (s.fmt !== 'map') return;
    s.camFrom = s.from || prevCam || [s.cam[0], s.cam[1], s.cam[2] - 0.4];
    prevCam = s.cam;
  });
  const merc = (lon, lat) => { const sn = Math.sin((lat * Math.PI) / 180); return [(lon + 180) / 360, 0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI)]; };
  function camAt(s, t) {
    const lt = t - s.t0, u = ease.cam(clamp(lt / (s.snap || 0.6)));
    const a = merc(s.camFrom[0], s.camFrom[1]), b = merc(s.cam[0], s.cam[1]);
    const z = lerp(s.camFrom[2], s.cam[2], u) + Math.max(0, lt - (s.snap || 0.6)) * (s.drift ?? 0.012);
    return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), z, k: U, rot: 0, sx: 0, sy: 0 };
  }

  // ------------------------------------------------------------ frame
  let lastIdx = 0;
  function render(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    let i = SHOTS.findIndex((s) => t >= s.t0 && t < s.t1); if (i < 0) i = SHOTS.length - 1;
    const s = SHOTS[i], lt = t - s.t0, u = clamp(lt / (s.t1 - s.t0));
    TQ = []; LANES = { top: 0, bottom: 0 };
    let v = null;
    if (s.fmt === 'map') {
      const cam = camAt(s, t); v = new View(W, H, cam);
      const lvl = typeof s.sea === 'function' ? s.sea(t) : (s.sea ?? 1);
      const prev = SHOTS[i - 1];
      if (s.wipe && prev && prev.fmt === 'map' && lt < 0.4) {
        drawMap(ctx, v, prev.style, lvl);
        const x = wipeX(W, lt / 0.4); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); drawMap(ctx, v, s.style, lvl); ctx.restore();
      } else drawMap(ctx, v, s.style, lvl);
      vignette(ctx, W, H, 0.4);
      s.draw(t, lt, u, s, v);
      if (s.wipe && prev && prev.fmt === 'map' && lt < 0.4) wipeLine(ctx, W, H, lt / 0.4, U);
      const c0 = camAt(s, t - 1 / FPS), dz = Math.abs(cam.z - c0.z) * FPS;
      if (dz > 2.2 && dz < 40) zoomBlur(ctx, W, H, clamp((dz - 2.2) / 5) * 0.55);
    } else if (s.fmt === 'plate') {
      s.draw(t, lt, u, s);
    } else {
      if (s.fmt === 'set') drawSet(ctx, W, H, s.set, u, { push: s.push ?? 0.06, opts: s.opts || {} });
      s.draw(t, lt, u, s);
    }
    // text lanes get a soft dark scrim so text sits on its own clean band, never on busy elements
    if (LANES.top > 0) { const g = ctx.createLinearGradient(0, 0, 0, H * 0.34); g.addColorStop(0, `rgba(5,8,12,${0.62 * LANES.top})`); g.addColorStop(1, 'rgba(5,8,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.34); }
    if (LANES.bottom > 0) { const g = ctx.createLinearGradient(0, H * 0.7, 0, H); g.addColorStop(0, 'rgba(5,8,12,0)'); g.addColorStop(1, `rgba(5,8,12,${0.62 * LANES.bottom})`); ctx.fillStyle = g; ctx.fillRect(0, H * 0.7, W, H * 0.3); }
    // text last: nothing covers text
    for (const fn of TQ) fn();
    if (SHORT) drawCaption(ctx, W, H, CAPS, t, { size: 54 * U, yFrac: 0.775, pill: true });
    // snappy entrance for format changes (whip / zoom blur in the first frames)
    const prev = SHOTS[i - 1];
    if (prev && (prev.fmt !== s.fmt || s.fmt !== 'map') && lt < 0.18) {
      const k = 1 - lt / 0.18;
      if (i % 2) dirBlur(ctx, W, H, 160 * U * k, 0); else zoomBlur(ctx, W, H, k);
    }
    ctx.save(); ctx.font = `500 ${13 * U}px Roboto`; ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.textAlign = 'right';
    ctx.fillText('Imagery: NASA GIBS · Sentinel-2 cloudless 2018 by EOX (CC BY-NC-SA 4.0) · Natural Earth', W - 12 * U, H - 10 * U);
    ctx.restore();
  }

  // ------------------------------------------------------------ thumbnail (cfg.thumb): one still for the short
  if (cfg.thumb) {
    const thumbRender = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
      const mc = merc(ISLAND[0], ISLAND[1]);
      const v = new View(W, H, { x: mc[0], y: mc[1], z: 10.1, k: U, rot: 0, sx: 0, sy: -H * 0.06 });
      drawMap(ctx, v, 'sat', cfg.sea ?? 0.4);
      // toxic island + face
      const [ix, iy] = v.p(...ISLAND);
      ctx.save(); ctx.shadowColor = '#b6ff5a'; ctx.shadowBlur = 60 * U;
      fillRegion(ctx, geoPath(v, geo.island), { color: '#b8f04a', a: 1 }, { alpha: 0.88, lw: 7 * U, rim: 0.9, glow: 34 * U, outline: '#1a2a08' });
      ctx.restore();
      // mood: darken edges, red-tinted top and bottom bands for text / characters
      vignette(ctx, W, H, 0.75);
      let g = ctx.createLinearGradient(0, 0, 0, H * 0.36); g.addColorStop(0, 'rgba(8,4,4,0.92)'); g.addColorStop(0.7, 'rgba(30,6,6,0.55)'); g.addColorStop(1, 'rgba(30,6,6,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.36);
      g = ctx.createLinearGradient(0, H * 0.6, 0, H); g.addColorStop(0, 'rgba(8,4,4,0)'); g.addColorStop(1, 'rgba(8,4,4,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, H * 0.6, W, H * 0.4);
      mapFace(ctx, ix, iy, 230 * U, { s: 1, mood: 'shock', look: [0, 0.4] });
      // glowing biohazard badges around the island
      for (const [dx, dy, r] of [[-330, -170, 58], [340, -60, 70], [-320, 190, 46]]) {
        ctx.save(); ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 40 * U; bio(ix + dx * U, iy + dy * U, r * U); ctx.restore();
      }
      // characters
      actor(kit.hazmat, W * 0.25, H * 0.965, 620 * U, 0, null, { hold: 'jar' });
      actor(kit.soldierStern, W * 0.76, H * 0.965, 620 * U, 0, null, { right: 'out', flip: true });
      // title block (drawn last, nothing covers it)
      const big = (str, y, size, fill) => {
        ctx.save(); ctx.font = `900 ${size}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 24 * U; ctx.shadowOffsetY = 6 * U;
        ctx.lineWidth = size * 0.14; ctx.strokeStyle = '#120808'; ctx.strokeText(str, W / 2, y);
        ctx.shadowColor = 'transparent'; ctx.fillStyle = fill; ctx.fillText(str, W / 2, y); ctx.restore();
      };
      big('ANTHRAX', H * 0.115, 172 * U, '#ffd23a');
      big('ISLAND', H * 0.2, 172 * U, '#ffffff');
      // subline pill
      ctx.save(); ctx.font = `800 ${50 * U}px Montserrat`; ctx.textAlign = 'center';
      const sl = "THE USSR'S DEADLIEST SECRET", tw = ctx.measureText(sl).width + 70 * U, py = H * 0.258;
      ctx.fillStyle = '#c8211f'; ctx.beginPath(); ctx.roundRect(W / 2 - tw / 2, py - 56 * U, tw, 80 * U, 16 * U); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillText(sl, W / 2, py); ctx.restore();
      // stamp
      stamp2(ctx, 'TOP SECRET', W * 0.5, H * 0.585, 70 * U, 10, 0, { rot: -0.09 });
    };
    return { render: thumbRender, duration: 1, sfx: [], music: false, vo: null, cues: C, shots: [] };
  }

  const sfx = [];
  SHOTS.forEach((s, i) => { if (i) sfx.push(s.fmt === 'map' && SHOTS[i - 1].fmt === 'map' ? [s.t0, 'whoosh', 0.7, 0.45] : [s.t0, 'slide']); });
  return { render, duration: DUR, sfx, music: true, vo: SHORT ? 'data/vo/voz_short.wav' : 'data/vo/voz_edit.wav', cues: C, shots: SHOTS.map((s) => [s.t0.toFixed(1), s.fmt, s.key, s.set || '']) };
}
