// How did the Soviets push Germany all the way back to Berlin? — the full episode (9:54 VO).
// Look: matched to the political-atlas reference the user picked — grey-relief plates with a near-black sea, EVERY country
// filled (muted colours for bystanders, bright for the sides: Soviet red, German-held steel blue-grey, Western Allies blue),
// thin white borders, big diamond portrait tokens with white name boxes, italic Montserrat country labels with flags,
// a bottom-centre date pill, black number boxes, pack text cards redrawn crisply.
// The Eastern front morphs between dated lines; from June 1944 a second (Allied) front grows from Normandy to the Elbe.
// Assets: data/soviet (user's Drive pack + supplement, prepared by scripts/prep_soviet.py, prep_soviet_extra.py,
// prep_countries.py, sat_plates.py water; not committed).
import { clamp, lerp, ease, env, popIn, smooth, loadImages, cameraPath, View, vignette, icon, minimap, BOX, army, STYLE } from '../src/atlas.js';
import * as R from './sov/refkit.js';
import * as P1 from './sov/p1.js';
import * as P2 from './sov/p2.js';
import * as P3 from './sov/p3.js';
import * as P4 from './sov/p4.js';
import * as P5 from './sov/p5.js';
import * as P6 from './sov/p6.js';

export const DURATION = 597.0;
const PARTS = [P1, P2, P3, P4, P5, P6];
// coarse plates (always drawn where they reach) and fine close-up plates (fade in when they cover the view)
const COARSE = ['09', '01', '12'];
const FINE = ['16', '11', '13', '08', '04', '06', '03', '07', '05', '14', '15']; // coarse → fine
export const AXIS = '#66707e', SOV = '#d0392f', ALLY = '#3f86d8';
const SEA = '#111a22';

// countries never on either side (muted fills); FIN joins them once it leaves the war (autumn 1944)
const NEUTRAL = new Set(['SWE', 'CHE', 'ESP', 'PRT', 'IRL', 'TUR', 'AND', 'LIE', 'ISL', 'FRO', 'IMN', 'GGY', 'JEY', 'GRL', 'CYP', 'CYN', 'MLT', 'SMR']);
// the theatre: Europe + the USSR (the front lines decide which side each part is on)
const THEATRE = new Set(['DEU', 'AUT', 'CZE', 'SVK', 'POL', 'HUN', 'ROU', 'BGR', 'FRA', 'BEL', 'NLD', 'LUX', 'DNK', 'NOR', 'ITA', 'GRC', 'ALB', 'SRB',
  'HRV', 'BIH', 'SVN', 'MNE', 'MKD', 'KOS', 'FIN', 'EST', 'LVA', 'LTU', 'BLR', 'UKR', 'MDA', 'RUS', 'GEO', 'ARM', 'AZE', 'KAZ', 'UZB', 'TKM', 'KGZ', 'TJK']);
const MUTED = ['#8c7c56', '#776688', '#5f7b66', '#8a5e57', '#6b6f86', '#97874f', '#73624d', '#5c7779', '#86704f', '#6d5f73'];
const FIXED = { SWE: '#5f7b66', CHE: '#8a5e57', ESP: '#97874f', PRT: '#5f7b66', IRL: '#73624d', TUR: '#8c7c56', IRN: '#776688', GBR: ALLY, FIN: '#7d8f6a' };

// opts (vertical shorts, see sov/short.js): U = element scale, zoom = camera zoom factor (span / zoom), dy = map shift in px,
// cardY = portrait-card top in px, camAt(t, cam) = per-time camera tweak (wider / shifted shots)
export async function create(canvas, W, H, opts = {}) {
  STYLE.cosLat = true; STYLE.grey = 0; STYLE.dimRGB = '10,12,16'; STYLE.dimK = 0.8;
  const ctx = canvas.getContext('2d');
  const U = opts.U ?? H / 1080;
  const [meta, cards, extra, countries] = await Promise.all(['soviet.json', 'cards.json', 'extra.json', 'countries.json'].map(async (f) => (await fetch(`../data/soviet/${f}`)).json()));
  const names = new Set(['10', ...COARSE, ...FINE].map((k) => `plate_${k}.jpg`));
  names.add('plate_01_small.jpg'); [...COARSE, ...FINE].forEach((k) => names.add(`plate_${k}_water.png`));
  ['Georgy_Zhukov', 'Vasily_Chuikov', 'Aleksandr_Vasilevsky', 'Ivan_Konev', 'Konstantin_Rokossovsky', 'Joseph_Stalin', 'x_Snow_Overlay_Far', 'x_Snow_Overlay_Near',
    ...['Adolf_Hitler', 'Friedrich_Paulus', 'Erich_von_Manstein', 'Gunther_von_Kluge', 'Dwight_D_Eisenhower', 'Franklin_D_Roosevelt'].map((n) => `photo_${n}.jpg`)].forEach((n) => names.add(/\.(png|jpg)$/.test(n) ? n : `${n}.png`));
  PARTS.forEach((p) => p.IMG.forEach((n) => names.add(/\.(png|jpg)$/.test(n) ? n : `${n}.png`)));
  const im = await loadImages('../data/soviet/img', [...names]);
  const NAME = new Map();
  Object.keys(im).forEach((k) => { const b = k.replace(/\.(png|jpg)$/, ''); if (im[k]) NAME.set(im[k], b); if (b !== k && !im[b]) im[b] = im[k]; });
  const P = (k) => ({ k, img: im[`plate_${k}.jpg`], bb: meta.plates[k] });
  const base = P('10'), coarse = COARSE.map(P), fine = FINE.map(P);
  const PIN = meta.pins;

  // ------------------------------------------------------------------ map plates
  const drawPlate = (v, pl, a) => {
    const [w, s, e, n] = pl.bb, [x0, y0] = v.p(w, n), [x1, y1] = v.p(e, s);
    const sx = Math.max(0, -x0 / (x1 - x0)), sy = Math.max(0, -y0 / (y1 - y0)), ex = Math.min(1, (W - x0) / (x1 - x0)), ey = Math.min(1, (H - y0) / (y1 - y0));
    if (ex <= sx || ey <= sy || a <= 0) return;
    const iw = pl.img.width, ih = pl.img.height; ctx.globalAlpha = a;
    ctx.drawImage(pl.img, sx * iw, sy * ih, (ex - sx) * iw, (ey - sy) * ih, lerp(x0, x1, sx), lerp(y0, y1, sy), (ex - sx) * (x1 - x0), (ey - sy) * (y1 - y0)); ctx.globalAlpha = 1;
  };
  const resPx = (pl) => pl.img.width / (pl.bb[2] - pl.bb[0]);
  const fineAlpha = (v, pl) => { const vb = v.bbox(), vw = vb[2] - vb[0], vh = vb[3] - vb[1], [w, s, e, n] = pl.bb;
    const m = Math.min((vb[0] - w) / vw, (e - vb[2]) / vw, (vb[1] - s) / vh, (n - vb[3]) / vh);
    return clamp(m / 0.06) * (resPx(pl) > v.k * 0.5 ? 1 : 0); };
  function drawMap(v) {
    ctx.fillStyle = SEA; ctx.fillRect(0, 0, W, H);
    drawPlate(v, base, 1); coarse.forEach((pl) => drawPlate(v, pl, 1)); fine.forEach((pl) => drawPlate(v, pl, fineAlpha(v, pl)));
  }

  // ------------------------------------------------------------------ front lines (north → south), resampled & morphed
  const N = 120;
  const resample = (pts, n = N) => {
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1], out = []; let j = 0;
    for (let k = 0; k < n; k++) { const s = (k / (n - 1)) * L; while (j < pts.length - 2 && d[j + 1] < s) j++; const u = (s - d[j]) / Math.max(1e-9, d[j + 1] - d[j]); out.push([lerp(pts[j][0], pts[j + 1][0], u), lerp(pts[j][1], pts[j + 1][1], u)]); }
    return out;
  };
  const FL = meta.frontLines;
  const DEC43 = [[29.6, 60.6], [31.0, 59.95], [31.3, 59.0], [30.5, 57.8], [30.9, 56.3], [30.5, 55.3], [30.7, 54.4], [30.9, 53.2], [30.8, 52.0], [30.3, 51.3], [29.8, 50.6], [30.0, 50.2], [30.6, 49.9], [31.3, 49.6], [32.4, 49.3], [33.6, 48.9], [34.3, 48.3], [34.0, 47.6], [33.3, 46.9], [32.6, 46.6], [33.6, 46.1]];
  const LINES = {
    JUN41: FL.June_1941_Pre_Invasion[0],
    DEC41: [[29.6, 60.6], [31.0, 59.95], [33.5, 59.6], [31.5, 58.2], [35.9, 56.9], [36.7, 56.3], [37.4, 55.9], [37.6, 54.2], [36.2, 51.7], [37.5, 49.5], [38.8, 47.3], [38.6, 46.9]],
    JAN42: [[29.6, 60.6], [31.0, 59.95], [32.5, 59.4], [31.5, 58.2], [32.0, 57.0], [34.2, 56.5], [35.0, 55.8], [35.2, 55.0], [35.8, 54.3], [36.0, 53.2], [36.7, 52.0], [37.0, 50.6], [37.6, 49.6], [38.8, 47.3], [38.6, 46.9]],
    NOV42: FL.November_1942_Maximum_East[0],
    JUL43: FL.July_1943_Kursk[0],
    DEC43,
    // January 1944: Leningrad freed (north end pushed back to Narva / Lake Peipus / Pskov)
    JAN44: [[29.0, 60.2], [28.2, 59.4], [27.6, 58.7], [28.4, 57.9], [29.6, 57.1], ...DEC43.slice(4)],
    // June 1944, before Bagration: most of Ukraine free, the Belarus "balcony" of Army Group Centre still holds
    JUN44: [[29.0, 60.2], [28.2, 59.4], [27.6, 58.7], [28.2, 57.9], [28.8, 56.9], [29.8, 56.0], [30.3, 55.3], [30.7, 54.5], [30.4, 53.8], [29.6, 53.0], [28.4, 52.1], [26.6, 51.7], [25.0, 51.4], [24.6, 50.6], [25.0, 49.8], [24.8, 48.9], [26.0, 48.1], [27.2, 47.4], [28.3, 47.0], [29.6, 46.6], [30.2, 46.2]],
    // early August 1944: Bagration has carried the front to the Vistula (Warsaw)
    AUG44: [[24.2, 59.3], [26.0, 58.4], [26.4, 57.6], [25.4, 56.8], [24.0, 56.0], [23.0, 55.0], [22.6, 54.2], [22.0, 53.2], [21.3, 52.5], [21.2, 51.8], [21.8, 51.2], [22.6, 50.6], [23.8, 49.8], [24.6, 48.9], [26.0, 48.1], [27.2, 47.4], [28.3, 47.0], [29.6, 46.6], [30.2, 46.2]],
    // December 1944: on the Vistula / East Prussian border, through Hungary (Romania, Bulgaria out of the war)
    DEC44: [[21.0, 57.6], [21.6, 56.6], [22.6, 55.8], [22.9, 55.0], [22.6, 54.4], [21.6, 53.4], [21.0, 52.5], [21.3, 51.7], [21.7, 50.6], [21.5, 49.6], [21.6, 48.8], [20.5, 48.2], [19.2, 47.6], [18.9, 46.8], [18.9, 45.7], [19.6, 44.8], [20.4, 44.2], [21.0, 43.0], [22.4, 42.0], [23.0, 41.2]],
    // early February 1945: on the Oder, ~70 km from Berlin
    FEB45: [[14.6, 54.3], [14.7, 53.4], [14.6, 52.6], [14.8, 52.0], [15.2, 51.4], [16.6, 50.9], [18.2, 50.0], [19.0, 49.4], [19.4, 48.6], [18.9, 47.6], [18.0, 46.6], [17.2, 46.0], [18.5, 45.2], [19.4, 44.6], [20.4, 44.0], [21.0, 43.0], [22.4, 42.0], [23.0, 41.2]],
    MAY45: FL.May_1945_Linkup_Schematic[0],
  };
  ['DEC41', 'JAN42', 'DEC43', 'JAN44', 'JUN44', 'AUG44', 'DEC44', 'FEB45'].forEach((k) => { LINES[k] = chaikinOpen(LINES[k]); });
  Object.keys(LINES).forEach((k) => { LINES[k] = resample(LINES[k]); });
  LINES.MID43 = LINES.JUL43.map((p, i) => [lerp(p[0], LINES.DEC43[i][0], 0.55), lerp(p[1], LINES.DEC43[i][1], 0.55)]);
  // [t0, t1, line]: morph during [t0, t1], hold until the next key
  const FRONT = [
    [0, 9.6, 'NOV42'], [9.6, 11.6, 'MAY45'], [15.4, 16.8, 'JUN41'], [48.2, 52.8, 'DEC41'], [111.4, 114.6, 'JAN42'],
    [127.9, 136.4, 'NOV42'], [209.9, 213.2, 'JUL43'], [282.2, 289.0, 'MID43'], [302.6, 305.4, 'DEC43'],
    [308.6, 311.6, 'JAN44'], [379.0, 383.0, 'JUN44'], [405.6, 412.0, 'AUG44'], [440.0, 442.6, 'AUG44'], [444.0, 446.5, 'DEC44'],
    [450.2, 466.0, 'FEB45'], [500.0, 504.6, 'MAY45'], [538.0, 540.0, 'MAY45'],
  ];
  const morph = (keys, lines, t) => { let cur = lines[keys[0][2]];
    for (let i = 1; i < keys.length; i++) { const [t0, t1, k] = keys[i]; if (t < t0) break; const u = ease((t - t0) / (t1 - t0)), to = lines[k];
      cur = u >= 1 ? to : cur.map((p, j) => [lerp(p[0], to[j][0], u), lerp(p[1], to[j][1], u)]); }
    return cur; };
  const frontAt = (t) => morph(FRONT, LINES, t);
  // the Western Allies' area (closed polygons, resampled to equal length): Normandy beachhead → the Rhine → the Elbe
  const AP = {
    A0: [[-1.2, 49.36], [-1.0, 49.37], [-0.8, 49.35], [-0.9, 49.33]],
    A1: [[-1.95, 49.72], [-1.2, 49.4], [-0.2, 49.32], [0.25, 49.28], [0.1, 48.95], [-0.8, 48.85], [-1.6, 48.95], [-1.9, 49.3]],
    A3: [[-5, 48.5], [-4.8, 43.5], [3, 42.5], [7.6, 43.8], [7.0, 46.2], [7.6, 47.6], [8.2, 49.0], [7.8, 50.3], [6.3, 51.8], [5.6, 52.9], [4.6, 52.8], [2.5, 51.2], [1.4, 50.1], [-1.9, 49.7], [-4.8, 48.7]],
    A4: [[-5, 48.5], [-4.8, 43.5], [3, 42.5], [7.6, 43.8], [7.0, 46.2], [9.5, 47.6], [10.5, 47.6], [12.0, 48.4], [12.4, 50.3], [12.9, 51.6], [11.9, 52.6], [11.0, 53.9], [8.6, 55.0], [4.5, 53.5], [2.5, 51.2], [1.4, 50.1], [-1.9, 49.7], [-4.8, 48.7]],
  };
  Object.keys(AP).forEach((k) => { AP[k] = resample([...AP[k], AP[k][0]], 90); });
  const ALLYK = [[0, 1, 'A0'], [431.2, 432.8, 'A1'], [470.0, 476.0, 'A3'], [503.0, 507.0, 'A4']];
  const allyAt = (t) => (t < 431.2 ? null : morph(ALLYK, AP, t));
  // the besieged Leningrad pocket (until the siege is broken)
  const lenin = smooth([[29.5, 60.12], [29.75, 59.86], [30.1, 59.72], [30.55, 59.74], [30.85, 59.84], [31.05, 59.95], [31.1, 60.25], [30.85, 60.55], [30.45, 60.62], [29.95, 60.45]], 2);

  // country shapes: screen bboxes are tested per frame
  const C = Object.entries(countries).map(([k, c], i) => { const all = c.polys.flat(); return { k, polys: c.polys, color: FIXED[k] || MUTED[(i * 7) % MUTED.length],
    bb: [Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1]))] }; });
  const inView = (v) => { const vb = v.bbox(); return C.filter((c) => c.bb[2] >= vb[0] - 1 && c.bb[0] <= vb[2] + 1 && c.bb[3] >= vb[1] - 1 && c.bb[1] <= vb[3] + 1); };
  const geoPoly = (c, v, poly) => { c.beginPath(); poly.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); };
  const countryPath = (c, v, cc) => { c.beginPath(); cc.polys.forEach((poly) => poly.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); })); };
  // the Stalingrad plate has no Volga drawn as water: stroke it from the pack's river line
  const VOLGA = meta.riverNamed['05:Volga'] || [];
  const volga = (c, v, color) => { if (v.span > 14 || v.lon < 38) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = color; c.lineWidth = Math.max(2 * U, 0.02 * v.k);
    VOLGA.forEach((pl) => { c.beginPath(); pl.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }); c.restore(); };
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d'); };
  const oc = mk(), os = mk();
  const isNeutral = (k, t) => NEUTRAL.has(k) || (k === 'FIN' && t > 425);
  /** the political layer: every country filled, the theatre split by the front(s), recoloured over the relief */
  function political(t, v, a) {
    const line = frontAt(t); K.front = line;
    if (a <= 0) return;
    const vis = inView(v);
    oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalCompositeOperation = 'source-over'; oc.globalAlpha = 1; oc.clearRect(0, 0, W, H);
    vis.forEach((cc) => { oc.fillStyle = cc.color; countryPath(oc, v, cc); oc.fill('evenodd'); });
    // sides: theatre mask, then the front decides Axis / Soviet (and the Allies' area from 1944)
    os.setTransform(1, 0, 0, 1, 0, 0); os.globalCompositeOperation = 'source-over'; os.globalAlpha = 1; os.clearRect(0, 0, W, H);
    os.fillStyle = '#fff'; vis.forEach((cc) => { if (THEATRE.has(cc.k) && !isNeutral(cc.k, t)) { countryPath(os, v, cc); os.fill('evenodd'); } });
    os.globalCompositeOperation = 'source-atop';
    const f = line[0], l = line[line.length - 1];
    os.fillStyle = AXIS; geoPoly(os, v, [[f[0], 86], ...line, [l[0], 25], [-30, 25], [-30, 86]]); os.fill();
    os.fillStyle = SOV; geoPoly(os, v, [[f[0], 86], ...line, [l[0], 25], [180, 25], [180, 86]]); os.fill();
    os.globalCompositeOperation = 'source-atop';
    if (t > 60 && t < 311) { os.fillStyle = SOV; geoPoly(os, v, lenin); os.fill(); }
    const ally = allyAt(t); if (ally) { os.fillStyle = ALLY; geoPoly(os, v, ally); os.fill(); }
    oc.globalCompositeOperation = 'source-over'; oc.drawImage(os.canvas, 0, 0);
    // rivers & lakes stay water
    oc.globalCompositeOperation = 'destination-out';
    [...coarse, ...fine].forEach((pl) => { const wm = im[`plate_${pl.k}_water.png`], pa = COARSE.includes(pl.k) ? 1 : fineAlpha(v, pl); if (!wm || pa <= 0) return;
      const b = pl.bb, [a0, b0] = v.p(b[0], b[3]), [a1, b1] = v.p(b[2], b[1]); oc.globalAlpha = pa; oc.drawImage(wm, a0, b0, a1 - a0, b1 - b0); });
    oc.globalAlpha = 1; volga(oc, v, '#000'); oc.globalCompositeOperation = 'source-over';
    // hue from the layer, relief from the plate; then a flat coat so the colours read as the reference's flat fills
    ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'color'; ctx.drawImage(oc.canvas, 0, 0);
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a * 0.22; ctx.drawImage(oc.canvas, 0, 0);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a * 0.3; ctx.drawImage(oc.canvas, 0, 0); ctx.restore();
    // thin white country borders
    ctx.save(); ctx.globalAlpha = a * 0.55; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3 * U; ctx.lineJoin = 'round';
    vis.forEach((cc) => { if (cc.bb[2] - cc.bb[0] < 0.15) return; countryPath(ctx, v, cc); ctx.stroke(); }); ctx.restore();
    // the front(s): dark halo + bright line
    const stroke = (pts, closed, col) => { ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = v.p(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); if (closed) ctx.closePath();
      ctx.strokeStyle = 'rgba(8,10,14,0.5)'; ctx.lineWidth = 8 * U; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 3.4 * U; ctx.stroke(); ctx.restore(); };
    stroke(line, false, '#fff3dc');
  }

  // ------------------------------------------------------------------ people (diamond tokens + big cards)
  const PEOPLE = {
    zhukov: ['Georgy_Zhukov', 'ZHUKOV', 'Georgy Zhukov', 'Soviet marshal'], chuikov: ['Vasily_Chuikov', 'CHUIKOV', 'Vasily Chuikov', 'Defender of Stalingrad'],
    vasilevsky: ['Aleksandr_Vasilevsky', 'VASILEVSKY', 'Aleksandr Vasilevsky', 'Chief of the General Staff'], konev: ['Ivan_Konev', 'KONEV', 'Ivan Konev', 'Soviet marshal'],
    rokossovsky: ['Konstantin_Rokossovsky', 'ROKOSSOVSKY', 'Konstantin Rokossovsky', 'Soviet marshal'], stalin: ['Joseph_Stalin', 'STALIN', 'Joseph Stalin', 'Soviet leader'],
    hitler: ['photo_Adolf_Hitler.jpg', 'HITLER', 'Adolf Hitler', 'German dictator', [0.5, 0.24, 1.35]], paulus: ['photo_Friedrich_Paulus.jpg', 'PAULUS', 'Friedrich Paulus', '6th Army commander', [0.5, 0.3, 1.5]],
    manstein: ['photo_Erich_von_Manstein.jpg', 'MANSTEIN', 'Erich von Manstein', 'German field marshal', [0.5, 0.3, 1.4]], kluge: ['photo_Gunther_von_Kluge.jpg', 'KLUGE', 'Günther von Kluge', 'German field marshal', [0.5, 0.3, 1.4]],
    eisenhower: ['photo_Dwight_D_Eisenhower.jpg', 'EISENHOWER', 'Dwight D. Eisenhower', 'Allied commander', [0.5, 0.3, 1.3]], roosevelt: ['photo_Franklin_D_Roosevelt.jpg', 'ROOSEVELT', 'Franklin D. Roosevelt', 'U.S. president', [0.5, 0.3, 1.3]],
  };
  const SIDEBG = { su: ['#b23a32', '#4a1512'], de: ['#56657a', '#1e2530'], us: ['#3f6aa8', '#172a4a'] };
  const sideOf = { hitler: 'de', paulus: 'de', manstein: 'de', kluge: 'de', eisenhower: 'us', roosevelt: 'us' };
  const person = (key) => { const p = PEOPLE[key]; return { img: im[p[0]] || im[p[0].replace(/\.(png|jpg)$/, '')], name: p[1], full: p[2], sub: p[3], focus: p[4] || [0.5, 0.18, 1.05], bg: SIDEBG[sideOf[key] || 'su'] }; };
  const cardKey = {}; Object.keys(PEOPLE).forEach((k) => { cardKey[`card_${PEOPLE[k][2].replace(/[ .]+/g, '_').replace(/_$/, '').replace('ü', 'u')}`] = k; });

  // ------------------------------------------------------------------ helpers shared by the parts
  // portrait (shorts): the parts draw in a frame as wide as the screen and 1080·U tall, centred on the map, so screen-anchored
  // cards stay visible; full-screen layers (map, cinematic backgrounds, dims, snow) still use the whole canvas.
  // Landscape: the frame IS the canvas.
  const FW = W, FH = opts.zoom ? 1080 * U : H, FX = (W - FW) / 2, FY = (H - FH) / 2 + (opts.dy || 0);
  const K = { ctx, W: FW, H: FH, U, im, meta, cards, extra, PIN, v: null, t: 0, AXIS, SOV, ALLY, R, portrait: !!opts.zoom, fx: FX, fy: FY };
  K.VX = (f) => -FX + W * f; // x at fraction f of the VISIBLE width (frame coords)
  K.VY = (f) => -FY + H * f;
  K.S = (ll, dy = 0) => { const [x, y] = K.v.p(ll[0], ll[1]); return [x - FX, y - FY + dy * U]; };
  // German forces: a field-grey flag with the Wehrmacht's Balkenkreuz marking (the pack's grey 'GERMANY' box is unreadable when small)
  const deFlag = (() => { const c = document.createElement('canvas'); c.width = 900; c.height = 600; const g = c.getContext('2d');
    g.fillStyle = '#5b6470'; g.fillRect(0, 0, 900, 600);
    const cross = (a, b, col) => { g.fillStyle = col; g.fillRect(450 - a, 300 - b, a * 2, b * 2); g.fillRect(450 - b, 300 - a, b * 2, a * 2); };
    cross(210, 70, '#fff'); cross(185, 45, '#111'); return c; })();
  K.F = { su: im.g_USSR_Wartime_Flag_Illustrative, de: deFlag, deMarker: im.g_German_Army_Neutral_Map_Marker, ro: im.g_Romania_Tricolour, hu: im.g_Hungary_Tricolour,
    it: im.g_Kingdom_of_Italy_Wartime_Illustrative, fi: im.g_Finland, us: im.g_USA_48_Star, uk: im.g_United_Kingdom_Map_Illustration, pl: im.g_Poland };
  const ea = (t0, t1, fi = 0.3, fo = 0.45) => env(K.t, t0, t1, fi, fo);
  /** callout text: black box, white (or yellow) Montserrat italic caps; optional flag in front */
  K.T = (x, y, text, t0, t1, o = {}) => { const a = ea(t0, t1, 0.12, 0.4); if (a <= 0) return; const size = (o.size || 30) * 1.12;
    ctx.save(); ctx.globalAlpha = a; ctx.font = `italic 900 ${size * U}px Montserrat`; const tw = ctx.measureText(text).width, fh = size * 0.8 * U, fw = o.flag ? fh * o.flag.width / o.flag.height + 14 * U : 0;
    const w = tw + size * 0.8 * U + fw, h = size * 1.5 * U, x0 = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2, rev = clamp((K.t - t0) / (0.2 + text.length * 0.012));
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12 * U; ctx.shadowOffsetY = 3 * U; ctx.fillStyle = 'rgba(14,14,16,0.93)'; ctx.fillRect(x0, y - h / 2, lerp(h, w, clamp(rev * 1.5)), h); ctx.shadowColor = 'transparent';
    if (o.kind === 'dark') { ctx.strokeStyle = R.RC.gold; ctx.lineWidth = 2 * U; ctx.strokeRect(x0, y - h / 2, w, h); }
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y - h / 2, w * clamp(rev * 1.2), h); ctx.clip();
    ctx.fillStyle = o.kind === 'yellow' ? R.RC.yellow : '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x0 + size * 0.4 * U + fw, y + 2 * U);
    if (o.flag) { const ww = fw - 14 * U; ctx.drawImage(o.flag, x0 + size * 0.4 * U, y - fh / 2, ww, fh); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.5 * U; ctx.strokeRect(x0 + size * 0.4 * U, y - fh / 2, ww, fh); }
    ctx.restore(); ctx.restore(); BOX('text', x0, y - h / 2, x0 + w, y + h / 2, a * (rev > 0.3 ? 1 : 0), text); };
  /** place pin: dot (gold star for capitals / key cities) + white place box beside it, optional flag on the box */
  K.P = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); const a = ea(t0, t1, 0.3, 0.5); if (a <= 0) return [x, y];
    const sc = popIn(K.t, t0); ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8 * U;
    if (o.star) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.45 : 1) * 19 * U, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = '#f5c84a'; ctx.fill(); ctx.lineWidth = 2.5 * U; ctx.strokeStyle = '#141414'; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(0, 0, 10 * U, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3.5 * U; ctx.strokeStyle = '#141414'; ctx.stroke(); }
    ctx.restore(); BOX('el', x - 14 * U, y - 14 * U, x + 14 * U, y + 14 * U, a, 'pindot ' + text);
    if (text) { const size = o.size || 27; ctx.save(); ctx.font = `800 ${size * U}px Montserrat`; const tw = ctx.measureText(text).width + size * 0.8 * U; ctx.restore();
      const fw = o.flag ? size * 1.1 * U : 0, bx = o.side === 'left' ? x - 22 * U - tw / 2 - fw : o.side === 'below' ? x : x + 22 * U + tw / 2 + fw, by = o.side === 'below' ? y + 18 * U : y;
      R.nameBox(ctx, text, bx, by, { size, a, U, italic: false, anchor: o.side === 'below' ? 'top' : 'mid' });
      if (o.flag) R.flag(ctx, o.flag, o.side === 'left' ? bx + tw / 2 + fw / 2 + 4 * U : bx - tw / 2 - fw / 2 - 4 * U, by + (o.side === 'below' ? size * 0.72 * U : 0), size * 0.75 * U, a, U); }
    return [x, y]; };
  /** big italic map label (country / region / river), optional flag above */
  K.L = (ll, text, t0, t1, o = {}) => { const [x, y] = K.S(ll); R.label(ctx, text, x, y, { size: (o.size || 40) * 1.25, a: ea(t0, t1, 0.4, 0.6) * (o.alpha ?? 1), U, flagImg: o.flag || null, faint: !!o.serif && false }); };
  K.I = (img, x, y, h, t0, t1, o = {}) => icon(ctx, img, x, y, h * U * (o.k ?? 1.6), { alpha: ea(t0, t1, o.fi ?? 0.3, o.fo ?? 0.5) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip });
  K.A = (img, x, y, h, n, t0, t1, o = {}) => army(ctx, img, x, y, h * U * (o.k ?? 1.7), n, { alpha: ea(t0, t1, o.fi ?? 0.3, 0.5) * (o.alpha ?? 1), scale: o.pop === false ? 1 : popIn(K.t, t0), flip: !!o.flip, t: K.t, march: o.march || 0, gap: o.gap ?? 0.5, U });
  /** flag marker: flat flag (was a pole flag), (x, y) = centre */
  K.flag = (img, x, y, h, t0, t1) => { const sc = popIn(K.t, t0); if (sc <= 0) return; R.flag(ctx, img, x, y, h * (img === K.F.deMarker ? 2.3 : 1.4) * U * sc, ea(t0, t1, 0.3, 0.5), U); };
  /** big italic headline (reference: Montserrat 900 italic, white, soft shadow) */
  K.big = (text, y, t0, t1, o = {}) => R.label(ctx, text, o.x ?? FW / 2, y, { size: o.size || 72, a: ea(t0, t1, 0.3, 0.45), U, color: o.color || '#fff', flagImg: o.flag || null });
  K.FLL = (img, ll, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); K.flag(img, x + (o.dx || 0) * U, y, o.h || 40, t0, t1); };
  const RAWG = new Set(['Minefield_Map_Marker', 'Oder_Berlin_Distance_Bar']);
  /** a pack graphic centred at x,y, w = width at 1080p. Text cards are redrawn from the pack's SVG text. */
  K.G = (img, x, y, w, t0, t1, o = {}) => {
    if (!img) return; const a = ea(t0, t1, o.fi ?? 0.2, 0.45) * (o.alpha ?? 1), sc = o.pop === false ? 1 : popIn(K.t, t0); if (a <= 0 || sc <= 0) return;
    const nm = (NAME.get(img) || '').replace(/^(g|x)_/, ''), card = cards[nm];
    if (card && !o.raw && !RAWG.has(nm)) { R.packCard(ctx, card, x, y, w * (o.k ?? 1.05), { a, U, scale: sc, reveal: clamp((K.t - t0) / 0.5) }); return; }
    const ww = w * U * sc * (o.k ?? 1), hh = ww * img.height / img.width;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; ctx.shadowOffsetY = 4 * U;
    if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.drawImage(img, -ww / 2, -hh / 2, ww, hh); } else ctx.drawImage(img, x - ww / 2, y - hh / 2, ww, hh);
    ctx.restore(); if (!o.nobox) BOX(o.kind || 'el', x - ww / 2, y - hh / 2, x + ww / 2, y + hh / 2, a * (sc > 0.7 ? 1 : 0), 'g ' + nm);
  };
  /** dates go into the bottom pill (pack date cards → their text) */
  let dateNow = null;
  K.date = (img, t0, t1) => { const nm = (NAME.get(img) || '').replace(/^(g|x)_/, ''), c = cards[nm]; if (!c) return; const a = ea(t0, t1, 0.2, 0.3); if (a > 0 && (!dateNow || a > dateNow[1])) dateNow = [c.texts.map((x) => x.text).join(' '), a]; };
  K.dateText = (text, t0, t1) => { const a = ea(t0, t1, 0.2, 0.3); if (a > 0 && (!dateNow || a > dateNow[1])) dateNow = [text, a]; };
  /** big portrait card (top-right) from a pack card name or a person key */
  K.card = (img, t0, t1, o = {}) => { const key = typeof img === 'string' ? img : cardKey[NAME.get(img)]; if (!key) return; const p = person(key), a = ea(t0, t1, 0.4, 0.5);
    if (K.portrait) R.bigCard(ctx, FW, p.img, p.full, { a, U, focus: p.focus, sub: p.sub, bg: p.bg, w: 250, h: 318, x: (W - 250 * U) / 2, y: ((opts.cardY ?? 270 * U) - FY) / U });
    else R.bigCard(ctx, W, p.img, p.full, { a, U, focus: p.focus, sub: p.sub, bg: p.bg, x: o.x ?? null, y: o.y ?? 40 }); };
  /** diamond token for a person at screen x,y */
  K.D = (key, x, y, t0, t1, o = {}) => { const p = person(key); R.diamond(ctx, p.img, x, y, (o.s || 74) * 1.35 * U, { name: o.name ?? p.name, a: ea(t0, t1, 0.3, 0.45), U, scale: popIn(K.t, t0), focus: p.focus, bg: p.bg }); };
  K.DL = (key, ll, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); K.D(key, x + (o.dx || 0) * U, y, t0, t1, o); };
  K.N = (x, y, text, t0, t1, o = {}) => R.numBox(ctx, text, x, y, { size: o.size || 44, a: ea(t0, t1, 0.2, 0.4), U, caption: o.caption || '', align: o.align || 'center', reveal: clamp((K.t - t0) / 0.5) });
  K.coin = (x, y, r, t0, t1, o = {}) => R.coin(ctx, x, y, r * U, { img: o.img || null, text: o.text ?? '?', a: ea(t0, t1, 0.2, 0.4), U, scale: popIn(K.t, t0), lit: o.lit ?? 1 });
  K.item = (x, y, h, imgs, t0, t1) => R.itemCard(ctx, x, y, h * U, imgs, { a: ea(t0, t1, 0.3, 0.45), U, scale: popIn(K.t, t0) });
  K.place = (img, ll, h, name, t0, t1, o = {}) => { const [x, y] = K.S(ll, o.dy || 0); R.place(ctx, img, x + (o.dx || 0) * U, y, h * U, name, { a: ea(t0, t1, 0.3, 0.5), U, scale: popIn(K.t, t0), size: o.size || 26 }); };
  K.form = (img, x, y, h, rows, cols, t0, t1, o = {}) => R.formation(ctx, img, x, y, h * 1.3 * U, rows, cols, { a: ea(t0, t1, 0.3, 0.5), U, flip: !!o.flip, t: K.t, march: o.march || 0, flagImg: o.flag || null, scale: popIn(K.t, t0), tint: o.tint || null });
  K.dim = (a) => { if (a <= 0) return; if (a >= 0.6) BOX('cover', 0, 0, W, H, 1); ctx.fillStyle = `rgba(${STYLE.dimRGB},${a * STYLE.dimK})`; ctx.fillRect(-FX, -FY, W, H); };
  /** polyline arrow in screen space, drawn on with progress u (reference: bold, light rim) */
  K.arrow = (pts, u, { color = SOV, width = 8, dash = null, head = true, alpha = 1 } = {}) => {
    if (u <= 0 || alpha <= 0 || pts.length < 2) return; width *= 1.2;
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1] * clamp(u), q = [pts[0]];
    for (let i = 1; i < pts.length; i++) { if (d[i] <= L) q.push(pts[i]); else { const s = (L - d[i - 1]) / (d[i] - d[i - 1]); q.push([lerp(pts[i - 1][0], pts[i][0], s), lerp(pts[i - 1][1], pts[i][1], s)]); break; } }
    if (q.length < 2) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    if (dash) ctx.setLineDash(dash.map((x) => x * U));
    path(); ctx.strokeStyle = 'rgba(10,10,12,0.7)'; ctx.lineWidth = (width + 6) * U; ctx.stroke();
    path(); ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.setLineDash([]);
    if (head) { const [x1, y1] = q[q.length - 1]; let k = q.length - 2; while (k > 0 && Math.hypot(q[k][0] - x1, q[k][1] - y1) < 6 * U) k--; const [x0, y0] = q[k];
      const an = Math.atan2(y1 - y0, x1 - x0), Lh = width * 3.2 * U; ctx.fillStyle = color; ctx.strokeStyle = 'rgba(10,10,12,0.75)'; ctx.lineWidth = 3 * U;
      ctx.beginPath(); ctx.moveTo(x1 + Math.cos(an) * Lh * 0.55, y1 + Math.sin(an) * Lh * 0.55); ctx.lineTo(x1 + Math.cos(an + 2.45) * Lh, y1 + Math.sin(an + 2.45) * Lh); ctx.lineTo(x1 + Math.cos(an - 2.45) * Lh, y1 + Math.sin(an - 2.45) * Lh); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  };
  const RCOL = { '#b3bac2': '#dfe5ec', '#d75b52': '#ff4b3e' };
  K.RT = (name, t0, t1, o = {}) => { const r = meta.routes[name]; if (!r) return; const a = ea(t0, t1, 0.15, 0.5) * (o.alpha ?? 1); if (a <= 0) return;
    const col = o.color || RCOL[r.color] || r.color;
    r.pts.forEach((pl) => K.arrow(pl.map((p) => K.S(p)), (K.t - t0) / (o.dur || 1.2), { color: col, width: o.width || (r.dash ? 5 : 8), dash: r.dash ? [16, 11] : null, head: o.head ?? r.tip, alpha: a })); };
  K.routePt = (name, u) => { const pl = meta.routes[name].pts[0], d = [0]; for (let i = 1; i < pl.length; i++) d.push(d[i - 1] + Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]));
    const L = d[d.length - 1] * clamp(u); let i = 1; while (i < pl.length - 1 && d[i] < L) i++; const s = (L - d[i - 1]) / Math.max(1e-9, d[i] - d[i - 1]); return [lerp(pl[i - 1][0], pl[i][0], s), lerp(pl[i - 1][1], pl[i][1], s)]; };
  K.Q = (a, b, t0, t1, o = {}) => { const [ax, ay] = K.S(a), [bx, by] = K.S(b), bend = o.bend ?? 0.18, mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
    const pts = Array.from({ length: 31 }, (_, i) => { const s = i / 30; return [(1 - s) ** 2 * ax + 2 * (1 - s) * s * mx + s * s * bx, (1 - s) ** 2 * ay + 2 * (1 - s) * s * my + s * s * by]; });
    K.arrow(pts, (K.t - t0) / (o.dur || 1.0), { color: o.color || SOV, width: o.width || 9, dash: o.dash || null, head: o.head ?? true, alpha: ea(t0, t1, 0.1, 0.5) }); };
  K.river = (key, a, color = '#8fe3ff') => { const Rv = meta.riverNamed[key]; if (!Rv || a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = color; ctx.shadowBlur = 14 * U; ctx.strokeStyle = color;
    Rv.forEach((pl) => { ctx.beginPath(); pl.forEach((p, i) => { const [x, y] = K.S(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.lineWidth = 5 * U; ctx.stroke(); }); ctx.restore(); };
  K.ring = (x, y, rx, ry, u, { color = '#dfe5ec', alpha = 1, width = 5 } = {}) => { if (u <= 0 || alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.setLineDash([14 * U, 9 * U]);
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = (width + 4) * U; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(u)); ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke(); ctx.restore(); };
  /** snow: the pack's two transparent snow planes drifting (near faster), plus a few flakes */
  K.snow = (a) => { if (a <= 0) return; ctx.save(); ctx.translate(-FX, -FY);
    [['x_Snow_Overlay_Far', 18, 0.9], ['x_Snow_Overlay_Near', 42, 1]].forEach(([n, sp, k]) => { const img = im[n]; if (!img) return; const oy = (K.t * sp * U) % H, ox = Math.sin(K.t * 0.3) * 20 * U;
      ctx.globalAlpha = a * k; ctx.drawImage(img, ox, oy - H, W, H); ctx.drawImage(img, ox, oy, W, H); });
    ctx.fillStyle = '#fff'; for (let i = 0; i < 120; i++) { const s = (i * 7919) % 1000 / 1000, r = (i * 104729) % 1000 / 1000, z = 0.4 + ((i * 31) % 10) / 12, sp = 60 + 80 * z;
      const x = ((s * W + Math.sin(K.t * 0.8 + i) * 30 * U + K.t * 25 * U * z) % (W + 20 * U)) - 10 * U, y = ((r * H + K.t * sp * U) % (H + 20 * U)) - 10 * U;
      ctx.globalAlpha = a * (0.3 + 0.45 * z); ctx.beginPath(); ctx.arc(x, y, (1.3 + 2.2 * z) * U, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore(); };
  K.flatFlag = (img, x, y, h) => { if (img) R.flag(ctx, img, x + h * img.width / img.height / 2, y + h / 2, h, 1, U); };
  /** full-frame illustration (cinematic) with a slow push */
  K.full = (img, t0, t1, o = {}) => { const a = ea(t0, t1, o.fi ?? 0.5, o.fo ?? 0.5); if (a <= 0 || !img) return 0; const u = (K.t - t0) * (o.push ?? 0.02), s = Math.max(W / img.width, H / img.height) * (1.02 + u);
    ctx.save(); ctx.translate(-FX, -FY); ctx.globalAlpha = a; ctx.drawImage(img, W * (o.fx ?? 0.5) - img.width * s * (o.fx ?? 0.5), H * (o.fy ?? 0.5) - img.height * s * (o.fy ?? 0.5), img.width * s, img.height * s);
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    if (a > 0.6) BOX('cover', 0, 0, W, H, 1); return a; };

  // ------------------------------------------------------------------ camera, date pill, sfx (concatenated from the parts)
  const moves = PARTS.flatMap((p) => p.moves);
  const cam = cameraPath([30.5, 52.6, 41], moves, 0.008);
  const PILL = PARTS.flatMap((p) => p.pills);
  const pillAt = (t) => { let cur = null, t0 = 0, nx = Infinity; for (let i = 0; i < PILL.length; i++) if (t >= PILL[i][0]) { cur = PILL[i][1]; t0 = PILL[i][0]; nx = PILL[i + 1]?.[0] ?? Infinity; } return [cur, Math.min(clamp((t - t0) / 0.25), clamp((nx - t) / 0.15))]; };
  const shakes = PARTS.flatMap((p) => p.shakes || []);
  const shakeAt = (t) => { let a = 0; shakes.forEach(([a0, a1, amp]) => { a = Math.max(a, env(t, a0, a1, 0.1, 0.7) * amp); }); a *= U; return [Math.sin(t * 71) * a, Math.cos(t * 53) * a * 0.7]; };
  const sfx = PARTS.flatMap((p) => p.sfx).concat(moves.filter((m) => !m.cut).map((m) => [m.t0, 'whoosh', Math.min(2, m.t1 - m.t0), 0.5])).sort((a, b) => a[0] - b[0]);

  function render(t) {
    const c = cam(t), sh = shakeAt(t);
    const cz = opts.zoom ? [c[0], c[1], c[2] / opts.zoom] : c;
    const v = new View(W, H, opts.camAt ? opts.camAt(t, cz) : cz, [sh[0], sh[1] + (opts.dy || 0)]);
    K.v = v; K.t = t; dateNow = null;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
    drawMap(v);
    volga(ctx, v, '#1c2c38');
    let ta = 1; PARTS.forEach((p) => { if (p.terr) ta *= p.terr(t); });
    political(t, v, ta);
    vignette(ctx, W, H, 0.45);
    let cin = 0, dimmed = 0, nomap = 0;
    ctx.save(); ctx.translate(FX, FY);
    PARTS.forEach((p) => { if (t < p.T0 - 1 || t > p.T1 + 1) return; const r = p.draw(K, t) || {}; cin = Math.max(cin, r.cin || 0); dimmed = Math.max(dimmed, r.dim || 0); nomap = Math.max(nomap, r.nomap || 0); });
    ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    minimap(ctx, W, H, im['plate_01_small.jpg'], meta.plates['01'], v, clamp((20 - v.span) / 6) * (1 - cin) * (1 - dimmed) * (1 - nomap), U);
    const [pt, pa] = pillAt(t), hide = (1 - cin) * (1 - dimmed);
    if (dateNow) R.datePill(ctx, W, H, dateNow[0], dateNow[1] * hide, U); else R.datePill(ctx, W, H, pt, pa * hide, U);
    const fo = clamp((t - 594.8) / 1.8); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  }

  return { render, duration: DURATION, sfx, silence: 9999, music: true, vo: 'data/soviet/vo_full.wav', cues: {}, shots: [] };
}

/** open-polyline corner cutting (keeps the end points) */
function chaikinOpen(p, it = 2) {
  for (let k = 0; k < it; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(p[p.length - 1]); p = q; }
  return p;
}
