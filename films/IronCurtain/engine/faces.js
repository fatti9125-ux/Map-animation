// EXPRESSIONS for the round-head cast. A face is a REPLACEMENT DRAWING on its own layer between the head and the hat: it is swapped whole in one frame, then held.
// EX = the library. Every person has all of them; beads (ordinary people) and lidded eyes (leads) read the same spec, so a crowd and a hero can share a mood.
//   eye: bead | arc (closed, happy) | squeeze (> <) | x | white (small whites) | big (both whites touching) | gloss (wet)     lid 0..1 half-closed     br + = angry wedge, - = worried
//   by: brows up (px)   asym: one brow higher   m: mouth   k: how hard the head pops when it switches   rot: head angle it holds   shake: tremble   an: small in-between drawings run on 4 phases
(() => {
const { rng, shade } = E, { INK, poly } = PUP, { ln, dot, shape } = PUP.art, TAU = 2 * Math.PI;
const EX = {
  neutral: {}, plain: {},
  smile: { by: 3, m: 'smile', k: .3 }, happy: { eye: 'arc', by: 8, m: 'grin', k: .7, rot: -.05 }, relief: { eye: 'arc', br: -7, by: 6, m: 'smile', k: .4, rot: .05 }, smug: { lid: .45, asym: 12, m: 'smirk', k: .4, rot: -.06 },
  angry: { br: 13, by: -7, m: 'press', open: .8, k: .5, rot: .05 }, teeth: { br: 15, by: -8, m: 'teeth', open: .9, flush: .55, k: .9, rot: .09, shake: .5, an: 1 }, shout: { br: 14, by: 3, eye: 'white', m: 'shout', flush: .9, vein: 1, k: 1.2, rot: -.12, shake: 1, an: 1 },
  worried: { br: -13, by: 4, m: 'wobble', k: .35, rot: .04 }, scared: { eye: 'white', br: -14, by: 16, m: 'chatter', sweat: 1, k: .8, rot: -.07, shake: .7, an: 1 }, shock: { eye: 'big', by: 30, m: 'scream', k: 1.5, rot: -.13, shake: .5, an: 1 },
  gasp: { wide: 1, by: 17, m: 'o', k: 1, rot: -.08 }, sad: { br: -16, by: 2, lid: .3, m: 'frown', tear: 1, k: .3, rot: .12, an: 1 }, awe: { eye: 'gloss', br: -12, by: 20, m: 'tiny', blush: 1, tear: 1, k: .8, rot: -.04, an: 1 },
  suspicious: { lid: .5, br: 6, asym: 14, m: 'side', open: .7, k: .4, rot: .05 }, confused: { br: -5, by: 6, asym: 18, m: 'skew', k: .5, rot: .1 }, nervous: { br: -13, by: 8, m: 'wobble', sweat: 1, wide: .5, k: .5, rot: .03, an: 1 },
  tired: { lid: .6, br: -8, by: -2, m: 'flat', bags: 1, k: .2, rot: .09 }, strain: { eye: 'squeeze', br: 8, by: -2, m: 'teeth', sweat: 1, flush: .4, k: .8, shake: .6, an: 1 }, dizzy: { eye: 'x', noBrow: 1, m: 'flat', k: .6 }, determined: { br: 9, by: -6, m: 'flat', open: .85, k: .4, rot: .07 }
};
// ---------------------------------------------------------------- mouths: drawn round (0, 0), about one eye-gap wide
const jawMouth = (g, w, h, o = {}) => { // an open mouth: ink rim, dark inside, tongue, teeth
  g.save(); g.beginPath(); o.path(g, w, h); g.fillStyle = '#5a1420'; g.fill(); g.save(); g.clip(); dot(g, (o.tx || 0), h * (o.ty ?? .78), w * .72, h * .5, '#e0607a'); if (o.top) { g.fillStyle = '#fffaf0'; g.beginPath(); g.rect(-w * 1.2, -h * 1.2, w * 2.4, h * 1.2 - h * (1 - o.top)); g.fill(); ln(g, [[-w * 1.2, -h * (1 - o.top)], [w * 1.2, -h * (1 - o.top)]], 2.5, INK, .8); } if (o.bot) { g.fillStyle = '#fffaf0'; g.fillRect(-w * .6, h * .72, w * 1.2, h * .5); } g.restore(); g.beginPath(); o.path(g, w, h); g.strokeStyle = INK; g.lineWidth = o.lw || 5; g.lineJoin = 'round'; g.stroke(); g.restore(); };
const D = (q, w, h) => { q.moveTo(-w, -h * .5); q.quadraticCurveTo(0, -h * .28, w, -h * .62); q.bezierCurveTo(w * 1.02, h * .7, w * .3, h, -w * .05, h); q.bezierCurveTo(-w * .7, h * .95, -w * 1.02, h * .3, -w, -h * .5); q.closePath(); };
const oval = (q, w, h) => q.ellipse(0, 0, w, h, 0, 0, TAU), trap = (q, w, h) => { q.moveTo(-w * .62, -h); q.quadraticCurveTo(0, -h * 1.12, w * .7, -h * .94); q.quadraticCurveTo(w * 1.02, h * .2, w, h * .8); q.quadraticCurveTo(0, h * 1.14, -w * .96, h * .86); q.quadraticCurveTo(-w * .98, 0, -w * .62, -h); q.closePath(); };
const gum = (g, w, h) => { g.beginPath(); g.moveTo(-w, -h * .7); g.quadraticCurveTo(0, -h * 1.15, w, -h * .9); g.quadraticCurveTo(w * 1.12, 0, w * .96, h * .8); g.quadraticCurveTo(0, h * .92, -w * .9, h); g.quadraticCurveTo(-w * 1.14, 0, -w, -h * .7); g.closePath(); };
const grille = (g, w, h, n, wob = 0) => { g.save(); gum(g, w, h); g.fillStyle = '#fffaf0'; g.fill(); g.save(); g.clip(); ln(g, [[-w * 1.2, wob], [0, -3 + wob, w * 1.2, -2 + wob]], 3, INK, .9); for (let i = 1; i < n; i++) { const x = -w + 2 * w * i / n; ln(g, [[x, -h * 1.2], [x + 2, h * 1.2]], 2.5, INK, .75); } g.restore(); gum(g, w, h); g.strokeStyle = INK; g.lineWidth = 5.5; g.lineJoin = 'round'; g.stroke(); g.restore(); };
const M = {
  none: () => {}, flat: g => ln(g, [[-16, 0], [0, 3, 18, -2]], 5, INK, .95), press: g => ln(g, [[-17, 4], [0, -6, 18, 3]], 5.5, INK, .95), side: g => ln(g, [[-14, 3], [4, 4, 18, -5]], 5, INK, .95), smirk: g => { ln(g, [[-18, 3], [6, 8, 24, -9]], 5, INK, .95); ln(g, [[23, -15], [30, -9, 27, -2]], 3.5, INK, .7); }, skew: g => ln(g, [[-18, 4], [-8, -7, 1, 1], [9, 8, 19, -4]], 5, INK, .95),
  smile: g => ln(g, [[-19, -5], [0, 13, 21, -7]], 5.5, INK, .95), frown: g => ln(g, [[-18, 8], [0, -10, 19, 7]], 5.5, INK, .95), wobble: g => ln(g, [[-19, 4], [-12, -6, -5, 1], [2, 8, 8, 0], [14, -6, 20, 3]], 5, INK, .95), tiny: (g, p) => { ln(g, [[-11, 0], [-6, 7, 0, 1], [6, 7, 11, -1]], 4.5, INK, .95); jawMouth(g, 6, 5 + (p & 1), { path: oval, lw: 3 }); },
  o: g => jawMouth(g, 13, 18, { path: oval }), grin: g => jawMouth(g, 36, 27, { path: D, top: .52 }), teeth: (g, p) => grille(g, 33, 17, 6, (p & 1) * 2), chatter: (g, p) => grille(g, 24, 11 + (p & 1) * 3, 5, 0),
  shout: (g, p) => { g.save(); g.translate(4, 8); jawMouth(g, 38, 36 + (p & 1) * 4, { path: trap, top: .3, bot: 1 }); g.restore(); },
  scream: (g, p) => { g.save(); g.translate(14, 22); g.rotate(-.12); const h = 50 + (p & 1) * 5; g.beginPath(); trap(g, 45, h + 9); g.fillStyle = '#c23440'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); jawMouth(g, 35, h, { path: trap, top: .2, bot: 1, ty: .66, lw: 4 }); g.restore(); },
  talk1: g => jawMouth(g, 15, 8, { path: oval, lw: 4.5 }), talk2: g => jawMouth(g, 21, 17, { path: D, top: .5, lw: 4.5 }), talk3: g => jawMouth(g, 24, 27, { path: D, top: .4, lw: 5 }) };
// ---------------------------------------------------------------- small signs
const drop = (g, x, y, s, a = 1) => { g.save(); g.globalAlpha = a; g.beginPath(); poly([[x, y - 13 * s], [x + 11 * s, y + 2 * s, x + 8 * s, y + 9 * s], [x, y + 17 * s, x - 8 * s, y + 9 * s], [x - 11 * s, y + 2 * s, x, y - 13 * s]])(g); g.fillStyle = '#8fd0ee'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); dot(g, x - 2 * s, y + 4 * s, 2.2 * s, 4 * s, '#eefaff'); g.restore(); };
const X = (g, x, y, s) => { ln(g, [[x - s, y - s], [x + s, y + s]], 6, INK, 1); ln(g, [[x + s, y - s], [x - s, y + s]], 6, INK, 1); };
const name = (o, a = {}) => a.face || o.face || (o.brow === 'angry' ? 'angry' : o.brow === 'worried' ? 'worried' : 'neutral');
// one eye of any kind. x, y: centre; i: 0 near, 1 far; L: a lead
function eye(g, s, x, y, i, L, blink, gz, p) {
  const ex = gz[0], ey = gz[1], kind = s.eye || 'bead', jit = s.an && s.eye === 'big' ? [0, 2, -1, 1][p] : 0;
  if (blink && !/arc|squeeze|x/.test(kind)) return ln(g, [[x - 14, y + 1], [x, y + 9, x + 14, y]], 5.5, INK, 1);
  if (kind === 'arc') return ln(g, [[x - 16, y + 7], [x, y - 17, x + 16, y + 6]], 6.5, INK, 1);
  if (kind === 'squeeze') { const d = i ? 1 : -1; return ln(g, [[x + 13 * d, y - 11], [x - 11 * d, y], [x + 13 * d, y + 11]], 6, INK, 1); }
  if (kind === 'x') return X(g, x, y, 11);
  if (kind === 'big') { const r = i ? 36 : 43, X0 = i ? x + 1 : x - 8; dot(g, X0, y - 4, r + 5, r + 7, INK); dot(g, X0, y - 4, r, r + 2, '#fffdf6'); dot(g, X0 + (i ? -4 : 8) + ex * 14 + jit, y - 2 + ey * 13 - jit, 8.5, 9.5); return; }
  if (kind === 'gloss') { const r = i ? 24 : 28; dot(g, x, y - 2, r + 4, r + 6, INK); dot(g, x, y - 2, r, r + 2, '#fffdf6'); dot(g, x + ex * 4 + 1, y + 2 + ey * 4, r * .82, r * .92); dot(g, x - 7, y - 10, 8, 9, '#fff'); dot(g, x + 8, y + 9, 4.5, 5, '#fff'); dot(g, x + 1, y + 17, 9, 3.5, 'rgba(143,208,238,.9)'); return; }
  if (kind === 'white') { const r = L ? (i ? 19 : 23) : (i ? 20 : 24), sq = s.br > 0 ? .78 : 1; g.save(); g.beginPath(); g.ellipse(x, y - 2, r + 4, (r + 5) * sq, 0, 0, TAU); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(x, y - 2, r, (r + 1) * sq, 0, 0, TAU); g.fillStyle = '#fffdf6'; g.fill(); g.restore(); dot(g, x + 3 + ex * 9, y - 1 + ey * 9, 5.5, 6.5); if (s.br > 0) ln(g, [[x - r + 4, y + r * sq + 4], [x, y + r * sq + 10, x + r - 2, y + r * sq + 3]], 2.5, INK, .5); return; }
  if (!L) { const w = s.wide || 0; dot(g, x + ex * 7, y + ey * 6, 8.5 + 2 * w, 9.5 + 3 * w); if (w) dot(g, x + ex * 7 - 3, y + ey * 6 - 4, 3 * w, 3.5 * w, '#fff'); if (s.lid) { ln(g, [[x - 17, y - 5 + s.lid * 4], [x, y - 9 + s.lid * 7, x + 17, y - 5 + s.lid * 4]], 6, INK, 1); } return; }
  // a lead: narrow white eye under a heavy lid; open 1 = at rest
  const w = i ? 17 : 21, k = (s.open || 1) * (1 + (s.wide || 0) * 1.1) * (1 - (s.lid || 0) * .45), up = 10 * k, dn = 13 * Math.min(1.5, k);
  g.save(); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - up * 1.9 + 9, x + w, y + 1); g.quadraticCurveTo(x, y + dn, x - w, y); g.closePath(); g.fillStyle = '#fffdf6'; g.fill(); g.clip(); dot(g, x + 5 + ex * 9 - (ex < 0 ? 4 : 0), y + 1 - (s.wide || 0) * 3 + ey * 4, 6.5, 8); g.restore();
  ln(g, [[x - w - 2, y + 1], [x, y - up * 1.9 + 8, x + w + 2, y + 1]], 5, INK, 1); ln(g, [[x - w + 4, y + dn * .55], [x, y + dn, x + w - 3, y + dn * .5]], 2, INK, .55);
}
// the whole face, in head units (circle centre = 0, 0, radius 150, looking right)
function drawFace(g, o, seed, a = {}, con) {
  const s = EX[name(o, a)]; if (!s) throw new Error(`no expression "${name(o, a)}". There are: ${Object.keys(EX).join(', ')}`);
  const L = !!o.lead, r = rng(seed), p = a.ph || 0, gz = a.gaze || [0, 0], bl = a.blink, lk = o.look || 0, old = o.old, hc = o.hair || '#4a3424', legacy = !a.face && !o.face, j = L ? 0 : (r() - .5) * 8;
  const ex = L ? [30 + lk, 96 + lk] : [46 + lk + j, 114 + lk + j], ey = L ? [-4, -4] : [16, 10], th = 6 + 3 * r(), up0 = 20 + 5 * r(), rest = (r() - .5) * 7;
  g.save(); g.translate(0, -128);
  if (s.flush || s.blush) { g.save(); g.beginPath(); con(g); g.clip(); if (s.flush) { const q = g.createRadialGradient(66, 44, 16, 60, 44, 122); q.addColorStop(0, `rgba(214,52,40,${.55 * s.flush})`); q.addColorStop(.6, `rgba(214,52,40,${.34 * s.flush})`); q.addColorStop(1, 'rgba(214,52,40,0)'); g.fillStyle = q; g.fillRect(-160, -170, 330, 340); } if (s.blush) for (const x of [ex[0] - 22, ex[1] + 14]) { const q = g.createRadialGradient(x, 50, 2, x, 50, 30); q.addColorStop(0, 'rgba(232,96,110,.6)'); q.addColorStop(1, 'rgba(232,96,110,0)'); g.fillStyle = q; g.fillRect(x - 30, 20, 60, 60); } g.restore(); }
  if (L) { ln(g, [[70, -2], [82, 26, 88, 42], [84, 56, 62, 52]], 4, INK, .9); if (old) { ln(g, [[40, 58], [30, 74, 32, 88]], 3, INK, .5); ln(g, [[30, -90], [64, -97, 96, -90]], 2.5, INK, .3); } }
  if (s.eye === 'big' ) { eye(g, s, ex[1], ey[1], 1, L, bl, gz, p); eye(g, s, ex[0], ey[0], 0, L, bl, gz, p); } else ex.forEach((x, i) => eye(g, s, x, ey[i], i, L, bl, gz, p));
  if (old || s.bags) ex.forEach((x, i) => ln(g, [[x - 14, ey[i] + 24], [x, ey[i] + 32, x + 14, ey[i] + 23]], 2.5, INK, s.bags ? .6 : .4));
  // brows: small hand-cut wedges. They travel with the mood and sit on the eye when angry
  if (!s.noBrow) ex.forEach((x, i) => { const w = L ? (i ? 22 : 26) : (i ? 15 : 18), br = s.br ?? (legacy || !s.m ? rest : 0), t = (i ? -1 : 1) * br * (L ? .95 : 1), rise = (s.by || 0) + (i && s.asym ? s.asym : 0) - (!i && s.asym ? 3 : 0) + (s.eye === 'white' && s.br < 0 ? 6 : 0) + (bl ? -3 : 0), y = ey[i] - (L ? 25 : up0) - rise, bc = L && old ? shade(hc, -.25) : INK, T = L ? 11 : th + 1; g.fillStyle = g.strokeStyle = bc; g.beginPath(); g.moveTo(x - w, y - t); g.quadraticCurveTo(x, y - T - 3, x + w, y + t); g.quadraticCurveTo(x + 2, y + T * .6 - 2, x - w, y - t); g.closePath(); g.lineWidth = 4; g.lineJoin = 'round'; g.fill(); g.stroke(); });
  if ((s.by || 0) > 14 || old) for (const [y, w, q] of [[-62, 34, .35], [-76, 26, .25]]) ln(g, [[(ex[0] + ex[1]) / 2 - w, y], [(ex[0] + ex[1]) / 2, y - 8, (ex[0] + ex[1]) / 2 + w, y]], 2.5, INK, (s.by || 0) > 14 ? q + .15 : q - .05);
  if (s.br > 10) { const x = (ex[0] + ex[1]) / 2; ln(g, [[x - 6, ey[0] - 34], [x - 2, ey[0] - 22]], 3, INK, .6); ln(g, [[x + 7, ey[0] - 34], [x + 4, ey[0] - 22]], 3, INK, .6); }
  if (s.vein) { ln(g, [[-20, -30], [-34, -44, -28, -58]], 3, '#9a2a24', .7); ln(g, [[-29, -46], [-40, -50, -46, -44]], 3, '#9a2a24', .7); ln(g, [[-30, 28], [-44, 34, -52, 26]], 2.5, INK, .35); }
  // mouth. Ordinary people have none at rest; leads keep a short line
  const mx = L ? 66 : 84, my = L ? 92 : 64; let m = a.talk ? 'talk' + a.talk : s.m || (L ? 'flat' : 'none'); if (legacy && !a.talk && !L) m = 'none'; if (legacy && !a.talk && L) m = 'flat'; if (o.beard && !a.talk && m === 'flat') m = 'none';
  if (o.mous) { const y = L ? 66 : 44, x = L ? 66 : 82; shape(g, poly([[x - 44, y + 18], [x - 26, y - 10, x, y], [x + 24, y - 10, x + 40, y + 14], [x + 18, y + 14, x, y + 10], [x - 20, y + 16, x - 44, y + 18]]), o.mous, [x - 44, y - 10, x + 40, y + 20], { lw: 3 }); }
  g.save(); g.translate(mx, my + (o.mous && !L ? 8 : 0)); const S = L ? 1.02 : 1; g.scale(S, S); if (o.beard && /press|side|smirk|smile|frown|wobble/.test(m)) { g.shadowColor = '#f0d6b8'; g.shadowBlur = 9; (M[m] || M.none)(g, p); } (M[m] || M.none)(g, p); g.restore();   // a light rim, or thin mouths vanish in a dark beard
  if (/grin|shout|teeth/.test(m)) ln(g, [[mx - 46, my - 22], [mx - 56, my - 6, mx - 48, my + 12]], 3, INK, .5);
  if (o.glasses) { for (const x of ex) { g.strokeStyle = '#2c2430'; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 27, ey[0] - 18, 54, 38, 12); g.stroke(); } ln(g, [[ex[0] + 27, ey[0] - 4], [(ex[0] + ex[1]) / 2, ey[0] - 8, ex[1] - 27, ey[0] - 4]], 5, '#2c2430', 1); ln(g, [[ex[0] - 27, ey[0] - 6], [-84, ey[0] - 14]], 5, '#2c2430', 1); }
  if (s.sweat) { drop(g, -16, -22 + p * 9, 1.05, 1 - p * .12); drop(g, 146, -36 + ((p + 2) % 4) * 8, .8); }
  if (s.tear) { const q = p * 11; drop(g, ex[0] - 16, ey[0] + 34 + q, .8, 1 - p * .1); if (s.blush) drop(g, ex[1] + 18, ey[1] + 32 + ((p + 2) % 4) * 9, .7); }
  g.restore();
}
// animals act with the eyes only: whites, pupils, a lid or a brow line. e: [[x, y, r, pupil dx, dy], far first]
function beastEyes(g, e, a, coat, hooded) {
  const s = EX[a.face || 'neutral'] || {}, gz = a.gaze || [0, 0], big = s.eye === 'big' ? 1.32 : s.eye === 'white' ? 1.16 : 1, sm = s.eye === 'big' || s.eye === 'white' ? .7 : 1;
  e.forEach(([x, y, r, px, py], i) => { const R = r * big; if (a.blink || s.eye === 'arc') { dot(g, x, y, R + 4, R + 4, INK); dot(g, x, y, R, R, shade(coat, .08)); return ln(g, [[x - R + 3, y + 2], [x, y + (s.eye === 'arc' ? -R : R) * .6, x + R - 3, y + 2]], 5, INK, 1); }
    dot(g, x, y, R + 4.5, R + 4.5, INK); dot(g, x, y, R, R, '#fffdf6'); if (s.eye === 'x') return X(g, x, y, R * .5); if (gz[0] || gz[1]) { px = gz[0] * r * .42; py = gz[1] * r * .42; } dot(g, x + px, y + py, 7.5 * sm * (r / 26 + .15), 8.5 * sm * (r / 26 + .15));
    const lid = Math.max(s.lid || 0, hooded || 0, s.br > 5 ? .32 : 0); if (lid) { g.save(); g.beginPath(); g.ellipse(x, y, R + 1, R + 1, 0, 0, TAU); g.clip(); const t = s.br > 5 ? (i ? 9 : -9) : s.br < -5 || hooded ? (i ? -7 : 7) : 0; g.beginPath(); g.moveTo(x - R - 4, y - R - 6); g.lineTo(x + R + 4, y - R - 6); g.lineTo(x + R + 4, y - R + 2 * R * lid + t); g.lineTo(x - R - 4, y - R + 2 * R * lid - t); g.closePath(); g.fillStyle = shade(coat, .06); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.restore(); }
    if (s.br && !lid) { const t = s.br > 0 ? 9 : -9; ln(g, [[x - R, y - R - 10 - t * (i ? 1 : -1) * -1], [x + R, y - R - 10 + t * (i ? 1 : -1) * -1]], 7, INK, 1); } });
}
// moods for a crowd: neighbours never wear the same face at the same moment
const MOOD = { calm: ['neutral', 'plain', 'smile', 'neutral', 'suspicious', 'neutral'], worry: ['worried', 'neutral', 'nervous', 'worried', 'sad', 'worried'], shock: ['shock', 'gasp', 'gasp', 'shock', 'scared', 'gasp'], joy: ['happy', 'smile', 'happy', 'relief', 'happy', 'gasp'], anger: ['angry', 'suspicious', 'shout', 'angry', 'teeth', 'angry'], stern: ['angry', 'suspicious', 'determined', 'angry'], doubt: ['confused', 'suspicious', 'neutral', 'confused', 'gasp'], tired: ['tired', 'strain', 'tired', 'determined'], sad: ['sad', 'worried', 'sad', 'worried'], fear: ['scared', 'worried', 'gasp', 'nervous'] };
Object.assign(PUP, { EX, MOOD, drawFace, beastEyes });
})();
