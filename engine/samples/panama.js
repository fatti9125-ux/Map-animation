// 16:9 sample: "Why the Panama Canal matters" (~38 s)
// Long-form grammar: hold -> snap -> hold camera, satellite <-> parchment line wipes, timeline ruler,
// pins, neon badges, fireworks, night + rain + mosquitoes, and peg-doll miniatures with STICK ARMS.
import {
  FPS, clamp, lerp, inv, ease, pop, life, rand, Camera, View, TileLayer, geoPath, regionColor,
  fillRegion, textFx, drawCaption, drawOn, bezierPts, arrowHead, handEllipse, sprite, contactShadow,
  zoomBlur, dirBlur, vignette, paperTexture, drawRelief,
} from '../src/core.js';
import { buildKit, googlyEyes, hoseArm, flagCard, pointer, stickArms, pegPt, shovel } from '../src/characters.js';
import { routePts, pointAlong, ruler, pin, badge, firework, mosquitoes, rain, nightGrade, wipeX, wipeLine, neonEdge, wipeFill, counter, stamp2 } from '../src/mograph.js';

export const DURATION = 38;
const Y = '#F6EA1E';
const C = { pan: '#2fbf72', col: '#e0872e', route: '#ff9b3d', green: '#38f27a', canal: '#43c3ff' };
const INK = 'rgba(40,26,12,0.9)';

export const CAPTIONS = [
  [0.0, 'Before 1914'], [0.9, 'a ship from New York to San Francisco'], [2.6, 'had to sail around South America'],
  [4.6, '20,900 kilometers'], [5.9, 'unless you could cut through here'], [7.4, 'Panama'], [8.3, 'just 80 km of jungle'],
  [9.9, 'In 1881, France tried first'], [11.7, 'thousands of workers started digging'], [13.6, 'but mud, rain and mosquitoes'],
  [15.3, 'killed over 20,000 of them'], [17.0, 'and France gave up'], [18.3, 'In 1903, the US wanted to try'],
  [20.0, 'but Panama belonged to Colombia'], [21.6, 'Colombia said no'], [22.6, "so the US backed Panama's independence"],
  [24.6, 'and started digging again'], [26.4, 'Ten years later'], [27.4, 'the Panama Canal opened'],
  [29.0, 'New York to San Francisco'], [30.6, 'now just 8,400 kilometers'], [32.2, 'And in 1999'],
  [33.2, 'the US handed it over to Panama'], [35.0, 'for good'], [36.2, ''],
];

const NY = [-74.0, 40.7], SF = [-122.4, 37.8];
const COLON = [-79.9, 9.36], PCITY = [-79.52, 8.97];
const CANAL = [COLON, [-79.92, 9.25], [-79.86, 9.17], [-79.76, 9.12], [-79.68, 9.06], [-79.62, 9.01], PCITY];
const R1 = [NY, [-68, 33], [-55, 20], [-38, 0], [-35, -8], [-40, -22], [-50, -35], [-60, -48], [-66, -56.5], [-74, -54], [-78, -45], [-76, -30], [-80, -12], [-90, 2], [-104, 14], [-116, 24], [-121, 33], SF];
const R2 = [NY, [-72, 32], [-74, 22], [-77, 15], COLON, PCITY, [-84, 7], [-95, 12], [-108, 19], [-117, 27], SF];

const k = (t, lon, lat, z, e = 'cam') => ({ t, lon, lat, z, ease: e });
const KEYS = [
  k(0, -80, -6, 3.55), k(5.9, -80, -6, 3.62, 'linear'),          // hold (barely drifting)
  k(7.5, -79.75, 9.1, 8.15),                                      // glide in (4.5 lvls / 1.6 s)
  k(9.8, -79.75, 9.1, 8.2, 'linear'),
  k(10.7, -79.85, 9.15, 10.6),                                    // snap in
  k(13.5, -79.85, 9.15, 10.6, 'linear'), k(13.9, -79.82, 9.15, 10.75), k(18.3, -79.82, 9.15, 10.75, 'linear'),
  k(19.9, -77, 6.5, 6.0),                                         // crash out to Colombia
  k(24.5, -77, 6.5, 6.0, 'linear'),
  k(26.0, -79.82, 9.15, 10.6), k(27.3, -79.82, 9.15, 10.6, 'linear'),
  k(27.9, -79.75, 9.12, 9.15), k(29.0, -79.75, 9.12, 9.15, 'linear'),
  k(30.7, -80, -6, 3.6),                                          // crash out to the Americas
  k(32.2, -80, -6, 3.6, 'linear'),
  k(33.5, -79.9, 8.75, 8.0), k(38, -79.9, 8.75, 8.05, 'linear'),
];

const BASE_SFX = [
  [1.0, 'pop'], [1.3, 'pop'], [2.6, 'draw'], [4.6, 'tick'], [6.0, 'pop'], [7.4, 'whoosh', 0.8, 0.4], [8.0, 'ding'], [8.3, 'draw'],
  [9.9, 'wipe'], [10.0, 'slide'], [10.9, 'pop'], [11.7, 'patter'], [13.6, 'rumble'], [15.3, 'bonk'], [15.6, 'tick'], [17.0, 'stamp'],
  [18.9, 'tick'], [19.5, 'pop'], [20.0, 'pop'], [21.6, 'bonk'], [22.6, 'pop'], [23.0, 'pop'], [25.8, 'patter'], [26.0, 'rise'],
  [26.9, 'tick'], [27.2, 'wipe'], [27.7, 'ding'], [28.0, 'pop'], [28.3, 'pop'], [30.9, 'pop'], [31.0, 'draw'], [31.9, 'ding'],
  [32.9, 'tick'], [33.8, 'slide'], [34.1, 'drop'], [35.0, 'ding'], [35.3, 'pop'], [35.6, 'pop'],
];
function camSfx() {
  const out = [];
  for (let i = 1; i < KEYS.length; i++) {
    const a = KEYS[i - 1], b = KEYS[i];
    if (b.ease === 'linear' || Math.abs(b.z - a.z) < 0.3) continue;
    out.push([a.t, 'whoosh', b.t - a.t, clamp(Math.abs(b.z - a.z) / 3, 0.3, 1)]);
  }
  return out;
}
export const SFX = [...BASE_SFX, ...camSfx()];

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const U = H / 1080;
  const manifest = await (await fetch('../data/tiles/manifest.json')).json();
  const gibs = new TileLayer('gibs', 2, 8, manifest), eox = new TileLayer('eox', 8, 11, manifest), relief = new TileLayer('relief', 3, 11, manifest);
  await Promise.all([gibs.load('../data/tiles'), eox.load('../data/tiles'), relief.load('../data/tiles')]);
  const geo = await (await fetch('../data/geo/panama.json')).json();
  const kit = await buildKit();
  const cam = new Camera(KEYS).shake(15.3, 0.2, 7).shake(17.0, 0.25, 9).shake(21.6, 0.2, 6);
  const satC = document.createElement('canvas'); satC.width = W; satC.height = H;
  const sctx = satC.getContext('2d');
  const paper = paperTexture(W >> 1, H >> 1);

  // workers placed along the canal line (two waves)
  const mkCrew = (n, seed) => Array.from({ length: n }, (_, i) => {
    const u = (i + 0.5) / n, side = i % 2 ? 1 : -1;
    return { u, off: side * (0.012 + rand(seed + i) * 0.03), skin: ['w1', 'w2', 'w3', 'w4'][(i * 3 + seed) % 4], ph: rand(seed + i * 7) * 6, dies: rand(seed + i * 13) < 0.7 };
  });
  const crewFR = mkCrew(22, 3), crewUS = mkCrew(30, 11);
  const canalLL = (u, off) => {
    const n = CANAL.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), k2 = f - i;
    const a = CANAL[i], b = CANAL[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    return [lerp(a[0], b[0], k2) - dy / L * off, lerp(a[1], b[1], k2) + dx / L * off];
  };

  const track = {
    panSat: [{ t: 7.4, color: C.pan }],
    col: [{ t: 19.5, color: C.col }],
    panHist: [{ t: 19.5, color: C.col }, { t: 22.6, color: C.pan }],
  };

  // ------------------------------------------------------------ stages
  function satellite(v) {
    sctx.fillStyle = '#0f4351'; sctx.fillRect(0, 0, W, H);
    gibs.draw(sctx, v); eox.draw(sctx, v, clamp((v.cam.z - 8.3) / 0.5));
    return satC;
  }
  function parchment(v, target) {
    drawRelief(target, v, v.cam.z >= 5.5 ? geo.land_hi : geo.land, relief, paper, { land: '#d4bf93', sea: '#6f979e', shade: v.cam.z > 9 ? 'brightness(1.75) contrast(0.95)' : 'brightness(1.5) contrast(1.25)' });
  }
  const histT = (t) => t >= 10.1 && t < 27.4; // after the first wipe midpoint .. before second

  // ------------------------------------------------------------ peg-doll helpers
  function worker(w, x, yb, h, t, { dead = 0, dig = true, alpha = 1, s = 1 } = {}) {
    if (s <= 0 || alpha <= 0) return;
    ctx.save(); ctx.globalAlpha = alpha;
    contactShadow(ctx, x, yb, h * 0.55, 0.4);
    if (dead > 0) {
      ctx.translate(x + h * 0.25 * dead, yb); ctx.rotate(-1.45 * ease.outBack(dead, 1.2)); ctx.translate(-x, -yb);
    }
    ctx.translate(x, yb); ctx.scale(s, s); ctx.translate(-x, -yb);
    sprite(ctx, kit[dead > 0.5 ? w.skin.replace('w4', 'w1') + 'd' : w.skin], x, yb, h, { shadow: false });
    if (dead <= 0.5) {
      const a = dig ? -0.5 + Math.sin(t * 6.5 + w.ph) * 0.35 : -0.25;
      const hand = pegPt(x, yb, h, 192, 200 + (dig ? Math.sin(t * 6.5 + w.ph) * 10 : 0));
      const len = h * 0.62;
      const grip = [hand[0] - Math.sin(a) * len * 0.22, hand[1] + Math.cos(a) * len * 0.22];
      stickArms(ctx, x, yb, h, { left: 'hold', lt: grip, right: 'hold', rt: hand });
      shovel(ctx, hand[0], hand[1], len, a);
    }
    ctx.restore();
  }
  function boss(img, x, yb, h, t, opt = {}) {
    contactShadow(ctx, x, yb, h * 0.6, 0.45);
    sprite(ctx, img, x, yb, h, { shadow: false, s: opt.s ?? 1 });
    if ((opt.s ?? 1) >= 0.99) stickArms(ctx, x, yb, h, { left: opt.left || 'rest', right: opt.right || 'rest', rt: opt.rt, t });
  }

  // ------------------------------------------------------------ acts
  function actIntro(t, v) {
    const r1 = routePts(v, R1, 8);
    const u1 = inv(t, 2.6, 4.6);
    ctx.save(); ctx.globalAlpha = 1 - inv(t, 5.9, 6.3);
    if (u1 > 0) {
      const h = drawOn(ctx, r1, ease.cam(u1), { color: C.route, width: 6 * U, glow: 'rgba(255,155,61,0.8)' });
      if (u1 < 1 && h) sprite(ctx, kit.ship, h.head[0], h.head[1], 34 * U, { anchor: 'center', flip: Math.cos(h.ang) < 0 });
    }
    pin(ctx, ...v.p(...NY), t, 1.0, { label: 'New York', U, side: 1 });
    pin(ctx, ...v.p(...SF), t, 1.3, { label: 'San Francisco', U, side: -1 });
    ctx.restore();
    const [cx, cy] = v.p(-20, -30);
    counter(ctx, cx, cy, t, 4.6, 0.9, 0, 20900, { suffix: ' km', size: 76, U, alpha: 1 - inv(t, 5.9, 6.2) });
    const [px, py] = v.p(-79.8, 9.0);
    pointer(ctx, px, py - 10 * U, 70 * U, t, pop(t, 6.0) * (1 - inv(t, 6.6, 6.9)));
    // Panama reveal (directional wipe W->E, neon edge pulse)
    const pP = geoPath(v, geo.panama);
    const [xw] = v.p(-83.1, 8.5), [xe] = v.p(-77.1, 8.5);
    wipeFill(ctx, pP, C.pan, inv(t, 7.4, 8.3), xw, xe, H, 0.62, U);
    if (t > 8.3) fillRegion(ctx, pP, { color: C.pan, a: 1 }, { alpha: 0.62, lw: 4 * U, rim: 0.9, glow: 10 * U });
    neonEdge(ctx, pP, Math.sin(Math.PI * clamp(inv(t, 8.0, 8.9))), '#9dffcf', U);
    const [lx, ly] = v.p(-81.0, 7.85);
    textFx(ctx, 'Panama', lx, ly, { font: `800 ${92 * U}px Montserrat`, t, t0: 7.5, per: 0.04, glow: '#2fbf72', glowBlur: 26 * U, rot: -0.04, alpha: 1 - inv(t, 9.6, 9.9) });
    if (t > 8.3) {
      const a = v.p(...COLON), b = v.p(...PCITY);
      ctx.save(); ctx.globalAlpha = 1 - inv(t, 9.6, 9.9);
      drawOn(ctx, [a, b], inv(t, 8.3, 8.8), { color: Y, width: 5 * U, dash: [14 * U, 10 * U], glow: 'rgba(246,234,30,0.6)' });
      ctx.restore();
      counter(ctx, (a[0] + b[0]) / 2 + 150 * U, (a[1] + b[1]) / 2, t, 8.6, 0.6, 0, 80, { suffix: ' km', size: 64, U, alpha: 1 - inv(t, 9.6, 9.9) });
    }
  }

  function actFrench(t, v) {
    const night = clamp(inv(t, 13.6, 14.1)) * (1 - clamp(inv(t, 17.7, 18.3)));
    nightGrade(ctx, W, H, night);
    // crew digging along the canal line
    const crewA = life(t, 11.6, 18.2, 0.3);
    if (crewA > 0) {
      const h = 88 * U * v.scaleAt(10.6, 0.4, 1.3);
      [...crewFR].sort((a, b) => canalLL(a.u, a.off)[1] < canalLL(b.u, b.off)[1] ? 1 : -1).forEach((w, i) => {
        const [x, y] = v.p(...canalLL(w.u, w.off));
        const st = 11.7 + w.u * 0.9;
        const dt0 = 15.3 + rand(i + 3) * 1.0;
        worker(w, x, y, h, t, { s: pop(t, st, 0.22), dead: w.dies ? clamp((t - dt0) / 0.3) : 0, alpha: crewA });
      });
    }
    // French engineer + flag
    const eA = life(t, 10.3, 17.8, 0.3);
    if (eA > 0) {
      const [ex, ey] = v.p(-80.12, 9.07), hh = 230 * U;
      const slide = (1 - ease.cam(clamp(inv(t, 10.4, 10.9)))) * -420 * U;
      ctx.save(); ctx.globalAlpha = eA;
      boss(t > 15.3 ? kit.frWorried : t > 11.8 ? kit.frSmile : kit.fr, ex + slide, ey, hh, t, t > 15.3 ? { left: 'up', right: 'up' } : { right: 'wave' });
      const fx = ex - 200 * U + slide, fy = ey - 250 * U;
      flagCard(ctx, kit.flagFr, fx, fy, 70 * U, { rot: -0.06 + Math.sin(t * 2) * 0.03 });
      googlyEyes(ctx, fx, fy - 4 * U, 78 * U, { s: pop(t, 10.9), look: [0.8, 0.3], mood: t > 15.3 ? 'worried' : 'happy' });
      ctx.restore();
    }
    // rain + mosquitoes over everything
    rain(ctx, W, H, t, night, U);
    const [mx, my] = v.p(-79.75, 9.15);
    mosquitoes(ctx, mx, my - 40 * U, 330 * U, t, night, 44, U);
    if (t > 15.3 && t < 18.2) {
      counter(ctx, W * 0.74, H * 0.3, t, 15.5, 0.8, 0, 20000, { suffix: '+', size: 110, color: '#ff4d4d', U, alpha: 1 - inv(t, 17.8, 18.1) });
      textFx(ctx, 'workers died', W * 0.74, H * 0.3 + 64 * U, { font: `700 ${46 * U}px Kalam`, t, t0: 15.9, per: 0.03, alpha: 1 - inv(t, 17.8, 18.1) });
    }
    stamp2(ctx, 'FAILED', W * 0.62, H * 0.58, 90 * U, t, 17.0, { rot: -0.15, alpha: 1 - inv(t, 17.9, 18.2) });
  }

  function actPolitics(t, v) {
    const ink = { outline: INK, lw: 3 * U };
    const pC = geoPath(v, geo.colombia), pP = geoPath(v, geo.panama);
    fillRegion(ctx, pC, regionColor(track.col, t), { ...ink, alpha: 0.85 });
    const lift = t > 22.6 ? ease.outBack(clamp(inv(t, 22.7, 23.1)), 1.5) * 14 * U : 0;
    if (lift > 0) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.filter = `blur(${6 * U}px)`; ctx.fill(geoPath(v, geo.panama, 4 * U)); ctx.restore(); }
    fillRegion(ctx, geoPath(v, geo.panama, -lift), regionColor(track.panHist, t), { ...ink, alpha: 0.88 });
    const [cx, cy] = v.p(-73.2, 3.6);
    textFx(ctx, 'Colombia', cx, cy + 120 * U, { font: `700 ${54 * U}px "Libre Baskerville"`, color: '#2c2214', t, t0: 19.7, per: 0.03, shadow: false, glow: 'rgba(255,245,220,0.7)', glowBlur: 10 * U });
    googlyEyes(ctx, cx, cy, 170 * U, { s: pop(t, 20.0), look: t > 22.6 ? [-0.9, -0.4] : [-0.8, -0.2], mood: t > 21.6 ? 'angry' : 'neutral' });
    if (t > 21.6 && t < 24.4) textFx(ctx, 'No!', cx + 40 * U, cy - 150 * U, { font: `600 ${90 * U}px Fredoka`, t, t0: 21.65, per: 0.05, stroke: '#1b1b1b', strokeW: 12 * U, alpha: 1 - inv(t, 24.0, 24.4) });
    // USA flag character arrives from the north
    const [ux0, uy0] = v.p(-83.5, 13.6);
    const slide = (1 - ease.cam(clamp(inv(t, 19.4, 20.0)))) * -500 * U;
    const ux = ux0, uy = uy0 + slide;
    if (t > 19.3 && t < 24.6) {
      flagCard(ctx, kit.flagUs, ux, uy, 90 * U, { rot: -0.05 + Math.sin(t * 2.2) * 0.03, alpha: 1 - inv(t, 24.2, 24.5) });
      googlyEyes(ctx, ux, uy - 4 * U, 100 * U, { s: pop(t, 19.9) * (1 - inv(t, 24.2, 24.5)), look: [0.7, 0.6], mood: t > 22.6 ? 'happy' : 'neutral' });
    }
    // Panama character + handshake
    const [px, py] = v.p(-80.3, 8.45);
    googlyEyes(ctx, px, py - lift, 92 * U, { s: pop(t, 22.8) * (1 - inv(t, 24.3, 24.6)), look: [-0.6, -0.8], mood: 'happy' });
    if (t > 22.9 && t < 24.5) {
      const u = ease.out(inv(t, 22.9, 23.25)), shake = Math.sin((t - 23.2) * 22) * 6 * U * (t > 23.2 ? 1 : 0);
      const meet = [(ux + px) / 2, (uy + py) / 2 + shake];
      ctx.save(); ctx.globalAlpha = 1 - inv(t, 24.2, 24.5);
      hoseArm(ctx, ux + 10 * U, uy + 50 * U, lerp(ux + 10 * U, meet[0] - 16 * U, u), lerp(uy + 60 * U, meet[1], u), kit.gloveShake, { width: 7 * U, gloveH: 46 * U, bend: 0.2 });
      hoseArm(ctx, px, py - 30 * U - lift, lerp(px, meet[0] + 16 * U, u), lerp(py - 40 * U, meet[1] + 3 * U, u), kit.gloveShake, { width: 7 * U, gloveH: 46 * U, bend: -0.2, flip: true });
      ctx.restore();
    }
  }

  function actDig(t, v) {
    const cv = ease.cam(clamp(inv(t, 25.8, 27.2)));
    const cpts = routePts(v, CANAL, 6);
    if (cv > 0) {
      const half = Math.ceil(cpts.length / 2);
      drawOn(ctx, cpts.slice(0, half + 1), cv, { color: C.canal, width: 12 * U, glow: 'rgba(67,195,255,0.9)' });
      drawOn(ctx, cpts.slice(half).reverse(), cv, { color: C.canal, width: 12 * U, glow: 'rgba(67,195,255,0.9)' });
    }
    const h = 88 * U * v.scaleAt(10.6, 0.4, 1.3);
    [...crewUS].sort((a, b) => canalLL(a.u, a.off)[1] < canalLL(b.u, b.off)[1] ? 1 : -1).forEach((w) => {
      const [x, y] = v.p(...canalLL(w.u, w.off * 1.3));
      worker(w, x, y, h, t, { s: pop(t, 25.6 + w.u * 0.8, 0.22) });
    });
    const [ex, ey] = v.p(-80.12, 9.07);
    const slide = (1 - ease.cam(clamp(inv(t, 25.7, 26.2)))) * -420 * U;
    boss(t > 26.4 ? kit.usHappy : kit.us, ex + slide, ey, 230 * U, t, { right: t > 26.4 ? 'up' : 'wave', left: t > 26.4 ? 'up' : 'rest' });
  }

  function actOpen(t, v) {
    // canal glowing on satellite
    const cpts = routePts(v, CANAL, 6);
    const pulse = 0.7 + 0.3 * Math.sin(t * 6);
    drawOn(ctx, cpts, 1, { color: C.canal, width: 10 * U, glow: `rgba(67,195,255,${pulse})` });
    if (t < 29.4) {
      const sp = pointAlong(cpts, ease.cam(inv(t, 27.8, 29.2)));
      sprite(ctx, kit.ship, sp.p[0], sp.p[1], 60 * U, { anchor: 'center', flip: Math.cos(sp.ang) < 0 });
      [[27.7, -79.95, 9.45, '#ff6fb5'], [28.0, -79.55, 9.3, '#ffd34d'], [28.3, -79.8, 9.5, '#7fd7ff'], [28.6, -79.45, 9.15, '#ff8a4d']].forEach(([t0, lo, la, c], i) => {
        const [fx, fy] = v.p(lo, la); firework(ctx, fx, fy, t, t0, { R: 170 * U, color: c, seed: i + 1 });
      });
    }
  }

  function actRoutes(t, v) {
    const r1 = routePts(v, R1, 8), r2 = routePts(v, R2, 8);
    ctx.save(); ctx.globalAlpha = 0.55; drawOn(ctx, r1, 1, { color: '#ff4d4d', width: 4 * U, dash: [12 * U, 10 * U] }); ctx.restore();
    pin(ctx, ...v.p(...NY), t, 30.7, { label: 'New York', U, side: 1 });
    pin(ctx, ...v.p(...SF), t, 30.8, { label: 'San Francisco', U, side: -1 });
    const [bx, by] = v.p(-50, -42);
    badge(ctx, bx, by, 46 * U, t, 30.9, false);
    const u2 = inv(t, 31.0, 31.9);
    if (u2 > 0) {
      const hd = drawOn(ctx, r2, ease.cam(u2), { color: C.green, width: 7 * U, glow: 'rgba(56,242,122,0.9)' });
      if (u2 < 1 && hd) sprite(ctx, kit.ship, hd.head[0], hd.head[1], 34 * U, { anchor: 'center', flip: Math.cos(hd.ang) < 0 });
    }
    const [cx, cy] = v.p(-48, 24);
    counter(ctx, cx, cy, t, 31.3, 0.8, 20900, 8400, { suffix: ' km', size: 76, color: C.green, U });
    badge(ctx, cx + 230 * U, cy - 24 * U, 40 * U, t, 31.9, true);
  }

  function actHandover(t, v) {
    const pP = geoPath(v, geo.panama);
    fillRegion(ctx, pP, { color: C.pan, a: 1 }, { alpha: 0.6, lw: 4 * U, rim: 0.9, glow: 10 * U });
    drawOn(ctx, routePts(v, CANAL, 6), 1, { color: C.canal, width: 7 * U, glow: 'rgba(67,195,255,0.8)' });
    const [px, py] = v.p(-80.6, 8.45);
    googlyEyes(ctx, px, py, 150 * U, { s: pop(t, 33.4), look: [0.8, -0.6], mood: t > 34.0 ? 'happy' : 'neutral' });
    const [ux, uy0] = v.p(-80.9, 9.9);
    const uy = uy0 + (1 - ease.cam(clamp(inv(t, 33.7, 34.1)))) * -400 * U - ease.cam(clamp(inv(t, 35.0, 35.5))) * 600 * U;
    if (t > 33.6 && t < 35.6) {
      flagCard(ctx, kit.flagUs, ux, uy, 80 * U, { rot: -0.08 });
      googlyEyes(ctx, ux, uy - 4 * U, 90 * U, { look: [0.4, 0.8], mood: 'happy' });
      const wave = Math.sin(t * 10) * 14 * U;
      hoseArm(ctx, ux + 60 * U, uy, ux + 120 * U + wave, uy - 50 * U, kit.gloveOpen, { width: 6 * U, gloveH: 44 * U, rot: Math.PI / 2 });
    }
    const fu = clamp(inv(t, 34.1, 34.45));
    if (fu > 0) flagCard(ctx, kit.flagPa, px + 210 * U, py - 70 * U + (1 - ease.outBack(fu, 2)) * -300 * U, 84 * U, { rot: 0.05, alpha: clamp(fu * 3) });
    [[35.0, -79.4, 9.5, '#ff6fb5'], [35.3, -80.9, 9.3, '#ffd34d'], [35.6, -79.0, 8.9, '#7fd7ff'], [36.0, -80.3, 9.7, '#38f27a']].forEach(([t0, lo, la, c], i) => {
      const [fx, fy] = v.p(lo, la); firework(ctx, fx, fy, t, t0, { R: 150 * U, color: c, seed: i + 7 });
    });
  }

  // ------------------------------------------------------------ frame
  function render(t) {
    const cNow = cam.at(t), cPrev = cam.at(t - 1 / FPS);
    const v = new View(W, H, cNow);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    const w1 = inv(t, 9.9, 10.3), w2 = inv(t, 27.2, 27.6);
    // base map with line wipes (new style appears behind the line, right -> left)
    if (t < 9.9) { ctx.drawImage(satellite(v), 0, 0); }
    else if (t < 10.3) {
      ctx.drawImage(satellite(v), 0, 0);
      const x = wipeX(W, w1); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); parchment(v, ctx); ctx.restore();
    } else if (t < 27.2) parchment(v, ctx);
    else if (t < 27.6) {
      parchment(v, ctx);
      const x = wipeX(W, w2); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); ctx.drawImage(satellite(v), 0, 0); ctx.restore();
    } else ctx.drawImage(satellite(v), 0, 0);
    vignette(ctx, W, H, t >= 10.1 && t < 27.4 ? 0.38 : 0.26);

    if (t < 9.95) actIntro(t, v);
    else if (t < 19.3) actFrench(t, v);
    else if (t < 24.9) actPolitics(t, v);
    else if (t < 27.4) actDig(t, v);
    else if (t < 29.2) actOpen(t, v);
    else if (t < 32.4) actRoutes(t, v);
    else actHandover(t, v);

    // motion blur only during snaps
    const dz = Math.abs(cNow.z - cPrev.z) * FPS;
    if (dz > 2.2 && dz < 30) zoomBlur(ctx, W, H, clamp((dz - 2.2) / 5) * 0.6);
    wipeLine(ctx, W, H, w1, U); wipeLine(ctx, W, H, w2, U);

    ruler(ctx, W, H, [{ t: 9.9, v: 1881 }, { t: 18.9, v: 1903, d: 0.7 }, { t: 26.9, v: 1914, d: 0.6 }, { t: 32.9, v: 1999, d: 0.9 }], t, { y: 0.1, show: [[10.0, 28.9], [32.4, 36.0]], U });
    drawCaption(ctx, W, H, CAPTIONS, t, { size: 44 * U, yFrac: 0.92 });
    ctx.save(); ctx.font = `500 ${14 * U}px Roboto`; ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.textAlign = 'right';
    ctx.fillText('Imagery: NASA GIBS · Sentinel-2 cloudless 2018 by EOX (CC BY-NC-SA 4.0) · Natural Earth', W - 14 * U, H - 12 * U);
    ctx.restore();
  }
  return { render, duration: DURATION, sfx: SFX, captions: CAPTIONS, silence: 9.75, music: true };
}
