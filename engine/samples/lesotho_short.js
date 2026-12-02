// Vertical short (1080x1920): "Why is Lesotho inside South Africa?" (~38 s)
// Rebuilt on measured reference motion: gentle accelerate -> long ease-out moves (0.5–1.5 zoom levels
// over 1.1–1.6 s), slow drifts (~0.07 lvl/s) and genuine still holds between moves.
import {
  FPS, clamp, lerp, inv, ease, pop, life, rand, Camera, View, TileLayer, geoPath, regionColor,
  fillRegion, textFx, drawCaption, drawOn, bezierPts, arrowHead, handEllipse, sprite, contactShadow,
  zoomBlur, blobWipe, vignette, paperTexture, drawRelief,
} from '../src/core.js';
import { buildKit, googlyEyes, hoseArm, person, flagCard, stamp, pointer, starBurst } from '../src/characters.js';

export const DURATION = 38;

const C = {
  sa: '#E07B2C', lso: '#2F7BE0', fs: '#C26A2A', water: '#29B6E3',
  cape: '#d4813f', natal: '#4f9e3a', transvaal: '#d9b13b', orange: '#a8532a', yellow: '#F6EA1E',
};
const INK = 'rgba(40,26,12,0.9)';

export const CAPTIONS = [
  [0.0, 'Look at South Africa'], [1.4, 'See that hole?'], [2.5, "That's not a lake"], [3.5, "It's another country"],
  [4.6, 'Lesotho'], [5.5, 'completely surrounded'], [6.5, 'by South Africa'], [7.5, 'So how did it'],
  [8.1, 'end up in there?'], [9.3, 'In the 1820s'], [10.3, 'King Moshoeshoe'], [11.4, 'turned a flat-topped mountain'],
  [12.7, 'into his fortress'], [13.8, 'Enemies attacked'], [14.7, 'again and again'], [15.6, 'but it never fell'],
  [16.8, 'Then Boer settlers'], [17.8, 'took his best farmland'], [19.1, 'So in 1868'], [20.0, 'he asked Britain'],
  [20.9, 'for protection'], [22.0, 'When South Africa formed'], [23.2, 'in 1910'], [24.0, 'Lesotho stayed out'],
  [25.3, 'And in 1966'], [26.2, 'it became independent'], [27.4, "Today it's the only country"], [28.6, 'that sits entirely'],
  [29.4, 'above 1,000 meters'], [30.6, 'Its lowest point'], [31.4, 'is 1,400 meters up'], [32.6, "So it's not stuck"],
  [33.4, 'inside South Africa'], [34.4, "It's sitting"], [35.0, 'on top of it'], [36.6, ''],
];

const TB = [27.68, -29.37];
const LSO_C = [28.22, -29.55];
const SA_EYES = [23.6, -30.3];

const k = (t, lon, lat, z, e = 'cam') => ({ t, lon, lat, z, ease: e });
const KEYS = [
  k(0, 25.2, -28.7, 6.05), k(1.35, 25.3, -28.75, 6.12, 'linear'),           // drift
  k(2.75, 28.2, -29.5, 7.85),                                                 // move in (1.7 lvls / 1.4 s)
  k(4.4, 28.2, -29.5, 7.93, 'linear'), k(5.4, 28.2, -29.5, 7.93, 'linear'),  // drift, hold
  k(6.6, 27.25, -29.45, 7.12),                                                // ease out to show both
  k(9.0, 27.3, -29.45, 7.2, 'linear'),
  k(10.6, 27.72, -29.38, 8.8),                                                // into history (cross-dissolve)
  k(12.5, 27.7, -29.37, 9.05, 'linear'), k(13.7, 27.7, -29.37, 9.05, 'linear'),
  k(14.5, 27.69, -29.36, 9.3), k(16.5, 27.69, -29.36, 9.3, 'linear'),        // small push, hold
  k(17.9, 27.25, -29.15, 7.8),                                                // pull back west
  k(19.0, 27.3, -29.18, 7.86, 'linear'),
  k(20.2, 28.05, -29.45, 8.35), k(21.8, 28.05, -29.45, 8.42, 'linear'),
  k(23.3, 25.7, -28.9, 6.5),                                                  // the big pull-out
  k(24.1, 25.75, -28.92, 6.55, 'linear'),
  k(25.24, 27.0, -29.3, 7.2), k(25.26, 28.2, -29.5, 7.85, 'linear'),         // hidden jump in the wipe
  k(27.2, 28.2, -29.5, 7.95, 'linear'),
  k(28.5, 27.5, -29.4, 7.35), k(32.5, 27.5, -29.4, 7.35, 'linear'),
  k(34.0, 27.45, -29.4, 7.2), k(36.4, 27.45, -29.4, 7.27, 'linear'), k(38, 27.45, -29.4, 7.27, 'linear'),
];

const BASE_SFX = [
  [0.4, 'pop'], [1.9, 'draw'], [2.9, 'draw'], [3.15, 'scratch'], [3.9, 'pop'], [4.6, 'type'], [5.7, 'pop'], [6.7, 'pop'],
  [8.3, 'pop'], [10.3, 'pop'], [11.5, 'rise'], [12.6, 'patter'], [14.2, 'bonk'], [14.8, 'bonk'], [15.4, 'bonk'],
  [17.0, 'pop'], [17.3, 'rumble'], [18.2, 'pop'], [19.1, 'tick'], [20.0, 'slide'], [21.0, 'pop'], [21.6, 'stamp'],
  [22.4, 'pop'], [22.55, 'pop'], [22.7, 'pop'], [22.85, 'pop'], [23.6, 'pop'], [24.2, 'pop'], [25.0, 'wipe'],
  [26.2, 'drop'], [29.4, 'draw'], [31.4, 'tick'], [35.0, 'rise'], [35.3, 'pop'],
];
// whooshes generated from the camera moves themselves (soft, length = move length)
function camSfx() {
  const out = [];
  for (let i = 1; i < KEYS.length; i++) {
    const a = KEYS[i - 1], b = KEYS[i];
    if (b.ease !== 'cam') continue;
    const dz = Math.abs(b.z - a.z), dur = b.t - a.t;
    if (dz < 0.3 || dur < 0.3) continue;
    out.push([a.t, 'whoosh', dur, clamp(dz / 2, 0.25, 1)]);
  }
  return out;
}
export const SFX = [...BASE_SFX, ...camSfx()];

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const U = W / 1080;
  const manifest = await (await fetch('../data/tiles/manifest.json')).json();
  const gibs = new TileLayer('gibs', 2, 8, manifest), eox = new TileLayer('eox', 7, 11, manifest);
  const relief = new TileLayer('relief', 4, 10, manifest);
  await Promise.all([gibs.load('../data/tiles'), eox.load('../data/tiles'), relief.load('../data/tiles')]);
  const geo = await (await fetch('../data/geo/lesotho.json')).json();
  const kit = await buildKit();
  const cam = new Camera(KEYS).shake(14.2, 0.18, 6).shake(14.8, 0.18, 6).shake(15.4, 0.18, 6).shake(21.6, 0.25, 9);
  const satC = document.createElement('canvas'); satC.width = W; satC.height = H;
  const sctx = satC.getContext('2d');
  const paper = paperTexture(W >> 1, H >> 1);

  const track = {
    sa: [{ t: 0.4, color: C.sa }],
    lsoWater: [{ t: 2.55, color: C.water }, { t: 3.25, color: 'none' }],
    lso: [{ t: 3.9, color: C.lso }],
    lsoOld: [{ t: 10.0, color: C.lso }],
    fs: [{ t: 17.0, color: C.fs }],
    conquered: [{ t: 10.0, color: C.lso }, { t: 18.2, color: C.fs }],
    cape: [{ t: 22.4, color: C.cape }], natal: [{ t: 22.55, color: C.natal }],
    transvaal: [{ t: 22.7, color: C.transvaal }], orange: [{ t: 22.85, color: C.orange }],
    sa2: [{ t: 23.6, color: C.sa }],
  };

  const lsoBox = (v) => {
    const [x0] = v.p(27.0, -29.5), [x1] = v.p(29.46, -29.5);
    const [, y0] = v.p(28.2, -28.57), [, y1] = v.p(28.2, -30.68);
    return { w: x1 - x0, h: y1 - y0, top: y0, bottom: y1 };
  };
  // label styles (from the references)
  const mapLabel = (str, x, y, t, t0, o = {}) => textFx(ctx, str, x, y, {
    font: `800 ${o.size || 78}px Montserrat`, t, t0, per: 0.035, glow: o.glow || null, glowBlur: 26 * U,
    rot: o.rot || 0, curve: o.curve || 0, alpha: o.alpha ?? 1, out: o.out, color: o.color || '#fff',
  });
  const yearTitle = (str, t, t0, a, dark) => textFx(ctx, str, W / 2, H * 0.2, {
    font: `700 ${150 * U}px "Libre Baskerville"`, color: dark ? '#2c2214' : '#fff', t, t0, per: 0.05, alpha: a,
    shadow: !dark, glow: dark ? 'rgba(255,245,220,0.7)' : null, glowBlur: 16 * U,
  });
  const satFill = { alpha: 0.62, lw: 4 * U, rim: 0.95, glow: 12 * U };
  const inkFill = { alpha: 0.85, outline: INK, lw: 3 * U };

  // --------------------------------------------------------------- base maps
  function satellite(v) {
    sctx.fillStyle = '#0f4351'; sctx.fillRect(0, 0, W, H);
    gibs.draw(sctx, v);
    eox.draw(sctx, v, clamp((v.cam.z - 6.6) / 0.6));
    ctx.drawImage(satC, 0, 0);
    vignette(ctx, W, H, 0.28);
  }

  // --------------------------------------------------------------- acts
  function actIntro(t, v) {
    const pSA = geoPath(v, geo.south_africa), pL = geoPath(v, geo.lesotho);
    fillRegion(ctx, pSA, regionColor(track.sa, t), satFill);
    fillRegion(ctx, pL, regionColor(track.lsoWater, t), { ...satFill, alpha: 0.7 });
    fillRegion(ctx, pL, regionColor(track.lso, t), { ...satFill, alpha: 0.72 });
    const [lx, ly] = v.p(...LSO_C), b = lsoBox(v);
    const eA = life(t, 1.85, 3.6, 0.3);
    if (eA > 0) { ctx.save(); ctx.globalAlpha = eA; handEllipse(ctx, lx, ly, b.w * 0.7, b.h * 0.64, inv(t, 1.85, 2.3), C.yellow, 9 * U); ctx.restore(); }
    pointer(ctx, lx, b.top - b.h * 0.24, 90 * U, t, pop(t, 2.0, 0.25) * (1 - inv(t, 3.4, 3.6)));
    if (t > 2.75 && t < 3.75) {
      const a = 1 - inv(t, 3.45, 3.75);
      const tx = lx + b.w * 0.55, ty = b.top - 40 * U;
      textFx(ctx, 'lake?', tx, ty, { font: `700 ${92 * U}px Kalam`, t, t0: 2.75, per: 0.06, alpha: a, rot: -0.08 });
      if (t > 3.15) { ctx.save(); ctx.globalAlpha = a; drawOn(ctx, [[tx - 120 * U, ty - 20 * U], [tx + 120 * U, ty - 40 * U]], inv(t, 3.15, 3.35), { color: '#ff2b2b', width: 12 * U, glow: '#ff0000' }); ctx.restore(); }
    }
    if (t > 4.6 && t < 7.0) {
      mapLabel('Lesotho', lx, b.top - 60 * U, t, 4.6, { size: 104 * U, glow: '#3d8bff', curve: 14 * U, rot: -0.05, alpha: 1 - inv(t, 6.2, 6.5) });
    }
    googlyEyes(ctx, lx, ly + b.h * 0.02, clamp(b.w * 0.5, 80 * U, 300 * U), {
      s: pop(t, 5.7, 0.22), look: t > 8.2 ? [-0.7, -0.6] : t > 6.6 ? [-0.9, 0] : [Math.sin(t * 1.6) * 0.7, 0.1], mood: t > 8.2 ? 'worried' : 'neutral',
    });
    const [ex, ey] = v.p(...SA_EYES);
    googlyEyes(ctx, ex, ey, 230 * U, { s: pop(t, 6.7, 0.22), look: [0.95, 0.1] });
    for (let i = 0; i < 3; i++) {
      const s = pop(t, 8.3 + i * 0.12) * (1 - inv(t, 9.2, 9.5));
      if (s <= 0) continue;
      const ang = -2.4 + i * 0.8, r = b.w * 0.75;
      ctx.save(); ctx.translate(lx + Math.cos(ang) * r, ly + Math.sin(ang) * r);
      ctx.rotate(Math.sin(t * 5 + i) * 0.14); ctx.scale(s, s);
      ctx.font = `900 ${110 * U}px Montserrat`; ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12 * U; ctx.fillStyle = '#fff'; ctx.fillText('?', 0, 0);
      ctx.restore();
    }
  }

  function actHistory(t, v) {
    const pFS = geoPath(v, geo.orange), pCq = geoPath(v, geo.conquered), pL = geoPath(v, geo.lesotho);
    if (t < 22.2) {
      const za = 0.85 * clamp((9.2 - v.cam.z) / 0.7);
      fillRegion(ctx, pFS, regionColor(track.fs, t), inkFill);
      fillRegion(ctx, pCq, regionColor(track.conquered, t), { ...inkFill, alpha: Math.max(za, t > 17.5 ? 0.85 : 0) });
      fillRegion(ctx, pL, regionColor(track.lsoOld, t), { ...inkFill, alpha: Math.max(za, t > 17.5 ? 0.85 : 0) });
    }
    if (t < 11.6) yearTitle('1820s', t, 9.35, 1 - inv(t, 11.2, 11.6), true);
    const [mx, my] = v.p(...TB);
    const sceneA = life(t, 10.2, 16.6, 0.3);
    if (sceneA > 0) {
      const ms = v.scaleAt(9.05, 0.3, 1.4);
      const mu = ease.outBack(clamp(inv(t, 11.5, 11.95)), 1.2);
      const mh = 190 * U * ms, mw = mh * (kit.mesa.width / kit.mesa.height);
      ctx.save(); ctx.globalAlpha = sceneA;
      contactShadow(ctx, mx, my + 6 * U, mw * (t > 11.5 ? 1.05 : 0.35), 0.45);
      if (t > 11.5) { ctx.save(); ctx.translate(mx, my); ctx.scale(1, mu); ctx.drawImage(kit.mesa, -mw / 2, -mh, mw, mh); ctx.restore(); }
      for (let i = 0; i < 18; i++) {
        const st = 12.6 + i * 0.05, a = (i / 18) * Math.PI * 2 + rand(i) * 0.3;
        if (t < st) continue;
        const u = ease.out(clamp((t - st) / 1.3));
        const r0 = 700 * U * ms, r1 = (230 + rand(i + 9) * 70) * U * ms;
        const px = mx + Math.cos(a) * lerp(r0, r1, u), py = my + 14 * U * ms + Math.sin(a) * lerp(r0, r1, u) * 0.42;
        const bob = u < 1 ? Math.abs(Math.sin((t - st) * 14)) * 7 * U * ms : 0;
        person(ctx, px, py - bob, 58 * U * ms, { s: pop(t, st, 0.2) });
      }
      [[13.85, -1, -0.1], [14.45, 1, -0.35], [15.05, -0.5, -1]].forEach(([t0, dx, dy]) => {
        if (t < t0 || t > t0 + 1.1) return;
        const sx = mx + dx * 520 * U * ms, sy = my - mh * 0.6 + dy * 520 * U * ms;
        const ex = mx + dx * mw * 0.4, ey = my - mh * 0.78;
        const pts = bezierPts([sx, sy], [(sx + ex) / 2, Math.min(sy, ey) - 160 * U * ms], [ex, ey]);
        const uIn = inv(t, t0, t0 + 0.38), uOut = inv(t, t0 + 0.5, t0 + 0.85);
        const sub = uOut > 0 ? pts.slice(0, Math.max(2, Math.round(pts.length * (1 - uOut)))) : pts;
        const h = drawOn(ctx, sub, uOut > 0 ? 1 : uIn, { color: '#ff3b30', width: 11 * U * ms, glow: '#ff0000' });
        if (h) arrowHead(ctx, h.head, h.ang, 26 * U * ms, '#ff3b30', '#ff0000');
        starBurst(ctx, ex, ey, 80 * U * ms, inv(t, t0 + 0.36, t0 + 0.72));
      });
      const ky = my - (t > 11.5 ? mh * mu * 0.8 : 0);
      const kSlide = (1 - ease.out(clamp(inv(t, 10.3, 10.7)))) * -260 * U;
      const kImg = t > 15.6 ? kit.kingSmug : t > 13.85 ? kit.kingWorried : kit.king;
      sprite(ctx, kImg, mx + kSlide, ky + 6 * U * ms, 290 * U * ms, { alpha: clamp(inv(t, 10.3, 10.45)) });
      if (t > 12.7 && t < 15.9) {
        const la = 1 - inv(t, 15.5, 15.9);
        textFx(ctx, 'Thaba Bosiu', mx - mw * 0.15, my - mh * 2.25, { font: `700 ${84 * U}px Kalam`, t, t0: 12.75, per: 0.04, alpha: la, rot: -0.07 });
        ctx.save(); ctx.globalAlpha = la;
        const pts = bezierPts([mx - mw * 0.55, my - mh * 2.0], [mx - mw * 0.8, my - mh * 1.2], [mx - mw * 0.45, my - mh * 0.7]);
        const u = inv(t, 13.1, 13.45), h = drawOn(ctx, pts, u, { color: '#fff', width: 6 * U });
        if (u >= 1 && h) arrowHead(ctx, h.head, h.ang, 18 * U, '#fff');
        ctx.restore();
      }
      ctx.restore();
    }
    // Boer settlers + wagon
    const bA = life(t, 17.0, 19.0, 0.25);
    if (bA > 0) {
      const u = ease.cam(inv(t, 17.0, 18.4));
      const [ax, ay] = v.p(lerp(25.4, 26.75, u), lerp(-29.45, -29.25, u));
      const ms = v.scaleAt(7.8, 0.5, 1.4);
      ctx.save(); ctx.globalAlpha = bA;
      const [r0x, r0y] = v.p(25.0, -29.5), [r1x, r1y] = v.p(27.25, -29.2);
      drawOn(ctx, bezierPts([r0x, r0y], [(r0x + r1x) / 2, r0y - 90 * U], [r1x, r1y]), inv(t, 17.0, 18.2), { color: '#ffb347', width: 7 * U, dash: [18 * U, 14 * U] });
      contactShadow(ctx, ax - 60 * U * ms, ay + 2 * U, 260 * U * ms, 0.4);
      sprite(ctx, kit.wagon, ax - 90 * U * ms, ay + (u < 1 ? Math.sin(t * 20) * 2 * U : 0), 130 * U * ms);
      contactShadow(ctx, ax + 110 * U * ms, ay + 4 * U, 110 * U * ms, 0.4);
      sprite(ctx, t > 18.2 ? kit.boerAngry : kit.boer, ax + 110 * U * ms, ay + 4 * U, 180 * U * ms, { s: pop(t, 17.05, 0.25) });
      ctx.restore();
      const [lx, ly] = v.p(...LSO_C), b = lsoBox(v);
      googlyEyes(ctx, lx, ly, clamp(b.w * 0.42, 70 * U, 220 * U), { s: pop(t, 18.35) * (1 - inv(t, 18.8, 19.0)), mood: 'angry', look: [-0.9, 0] });
    }
    // 1868
    if (t > 19.0 && t < 22.3) {
      const a = life(t, 19.0, 21.9, 0.3);
      const n = Math.round(lerp(1820, 1868, ease.out(inv(t, 19.1, 19.8))));
      yearTitle(String(n), t, 19.05, a, false);
      const [kx, ky] = v.p(27.88, -29.35), [fx, fy] = v.p(28.7, -29.25);
      const ms = v.scaleAt(8.4, 0.5, 1.3);
      ctx.save(); ctx.globalAlpha = a;
      const shake = t > 21.0 ? Math.sin((t - 21.0) * 20) * 9 * U * (1 - inv(t, 21.6, 21.9)) : 0;
      const meet = [(kx + fx) / 2, ky - 150 * U * ms + shake];
      const armU = ease.out(inv(t, 20.9, 21.25));
      if (armU > 0) {
        hoseArm(ctx, kx + 60 * U * ms, ky - 120 * U * ms, lerp(kx + 70 * U * ms, meet[0] - 26 * U, armU), lerp(ky - 120 * U * ms, meet[1], armU), kit.gloveShake, { width: 8 * U, gloveH: 60 * U, bend: 0.2 });
        hoseArm(ctx, fx - 50 * U * ms, fy - 170 * U * ms, lerp(fx - 70 * U * ms, meet[0] + 26 * U, armU), lerp(fy - 160 * U * ms, meet[1] + 4 * U, armU), kit.gloveShake, { width: 8 * U, gloveH: 60 * U, bend: -0.2, flip: true });
      }
      contactShadow(ctx, kx, ky, 160 * U * ms, 0.45);
      sprite(ctx, t > 20.9 ? kit.kingHappy : t > 19.6 ? kit.kingSmug : kit.king, kx, ky, 260 * U * ms, { s: pop(t, 19.2, 0.25) });
      sprite(ctx, kit.bulb, kx + 95 * U * ms, ky - 300 * U * ms, 110 * U, { s: pop(t, 19.7) * (1 - inv(t, 20.6, 20.8)), anchor: 'center' });
      const slide = ease.cam(inv(t, 20.0, 20.6));
      const fcx = lerp(W + 220 * U, fx, slide), fcy = fy - 190 * U * ms;
      flagCard(ctx, kit.uj, fcx, fcy, 140 * U * ms, { rot: Math.sin(t * 2.2) * 0.04 - 0.05 });
      googlyEyes(ctx, fcx, fcy - 10 * U * ms, 140 * U * ms, { s: pop(t, 20.35), look: [-0.9, 0.2], mood: t > 21.0 ? 'happy' : 'neutral' });
      ctx.restore();
      stamp(ctx, 'PROTECTED', W / 2, H * 0.52, 84 * U, t, 21.6, { rot: -0.16 });
    }
    // 1910
    if (t > 21.9) {
      const a = life(t, 22.0, 24.9, 0.25);
      if (t < 23.7) for (const kk of ['cape', 'natal', 'transvaal', 'orange']) fillRegion(ctx, geoPath(v, geo[kk]), regionColor(track[kk], t), { ...inkFill, alpha: 0.8 });
      fillRegion(ctx, geoPath(v, geo.south_africa), regionColor(track.sa2, t), { ...inkFill, alpha: 0.8 });
      fillRegion(ctx, pL, { color: C.lso, a: 1 }, { ...inkFill, alpha: 0.85 });
      yearTitle('1910', t, 23.2, a, false);
      const [ex, ey] = v.p(...SA_EYES), [lx, ly] = v.p(...LSO_C), b = lsoBox(v);
      googlyEyes(ctx, ex, ey, 190 * U, { s: pop(t, 23.75), look: [0.95, 0.1] });
      googlyEyes(ctx, lx, ly, clamp(b.w * 0.48, 80 * U, 220 * U), { s: pop(t, 24.0), look: [-0.9, 0.2], mood: t > 24.2 ? 'angry' : 'neutral' });
      if (t > 24.2) {
        const u = ease.outBack(clamp(inv(t, 24.2, 24.5)));
        hoseArm(ctx, lx - b.w * 0.25, ly + b.h * 0.1, lerp(lx - b.w * 0.25, lx - b.w * 1.05, u), ly - b.h * 0.1, kit.gloveOpen, { width: 8 * U, gloveH: 78 * U, rot: Math.PI / 2, bend: 0.1 });
        textFx(ctx, 'No thanks!', Math.min(lx, W - 260 * U), b.top - 90 * U, { font: `600 ${72 * U}px Fredoka`, t, t0: 24.25, per: 0.03, stroke: '#1b1b1b', strokeW: 10 * U });
        ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * U; ctx.lineCap = 'round'; ctx.globalAlpha = clamp((t - 24.45) / 0.1);
        ctx.beginPath(); ctx.moveTo(lx, b.top - 70 * U); ctx.lineTo(lx + b.w * 0.05, b.top - 18 * U); ctx.stroke(); ctx.restore();
      }
    }
  }

  function actModern(t, v) {
    const pSA = geoPath(v, geo.south_africa);
    fillRegion(ctx, pSA, { color: C.sa, a: 1 }, satFill);
    const lift = ease.outBack(clamp(inv(t, 34.4, 34.95)), 1.4) * 36 * U;
    const [lx, ly] = v.p(...LSO_C), b = lsoBox(v);
    if (lift > 0) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.filter = `blur(${10 * U}px)`; ctx.fill(geoPath(v, geo.lesotho, 8 * U)); ctx.restore(); }
    fillRegion(ctx, geoPath(v, geo.lesotho, -lift), { color: C.lso, a: 1 }, { ...satFill, alpha: lift > 0 ? 0.9 : 0.72 });
    if (t < 27.3) {
      yearTitle('1966', t, 25.4, life(t, 25.35, 27.0, 0.25), false);
      const u = clamp(inv(t, 26.2, 26.55));
      if (u > 0) flagCard(ctx, kit.lsoFlag, lx + b.w * 0.05, ly - b.h * 0.05 + (1 - ease.outBack(u, 2)) * -320 * U, 110 * U, { rot: 0.05, alpha: clamp(u * 3) * (1 - inv(t, 27.0, 27.3)) });
    }
    const [ex, ey] = v.p(...SA_EYES);
    googlyEyes(ctx, ex, ey, 200 * U, { s: t > 32.4 ? pop(t, 32.6) : 0, look: t > 34.5 ? [0.9, -0.7] : [0.95, 0.1], mood: t > 34.5 ? 'surprised' : 'neutral' });
    googlyEyes(ctx, lx, ly - lift + b.h * 0.12, clamp(b.w * 0.5, 80 * U, 240 * U), {
      s: t < 27.3 ? pop(t, 26.4) : pop(t, 32.7), look: t < 27.3 ? [0, 0] : [-0.9, 0.2], mood: t > 34.5 || t < 27.3 ? 'happy' : 'neutral',
    });
    sprite(ctx, kit.kingHappy, lx + b.w * 0.05, ly - lift - b.h * 0.2, 140 * U, { s: pop(t, 35.2, 0.25) });
  }

  // --------------------------------------------------------------- cross-section (above 1,000 m)
  const PROFILE = [[16.5, -400], [17.9, 0], [18.6, 600], [19.6, 1000], [21, 1250], [23, 1280], [25, 1350], [26.5, 1450],
    [27.0, 1560], [27.3, 2000], [27.8, 2350], [28.3, 2600], [28.8, 2950], [29.27, 3482], [29.45, 2900], [29.6, 1700],
    [30.0, 1100], [30.6, 600], [31.1, 0], [32.5, -400]];
  const elev = (lon) => {
    for (let i = 1; i < PROFILE.length; i++) if (lon <= PROFILE[i][0]) {
      const [a, ea] = PROFILE[i - 1], [b, eb] = PROFILE[i];
      return lerp(ea, eb, (lon - a) / (b - a));
    }
    return -400;
  };
  function section(t) {
    const rise = ease.cam(clamp(inv(t, 28.6, 29.4)));
    const lon0 = 23.5, lon1 = 31.6;
    const X = (lon) => lerp(-W * 0.02, W * 1.02, (lon - lon0) / (lon1 - lon0));
    const sea = H * 0.64, kk = (H * 0.3) / 3500;
    const Y = (e) => sea - e * kk * rise;
    const sky = ctx.createLinearGradient(0, 0, 0, sea);
    sky.addColorStop(0, '#4f9fd9'); sky.addColorStop(1, '#d8eefb');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1c6b86'; ctx.fillRect(0, sea, W, H - sea);
    const ground = new Path2D(); ground.moveTo(-10, H);
    for (let lon = lon0; lon <= lon1; lon += 0.02) ground.lineTo(X(lon), Y(elev(lon) + (rand(Math.round(lon * 50)) - 0.5) * 60 * (elev(lon) > 0)));
    ground.lineTo(W + 10, H); ground.closePath();
    const g = ctx.createLinearGradient(0, Y(3500), 0, H);
    g.addColorStop(0, '#d9a362'); g.addColorStop(0.5, '#b4733f'); g.addColorStop(1, '#6e4224');
    ctx.fillStyle = g; ctx.fill(ground);
    ctx.save(); ctx.clip(ground);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(80,40,10,${0.07 + i * 0.02})`; ctx.fillRect(0, sea + i * 50 * U - 40 * U, W, 18 * U); }
    ctx.fillStyle = 'rgba(47,123,224,0.38)'; ctx.fillRect(X(27.0), 0, X(29.45) - X(27.0), sea);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#4f8f2f'; ctx.lineWidth = 12 * U; ctx.stroke(ground);
    ctx.strokeStyle = INK; ctx.lineWidth = 3 * U; ctx.stroke(ground); ctx.restore();
    ctx.save(); ctx.setLineDash([12 * U, 12 * U]); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4 * U;
    ctx.beginPath(); ctx.moveTo(0, sea); ctx.lineTo(W, sea); ctx.stroke(); ctx.restore();
    textFx(ctx, 'sea level', W * 0.84, sea - 22 * U, { font: `700 ${50 * U}px Kalam`, t, t0: 28.9, per: 0.03 });
    textFx(ctx, 'Lesotho', X(28.1), Y(3482) - 90 * U, { font: `800 ${96 * U}px Montserrat`, t, t0: 28.9, per: 0.04, glow: '#3d8bff', glowBlur: 26 * U });
    // 1,000 m line
    const y1000 = Y(1000);
    drawOn(ctx, [[0, y1000], [W, y1000]], inv(t, 29.4, 29.9), { color: '#fff', width: 5 * U, dash: [16 * U, 12 * U] });
    if (t > 29.6) textFx(ctx, '1,000 m', W * 0.84, y1000 - 24 * U, { font: `800 ${64 * U}px Montserrat`, color: C.yellow, t, t0: 29.6, per: 0.03 });
    // lowest point 1,400 m
    const y1400 = Y(1400), bx = X(27.0) - 40 * U;
    const bu = inv(t, 31.4, 31.9);
    if (bu > 0) {
      drawOn(ctx, [[bx, sea], [bx, y1400]], bu, { color: C.yellow, width: 6 * U, glow: 'rgba(246,234,30,0.6)' });
      drawOn(ctx, [[bx, y1400], [X(29.45), y1400]], inv(t, 31.8, 32.2), { color: C.yellow, width: 5 * U, dash: [14 * U, 10 * U] });
      const n = Math.round(lerp(0, 1400, ease.out(inv(t, 31.45, 32.2))));
      textFx(ctx, `${n.toLocaleString('en-US')} m`, bx - 26 * U, (sea + y1400) / 2 + 30 * U, { font: `800 ${78 * U}px Montserrat`, color: C.yellow, align: 'right', t: 1e9 });
      textFx(ctx, 'lowest point', X(28.3), y1400 + 70 * U, { font: `700 ${56 * U}px Kalam`, t, t0: 31.9, per: 0.03 });
    }
    contactShadow(ctx, X(28.85), Y(elev(28.85)) + 6 * U, 120 * U, 0.4);
    sprite(ctx, kit.kingHappy, X(28.85), Y(elev(28.85)) + 8 * U, 200 * U, { s: pop(t, 29.5, 0.25) });
  }

  // --------------------------------------------------------------- frame
  function render(t) {
    const cNow = cam.at(t), cPrev = cam.at(t - 1 / FPS);
    const v = new View(W, H, cNow);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    const histA = clamp(inv(t, 9.1, 9.8));            // cross-dissolve into the relief map during the zoom
    const history = t >= 9.1 && t < 25.25;
    if (!history || histA < 1) satellite(v);
    if (history) {
      drawRelief(ctx, v, geo.land, relief, paper, { alpha: histA });
      vignette(ctx, W, H, 0.4 * histA);
    }
    if (t < 9.8) { ctx.save(); ctx.globalAlpha = 1 - histA; actIntro(t, v); ctx.restore(); }
    if (history) { ctx.save(); ctx.globalAlpha = histA; actHistory(t, v); ctx.restore(); }
    if (t >= 25.25) actModern(t, v);

    // light motion blur only on the fastest part of a move (reference: blur reserved for whips)
    const dz = Math.abs(cNow.z - cPrev.z) * FPS;
    if (dz < 12 && dz > 2.0) zoomBlur(ctx, W, H, clamp((dz - 2.0) / 4) * 0.5);

    const secA = clamp(inv(t, 28.55, 28.9)) * (1 - clamp(inv(t, 32.4, 32.75)));
    if (secA > 0) { ctx.save(); ctx.globalAlpha = secA; section(t); ctx.restore(); }

    blobWipe(ctx, W, H, inv(t, 25.0, 25.5));
    drawCaption(ctx, W, H, CAPTIONS, t, { size: 52 * U, yFrac: 0.715 });
    ctx.save(); ctx.font = `500 ${16 * U}px Roboto`; ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.textAlign = 'center';
    ctx.fillText('Imagery: NASA GIBS · Sentinel-2 cloudless 2018 by EOX (CC BY-NC-SA 4.0) · Natural Earth', W / 2, H - 24 * U);
    ctx.restore();
  }
  return { render, duration: DURATION, sfx: SFX, captions: CAPTIONS, silence: 8.95 };
}
