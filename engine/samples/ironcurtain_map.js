// Iron Curtain, first 2 min: the cartoon-atlas MAP beats. Times come from the ink film's voice timeline
// (films/IronCurtain/data/timeline.json), so the renders drop straight into its 'MAP …' placeholder shots.
// A 36.4-66.3 Berlin -> the whole curtain -> 28 years / 5,000 -> 1989 night · B 69.6-90.2 three questions -> layers/escapes -> Fulton 1946
// C 94.4-117.5 Stettin-Trieste -> West blue / East red -> the six countries -> a divided continent. Outside these ranges: navy.
import { NAVY, FAC, clamp, ease, eout, pop, fade, otext, F, typed, loadMap, camAt, drawMap, toScreen, zoomBlur, cityPin, yearTiles, blockArrow, rng } from '../src/cartoon.js';

export const DURATION = 129.3;
const INK = '#1c1714', RED = '#d42a2a', EAST = '#b63a28', USSR = '#8e2420', WEST = '#3c60cb';

// ---------------------------------------------------------------- small original flags (simplified)
export function flag(c, code, x, y, h) {
  const w = h * 1.5; c.save(); c.translate(x - w / 2, y - h / 2);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(h * .06, h * .08, w, h);
  const bands = (cols, vert) => cols.forEach((col, i) => { c.fillStyle = col; vert ? c.fillRect(i * w / cols.length, 0, w / cols.length + .5, h) : c.fillRect(0, i * h / cols.length, w, h / cols.length + .5); });
  if (code === 'su') { c.fillStyle = '#c4211e'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c230'; star(c, w * .18, h * .2, h * .1, h * .04); c.lineWidth = h * .06; c.strokeStyle = '#f2c230'; c.beginPath(); c.arc(w * .19, h * .46, h * .12, Math.PI * .1, Math.PI * 1.1); c.stroke(); c.beginPath(); c.moveTo(w * .12, h * .36); c.lineTo(w * .28, h * .58); c.stroke(); }
  else if (code === 'gdr' || code === 'frg') { bands(['#211c1e', '#c0282d', '#e8bb42']); if (code === 'gdr') { c.fillStyle = '#c0282d'; c.strokeStyle = '#e8bb42'; c.lineWidth = h * .05; c.beginPath(); c.arc(w / 2, h / 2, h * .2, 0, 7); c.fill(); c.stroke(); } }
  else if (code === 'at') bands(['#c8303a', '#f2ece0', '#c8303a']);
  else if (code === 'jp') { c.fillStyle = '#f6f2ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8202e'; c.beginPath(); c.arc(w / 2, h / 2, h * .3, 0, 7); c.fill(); }
  else if (code === 'fi') { c.fillStyle = '#f6f2ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f4a96'; c.fillRect(w * .28, 0, w * .16, h); c.fillRect(0, h * .37, w, h * .26); }
  else if (code === 'gr') { for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#f6f2ea' : '#2a5ea8'; c.fillRect(0, i * h / 9, w, h / 9 + .5); } c.fillStyle = '#2a5ea8'; c.fillRect(0, 0, w * .37, h * .555); c.fillStyle = '#f6f2ea'; c.fillRect(w * .148, 0, w * .074, h * .555); c.fillRect(0, h * .222, w * .37, h * .111); }
  else if (code === 'pl') bands(['#f2ece0', '#d0283a']);
  else if (code === 'cs') { bands(['#f2ece0', '#d0283a']); c.fillStyle = '#1f4a96'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .48, h / 2); c.lineTo(0, h); c.fill(); }
  else if (code === 'hu') bands(['#c8303a', '#f2ece0', '#3f8a4a']);
  else if (code === 'ro') bands(['#1f3f96', '#f2cc2a', '#c8283a'], 1);
  else if (code === 'bg') bands(['#f2ece0', '#2a8a5a', '#c8283a']);
  else if (code === 'fr') bands(['#26448e', '#f2ece0', '#d0283a'], 1);
  else if (code === 'it') bands(['#2a8a4a', '#f2ece0', '#d0283a'], 1);
  else if (code === 'uk') { c.fillStyle = '#243c7a'; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); for (const [lw, col] of [[h * .22, '#f2ece0'], [h * .09, '#c0282d']]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h); c.moveTo(w, 0); c.lineTo(0, h); c.stroke(); } c.fillStyle = '#f2ece0'; c.fillRect(w * .42, 0, w * .16, h); c.fillRect(0, h * .38, w, h * .24); c.fillStyle = '#c0282d'; c.fillRect(w * .455, 0, w * .09, h); c.fillRect(0, h * .43, w, h * .14); c.restore(); }
  else if (code === 'us') { for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 ? '#f2ece0' : '#b8262c'; c.fillRect(0, i * h / 13, w, h / 13 + .5); } c.fillStyle = '#26386e'; c.fillRect(0, 0, w * .42, h * .54); c.fillStyle = '#f2ece0'; for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(w * (.05 + q * .08), h * (.08 + r * .13), h * .025, 0, 7); c.fill(); } }
  c.lineWidth = Math.max(1, h * .05); c.strokeStyle = INK; c.strokeRect(0, 0, w, h); c.restore();
}
function star(c, x, y, R, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); }
/** flag tile(s) + condensed caps name: the "flag at every faction mention" */
export function ftag(c, codes, name, x, y, t, t0, U, { size = 34, side = 'r', alpha = 1 } = {}) {
  const k = pop(t, t0); if (k <= 0 || alpha <= 0) return; const h = size * 1.0 * U, w = h * 1.5, gap = 6 * U;
  c.save(); c.globalAlpha *= alpha; c.translate(x, y); c.scale(k, k);
  const tot = codes.length * w + (codes.length - 1) * gap, x0 = side === 'r' ? 0 : -tot;
  codes.forEach((cd, i) => flag(c, cd, x0 + w / 2 + i * (w + gap), 0, h));
  if (name) otext(c, name, side === 'r' ? tot + 10 * U : -tot - 10 * U, size * .36 * U, { font: F.caps, size: size * U, align: side === 'r' ? 'left' : 'right', lw: .13, shadow: .3 });
  c.restore();
}
// white disc badge with a dark pictogram
export function badge(c, kind, x, y, r, t, t0, { x2 = 0 } = {}) {
  const k = pop(t, t0); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(r * .08, r * .12, r, 0, 7); c.fill();
  c.fillStyle = '#f6f2e6'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.lineWidth = r * .1; c.strokeStyle = INK; c.stroke();
  c.strokeStyle = INK; c.fillStyle = INK; c.lineWidth = r * .1; c.lineCap = c.lineJoin = 'round';
  const L = (pts) => { c.beginPath(); c.moveTo(pts[0] * r, pts[1] * r); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i] * r, pts[i + 1] * r); c.stroke(); };
  if (kind === 'fence') { for (const px of [-.5, 0, .5]) L([px, -.5, px, .5]); L([-.6, -.3, .6, -.3]); L([-.6, .05, .6, .05]); L([-.6, .4, .6, .4]); for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * .22 * r, -.62 * r, .07 * r, 0, 7); c.fill(); } }
  else if (kind === 'mine') { c.beginPath(); c.ellipse(0, .2 * r, .5 * r, .22 * r, 0, 0, 7); c.fill(); c.fillRect(-.12 * r, -.2 * r, .24 * r, .3 * r); L([-.4, -.5, -.18, -.28]); L([.4, -.5, .18, -.28]); L([0, -.62, 0, -.34]); }
  else if (kind === 'tower') { L([-.25, .6, -.15, -.1]); L([.25, .6, .15, -.1]); L([-.2, .25, .2, .25]); c.fillRect(-.4 * r, -.45 * r, .8 * r, .38 * r); c.fillStyle = '#f6f2e6'; c.fillRect(-.28 * r, -.38 * r, .56 * r, .18 * r); c.fillStyle = INK; c.beginPath(); c.moveTo(-.5 * r, -.45 * r); c.lineTo(0, -.68 * r); c.lineTo(.5 * r, -.45 * r); c.fill(); }
  else if (kind === 'guard') { c.beginPath(); c.arc(0, -.32 * r, .17 * r, 0, 7); c.fill(); c.beginPath(); c.arc(0, -.4 * r, .22 * r, Math.PI, 0); c.fill(); c.fillRect(-.24 * r, -.12 * r, .48 * r, .62 * r); L([.3, -.1, .55, -.55]); L([.24, .05, .42, -.3]); }
  else if (kind === 'tank') { c.fillRect(-.55 * r, 0, 1.1 * r, .3 * r); c.fillRect(-.3 * r, -.25 * r, .6 * r, .27 * r); L([.25, -.13, .7, -.22]); for (const px of [-.4, -.13, .13, .4]) { c.beginPath(); c.arc(px * r, .38 * r, .1 * r, 0, 7); c.fill(); } }
  else if (kind === 'fist') { c.fillRect(-.22 * r, -.1 * r, .44 * r, .62 * r); c.beginPath(); c.roundRect(-.32 * r, -.5 * r, .64 * r, .46 * r, .1 * r); c.fill(); }
  else if (kind === 'tunnel') { c.setLineDash([.15 * r, .1 * r]); L([-.6, -.1, -.3, .35, .3, .35, .6, -.1]); c.setLineDash([]); L([-.7, -.2, .7, -.2]); }
  else if (kind === 'balloon') { c.beginPath(); c.arc(0, -.2 * r, .38 * r, 0, 7); c.fill(); L([-.28, .05, -.1, .4]); L([.28, .05, .1, .4]); c.fillRect(-.14 * r, .38 * r, .28 * r, .18 * r); }
  else if (kind === 'car') { c.beginPath(); c.roundRect(-.6 * r, -.05 * r, 1.2 * r, .32 * r, .08 * r); c.fill(); c.beginPath(); c.roundRect(-.32 * r, -.32 * r, .64 * r, .3 * r, .08 * r); c.fill(); for (const px of [-.35, .35]) { c.fillStyle = '#f6f2e6'; c.beginPath(); c.arc(px * r, .3 * r, .14 * r, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(px * r, .3 * r, .09 * r, 0, 7); c.fill(); } }
  else if (kind === 'mic') { c.beginPath(); c.roundRect(-.16 * r, -.6 * r, .32 * r, .6 * r, .16 * r); c.fill(); c.beginPath(); c.arc(0, -.15 * r, .3 * r, 0, Math.PI); c.stroke(); L([0, .15, 0, .45]); L([-.25, .45, .25, .45]); }
  if (x2 > 0) { c.strokeStyle = RED; c.lineWidth = r * .2 * x2; const e = eout(x2); L([-.7, -.7, -.7 + 1.4 * e, -.7 + 1.4 * e]); if (x2 > .5) L([.7, -.7, .7 - 1.4 * eout(x2 * 2 - 1), -.7 + 1.4 * eout(x2 * 2 - 1)]); }
  c.restore();
}
// a small white pictogram person (map token)
export function token(c, x, y, s, col = '#f6f2e6') { c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(0, s * .05, s * .32, s * .1, 0, 0, 7); c.fill(); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = s * .08; c.beginPath(); c.arc(0, -s * .78, s * .2, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-s * .22, -s * .55, s * .44, s * .55, s * .16); c.fill(); c.stroke(); c.restore(); }
// a small Soviet soldier token: olive coat, steel helmet with a red star, rifle on the shoulder
export function soldier(c, x, y, s) { c.save(); c.translate(x, y); c.lineWidth = s * .07; c.strokeStyle = INK;
  c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(0, s * .05, s * .3, s * .09, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(s * .2, -s * .45); c.lineTo(s * .38, -s * 1.05); c.stroke();
  c.fillStyle = '#5e6b3a'; c.beginPath(); c.roundRect(-s * .22, -s * .58, s * .44, s * .58, s * .14); c.fill(); c.stroke();
  c.fillStyle = '#f0c8a8'; c.beginPath(); c.arc(0, -s * .74, s * .17, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#4c5a30'; c.beginPath(); c.arc(0, -s * .8, s * .2, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#d8261c'; star(c, 0, -s * .87, s * .07, s * .03); c.restore(); }
// dark slate card with a numbered gold ring (question cards; not paper)
export function qcard(c, n, text, x, y, w, t, t0, U, alpha = 1) {
  const k = pop(t, t0, .32); if (k <= 0 || alpha <= 0) return; const h = 92 * U;
  c.save(); c.globalAlpha *= alpha; c.translate(x, y); c.scale(k, k);
  c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.roundRect(-w / 2 + 6 * U, -h / 2 + 8 * U, w, h, 14 * U); c.fill();
  c.fillStyle = '#28243a'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 14 * U); c.fill(); c.lineWidth = 3 * U; c.strokeStyle = '#d9b65a'; c.stroke();
  c.fillStyle = '#d9b65a'; c.beginPath(); c.arc(-w / 2 + 52 * U, 0, 30 * U, 0, 7); c.fill();
  otext(c, String(n), -w / 2 + 52 * U, 15 * U, { font: F.title, size: 44 * U, fill: '#28243a', stroke: '#28243a', lw: 0, shadow: 0 });
  otext(c, text, -w / 2 + 100 * U, 14 * U, { font: F.caps, size: 40 * U, align: 'left', lw: .1, shadow: .2 });
  c.restore();
}

export async function create(canvas, W, H, opt = {}) {
  const ctx = canvas.getContext('2d');
  const U = H / 1080, S0 = W / 1920;
  const [M, MA, TL] = await Promise.all([loadMap('../data/cartoon/ironcurtain'), loadMap('../data/cartoon/atlantic'), fetch(opt.timeline || '../films/IronCurtain/data/timeline.json').then(r => r.json())]);
  // ---- word times (same rules as the ink film's at(): first match, punctuation ignored)
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), WS = TL.words.map(w => norm(w.w));
  const at = (ph, off = 0) => { const p = ph.split(/\s+/).map(norm); for (let i = 0; i < WS.length; i++) if (p.every((q, j) => WS[i + j] === q)) return TL.words[i].t0 + off; throw new Error('no phrase: ' + ph); };
  const T = {
    A0: at('That wire is the start', -.24), wall: at('Berlin Wall'), small: at('just one small part'), bigger: at('much bigger'), cuts: at('A border that cuts'), baltic: at('Baltic Sea'), med: at('Mediterranean'),
    fences: at('Fences'), mines: at('mines'), towers: at('watchtowers'), guards: at('guards with orders'), title: at('The Iron Curtain'), y28: at('In 28 years'), over: at('get over the Berlin', -1.6),
    night: at('Then in a single night'), y89: at('1989'), tens: at('tens of thousands'), war: at('Not because of a war'), rev: at('not because of a revolution'), A1: at('because of one confused', -.25),
    B0: at('So why was', -.34), q2: at('How did some'), q3: at('And how did it fall'), go: at('Lets go through'), layer: at('Every layer'), way: at('every way'), speech: at('It starts with'),
    d1946: at('On the 5th'), ww2: at('less than a year'), B1: at('Winston Churchill gives', -.25),
    C0: at('from Stettin', -.2), trieste: at('to Trieste'), curtain: at('an Iron Curtain has come'), across: at('across Europe'), westE: at('Western Europe', -1.2), other: at('Western Europe', 1.1),
    soviet: at('Soviet army'), one: at('One by one'), moscow: at('loyal to Moscow'), first: at('At first'), phrase: at('just a phrase'), divided: at('a way of describing'), C1: at('But within a few years', -.25) };
  const P = (lon, lat) => M.ll(lon, lat), PA = (lon, lat) => MA.ll(lon, lat);
  const pxd = 256 * 128 / 360;                      // plate px per degree of longitude at z7
  const S = span => W / (span * pxd);
  const sWide = S(46);
  const V = { berlin: [...P(12.0, 51.6), S(13)], europe: [...P(15.5, 48.3), S(46)], europe2: [...P(16.5, 48.6), S(44)], berlin2: [...P(13.6, 52.0), S(11)], line: [...P(17.5, 47.8), S(34)], central: [...P(16.2, 49.4), S(20)] };
  const k = (t, v) => [t, ...v];
  const KEYS_A = [k(T.A0, V.berlin), k(T.bigger - .05, [V.berlin[0], V.berlin[1], V.berlin[2] * 1.06]), k(T.bigger + .75, V.europe), k(T.y28 + 1.0, [V.europe[0], V.europe[1], V.europe[2] * 1.05]), k(T.y28 + 2.0, V.berlin2), k(T.A1, [V.berlin2[0], V.berlin2[1], V.berlin2[2] * 1.07])];
  const KEYS_B = [k(T.B0, V.europe2), k(T.go, [V.europe2[0], V.europe2[1], V.europe2[2] * 1.04]), k(T.go + 1.3, V.line), k(T.speech - .1, [V.line[0], V.line[1], V.line[2] * 1.05])];
  const SA = W / (128 * 256 * 32 / 360 / 128 * 128) ; // unused helper guard
  const pxa = 256 * 32 / 360, VA = { atl: [...PA(-38, 44), W / (125 * pxa)], fulton: [...PA(-62, 43), W / (82 * pxa)] };
  const KEYS_F = [k(T.speech, VA.atl), k(T.d1946 + .2, [VA.atl[0], VA.atl[1], VA.atl[2] * 1.03]), k(T.d1946 + 1.4, VA.fulton), k(T.B1, [VA.fulton[0], VA.fulton[1], VA.fulton[2] * 1.06])];
  const KEYS_C = [k(T.C0, [...P(14.2, 49.4), S(31)]), k(T.across + .9, [...P(14.2, 49.4), S(31) * 1.05]), k(T.westE - .1, [...P(16, 48.6), S(40)]), k(T.one - .2, [...P(16, 48.6), S(40) * 1.04]), k(T.one + .9, [...P(19.5, 48.6), S(30)]), k(T.moscow - .1, [...P(19.5, 48.6), S(30) * 1.03]), k(T.moscow + .9, [...P(23, 50), S(44)]), k(T.divided, [...P(23, 50), S(44) * 1.04]), k(T.divided + 1, [...P(17, 49), S(46)]), k(T.C1, [...P(17, 49), S(46) * 1.03])];
  const LINE = M.meta.lines.curtain[0];        // [[x, y, lat], ...] south -> north
  const ARC = [0]; for (let i = 1; i < LINE.length; i++) ARC.push(ARC[i - 1] + Math.hypot(LINE[i][0] - LINE[i - 1][0], LINE[i][1] - LINE[i - 1][1]));
  /** screen point on the curtain at fraction f from the north end */
  const onLine = (cam, f) => { const L = ARC[ARC.length - 1] * (1 - f); let i = ARC.findIndex(a => a >= L); i = Math.max(0, i); return toScreen(cam, W, H, LINE[i]); };

  const sfx = [];
  const S_ = (t, n, ...a) => sfx.push([+Math.max(0, t).toFixed(2), n, ...a]);
  S_(T.A0 + .2, 'pop'); S_(T.wall, 'draw'); S_(T.bigger - .05, 'whoosh', .8, .9); S_(T.cuts, 'draw'); S_(T.cuts + 1.6, 'draw'); S_(T.baltic, 'pop'); S_(T.med, 'pop');
  for (const q of [T.fences, T.mines, T.towers, T.guards]) S_(q, 'pop'); S_(T.title, 'stamp'); S_(T.y28, 'tick'); S_(T.y28 + 1.0, 'slide'); S_(T.over, 'patter'); S_(T.over + 1.5, 'type');
  S_(T.night, 'drop'); S_(T.y89, 'tick'); S_(T.tens, 'patter'); S_(T.tens + 1, 'patter'); S_(T.war, 'pop'); S_(T.war + .5, 'scratch'); S_(T.rev, 'pop'); S_(T.rev + .5, 'scratch');
  S_(T.B0, 'pop'); for (let i = 0; i < 4; i++) S_(T.B0 + 1.15 + i * .42, 'pop'); S_(T.q2, 'pop'); S_(T.q3, 'pop'); S_(T.go, 'slide'); for (let i = 0; i < 3; i++) S_(T.layer + .1 + i * .35, 'pop'); for (let i = 0; i < 3; i++) S_(T.way + .1 + i * .4, 'pop');
  S_(T.speech, 'wipe'); S_(T.speech + .3, 'pop'); S_(T.d1946, 'tick'); S_(T.d1946 + 1.4, 'slide'); S_(T.ww2, 'type'); S_(T.ww2 + 1.2, 'pop');
  S_(T.C0 + .2, 'pop'); S_(T.trieste, 'pop'); S_(T.curtain, 'draw'); S_(T.across, 'type'); S_(T.westE, 'slide'); S_(T.westE + .3, 'patter'); S_(T.other, 'patter'); S_(T.soviet, 'pop'); S_(T.soviet + .3, 'rumble');
  for (let i = 0; i < 6; i++) S_(T.one + .2 + i * .42, 'pop'); S_(T.moscow, 'draw'); S_(T.phrase, 'type'); S_(T.divided, 'slide'); S_(T.divided + .8, 'pop');

  // ---- the curtain line, revealed north -> south down to latitude 'lat'
  function curtainLine(cam, frac, { w = 1.6, glow = 1, dash = 0 } = {}) {
    const lw = 4.2 * U * Math.min(1.5, Math.pow(cam.s / sWide, 0.7)) * w, pts = [];
    const n = ARC.length - 1, stop = ARC[n] * (1 - clamp(frac));
    for (let i = n; i >= 0; i--) { pts.push(toScreen(cam, W, H, LINE[i])); if (ARC[i] < stop) break; }
    if (pts.length < 2) return; ctx.save(); ctx.lineJoin = ctx.lineCap = 'round';
    const path = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); };
    if (dash) ctx.setLineDash([lw * 2.2, lw * 1.6]);
    path(); ctx.strokeStyle = 'rgba(10,4,20,.55)'; ctx.lineWidth = lw * 2.4; ctx.stroke();
    if (glow) { ctx.shadowColor = '#ff3a2a'; ctx.shadowBlur = 18 * U * glow; }
    path(); ctx.strokeStyle = RED; ctx.lineWidth = lw; ctx.stroke(); ctx.shadowBlur = 0;
    path(); ctx.strokeStyle = 'rgba(255,220,200,.7)'; ctx.lineWidth = lw * .3; ctx.stroke(); ctx.restore();
  }
  let t = 0;
  const fillsCold = (a = 1) => [{ layer: 'west', color: WEST, alpha: a }, { layer: 'east', color: EAST, alpha: a }, { layer: 'ussr', color: USSR, alpha: a }];

  function partA() {
    const cam = camAt(KEYS_A, t), sp = (lo, la) => toScreen(cam, W, H, P(lo, la));
    drawMap(ctx, M, cam, W, H, U, { sWide, fills: fillsCold() });
    const nightA = clamp((t - T.night) / .6);
    if (nightA > 0) { ctx.fillStyle = `rgba(6,6,30,${.28 * nightA})`; ctx.fillRect(0, 0, W, H); }
    const near = cam.s > S(15);
    if (t > T.cuts) curtainLine(cam, eout((t - T.cuts) / 4.2), { w: near ? 1.7 : (t > T.title ? 3.2 : 2.5), glow: t > T.title ? 1.6 : 1 });
    zoomBlur(ctx, canvas, W, H, cam.v * .9);
    const moving = cam.v > .15;
    const B = sp(13.4, 52.52);
    if (near && !moving) {
      // the ring around West Berlin (the wall) and the Berlin pin
      const ringR = Math.max(30 * U, .5 * pxd * cam.s), ra = eout((t - T.wall) / .7);
      if (ra > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(10,4,20,.6)'; ctx.lineWidth = 11 * U; ctx.beginPath(); ctx.arc(B[0] - 6 * U, B[1], ringR, -Math.PI / 2, -Math.PI / 2 + ra * 2 * Math.PI); ctx.stroke(); ctx.strokeStyle = RED; ctx.lineWidth = 6 * U; ctx.shadowColor = '#ff3a2a'; ctx.shadowBlur = 14 * U; ctx.stroke(); ctx.restore(); }
      cityPin(ctx, B[0], B[1], 'Berlin', t, T.A0 + .2, U, { size: 50, side: 'ur' });
      if (t < T.y28) {
        ftag(ctx, ['gdr'], 'EAST GERMANY', ...sp(13.2, 50.9), t, T.A0 + .6, U, { size: 40 });
        ftag(ctx, ['frg'], 'WEST GERMANY', ...sp(8.2, 51.4), t, T.A0 + 1.0, U, { size: 40, side: 'l' });
        const kk = pop(t, T.wall + .2); if (kk > 0) otext(ctx, 'THE BERLIN WALL', B[0], B[1] + 120 * U, { font: F.title, size: 64 * U, scale: kk, rot: -.03, lw: .12, fill: '#ffe066' });
        if (t > T.small) { const pz = .5 + .5 * Math.sin((t - T.small) * 6); ctx.save(); ctx.globalAlpha = .6 * pz; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.arc(B[0] - 6 * U, B[1], ringR * (1.5 + .4 * pz), 0, 7); ctx.stroke(); ctx.restore(); otext(ctx, '(JUST ONE SMALL PART)', B[0], B[1] - 115 * U, { font: F.caps, size: 30 * U, alpha: fade(t, T.small + .2, null), lw: .14 }); }
      } else {
        // 28 years: people tokens hop over the ring one at a time; then in 1989 they stream through
        const sx = B[0] - 6 * U;
        const hop = (i, t0, d) => { const q = clamp((t - t0) / d); if (q <= 0 || q >= 1) return; const a = -2.4 + i * .7, r0 = ringR * 2.2, r1 = ringR * .1; const x = sx + Math.cos(a) * lerp(r0, r1, q), y = B[1] + Math.sin(a) * lerp(r0, r1, q) * .7 - Math.sin(Math.PI * q) * 50 * U; token(ctx, x, y, 44 * U); };
        if (t < T.night) for (let i = 0; i < 7; i++) hop(i, T.over + i * .45, 1.1);
        if (t > T.tens) { const r = rng(7); for (let i = 0; i < 70; i++) { const d0 = r() * 2.2, a = (r() - .5) * 2.6 + Math.PI, sp2 = .5 + r() * .5, q = ((t - T.tens - d0) * sp2) % 1.8 / 1.8; if (t - T.tens - d0 < 0) continue; const R0 = ringR * (2.8 - 2.8 * q); token(ctx, sx + Math.cos(a) * R0 + (r() - .5) * 30 * U, B[1] + Math.sin(a) * R0 * .6 + (r() - .5) * 30 * U, 26 * U); } }
        const cnt = Math.round(5000 * eout((t - T.over) / 2.2));
        if (t > T.over && t < T.night + .3) { otext(ctx, `~${cnt.toLocaleString('en-US')}`, W * .77, H * .2, { font: F.title, size: 120 * U, fill: '#ffe066', lw: .1, alpha: fade(t, T.over, T.night + .3, .2, .3) }); otext(ctx, 'OVER THE WALL IN 28 YEARS', W * .77, H * .2 + 62 * U, { font: F.caps, size: 40 * U, lw: .14, alpha: fade(t, T.over, T.night + .3, .2, .3) });
          const ba = fade(t, T.over + .4, T.night + .3, .2, .3), bw = 440 * U, bx = W * .77 - bw / 2, by = H * .2 + 100 * U, pr = eout((t - T.over - .6) / 2.8);
          ctx.save(); ctx.globalAlpha = ba; ctx.fillStyle = 'rgba(10,8,30,.75)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, 22 * U, 11 * U); ctx.fill(); ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.roundRect(bx, by, Math.max(22 * U, bw * pr), 22 * U, 11 * U); ctx.fill(); ctx.lineWidth = 3 * U; ctx.strokeStyle = INK; ctx.beginPath(); ctx.roundRect(bx, by, bw, 22 * U, 11 * U); ctx.stroke(); ctx.restore();
          otext(ctx, '1961', bx, by + 60 * U, { font: F.caps, size: 32 * U, lw: .14, alpha: ba, align: 'left' }); otext(ctx, String(1961 + Math.round(28 * pr)), bx + bw, by + 60 * U, { font: F.caps, size: 32 * U, lw: .14, alpha: ba * clamp(pr * 4), align: 'right' }); }
        if (t > T.y89 - .1) yearTiles(ctx, '1989', '', W * .06, H * .08, t, T.y89 - .1, U, { h: 96 });
        if (t > T.tens + .3) { otext(ctx, 'TENS OF THOUSANDS', W * .755, H * .2, { font: F.title, size: 92 * U, fill: '#ffe066', lw: .11, scale: pop(t, T.tens + .3), rot: -.03 }); otext(ctx, 'IN ONE NIGHT', W * .755, H * .2 + 58 * U, { font: F.caps, size: 40 * U, lw: .14, alpha: fade(t, T.tens + .5, null) }); }
        if (t > T.war) { badge(ctx, 'tank', W * .66, H * .7, 62 * U, t, T.war, { x2: clamp((t - T.war - .5) / .5) }); otext(ctx, 'A WAR', W * .66, H * .7 + 105 * U, { font: F.caps, size: 34 * U, lw: .14, alpha: fade(t, T.war + .1, null) }); }
        if (t > T.rev) { badge(ctx, 'fist', W * .82, H * .7, 62 * U, t, T.rev, { x2: clamp((t - T.rev - .5) / .5) }); otext(ctx, 'A REVOLUTION', W * .82, H * .7 + 105 * U, { font: F.caps, size: 34 * U, lw: .14, alpha: fade(t, T.rev + .1, null) }); }
      }
    }
    if (!near && !moving && t < T.y28 + 1) {
      otext(ctx, 'BALTIC SEA', ...sp(18.6, 56.3), { font: F.hand, size: 44 * U, alpha: fade(t, T.baltic, null), lw: .1 });
      otext(ctx, 'MEDITERRANEAN', ...sp(17.5, 36.5), { font: F.hand, size: 44 * U, alpha: fade(t, T.med, null), lw: .1 });
      [[T.fences, 'fence', .1], [T.mines, 'mine', .36], [T.towers, 'tower', .6], [T.guards, 'guard', .84]].forEach(([q, kind, f]) => { const p = onLine(cam, f); badge(ctx, kind, p[0] - 90 * U, p[1], 52 * U, t, q); });
      ftag(ctx, ['su'], 'SOVIET UNION', ...sp(28.5, 52.8), t, T.cuts + .6, U, { size: 36, alpha: fade(t, T.cuts, T.y28 - .25, .1, .25) });
      if (t > T.title) { const kk = pop(t, T.title, .3); otext(ctx, 'THE IRON CURTAIN', W * .3, H * .87, { font: F.title, size: 108 * U, scale: kk, rot: -.03, lw: .11, fill: '#fff' }); }
      if (t > T.y28) { otext(ctx, '28 YEARS', W * .76, H * .2, { font: F.title, size: 84 * U, scale: pop(t, T.y28), fill: '#ffe066', lw: .11 }); otext(ctx, '1961 – 1989', W * .76, H * .2 + 54 * U, { font: F.caps, size: 38 * U, lw: .14, alpha: fade(t, T.y28 + .2, null) }); }
    }
  }

  function partB() {
    if (t < T.speech) {
      const cam = camAt(KEYS_B, t), sp = (lo, la) => toScreen(cam, W, H, P(lo, la));
      drawMap(ctx, M, cam, W, H, U, { sWide, fills: fillsCold() }); curtainLine(cam, 1, { w: 2 });
      zoomBlur(ctx, canvas, W, H, cam.v * .9);
      const qa = 1 - clamp((t - T.go) / .4);
      if (qa > 0) { ctx.fillStyle = `rgba(6,6,30,${.45 * qa * clamp((t - T.B0) / .4)})`; ctx.fillRect(0, 0, W, H);
        const cw = 1060 * U; qcard(ctx, 1, 'WHY WAS IT ALMOST IMPOSSIBLE TO CROSS?', W / 2, H * .3, cw, t, T.B0 + .3, U, qa); qcard(ctx, 2, 'HOW DID SOME PEOPLE STILL GET THROUGH?', W / 2, H * .5, cw, t, T.q2, U, qa); qcard(ctx, 3, 'HOW DID IT FALL IN A SINGLE NIGHT?', W / 2, H * .7, cw, t, T.q3, U, qa); }
      if (t < T.q2 - .05) ['fence', 'mine', 'tower', 'guard'].forEach((kind, i) => { ctx.save(); ctx.globalAlpha = 1 - clamp((t - T.q2 + .28) / .2); badge(ctx, kind, W * (.35 + i * .1), H * .56, 74 * U, t, T.B0 + 1.15 + i * .42); ctx.restore(); });   // the answer in pictures, one by one
      if (t > T.go + 1.2 && cam.v < .15) {
        ['fence', 'mine', 'tower'].forEach((kind, i) => { const p = onLine(cam, .12 + i * .2); badge(ctx, kind, p[0] - 95 * U, p[1], 44 * U, t, T.layer + .1 + i * .35); });
        otext(ctx, 'EVERY LAYER', W * .17, H * .9, { font: F.title, size: 64 * U, lw: .11, scale: pop(t, T.layer), fill: '#ffe066' });
        [['tunnel', .2], ['balloon', .4], ['car', .62]].forEach(([kind, f], i) => { const p = onLine(cam, f); const t0 = T.way + .1 + i * .4; const e = eout((t - t0) / .7); if (e <= 0) return;
          const ax = p[0] + 190 * U, bx = p[0] - 190 * U; ctx.save(); ctx.setLineDash([10 * U, 8 * U]); ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 5 * U; ctx.lineCap = 'round'; ctx.beginPath(); const N = 24; for (let j = 0; j <= N * e; j++) { const q = j / N; ctx.lineTo(ax + (bx - ax) * q, p[1] + 34 * U - Math.sin(Math.PI * q) * 70 * U); } ctx.stroke(); ctx.restore();
          badge(ctx, kind, ax + 50 * U, p[1] + 34 * U, 40 * U, t, t0); });
        otext(ctx, 'EVERY ESCAPE', W * .8, H * .9, { font: F.title, size: 64 * U, lw: .11, scale: pop(t, T.way), fill: '#ffe066' });
      }
    } else {
      const cam = camAt(KEYS_F, t), sp = (lo, la) => toScreen(cam, W, H, PA(lo, la));
      drawMap(ctx, MA, cam, W, H, U, { sWide: VA.atl[2], fills: [{ layer: 'usa', color: WEST, alpha: clamp((t - T.speech - .3) / .4) }, { layer: 'uk', color: WEST, alpha: clamp((t - T.speech - .3) / .4) }] });
      zoomBlur(ctx, canvas, W, H, cam.v * .9);
      const Fu = sp(-91.95, 38.85), Lo = sp(-0.13, 51.5);
      if (cam.v < .15) {
        cityPin(ctx, ...Fu, 'Fulton, Missouri', t, T.d1946 + .4, U, { size: 50, side: 'ur' });
        cityPin(ctx, ...Lo, 'London', t, T.speech + .4, U, { size: 44, side: 'ul' });
        const e = eout((t - T.ww2 + .3) / 1.4); if (e > 0) { ctx.save(); ctx.setLineDash([12 * U, 10 * U]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4 * U; ctx.beginPath(); const mx = (Fu[0] + Lo[0]) / 2, my = Math.min(Fu[1], Lo[1]) - 160 * U; ctx.moveTo(...Lo); const N = 30; for (let i = 1; i <= N * e; i++) { const q = i / N; ctx.lineTo((1 - q) ** 2 * Lo[0] + 2 * q * (1 - q) * mx + q * q * Fu[0], (1 - q) ** 2 * Lo[1] + 2 * q * (1 - q) * my + q * q * Fu[1]); } ctx.stroke(); ctx.restore(); }
        ftag(ctx, ['us'], 'UNITED STATES', Fu[0] + 30 * U, Fu[1] + 100 * U, t, T.d1946 + .8, U, { size: 38 });
        ftag(ctx, ['uk'], 'BRITAIN', Lo[0] - 30 * U, Lo[1] + 90 * U, t, T.speech + .8, U, { size: 36, side: 'l' });
        badge(ctx, 'mic', Fu[0] + 40 * U, Fu[1] - 140 * U, 44 * U, t, T.speech + .5);
        otext(ctx, 'WWII ENDED: 1945', W * .5, H * .88, { font: F.caps, size: 40 * U, lw: .14, alpha: fade(t, T.ww2 + 1.2, null) });
      }
      yearTiles(ctx, '1946', '', W * .06, H * .08, t, T.d1946, U, { h: 96 });
      otext(ctx, '5 MARCH', W * .06 + 210 * U, H * .08 + 140 * U, { font: F.caps, size: 40 * U, lw: .14, alpha: fade(t, T.d1946 + .6, null) });
    }
  }

  function partC() {
    const cam = camAt(KEYS_C, t), sp = (lo, la) => toScreen(cam, W, H, P(lo, la));
    const wg = clamp((t - T.westE) / 1.2), eg = clamp((t - T.other) / 1.4);
    const fills = [{ layer: 'west', color: FAC.olive }, { layer: 'east', color: FAC.olive }, { layer: 'ussr', color: FAC.olive }, { layer: 'west', color: WEST, grow: { at: P(-6, 46), r: wg * 3200 } }, { layer: 'ussr', color: USSR, alpha: clamp((t - T.other) / .5) }, { layer: 'east', color: EAST, grow: { at: P(30, 52), r: eg * 2600 } }];
    drawMap(ctx, M, cam, W, H, U, { sWide, fills });
    zoomBlur(ctx, canvas, W, H, cam.v * .9);
    const St = sp(14.55, 53.43), Tr = sp(13.77, 45.65), moving = cam.v > .6;
    // Churchill's phrase line: a straight white dashed line Stettin -> Trieste, then the real border takes over
    const e = eout((t - T.curtain) / 1.1);
    if (e > 0 && t < T.westE + .5) { ctx.save(); ctx.globalAlpha = 1 - clamp((t - T.westE) / .5); ctx.setLineDash([16 * U, 10 * U]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7 * U; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...St); ctx.lineTo(St[0] + (Tr[0] - St[0]) * e, St[1] + (Tr[1] - St[1]) * e); ctx.stroke(); ctx.restore(); }
    if (t > T.westE) curtainLine(cam, 1, { w: 1.8, dash: t > T.first && t < T.divided ? 1 : 0, glow: t > T.divided ? 1.4 : .8 });
    if (!moving) {
      const pinA = 1 - clamp((t - T.moscow) / .4);
      if (pinA > 0) { ctx.save(); ctx.globalAlpha = pinA; cityPin(ctx, ...St, 'Stettin', t, T.C0 + .2, U, { size: 48, side: 'ur' }); cityPin(ctx, ...Tr, 'Trieste', t, T.trieste, U, { size: 48, side: 'dl' }); ctx.restore(); }
      if (t < T.westE) { otext(ctx, 'Baltic Sea', ...sp(17.2, 54.85), { font: F.hand, size: 40 * U, alpha: fade(t, T.C0 + .5, null), lw: .1 }); otext(ctx, 'Adriatic', ...sp(15.6, 44.25), { font: F.hand, size: 40 * U, alpha: fade(t, T.trieste + .3, null), lw: .1, rot: -.45 }); }
      if (t > T.across - .4 && t < T.westE + .2) { const a = fade(t, T.across - .4, T.westE + .2, .3, .3); ['“AN IRON CURTAIN', 'HAS DESCENDED ACROSS', 'THE CONTINENT.”'].forEach((l, i) => otext(ctx, l, W * .77, H * .4 + i * 60 * U, { font: F.caps, size: 50 * U, lw: .14, alpha: a })); otext(ctx, '— WINSTON CHURCHILL, 1946', W * .77, H * .4 + 190 * U, { font: F.caps, size: 38 * U, lw: .14, alpha: a, fill: '#ffe066' }); }
      if (t > T.westE + .4) {
        ftag(ctx, ['uk', 'fr', 'frg', 'it'], 'WESTERN EUROPE', Math.max(30 * U, sp(-1, 46.3)[0]), sp(-1, 46.3)[1], t, T.westE + .5, U, { size: 34, side: 'r', alpha: 1 - clamp((t - T.divided - .3) / .3) });
        ftag(ctx, ['su'], 'SOVIET ARMY', ...sp(25, 54.6), t, T.soviet, U, { size: 36 });
        const armyA = 1 - clamp((t - T.one) / .4);
        if (t > T.soviet && armyA > 0) for (const [a, b] of [[[30, 53.2], [19, 52.4]], [[29.5, 50.0], [17.5, 49.6]], [[29.5, 47.4], [21, 46.6]], [[28.5, 45.6], [25.5, 43.2]]]) {
          const A = sp(...a), Bq = sp(...b); blockArrow(ctx, ...A, ...Bq, t, T.soviet + .3, U, { w: 18, alpha: armyA });
          for (let j = 0; j < 4; j++) { const q = clamp((t - T.soviet - .5 - j * .18) / 1.6) * .75; if (q <= 0) continue; ctx.save(); ctx.globalAlpha = armyA; soldier(ctx, A[0] + (Bq[0] - A[0]) * q + (j % 2 ? 14 : -14) * U, A[1] + (Bq[1] - A[1]) * q - 40 * U + Math.abs(Math.sin((t + j) * 9)) * -5 * U, 56 * U); ctx.restore(); } }
        const C = [['gdr', 'EAST GERMANY', 12.6, 52.0], ['pl', 'POLAND', 19.5, 52.6], ['cs', 'CZECHOSLOVAKIA', 16.2, 49.6], ['hu', 'HUNGARY', 19.3, 47.1], ['ro', 'ROMANIA', 24.8, 45.9], ['bg', 'BULGARIA', 25.2, 42.8]];
        const Mo = sp(37.62, 55.75);
        if (t > T.moscow) { cityPin(ctx, ...Mo, 'Moscow', t, T.moscow, U, { size: 44, side: 'ul' }); }
        C.forEach(([cd, name, lo, la], i) => { const p = sp(lo, la); const t0 = T.one + .2 + i * .42; if (t > T.moscow) { const q = eout((t - T.moscow - i * .08) / .6); ctx.save(); ctx.strokeStyle = 'rgba(255,224,102,.75)'; ctx.lineWidth = 3 * U; ctx.setLineDash([8 * U, 7 * U]); ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(p[0] + (Mo[0] - p[0]) * q, p[1] + (Mo[1] - p[1]) * q); ctx.stroke(); ctx.restore(); } ftag(ctx, [cd], name, p[0] - 30 * U, p[1], t, t0, U, { size: 28 }); });
      }
      if (t > T.divided + .6) { otext(ctx, 'WEST', ...sp(2.5, 50.6), { font: F.title, size: 110 * U, scale: pop(t, T.divided + .6), lw: .1 }); otext(ctx, 'EAST', ...sp(33.5, 50.5), { font: F.title, size: 110 * U, scale: pop(t, T.divided + .9), lw: .1 }); }
    }
  }
  const lerp = (a, b, q) => a + (b - a) * q;

  // ================================================================ PART D: short cutaways between the people scenes (1.5-2.6 s each)
  // Berlin sector outline, hand-placed and simplified (lon, lat): the inner line north -> south, then round the outside of West Berlin
  const INNER = [[13.36, 52.632], [13.375, 52.605], [13.398, 52.57], [13.402, 52.552], [13.391, 52.537], [13.368, 52.538], [13.374, 52.524], [13.3777, 52.5163], [13.376, 52.509], [13.39, 52.507], [13.414, 52.505], [13.445, 52.502], [13.457, 52.488], [13.474, 52.465], [13.488, 52.442], [13.53, 52.402]];
  const OUTER = [[13.47, 52.398], [13.42, 52.376], [13.37, 52.389], [13.31, 52.4], [13.245, 52.406], [13.17, 52.396], [13.1, 52.402], [13.11, 52.45], [13.15, 52.485], [13.118, 52.52], [13.13, 52.585], [13.205, 52.6], [13.22, 52.63], [13.29, 52.66], [13.31, 52.63]];
  const EASTB = [[13.53, 52.402], [13.6, 52.375], [13.7, 52.36], [13.735, 52.4], [13.66, 52.45], [13.655, 52.51], [13.6, 52.56], [13.53, 52.6], [13.5, 52.645], [13.42, 52.665], [13.36, 52.632]];
  const SPREE = [[13.75, 52.4], [13.66, 52.435], [13.58, 52.45], [13.5, 52.485], [13.45, 52.5], [13.41, 52.513], [13.385, 52.521], [13.35, 52.52], [13.3, 52.52], [13.21, 52.535]], HAVEL = [[13.22, 52.68], [13.2, 52.6], [13.2, 52.54], [13.19, 52.49], [13.15, 52.44], [13.08, 52.4]];
  // round the hand-placed corners and give the line a small natural wander, so it reads as a drawn border and not as a polygon
  const soft = (pts, seed, amp = .0022) => { const r = rng(seed), out = [], n = 9; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const q = j / n, h = [0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * q + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * q * q + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * q * q * q)); out.push(j ? [h[0] + (r() - .5) * amp * 2, h[1] + (r() - .5) * amp * 1.2] : b); } } out.push(pts[pts.length - 1]); return out; };
  const INN = soft(INNER, 3), OUT = soft([INNER[INNER.length - 1], ...OUTER, INNER[0]], 5, .003), EAS = soft(EASTB, 8, .003), SPR = soft(SPREE, 11, .001), HAV = soft(HAVEL, 13, .001);
  const span = d => W / (d * pxd), CITY = [...P(13.41, 52.517), span(1.06)];
  const jumpP = [13.3935, 52.5415];
  const D = [
    [0, 1.5, dOpen], [at('He is supposed', -.2), at('He looks at the wire', -.25), dStop], [at('to escape over', -.35), at('A photographer', -.25), dEscape], [at('Over the next', -.1), at('hundreds of people', .15), dYears],
    [T.C1, at('made of wire', -.45), dReal], [at('Not to keep enemies', -.15), at('to keep people in', -.12), dOut] ];
  const line = (pts, cam) => { ctx.beginPath(); pts.forEach((q, i) => { const p = toScreen(cam, W, H, P(...q)); i ? ctx.lineTo(...p) : ctx.moveTo(...p); }); };
  const along = (pts, f) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], (pts[i][1] - pts[i - 1][1]) * 1.64)); const q = f * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < q) i++; const k2 = (q - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], k2), lerp(pts[i - 1][1], pts[i][1], k2)]; };
  /** the divided city: West Berlin blue, East Berlin and the land around it red, rivers, the wire growing along the line. wall: 0..1 */
  function city(cam, wall = 1, o = {}) {
    drawMap(ctx, M, cam, W, H, U, { sWide, fills: [{ layer: 'west', color: WEST }, { layer: 'east', color: '#7d3a30' }, { layer: 'ussr', color: USSR }] });
    const poly = (pts, col) => { line(pts, cam); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7 * U; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.stroke(); };
    ctx.save(); ctx.globalAlpha = .9; poly([...INN, ...EAS.slice(1, -1)], EAST); poly([...INN, ...OUT.slice(1, -1)], WEST); ctx.globalAlpha = 1; ctx.lineCap = ctx.lineJoin = 'round';
    for (const [r, w] of [[HAV, 15], [SPR, 11]]) { line(r, cam); ctx.strokeStyle = NAVY; ctx.lineWidth = w * U; ctx.stroke(); }
    if (wall > 0) { const n = Math.max(60, Math.round(2 * 1.06 * cam.s / CITY[2] * 40)), pts = []; for (let i = 0; i <= n * clamp(wall); i++) pts.push(along(INN, i / n)); if (pts.length > 1) { line(pts, cam); ctx.strokeStyle = 'rgba(10,4,20,.6)'; ctx.lineWidth = 20 * U; ctx.stroke(); ctx.strokeStyle = RED; ctx.lineWidth = 11 * U; ctx.shadowColor = '#ff3a2a'; ctx.shadowBlur = 18 * U; ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#fff'; for (let i = 0; i < pts.length; i += 2) { const p = toScreen(cam, W, H, P(...pts[i])); ctx.save(); ctx.translate(...p); ctx.rotate(i); ctx.strokeStyle = '#ffe9dc'; ctx.lineWidth = 3.5 * U; ctx.beginPath(); for (const a of [0, 1.05, 2.1]) { ctx.moveTo(-9 * U * Math.cos(a), -9 * U * Math.sin(a)); ctx.lineTo(9 * U * Math.cos(a), 9 * U * Math.sin(a)); } ctx.stroke(); ctx.restore(); } } }
    ctx.restore();
  }
  const push = (v, z, t0, t1) => [v[0], v[1], v[2] * (1 + z * clamp((t - t0) / (t1 - t0)))];
  const camOf = v => ({ x: v[0], y: v[1], s: v[2], v: 0 });
  const names = (cam, t0) => { const w = toScreen(cam, W, H, P(13.27, 52.45)), e = toScreen(cam, W, H, P(13.555, 52.545)); ftag(ctx, ['frg'], 'WEST BERLIN', w[0] - 150 * U, w[1] - 70 * U, t, t0, U, { size: 44 }); ftag(ctx, ['gdr'], 'EAST BERLIN', e[0] - 140 * U, e[1], t, t0 + .12, U, { size: 44 }); };
  function dOpen(a, b) { // Europe -> crash into Berlin
    const cam = camAt([k(a, [...P(14.5, 50.2), S(40)]), k(.55, [...P(14.5, 50.2), S(38)]), k(1.12, [...P(13.4, 52.3), S(5.2)]), k(b + .1, [...P(13.4, 52.3), S(5.0)])], t);
    drawMap(ctx, M, cam, W, H, U, { sWide, fills: fillsCold() }); zoomBlur(ctx, canvas, W, H, cam.v * .9); const B = toScreen(cam, W, H, P(13.4, 52.52));
    if (t > .95) { const q = pop(t, .95); ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7 * U; ctx.beginPath(); ctx.arc(...B, 60 * U * q, 0, 7); ctx.stroke(); ctx.restore(); } cityPin(ctx, ...B, 'Berlin', t, .8, U, { size: 84, side: 'ur', r: 17 }); ftag(ctx, ['gdr'], 'EAST GERMANY', B[0] - 190 * U, B[1] + 200 * U, t, 1.0, U, { size: 54 }); }
  function dStop(a, b) { // people try to go west, the line stops them
    const cam = camOf(push(CITY, .06, a, b)); city(cam, eout((t - a) / .7)); names(cam, a + .1);
    for (let i = 0; i < 6; i++) { const f = [.2, .36, .5, .62, .76, .9][i], q = along(INN, f), p = toScreen(cam, W, H, P(...q)), t0 = a + .55 + i * .11, g = clamp((t - t0) / .42), v = t - t0 - .42, back = v > 0 ? 46 * U * eout(v / .3) : 0, x = lerp(p[0] + 118 * U, p[0] + 42 * U, g * g) + back, hop = Math.abs(Math.sin((t - t0) * 13)) * 12 * U * (v < 0 ? 1 : 0);
      if (g > 0) { token(ctx, x, p[1] + 26 * U - hop, 66 * U); if (v > 0) { const z = pop(t, t0 + .42, .2); ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; for (const [w, c2] of [[17, INK], [10, '#ffe066']]) { ctx.lineWidth = w * U; ctx.strokeStyle = c2; ctx.beginPath(); ctx.moveTo(p[0] - 15 * U * z, p[1] - 15 * U * z); ctx.lineTo(p[0] + 15 * U * z, p[1] + 15 * U * z); ctx.moveTo(p[0] + 15 * U * z, p[1] - 15 * U * z); ctx.lineTo(p[0] - 15 * U * z, p[1] + 15 * U * z); ctx.stroke(); } ctx.restore(); } } }
    otext(ctx, 'NO CROSSING', W * .5, H * .968, { font: F.title, size: 84 * U, scale: pop(t, at('crossing', -.35)), fill: '#ffe066', lw: .11 }); }
  function dEscape(a, b) { // crash to the jump and one bold arrow over the line
    let jp = INN[0]; for (const q of INN) if (Math.hypot(q[0] - jumpP[0], q[1] - jumpP[1]) < Math.hypot(jp[0] - jumpP[0], jp[1] - jumpP[1])) jp = q; const J = P(...jp), near = [J[0], J[1], span(.2)], cam = camAt([k(a, CITY), k(a + .14, CITY), k(a + .55, near), k(b, [near[0], near[1], near[2] * 1.05])], t); city(cam, 1); zoomBlur(ctx, canvas, W, H, cam.v * .8); if (cam.v > .3) return;
    const p = toScreen(cam, W, H, J), e = eout((t - a - .6) / .55), x0 = p[0] + 330 * U, x1 = p[0] - 330 * U, X = lerp(x0, x1, e), arc = q => p[1] - Math.sin(Math.PI * q) * 210 * U; ctx.save(); ctx.lineCap = 'round'; for (const [w, c2] of [[34, INK], [22, '#ffe066']]) { ctx.strokeStyle = c2; ctx.lineWidth = w * U; ctx.beginPath(); for (let i = 0; i <= 30 * e; i++) ctx.lineTo(lerp(x0, x1, i / 30), arc(i / 30)); ctx.stroke(); } ctx.restore(); token(ctx, X, arc(e) + 30 * U, 130 * U, '#8d9a78');
    ftag(ctx, ['frg'], 'WEST', p[0] - 620 * U, p[1] + 210 * U, t, a + .55, U, { size: 58 }); ftag(ctx, ['gdr'], 'EAST', p[0] + 330 * U, p[1] + 210 * U, t, a + .62, U, { size: 58 }); if (t > a + 1.05) otext(ctx, '#1', p[0] - 520 * U, p[1] - 210 * U, { font: F.title, size: 150 * U, scale: pop(t, a + 1.05), fill: '#fff', lw: .1, rot: -.05 }); cityPin(ctx, ...p, 'Bernauer Straße', t, a + .7, U, { size: 46, side: 'dr' }); }
  function dYears(a, b) { // the wall closes round West Berlin while 28 years run
    const cam = camOf(push([...P(13.45, 52.517), span(1.12)], .05, a, b)), q = clamp((t - a - .1) / (b - a - .35)); city(cam, 1); const n = 120, pts = []; for (let i = 0; i <= n * eout(q * 1.3); i++) pts.push(along(OUT, i / n)); ctx.save(); ctx.lineJoin = ctx.lineCap = 'round'; line(pts, cam); ctx.strokeStyle = 'rgba(10,4,20,.6)'; ctx.lineWidth = 20 * U; ctx.stroke(); ctx.strokeStyle = RED; ctx.lineWidth = 11 * U; ctx.shadowColor = '#ff3a2a'; ctx.shadowBlur = 18 * U; ctx.stroke(); ctx.restore();
    ftag(ctx, ['frg'], 'WEST BERLIN', ...toScreen(cam, W, H, P(13.2, 52.45)), t, a - 1, U, { size: 42 }); yearTiles(ctx, String(Math.round(lerp(1961, 1989, q))), '', W * .7, H * .1, t, a - 1, U, { h: 150 }); otext(ctx, '28 YEARS', W * .815, H * .38, { font: F.title, size: 84 * U, fill: '#ffe066', lw: .11, scale: pop(t, at('28 years') - .05) }); }
  function dReal(a, b) { // the dashed phrase becomes a hard line, fence badges snap on
    const cam = camAt([k(a, [...P(14, 49.6), S(34)]), k(a + .1, [...P(14, 49.6), S(34)]), k(a + .75, [...P(12.6, 50.6), S(19)]), k(b, [...P(12.6, 50.6), S(18)])], t); drawMap(ctx, M, cam, W, H, U, { sWide, fills: fillsCold() }); const q = eout((t - a - .75) / .8); curtainLine(cam, 1, { w: 1.6, dash: 1, glow: .5 }); if (q > 0) curtainLine(cam, q, { w: 3, glow: 1.6 }); zoomBlur(ctx, canvas, W, H, cam.v * .8); if (cam.v > .3) return;
    ['fence', 'tower', 'mine'].forEach((kd, i) => { const p = onLine(cam, [.13, .25, .37][i]); badge(ctx, kd, p[0], p[1], 66 * U, t, a + .95 + i * .16); }); ftag(ctx, ['frg'], 'WEST', ...toScreen(cam, W, H, P(6.6, 51.2)), t, a + .8, U, { size: 56 }); ftag(ctx, ['gdr'], 'EAST', ...toScreen(cam, W, H, P(16.4, 51.9)), t, a + .86, U, { size: 56 }); }
  function dOut(a, b) { // arrows from the west do not come; the arrows that hit the line come from inside
    const cam = camOf(push([...P(13, 51.4), S(24)], .06, a, b)); drawMap(ctx, M, cam, W, H, U, { sWide, fills: fillsCold() }); curtainLine(cam, 1, { w: 3, glow: 1.4 });
    [.08, .19, .3].forEach((f, i) => { const p = onLine(cam, f); blockArrow(ctx, p[0] - 430 * U, p[1] - 30 * U, p[0] - 60 * U, p[1], t, a + .2 + i * .1, U, { w: 30, col: '#5d7be8' }); const g = clamp((t - a - .75) / .25); if (g > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.translate(p[0] - 250 * U, p[1] - 16 * U); for (const [w, c2] of [[26, INK], [16, '#ffe066']]) { ctx.lineWidth = w * U; ctx.strokeStyle = c2; ctx.beginPath(); ctx.moveTo(-42 * U, -42 * U); ctx.lineTo(-42 * U + 84 * U * g, -42 * U + 84 * U * g); ctx.moveTo(42 * U, -42 * U); ctx.lineTo(42 * U - 84 * U * g, -42 * U + 84 * U * g); ctx.stroke(); } ctx.restore(); } });
    otext(ctx, 'KEEP ENEMIES OUT?', W * .5, H * .92, { font: F.title, size: 88 * U, lw: .11, scale: pop(t, a + .35), fill: '#fff' }); }
  for (const [a, b, f] of D) { S_(a, f === dYears ? 'patter' : f === dOpen || f === dEscape || f === dReal ? 'whoosh' : 'slide', ...(f === dYears || f === dStop || f === dOut ? [] : [.8, .7])); if (f === dStop) for (let i = 0; i < 6; i++) S_(a + .97 + i * .11, 'pop'); if (f === dEscape) S_(a + 1.05, 'stamp'); if (f === dReal) for (let i = 0; i < 3; i++) S_(a + .95 + i * .16, 'pop'); if (f === dOut) S_(a + .75, 'scratch'); }

  return {
    duration: DURATION, sfx, music: true, silence: 999,
    kit: { M, P, U, S, sWide, TL, INN, OUT, CITY, LINE, along, line, curtainLine, onLine, fillsCold, city, names, span, camOf, push, k, setT: q => { t = q; } },
    render(tt) {
      t = tt; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
      const d = D.find(q => t >= q[0] - .1 && t < q[1] + .1);
      if (d) d[2](d[0], d[1]);
      else if (t >= T.A0 && t < T.A1) partA();
      else if (t >= T.B0 && t < T.B1) partB();
      else if (t >= T.C0 && t < T.C1) partC();
      else { ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, H); }
    },
  };
}
