// 30 s style test for the cartoon-atlas house style (original topic: Caesar crosses the Rubicon, 49 BC).
// 0-9 s map visit · 9-20.6 s camp dialogue at the river + reaction close-up · 20.6-30 s Pharsalus battle board.
import {
  NAVY, FAC, clamp, ease, eout, pop, fade, otext, F, typed, loadMap, camAt, drawMap, toScreen, zoomBlur,
  cityPin, tag, emblem, yearTiles, blockArrow, mountains, person, shockHead, horse, speech, rng, darken,
} from '../src/cartoon.js';

export const DURATION = 30;

export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const U = H / 1080, S0 = W / 1920;
  const M = await loadMap('../data/cartoon/rubicon');
  const P = (lon, lat) => M.ll(lon, lat);
  const sWide = 0.6 * S0;
  const C = { wide: P(10.5, 42.6), north: P(11.8, 43.7), mid: P(12.6, 42.7) };
  const KEYS = [[0, ...C.wide, sWide], [3.0, ...C.wide, sWide * 1.045], [3.75, ...C.north, 1.75 * S0], [6.5, ...C.north, 1.75 * S0], [7.4, ...C.mid, 1.2 * S0], [9.1, ...C.mid, 1.22 * S0]];
  const camp = buildCamp(W, H, U), board = buildBoard(W, H, U);

  // Italy south of the Rubicon (clip for Caesar's spread): mainland + Sicily, not Sardinia/Corsica/Africa
  const clipItaly = (c) => {
    const a = P(9.9, 44.1), b = P(19, 37.8), s0 = P(12.0, 38.4), s1 = P(15.8, 36.5);
    c.beginPath(); c.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); c.rect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]); c.clip();
  };
  const RUB = P(12.42, 44.07);

  const sfx = [
    [0.4, 'tick'], [1.0, 'pop'], [1.6, 'pop'], [2.0, 'pop'], [2.4, 'patter'], [3.0, 'whoosh', 0.8, 0.9], [3.9, 'pop'], [4.3, 'type'], [4.9, 'pop'],
    [5.6, 'slide'], [6.0, 'scratch'], [6.6, 'draw'], [6.6, 'rumble'], [7.6, 'pop'], [8.2, 'type'],
    [9.0, 'wipe'], [9.4, 'tick'], [11.9, 'slide'], [12.0, 'tick'], [14.5, 'stamp'], [14.55, 'bonk'], [16.0, 'wipe'], [16.4, 'pop'], [17.6, 'patter'], [17.8, 'tick'],
    [20.6, 'wipe'], [20.8, 'pop'], [21.0, 'stamp'], [22.4, 'patter'], [22.8, 'patter'], [23.2, 'type'], [23.6, 'type'], [24.2, 'pop'], [24.4, 'type'],
    [25.2, 'slide'], [25.9, 'pop'], [26.0, 'type'], [26.6, 'slide'], [27.0, 'rumble'], [28.6, 'stamp'], [28.7, 'ding'],
  ];

  function mapPart(t) {
    const cam = camAt(KEYS, t);
    const spread = ease((t - 6.6) / 2.2);
    const fills = [
      { layer: 'senate', color: FAC.blue },
      { layer: 'caesar', color: FAC.red },
      { layer: 'senate', over: 'senate', color: FAC.red, grow: { at: RUB, r: spread * 1500 }, clip: clipItaly },
    ];
    drawMap(ctx, M, cam, W, H, U, { sWide, fills });
    zoomBlur(ctx, canvas, W, H, cam.v * 0.9);
    const sp = (lon, lat) => toScreen(cam, W, H, P(lon, lat));
    const moving = cam.v > 0.15;
    const wideA = clamp((3.05 - t) / 0.2);
    if (!moving && t < 3.1) {
      mountains(ctx, [[7.0, 46.3, 1], [8.0, 46.6, 1.2], [9.2, 46.4, 1.1], [10.3, 46.7, 1.25], [11.4, 46.6, 1.05], [12.6, 46.8, 1.15], [8.6, 45.9, 0.85], [10.9, 46.0, 0.9], [13.6, 46.5, 0.9]].map(([lo, la, s]) => [...sp(lo, la), s]), t, 2.4, U, { h: 52 });
      cityPin(ctx, ...sp(12.5, 41.9), 'Rome', t, 1.6, U, { size: 40, side: 'ur', r: 9 });
      ctx.save(); ctx.globalAlpha = wideA;
      tag(ctx, 'caesar', 'CAESAR', ...sp(1.2, 47.0), t, 1.0, U, { size: 44 });
      tag(ctx, 'senate', 'POMPEY + THE SENATE', ...sp(3.0, 37.9), t, 2.0, U, { size: 40 });
      ctx.restore();
    }
    if (t > 3.7) {
      const a = clamp((t - 3.7) / 0.15);
      ctx.save(); ctx.globalAlpha = a;
      const [rx, ry] = sp(12.42, 44.07);
      cityPin(ctx, rx, ry, 'Rubicon', t, 3.9, U, { size: 50, side: 'ur' });
      if (t > 4.3) otext(ctx, typed('(THE BORDER OF ITALY)', t, 4.3, 30), rx + 52 * U, ry + 6 * U, { font: F.caps, size: 24 * U, align: 'left', lw: 0.12 });
      const tg = sp(10.6, 44.75);
      tag(ctx, 'caesar', 'CAESAR', tg[0], tg[1], t, 4.9, U, { size: 40, side: 'l' });
      if (t > 5.05) otext(ctx, typed('+ 1 LEGION', t, 5.05, 24), tg[0] - 34 * U, tg[1] + 50 * U, { font: F.caps, size: 26 * U, align: 'right', lw: 0.12 });
      const ar0 = sp(11.4, 44.55), ar1 = sp(12.5, 43.55);
      blockArrow(ctx, ar0[0], ar0[1], ar1[0], ar1[1], t, 5.6, U, { w: 24, alpha: clamp((7.3 - t) / 0.3) });
      // callout in the Adriatic
      const k = pop(t, 6.0);
      if (k > 0) ['NO ARMIES', 'PAST HERE!'].forEach((ln, i) => otext(ctx, ln, W * 0.73, H * 0.56 + i * 62 * U, { font: F.title, size: 58 * U, rot: -0.06, scale: k, alpha: clamp((7.2 - t) / 0.25), lw: 0.12 }));
      if (t > 7.4) {
        cityPin(ctx, ...sp(12.5, 41.9), 'Rome', t, 7.6, U, { size: 46, side: 'ul' });
        const kk = pop(t, 8.2);
        if (kk > 0) {
          otext(ctx, 'ITALY FALLS', W * 0.47, H * 0.8, { font: F.capsB, size: 64 * U, scale: kk, lw: 0.1 });
          otext(ctx, 'IN ABOUT 60 DAYS', W * 0.47, H * 0.8 + 44 * U, { font: F.caps, size: 34 * U, scale: kk, lw: 0.12 });
        }
      }
      ctx.restore();
    }
    yearTiles(ctx, '49', 'BC', 56 * U, 48 * U, t, 0.4, U, { h: 92 });
  }

  // ---------------------------------------------------------------- cast
  const CAESAR = { kind: 'general', lead: 'caesar', skin: '#f0cfb2', cloak: '#a3221c' };
  const OFFICER = { kind: 'tunic', col: '#b02a22', skin: '#f4d6be', helmet: { col: '#b9a25e', crest: '#c8281f' } };
  const SOLD = (i) => ({ kind: 'tunic', col: i % 2 ? '#a8271f' : '#b8342a', skin: ['#f4d6be', '#e8c3a2', '#f1cfb0'][i % 3], helmet: { col: ['#b9a25e', '#a99456', '#c2ab66'][i % 3], crest: i === 1 ? '#c8281f' : null } });

  function campPart(t) {
    // camera framing: slow pushes, a closer shot on Caesar for the line
    const shots = [[9, 12.0, 0.5, 0.6, 1.0, 1.04], [12.0, 14.5, 0.43, 0.58, 1.32, 1.38], [16.0, 17.8, 0.45, 0.6, 1.0, 1.05], [17.8, 20.6, 0.55, 0.62, 1.06, 1.0]];
    const sh = shots.find((q) => t >= q[0] && t < q[1]) || shots[0];
    const u = (t - sh[0]) / (sh[1] - sh[0]), z = sh[4] + (sh[5] - sh[4]) * u;
    ctx.save(); ctx.translate(W * sh[2], H * sh[3]); ctx.scale(z, z); ctx.translate(-W * sh[2], -H * sh[3]);
    ctx.drawImage(camp, 0, 0);
    const lt = t - 9;
    // background soldiers by the tents
    const cheer = t > 17.6 && t < 20.6;
    [[0.17, 0.66, 0.19], [0.235, 0.655, 0.18], [0.3, 0.665, 0.185], [0.655, 0.655, 0.175]].forEach(([fx, fy, fh], i) => {
      const bob = cheer ? Math.abs(Math.sin((t - 17.6) * 7 + i)) * 8 * U : 0;
      person(ctx, W * fx, H * fy - bob, H * fh, SOLD(i), { l: cheer ? 'cheer' : 'rest', r: cheer ? 'cheer' : i === 0 ? 'hip' : 'rest', mouth: cheer ? 'open' : null, brows: cheer ? 'up' : 'neutral', blink: blink(t, i) }, { flip: i === 3 });
    });
    horse(ctx, W * 0.86, H * 0.9, H * 0.42, t, { look: t > 16.3 ? 0.9 : -0.6, flip: true });
    // Caesar
    const walk = ease((t - 19.2) / 1.4);
    const cx = W * (0.4 + walk * 0.05);
    const caesarTalk = t > 12.0 && t < 14.4;
    const cPose = { r: t > 11.9 && t < 15 ? [0.55, -0.38] : 'rest', l: 'rest', look: t > 11.8 && t < 14.6 ? 0.6 : 0.9, brows: t > 16 ? 'neutral' : 'angry', mouth: caesarTalk && Math.sin(lt * 15) > 0.1 ? 'open' : t > 16 ? 'smile' : null, blink: blink(t, 7) };
    person(ctx, cx, H * 0.9, H * 0.5, CAESAR, cPose);
    // officer
    const offTalk = (t > 9.4 && t < 11.6) || (t > 17.8 && t < 19.8);
    const oPose = { l: t > 17.8 && t < 19.8 ? [0.25, -0.55] : 'rest', r: t > 9.5 && t < 11.6 ? [-0.1, 0.2] : 'rest', look: -0.9, brows: t > 16 && t < 17.8 ? 'worried' : t > 9.4 && t < 11.6 ? 'up' : 'neutral', mouth: offTalk && Math.sin(lt * 14) > 0 ? 'o' : null, blink: blink(t, 3) };
    person(ctx, W * 0.62, H * 0.9, H * 0.46, OFFICER, oPose, { flip: true });
    speech(ctx, ['So... we stay', 'in Gaul, right?'], W * 0.63, H * 0.3, t, 9.4, 11.7, U, { size: 46 });
    speech(ctx, ['The die is cast.'], W * 0.4, H * 0.33, t, 12.0, 14.45, U, { size: 50 });
    speech(ctx, ['...to Rome, then!'], W * 0.63, H * 0.34, t, 17.8, 19.9, U, { size: 44 });
    ctx.restore();
    if (t > 16.4 && t < 19.2) {
      const a = fade(t, 16.4, 19.2, 0.15, 0.2);
      ctx.save(); ctx.globalAlpha = a;
      otext(ctx, typed('(HE SAID IT IN GREEK, SAYS PLUTARCH)', t, 16.5, 40), W * 0.05, H * 0.14, { font: F.caps, size: 34 * U, align: 'left', lw: 0.12 });
      blockArrow(ctx, W * 0.2, H * 0.18, W * 0.335, H * 0.42, t, 16.6, U, { w: 18 });
      ctx.restore();
    }
  }
  const blink = (t, s) => { const p = (t * 0.37 + s * 0.29) % 1; return p > 0.97 ? 1 : 0; };

  function shockPart(t) {
    ctx.drawImage(camp, -W * 0.55, -H * 1.1, W * 2.6, H * 2.6);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, 0, W, H);
    // speed lines
    const r = rng(9);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4 * U;
    for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, r0 = H * (0.48 + r() * 0.1), r1 = H * 0.9; ctx.beginPath(); ctx.moveTo(W / 2 + Math.cos(a) * r0, H * 0.55 + Math.sin(a) * r0); ctx.lineTo(W / 2 + Math.cos(a) * r1, H * 0.55 + Math.sin(a) * r1); ctx.stroke(); }
    ctx.restore();
    const k = 1 + eout((t - 14.5) / 0.18) * 0.04;
    shockHead(ctx, W * 0.56, H * 0.6, H * 0.78 * k, t);
    ['WE\'RE', 'CROSSING?!'].forEach((ln, i) => otext(ctx, ln, W * 0.14, H * 0.3 + i * 90 * U, { font: F.title, size: 78 * U, scale: pop(t, 14.65 + i * 0.12), rot: -0.06, lw: 0.12 }));
  }

  // ---------------------------------------------------------------- battle board
  const blocks = (x0, y0, cols, rows, bw, bh, gx, gy) => { const o = []; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) o.push([x0 + c * (bw + gx), y0 + r * (bh + gy), bw, bh, c, r]); return o; };
  const RED = blocks(W * 0.3, H * 0.27, 3, 7, 38 * U, 52 * U, 16 * U, 10 * U);
  const WHT = blocks(W * 0.6, H * 0.22, 4, 8, 38 * U, 52 * U, 10 * U, 8 * U);
  function boardPart(t) {
    ctx.drawImage(board, 0, 0);
    emblem(ctx, 'caesar', W * 0.08, H * 0.09, 70 * U, { alpha: clamp((t - 20.8) / 0.2) });
    emblem(ctx, 'senate', W * 0.92, H * 0.09, 70 * U, { alpha: clamp((t - 20.8) / 0.2) });
    const ta = fade(t, 21.0, 22.9, 0.01, 0.3);
    if (ta > 0) {
      const k = pop(t, 21.0, 0.3);
      otext(ctx, 'BATTLE OF PHARSALUS', W / 2, H * 0.47, { font: F.title, size: 110 * U, scale: k, alpha: ta, lw: 0.11 });
      otext(ctx, '(48 BC)', W / 2, H * 0.47 + 78 * U, { font: F.title, size: 56 * U, scale: k, alpha: ta, lw: 0.12 });
    }
    // Caesar: solid red blocks
    const brk = clamp((t - 27.8) / 1.2);
    RED.forEach(([x, y, w, h, c, r], i) => {
      const k = pop(t, 22.4 + (c * 7 + r) * 0.012); if (k <= 0) return;
      ctx.save(); ctx.translate(x + w / 2 + ease(brk) * 40 * U, y + h / 2); ctx.scale(k, k);
      ctx.fillStyle = '#d4221a'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.lineWidth = 2.5 * U; ctx.strokeStyle = '#5a0f0b'; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
    });
    // Pompey: white blocks with an X; they break and fall back at the end
    WHT.forEach(([x, y, w, h, c, r], i) => {
      const k = pop(t, 22.8 + (c * 8 + r) * 0.01); if (k <= 0) return;
      const jx = brk > 0 ? (Math.sin(i * 12.9) * 26 + 90 * eout(brk)) * U * (0.4 + (i % 5) * 0.2) : 0, jy = brk > 0 ? Math.cos(i * 7.3) * 22 * U * brk : 0;
      ctx.save(); ctx.translate(x + w / 2 + jx, y + h / 2 + jy); ctx.rotate(brk * Math.sin(i * 3.1) * 0.5); ctx.scale(k, k);
      ctx.fillStyle = '#f7f4ea'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = '#3a3530'; ctx.lineWidth = 2.5 * U; ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.moveTo(w / 2, -h / 2); ctx.lineTo(-w / 2, h / 2); ctx.lineWidth = 1.8 * U; ctx.stroke(); ctx.restore();
    });
    const bracket = (x, y0, y1, side, label, t0) => {
      const k = clamp((t - t0) / 0.3) * clamp((28.0 - t) / 0.3); if (k <= 0) return;
      ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#6f6656'; ctx.lineWidth = 3 * U; const d = side * 14 * U;
      ctx.beginPath(); ctx.moveTo(x + d, y0); ctx.lineTo(x, y0); ctx.lineTo(x, y1); ctx.lineTo(x + d, y1); ctx.moveTo(x, (y0 + y1) / 2); ctx.lineTo(x - d * 1.2, (y0 + y1) / 2); ctx.stroke();
      otext(ctx, label, x - d * 1.6, (y0 + y1) / 2 + 16 * U, { font: F.hand, size: 52 * U, align: side > 0 ? 'right' : 'left', lw: 0.12, rot: -0.05 });
      ctx.restore();
    };
    bracket(W * 0.285, H * 0.26, H * 0.71, 1, '~22,000', 23.2);
    bracket(W * 0.6 + 4 * 48 * U + 6 * U, H * 0.21, H * 0.76, -1, '~45,000', 23.6);
    // Pompey's cavalry on his left wing (bottom): tiny horse icons that charge, then flee
    const chargeX = ease((t - 25.2) / 1.2) * -W * 0.17, fleeX = ease((t - 27.0) / 1.0) * W * 0.3;
    for (let i = 0; i < 7; i++) {
      const k = pop(t, 24.2 + i * 0.04); if (k <= 0) continue;
      const x = W * (0.62 + (i % 4) * 0.045) + chargeX + fleeX + (i > 3 ? 20 * U : 0), y = H * (0.83 + (i > 3 ? 0.06 : 0));
      ctx.save(); ctx.globalAlpha = clamp((28.6 - t) / 0.4); ctx.translate(x, y); ctx.scale(k, k); horse(ctx, 0, 0, 54 * U, t, { coat: '#9c8f86', mane: '#4a403a', flip: t < 27 }); ctx.restore();
    }
    if (t > 24.4 && t < 27.0) otext(ctx, typed('7,000 CAVALRY', t, 24.4, 26), W * 0.69 + chargeX + 10 * U, H * 0.955, { font: F.caps, size: 30 * U, lw: 0.12, alpha: clamp((27.0 - t) / 0.2) });
    blockArrow(ctx, W * 0.6, H * 0.735, W * 0.43, H * 0.735, t, 25.2, U, { w: 22, alpha: clamp((26.8 - t) / 0.3) });
    // Caesar's hidden fourth line
    for (let i = 0; i < 5; i++) {
      const k = pop(t, 25.9 + i * 0.05); if (k <= 0) continue;
      const x = W * 0.2 + i * 44 * U, y = H * 0.79;
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#d4221a'; ctx.fillRect(-16 * U, -22 * U, 32 * U, 44 * U); ctx.lineWidth = 2.5 * U; ctx.strokeStyle = '#5a0f0b'; ctx.strokeRect(-16 * U, -22 * U, 32 * U, 44 * U); ctx.restore();
    }
    if (t > 26.0 && t < 28.4) otext(ctx, typed('HIDDEN 4TH LINE', t, 26.0, 26), W * 0.19, H * 0.955, { font: F.caps, size: 30 * U, align: 'left', lw: 0.12, alpha: clamp((28.4 - t) / 0.2) });
    blockArrow(ctx, W * 0.28, H * 0.79, W * 0.46, H * 0.8, t, 26.6, U, { w: 22, alpha: clamp((28.2 - t) / 0.3) });
    const k = pop(t, 28.6, 0.3);
    if (k > 0) {
      otext(ctx, 'CAESAR WINS', W * 0.63, H * 0.9, { font: F.title, size: 110 * U, scale: k, rot: -0.03, lw: 0.11, fill: '#ffe066' });
      emblem(ctx, 'caesar', W * 0.4, H * 0.86, 80 * U * k);
    }
  }

  return {
    duration: DURATION, sfx, music: true, silence: 99,
    render(t) {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
      if (t < 9.0) mapPart(t);
      else if (t < 14.5) campPart(t);
      else if (t < 16.0) shockPart(t);
      else if (t < 20.6) campPart(t);
      else boardPart(t);
    },
  };
}

// ---------------------------------------------------------------- illustrated set: army camp on the river bank
function buildCamp(W, H, U) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const r = rng(3);
  const hz = H * 0.36;
  let g = x.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#8ccbec'); g.addColorStop(1, '#e2f2f4'); x.fillStyle = g; x.fillRect(0, 0, W, hz + 2);
  // clouds
  for (const [cx, cy, s] of [[0.2, 0.1, 1], [0.62, 0.07, 1.3], [0.86, 0.15, 0.8]]) { x.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(W * cx + i * 40 * U * s, H * cy + (i % 2) * 8 * U, 60 * U * s, 24 * U * s, 0, 0, Math.PI * 2); x.fill(); } }
  const ridge = (y0, amp, col, seed) => { const rr = rng(seed); x.beginPath(); x.moveTo(0, H); x.lineTo(0, y0); let y = y0; for (let i = 0; i <= 24; i++) { y = y0 - Math.abs(Math.sin(i * 0.7 + seed)) * amp - rr() * amp * 0.3; x.lineTo((W * i) / 24, y); } x.lineTo(W, H); x.closePath(); x.fillStyle = col; x.fill(); };
  ridge(hz + 4 * U, 70 * U, '#b7c2a8', 2); ridge(hz + 10 * U, 40 * U, '#9fae80', 5);
  // far bank fields
  x.fillStyle = '#93a85e'; x.fillRect(0, hz + 8 * U, W, H * 0.13);
  for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? 'rgba(200,190,110,0.35)' : 'rgba(90,120,50,0.25)'; x.fillRect(W * (i / 9), hz + 12 * U, W / 9, H * 0.12); }
  for (let i = 0; i < 14; i++) { const tx = W * r(), ty = hz + 18 * U + r() * 40 * U; x.fillStyle = '#5c7a3a'; x.beginPath(); x.arc(tx, ty, 16 * U, 0, Math.PI * 2); x.fill(); x.fillStyle = '#6e5236'; x.fillRect(tx - 2 * U, ty + 10 * U, 4 * U, 14 * U); }
  // river
  const ry0 = H * 0.485, ry1 = H * 0.565;
  x.beginPath(); x.moveTo(0, ry0); for (let i = 0; i <= 20; i++) x.lineTo((W * i) / 20, ry0 + Math.sin(i * 0.9) * 6 * U); for (let i = 20; i >= 0; i--) x.lineTo((W * i) / 20, ry1 + Math.sin(i * 0.7 + 1) * 8 * U); x.closePath();
  g = x.createLinearGradient(0, ry0, 0, ry1); g.addColorStop(0, '#4fa8dc'); g.addColorStop(1, '#2f86c4'); x.fillStyle = g; x.fill(); x.lineWidth = 3 * U; x.strokeStyle = '#3f5a2a'; x.stroke();
  x.strokeStyle = 'rgba(255,255,255,0.6)'; x.lineWidth = 2.5 * U; for (let i = 0; i < 18; i++) { const sx = W * r(), sy = ry0 + 10 * U + r() * (ry1 - ry0 - 20 * U); x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 40 * U, sy); x.stroke(); }
  // near ground with light texture
  g = x.createLinearGradient(0, ry1, 0, H); g.addColorStop(0, '#b7a466'); g.addColorStop(1, '#cdb882'); x.fillStyle = g;
  x.beginPath(); x.moveTo(0, H); for (let i = 20; i >= 0; i--) x.lineTo((W * i) / 20, ry1 + Math.sin(i * 0.7 + 1) * 8 * U); x.lineTo(W, H); x.closePath(); x.fill();
  for (let i = 0; i < 2600; i++) { const px = W * r(), py = ry1 + 10 * U + r() * (H - ry1); x.fillStyle = r() > 0.5 ? 'rgba(120,95,50,0.12)' : 'rgba(255,250,220,0.12)'; x.fillRect(px, py, (2 + r() * 5) * U, (1 + r() * 2) * U); }
  for (let i = 0; i < 40; i++) { const px = W * r(), py = ry1 + 20 * U + r() * (H - ry1 - 30 * U); x.strokeStyle = 'rgba(110,130,60,0.7)'; x.lineWidth = 2 * U; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(px + k * 4 * U, py); x.lineTo(px + k * 6 * U, py - (8 + r() * 6) * U); x.stroke(); } }
  // stockade on the left
  for (let i = 0; i < 9; i++) {
    const lx = i * 30 * U, top = H * (0.26 + (i % 2) * 0.012), bot = H * 0.66;
    x.fillStyle = i % 2 ? '#7d5634' : '#8a6038'; x.beginPath(); x.moveTo(lx, bot); x.lineTo(lx, top + 18 * U); x.lineTo(lx + 15 * U, top); x.lineTo(lx + 30 * U, top + 18 * U); x.lineTo(lx + 30 * U, bot); x.closePath(); x.fill(); x.lineWidth = 2 * U; x.strokeStyle = '#3a2614'; x.stroke();
    x.strokeStyle = 'rgba(0,0,0,0.18)'; x.beginPath(); x.moveTo(lx + 8 * U, top + 30 * U); x.lineTo(lx + 9 * U, bot - 10 * U); x.stroke();
  }
  x.fillStyle = '#5a3a1e'; x.fillRect(0, H * 0.4, 270 * U, 10 * U); x.fillRect(0, H * 0.56, 270 * U, 10 * U);
  // tents
  const tent = (tx, ty, s) => {
    x.save(); x.translate(tx, ty); x.scale(s, s);
    x.beginPath(); x.moveTo(-120 * U, 0); x.lineTo(0, -150 * U); x.lineTo(120 * U, 0); x.closePath(); x.fillStyle = '#e8dcc0'; x.fill(); x.lineWidth = 2.5 * U; x.strokeStyle = '#5a4a32'; x.stroke();
    x.beginPath(); x.moveTo(0, -150 * U); x.lineTo(120 * U, 0); x.lineTo(60 * U, 0); x.closePath(); x.fillStyle = '#cbbd9c'; x.fill(); x.stroke();
    x.beginPath(); x.moveTo(-18 * U, 0); x.lineTo(0, -70 * U); x.lineTo(18 * U, 0); x.closePath(); x.fillStyle = '#6a5a40'; x.fill();
    x.strokeStyle = '#5a4a32'; x.beginPath(); x.moveTo(0, -150 * U); x.lineTo(0, -170 * U); x.stroke();
    x.restore();
  };
  tent(W * 0.56, H * 0.62, 0.9); tent(W * 0.73, H * 0.6, 0.75); tent(W * 0.93, H * 0.63, 1.0);
  // barrel + standard with a red banner
  x.fillStyle = '#8a5a32'; x.beginPath(); x.ellipse(W * 0.11, H * 0.68, 26 * U, 36 * U, 0, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#3a2614'; x.lineWidth = 2 * U; x.stroke();
  x.fillStyle = '#3a2614'; x.fillRect(W * 0.11 - 26 * U, H * 0.66, 52 * U, 4 * U); x.fillRect(W * 0.11 - 26 * U, H * 0.7, 52 * U, 4 * U);
  x.fillStyle = '#5a3a1e'; x.fillRect(W * 0.51 + 25 * U, H * 0.42, 6 * U, H * 0.24);
  { const bx = W * 0.51, by = H * 0.44;
  x.fillStyle = '#b3221b'; x.fillRect(bx, by, 56 * U, 70 * U); x.strokeStyle = '#4a0f0b'; x.strokeRect(bx, by, 56 * U, 70 * U);
  x.fillStyle = '#e8b93a'; x.font = `400 ${30 * U}px "Lilita One"`; x.textAlign = 'center'; x.fillText('XIII', bx + 28 * U, by + 46 * U);
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(bx + i * 14 * U, by + 70 * U); x.lineTo(bx + i * 14 * U + 7 * U, by + 84 * U); x.lineTo(bx + i * 14 * U + 14 * U, by + 70 * U); x.fillStyle = '#b3221b'; x.fill(); } }
  return c;
}

// ---------------------------------------------------------------- khaki battle board
function buildBoard(W, H, U) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const r = rng(11);
  x.fillStyle = '#ded2a2'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const gx = W * r(), gy = H * r(), g = x.createRadialGradient(gx, gy, 0, gx, gy, 300 * U); g.addColorStop(0, 'rgba(190,175,120,0.25)'); g.addColorStop(1, 'rgba(190,175,120,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  // low hills top-right: soft darker khaki mounds with two contour rings
  for (const [hx, hy, hr] of [[0.86, 0.12, 200], [0.97, 0.3, 150], [0.72, 0.04, 130]]) {
    const cx = W * hx, cy = H * hy, R = hr * U;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, 'rgba(168,150,98,0.55)'); g.addColorStop(1, 'rgba(168,150,98,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.fill();
    x.strokeStyle = 'rgba(130,112,70,0.35)'; x.lineWidth = 2 * U;
    for (const k of [0.4, 0.68]) { x.beginPath(); x.ellipse(cx, cy, R * k * 1.2, R * k * 0.8, 0.2, 0, Math.PI * 2); x.stroke(); }
  }
  for (let i = 0; i < 1800; i++) { x.fillStyle = r() > 0.5 ? 'rgba(120,100,60,0.08)' : 'rgba(255,255,240,0.1)'; x.fillRect(W * r(), H * r(), (2 + r() * 4) * U, 2 * U); }
  // river along the left edge
  x.beginPath(); x.moveTo(W * 0.06, 0); x.bezierCurveTo(W * 0.14, H * 0.3, W * 0.02, H * 0.55, W * 0.1, H * 1.0);
  x.strokeStyle = '#5a7fd8'; x.lineWidth = 16 * U; x.lineCap = 'round'; x.stroke(); x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 4 * U; x.stroke();
  // a pale road
  x.beginPath(); x.moveTo(W * 0.45, 0); x.bezierCurveTo(W * 0.5, H * 0.1, W * 0.7, H * 0.08, W, H * 0.16); x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 5 * U; x.stroke();
  return c;
}
