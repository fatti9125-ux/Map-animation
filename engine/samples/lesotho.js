// Sample: "Why is Lesotho stuck inside South Africa?" (~58 s)
// Every visual cue is timed to the caption chunk that names it (word-locked choreography).
import {
  FPS, clamp, lerp, inv, ease, pop, life, rand, Camera, View, TileLayer, geoPath, regionColor,
  fillRegion, textFx, drawCaption, drawOn, bezierPts, arrowHead, handEllipse, sprite, contactShadow,
  zoomBlur, dirBlur, blobWipe, vignette, paperTexture,
} from '../src/core.js';
import { buildKit, googlyEyes, hoseArm, person, flagCard, stamp, pointer, starBurst } from '../src/characters.js';

export const DURATION = 58;

const C = {
  sa: '#E0862E', lso: '#2F6FD6', fs: '#B5651D', water: '#2BB3D9',
  cape: '#d17b3a', natal: '#5c9e3f', transvaal: '#d9b13b', orange: '#a65428', yellow: '#FCEB09',
};

export const CAPTIONS = [
  [0.0, 'Look at South Africa'], [1.6, 'Now look closer'], [2.7, 'See that hole?'],
  [3.9, "That's not a lake"], [5.0, "It's a whole other country"], [6.5, 'Lesotho'],
  [7.5, 'Completely surrounded'], [8.5, 'by South Africa'], [9.8, 'So how did it'],
  [10.5, 'end up stuck in there?'], [11.9, ''], [12.6, 'In the 1820s'], [13.6, 'a king named Moshoeshoe'],
  [15.0, 'gathered his people'], [16.2, 'on a flat-topped mountain'], [17.4, 'called Thaba Bosiu'],
  [18.8, 'Enemies attacked'], [19.7, 'again and again'], [20.7, 'but nobody'], [21.3, 'could take the mountain'],
  [22.8, 'Then Boer settlers'], [23.9, 'pushed in from the west'], [25.2, 'grabbing his best'], [26.1, 'farmland'],
  [27.2, 'So in 1868'], [28.4, 'Moshoeshoe made'], [29.2, 'a clever move'], [30.3, 'He asked Britain'],
  [31.2, 'for protection'], [32.3, 'And Britain said'], [33.1, 'yes'], [34.0, 'In 1910'],
  [35.0, 'the British colonies around it'], [36.4, 'merged into South Africa'], [37.8, 'But Basutoland'],
  [38.7, 'stayed out'], [39.8, 'And in 1966'], [40.9, 'it became independent'], [42.1, 'the Kingdom of Lesotho'],
  [43.6, "But here's the twist"], [44.8, 'Its lowest point'], [45.7, 'is 1,400 meters'], [46.8, 'above sea level'],
  [48.0, 'the highest low point'], [49.2, 'of any country on Earth'], [50.6, 'So Lesotho'],
  [51.3, "isn't stuck inside"], [52.3, 'South Africa'], [53.4, "It's sitting"], [54.0, 'on top of it'],
  [55.6, ''],
];

export const SFX = [
  [0.05, 'whoosh'], [0.35, 'pop'], [1.7, 'whoosh'], [2.8, 'draw'], [3.0, 'pop'], [4.0, 'draw'], [4.45, 'scratch'],
  [5.6, 'pop'], [6.5, 'type'], [7.6, 'pop'], [8.6, 'whoosh'], [8.7, 'pop'], [10.5, 'pop'], [12.2, 'wipe'],
  [12.7, 'type'], [13.6, 'pop'], [15.0, 'patter'], [16.2, 'rise'], [17.4, 'draw'], [19.2, 'bonk'], [19.8, 'bonk'],
  [20.4, 'bonk'], [22.8, 'whoosh'], [23.2, 'pop'], [23.9, 'rumble'], [25.2, 'pop'], [25.8, 'pop'], [27.2, 'tick'],
  [27.6, 'whoosh'], [28.0, 'pop'], [29.2, 'ding'], [30.3, 'slide'], [32.4, 'pop'], [33.1, 'stamp'], [34.0, 'whoosh'],
  [34.7, 'pop'], [34.85, 'pop'], [35.0, 'pop'], [35.15, 'pop'], [36.5, 'pop'], [36.9, 'pop'], [38.7, 'pop'],
  [39.8, 'wipe'], [40.9, 'drop'], [42.1, 'type'], [44.6, 'whoosh'], [45.7, 'draw'], [45.8, 'tick'], [48.0, 'ding'],
  [50.3, 'whoosh'], [53.4, 'rise'], [54.2, 'pop'],
];

const TB = [27.68, -29.37]; // Thaba Bosiu
const LSO_C = [28.22, -29.55];
const SA_EYES = [23.4, -30.4];

function camera() {
  const k = (t, lon, lat, z, e = 'inOut') => ({ t, lon, lat, z, ease: e });
  return new Camera([
    k(0, 23.5, -22, 5.35), k(1.5, 25.0, -28.9, 6.45, 'out'), k(2.6, 25.2, -28.95, 6.55, 'linear'),
    k(3.6, 28.2, -29.55, 8.15), k(6.2, 28.22, -29.56, 8.33, 'linear'), k(7.6, 28.2, -29.55, 8.4, 'linear'),
    k(8.6, 26.6, -29.7, 7.15), k(12.44, 26.75, -29.7, 7.35, 'linear'),
    k(12.46, 27.85, -29.45, 8.7, 'linear'), k(13.6, 27.75, -29.4, 9.25, 'out'), k(16.0, 27.69, -29.35, 10.0),
    k(18.6, 27.685, -29.36, 10.12, 'linear'), k(22.8, 27.68, -29.36, 10.3, 'linear'),
    k(23.6, 26.9, -29.25, 7.7, 'outQuart'), k(26.9, 27.0, -29.3, 7.88, 'linear'),
    k(27.7, 28.0, -29.5, 8.3), k(33.6, 28.05, -29.5, 8.55, 'linear'),
    k(34.6, 25.0, -28.9, 6.5), k(37.6, 25.3, -29.0, 6.68, 'linear'), k(38.5, 27.3, -29.6, 7.45),
    k(39.94, 27.4, -29.6, 7.6, 'linear'), k(39.96, 28.2, -29.55, 8.2, 'linear'), k(43.4, 28.22, -29.56, 8.45, 'linear'),
    k(44.7, 28.2, -29.55, 9.3, 'in'), k(50.3, 27.3, -29.6, 7.6, 'linear'), k(50.9, 27.3, -29.6, 7.05, 'out'),
    k(58, 27.45, -29.55, 7.4, 'linear'),
  ]).shake(19.2, 0.2, 10).shake(19.8, 0.2, 10).shake(20.4, 0.2, 10).shake(33.1, 0.3, 16);
}

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const U = Math.min(W, H) / 1080;
  const manifest = await (await fetch('../data/tiles/manifest.json')).json();
  const gibs = new TileLayer('gibs', 2, 8, manifest), eox = new TileLayer('eox', 9, 11, manifest);
  await Promise.all([gibs.load('../data/tiles'), eox.load('../data/tiles')]);
  const geo = await (await fetch('../data/geo/lesotho.json')).json();
  const kit = await buildKit();
  const cam = camera();
  const mapCanvas = document.createElement('canvas'); mapCanvas.width = W; mapCanvas.height = H;
  const mctx = mapCanvas.getContext('2d');
  const paper = paperTexture(W, H);

  const track = {
    sa: [{ t: 0.35, color: C.sa }],
    lsoWater: [{ t: 3.95, color: C.water }, { t: 4.6, color: 'none' }],
    lso: [{ t: 5.6, color: C.lso }],
    lsoOld: [{ t: 12.7, color: C.lso }],
    fs: [{ t: 23.2, color: C.fs }],
    conquered: [{ t: 12.7, color: C.lso }, { t: 25.2, color: C.fs }],
    cape: [{ t: 34.7, color: C.cape }], natal: [{ t: 34.85, color: C.natal }],
    transvaal: [{ t: 35.0, color: C.transvaal }], orange: [{ t: 35.15, color: C.orange }],
    sa2: [{ t: 36.45, color: C.sa }],
  };

  function lsoBox(v) {
    const [x0] = v.p(27.0, -29.5), [x1] = v.p(29.46, -29.5);
    const [, y0] = v.p(28.2, -28.57), [, y1] = v.p(28.2, -30.68);
    return { w: x1 - x0, h: y1 - y0, top: y0 };
  }

  // ------------------------------------------------------------------ map stage
  function drawMap(t, v, vintage) {
    mctx.clearRect(0, 0, W, H);
    mctx.fillStyle = '#0d3f4d'; mctx.fillRect(0, 0, W, H);
    gibs.draw(mctx, v);
    eox.draw(mctx, v, clamp((v.cam.z - 8.6) / 0.5));
    if (vintage) {
      ctx.save();
      ctx.filter = 'sepia(0.9) saturate(0.85) brightness(1.06) contrast(0.95)';
      ctx.drawImage(mapCanvas, 0, 0);
      ctx.filter = 'none';
      ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.45;
      ctx.drawImage(paper, 0, 0);
      ctx.restore();
      vignette(ctx, W, H, 0.45);
    } else {
      ctx.drawImage(mapCanvas, 0, 0);
      vignette(ctx, W, H, 0.3);
    }
  }

  // ------------------------------------------------------------------ overlays per act
  function actModern1(t, v) {
    const pSA = geoPath(v, geo.south_africa), pL = geoPath(v, geo.lesotho);
    fillRegion(ctx, pSA, regionColor(track.sa, t), { alpha: 0.78, lw: 2.5 * U });
    fillRegion(ctx, pL, regionColor(track.lsoWater, t), { alpha: 0.7, outline: 'rgba(255,255,255,0.8)', lw: 3 * U, glow: 18 * U });
    fillRegion(ctx, pL, regionColor(track.lso, t), { alpha: 0.85, lw: 2.5 * U });
    const [lx, ly] = v.p(...LSO_C), box = lsoBox(v);
    // yellow hand-drawn ellipse + pointer
    const eA = life(t, 2.8, 5.3, 0.25);
    if (eA > 0) { ctx.save(); ctx.globalAlpha = eA; handEllipse(ctx, lx, ly, box.w * 0.68, box.h * 0.66, inv(t, 2.8, 3.3), C.yellow, 7 * U); ctx.restore(); }
    pointer(ctx, lx, box.top - box.h * 0.2, 70 * U, t, pop(t, 3.0) * (1 - inv(t, 4.9, 5.1)));
    // "lake?" gag
    if (t > 4.0 && t < 5.2) {
      const a = 1 - inv(t, 4.9, 5.2);
      textFx(ctx, 'lake?', lx + box.w * 0.75, ly - box.h * 0.35, { font: `700 ${64 * U}px Kalam`, t, t0: 4.0, per: 0.05, alpha: a, rot: -0.12 });
      if (t > 4.45) { ctx.save(); ctx.globalAlpha = a; drawOn(ctx, [[lx + box.w * 0.48, ly - box.h * 0.3], [lx + box.w * 1.02, ly - box.h * 0.46]], inv(t, 4.45, 4.6), { color: '#ff2b2b', width: 9 * U, glow: '#ff0000' }); ctx.restore(); }
    }
    // title
    if (t > 6.5 && t < 8.7) {
      const out = { t: 8.3, dur: 0.3 };
      textFx(ctx, 'Lesotho', lx + box.w * 0.15, box.top - 40 * U, { font: `900 ${96 * U}px "Playfair Display"`, t, t0: 6.5, per: 0.045, glow: '#3d8bff', glowBlur: 30 * U, curve: 10 * U, out });
      const a = 1 - inv(t, 8.3, 8.6);
      ctx.save(); ctx.globalAlpha = a;
      const tx = lx + box.w * 0.15 + 200 * U;
      const pts = bezierPts([tx + 20 * U, box.top - 70 * U], [tx + 120 * U, box.top + 10 * U], [lx + box.w * 0.32, box.top + box.h * 0.22]);
      const h = drawOn(ctx, pts, inv(t, 6.85, 7.2), { color: '#fff', width: 5 * U });
      if (inv(t, 6.85, 7.2) >= 1 && h) arrowHead(ctx, h.head, h.ang, 16 * U, '#fff');
      ctx.restore();
    }
    // characters: googly-eyed countries
    const wobble = Math.sin(t * 3) * 0.3;
    const lMood = t > 10.4 ? 'worried' : 'neutral';
    const lLook = t > 10.4 ? [-0.8, -0.5] : t > 8.7 ? [-0.9, 0.1] : [Math.sin(t * 2.3) * 0.8, 0.2];
    // waving glove
    if (t > 7.8 && t < 9.8) {
      const a = life(t, 7.8, 9.5, 0.12), wave = Math.sin((t - 7.8) * 14) * 18 * U;
      hoseArm(ctx, lx + box.w * 0.32, ly - box.h * 0.05, lx + box.w * 0.62 + wave, ly - box.h * 0.5, kit.gloveOpen, { width: 7 * U, gloveH: 58 * U, rot: Math.PI / 2, alpha: a, bend: -0.25 });
    }
    googlyEyes(ctx, lx, ly - box.h * 0.04, clamp(box.w * 0.42, 60 * U, 260 * U), { s: pop(t, 7.6), look: lLook, mood: lMood });
    const [ex, ey] = v.p(...SA_EYES);
    googlyEyes(ctx, ex, ey, 190 * U, { s: pop(t, 8.7), look: [0.95, 0.15 + wobble * 0.1], mood: t > 10.4 ? 'neutral' : 'neutral' });
    // ? marks
    for (let i = 0; i < 3; i++) {
      const s = pop(t, 10.5 + i * 0.12) * (1 - inv(t, 11.9, 12.1));
      if (s <= 0) continue;
      const ang = -2.3 + i * 0.75, r = box.w * 0.62;
      ctx.save();
      ctx.translate(lx + Math.cos(ang) * r, ly + Math.sin(ang) * r * 0.9);
      ctx.rotate(Math.sin(t * 6 + i) * 0.18); ctx.scale(s, s);
      ctx.font = `600 ${78 * U}px Fredoka`; ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U; ctx.fillStyle = '#fff';
      ctx.fillText('?', 0, 0);
      ctx.restore();
    }
  }

  function actHistory(t, v) {
    const pFS = geoPath(v, geo.orange), pCq = geoPath(v, geo.conquered), pL = geoPath(v, geo.lesotho);
    const ink = { outline: 'rgba(45,28,12,0.9)', lw: 2.5 * U };
    if (t < 34.0) {
      const za = 0.6 * clamp((9.3 - v.cam.z) / 0.8);
      fillRegion(ctx, pFS, regionColor(track.fs, t), { alpha: 0.6, ...ink });
      fillRegion(ctx, pCq, regionColor(track.conquered, t), { alpha: Math.max(za, t > 25 ? 0.6 : 0), ...ink });
      fillRegion(ctx, pL, regionColor(track.lsoOld, t), { alpha: za, ...ink });
    }
    const [mx, my] = v.p(...TB);
    // 1820s map lettering
    if (t < 16.5) {
      const slide = (1 - ease.out(inv(t, 12.7, 13.1))) * 240 * U;
      textFx(ctx, '1820s', W / 2 + slide, H * 0.2, { font: `900 ${128 * U}px "Playfair Display"`, color: '#3a2716', t, t0: 12.75, per: 0.05, glow: 'rgba(255,240,210,0.95)', glowBlur: 20 * U, alpha: 1 - inv(t, 15.8, 16.3), rot: -0.05, shadow: false });
    }
    // Thaba Bosiu scene
    const sceneA = life(t, 13.5, 22.75, 0.25);
    if (sceneA > 0) {
      const ms = v.scaleAt(10.0, 0.3, 1.4);
      const mesaU = ease.outBack(clamp(inv(t, 16.2, 16.6)), 1.4);
      const mesaH = 150 * U * ms, mesaW = mesaH * (kit.mesa.width / kit.mesa.height);
      ctx.save(); ctx.globalAlpha = sceneA;
      contactShadow(ctx, mx, my + 6 * U * ms, mesaW * (t > 16.2 ? 1.05 : 0.4), 0.4);
      if (t > 16.2) {
        ctx.save(); ctx.translate(mx, my); ctx.scale(1, mesaU);
        ctx.drawImage(kit.mesa, -mesaW / 2, -mesaH, mesaW, mesaH); ctx.restore();
      }
      // people streaming in
      for (let i = 0; i < 16; i++) {
        const st = 15.0 + i * 0.06, a = (i / 16) * Math.PI * 2 + rand(i) * 0.4;
        if (t < st) continue;
        const u = ease.out(clamp((t - st) / 1.2));
        const r0 = 620 * U * ms, r1 = (170 + rand(i + 9) * 60) * U * ms;
        const px = mx + Math.cos(a) * lerp(r0, r1, u), py = my + 10 * U * ms + Math.sin(a) * lerp(r0, r1, u) * 0.45;
        const bob = u < 1 ? Math.abs(Math.sin((t - st) * 16)) * 6 * U * ms : 0;
        person(ctx, px, py - bob, 46 * U * ms, { s: pop(t, st, 0.18) });
      }
      // attack arrows
      const attacks = [[18.9, -1, -0.15], [19.5, 1, -0.4], [20.1, -0.6, -1]];
      attacks.forEach(([t0, dx, dy], i) => {
        if (t < t0 || t > t0 + 1.0) return;
        const sx = mx + dx * 560 * U * ms, sy = my - mesaH * 0.6 + dy * 380 * U * ms;
        const ex = mx + dx * mesaW * 0.42, ey = my - mesaH * 0.75;
        const pts = bezierPts([sx, sy], [(sx + ex) / 2, Math.min(sy, ey) - 140 * U * ms], [ex, ey]);
        const uIn = inv(t, t0, t0 + 0.3), uOut = inv(t, t0 + 0.45, t0 + 0.75);
        const sub = uOut > 0 ? pts.slice(0, Math.max(2, Math.round(pts.length * (1 - uOut)))) : pts;
        const h = drawOn(ctx, sub, uOut > 0 ? 1 : uIn, { color: '#ff3b30', width: 9 * U * ms, glow: '#ff0000' });
        if (h) arrowHead(ctx, h.head, h.ang, 22 * U * ms, '#ff3b30', '#ff0000');
        starBurst(ctx, ex, ey, 70 * U * ms, inv(t, t0 + 0.3, t0 + 0.65));
      });
      // the king
      const kingY = my - (t > 16.2 ? mesaH * mesaU * 0.82 : 0);
      const expr = t > 21.0 ? kit.kingSmug : t > 18.9 ? kit.kingWorried : kit.king;
      sprite(ctx, expr, mx, kingY + 4 * U * ms, 190 * U * ms, { s: pop(t, 13.6, 0.25) });
      // label
      if (t > 17.4 && t < 21.6) {
        const la = 1 - inv(t, 21.2, 21.6);
        textFx(ctx, 'Thaba Bosiu', mx - mesaW * 0.95, my - mesaH * 1.75, { font: `700 ${62 * U}px Kalam`, t, t0: 17.4, per: 0.035, alpha: la, rot: -0.08 });
        ctx.save(); ctx.globalAlpha = la;
        const pts = bezierPts([mx - mesaW * 0.55, my - mesaH * 1.55], [mx - mesaW * 0.62, my - mesaH * 0.95], [mx - mesaW * 0.4, my - mesaH * 0.62]);
        const h = drawOn(ctx, pts, inv(t, 17.7, 18.0), { color: '#fff', width: 5 * U });
        if (inv(t, 17.7, 18.0) >= 1 && h) arrowHead(ctx, h.head, h.ang, 15 * U, '#fff');
        ctx.restore();
      }
      ctx.restore();
    }
    // Boers + wagon
    const boerA = life(t, 23.9, 26.95, 0.2);
    if (boerA > 0) {
      const u = ease.out(inv(t, 23.9, 25.3));
      const [ax, ay] = v.p(lerp(25.0, 26.45, u), lerp(-29.45, -29.3, u));
      const ms = v.scaleAt(7.8, 0.5, 1.5), rollBob = u < 1 ? Math.sin(t * 22) * 2 * U : 0;
      ctx.save(); ctx.globalAlpha = boerA;
      const [r0x, r0y] = v.p(24.6, -29.5), [r1x, r1y] = v.p(27.0, -29.25);
      drawOn(ctx, bezierPts([r0x, r0y], [(r0x + r1x) / 2, r0y - 60 * U], [r1x, r1y]), inv(t, 23.9, 25.0), { color: '#ffb347', width: 6 * U, dash: [16 * U, 12 * U] });
      contactShadow(ctx, ax - 40 * U * ms, ay + 2 * U, 220 * U * ms, 0.35);
      sprite(ctx, kit.wagon, ax - 60 * U * ms, ay + rollBob, 105 * U * ms, { s: 1 });
      sprite(ctx, t > 25.2 ? kit.boerAngry : kit.boer, ax + 80 * U * ms, ay + 4 * U, 120 * U * ms, { s: pop(t, 23.95, 0.25) });
      ctx.restore();
      const [lx, ly] = v.p(27.2, -28.85);
      textFx(ctx, 'Boer republic', lx - 360 * U, ly - 70 * U, { font: `700 ${54 * U}px Kalam`, t, t0: 23.4, per: 0.035, alpha: boerA, rot: -0.06 });
    }
    // Lesotho angry at the land grab
    if (t > 25.6 && t < 27.4) {
      const [lx, ly] = v.p(...LSO_C), box = lsoBox(v);
      googlyEyes(ctx, lx, ly, clamp(box.w * 0.42, 60 * U, 240 * U), { s: pop(t, 25.8) * (1 - inv(t, 27.0, 27.3)), mood: 'angry', look: [-0.9, 0] });
    }
    // 1868: protection
    if (t > 27.2 && t < 34.3) {
      const a = life(t, 27.2, 33.9, 0.3);
      const n = Math.round(lerp(1820, 1868, ease.out(inv(t, 27.25, 28.0))));
      textFx(ctx, String(n), W / 2, H * 0.2, { font: `900 ${128 * U}px "Playfair Display"`, t, t0: 27.2, per: 0, alpha: a, glow: 'rgba(255,220,150,0.8)' });
      const [kx, ky] = v.p(27.9, -29.35), [fx, fy] = v.p(28.95, -29.3);
      const ms = v.scaleAt(8.4, 0.5, 1.3);
      ctx.save(); ctx.globalAlpha = a;
      contactShadow(ctx, kx, ky, 120 * U * ms, 0.4);
      // handshake arms
      const shake = t > 32.4 ? Math.sin((t - 32.4) * 22) * 10 * U * (1 - inv(t, 33.2, 33.5)) : 0;
      const meet = [(kx + fx) / 2, ky - 120 * U * ms + shake];
      const armU = ease.out(inv(t, 32.3, 32.6));
      if (armU > 0) {
        hoseArm(ctx, kx + 45 * U * ms, ky - 70 * U * ms, lerp(kx + 60 * U * ms, meet[0] - 22 * U, armU), lerp(ky - 80 * U * ms, meet[1], armU), kit.gloveShake, { width: 7 * U, gloveH: 50 * U, bend: 0.2 });
        hoseArm(ctx, fx - 40 * U * ms, fy - 140 * U * ms, lerp(fx - 60 * U * ms, meet[0] + 22 * U, armU), lerp(fy - 120 * U * ms, meet[1] + 4 * U, armU), kit.gloveShake, { width: 7 * U, gloveH: 50 * U, bend: -0.2, flip: true });
      }
      const kExpr = t > 32.3 ? kit.kingHappy : t > 29.2 ? kit.kingSmug : kit.king;
      sprite(ctx, kExpr, kx, ky, 200 * U * ms, { s: pop(t, 28.0, 0.25) });
      // idea bulb
      sprite(ctx, kit.bulb, kx + 70 * U * ms, ky - 230 * U * ms, 90 * U, { s: pop(t, 29.2) * (1 - inv(t, 31.0, 31.2)), anchor: 'center' });
      // Britain: flag card with eyes
      const slide = ease.out(inv(t, 30.3, 30.65));
      const fcx = lerp(W + 200 * U, fx, slide), fcy = fy - 150 * U * ms;
      flagCard(ctx, kit.uj, fcx, fcy, 115 * U * ms, { rot: Math.sin(t * 2.5) * 0.05 - 0.05 });
      googlyEyes(ctx, fcx, fcy - 10 * U * ms, 120 * U * ms, { s: pop(t, 30.55), look: [-0.9, 0.2], mood: t > 32.3 ? 'happy' : 'neutral' });
      ctx.restore();
      stamp(ctx, 'PROTECTED', W / 2 + 40 * U, H * 0.5 + 30 * U, 62 * U, t, 33.1, { rot: -0.18 });
    }
    // 1910 union
    if (t > 33.9) {
      const a = life(t, 34.0, 38.4, 0.25);
      if (t < 36.6) {
        for (const k of ['cape', 'natal', 'transvaal', 'orange']) fillRegion(ctx, geoPath(v, geo[k]), regionColor(track[k], t), { alpha: 0.72, ...ink });
      }
      fillRegion(ctx, geoPath(v, geo.south_africa), regionColor(track.sa2, t), { alpha: 0.72, ...ink });
      fillRegion(ctx, pL, { color: C.lso, a: 1 }, { alpha: 0.72, ...ink });
      const labels = [['Cape', 21.0, -31.6, 34.75], ['Natal', 30.6, -28.7, 34.9], ['Transvaal', 28.6, -24.6, 35.05], ['Orange River', 25.9, -28.4, 35.2]];
      for (const [name, lon, lat, t0] of labels) {
        const [x, y] = v.p(lon, lat);
        const s = pop(t, t0) * (1 - inv(t, 36.3, 36.5));
        if (s > 0) textFx(ctx, name, x, y, { font: `700 ${40 * U}px Roboto`, scale: s });
      }
      textFx(ctx, '1910', W / 2, H * 0.2, { font: `900 ${128 * U}px "Playfair Display"`, t, t0: 34.0, per: 0.06, alpha: a, glow: 'rgba(255,220,150,0.8)' });
      const [ex, ey] = v.p(...SA_EYES), [lx, ly] = v.p(...LSO_C), box = lsoBox(v);
      googlyEyes(ctx, ex, ey, 170 * U, { s: pop(t, 36.9), look: [0.95, 0.1] });
      googlyEyes(ctx, lx, ly, clamp(box.w * 0.42, 60 * U, 200 * U), { s: pop(t, 37.8), look: [-0.9, 0.3], mood: t > 38.7 ? 'angry' : 'neutral' });
      if (t > 38.7) {
        const u = ease.outBack(clamp(inv(t, 38.7, 38.95)));
        hoseArm(ctx, lx - box.w * 0.3, ly + box.h * 0.05, lerp(lx - box.w * 0.3, lx - box.w * 0.95, u), ly - box.h * 0.12, kit.gloveOpen, { width: 7 * U, gloveH: 64 * U, rot: Math.PI / 2, bend: 0.1 });
        textFx(ctx, 'No thanks!', lx + box.w * 0.2, box.top - 70 * U, { font: `600 ${56 * U}px Fredoka`, t, t0: 38.75, per: 0.03, stroke: '#1b1b1b', strokeW: 8 * U });
        ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4 * U; ctx.lineCap = 'round';
        ctx.globalAlpha = clamp((t - 38.9) / 0.1);
        ctx.beginPath(); ctx.moveTo(lx + box.w * 0.15, box.top - 52 * U); ctx.lineTo(lx + box.w * 0.05, box.top - 10 * U); ctx.stroke(); ctx.restore();
      }
    }
  }

  function actModern2(t, v) {
    const pSA = geoPath(v, geo.south_africa), pL = geoPath(v, geo.lesotho);
    fillRegion(ctx, pSA, { color: C.sa, a: 1 }, { alpha: 0.78, lw: 2.5 * U });
    const [lx, ly] = v.p(...LSO_C), box = lsoBox(v);
    fillRegion(ctx, pL, { color: C.lso, a: 1 }, { alpha: 0.85, lw: 2.5 * U, outline: 'rgba(255,255,255,0.9)', glow: 14 * U });
    const a = life(t, 39.95, 41.75, 0.25);
    textFx(ctx, '1966', W / 2, H * 0.18, { font: `900 ${120 * U}px "Playfair Display"`, t, t0: 40.0, per: 0.06, alpha: a, glow: '#3d8bff' });
    // flag drop
    if (t > 40.9) {
      const u = clamp(inv(t, 40.9, 41.25));
      const drop = (1 - ease.outBack(u, 2.2)) * -260 * U;
      flagCard(ctx, kit.lsoFlag, lx + box.w * 0.18, ly - box.h * 0.08 + drop, 92 * U, { rot: 0.06, alpha: clamp(u * 3) });
    }
    googlyEyes(ctx, lx - box.w * 0.18, ly + box.h * 0.12, clamp(box.w * 0.36, 60 * U, 220 * U), {
      s: pop(t, 40.95), mood: t > 43.6 ? 'surprised' : 'happy', look: [0, 0],
    });
    if (t > 42.1) {
      textFx(ctx, 'Kingdom of Lesotho', lx, box.top - 46 * U, { font: `900 ${78 * U}px "Playfair Display"`, t, t0: 42.1, per: 0.03, glow: '#3d8bff', glowBlur: 28 * U, curve: 14 * U, alpha: 1 - inv(t, 44.2, 44.6) });
    }
  }

  function actFinale(t, v) {
    const pSA = geoPath(v, geo.south_africa);
    fillRegion(ctx, pSA, { color: C.sa, a: 1 }, { alpha: 0.78, lw: 2.5 * U });
    const lift = ease.outBack(clamp(inv(t, 53.4, 53.9)), 1.6) * 30 * U;
    const [lx, ly] = v.p(...LSO_C), box = lsoBox(v);
    if (lift > 0) {
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.filter = `blur(${8 * U}px)`;
      ctx.fill(geoPath(v, geo.lesotho, 6 * U)); ctx.restore();
    }
    const pL = geoPath(v, geo.lesotho, -lift);
    fillRegion(ctx, pL, { color: C.lso, a: 1 }, { alpha: lift > 0 ? 0.95 : 0.85, lw: 3 * U, outline: 'rgba(255,255,255,0.95)', glow: 16 * U });
    const [ex, ey] = v.p(...SA_EYES);
    googlyEyes(ctx, ex, ey, 160 * U, { s: pop(t, 50.7), look: t > 53.5 ? [0.9, -0.7] : [0.95, 0.1], mood: t > 53.5 ? 'surprised' : 'neutral' });
    googlyEyes(ctx, lx, ly - lift + box.h * 0.1, clamp(box.w * 0.42, 60 * U, 200 * U), { s: pop(t, 50.8), look: [-0.9, 0.2], mood: t > 53.5 ? 'happy' : 'neutral' });
    sprite(ctx, kit.kingHappy, lx + box.w * 0.05, ly - lift - box.h * 0.22, 92 * U, { s: pop(t, 54.2, 0.25) });
  }

  // ------------------------------------------------------------------ cross-section stage
  const PROFILE = [[16.5, -400], [17.9, 0], [18.6, 600], [19.6, 1000], [21, 1250], [23, 1280], [25, 1350], [26.5, 1450],
    [27.0, 1560], [27.3, 2000], [27.8, 2350], [28.3, 2600], [28.8, 2950], [29.27, 3482], [29.45, 2900], [29.6, 1700],
    [30.0, 1100], [30.6, 600], [31.1, 0], [32.5, -400]];
  function elev(lon) {
    for (let i = 1; i < PROFILE.length; i++) if (lon <= PROFILE[i][0]) {
      const [a, ea] = PROFILE[i - 1], [b, eb] = PROFILE[i];
      return lerp(ea, eb, (lon - a) / (b - a));
    }
    return -400;
  }
  function drawSection(t) {
    const rise = ease.out(clamp(inv(t, 44.8, 45.35)));
    const X = (lon) => lerp(W * 0.02, W * 0.98, (lon - 16.5) / 16);
    const sea = H * 0.74, k = (H * 0.5) / 3500;
    const Y = (e) => sea - e * k * rise;
    const sky = ctx.createLinearGradient(0, 0, 0, sea);
    sky.addColorStop(0, '#5aa9e0'); sky.addColorStop(1, '#d4ecfa');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1f6f8b'; ctx.fillRect(0, sea, W, H - sea);
    const ground = new Path2D();
    ground.moveTo(0, H);
    for (let lon = 16.5; lon <= 32.5; lon += 0.04) {
      const wig = (rand(Math.round(lon * 25)) - 0.5) * 70 * (elev(lon) > 0 ? 1 : 0);
      ground.lineTo(X(lon), Y(elev(lon) + wig));
    }
    ground.lineTo(W, H); ground.closePath();
    const g = ctx.createLinearGradient(0, Y(3500), 0, H);
    g.addColorStop(0, '#d39a5a'); g.addColorStop(0.45, '#b4733f'); g.addColorStop(1, '#6e4224');
    ctx.fillStyle = g; ctx.fill(ground);
    ctx.save(); ctx.clip(ground);
    for (let i = 1; i < 6; i++) { ctx.fillStyle = `rgba(80,40,10,${0.08 + i * 0.02})`; ctx.fillRect(0, sea + i * 34 * U - 60 * U, W, 14 * U); }
    ctx.fillStyle = 'rgba(47,111,214,0.42)';
    ctx.fillRect(X(27.0), 0, X(29.45) - X(27.0), sea);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#4f8f2f'; ctx.lineWidth = 9 * U; ctx.stroke(ground);
    ctx.strokeStyle = 'rgba(30,20,10,0.9)'; ctx.lineWidth = 2.5 * U; ctx.stroke(ground); ctx.restore();
    // borders
    ctx.save(); ctx.setLineDash([10 * U, 10 * U]); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3 * U;
    for (const lon of [27.0, 29.45]) { ctx.beginPath(); ctx.moveTo(X(lon), Y(elev(lon)) - 30 * U); ctx.lineTo(X(lon), sea); ctx.stroke(); }
    // sea level
    ctx.beginPath(); ctx.moveTo(0, sea); ctx.lineTo(W, sea); ctx.stroke(); ctx.restore();
    textFx(ctx, 'sea level · 0 m', W * 0.1, sea - 18 * U, { font: `700 ${40 * U}px Kalam`, t, t0: 45.1, per: 0.02 });
    textFx(ctx, 'South Africa', X(22.5), Y(1300) - 40 * U, { font: `700 ${46 * U}px Roboto`, t, t0: 45.2, per: 0.02, color: '#fff' });
    textFx(ctx, 'Lesotho', X(27.75), Y(3482) - 40 * U, { font: `900 ${84 * U}px "Playfair Display"`, t, t0: 45.0, per: 0.04, glow: '#3d8bff', glowBlur: 26 * U });
    // lowest-point measure
    const bx = X(27.0) - 70 * U, y1400 = Y(1400);
    const bu = inv(t, 45.7, 46.2);
    if (bu > 0) {
      drawOn(ctx, [[bx, sea], [bx, lerp(sea, y1400, 1)]], bu, { color: '#fff', width: 5 * U });
      ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * U;
      ctx.beginPath(); ctx.moveTo(bx - 16 * U, sea); ctx.lineTo(bx + 16 * U, sea); ctx.stroke();
      if (bu >= 1) { ctx.beginPath(); ctx.moveTo(bx - 16 * U, y1400); ctx.lineTo(bx + 16 * U, y1400); ctx.stroke(); }
      ctx.restore();
      drawOn(ctx, [[bx, y1400], [X(29.45), y1400]], inv(t, 46.1, 46.6), { color: C.yellow, width: 5 * U, dash: [14 * U, 10 * U], glow: 'rgba(252,235,9,0.7)' });
      const n = Math.round(lerp(0, 1400, ease.out(inv(t, 45.75, 46.6))));
      textFx(ctx, `${n.toLocaleString('en-US')} m`, bx - 30 * U, (sea + y1400) / 2 + 24 * U, { font: `900 ${72 * U}px Roboto`, color: C.yellow, align: 'right', t: 1e9 });
      textFx(ctx, 'lowest point', X(28.25), y1400 + 52 * U, { font: `700 ${42 * U}px Kalam`, t, t0: 46.5, per: 0.03 });
    }
    // king on the roof of Africa
    sprite(ctx, kit.kingHappy, X(28.75), Y(elev(28.75)) + 6 * U, 150 * U, { s: pop(t, 45.3, 0.25) });
    // #1 badge
    const bs = pop(t, 48.0);
    if (bs > 0) {
      const cx = X(20.2), cy = H * 0.36;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(bs, bs);
      ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 16 * U;
      ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.arc(0, 0, 78 * U, 0, Math.PI * 2); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.fillStyle = '#1b1b1b'; ctx.font = `900 ${70 * U}px Roboto`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('#1', 0, 4 * U); ctx.restore();
      textFx(ctx, 'highest lowest point on Earth', cx + 105 * U, cy + 18 * U, { font: `700 ${48 * U}px Kalam`, t, t0: 48.3, per: 0.022, align: 'left', rot: -0.03 });
    }
  }

  // ------------------------------------------------------------------ frame
  function render(t) {
    const camNow = cam.at(t), camPrev = cam.at(t - 1 / FPS);
    const v = new View(W, H, camNow);
    const vintage = t >= 12.45 && t < 39.95;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1; ctx.filter = 'none';
    drawMap(t, v, vintage);
    if (t < 12.45) actModern1(t, v);
    else if (vintage) actHistory(t, v);
    else if (t < 50.4) actModern2(t, v);
    else actFinale(t, v);

    // automatic motion blur from camera velocity
    const dz = camNow.z - camPrev.z;
    if (Math.abs(dz) < 0.4) {
      zoomBlur(ctx, W, H, clamp(Math.abs(dz) * 8));
      const S = v.S;
      const dx = (camNow.x - camPrev.x) * S, dy = (camNow.y - camPrev.y) * S;
      if (Math.hypot(dx, dy) > 14 * U && Math.hypot(dx, dy) < 400 * U) dirBlur(ctx, W, H, -dx * 0.7, -dy * 0.7);
    }

    // cross-section stage (rises over the map)
    const secA = clamp(inv(t, 44.7, 44.95)) * (1 - clamp(inv(t, 50.2, 50.5)));
    if (secA > 0) {
      ctx.save(); ctx.globalAlpha = secA; drawSection(t); ctx.restore();
      if (t > 50.15 && t < 50.6) zoomBlur(ctx, W, H, 1 - Math.abs(inv(t, 50.15, 50.6) - 0.5) * 2);
    }
    if (t > 44.55 && t < 44.9) zoomBlur(ctx, W, H, 1);

    // transitions
    blobWipe(ctx, W, H, inv(t, 12.2, 12.7));
    blobWipe(ctx, W, H, inv(t, 39.7, 40.2));

    drawCaption(ctx, W, H, CAPTIONS, t, { size: 46 * U, yFrac: W > H ? 0.875 : 0.72 });
    ctx.save();
    ctx.font = `500 ${15 * U}px Roboto`; ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.textAlign = 'right';
    ctx.fillText('Imagery: NASA Blue Marble · Sentinel-2 cloudless 2018 by EOX (CC BY-NC-SA 4.0) · Boundaries: Natural Earth', W - 16 * U, H - 14 * U);
    ctx.restore();
  }

  return { render, duration: DURATION, sfx: SFX, captions: CAPTIONS };
}
