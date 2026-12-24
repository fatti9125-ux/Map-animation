
// Round-head cartoon cast (house character style). People, horse, elephant and pig with the same joint names as puppets.js, so poses, crowds and props keep working.
// People: a round head as tall as the body, bead eyes, wedge brows, a cloth body narrower than the head with a wavy hem, ONE flat base block (no separate legs),
// and TWO thin curved stick arms, always both in front of the clothes. Leads (lead: {...}) get their own head contour, ear, nose and narrow eyes.
// Units: puppet px (400 = 1 m), y down, hip at 0, ground at +310.
(() => {
const { shade, rng, lerp, clamp } = E, { poly, INK, human } = PUP, S = 400, G = 310;
const lum = c => { const n = parseInt((c.length === 4 ? c.replace(/\w/g, '$&$&') : c).slice(1, 7), 16); return .3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255); };
const ln = (g, pts, w = 3, c = INK, a = .7) => { g.save(); g.globalAlpha *= a; g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 2 ? g.lineTo(...p) : p.length === 4 ? g.quadraticCurveTo(...p) : g.bezierCurveTo(...p); g.stroke(); g.restore(); };
const dot = (g, x, y, rx, ry = rx, c = INK, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); };
// a filled shape: flat colour, soft side shade, faint cloth grain, thin ink contour. open: stroke only these lines (so limbs grow out of the body without a seam)
function shape(g, path, col, b, o = {}) {
  g.save(); g.beginPath(); path(g); g.fillStyle = col; g.fill(); g.save(); g.clip();
  const w = g.createLinearGradient(b[0], 0, b[2], 0), k = o.sh ?? 1; w.addColorStop(0, `rgba(25,14,34,${.24 * k})`); w.addColorStop(.35, 'rgba(25,14,34,0)'); w.addColorStop(.72, `rgba(255,248,228,${.07 * k})`); w.addColorStop(1, `rgba(25,14,34,${.13 * k})`); g.fillStyle = w; g.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
  if (o.grain) { const r = rng(o.grain); for (let i = 0; i < (o.n ?? 70); i++) { const x = lerp(b[0], b[2], r()), y = lerp(b[1], b[3], r()), L = 14 + 34 * r(); ln(g, [[x, y], [x + (o.gx ?? 1), y + L * .5, x + (o.gx ?? 1) * 2, y + L]], 1.5 + 2 * r(), r() < .3 ? '#fff4dc' : '#1a1020', .055); } }
  if (o.in) o.in(g); g.restore();
  if (o.open) for (const l of o.open) ln(g, l, o.lw ?? 5.5, INK, 1); else if (o.lw !== 0) { g.beginPath(); path(g); g.strokeStyle = INK; g.lineWidth = o.lw ?? 5.5; g.lineJoin = g.lineCap = 'round'; g.stroke(); }
  g.restore();
}
// ---------------------------------------------------------------- heads (origin = head centre; the neck joint is at y = +128)
const R = 150, CY = -128;
const circle = q => q.ellipse(0, 0, R, R, 0, 0, 7);
// a lead's own contour, three-quarter view facing right: dome, brow, cheek, chin, jaw
const LEAD = { dw: 128, top: -158, cheek: 124, jaw: 84, chin: 146, cw: 40 };
const leadPath = l => q => { const { dw, top, cheek, jaw, chin, cw } = l; q.moveTo(-dw, -24); q.bezierCurveTo(-dw, -110, -84, top, 0, top); q.bezierCurveTo(84, top, dw - 4, -112, dw - 8, -34); q.bezierCurveTo(dw - 12, -14, cheek - 4, 0, cheek, 24); q.bezierCurveTo(cheek + 6, 62, jaw + 32, chin - 38, 44 + cw, chin - 6); q.quadraticCurveTo(46, chin + 12, 44 - cw, chin - 4); q.bezierCurveTo(-jaw + 40, chin - 16, -jaw - 4, 92, -dw + 26, 46); q.quadraticCurveTo(-dw + 4, 18, -dw, -24); q.closePath(); };
const HATS = 'stahl peak fedora kettle nasal helm galea cent ghelm crown'.split(' '), LONG = 'modern swept braid knot hair'.split(' ');
function headArt(o, seed) { return g => {
  g.save(); g.translate(0, CY);
  const r = rng(seed), L = o.lead && { ...LEAD, ...(o.lead === 1 ? {} : o.lead) }, skin = o.skin || '#efd3b6', gear = o.gear || 'crop', hc = o.hair || '#4a3424', con = L ? leadPath(L) : circle, bb = [-R, -170, R, 170], cloth = o.scarf || o.hood || '#8a6a4a';
  const wrap = /kerchief|scarf|hood|coif/.test(gear), hairG = HATS.includes(gear) ? (o.hairG || 'crop') : gear;
  // behind the head: long hair, headcloth, plumes
  if (LONG.includes(gear)) shape(g, poly([[-60, -130], [-170, -120, -164, 10], [-160, 90, -176, 150], [-140, 172, -118, 156], [-96, 176, -70, 152], [-40, 150, -20, 90], [20, -40, -60, -130]]), hc, [-180, -140, 20, 176], { grain: seed + 1, n: 60 });
  if (gear === 'braid') shape(g, poly([[-120, 90], [-168, 130, -140, 190], [-150, 230, -118, 262], [-92, 226, -100, 180], [-84, 130, -96, 90]]), hc, [-160, 90, -80, 262], { grain: seed + 2 });
  if (wrap) shape(g, poly(gear === 'coif' ? [[-120, -40], [-158, 60, -132, 150], [-20, 186, 80, 146], [60, 40, -20, -60]] : [[-110, -80], [-176, 20, -168, 168], [-110, 188, -60, 164], [-10, 150, 20, 120], [40, 0, -110, -80]]), gear === 'coif' ? (o.metal || '#8f95a3') : cloth, [-176, -80, 80, 186], { grain: seed + 3 });
  const plume = o.plume || '#b3202a';
  if (gear === 'galea') shape(g, poly([[12, -190], [-10, -262, -74, -246], [-138, -226, -164, -140], [-124, -178, -84, -176], [-40, -176, 0, -168]]), plume, [-164, -262, 12, -140], { grain: seed + 4 });
  // the head
  shape(g, con, skin, bb, { sh: .55, in: q => { const e = q.createRadialGradient(30, -30, 40, 0, 0, R * 1.08); e.addColorStop(0, 'rgba(255,252,244,.12)'); e.addColorStop(.72, 'rgba(120,60,40,0)'); e.addColorStop(1, 'rgba(110,50,40,.2)'); q.fillStyle = e; q.fillRect(-180, -190, 360, 380); } });
  const inside = f => { g.save(); g.beginPath(); con(g); g.clip(); f(g); g.restore(); g.beginPath(); con(g); g.strokeStyle = INK; g.lineWidth = 5.5; g.stroke(); };
  // hair painted on the dome: a rough edge and brush grain, no outline of its own
  const hair = (pts, c = hc) => inside(q => { const edge = p => { q.beginPath(); poly(p)(q); q.fillStyle = c; q.fill(); }; edge(pts); q.save(); q.beginPath(); poly(pts)(q); q.clip(); for (let i = 0; i < 90; i++) { const x = lerp(-160, 160, r()), y = lerp(-170, 130, r()); ln(q, [[x, y], [x - 14, y + 10, x - 20, y + 30]], 2 + 2 * r(), r() < .5 ? shade(c, .28) : shade(c, -.35), .3); } q.restore(); q.save(); for (let i = 1; i < pts.length; i++) if (pts[i].e) { const a = pts[i - 1].slice(-2), b = pts[i], n = 16; for (let j = 0; j < n; j++) { const t = (j + r()) / n, u = 1 - t, X = b.length === 4 ? u * u * a[0] + 2 * u * t * b[0] + t * t * b[2] : lerp(a[0], b[0], t), Y = b.length === 4 ? u * u * a[1] + 2 * u * t * b[1] + t * t * b[3] : lerp(a[1], b[1], t); ln(q, [[X - 5, Y - 9], [X + 3 * r(), Y + 8 * r()]], 4, c, .8); } } q.restore(); });
  const E1 = (...p) => Object.assign(p, { e: 1 });
  const cap = () => hair([[-190, 76], E1(-108, 74), E1(-92, 20, -96, -14), E1(-70, -70, 0, -84), E1(80, -96, 142, -66), [190, -190], [-190, -190]]);
  const H = { receding: () => hair([[-190, 60], E1(-104, 58), E1(-78, 24, -92, -18), E1(-84, -52, -122, -78), [-190, -90]]), bald: () => {}, crop: cap, linen: () => { inside(q => { q.beginPath(); poly([[-190, 10], [-60, -20, 30, -66], [100, -96, 180, -84], [180, -200], [-190, -200]])(q); q.fillStyle = '#ebe3cd'; q.fill(); ln(q, [[-150, 0], [-60, -20, 30, -66], [100, -96, 160, -84]], 4, INK, 1); ln(q, [[-80, -110], [-20, -100, 40, -120]], 3, INK, .35); }); } };
  if (!wrap) (H[hairG] || cap)();
  if (gear === 'knot') shape(g, q => q.ellipse(-118, -112, 44, 38, -.5, 0, 7), hc, [-166, -154, -70, -70], { grain: seed + 5, n: 30 });
  if (wrap) { const c = gear === 'coif' ? (o.metal || '#8f95a3') : cloth; inside(q => { q.beginPath(); poly([[-190, 190], [-60, 170], [-70, 70, -52, 0], [-30, -78, 50, -84], [110, -88, 160, -62], [190, -200], [-190, -200]])(q); q.fillStyle = c; q.fill(); if (gear === 'coif') { q.save(); q.clip(); mailTex(q, [-160, -160, 150, 150]); q.restore(); } ln(q, [[-60, 170], [-70, 70, -52, 0], [-30, -78, 50, -84], [110, -88, 160, -62]], 4.5, INK, 1); ln(q, [[-120, -60], [-60, -100, 0, -120]], 3, INK, .35); ln(q, [[-130, 0], [-100, 30, -104, 90]], 3, INK, .35); }); }
  // beard: hugs the jaw, rough edge
  if (o.beard) { const c = o.beard; inside(q => { q.beginPath(); poly(L ? [[-96, 30], [-60, 40, -44, 78], [20, 60, 60, 66], [104, 60, 134, 30], [170, 200], [-150, 200]] : [[-112, 20], [-84, 30, -66, 66], [-20, 66, 24, 58], [74, 44, 150, 50], [170, 190], [-150, 190]])(q); q.fillStyle = c; q.fill(); for (let i = 0; i < 60; i++) { const x = lerp(-90, 130, r()), y = lerp(56, 150, r()); ln(q, [[x, y], [x + 4, y + 20]], 3, r() < .5 ? shade(c, .22) : shade(c, -.35), .3); } }); }
  // a lead's ear (the face itself is a separate, swappable layer: engine/faces.js)
  if (L && (!HATS.includes(gear) || /stahl|peak|fedora|crown/.test(gear))) { shape(g, poly([[-84, -14], [-124, -34, -122, 10], [-116, 46, -84, 34]]), skin, [-124, -34, -80, 46], { sh: .3, lw: 4.5, open: [[[-84, -14], [-124, -34, -122, 10], [-116, 46, -86, 34]]] }); ln(g, [[-94, 0], [-110, -4, -106, 18]], 3, INK, .6); }
  g.restore();
}; }
const contour = o => o.lead ? leadPath({ ...LEAD, ...(o.lead === 1 ? {} : o.lead) }) : circle;
const hatLayer = (o, seed) => g => { g.save(); g.translate(0, CY); hatArt(g, o.gear || 'crop', o, seed, o.plume || '#b3202a'); g.restore(); };
function mailTex(q, b) { q.save(); q.strokeStyle = '#20202a'; q.lineWidth = 2.2; q.globalAlpha = .5; for (let y = b[1], j = 0; y < b[3]; y += 11, j++) for (let x = b[0] + (j % 2) * 7; x < b[2]; x += 14) { q.beginPath(); q.arc(x, y, 6, .2, 2.9); q.stroke(); } q.restore(); }
function hatArt(g, gear, o, seed, plume) {
  const B = [-R - 20, -200, R + 20, 20], bronze = o.metal || '#c2a052', steel = o.metal || '#8f95a3', shine = q => { ln(q, [[-60, -136], [0, -170, 66, -138]], 16, '#fff8e0', .26); ln(q, [[-128, -60], [-126, -100, -100, -124]], 10, '#fff8e0', .16); };
  const dome = (c, y = -40, w = 158, h = 0) => shape(g, poly([[-w, y], [-w - 4, -150 - h, -20, -172 - h], [w - 12, -184 - h, w, y], [70, y - 26, 0, y - 24], [-80, y - 22, -w, y]]), c, [-w, -190 - h, w, y], { in: shine, grain: seed + 6, n: 40 });
  const rivets = (pts, c = '#5a4420') => pts.forEach(p => dot(g, p[0], p[1], 4.5, 4.5, c));
  const D = {
    stahl: () => { const c = o.metal || '#5e6650'; shape(g, poly([[-176, 14], [-168, -34, -156, -52], [-150, -176, 6, -178], [146, -176, 152, -58], [174, -44], [100, -58, 20, -54], [-70, -50, -118, -6], [-150, 2, -176, 14]]), c, [-176, -180, 174, 14], { in: q => { shine(q); ln(q, [[-152, -44], [-60, -84, 40, -84], [110, -84, 152, -64]], 3, INK, .4); }, grain: seed + 6, n: 40 }); dot(g, -84, -96, 6, 6, shade(c, -.4)); ln(g, [[-112, -6], [-86, 84, -10, 142]], 5, '#3a2a20', 1); },
    peak: () => { const c = o.hat || '#59604c', b = o.band || '#2f3a2c'; shape(g, poly([[-140, -72], [-176, -128, -120, -152], [-20, -196, 110, -178], [178, -160, 146, -84]]), c, [-176, -196, 170, -70], { in: q => ln(q, [[-120, -128], [0, -168, 140, -150]], 4, '#fff4dc', .18), grain: seed + 6, n: 30 }); shape(g, poly([[-142, -56], [-144, -92], [0, -118, 148, -92], [148, -56], [0, -82, -142, -56]]), b, [-144, -120, 148, -56]); shape(g, poly([[60, -72], [130, -76, 150, -62], [196, -44, 188, -30], [150, -46, 74, -54]]), '#211d24', [60, -76, 196, -30], { in: q => ln(q, [[110, -64], [150, -58, 176, -42]], 4, '#fff', .3) }); dot(g, 84, -132, 12, 13, INK); dot(g, 84, -132, 8, 9, '#dcb24a'); ln(g, [[40, -88], [100, -92, 146, -74]], 4, '#dcb24a', .9); },
    fedora: () => { const c = o.hat || '#4d4238'; shape(g, poly([[-198, -58], [-110, -98, 0, -96], [120, -98, 204, -70], [190, -46, 120, -56], [0, -66, -110, -52], [-180, -36, -198, -58]]), c, [-198, -100, 204, -36], { grain: seed + 6, n: 30 }); shape(g, poly([[-116, -86], [-128, -176, -70, -204], [-10, -186, 24, -200], [100, -214, 112, -88], [0, -76, -116, -86]]), c, [-128, -212, 114, -78], { in: q => { q.beginPath(); poly([[-130, -120], [0, -106, 130, -122], [130, -70], [-130, -70]])(q); q.fillStyle = shade(c, -.45); q.fill(); ln(q, [[-30, -196], [-6, -160, 30, -194]], 4, INK, .4); }, grain: seed + 7, n: 30 }); },
    kettle: () => { dome(steel, -58, 136); shape(g, poly([[-196, -34], [-120, -86, 0, -88], [120, -86, 198, -40], [110, -58, 0, -56], [-110, -54, -196, -34]]), steel, [-196, -88, 198, -34], { in: shine }); },
    nasal: () => { shape(g, poly([[-152, -34], [-150, -140, 0, -204], [148, -140, 150, -46], [60, -66, 0, -62], [-80, -58, -152, -34]]), steel, [-152, -204, 150, -34], { in: q => { shine(q); ln(q, [[0, -200], [6, -120, 4, -64]], 4, INK, .4); }, grain: seed + 6, n: 40 }); shape(g, poly([[70, -64], [92, -64], [94, 34], [82, 42], [72, 34]]), steel, [70, -64, 94, 42]); },
    helm: () => { shape(g, poly([[-156, 126], [-164, -60, -132, -148], [0, -186, 136, -148], [166, -40, 156, 120], [20, 158, -156, 126]]), steel, [-164, -186, 166, 158], { in: shine, grain: seed + 6, n: 60 }); ln(g, [[-10, -14], [70, -22, 156, -18]], 13, INK, 1); ln(g, [[74, -168], [92, -20, 88, 136]], 6, '#d8b048', 1); for (const [x, y] of [[30, 50], [54, 54], [30, 76], [54, 80], [116, 50], [136, 46], [116, 76], [136, 72]]) dot(g, x, y, 5); },
    crown: () => { const c = '#e0b440'; shape(g, poly([[-132, -84], [-150, -180], [-96, -132], [-60, -202], [-18, -140], [28, -210], [62, -138], [112, -192], [104, -138], [148, -172], [134, -84], [0, -106, -132, -84]]), c, [-150, -210, 148, -84], { in: q => ln(q, [[-128, -100], [0, -122, 130, -100]], 5, INK, .35) }); for (const [x, c2] of [[-70, '#b3202a'], [4, '#2d6aa0'], [78, '#b3202a']]) { dot(g, x, -118, 11, 11, INK); dot(g, x, -118, 8, 8, c2); } },
    galea: () => { shape(g, poly([[-150, -40], [-196, -14, -190, 26], [-150, 18, -112, -4]]), shade(bronze, -.12), [-196, -40, -110, 26]); dome(bronze, -34, 154); shape(g, poly([[-26, -168], [-22, -196], [14, -198], [18, -170]]), bronze, [-26, -198, 18, -168]); shape(g, poly([[-150, -36], [-60, -76, 40, -70], [120, -66, 162, -36], [150, -20, 134, -28], [40, -48, -30, -44], [-100, -36, -140, -14]]), shade(bronze, .16), [-150, -76, 162, -14]); shape(g, poly([[-108, -34], [-56, -44], [-46, 40, -20, 90], [-40, 118, -70, 104], [-120, 40, -108, -34]]), bronze, [-120, -44, -20, 118], { grain: seed + 8, n: 20 }); rivets([[-82, -22], [-54, 84]]); },
    cent: () => { shape(g, poly([[-140, -104], [-160, -250, 0, -262], [160, -250, 142, -100], [100, -150, 0, -160], [-100, -150, -140, -104]]), plume, [-150, -262, 150, -146], { grain: seed + 9, n: 80, gx: 0 }); D.galea(); },
    ghelm: () => { shape(g, poly([[-12, -190], [-30, -256, 10, -262], [34, -240, 20, -190]]), plume, [-30, -262, 34, -190], { grain: seed + 9, n: 30 }); shape(g, poly([[-154, -34], [-146, -130, 0, -206], [146, -130, 154, -40], [60, -64, 0, -60], [-90, -56, -154, -34]]), bronze, [-154, -206, 154, -34], { in: q => { shine(q); ln(q, [[-150, -70], [0, -104, 150, -74]], 4, INK, .5); }, grain: seed + 6, n: 40 }); shape(g, poly([[-106, -42], [-58, -50], [-50, 40, -30, 82], [-70, 104, -96, 60], [-116, 10, -106, -42]]), bronze, [-116, -50, -30, 104]); } };
  if (D[gear]) D[gear]();
}
// ---------------------------------------------------------------- body: narrower than the head, cloth with folds and a wavy hem over one flat base block
function bodyArt(o, seed) { const col = o.col || '#6a6a6a', bare = o.leg && o.leg === o.skin || (o.cuirass && !o.leg), hem = o.long ? 282 : o.hem ?? 236, leg = o.leg || (o.long ? (o.shoe || '#3a2c28') : shade(col, -.3)); return g => {
  const r = rng(seed), B = [-116, -60, 116, G], fx = 26;
  if (o.cloak) shape(g, poly([[-70, -44], [-128, -30, -134, 60], [-150, 200, -160, 288], [-120, 300, -92, 286], [-40, 296, 20, 280], [30, 60, 0, -40]]), o.cloak, [-160, -44, 30, 300], { grain: seed + 1, in: q => { ln(q, [[-120, 20], [-134, 150, -132, 284]], 4, INK, .4); } });
  // base block: both legs as one flat shape
  shape(g, poly([[-97, hem - 24], [-99, G - 3], [99, G - 3], [97, hem - 24]]), leg, [-100, hem - 24, 100, G], { sh: .7, in: q => { if (!bare && !o.long) { ln(q, [[4, hem], [6, G]], 4, INK, .55); if (o.legCk) for (let x = -90; x < 100; x += 26) ln(q, [[x, hem - 20], [x, G]], 5, o.legCk, .6); q.fillStyle = o.shoe || '#2a2224'; q.fillRect(-120, G - 17, 240, 20); ln(q, [[-110, G - 17], [110, G - 17]], 3, INK, .8); } } });
  const wav = [[108, hem]]; for (let i = 0, n = 6; i < n; i++) { const x0 = 108 - i * 36, x1 = x0 - 36; wav.push([(x0 + x1) / 2, hem + (i % 2 ? -7 : 9), x1, hem + (i % 2 ? 1 : -1)]); }
  const body = poly([[-86, -10], [-88, -52, -46, -56], [46, -56], [88, -52, 88, -10], [92, 90, 108, hem], ...wav.slice(1), [-94, 90, -86, -10]]);
  shape(g, body, col, B, { grain: seed + 2, in: q => {
    if (o.check) { for (let x = -110; x < 120; x += 38) ln(q, [[x, -60], [x - 6, hem + 10]], 11, o.check, .45); for (let y = -30; y < hem; y += 38) ln(q, [[-120, y], [120, y + 4]], 11, o.check, .45); } if (o.stripe) for (let x = -84; x < 110; x += 42) ln(q, [[x * .84, -60], [x, 90, x * 1.08, hem + 10]], 9, o.stripe, .7);
    // folds falling from the belt or the shoulders
    for (const [x, y0] of [[-66, 120], [-24, 150], [44, 130], [78, 150]]) ln(q, [[x * .9, y0 + 20 * r()], [x + 5, (y0 + hem) / 2, x * 1.06, hem - 4]], 3, INK, .3);
    if (o.long) for (const x of [-46, 8, 60]) ln(q, [[x * .9, 90], [x - 6, 180, x * 1.05, hem]], 3, INK, .3);
    if (o.trim) ln(q, [[-120, hem - 10], [0, hem - 4, 120, hem - 10]], 18, o.trim, 1);
    if (o.mailT || o.shirt) { const y1 = o.mailT ? hem - 34 : 128; q.save(); q.beginPath(); q.rect(-130, -70, 260, y1 + 70); q.fillStyle = typeof o.shirt === 'string' && o.shirt[0] === '#' ? shade('#8f95a3', -.08) : '#8f95a3'; q.fill(); q.clip(); mailTex(q, [-120, -56, 120, y1]); q.restore(); ln(q, [[-120, y1], [120, y1]], 4, INK, .9); }
    if (o.cuirass) { const c = o.cuirass; q.fillStyle = c; q.beginPath(); poly([[-120, -70], [120, -70], [120, 104], [40, 128, 0, 126], [-60, 126, -120, 104]])(q); q.fill(); const gr = q.createLinearGradient(-100, 0, 100, 0); gr.addColorStop(0, 'rgba(60,30,10,.35)'); gr.addColorStop(.5, 'rgba(255,245,200,.25)'); gr.addColorStop(1, 'rgba(60,30,10,.2)'); q.fillStyle = gr; q.fill(); ln(q, [[-58, 8], [-18, 44, 22, 14], [58, 42, 88, 6]], 4, INK, .55); ln(q, [[22, 14], [24, 60, 22, 112]], 3.5, INK, .45); for (const y of [56, 84]) { ln(q, [[-26, y], [0, y + 9, 18, y]], 3, INK, .35); ln(q, [[28, y], [48, y + 9, 66, y]], 3, INK, .35); } ln(q, [[-120, 104], [-60, 126, 0, 126], [40, 128, 120, 104]], 4.5, INK, 1); }
    if (o.cuirass || o.shirt) { const y = o.cuirass ? 118 : 130; for (let x = -104; x < 110; x += 26) { q.beginPath(); poly([[x, y], [x + 21, y], [x + 23, y + 62], [x + 11, y + 70], [x - 1, y + 62]])(q); q.fillStyle = o.strip || (o.cuirass ? '#8a3226' : '#7a4a2c'); q.fill(); ln(q, [[x, y], [x - 1, y + 62], [x + 11, y + 70], [x + 23, y + 62], [x + 21, y]], 3, INK, .8); ln(q, [[x + 5, y + 50], [x + 17, y + 50]], 4, '#d8b048', .9); } }
    if (o.drape) { q.beginPath(); poly([[-120, -60], [-30, -60], [30, 70, 120, 84], [120, 190], [-20, 170, -120, 40]])(q); q.fillStyle = shade(col, .25); q.fill(); for (const [a, b] of [[-60, 78], [-86, 112], [-110, 146]]) ln(q, [[a, -56], [a + 60, b - 10, 120, b + 14]], 3, INK, .4); ln(q, [[-28, -58], [30, 74, 120, 88]], 12, o.drape, 1); ln(q, [[-120, 44], [-20, 174, 120, 188]], 12, o.drape, 1); }
    if (o.emblem) { const c = o.emC || '#e6b83e'; if (o.emblem === 'chev') for (const y of [10, 44]) ln(q, [[-50, y + 34], [10, y], [70, y + 34]], 15, c, 1); else { dot(q, 10, 40, 34, 40, c); ln(q, [[-10, 20], [10, 60], [30, 20]], 6, INK, .7); } }
    // twentieth-century clothes
    if (o.tie || o.bow || o.lapel) { q.fillStyle = o.shirtC || '#f1ebde'; q.beginPath(); poly([[fx - 40, -60], [fx, 52], [fx + 36, -60]])(q); q.fill(); if (o.tie) { q.beginPath(); poly([[fx - 9, -40], [fx + 8, -40], [fx + 11, 26], [fx, 44], [fx - 11, 26]])(q); q.fillStyle = o.tie; q.fill(); ln(q, [[fx - 9, -40], [fx - 11, 26], [fx, 44], [fx + 11, 26], [fx + 8, -40]], 3, INK, .9); } for (const s of [-1, 1]) { q.beginPath(); poly([[fx + s * 38, -60], [fx + s * 58, 0], [fx + s * 34, 8], [fx, 70], [fx, 50]])(q); q.fillStyle = shade(col, s < 0 ? .1 : .16); q.fill(); ln(q, [[fx + s * 38, -60], [fx, 50], [fx, 70], [fx + s * 34, 8], [fx + s * 58, 0], [fx + s * 38, -60]], 3, INK, .75); } ln(q, [[fx, 68], [fx + 4, 150, fx + 2, hem]], 3.5, INK, .65); }
    if (o.bow) { for (const s of [-1, 1]) { q.beginPath(); poly([[fx, -24], [fx + s * 28, -40], [fx + s * 28, -8]])(q); q.fillStyle = o.bow; q.fill(); ln(q, [[fx, -24], [fx + s * 28, -40], [fx + s * 28, -8], [fx, -24]], 3, INK, .9); } for (const [x, y] of [[-18, -26], [18, -20], [16, -30], [-20, -16]]) dot(q, fx + x, y, 2.6, 2.6, '#efe8d4'); }
    if (o.buttons) { if (!(o.tie || o.bow || o.lapel)) { q.beginPath(); poly([[fx - 40, -60], [fx - 30, -14], [fx, -30], [fx + 28, -14], [fx + 36, -60]])(q); q.fillStyle = shade(col, -.28); q.fill(); ln(q, [[fx - 40, -60], [fx - 30, -14], [fx, -30], [fx + 28, -14], [fx + 36, -60]], 3, INK, .8); ln(q, [[fx, -28], [fx + 4, 100, fx + 2, hem]], 3.5, INK, .55); for (const [x, y] of [[-54, 34], [58, 34], [-58, 146], [62, 146]]) { q.beginPath(); q.roundRect(x - 19, y, 38, 34, 5); q.fillStyle = shade(col, .08); q.fill(); ln(q, [[x - 19, y], [x - 19, y + 34], [x + 19, y + 34], [x + 19, y]], 2.6, INK, .55); ln(q, [[x - 20, y], [x, y + 13], [x + 20, y]], 3, INK, .65); } } for (let y = o.tie || o.bow || o.lapel ? 90 : 0; y < hem - 20; y += 44) { dot(q, fx + 13, y, 6, 6, INK); dot(q, fx + 13, y - 1, 4.2, 4.2, '#c8b070'); } }
    if (o.belt && o.belt !== col) { ln(q, [[-120, 106], [0, 114, 120, 106]], 21, INK, 1); ln(q, [[-120, 106], [0, 114, 120, 106]], 14, o.belt, 1); q.fillStyle = '#d0ab52'; q.strokeStyle = INK; q.lineWidth = 3; q.beginPath(); q.roundRect(fx - 13, 96, 26, 28, 4); q.fill(); q.stroke(); }
    // shadow of the head on the shoulders
    q.save(); q.globalAlpha = .22; q.beginPath(); q.ellipse(4, -58, 116, 44, 0, 0, 7); q.fillStyle = '#1a1020'; q.fill(); q.restore();
  } });
  if (o.torque) ln(g, [[-30, -28], [16, -6, 62, -30]], 9, '#e0b440', 1);
  if (o.mantle) shape(g, poly([[-94, -20], [-92, -58, -40, -58], [70, -58], [104, -40, 100, 20], [50, 70, 0, 60], [-70, 50, -94, -20]]), o.mantle, [-100, -58, 104, 70], { grain: seed + 5, in: q => ln(q, [[-60, -40], [-20, 20, 60, 40]], 3, INK, .4) });
  if (o.cloak) { shape(g, poly([[-94, 8], [-98, -58, -30, -58], [20, -56, 60, -52], [20, -6, -40, 4], [-60, 40, -94, 8]]), o.cloak, [-98, -58, 60, 40], { grain: seed + 6 }); dot(g, 34, -36, 12, 12, INK); dot(g, 34, -36, 8.5, 8.5, '#dcb24a'); }
}; }
// ---------------------------------------------------------------- arms: two thin curved strokes, no hand blob. Three short pieces share the elbow bend, so the arm curves instead of snapping
const AU = 76, AM = 34, AF = 82, AW = 11;
const arm = (L, bow, rim) => g => { if (rim) { g.save(); g.globalAlpha = .5; g.strokeStyle = '#e9dcc4'; g.lineWidth = AW + 5; g.lineCap = 'butt'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(bow, L / 2, 0, L); g.stroke(); g.restore(); } ln(g, [[0, 0], [bow, L / 2, 0, L]], AW, '#17100f', 1); };
function toon(o = {}, seed = 1) {
  const rim = lum(o.cuirass || o.col || '#6a6a6a') < 72, box = L => [-24, -14, 24, L + 14], full = human({ ...o, mouth: 0, _raw: 1 }, seed), K = .78;
  const item = it => ({ ...it, at: [0, AF], b: it.b.map(v => v * K), d: g => { g.scale(K, K); it.d(g); } });
  const P = {
    torso: { par: null, at: [0, 0], b: [-172, -70, 126, G + 8], z: 0, d: bodyArt(o, seed) },
    head: { par: 'torso', at: [4, -50], b: [-215, -400, 225, 150], z: 1, res: 1.3, d: headArt(o, seed + 20) },
    face: { par: 'head', at: [0, 0], b: [-215, -300, 235, 60], z: 1.1, res: 1.6, alt: 1, d: (g, a) => PUP.drawFace(g, o, seed + 29, a, contour(o)) },
    hat: { par: 'head', at: [0, 0], b: [-215, -400, 225, 150], z: 1.2, res: 1.3, d: hatLayer(o, seed + 20) },
    armB: { par: 'torso', at: [-66, -8], b: box(AU), z: 2, d: arm(AU, -5, rim), off: .34 }, midB: { par: 'armB', at: [0, AU], b: box(AM), z: 2.02, d: arm(AM, -2, rim) }, foreB: { par: 'midB', at: [0, AM], b: box(AF), z: 2.04, d: arm(AF, -4, rim) },
    armF: { par: 'torso', at: [68, -8], b: box(AU), z: 2.1, d: arm(AU, -4, rim), off: -.1 }, midF: { par: 'armF', at: [0, AU], b: box(AM), z: 2.12, d: arm(AM, -2, rim) }, foreF: { par: 'midF', at: [0, AM], b: box(AF), z: 2.14, d: arm(AF, -3, rim) } };
  if (full.itemF) P.itemF = { ...item(full.itemF), par: 'foreF', z: /letter|wtab|babe|basket|bundle|grain/.test(o.itemF) ? 2.2 : 2.08 };
  if (full.itemB) P.itemB = { ...item(full.itemB), par: 'foreB', z: /shield|scutum/.test(o.itemB) ? 2.3 : 1.98 };
  Object.defineProperty(P, 'round', { value: 1, writable: true }); return P;
}
// fit a pose to these bodies: rounded elbows, arms that clear the big head, a waddle instead of leg swings, bigger animals
function adapt(P, a) {
  if (!P.round) return a; const q = { ...a }, n0 = v => v || 0;
  if (P.k) q.y = n0(a.y) * P.k;
  if (P.torso) {
    let F = n0(a.armF), B = n0(a.armB), fF = n0(a.foreF), fB = n0(a.foreB);
    if (F < -1.7) F = -1.7 + (F + 1.7) * .5; if (a.up) { B = 2.15 + (n0(a.armB) + 2.6); fB = .3; F += .1; } else if (B < -1.7) B = -1.7 + (B + 1.7) * .5;
    if (!a.up) B += P.armB.off; F += P.armF.off;
    const comp = (it, nw, old) => { if (typeof a[it] === 'number') q[it] = a[it] - (nw - old); }; comp('itemF', F + fF, n0(a.armF) + n0(a.foreF)); comp('itemB', B + fB, n0(a.armB) + n0(a.foreB));
    Object.assign(q, { armF: F, armB: B, midF: fF * .5, foreF: fF * .5, midB: fB * .5, foreB: fB * .5 });
    if (P.body) q.torso = n0(a.torso) * .45; else if (a.kn) { q.y = PUP.HIP - .02; q.torso = n0(a.torso) + .16; q.head = n0(a.head) + .1; } else if (a.go) { q.y = PUP.HIP + .03 * Math.abs(n0(a.legF)); q.torso = n0(a.torso) * .7 - n0(a.legF) * .13; } else if (!a.lie) q.y = Math.max(n0(a.y), a.y < .6 ? a.y : PUP.HIP);
  }
  return q;
}
// ---------------------------------------------------------------- animals: correct skeletons, thin contour, limbs that grow out of the body
const limb = (col, L, R2, b, o = {}) => g => shape(g, q => { q.moveTo(...L[0]); for (const p of L.slice(1)) p.length === 2 ? q.lineTo(...p) : q.quadraticCurveTo(...p); const RR = R2; q.lineTo(...RR[0].slice(-2)); for (const p of RR.slice(1)) p.length === 2 ? q.lineTo(...p) : q.quadraticCurveTo(...p); q.closePath(); }, col, b, { sh: 0, open: [L, R2], ...o });
// horse (origin: barrel centre, hooves at +485)
function toonHorse(o = {}, seed = 1) {
  const c = o.col || '#9a5a30', mane = o.mane || shade(c, -.45), D = shade(c, -.2), hoof = '#8d8a90', r = rng(seed), P = {};
  const hoofArt = (g, y) => shape(g, poly([[-19, y - 6], [-26, y + 26], [30, y + 26], [22, y - 6]]), hoof, [-26, y - 6, 30, y + 26], { lw: 5 });
  const foreUp = k => limb(k, [[-50, -46], [-38, 40, -25, 96], [-28, 130, -23, 160]], [[24, 160], [27, 130, 25, 100], [44, 40, 50, -40]], [-52, -60, 52, 170]);
  const foreLo = (k, sock) => g => { hoofArt(g, 186); limb(k, [[-23, -8], [-27, 14, -17, 40], [-14, 110, -15, 150], [-24, 166, -20, 184]], [[23, 184], [26, 166, 14, 148], [15, 90, 17, 40], [27, 10, 24, -8]], [-28, -10, 28, 190], { in: q => { if (sock) { q.fillStyle = '#efe6d6'; q.fillRect(-40, 118, 80, 80); } } })(g); ln(g, [[-10, 12], [2, 18, 14, 10]], 3, INK, .4); };
  const hindUp = k => limb(k, [[-96, -70], [-104, 30, -66, 104], [-52, 150, -56, 196]], [[-4, 206], [-2, 160, 22, 110], [74, 40, 78, -60]], [-106, -80, 80, 214]);
  const hindLo = (k, sock) => g => { hoofArt(g, 204); limb(k, [[-28, -20], [-34, 6, -20, 40], [-14, 110, -15, 168], [-24, 184, -20, 202]], [[23, 202], [26, 184, 14, 166], [16, 100, 20, 46], [32, 10, 26, -14]], [-34, -22, 32, 206], { in: q => { if (sock) { q.fillStyle = '#efe6d6'; q.fillRect(-40, 130, 80, 80); } } })(g); };
  const leg = (n, at, z, up, lo, kn) => { P[n] = { par: 'body', at, b: [-112, -90, 90, 222], z, d: up }; P[n + 'l'] = { par: n, at: kn, b: [-44, -30, 44, 240], z: z - .02, d: lo }; };
  leg('hB', [-150, 44], -2, hindUp(D), hindLo(D, o.socks), [-30, 206]); leg('fB', [214, 106], -1.8, foreUp(D), foreLo(D, o.socks), [0, 160]);
  P.tail = { par: 'body', at: [-300, -76], b: [-150, -40, 60, 380], z: -.5, d: g => { shape(g, poly([[30, -20], [-40, -40, -70, 40], [-100, 150, -86, 230], [-108, 300, -122, 340], [-84, 330, -76, 300], [-70, 340, -62, 366], [-40, 320, -44, 280], [-20, 310, -12, 320], [-10, 220, -26, 130], [-10, 60, 36, 24]]), mane, [-122, -40, 40, 366], { grain: seed + 1, n: 60 }); for (const x of [-60, -40]) ln(g, [[x + 30, 20], [x - 10, 130, x - 14, 280]], 3, INK, .4); } };
  P.body = { par: null, at: [0, 0], b: [-350, -240, 320, 200], z: 0, d: g => { shape(g, poly([[-316, -30], [-318, -136, -204, -150], [-120, -158, -50, -128], [20, -112, 90, -146], [170, -190, 250, -140], [306, -70, 284, 20], [262, 116, 184, 146], [80, 128, 0, 134], [-90, 128, -140, 98], [-190, 130, -250, 110], [-312, 70, -316, -30]]), c, [-318, -190, 300, 150], { sh: 0, grain: seed + 2, n: 40, in: q => { ln(q, [[-136, 104], [-112, 40, -150, -20]], 4, INK, .55); ln(q, [[128, 128], [96, 60, 122, -10]], 4, INK, .55); ln(q, [[206, 60], [230, 84, 262, 76]], 3, INK, .35); } });
    if (o.saddle) shape(g, poly([[-128, -146], [-40, -124, 76, -138], [92, 0, 86, 70], [-20, 92, -132, 66], [-140, -40, -128, -146]]), o.saddle, [-140, -146, 92, 92], { grain: seed + 3, in: q => { ln(q, [[-130, 50], [-20, 76, 88, 54]], 13, '#d8b048', 1); } }); } };
  leg('hF', [-216, 40], .4, hindUp(c), hindLo(c, o.socks), [-30, 206]); leg('fF', [150, 112], .4, foreUp(c), foreLo(c, o.socks), [0, 160]);
  P.neck = { par: 'body', at: [190, -90], b: [-190, -350, 160, 130], z: 1, d: g => { const t = []; let x = 62, y = -286; for (let i = 0; i < 5; i++) { const L = 58 + 40 * r(), dy = 34 + 22 * r(); t.push([x - L * .5, y - 6, x - L, y + dy]); x -= 20; y += 44; t.push([x - L * .35, y + 2, x - 4, y + 4]); } shape(g, poly([[70, -300], [40, -326, 16, -296], ...t, [-40, -40], [20, -120, 70, -300]]), mane, [-180, -330, 70, 10], { grain: seed + 4, n: 60, gx: -12 });
    limb(c, [[-104, -36], [-34, -86, -4, -180], [8, -250, 26, -286]], [[124, -262], [112, -180, 112, -110], [116, -40, 92, 60]], [-104, -290, 130, 64], { grain: seed + 5, n: 40 })(g); ln(g, [[74, -190], [60, -110, 30, -60]], 3, INK, .35); } };
  P.eyes = { par: 'head', at: [0, 0], b: [-30, -90, 170, 60], z: 1.22, res: 1.4, alt: 1, d: (g, a) => PUP.beastEyes(g, [[104, -12, 24, 7, -3], [36, -4, 28, -5, 5]], a, c) };
  P.head = { par: 'neck', at: [74, -262], b: [-90, -190, 240, 190], z: 1.2, d: g => {
    shape(g, poly([[40, -60], [36, -130, 66, -150], [92, -110, 84, -54]]), D, [36, -150, 92, -54], { lw: 5 });
    const h = poly([[-34, -48], [6, -84, 60, -76], [104, -64, 112, -10], [142, 40, 178, 74], [204, 100, 190, 134], [168, 164, 128, 146], [104, 134, 88, 112], [40, 104, 2, 84], [-52, 40, -34, -48]]);
    shape(g, h, c, [-50, -84, 204, 160], { sh: 0, in: q => { if (o.blaze) { q.beginPath(); poly([[50, -84], [84, -84], [96, -20, 128, 34], [160, 70, 164, 92], [140, 88, 116, 56], [70, 0, 50, -84]])(q); q.fillStyle = 'rgba(255,250,240,.92)'; q.fill(); } q.beginPath(); q.ellipse(164, 122, 52, 38, .7, 0, 7); q.fillStyle = 'rgba(40,20,20,.24)'; q.fill(); } });
    shape(g, poly([[-20, -56], [-46, -118, -22, -156], [18, -122, 22, -66]]), c, [-46, -156, 22, -56], { sh: 0, lw: 5, in: q => ln(q, [[-6, -70], [-22, -104, -18, -134]], 9, shade(c, -.4), .6) });
    shape(g, poly([[-8, -86], [30, -130, 60, -92], [78, -74, 74, -40], [58, -62, 46, -58], [40, -30, 26, -34], [24, -62, -8, -86]]), mane, [-8, -130, 78, -30], { lw: 4, grain: seed + 6, n: 20 });
    dot(g, 176, 104, 6, 10, INK, -.5); dot(g, 150, 98, 5, 8, INK, -.5); ln(g, [[178, 142], [150, 138, 128, 116]], 4, INK, .9); ln(g, [[30, 78], [66, 70, 74, 44]], 3, INK, .4);
    if (o.bridle) { const k = '#6a2f22'; ln(g, [[-16, -60], [-22, 10, 14, 82]], 8, k, 1); ln(g, [[146, 40], [126, 74, 110, 122]], 8, k, 1); ln(g, [[10, 62], [70, 74, 124, 84]], 7, k, 1); dot(g, 122, 84, 8, 8, '#d8b048'); } } };
  Object.defineProperties(P, { round: { value: 1, writable: true }, k: { value: 1.25, writable: true } }); return P;
}
function toonRider(ho = {}, hu = {}, seed = 1) {
  const P = toonHorse({ bridle: 1, saddle: '#7a3a2a', ...ho }, seed), Q = toon(hu, seed + 300);
  for (const n in Q) { const m = n === 'head' ? 'rhead' : n; P[m] = { ...Q[n], par: n === 'torso' ? 'body' : Q[n].par === 'head' ? 'rhead' : Q[n].par, z: 1.6 + Q[n].z * .3 }; }
  P.torso.at = [-36, -118 - G + 34]; P.torso.z = .7; return P;
}
// elephant (origin: barrel centre, feet at +620). o: col, cloth, trim, tower: 1 with crew: {a person from cast.js}
function toonElephant(o = {}, seed = 1) {
  const c = o.col || '#77747c', D = shade(c, -.2), P = {}, b = [-440, -400, 400, 330];
  const nails = (g, y, x0, x1, n) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / (n - 1)); g.beginPath(); g.ellipse(x, y, 13, 15, 0, PI0, PI2); g.closePath(); g.fillStyle = '#f1ebdf'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3.5; g.stroke(); } }, PI0 = Math.PI, PI2 = 2 * Math.PI;
  const crease = (q, y, w) => ln(q, [[-w, y], [0, y + 9, w, y - 2]], 3, INK, .35);
  const fUp = k => limb(k, [[-82, -80], [-76, 60, -56, 130], [-60, 190, -58, 236]], [[56, 236], [62, 180, 58, 130], [80, 40, 84, -70]], [-84, -80, 84, 240], { in: q => { crease(q, 196, 40); crease(q, 216, 44); } });
  const fLo = k => g => { limb(k, [[-58, -12], [-54, 90, -60, 170], [-74, 214, -66, 236]], [[-66, 236], [0, 246, 74, 238], [82, 200, 62, 160], [52, 80, 56, -12]], [-76, -12, 82, 246], { in: q => { crease(q, 14, 40); crease(q, 170, 46); } })(g); nails(g, 238, 4, 60, 3); };
  const hUp = k => limb(k, [[-140, -110], [-150, 60, -98, 150], [-78, 200, -80, 246]], [[36, 250], [44, 200, 60, 160], [116, 60, 112, -80]], [-150, -110, 116, 256], { in: q => { ln(q, [[-60, 180], [-20, 194, 30, 178]], 3, INK, .35); } });
  const hLo = k => g => { limb(k, [[-58, -16], [-74, 20, -56, 90], [-50, 170, -68, 206], [-76, 226, -66, 244]], [[-66, 244], [0, 254, 74, 246], [84, 208, 60, 170], [46, 90, 58, -12]], [-76, -16, 84, 254], { in: q => { crease(q, 26, 40); crease(q, 178, 46); } })(g); nails(g, 246, 2, 60, 3); };
  const leg = (n, at, z, up, lo, kn) => { P[n] = { par: 'body', at, b: [-160, -120, 130, 268], z, d: up }; P[n + 'l'] = { par: n, at: kn, b: [-90, -30, 100, 270], z: z - .02, d: lo }; };
  leg('hB', [-130, 130], -2, hUp(D), hLo(D), [-22, 242]); leg('fB', [250, 144], -1.8, fUp(D), fLo(D), [0, 232]);
  P.tail = { par: 'body', at: [-372, -130], b: [-90, -30, 60, 400], z: -.5, d: g => { ln(g, [[20, -10], [-40, 40, -40, 160], [-40, 240, -24, 300]], 20, INK, 1); ln(g, [[20, -10], [-40, 40, -40, 160], [-40, 240, -24, 300]], 11, c, 1); shape(g, poly([[-32, 290], [-52, 340, -36, 384], [-24, 350, -20, 372], [-4, 330, -14, 290]]), '#2c2628', [-52, 290, -4, 384], { lw: 3 }); } };
  P.body = { par: null, at: [0, 0], b, z: 0, d: g => { const bp = poly([[-392, 0], [-410, -170, -300, -250], [-180, -330, -20, -318], [120, -322, 220, -270], [340, -210, 350, -60], [352, 100, 250, 190], [120, 250, -40, 246], [-180, 244, -250, 190], [-380, 160, -392, 0]]);
    shape(g, bp, c, [-410, -330, 352, 250], { sh: 0, grain: seed + 1, n: 60, in: q => { ln(q, [[-120, 210], [-90, 110, -140, 20]], 4, INK, .5); ln(q, [[132, 210], [96, 110, 124, 0]], 4, INK, .5); for (const [x, y] of [[-330, -110], [-300, 0], [-20, 190], [30, 200], [-250, -190]]) ln(q, [[x, y], [x + 26, y + 10, x + 52, y + 2]], 3, INK, .28); const e = q.createLinearGradient(0, 170, 0, 250); e.addColorStop(0, 'rgba(25,14,34,0)'); e.addColorStop(1, 'rgba(25,14,34,.26)'); q.fillStyle = e; q.fillRect(-140, 170, 250, 90); } });
  } };
  if (o.cloth) P.cloth = { par: 'body', at: [0, 0], b: [-250, -345, 180, 110], z: .5, d: g => shape(g, poly([[-210, -296], [-110, -334, -20, -322], [70, -326, 140, -306], [168, -160, 156, 60], [60, 96, -30, 90], [-140, 92, -226, 58], [-240, -120, -210, -296]]), o.cloth, [-236, -330, 166, 96], { grain: seed + 2, in: q => { const t = o.trim || '#d8b048'; ln(q, [[-228, 34], [-130, 68, -30, 66], [60, 72, 160, 36]], 15, t, 1); ln(q, [[-230, 12], [-130, 44, -30, 42], [60, 48, 160, 14]], 4, t, .8); for (const x of [-150, 90]) ln(q, [[x, -300], [x - 8, -120, x - 4, 20]], 3, INK, .3); } }) };
  leg('hF', [-236, 128], .4, hUp(c), hLo(c), [-22, 242]); leg('fF', [170, 156], .4, fUp(c), fLo(c), [0, 226]);
  // head in three-quarter view: far ear, far tusk, skull, trunk in three pieces, near tusk, near ear
  const ear = (k, fl) => g => { g.scale(fl, 1); shape(g, poly([[10, -92], [-60, -160, -170, -128], [-262, -90, -244, 10], [-236, 60, -206, 84], [-204, 130, -160, 150], [-130, 190, -90, 160], [-40, 130, 0, 60], [24, 10, 10, -92]]), k, [-262, -160, 20, 190], { sh: .35, grain: seed + 3, n: 30, open: [[[10, -92], [-60, -160, -170, -128], [-262, -90, -244, 10], [-236, 60, -206, 84], [-204, 130, -160, 150], [-130, 190, -90, 160], [-40, 130, 0, 60]]], in: q => { ln(q, [[-24, -90], [-120, -130, -190, -70], [-222, -20, -196, 40]], 4, INK, .45); ln(q, [[-60, 60], [-110, 60, -140, 110]], 3, INK, .3); ln(q, [[-90, -30], [-140, -20, -160, 20]], 3, INK, .25); } }); };
  const tusk = (x, y, k) => g => shape(g, poly([[x, y - 18], [x + 60 * k, y + 60 * k, x + 150 * k, y + 44 * k], [x + 210 * k, y + 28 * k, x + 238 * k, y - 26 * k], [x + 226 * k, y + 66 * k, x + 140 * k, y + 84 * k], [x + 40 * k, y + 92 * k, x - 12, y + 16]]), '#f4eedd', [x - 12, y - 30, x + 240 * k, y + 94], { lw: 4.5, sh: .5 });
  P.earB = { par: 'head', at: [92, -40], b: [-40, -190, 290, 220], z: .9, d: ear(D, -.86) };
  P.tuskB = { par: 'head', at: [0, 0], b: [80, 60, 330, 220], z: .95, d: tusk(118, 118, .74) };
  P.eyes = { par: 'head', at: [0, 0], b: [-60, -90, 170, 40], z: 1.01, res: 1.4, alt: 1, d: (g, a) => PUP.beastEyes(g, [[112, -34, 17, 6, 3], [6, -26, 21, 7, 4]], a, c, .42) };
  P.head = { par: 'body', at: [300, -170], b: [-170, -230, 230, 260], z: 1, d: g => { shape(g, poly([[-130, -40], [-128, -160, -40, -186], [14, -206, 50, -178], [120, -186, 146, -110], [160, -40, 140, 40], [128, 100, 116, 160], [70, 190, 20, 160], [-10, 120, -60, 110], [-126, 80, -130, -40]]), c, [-130, -204, 160, 184], { sh: 0, grain: seed + 4, n: 30, open: [[[-60, -178], [-10, -206, 50, -178], [120, -186, 146, -110], [160, -40, 140, 40], [130, 90, 120, 130]], [[22, 150], [-4, 118, -60, 112]]], in: q => { ln(q, [[50, -176], [58, -140, 50, -110]], 3, INK, .35); ln(q, [[-20, 70], [10, 92, 30, 130]], 3, INK, .4); for (const y of [36, 60]) ln(q, [[40, y], [76, y + 9, 118, y - 2]], 3, INK, .3); } });
    } };
  const seg = (L, w0, w1, bend) => g => { limb(c, [[-w0, -14], [-w0 + bend, L * .5, -w1, L]], [[w1, L], [w0 + bend, L * .5, w0, -14]], [-w0 - 10, -16, w0 + 14, L + 4], { sh: 0, in: q => { for (let y = 22; y < L; y += 27) ln(q, [[-w0, y], [0, y + 8, w0 + 6, y - 2]], 2.6, INK, .32); } })(g); };
  P.tr1 = { par: 'head', at: [72, 128], b: [-80, -30, 86, 190], z: 1.05, d: seg(160, 50, 38, 3) }; P.tr2 = { par: 'tr1', at: [0, 156], b: [-60, -30, 66, 190], z: 1.06, d: seg(156, 38, 27, 2) };
  P.tr3 = { par: 'tr2', at: [0, 152], b: [-50, -30, 60, 170], z: 1.07, d: g => { seg(118, 27, 21, 3)(g); shape(g, poly([[-21, 110], [-26, 140, -10, 146], [10, 136, 22, 148], [36, 132, 21, 108]]), c, [-26, 108, 36, 148], { sh: 0, open: [[[-21, 112], [-26, 140, -10, 146], [10, 136, 22, 148], [36, 132, 21, 110]]] }); dot(g, 4, 138, 6, 3.5); } };
  P.tuskF = { par: 'head', at: [0, 0], b: [0, 80, 300, 260], z: 1.1, d: tusk(26, 132, .92) };
  P.earF = { par: 'head', at: [-62, -44], b: [-290, -190, 50, 220], z: 1.2, d: ear(c, 1) };
  if (o.tower) { P.tower = { par: 'body', at: [-34, -318], b: [-190, -230, 190, 60], z: .8, d: g => { const w = o.wood || '#a9793f'; shape(g, poly([[-150, -150], [150, -150], [162, 26], [0, 38, -162, 26]]), w, [-162, -150, 162, 38], { grain: seed + 7, n: 40, in: q => { for (const x of [-100, -50, 0, 50, 100]) ln(q, [[x, -150], [x * 1.06, 34]], 3.5, INK, .5); for (const y of [-104, -20]) { ln(q, [[-170, y], [170, y]], 18, INK, .9); ln(q, [[-170, y], [170, y]], 12, shade(w, .2), 1); } } }); shape(g, poly([[-166, -170], [166, -170], [166, -142], [-166, -142]]), shade(w, -.2), [-166, -170, 166, -142]); } };
    const Q = toon({ gear: 'ghelm', col: '#b0522e', itemF: 'spear', ...(o.crew || {}) }, seed + 60); for (const n in Q) { const m = n === 'head' ? 'rhead' : n; P[m] = { ...Q[n], par: n === 'torso' ? 'body' : Q[n].par === 'head' ? 'rhead' : Q[n].par, z: n === 'torso' ? .5 : n === 'head' ? .75 : .85 + Q[n].z * .02 }; } P.torso.at = [-34, -318 - 290]; }
  Object.defineProperty(P, 'round', { value: 1, writable: true }); return P;
}
// pig (origin: body centre, trotters at +222 when the pose is pigWalk)
function toonPig(o = {}, seed = 1) {
  const c = o.col || '#e0a490', D = shade(c, -.2), P = {}, lg = k => g => { shape(g, poly([[-17, 82], [-24, 114], [24, 114], [17, 82]]), '#5a4440', [-24, 82, 24, 114], { lw: 4.5 }); limb(k, [[-40, -40], [-30, 30, -17, 86]], [[17, 86], [20, 40, 40, -40]], [-40, -40, 40, 90])(g); };
  for (const [n, at, z, k] of [['legB1', [-150, 100], -2, D], ['legB2', [140, 100], -2, D], ['legF1', [-186, 106], .4, c], ['legF2', [100, 106], .4, c]]) P[n] = { par: 'body', at, b: [-50, -50, 50, 124], z, d: lg(k) };
  P.tail = { par: 'body', at: [-262, -56], b: [-90, -70, 30, 50], z: -.5, d: g => { const t = [[14, 0], [-34, -8, -40, -32], [-44, -56, -22, -46], [-6, -28, -38, -14], [-60, -6, -74, -26]]; ln(g, t, 17, INK, 1); ln(g, t, 9, c, 1); } };
  P.body = { par: null, at: [0, 0], b: [-300, -190, 290, 180], z: 0, d: g => shape(g, poly([[-272, -30], [-270, -140, -130, -156], [20, -174, 140, -146], [250, -120, 256, -10], [250, 90, 140, 128], [0, 172, -130, 146], [-262, 120, -272, -30]]), c, [-272, -170, 256, 160], { sh: 0, grain: seed + 1, n: 40, in: q => { if (o.patch) for (const [x, y, a, b2] of [[-150, -80, 80, 60], [50, -110, 70, 50], [-20, 70, 50, 36]]) dot(q, x, y, a, b2, o.patch, .3); ln(q, [[-136, 130], [-110, 60, -150, 0]], 4, INK, .4); ln(q, [[68, 130], [50, 70, 70, 20]], 4, INK, .4); } }) };
  P.eyes = { par: 'head', at: [0, 0], b: [0, -80, 130, 10], z: 1.01, res: 1.4, alt: 1, d: (g, a) => PUP.beastEyes(g, [[88, -40, 13, 4, 1], [42, -34, 16, 4, 1]], a, c) };
  P.head = { par: 'body', at: [206, -44], b: [-110, -160, 230, 130], z: 1, d: g => { shape(g, poly([[52, -84], [60, -140, 104, -128], [118, -96, 92, -58]]), D, [52, -140, 118, -58], { lw: 4.5 }); shape(g, poly([[-70, -60], [-20, -112, 50, -96], [100, -80, 118, -36], [150, -30, 176, -32], [186, 0, 178, 30], [140, 34, 112, 44], [80, 88, 10, 88], [-70, 60, -70, -60]]), c, [-70, -112, 186, 88], { sh: 0, open: [[[-40, -88], [0, -110, 50, -96], [100, -80, 118, -36], [150, -30, 176, -32]], [[178, 30], [140, 34, 112, 44], [80, 88, 10, 88], [-30, 86, -52, 62]]], in: q => { ln(q, [[136, 34], [104, 34, 84, 14]], 4, INK, .9); for (const x of [128, 144]) ln(q, [[x, -34], [x + 6, -20, x + 2, -10]], 3, INK, .4); } }); shape(g, q => q.ellipse(182, 0, 17, 34, 0, 0, 7), shade(c, .18), [165, -34, 199, 34], { lw: 5 }); dot(g, 184, -11, 5, 7); dot(g, 184, 12, 5, 7);
    shape(g, poly([[-40, -86], [-20, -146, 32, -118], [44, -80, 14, -40], [-4, -34, -14, -58], [-30, -70, -40, -86]]), shade(c, -.08), [-40, -146, 44, -34], { lw: 5 }); } };
  Object.defineProperty(P, 'round', { value: 1, writable: true }); return P;
}
Object.assign(PUP.pose, {
  elephantStand: (t = 0, o = {}) => ({ y: 1.55, body: 0, head: .02 * Math.sin(t * .9), earF: .07 * Math.max(0, Math.sin(t * 1.7)), earB: -.07 * Math.max(0, Math.sin(t * 1.7)), tr1: -.05 + .05 * Math.sin(t * .9), tr2: -.06 + .07 * Math.sin(t * .9 + .7), tr3: -.2 + .1 * Math.sin(t * .9 + 1.4), tail: .1 * Math.sin(t * 1.3), hF: .04, fF: -.03, hB: -.05, fB: .05, armF: -.5, foreF: -1.1, itemF: 1.6, armB: -.75, foreB: -1.1, ...o }),
  // a heavy lateral walk: hind foot first, the front foot of the same side a quarter later
  elephantWalk: (p, o = {}) => { const s = Math.sin, k = q => .5 * Math.max(0, s(q)); return PUP.pose.elephantStand(p * .5, { go: 1, y: 1.55 + .012 * Math.abs(s(p)), body: .012 * s(p), hF: -.24 * s(p), hFl: k(p + 1.9), fF: -.22 * s(p - 1.5), fFl: k(p + .4), hB: -.24 * s(p + 3.14), hBl: k(p + 5), fB: -.22 * s(p + 1.6), fBl: k(p + 3.5), head: .03 * s(p + .5), tr1: .08 * s(p), tr2: .1 * s(p - .6), tr3: -.12 + .12 * s(p - 1.2), ...o }); } });
Object.assign(PUP, { art: { ln, dot, shape }, toon, toonHorse, toonRider, toonElephant, toonPig, adapt, elephant: toonElephant });
})();
