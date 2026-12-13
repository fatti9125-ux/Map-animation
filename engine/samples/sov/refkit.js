// Reference-style kit for the Soviet episode (matched to a political-atlas history explainer the user picked):
// - bold italic Montserrat country labels with a small flat flag above
// - white name boxes (black bold italic caps) under diamond portrait tokens; white place boxes (black upright) under icons
// - big rounded portrait card top-right with an italic name
// - bottom-centre date pill (near-black, thin gold rim, yellow Montserrat)
// - black number boxes (white Montserrat), round question coins (dark brown, gold rim), dark-brown item cards
// - the pack's own text cards (dates, counters, labels, Q&A) redrawn crisply from their SVG text in Montserrat
import { clamp, lerp, ease, BOX } from '../../src/atlas.js';

export const RC = { black: 'rgba(14,14,16,0.94)', gold: '#c9a052', yellow: '#f5c84a', white: '#ffffff', brown: '#2b211b', ink: '#111' };
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const FONT = (w, px, it = true) => `${it ? 'italic ' : ''}${w} ${px}px Montserrat`;

/** flat flag with a thin light rim and soft shadow (no pole), centred at x,y; h = height in px */
export function flag(c, img, x, y, h, a = 1, U = 1) {
  if (!img || a <= 0) return;
  const w = h * img.width / img.height;
  c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 8 * U; c.shadowOffsetY = 2 * U;
  c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2 - 2 * U, y - h / 2 - 2 * U, w + 4 * U, h + 4 * U); c.shadowColor = 'transparent';
  c.drawImage(img, x - w / 2, y - h / 2, w, h); c.restore();
  BOX('el', x - w / 2, y - h / 2, x + w / 2, y + h / 2, a, 'flag');
}

/** country / region label: Montserrat 900 italic caps, white, dark soft shadow; optional flag above */
export function label(c, text, x, y, { size = 54, a = 1, U = 1, flagImg = null, color = '#fff', track = 0.02, faint = false } = {}) {
  if (a <= 0) return;
  c.save(); c.globalAlpha = a * (faint ? 0.55 : 1); c.font = FONT(900, size * U); c.letterSpacing = `${size * track * U}px`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = size * 0.28 * U; c.shadowOffsetY = size * 0.05 * U;
  c.fillStyle = color; c.fillText(text, x, y); c.restore();
  const tw = (c.font = FONT(900, size * U), c.measureText(text).width);
  BOX('text', x - tw / 2, y - size * 0.45 * U, x + tw / 2, y + size * 0.45 * U, a, text);
  if (flagImg) flag(c, flagImg, x, y - size * 0.95 * U, size * 0.62 * U, a, U);
}

/** white box with black text; italic=true for people (name tags), false for places. Anchored top-centre at x,y. */
export function nameBox(c, text, x, y, { size = 26, a = 1, U = 1, italic = true, anchor = 'top' } = {}) {
  if (a <= 0 || !text) return [0, 0];
  c.save(); c.globalAlpha = a; c.font = FONT(italic ? 900 : 800, size * U, italic); c.letterSpacing = `${size * 0.02 * U}px`;
  const w = c.measureText(text).width + size * 0.8 * U, h = size * 1.45 * U, x0 = x - w / 2, y0 = anchor === 'top' ? y : anchor === 'mid' ? y - h / 2 : y - h;
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 8 * U; c.shadowOffsetY = 2 * U;
  c.fillStyle = '#fff'; c.fillRect(x0, y0, w, h); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(20,20,20,0.85)'; c.lineWidth = 1.6 * U; c.strokeRect(x0, y0, w, h);
  c.fillStyle = RC.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y0 + h / 2 + size * 0.04 * U);
  c.restore(); BOX('text', x0, y0, x0 + w, y0 + h, a, text);
  return [w, h];
}

/** black number box, white Montserrat 800 (e.g. "≈ 330,000"); optional small caption in yellow underneath */
export function numBox(c, text, x, y, { size = 44, a = 1, U = 1, caption = '', align = 'center', reveal = 1 } = {}) {
  if (a <= 0) return;
  c.save(); c.globalAlpha = a; c.font = FONT(800, size * U, false);
  const tw = c.measureText(text).width, w = tw + size * 0.7 * U, h = size * 1.35 * U, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 10 * U; c.fillStyle = RC.black; c.fillRect(x0, y - h / 2, w, h); c.shadowColor = 'transparent';
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.save(); c.beginPath(); c.rect(x0, y - h / 2, w * clamp(reveal * 1.4), h); c.clip(); c.fillText(text, x0 + w / 2, y + size * 0.04 * U); c.restore();
  let y1 = y + h / 2;
  if (caption) { c.font = FONT(800, size * 0.42 * U, false); const cw = c.measureText(caption).width + 16 * U, ch = size * 0.62 * U;
    c.fillStyle = RC.black; c.fillRect(x0 + w / 2 - cw / 2, y1, cw, ch); c.fillStyle = RC.yellow; c.fillText(caption, x0 + w / 2, y1 + ch / 2 + 1 * U); y1 += ch; }
  c.restore(); BOX('text', x0, y - h / 2, x0 + w, y1, a, text);
}

/** bottom-centre date / season pill */
export function datePill(c, W, H, text, a, U) {
  if (a <= 0 || !text) return;
  c.save(); c.globalAlpha = a; c.font = FONT(800, 40 * U, false); c.letterSpacing = `${1 * U}px`;
  const w = c.measureText(text).width + 56 * U, h = 60 * U, x0 = W / 2 - w / 2, y0 = H - 36 * U - h;
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 16 * U; c.shadowOffsetY = 4 * U;
  rr(c, x0, y0, w, h, h / 2); c.fillStyle = 'rgba(16,16,18,0.95)'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = RC.gold; c.lineWidth = 2.2 * U; c.stroke();
  c.fillStyle = RC.yellow; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, y0 + h / 2 + 2 * U);
  c.restore(); BOX('text', x0, y0, x0 + w, y0 + h, a, 'DATE ' + text);
}

/** round coin: dark brown disc, gold rim; draws an image (cover) or a gold glyph ('?') */
export function coin(c, x, y, r, { img = null, text = '?', a = 1, U = 1, scale = 1, lit = 1 } = {}) {
  if (a <= 0 || scale <= 0) return;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(scale, scale);
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 14 * U; c.shadowOffsetY = 4 * U;
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fillStyle = '#2a1d14'; c.fill(); c.shadowColor = 'transparent';
  const g = c.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r); g.addColorStop(0, '#4a3524'); g.addColorStop(1, '#1d140d');
  c.beginPath(); c.arc(0, 0, r * 0.86, 0, Math.PI * 2); c.fillStyle = g; c.fill();
  if (img) { c.save(); c.beginPath(); c.arc(0, 0, r * 0.84, 0, Math.PI * 2); c.clip(); const s = r * 1.68 / Math.min(img.width, img.height); c.drawImage(img, -img.width * s / 2, -img.height * s * 0.38, img.width * s, img.height * s); c.restore(); }
  else { c.font = FONT(900, r * 1.05, false); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = lit ? '#f2c14e' : 'rgba(242,193,78,0.45)'; c.fillText(text, 0, r * 0.06); }
  c.lineWidth = r * 0.1; c.strokeStyle = '#d6aa4f'; c.beginPath(); c.arc(0, 0, r * 0.93, 0, Math.PI * 2); c.stroke();
  c.restore(); BOX('el', x - r * scale, y - r * scale, x + r * scale, y + r * scale, a * (scale > 0.7 ? 1 : 0), 'coin');
}

/** dark-brown rounded item card holding a few cutouts side by side (like the reference's "book + flute" card) */
export function itemCard(c, x, y, h, imgs, { a = 1, U = 1, scale = 1 } = {}) {
  if (a <= 0 || scale <= 0) return;
  const pad = h * 0.12, ih = h - pad * 2, ws = imgs.map((im) => (im ? ih * im.width / im.height : 0)), w = ws.reduce((s, v) => s + v, 0) + pad * (imgs.length + 1);
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(scale, scale);
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 18 * U; c.shadowOffsetY = 5 * U;
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#3d2f25'); g.addColorStop(1, '#221a14');
  rr(c, -w / 2, -h / 2, w, h, 14 * U); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(240,220,180,0.55)'; c.lineWidth = 2 * U; c.stroke();
  let cx = -w / 2 + pad; imgs.forEach((im, i) => { if (im) c.drawImage(im, cx, -ih / 2, ws[i], ih); cx += ws[i] + pad; });
  c.restore(); BOX('el', x - w / 2 * scale, y - h / 2 * scale, x + w / 2 * scale, y + h / 2 * scale, a * (scale > 0.7 ? 1 : 0), 'item card');
}

/** portrait source: painted bust cutout (transparent) or archival photo; focus = [fx, fy, zoom] of the face */
function drawFace(c, src, w, h, focus) {
  const [fx, fy, z] = focus || [0.5, 0.3, 1];
  const s = Math.max(w / src.width, h / src.height) * z, dw = src.width * s, dh = src.height * s;
  c.drawImage(src, clamp(w / 2 - fx * dw, w - dw, 0) - w / 2, clamp(h * 0.42 - fy * dh, h - dh, 0) - h / 2, dw, dh);
}

/** diamond token with a portrait inside and a name box below. s = half-diagonal (px). */
export function diamond(c, src, x, y, s, { name = '', a = 1, U = 1, scale = 1, focus = null, rim = '#1c2a3a', bg = ['#3f6aa8', '#1d3358'] } = {}) {
  if (a <= 0 || scale <= 0) return;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(scale, scale);
  const path = (k = 1) => { c.beginPath(); c.moveTo(0, -s * k); c.lineTo(s * k, 0); c.lineTo(0, s * k); c.lineTo(-s * k, 0); c.closePath(); };
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 14 * U; c.shadowOffsetY = 4 * U;
  path(); c.fillStyle = rim; c.fill(); c.shadowColor = 'transparent';
  path(0.9); const g = c.createLinearGradient(0, -s, 0, s); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); c.fillStyle = g; c.fill();
  c.save(); path(0.9); c.clip(); if (src) drawFace(c, src, s * 1.8, s * 1.8, focus); c.restore();
  path(0.9); c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = Math.max(2 * U, s * 0.035); c.stroke();
  c.restore();
  BOX('el', x - s * scale, y - s * scale, x + s * scale, y + s * scale, a * (scale > 0.7 ? 1 : 0), 'diamond ' + name);
  if (name) nameBox(c, name, x, y + s * scale * 0.94, { size: Math.max(20, s * 0.25 / U), a: a * clamp((scale - 0.6) / 0.4), U });
}

/** big portrait card (top-right by default): rounded, thin light rim, italic name bottom-left, small caption under it */
export function bigCard(c, W, src, name, { a = 1, U = 1, focus = null, sub = '', x = null, y = 40, w = 330, h = 420, bg = ['#41628f', '#172338'] } = {}) {
  if (a <= 0) return;
  const ww = w * U, hh = h * U, X = x ?? W - 40 * U - ww, Y = y * U + (1 - a) * 16 * U;
  c.save(); c.globalAlpha = a;
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 26 * U; c.shadowOffsetY = 8 * U;
  rr(c, X, Y, ww, hh, 14 * U); const g = c.createLinearGradient(0, Y, 0, Y + hh); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(c, X, Y, ww, hh, 14 * U); c.clip(); c.translate(X + ww / 2, Y + hh / 2); if (src) drawFace(c, src, ww, hh, focus); c.setTransform(1, 0, 0, 1, 0, 0);
  const sh = c.createLinearGradient(0, Y + hh * 0.6, 0, Y + hh); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.82)'); c.fillStyle = sh; c.fillRect(X, Y, ww, hh); c.restore();
  rr(c, X, Y, ww, hh, 14 * U); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2 * U; c.stroke();
  let fs = 31 * U; c.font = FONT(900, fs); const nw = c.measureText(name).width; if (nw > ww - 36 * U) { fs *= (ww - 36 * U) / nw; c.font = FONT(900, fs); } c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = '#fff';
  c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 8 * U; c.fillText(name, X + 20 * U, Y + hh - (sub ? 46 : 22) * U);
  if (sub) { c.font = FONT(800, 19 * U, false); c.fillStyle = RC.yellow; c.fillText(sub, X + 20 * U, Y + hh - 20 * U); }
  c.restore(); BOX('el', X, Y, X + ww, Y + hh, a, 'card ' + name);
}

/** a pack text card redrawn from its SVG text: dark panel, gold rim + bar, Montserrat; width w (px at 1080p), centred */
export function packCard(c, card, x, y, w, { a = 1, U = 1, scale = 1, reveal = 1 } = {}) {
  if (!card || a <= 0 || scale <= 0) return;
  const k = (w * U) / card.w;
  // fit: shrink each line until it fits the panel (pack PNGs clip; we never do)
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(scale, scale);
  const W = card.w * k, H = card.h * k;
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 18 * U; c.shadowOffsetY = 5 * U;
  rr(c, -W / 2, -H / 2, W, H, Math.min(22 * k, H * 0.2)); c.fillStyle = 'rgba(16,24,28,0.96)'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = RC.gold; c.lineWidth = Math.max(2 * U, 3.5 * k); c.stroke();
  const numbered = card.texts.some((t) => t.anchor === 'middle' && t.x < card.w * 0.25);
  const left = card.bar ? 52 * k : 26 * k;
  if (card.bar && !numbered) { c.fillStyle = '#e0bd83'; rr(c, -W / 2 + 22 * k, -H / 2 + H * 0.2, 8 * k, H * 0.6, 4 * k); c.fill(); }
  c.textBaseline = 'alphabetic';
  card.texts.forEach((t) => {
    const big = t.size >= 60 || card.texts.length === 1;
    let px = t.size * k * (big ? 0.92 : 0.95); c.font = FONT(big ? 900 : 800, px, false);
    const room = t.anchor === 'middle' ? W - left - 26 * k : W - (t.x * k - 0) - 26 * k;
    let tw = c.measureText(t.text).width; if (tw > room) { px *= room / tw; c.font = FONT(big ? 900 : 800, px, false); tw = c.measureText(t.text).width; }
    const num = t.anchor === 'middle' && t.x < card.w * 0.25;
    let tx = t.x * k - W / 2; if (t.anchor === 'middle' && !num) tx = (-W / 2 + left + W / 2 - 26 * k) / 2; if (t.x * k < left && !num) tx = -W / 2 + left;
    if (num) { c.save(); c.beginPath(); c.arc(tx, (t.y - t.size * 0.36) * k - H / 2, t.size * 0.95 * k, 0, Math.PI * 2); c.strokeStyle = RC.gold; c.lineWidth = Math.max(1.5 * U, 3 * k); c.stroke(); c.restore(); }
    c.textAlign = t.anchor === 'middle' ? 'center' : 'left';
    c.fillStyle = t.fill.toLowerCase() === '#f0e7d7' ? '#fbf3e4' : t.fill;
    c.save(); c.beginPath(); c.rect(-W / 2, -H / 2, W * clamp(reveal * 1.3), H); c.clip(); c.fillText(t.text, tx, t.y * k - H / 2); c.restore();
  });
  c.restore(); BOX('text', x - W / 2 * scale, y - H / 2 * scale, x + W / 2 * scale, y + H / 2 * scale, a * (scale > 0.7 ? 1 : 0), 'card ' + card.texts[0].text);
}

/** soldier block formation (reference battle maps): rows x cols of a cutout, flag above */
export function formation(c, img, x, y, h, rows, cols, { a = 1, U = 1, flip = false, t = 0, march = 0, flagImg = null, scale = 1, tint = null } = {}) {
  if (!img || a <= 0 || scale <= 0) return;
  const w = h * img.width / img.height, gx = w * 0.62, gy = h * 0.34;
  const W = gx * (cols - 1) + w, Hh = gy * (rows - 1) + h;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(scale, scale);
  if (tint) { const g = c.createRadialGradient(0, -Hh * 0.4, 4, 0, -Hh * 0.4, W * 0.75); g.addColorStop(0, tint); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-W, -Hh * 1.4, W * 2, Hh * 1.8); }
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const bob = march ? Math.abs(Math.sin(t * 7 + r * 1.3 + k * 0.9)) * h * 0.035 : 0;
    const px = -W / 2 + k * gx + (r % 2) * gx * 0.3, py = -Hh + r * gy + h - bob;
    c.save(); c.translate(px + w / 2, py); if (flip) c.scale(-1, 1);
    c.globalAlpha = a * 0.35; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, bob, w * 0.4, h * 0.05, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = a;
    c.drawImage(img, -w / 2, -h, w, h); c.restore();
  }
  c.restore();
  BOX('el', x - W / 2 * scale, y - Hh * scale, x + W / 2 * scale, y, a * (scale > 0.7 ? 1 : 0), 'formation');
  if (flagImg) flag(c, flagImg, x, y - Hh * scale - 30 * U, 34 * U, a, U);
}

/** isometric-style landmark icon with a white place box under it */
export function place(c, img, x, y, h, name, { a = 1, U = 1, scale = 1, size = 26 } = {}) {
  if (a <= 0 || scale <= 0) return;
  if (img) { const w = h * img.width / img.height; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(scale, scale);
    c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 14 * U; c.shadowOffsetY = 5 * U; c.drawImage(img, -w / 2, -h, w, h); c.restore();
    BOX('el', x - w / 2 * scale, y - h * scale, x + w / 2 * scale, y, a * (scale > 0.7 ? 1 : 0), 'place ' + name); }
  if (name) nameBox(c, name, x, y + 6 * U, { size, a: a * clamp((scale - 0.6) / 0.4), U, italic: false });
}

export { lerp, ease, clamp };
