// Illustrated 2.5D "sets" (the reference's non-map format: actors on a background, slow push, depth of field).
// Each set = a cached background (drawn once, far layers blurred) + optional per-frame animated layer.
import { rand, clamp, lerp } from './core.js';

function lin(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function rad(ctx, x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function glow(ctx, x, y, r, color, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.fillStyle = rad(ctx, x, y, 0, r, [[0, color], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function grain(ctx, W, H, a = 0.06, seed = 1) {
  const img = ctx.getImageData(0, 0, W, H), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (rand(i * 0.731 + seed) - 0.5) * 255 * a; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  ctx.putImageData(img, 0, 0);
}
function blurLayer(W, H, px, draw) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); draw(x);
  if (!px) return c;
  const o = document.createElement('canvas'); o.width = W; o.height = H; const y = o.getContext('2d'); y.filter = `blur(${px}px)`; y.drawImage(c, 0, 0); return o;
}
function planks(ctx, x0, y0, x1, y1, color, line, n = 9, vertical = false) {
  ctx.fillStyle = color; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = line; ctx.lineWidth = 2;
  for (let i = 1; i < n; i++) { ctx.beginPath(); if (vertical) { const x = lerp(x0, x1, i / n); ctx.moveTo(x, y0); ctx.lineTo(x, y1); } else { const y = lerp(y0, y1, i / n); ctx.moveTo(x0, y); ctx.lineTo(x1, y); } ctx.stroke(); }
  for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.08; ctx.fillStyle = '#000'; ctx.fillRect(lerp(x0, x1, rand(i)), lerp(y0, y1, rand(i + 9)), 30 + rand(i + 3) * 80, 2); }
  ctx.globalAlpha = 1;
}
function floorPersp(ctx, W, H, yH, c0, c1, lines = '#0002', n = 14) {
  ctx.fillStyle = lin(ctx, 0, yH, 0, H, [[0, c0], [1, c1]]); ctx.fillRect(0, yH, W, H - yH);
  ctx.strokeStyle = lines; ctx.lineWidth = 2;
  for (let i = -n; i <= n; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * W * 0.03, yH); ctx.lineTo(W / 2 + i * W * 0.16, H); ctx.stroke(); }
  for (let k = 1; k < 8; k++) { const y = yH + (H - yH) * Math.pow(k / 8, 1.8); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}
function windowFrame(ctx, x, y, w, h, sky0, sky1, frame = '#e8e2d2') {
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, sky0], [1, sky1]]); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = frame; ctx.lineWidth = Math.max(6, w * 0.05); ctx.strokeRect(x, y, w, h);
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.45); ctx.lineTo(x + w, y + h * 0.45); ctx.stroke();
}
function sovietFlag(ctx, x, y, w) {
  ctx.fillStyle = '#5a4630'; ctx.fillRect(x - 4, y, 8, w * 1.6);
  ctx.fillStyle = '#c62424'; ctx.beginPath(); ctx.moveTo(x + 4, y + 6); ctx.quadraticCurveTo(x + w * 0.5, y + w * 0.1, x + w, y + 10); ctx.lineTo(x + w * 0.95, y + w * 0.62); ctx.quadraticCurveTo(x + w * 0.5, y + w * 0.7, x + 4, y + w * 0.62); ctx.fill();
  ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(x + w * 0.2, y + w * 0.17, w * 0.04, 0, Math.PI * 2); ctx.fill();
}
function house(ctx, x, y, w, h, wall, roof, lit = true, broken = false) {
  ctx.fillStyle = wall; ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = roof; ctx.fillRect(x - w * 0.04, y - h - h * 0.12, w * 1.08, h * 0.14);
  for (let i = 0; i < 3; i++) {
    const wx = x + w * (0.12 + i * 0.3), wy = y - h * 0.68, ww = w * 0.18, wh = h * 0.32;
    ctx.fillStyle = broken ? (i % 2 ? '#1b1b1b' : '#2a2a2a') : lit ? '#f3d58a' : '#5c7891';
    ctx.fillRect(wx, wy, ww, wh); ctx.strokeStyle = '#3b6fa0'; ctx.lineWidth = 3; ctx.strokeRect(wx, wy, ww, wh);
    if (broken && i !== 1) { ctx.strokeStyle = '#777'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + ww, wy + wh); ctx.stroke(); }
  }
  ctx.fillStyle = '#5a4030'; ctx.fillRect(x + w * 0.42, y - h * 0.3, w * 0.14, h * 0.3);
}

const BUILD = {
  railNight(ctx, W, H, far) {
    if (far) {
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#08122a'], [0.6, '#1e2f52'], [1, '#2f3c58']]); ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 220; i++) { ctx.globalAlpha = 0.4 + rand(i) * 0.6; ctx.fillStyle = '#fff'; ctx.fillRect(rand(i * 3) * W, rand(i * 7) * H * 0.55, 1.5, 1.5); }
      ctx.globalAlpha = 1; glow(ctx, W * 0.78, H * 0.18, H * 0.25, 'rgba(200,215,255,0.35)'); ctx.fillStyle = '#eef2ff'; ctx.beginPath(); ctx.arc(W * 0.78, H * 0.18, H * 0.05, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#18223a'; ctx.beginPath(); ctx.moveTo(0, H * 0.62); for (let x = 0; x <= W; x += W / 24) ctx.lineTo(x, H * (0.56 + Math.sin(x * 0.006) * 0.03 + rand(x) * 0.015)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    } else {
      ctx.fillStyle = lin(ctx, 0, H * 0.62, 0, H, [[0, '#2a3326'], [1, '#141a14']]); ctx.fillRect(0, H * 0.62, W, H * 0.38);
      ctx.fillStyle = '#3d362e'; ctx.fillRect(0, H * 0.8, W, H * 0.2);
      ctx.fillStyle = '#5b4a3a'; for (let x = 0; x < W; x += 34) ctx.fillRect(x, H * 0.815, 20, H * 0.02);
      ctx.fillStyle = '#9aa0a6'; ctx.fillRect(0, H * 0.81, W, 4); ctx.fillRect(0, H * 0.835, W, 4);
    }
  },
  wagonIn(ctx, W, H, far) {
    if (!far) return;
    planks(ctx, 0, 0, W, H * 0.72, '#5d4430', '#3c2a1c', 11, true);
    ctx.fillStyle = '#2b1f16'; ctx.fillRect(0, 0, W, H * 0.07); for (let i = 0; i < 6; i++) ctx.fillRect(i * W / 5 - 20, 0, 40, H * 0.72);
    floorPersp(ctx, W, H, H * 0.72, '#4a3626', '#2a1d14', '#0004');
    glow(ctx, W * 0.5, H * 0.12, H * 0.55, 'rgba(255,190,110,0.5)');
    ctx.fillStyle = '#222'; ctx.fillRect(W * 0.5 - 3, 0, 6, H * 0.1); ctx.fillStyle = '#ffd88a'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.12, H * 0.025, 0, Math.PI * 2); ctx.fill();
  },
  office(ctx, W, H, far) {
    if (!far) { ctx.fillStyle = lin(ctx, 0, H * 0.78, 0, H, [[0, '#6b4528'], [1, '#3e2716']]); ctx.fillRect(0, H * 0.78, W, H * 0.22); ctx.fillStyle = '#7a5232'; ctx.fillRect(0, H * 0.78, W, H * 0.025); return; }
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#3f4c46'], [1, '#56645c']]); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#4a3423'; ctx.fillRect(0, H * 0.55, W, H * 0.45); ctx.fillStyle = '#5a412c'; ctx.fillRect(0, H * 0.55, W, H * 0.02);
    windowFrame(ctx, W * 0.66, H * 0.12, W * 0.2, H * 0.34, '#0e1a36', '#24406e');
    // wall map of the Aral region (stylised)
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(W * 0.12, H * 0.1, W * 0.36, H * 0.36); ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 8; ctx.strokeRect(W * 0.12, H * 0.1, W * 0.36, H * 0.36);
    ctx.fillStyle = '#6fa3b5'; ctx.beginPath(); ctx.ellipse(W * 0.3, H * 0.28, W * 0.08, H * 0.12, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d6bb84'; ctx.beginPath(); ctx.ellipse(W * 0.295, H * 0.3, W * 0.012, H * 0.025, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c62424'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W * 0.295, H * 0.3, W * 0.025, 0, Math.PI * 2); ctx.stroke();
    sovietFlag(ctx, W * 0.9, H * 0.1, W * 0.08);
    glow(ctx, W * 0.8, H * 0.62, H * 0.35, 'rgba(255,200,120,0.35)');
  },
  lab(ctx, W, H, far) {
    if (!far) { ctx.fillStyle = lin(ctx, 0, H * 0.74, 0, H, [[0, '#b9c2c4'], [1, '#7f898c']]); ctx.fillRect(0, H * 0.74, W, H * 0.26); ctx.fillStyle = '#d7dee0'; ctx.fillRect(0, H * 0.74, W, H * 0.02); return; }
    ctx.fillStyle = '#cfe0da'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#b3c7c0'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const sy of [0.22, 0.4]) { ctx.fillStyle = '#7d6a55'; ctx.fillRect(W * 0.05, H * sy, W * 0.4, 10); for (let i = 0; i < 9; i++) { const x = W * 0.07 + i * W * 0.042, c = ['#59b36a', '#e0b23a', '#c94a4a', '#4a8fd1'][i % 4]; ctx.fillStyle = '#e9f1f2'; ctx.fillRect(x, H * sy - 46, 22, 46); ctx.fillStyle = c; ctx.fillRect(x + 2, H * sy - 24, 18, 22); } }
    windowFrame(ctx, W * 0.6, H * 0.1, W * 0.22, H * 0.3, '#8fc2e0', '#d9eef7');
    ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.moveTo(W * 0.88, H * 0.18); ctx.lineTo(W * 0.94, H * 0.3); ctx.lineTo(W * 0.82, H * 0.3); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1b1b1b'; ctx.font = `900 ${H * 0.06}px Montserrat`; ctx.textAlign = 'center'; ctx.fillText('!', W * 0.88, H * 0.29);
    ctx.fillStyle = '#9aa4a7'; ctx.fillRect(0, H * 0.58, W, H * 0.16); ctx.fillStyle = '#c5ccce'; ctx.fillRect(0, H * 0.58, W, H * 0.015);
    glow(ctx, W * 0.5, 0, H * 0.6, 'rgba(255,255,240,0.35)');
  },
  desert(ctx, W, H, far) {
    if (far) {
      ctx.fillStyle = lin(ctx, 0, 0, 0, H * 0.6, [[0, '#7fb3db'], [1, '#e7dcc0']]); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#d8c8a0'; ctx.beginPath(); ctx.moveTo(0, H * 0.58); for (let x = 0; x <= W; x += W / 20) ctx.lineTo(x, H * (0.55 + Math.sin(x * 0.01) * 0.02)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
      for (let i = 0; i < 5; i++) { const x = W * (0.55 + i * 0.07); ctx.fillStyle = '#b9b2a2'; ctx.fillRect(x, H * 0.5, W * 0.05, H * 0.06); ctx.fillStyle = '#8a3b2e'; ctx.fillRect(x - 3, H * 0.49, W * 0.05 + 6, H * 0.015); }
    } else {
      ctx.fillStyle = lin(ctx, 0, H * 0.58, 0, H, [[0, '#d9c49a'], [1, '#b99a68']]); ctx.fillRect(0, H * 0.6, W, H * 0.4);
      ctx.strokeStyle = 'rgba(120,90,50,0.25)'; ctx.lineWidth = 2; for (let i = 0; i < 30; i++) { const y = H * (0.62 + rand(i) * 0.36); ctx.beginPath(); ctx.moveTo(rand(i + 4) * W, y); ctx.lineTo(rand(i + 4) * W + 80 + rand(i) * 120, y + 2); ctx.stroke(); }
      for (let i = 0; i < 9; i++) { const x = W * (0.04 + i * 0.12), y = H * 0.66; ctx.fillStyle = '#6b5a44'; ctx.fillRect(x, y - H * 0.08, 6, H * 0.08); }
      ctx.strokeStyle = '#7a6a54'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, H * 0.6); ctx.lineTo(W, H * 0.6); ctx.moveTo(0, H * 0.62); ctx.lineTo(W, H * 0.62); ctx.stroke();
    }
  },
  deck(ctx, W, H, far) {
    if (far) {
      ctx.fillStyle = lin(ctx, 0, 0, 0, H * 0.5, [[0, '#86b9de'], [1, '#e6f0f2']]); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = lin(ctx, 0, H * 0.48, 0, H, [[0, '#3b8a9b'], [1, '#1b5566']]); ctx.fillRect(0, H * 0.48, W, H * 0.52);
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2; for (let i = 0; i < 50; i++) { const y = H * (0.5 + rand(i) * 0.3), x = rand(i + 2) * W; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + rand(i) * 40, y); ctx.stroke(); }
      ctx.fillStyle = '#c9b07a'; ctx.beginPath(); ctx.ellipse(W * 0.8, H * 0.485, W * 0.06, H * 0.012, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(W * (0.1 + i * 0.2), H * (0.12 + rand(i) * 0.12), W * 0.07, H * 0.03, 0, 0, Math.PI * 2); ctx.fill(); }
    } else {
      ctx.fillStyle = '#b07d4e'; ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
      ctx.strokeStyle = '#7d5533'; ctx.lineWidth = 3; for (let i = -10; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * W * 0.05, H * 0.72); ctx.lineTo(W / 2 + i * W * 0.14, H); ctx.stroke(); }
      ctx.fillStyle = '#f1efe8'; ctx.fillRect(0, H * 0.6, W, 8); ctx.fillRect(0, H * 0.66, W, 6); for (let x = 20; x < W; x += W / 12) ctx.fillRect(x, H * 0.6, 8, H * 0.12);
      ctx.fillStyle = '#e9e6df'; ctx.fillRect(W * 0.04, 0, W * 0.03, H * 0.72); ctx.strokeStyle = '#6b5a44'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W * 0.055, 0); ctx.lineTo(W * 0.3, H * 0.6); ctx.stroke();
    }
  },
  street(ctx, W, H, far, o = {}) {
    if (far) {
      ctx.fillStyle = lin(ctx, 0, 0, 0, H * 0.6, o.night ? [[0, '#0d1730'], [1, '#2a3a5a']] : [[0, '#8dbbe0'], [1, '#e9e3d0']]); ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) house(ctx, W * (0.02 + i * 0.165), H * 0.62, W * 0.14, H * (0.2 + rand(i) * 0.05), o.ghost ? '#c9bfae' : ['#e8dcc4', '#dfe7e3', '#efe2c9'][i % 3], o.ghost ? '#6a6a6a' : '#7e8f9c', !o.ghost && !!o.night, !!o.ghost);
      ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { const x = W * (0.12 + i * 0.27); ctx.beginPath(); ctx.moveTo(x, H * 0.62); ctx.lineTo(x, H * 0.25); ctx.stroke(); }
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, H * 0.28); ctx.quadraticCurveTo(W * 0.25, H * 0.33, W * 0.39, H * 0.27); ctx.quadraticCurveTo(W * 0.52, H * 0.33, W * 0.66, H * 0.27); ctx.quadraticCurveTo(W * 0.8, H * 0.33, W, H * 0.28); ctx.stroke();
    } else {
      ctx.fillStyle = lin(ctx, 0, H * 0.62, 0, H, o.night ? [[0, '#4a4438'], [1, '#2a2620']] : [[0, '#cbb68c'], [1, '#a48a5e']]); ctx.fillRect(0, H * 0.62, W, H * 0.38);
      if (o.ghost) { ctx.fillStyle = 'rgba(220,200,160,0.8)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(W * (0.1 + i * 0.17), H * 0.63, W * 0.08, H * 0.02, 0, 0, Math.PI * 2); ctx.fill(); } }
    }
  },
  clinic(ctx, W, H, far) {
    if (!far) { ctx.fillStyle = lin(ctx, 0, H * 0.72, 0, H, [[0, '#c9c3b6'], [1, '#9b9486']]); ctx.fillRect(0, H * 0.72, W, H * 0.28); return; }
    ctx.fillStyle = '#e4ecea'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#9cc4bd'; ctx.fillRect(0, H * 0.46, W, H * 0.28);
    windowFrame(ctx, W * 0.08, H * 0.1, W * 0.18, H * 0.28, '#9cc9e6', '#e4f1f8');
    ctx.fillStyle = '#d5d9d8'; ctx.fillRect(W * 0.72, H * 0.2, W * 0.16, H * 0.5); ctx.strokeStyle = '#9aa1a3'; ctx.lineWidth = 3; ctx.strokeRect(W * 0.72, H * 0.2, W * 0.16, H * 0.5); ctx.beginPath(); ctx.moveTo(W * 0.8, H * 0.2); ctx.lineTo(W * 0.8, H * 0.7); ctx.stroke();
  },
  warehouse(ctx, W, H, far) {
    if (!far) { floorPersp(ctx, W, H, H * 0.72, '#7b7a74', '#4a4944', '#0003', 10); return; }
    ctx.fillStyle = '#8a4b38'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#6b3829'; ctx.lineWidth = 2; for (let y = 0; y < H; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); for (let x = (y / 22) % 2 ? 0 : 30; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke(); } }
    for (let i = 0; i < 4; i++) windowFrame(ctx, W * (0.1 + i * 0.22), H * 0.08, W * 0.12, H * 0.2, '#6f8ea8', '#b5c9d6', '#3a3a3a');
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.moveTo(W * (0.1 + i * 0.22), H * 0.28); ctx.lineTo(W * (0.22 + i * 0.22), H * 0.28); ctx.lineTo(W * (0.3 + i * 0.22), H * 0.72); ctx.lineTo(W * (0.14 + i * 0.22), H * 0.72); ctx.fill(); ctx.restore(); }
  },
  space(ctx, W, H, far) {
    if (!far) return;
    ctx.fillStyle = '#03050c'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 300; i++) { ctx.globalAlpha = 0.3 + rand(i) * 0.7; ctx.fillStyle = '#fff'; ctx.fillRect(rand(i * 5) * W, rand(i * 11) * H, 1.4, 1.4); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = rad(ctx, W * 0.5, H * 2.3, H * 1.4, H * 1.75, [[0, '#2f6fa8'], [0.92, '#7fb9e0'], [1, 'rgba(120,190,255,0)']]); ctx.beginPath(); ctx.arc(W * 0.5, H * 2.3, H * 1.75, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(W * (0.1 + rand(i) * 0.8), H * (0.72 + rand(i + 1) * 0.2), W * 0.05, H * 0.01, rand(i) - 0.5, 0, Math.PI * 2); ctx.fill(); }
  },
  pitNight(ctx, W, H, far) {
    if (far) {
      ctx.fillStyle = lin(ctx, 0, 0, 0, H * 0.6, [[0, '#060b1a'], [1, '#1c2742']]); ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 150; i++) { ctx.globalAlpha = rand(i) * 0.8; ctx.fillStyle = '#fff'; ctx.fillRect(rand(i * 3) * W, rand(i * 7) * H * 0.5, 1.4, 1.4); }
      ctx.globalAlpha = 1; ctx.fillStyle = '#2a2a2e'; ctx.fillRect(0, H * 0.56, W, H * 0.44);
    } else {
      ctx.fillStyle = lin(ctx, 0, H * 0.56, 0, H, [[0, '#4d4232'], [1, '#2b241a']]); ctx.fillRect(0, H * 0.58, W, H * 0.42);
      for (const x of [0.12, 0.88]) { ctx.fillStyle = '#3a3a3a'; ctx.fillRect(W * x - 4, H * 0.2, 8, H * 0.4); ctx.fillStyle = '#ffe9a8'; ctx.fillRect(W * x - 22, H * 0.18, 44, 16); ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.moveTo(W * x - 20, H * 0.2); ctx.lineTo(W * x + 20, H * 0.2); ctx.lineTo(W * (x < 0.5 ? x + 0.32 : x - 0.02), H); ctx.lineTo(W * (x < 0.5 ? x + 0.02 : x - 0.32), H); ctx.fill(); ctx.restore(); }
    }
  },
  usOffice(ctx, W, H, far) {
    if (!far) { ctx.fillStyle = lin(ctx, 0, H * 0.78, 0, H, [[0, '#5a3b22'], [1, '#33200f']]); ctx.fillRect(0, H * 0.78, W, H * 0.22); return; }
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#d9d0bd'], [1, '#c4b9a2']]); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6b4a2e'; ctx.fillRect(0, H * 0.6, W, H * 0.4);
    windowFrame(ctx, W * 0.6, H * 0.1, W * 0.26, H * 0.36, '#9cc9e6', '#e4f1f8', '#f3efe6');
    ctx.fillStyle = '#5a4630'; ctx.fillRect(W * 0.12, H * 0.12, 8, H * 0.5);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#b22234'; ctx.fillRect(W * 0.12 + 8, H * 0.13 + i * H * 0.03, W * 0.12, H * 0.03); }
    ctx.fillStyle = '#3c3b6e'; ctx.fillRect(W * 0.12 + 8, H * 0.13, W * 0.05, H * 0.12);
  },
};

const cache = new Map();
export function getSet(name, W, H, opts = {}) {
  const key = name + JSON.stringify(opts) + W;
  if (cache.has(key)) return cache.get(key);
  const SW = Math.round(W * 1.14), SH = Math.round(H * 1.14);
  const far = blurLayer(SW, SH, Math.round(H * 0.004), (x) => { BUILD[name](x, SW, SH, true, opts); });
  const near = blurLayer(SW, SH, 0, (x) => { BUILD[name](x, SW, SH, false, opts); });
  const g = far.getContext('2d'); g.drawImage(near, 0, 0); grain(g, SW, SH, 0.05);
  const set = { img: far, SW, SH };
  cache.set(key, set);
  return set;
}
// draw a set with a slow push (s: 0..1 over the shot) and horizontal drift
export function drawSet(ctx, W, H, name, u, { push = 0.06, pan = 0.02, opts = {} } = {}) {
  const s = getSet(name, W, H, opts);
  const k = 1 + push * u, dx = (s.SW - W) / 2 + pan * W * (u - 0.5);
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(s.img, -dx, -(s.SH - H) / 2);
  ctx.restore();
  // vignette
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
