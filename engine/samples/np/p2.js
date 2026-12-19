// North Pole 2:10–3:45 — the dream of an open polar sea (the pack's old map), Henry Hudson 1607 (attempt 1),
// William Edward Parry 1827 (attempt 2): boats dragged like sledges, walking north on ice that drifts south.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 129.5, T1 = 226.2;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'i_Compass_Rose.png', 'i_Ice_Crack.png', 'i_Ice_Wall.png', 'i_Pole_Glow.png', 'i_Parry_Sledge_Team.png', 'i_Parry_Northward_Walk_Arrow.png',
  'i_Parry_Southward_Ice_Arrow.png', 'i_Drifting_Floe.png', 'i_Open_Water_Lead.png', 'i_Fog_Snow_Wind_Layer.png',
  's_Hopewell.png', 's_English_Sailor_1607.png', 's_HMS_Hecla.png', 's_Parry_Boat_Sledge.png', 's_British_Sledge_Sailor.png', 's_Arctic_Whaleboat.png', 's_Sextant_and_Compass.png',
  's_Henry_Hudson.png', 's_William_Edward_Parry.png', 's_Hopewell_Cabin_Boy.png',
  'c_Henry_Hudson_Card.jpg', 'c_William_Edward_Parry_Card.jpg', 'c_Hopewell_Cabin_Boy_Card.jpg',
  'f_England_St_George_1607.png', 'f_United_Kingdom_1801.png'];

let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    s1500: c('In the 1500s', 129), china: c('to China and India', 132), thinkers: c('and many of the most respected', 134), reasonable: c('something that sounds reasonable', 137), ring: c('The ice, they say', 139),
    breakw: c('Break through it', 142), warm: c('is warm, open water', 145), sail: c('Sail across the top of the world', 148), asia: c('and you reach Asia in weeks', 150),
    y1607: c('In 1607, a London trading', 152), hudson: c('hires an English captain', 155), tiny: c('His ship is tiny', 158), crew: c('His crew is 10 men', 161), boy: c('and a boy', 162),
    sails: c('He sails North to the islands', 164), july: c('In July, he reaches', 166), noopen: c('And there, he finds no open sea', 170), packed: c('just ice packed against', 172),
    turns: c('He turns back', 176), dream: c('but the dream of the open sea', 178), survive: c('It will survive for almost', 181), centuries: c('Two centuries later', 185),
    officer: c('a British naval officer', 186), y1827: c('In 1827', 189), spitz: c('sets out from the North of Spitsbergen', 191), drag: c('His men drag heavy boats', 194),
    row: c('When they reach water, they row', 197), pull: c('When they reach ice, they pull', 199), brutal: c('It is brutal work', 201), wrong: c('and something is wrong', 202),
    walk: c('The men walk North all day', 205), checks: c('but when Perry checks', 206), less: c('they have gained far less', 208), south: c('The ice under their feet is drifting South', 211),
    treadmill: c('on a giant treadmill', 214), reaches: c('Perry reaches 82 degrees', 216), gives: c('Then he gives up', 219), record: c('It is a new record', 221), stand: c('It will stand for 49 years', 222),
    y1871: c('In 1871', 224),
  };
  return {
    stages: [
      { map: '02', t0: Q.s1500 - 0.5, t1: Q.thinkers - 0.1, start: [1120, 470, 1250], fi: 0.6, moves: [K.mv(Q.s1500 + 0.4, 1060, 420, 1500, 2.4)] },
      { map: '08', t0: Q.thinkers - 0.1, t1: Q.y1607 - 0.1, start: [960, 600, 1450], fi: 0.6, push: 0.008, moves: [K.mv(Q.reasonable - 0.6, 980, 580, 1250, 1.6), K.mv(Q.ring, 960, 560, 1050, 1.4), K.mv(Q.warm, 960, 540, 760, 1.3), K.mv(Q.sail, 1060, 560, 1250, 1.4)] },
      { map: '02', t0: Q.y1607 - 0.1, t1: Q.dream - 0.1, start: [1240, 640, 760], fi: 0.6, moves: [K.mv(Q.sails, 1150, 500, 920, 2.6), K.mv(Q.noopen - 0.3, 1080, 360, 560, 1.4)] },
      { map: '08', t0: Q.dream - 0.1, t1: Q.centuries - 0.1, start: [960, 540, 900], fi: 0.5, push: 0.012 },
      { map: '05', t0: Q.centuries - 0.1, t1: Q.drag - 0.1, start: [880, 470, 1300], fi: 0.6, moves: [{ ...K.mv(Q.y1827, 800, 560, 760, 1.6), close: true }] },
      { map: null, t0: Q.drag - 0.1, t1: Q.brutal - 0.1, start: [960, 540, 1920], fi: 0.4, fill: '#081420' },
      { map: '05', t0: Q.brutal - 0.1, t1: Q.y1871 + 0.4, start: [830, 520, 620], fi: 0.45, moves: [K.mv(Q.reaches, 860, 470, 760, 1.3)] },
    ],
    barShow: [[Q.july, Q.dream + 0.2], [Q.reaches - 0.4, Q.y1871 + 0.2]],
    barSteps: [[Q.july + 0.5, 79 + 49 / 60, '1607', '#bd683f', 'HUDSON'], [Q.reaches + 0.4, 82 + 45 / 60, '1827', '#8952b7', 'PARRY']],
    sfx: [[Q.s1500, 'ding'], [Q.china + 0.2, 'draw'], [Q.thinkers, 'wipe'], [Q.ring + 0.2, 'draw'], [Q.breakw, 'data/northpole/sfx/Ice_Crack.wav', 0.7], [Q.warm, 'rise'],
      [Q.sail + 0.3, 'draw'], [Q.y1607, 'ding'], [Q.hudson, 'slide'], [Q.tiny, 'pop'], [Q.crew, 'patter'], [Q.boy, 'pop'], [Q.sails + 0.2, 'draw'], [Q.july + 0.5, 'rise'],
      [Q.noopen, 'data/northpole/sfx/Hull_Creak.wav', 0.6], [Q.packed, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.turns + 0.3, 'stamp'], [Q.dream, 'wipe'], [Q.survive, 'draw'],
      [Q.centuries, 'whoosh', 1.0, 0.5], [Q.officer, 'slide'], [Q.y1827, 'ding'], [Q.spitz, 'pop'], [Q.drag, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.5, 7.5], [Q.drag + 0.3, 'slide'],
      [Q.row, 'data/northpole/sfx/Water_Splash.wav', 0.6], [Q.pull, 'slide'], [Q.brutal + 0.3, 'draw'], [Q.walk, 'rise'], [Q.checks, 'pop'], [Q.south, 'drop'], [Q.treadmill, 'stamp'],
      [Q.reaches + 0.4, 'rise'], [Q.gives + 0.1, 'stamp'], [Q.record, 'ding']],
    shakes: [[Q.packed, Q.packed + 0.7, 5]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, C } = K;
  // ---------------------------------------------------------------- 1500s: a shortcut to China and India (map 02)
  if (t < Q.thinkers + 0.3) {
    const t1 = Q.thinkers - 0.1;
    K.date('Date_1500s', Q.s1500, t1);
    K.P('London', 'LONDON', Q.s1500 + 0.3, t1);
    const [lx, ly] = K.S(K.pin('London')); K.flag('f_England_St_George_1607', lx - 60 * U, ly - 60 * U, 42, Q.s1500 + 0.5, t1);
    K.T(W * 0.74, H * 0.6, 'EUROPEAN TRADERS', Q.s1500 + 0.6, t1, { kind: 'white', size: 28 });
    const far = K.pin('Bering Strait');
    K.Q(K.pin('London'), far, Q.china, t1, { color: '#ffd23a', dash: [16, 10], bend: 0.12, dur: 1.4 });
    K.T(W * 0.36, 150 * U, 'A SHORTCUT TO CHINA & INDIA', Q.china + 0.4, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- the open polar sea (map 08, the pack's old map)
  if (t > Q.thinkers - 0.4 && t < Q.y1607 + 0.3) {
    const t1 = Q.y1607 - 0.1, [cx, cy] = K.S([960, 540]), k = K.scale();
    K.O('Compass_Rose', Q.thinkers + 0.2, t1, { at: [W - 150 * U, H - 160 * U], w: 170, rot: Math.sin(t * 1.3) * 0.3 });
    K.T(W / 2, 150 * U, 'WHAT THE THINKERS BELIEVED', Q.thinkers + 0.3, Q.ring - 0.1, { kind: 'white', size: 30 });
    K.hand('…something that sounds reasonable', W / 2, H - 110 * U, Q.reasonable + 0.2, Q.ring + 0.2, { size: 44 });
    // the ring of ice around the edge
    K.ring(cx, cy, 182 * k, Q.ring + 0.1, t1, { color: '#ffffff', lw: 7 });
    K.T(W / 2, 150 * U, 'ICE: ONLY A RING AROUND THE EDGE', Q.ring + 0.2, Q.warm - 0.1, { kind: 'blue', size: 30 });
    // break through it
    const out = [960, 900], inn = [960, 620];
    K.Q(out, inn, Q.breakw, Q.warm + 1.2, { color: '#ff7a68', bend: 0.02, dur: 0.8, width: 10 });
    if (t > Q.breakw + 0.6) { const [bx, by] = K.S([960, 722]); K.O('Ice_Crack', Q.breakw + 0.6, Q.warm + 1.2, { at: [bx, by], w: 260, rot: 1.2, pop: false, reveal: clamp((t - Q.breakw - 0.6) / 0.4) }); }
    // warm open water in the middle
    K.pulse(cx, cy, 160 * k, Q.warm, Q.sail, { color: '#8fe3ff' });
    K.O('Pole_Glow', Q.warm, t1, { at: [cx, cy - 30 * k], w: 70 * k / 1.0, glow: '#7fdcff', nobox: true });
    K.card('Open_Polar_Sea', W / 2, 150 * U, Q.warm + 0.1, Q.sail, { kind: 'gold', size: 34 });
    K.hand('warm, open water', W * 0.2, H * 0.84, Q.warm + 0.4, Q.sail, { size: 44 });
    // sail across the top of the world → Asia in weeks
    const path = [[1150, 930], [1040, 700], [970, 545], [1080, 380], [1260, 300]], u = clamp((t - Q.sail - 0.2) / 2.6) * 0.85;
    if (t > Q.sail) { const sp = path.map((p) => K.S(p)); K.arrow(sp, u, { color: '#ffd23a', width: 8, dash: [16, 10], alpha: env(t, Q.sail, t1, 0.2, 0.4) });
      const L = []; let tot = 0; for (let i = 1; i < sp.length; i++) { const d = Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]); L.push(d); tot += d; }
      let rem = tot * u, i = 0; while (i < L.length - 1 && rem > L[i]) { rem -= L[i]; i++; } const f = clamp(rem / L[i]), sx = lerp(sp[i][0], sp[i + 1][0], f), sy = lerp(sp[i][1], sp[i + 1][1], f);
      K.I('s_Hopewell', sx, sy + 30 * U, 120, Q.sail + 0.2, t1, { bob: 4 }); }
    K.P([1266, 356], 'ASIA', Q.asia, t1, { side: 'left' });
    K.T(W * 0.3, 150 * U, 'ASIA IN WEEKS', Q.asia + 0.2, t1, { kind: 'gold', size: 32 });
  }
  // ---------------------------------------------------------------- 1607: Henry Hudson (map 02) — attempt 1
  if (t > Q.y1607 - 0.4 && t < Q.dream + 0.3) {
    const t1 = Q.dream - 0.1;
    K.date('Date_1_MAY_1607', Q.y1607, Q.sails);
    K.attempt(1, Q.y1607 + 0.3, t1);
    K.P('London', 'LONDON', Q.y1607 + 0.1, Q.tiny - 0.1); K.P('London', 'LONDON', Q.sails + 0.2, Q.noopen - 0.5);
    const [lx, ly] = K.S(K.pin('London')); K.flag('f_England_St_George_1607', lx - 60 * U, ly - 70 * U, 46, Q.y1607 + 0.3, Q.tiny - 0.1);
    K.T(lx - 40 * U, ly + 70 * U, 'A LONDON TRADING COMPANY', Q.y1607 + 0.6, Q.hudson + 1.6, { kind: 'white', size: 24 });
    K.portrait('Henry_Hudson', Q.hudson, t1, { y: 140 });
    // the ship: 80 tons, 10 men and a boy
    const sy = H - 70 * U;
    K.I('s_Hopewell', W * 0.66, sy - 60 * U, 400, Q.tiny, Q.sails + 0.3, { slide: 300 });
    K.card('Hopewell_Tonnage_Ledger', W * 0.66, sy - 10 * U, Q.tiny + 0.3, Q.sails + 0.3, { kind: 'gold', size: 26 });
    K.A('s_English_Sailor_1607', W * 0.4, sy, 170, 10, Q.crew, Q.sails + 0.3, { gap: 0.42 });
    K.portrait('Hopewell_Cabin_Boy', Q.boy, Q.sails + 0.3, { side: 'right', w: 200, y: 150 });
    // the voyage north to Svalbard
    K.P('Norway', 'NORWAY', Q.sails + 0.2, Q.noopen);
    K.P('Svalbard', 'SVALBARD', Q.sails + 1.0, t1, { side: 'left', up: 60 });
    K.RT('Hudson_Hopewell', Q.sails + 0.3, t1, { dur: 2.8, width: 9 });
    const back = t > Q.turns + 0.2, u = back ? 1 - clamp((t - Q.turns - 0.2) / 3.0) * 0.35 : clamp((t - Q.sails - 0.3) / 2.8);
    const [hx, hy] = K.ride('s_Hopewell', 'Hudson_Hopewell', u, 110, Q.sails + 0.3, t1, { dy: 22, flip: back });
    // a wall of ice
    K.O('Ice_Wall', Q.noopen, t1, { at: [hx + 10 * U, hy - 150 * U - (1 - ease(clamp((t - Q.noopen) / 0.7))) * -60 * U], w: 620, alpha: 0.95 });
    K.stamp('NO OPEN SEA', W / 2, H * 0.78, Q.noopen + 0.4, Q.turns, { size: 46 });
    K.T(W / 2, 150 * U, 'ICE PACKED AGAINST THE COAST', Q.packed, t1, { kind: 'blue', size: 30 });
    K.iceWins(Q.turns + 0.3, t1);
  }
  // ---------------------------------------------------------------- the dream survives ~300 more years (map 08)
  if (t > Q.dream - 0.4 && t < Q.centuries + 0.3) {
    const t1 = Q.centuries - 0.1, [cx, cy] = K.S([960, 540]), k = K.scale();
    K.pulse(cx, cy, 150 * k, Q.dream, t1, { color: '#8fe3ff' });
    K.card('Open_Polar_Sea', W / 2, 150 * U, Q.dream + 0.2, t1, { kind: 'gold', size: 32 });
    const a = env(t, Q.survive, t1, 0.3, 0.4), u = ease(clamp((t - Q.survive - 0.1) / 1.6)), x0 = W * 0.2, x1 = W * 0.8, y = H - 120 * U;
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 10 * U; ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 6 * U;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, u), y); ctx.stroke(); ctx.fillStyle = C.cream; ctx.font = `700 ${30 * U}px "Libre Baskerville"`; ctx.textAlign = 'center';
      ctx.fillText('1607', x0, y + 48 * U); if (u > 0.95) ctx.fillText('~1900', x1, y + 48 * U); ctx.restore(); }
    K.T(W / 2, y - 60 * U, 'THE DREAM LIVES ~300 MORE YEARS', Q.survive + 0.4, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- 1827: Parry from Spitsbergen (map 05) — attempt 2
  if (t > Q.centuries - 0.4 && t < Q.drag + 0.3) {
    const t1 = Q.drag - 0.1;
    K.T(W / 2, 64 * U, 'TWO CENTURIES LATER', Q.centuries + 0.1, Q.y1827, { kind: 'gold', size: 32 });
    K.T(W * 0.7, H * 0.82, 'A BRITISH NAVAL OFFICER', Q.officer, t1, { kind: 'white', size: 28, flag: 'f_United_Kingdom_1801' });
    K.date('Date_1827', Q.y1827, t1);
    K.attempt(2, Q.y1827 + 0.3, t1);
    K.portrait('William_Edward_Parry', Q.y1827 + 0.2, t1, { y: 140 });
    K.P('Spitsbergen', 'SPITSBERGEN', Q.spitz, t1, { up: 34 });
    const [hx, hy] = K.S(K.routePt('Parry_Boat_Sledges', 0)); K.I('s_HMS_Hecla', hx + 10 * U, hy + 50 * U, 150, Q.spitz + 0.2, t1, { bob: 3 });
    K.flag('f_United_Kingdom_1801', hx + 110 * U, hy - 110 * U, 40, Q.spitz + 0.4, t1);
  }
  // ---------------------------------------------------------------- dragging boats like sledges (set on the pack's pressure-ridge picture)
  if (t > Q.drag - 0.4 && t < Q.brutal + 0.3) {
    const t1 = Q.brutal - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.drag - 0.1, t1, { fi: 0.4, push: 0.02, fx: 0.3 });
    const fog = K.im.i_Fog_Snow_Wind_Layer; if (fog) { ctx.save(); ctx.globalAlpha = env(t, Q.drag, t1, 0.4, 0.3) * 0.6; const x = -((t * 70 * U) % W); ctx.drawImage(fog, x, 0, W, H); ctx.drawImage(fog, x + W, 0, W, H); ctx.restore(); }
    const pull = (t - Q.drag) * 26 * U, gy = H - 40 * U;
    K.I('s_Parry_Boat_Sledge', W * 0.34 + pull, gy, 330, Q.drag + 0.1, Q.row + 0.2, { fo: 0.3 });
    K.A('s_British_Sledge_Sailor', W * 0.72 + pull, gy + 10 * U, 300, 3, Q.drag + 0.4, Q.row + 0.2, { march: 1, gap: 0.55 });
    K.T(W / 2, 150 * U, 'BOATS DRAGGED LIKE SLEDGES', Q.drag + 0.3, Q.row, { kind: 'gold', size: 32 });
    K.I('s_Arctic_Whaleboat', W * 0.64 + Math.sin(t * 2) * 6 * U, H * 0.66, 210, Q.row + 0.1, Q.pull, { bob: 6, fo: 0.3, slide: -200 });
    K.T(W / 2, 150 * U, 'WATER → THEY ROW', Q.row + 0.1, Q.pull - 0.05, { kind: 'blue', size: 32 });
    K.I('s_Parry_Boat_Sledge', W * 0.36 + (t - Q.pull) * 30 * U, gy, 330, Q.pull + 0.1, t1);
    K.A('s_British_Sledge_Sailor', W * 0.74 + (t - Q.pull) * 30 * U, gy + 10 * U, 300, 3, Q.pull + 0.2, t1, { march: 1, gap: 0.55 });
    K.T(W / 2, 150 * U, 'ICE → THEY PULL', Q.pull + 0.1, t1, { kind: 'gold', size: 32 });
  }
  // ---------------------------------------------------------------- the treadmill (map 05)
  if (t > Q.brutal - 0.4) {
    const t1 = Q.y1871 + 0.2, uR = clamp((t - Q.brutal - 0.2) / 9.5);
    K.P('Spitsbergen', 'SPITSBERGEN', Q.brutal, Q.south, { side: 'left' });
    K.RT('Parry_Boat_Sledges', Q.brutal + 0.2, t1, { u: uR, width: 9 });
    const [px, py] = K.S(K.routePt('Parry_Boat_Sledges', uR));
    // the floe under them slides south while they walk north
    const slip = t > Q.south ? (t - Q.south) * 14 * U : 0;
    K.O('Drifting_Floe', Q.south, Q.reaches, { at: [px, py + 30 * U + slip], w: 380, alpha: 0.95, pop: false });
    K.O('Parry_Sledge_Team', Q.brutal + 0.2, t1, { at: [px, py - 18 * U], w: 180 });
    K.T(px + 300 * U, py - 160 * U, 'SOMETHING IS WRONG…', Q.wrong, Q.walk, { kind: 'red', size: 28 });
    K.O('Parry_Northward_Walk_Arrow', Q.walk, Q.reaches, { at: [px - 150 * U, py - 120 * U], w: 30, nobox: true, reveal: null });
    K.T(px - 340 * U, py - 120 * U, 'WALK NORTH ALL DAY', Q.walk + 0.2, Q.treadmill - 0.1, { kind: 'white', size: 24 });
    K.I('s_Sextant_and_Compass', W * 0.15, H - 50 * U, 260, Q.checks, Q.south + 1, {});
    K.T(W * 0.17, H - 30 * U, 'POSITION CHECK', Q.checks + 0.2, Q.south + 1, { kind: 'gold', size: 22 });
    K.T(W * 0.62, H * 0.88, 'FAR LESS THAN THEY WALKED', Q.less + 0.2, Q.south, { kind: 'red', size: 30 });
    K.O('Parry_Southward_Ice_Arrow', Q.south, Q.reaches, { at: [px + 150 * U, py + 60 * U], w: 30, nobox: true });
    K.T(px + 150 * U, py + 240 * U, 'ICE DRIFTS SOUTH', Q.south + 0.2, Q.reaches, { kind: 'blue', size: 24 });
    K.stamp('A GIANT TREADMILL', W / 2, 150 * U, Q.treadmill, Q.reaches, { size: 44, rot: -0.04 });
    K.P([960, 36], 'NORTH POLE', Q.reaches, t1, { red: true });
    K.T(px, py + 90 * U, '82°45′N', Q.reaches + 0.6, t1, { kind: 'gold', size: 30 });
    K.iceWins(Q.gives + 0.1, t1);
    K.T(W / 2, 64 * U, 'A NEW RECORD · IT STANDS 49 YEARS', Q.record, t1, { kind: 'gold', size: 30 });
  }
}
