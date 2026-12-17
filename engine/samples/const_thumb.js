// YouTube thumbnail (16:9) for "Why couldn't anyone take Constantinople for 1,000 years?" — map-channel style:
// a bright satellite map, the city under a glowing golden dome, six invaders' arrows smashing against it (each under its
// own standard), and two huge words. Render one still: node scripts/render.mjs --sample const_thumb --w 1920 --h 1080 --stills 0.5
import { setMapStyle, STYLE, loadImages, View, drawPlates, vignette, flagEl, clamp } from '../src/atlas.js';

export const DURATION = 1;
const CPL = [28.98, 41.01];
// [standard, origin lon/lat, bend]
const ATTACKS = [
  ['g_Crusaders_Symbolic_Standard', [21.0, 40.6], 0.06],
  ['g_Arabs_Symbolic_Standard', [22.6, 37.9], 0.06],
  ['g_Bulgars_Symbolic_Standard', [28.2, 44.75], -0.10],
  ['g_Rus_Symbolic_Standard', [36.0, 44.6], 0.10],
  ['g_Ottomans_Symbolic_Standard', [36.8, 41.7], -0.06],
  ['g_Persians_Symbolic_Standard', [36.6, 38.0], -0.06],
];

export async function create(canvas, W, H) {
  setMapStyle('sat'); STYLE.cosLat = true;
  const ctx = canvas.getContext('2d'), U = H / 1080;
  const meta = await (await fetch('../data/const/const.json')).json();
  const PL = ['01', '03', '07', '06'];
  const im = await loadImages('../data/const/img', [...PL.map((k) => `plate_${k}_sat.jpg`), 'plate_base_sat.jpg', 'g_Arrow_Shatter_Burst.png', 'g_Smoke_Puff.png',
    'Theodosian_Intact_Tower.png', 'p_Mehmed_II.png', ...ATTACKS.map((a) => `${a[0]}.png`)]);
  Object.keys(im).forEach((k) => { im[k.replace(/\.(png|jpg)$/, '')] = im[k]; });
  const plates = PL.map((k) => ({ img: im[`plate_${k}_sat`], bb: meta.plates[k] })).sort((a, b) => (b.bb[2] - b.bb[0]) - (a.bb[2] - a.bb[0]));
  const under = { img: im.plate_base_sat, bb: [-40.0, -26.0, 110.0, 84.0] };

  function arrow(pts, color, width) {
    const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 14 * U; path(); ctx.strokeStyle = '#140c0a'; ctx.lineWidth = (width + 10) * U; ctx.stroke();
    ctx.shadowColor = 'transparent'; path(); ctx.strokeStyle = color; ctx.lineWidth = width * U; ctx.stroke();
    const [x1, y1] = pts[pts.length - 1], [x0, y0] = pts[pts.length - 4], an = Math.atan2(y1 - y0, x1 - x0), L = width * 2.7 * U;
    ctx.fillStyle = color; ctx.strokeStyle = '#140c0a'; ctx.lineWidth = 5 * U; ctx.beginPath();
    ctx.moveTo(x1 + Math.cos(an) * L * 0.6, y1 + Math.sin(an) * L * 0.6); ctx.lineTo(x1 + Math.cos(an + 2.45) * L, y1 + Math.sin(an + 2.45) * L);
    ctx.lineTo(x1 + Math.cos(an - 2.45) * L, y1 + Math.sin(an - 2.45) * L); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore();
  }

  function render() {
    // the city sits right of centre; the words go top-left over the Balkans
    const v = new View(W, H, [25.6, 40.39, 26]);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.filter = 'saturate(1.35) contrast(1.08) brightness(1.04)'; drawPlates(ctx, v, plates, under); ctx.filter = 'none';
    vignette(ctx, W, H, 0.5);
    const [cx, cy] = v.p(...CPL), R = 128 * U;

    // arrows: from each origin, bending in, stopping at the dome
    ATTACKS.forEach(([std, o, bend]) => {
      const [ax, ay] = v.p(...o), d = Math.hypot(cx - ax, cy - ay), ux = (cx - ax) / d, uy = (cy - ay) / d;
      const bx = cx - ux * (R + 34 * U), by = cy - uy * (R + 34 * U), mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
      const pts = Array.from({ length: 40 }, (_, i) => { const s = 0.1 + (i / 39) * 0.9; return [(1 - s) ** 2 * ax + 2 * (1 - s) * s * mx + s * s * bx, (1 - s) ** 2 * ay + 2 * (1 - s) * s * my + s * s * by]; });
      arrow(pts, '#ff3b2f', 22);
      flagEl(ctx, im[std], ax + 20 * U, ay - 34 * U, 60 * U, { U, t: 0.3, pole: 0.75 });
      // impact on the dome
      const ix = cx - ux * R, iy = cy - uy * R, b = im.g_Arrow_Shatter_Burst, bw = 150 * U;
      ctx.save(); ctx.globalAlpha = 0.95; ctx.drawImage(b, ix - bw / 2, iy - bw / 2, bw, bw * b.height / b.width); ctx.restore();
    });

    // the golden dome over the city
    ctx.save();
    const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
    g.addColorStop(0, 'rgba(255,226,140,0.10)'); g.addColorStop(0.78, 'rgba(255,205,90,0.30)'); g.addColorStop(1, 'rgba(255,236,170,0.75)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = '#ffd56a'; ctx.shadowBlur = 40 * U; ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 7 * U; ctx.stroke();
    ctx.shadowBlur = 80 * U; ctx.lineWidth = 3 * U; ctx.stroke(); ctx.restore();
    // the walls (a tower) inside the dome
    { const tw = im.Theodosian_Intact_Tower, h = 190 * U, w = h * tw.width / tw.height;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20 * U; ctx.drawImage(tw, cx - w / 2, cy - h * 0.62, w, h); ctx.restore(); }

    // city name plate under the dome
    ctx.save(); ctx.font = `900 ${40 * U}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const name = 'CONSTANTINOPLE', tw = ctx.measureText(name).width, py = cy + R + 66 * U;
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16 * U; ctx.fillStyle = 'rgba(16,22,30,0.92)';
    ctx.beginPath(); ctx.roundRect(cx - tw / 2 - 22 * U, py - 30 * U, tw + 44 * U, 60 * U, 10 * U); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#f0c273'; ctx.lineWidth = 3 * U; ctx.stroke(); ctx.fillStyle = '#fff3da'; ctx.fillText(name, cx, py + 2 * U); ctx.restore();

    // the words: a dark wash top-left, then two huge lines
    const wash = ctx.createLinearGradient(0, 0, W * 0.62, H * 0.55); wash.addColorStop(0, 'rgba(4,10,18,0.78)'); wash.addColorStop(1, 'rgba(4,10,18,0)');
    ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H);
    const line = (txt, x, y, size, fill, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `900 ${size * U}px Montserrat`; ctx.textBaseline = 'alphabetic';
      ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.16 * U; ctx.strokeStyle = '#0b0b0d'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 24 * U; ctx.shadowOffsetY = 8 * U;
      ctx.strokeText(txt, 0, 0); ctx.shadowColor = 'transparent'; ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
    line('1,000 YEARS', 64 * U, 190 * U, 150, '#ffd23a', -0.035);
    line('UNTOUCHABLE', 70 * U, 345 * U, 128, '#ffffff', -0.035);
    // the main character: Mehmed II, the sultan who finally took the city, big at the bottom-left, looking at it
    { const m = im.p_Mehmed_II, h = 610 * U, w = h * m.width / m.height, x = -24 * U, y = H - h + 4 * U;
      const sh = ctx.createRadialGradient(x + w * 0.45, H, 40 * U, x + w * 0.45, H, w * 0.95); sh.addColorStop(0, 'rgba(4,10,18,0.7)'); sh.addColorStop(1, 'rgba(4,10,18,0)');
      ctx.fillStyle = sh; ctx.fillRect(0, H - h * 1.1, w * 1.6, h * 1.1);
      ctx.save(); ctx.shadowColor = 'rgba(255,214,110,0.85)'; ctx.shadowBlur = 28 * U; ctx.drawImage(m, x, y, w, h);
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30 * U; ctx.shadowOffsetX = 10 * U; ctx.drawImage(m, x, y, w, h); ctx.restore(); }
    vignette(ctx, W, H, 0.25);
    void clamp;
  }
  return { render, duration: DURATION, sfx: [], silence: 9999, music: false, cues: {}, shots: [] };
}
