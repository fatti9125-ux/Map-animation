// North Pole 3:45–5:36 — Charles Francis Hall and the Polaris 1871 (attempt 3, ship record, arsenic), the 19 on the floe,
// three attempts / three failures, the Royal Navy 1875 (attempt 4): no open polar sea, Markham's record, scurvy, retreat 1876.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 224.0, T1 = 336.6;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'i_Drifting_Floe.png', 'i_Polaris_19_On_Floe.png', 'i_Fade_To_White.png', 'i_Ice_Wall.png', 'i_Food_Shortage_Marker.png',
  'i_Fog_Snow_Wind_Layer.png', 'i_Pole_Glow.png', 'i_Crew_Marker.png',
  's_USS_Polaris.png', 's_HMS_Alert.png', 's_HMS_Discovery.png', 's_British_Sledge_Sailor.png', 's_Loaded_Sledge.png', 's_US_Navy_Arctic_Sailor.png', 's_Rescue_Ship_1884.png',
  's_Food_Crates_and_Barrels.png', 's_Charles_Francis_Hall.png', 's_George_Nares.png', 's_Albert_Hastings_Markham.png',
  'c_Charles_Francis_Hall_Card.jpg', 'c_George_Nares_Card.jpg', 'c_Albert_Hastings_Markham_Card.jpg', 'c_Henry_Hudson_Card.jpg', 'c_William_Edward_Parry_Card.jpg',
  'f_United_States_37_Stars_1871_And_1875.png', 'f_Royal_Navy_White_Ensign.png', 'f_United_Kingdom_1801.png'];

let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    y1871: c('In 1871, the Americans', 224), hall: c('An explorer named Charles', 227), polaris: c('sails North in a ship called', 229), channel: c('He takes her up the narrow', 232),
    between: c('between Greenland and Canada', 233), further: c('further North than any ship', 235), rec: c('82 degrees, 29 minutes', 237), reach: c('The pole seems within reach', 240),
    sick: c('Then Hall suddenly falls sick', 242), dead: c('Within about two weeks', 244), stroke: c('The official inquiry says', 246), later: c('but nearly 100 years later', 248),
    test: c('scientists test his remains', 251), arsenic: c('They find large doses of arsenic', 253), poisoned: c('Someone on board may have', 255), charged: c('No one was ever charged', 257),
    apart: c('The expedition falls apart', 259), stranded: c('19 of its people end up', 261), drift: c('They drift on it for about', 264), km: c('almost 3,000 kilometers', 266),
    found: c('until a ship finds them', 268), three: c('Three attempts, three failures', 270), destroy: c('and the next expedition is about', 272), oldest: c('the oldest idea in this story', 275),
    y1875: c('In 1875, Britain sends', 277), warships: c('two warships', 280), nares: c('under Captain George', 284), push: c('They push North through the same', 286),
    used: c('the Polaris used', 288), top: c('Into the sea at the very top', 292), should: c('this is where the open polar sea should', 295), waste: c('They find a wasteland of ice', 298),
    noopen: c('no open water, no shortcut', 300), every: c('nothing but ice in every direction', 303), idea: c('The idea that had pulled', 306), isdead: c('is dead', 310),
    foot: c('The British send men North on foot', 311), may1876: c('In May 1876', 314), markham: c('a team led by Albert Markham', 315), m8320: c('reaches 83 degrees 20 minutes', 318),
    apartM: c('But the men are falling apart', 321), gums: c('Their gums bleed', 323), legs: c('their legs swell', 324), wounds: c('old wounds open again', 325),
    scurvy: c('It is scurvy', 327), winter: c("The expedition can't survive", 331), retreats: c('In 1876, it retreats South', 333),
  };
  return {
    stages: [
      { map: '03', t0: Q.y1871 - 0.5, t1: Q.sick - 0.1, start: [900, 840, 1150], fi: 0.6, moves: [{ ...K.mv(Q.channel, 930, 700, 1000, 2.2), close: true }, K.mv(Q.further, 990, 420, 760, 2.2)] },
      { map: null, t0: Q.sick - 0.1, t1: Q.apart - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#0b1620' },
      { map: '02', t0: Q.apart - 0.1, t1: Q.three - 0.1, start: [820, 470, 860], fi: 0.5, moves: [K.mv(Q.drift, 790, 590, 820, 4.5), K.mv(Q.km - 0.3, 770, 660, 820, 1.2)] },
      { map: null, t0: Q.three - 0.1, t1: Q.destroy - 0.1, start: [960, 540, 1920], fi: 0.4, fill: '#081420' },
      { map: '08', t0: Q.destroy - 0.1, t1: Q.y1875 - 0.1, start: [960, 540, 1200], fi: 0.5, push: 0.02 },
      { map: '03', t0: Q.y1875 - 0.1, t1: Q.every - 0.1, start: [880, 800, 1100], fi: 0.5, moves: [K.mv(Q.push, 910, 640, 1000, 2.0), K.mv(Q.top, 975, 360, 720, 2.0)] },
      { map: null, t0: Q.every - 0.1, t1: Q.idea - 0.1, start: [960, 540, 1920], fi: 0.4, fill: '#081420' },
      { map: '08', t0: Q.idea - 0.1, t1: Q.foot - 0.1, start: [960, 540, 900], fi: 0.5, push: 0.02 },
      { map: '03', t0: Q.foot - 0.1, t1: Q.apartM - 0.1, start: [985, 340, 600], fi: 0.5, moves: [K.mv(Q.markham, 975, 320, 520, 1.4)] },
      { map: null, t0: Q.apartM - 0.1, t1: Q.winter - 0.1, start: [960, 540, 1920], fi: 0.4, fill: '#081420' },
      { map: '03', t0: Q.winter - 0.1, t1: 336.6, start: [960, 420, 820], fi: 0.5, moves: [K.mv(Q.retreats, 900, 640, 1000, 2.4)] },
    ],
    barShow: [[Q.m8320 - 0.3, Q.apartM + 0.3]],
    barSteps: [[Q.m8320 + 0.3, 83 + 20 / 60, '1876', '#b93c4c', 'MARKHAM']],
    sfx: [[Q.y1871, 'ding'], [Q.hall, 'slide'], [Q.polaris, 'pop'], [Q.channel + 0.2, 'draw'], [Q.rec, 'rise'], [Q.reach, 'draw'], [Q.sick, 'rumble'], [Q.dead, 'drop'],
      [Q.stroke, 'type'], [Q.later, 'ding'], [Q.arsenic, 'stamp'], [Q.charged, 'type'], [Q.stranded, 'data/northpole/sfx/Ice_Crack.wav', 0.7], [Q.drift + 0.2, 'draw'], [Q.found, 'ding'],
      [Q.three, 'stamp'], [Q.three + 0.7, 'stamp'], [Q.three + 1.4, 'stamp'], [Q.destroy, 'wipe'], [Q.y1875, 'ding'], [Q.warships, 'slide'], [Q.nares, 'slide'], [Q.push + 0.2, 'draw'],
      [Q.should, 'rise'], [Q.waste, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.6, 8], [Q.noopen, 'stamp'], [Q.idea + 0.4, 'wipe'], [Q.isdead, 'stamp'], [Q.foot, 'slide'],
      [Q.may1876, 'ding'], [Q.markham + 0.3, 'draw'], [Q.m8320 + 0.3, 'rise'], [Q.gums, 'pop'], [Q.legs, 'pop'], [Q.wounds, 'pop'], [Q.scurvy, 'stamp'],
      [Q.winter, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.7, 6], [Q.retreats + 0.4, 'stamp']],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, C } = K;
  // ---------------------------------------------------------------- 1871: Hall and the Polaris up the channel (map 03) — attempt 3
  if (t < Q.sick + 0.3) {
    const t1 = Q.sick - 0.1, uR = clamp((t - Q.channel - 0.2) / (Q.rec - Q.channel));
    K.date('Date_1871', Q.y1871, Q.channel + 0.2);
    K.attempt(3, Q.y1871 + 0.3, t1);
    K.T(W * 0.62, H * 0.86, 'THE AMERICANS JOIN THE RACE', Q.y1871 + 0.5, Q.channel, { kind: 'white', size: 28, flag: 'f_United_States_37_Stars_1871_And_1875' });
    K.portrait('Charles_Francis_Hall', Q.hall, t1, { y: 140 });
    K.P('Greenland', 'GREENLAND', Q.between, t1, {});
    K.P('Ellesmere Island', 'CANADA', Q.between + 0.4, t1, { side: 'left' });
    K.P('Nares Strait', 'NARROW CHANNEL', Q.channel + 0.3, Q.further, {});
    K.RT('Hall_Polaris', Q.channel + 0.2, t1, { u: uR, width: 9 });
    const [sx, sy] = K.ride('s_USS_Polaris', 'Hall_Polaris', uR, 130, Q.polaris, t1, { dy: 24 });
    K.flag('f_United_States_37_Stars_1871_And_1875', sx + 135 * U, sy - 20 * U, 36, Q.polaris + 0.3, t1);
    K.card('Polaris', sx, sy + 70 * U, Q.polaris + 0.2, Q.further, { kind: 'white', size: 24 });
    K.T(W * 0.72, H * 0.86, 'FURTHER NORTH THAN ANY SHIP', Q.further, t1, { kind: 'gold', size: 30 });
    K.card('Hall_Ship_Record', sx + 30 * U, sy + 80 * U, Q.rec, t1, { kind: 'gold', size: 28 });
    K.ring(sx, sy - 40 * U, 90 * U, Q.rec, t1, { color: '#ffd23a' });
    // the pole seems within reach (it lies just off the top of this map)
    const [tx, ty] = K.S([960, -220]);
    K.Q([sx, sy - 70 * U], [tx, ty + 24 * U], Q.reach, t1, { screen: true, color: '#ffd23a', dash: [14, 10], dur: 0.9, bend: 0.1 });
    K.P([960, -220], 'NORTH POLE', Q.reach + 0.3, t1, { red: true });
  }
  // ---------------------------------------------------------------- Hall falls sick, dies; arsenic in 1968
  if (t > Q.sick - 0.4 && t < Q.apart + 0.3) {
    const t1 = Q.apart - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.sick - 0.1, t1, { blur: 12, bright: 0.4, push: 0.01 });
    const r = K.portrait('Charles_Francis_Hall', Q.sick, t1, { x: 300, y: 200, w: 380 });
    if (r && t > Q.dead) { const a = env(t, Q.dead, t1, 0.3, 0.4); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.rect(r[0], r[1], r[2], r[3]); ctx.clip();
      ctx.translate(r[0] + r[2], r[1]); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-70 * U, 40 * U, 140 * U, 36 * U); ctx.restore(); }
    K.T(W * 0.62, 260 * U, 'HALL FALLS SICK', Q.sick + 0.2, Q.stroke, { kind: 'red', size: 32 });
    K.date('Date_8_NOVEMBER_1871', Q.dead, Q.later);
    K.T(W * 0.62, 360 * U, 'DEAD WITHIN ~2 WEEKS', Q.dead + 0.2, Q.stroke, { kind: 'white', size: 30 });
    K.T(W * 0.62, 260 * U, 'OFFICIAL INQUIRY: A STROKE', Q.stroke + 0.1, Q.later + 0.4, { kind: 'white', size: 30 });
    K.date('Date_1968', Q.later + 0.4, t1);
    K.T(W * 0.62, 360 * U, 'SCIENTISTS TEST HIS REMAINS', Q.test, t1, { kind: 'blue', size: 30 });
    K.stamp('ARSENIC', W * 0.62, 520 * U, Q.arsenic + 0.3, t1, { size: 64 });
    K.A('s_US_Navy_Arctic_Sailor', W * 0.62, H - 30 * U, 230, 6, Q.poisoned, t1, { gap: 0.55 });
    K.hand('someone on board?', W * 0.62, H - 300 * U, Q.poisoned + 0.3, t1, { size: 44, color: '#ffd23a' });
    K.T(W * 0.62, 660 * U, 'NO ONE WAS EVER CHARGED', Q.charged, t1, { kind: 'red', size: 28 });
  }
  // ---------------------------------------------------------------- 19 people adrift on a floe for ~6 months (map 02)
  if (t > Q.apart - 0.4 && t < Q.three + 0.3) {
    const t1 = Q.three - 0.1, u = clamp((t - Q.drift - 0.2) / (Q.found - Q.drift));
    K.T(W / 2, 64 * U, 'THE EXPEDITION FALLS APART', Q.apart, Q.drift, { kind: 'red', size: 30 });
    K.RT('Polaris_Ice_Floe_Drift', Q.drift + 0.2, t1, { u, width: 8 });
    const [fx, fy] = K.S(K.routePt('Polaris_Ice_Floe_Drift', u));
    K.O('Drifting_Floe', Q.stranded, t1, { at: [fx, fy - 40 * U], w: 250, pop: false });
    K.O('Polaris_19_On_Floe', Q.stranded + 0.2, t1, { at: [fx, fy - 46 * U], w: 185 });
    K.card('Polaris_19_Survivors', fx + 280 * U, fy - 90 * U, Q.stranded + 0.5, Q.km, { kind: 'gold', size: 26 });
    K.card('Polaris_Floe_Duration', W / 2, 150 * U, Q.drift + 0.3, t1, { kind: 'gold', size: 32 });
    K.P('Greenland', 'GREENLAND', Q.apart + 0.3, t1, {});
    K.P('Labrador', 'LABRADOR', Q.km, t1, { side: 'left', up: 50 });
    K.P('Newfoundland', 'NEWFOUNDLAND', Q.found, t1, { side: 'left', up: 14 });
    const [nx, ny] = K.S(K.pin('Newfoundland'));
    K.I('s_Rescue_Ship_1884', nx + 170 * U, ny + 60 * U, 130, Q.found + 0.2, t1, { slide: 120, bob: 3 });
    K.T(nx + 400 * U, ny + 60 * U, 'A SHIP FINDS THEM', Q.found + 0.4, t1, { kind: 'white', size: 24 });
  }
  // ---------------------------------------------------------------- three attempts, three failures
  if (t > Q.three - 0.4 && t < Q.destroy + 0.3) {
    const t1 = Q.destroy - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.three - 0.1, t1, { blur: 12, bright: 0.4 });
    [['Henry_Hudson', 1, 0.22], ['William_Edward_Parry', 2, 0.5], ['Charles_Francis_Hall', 3, 0.78]].forEach(([n, i, fx], k) => {
      const tt = Q.three + k * 0.7; K.portrait(n, tt, t1, { x: (W * fx) / U - 130, y: 200, w: 260 });
      K.T(W * fx, 160 * U, `ATTEMPT ${i}`, tt, t1, { kind: 'blue', size: 28 });
      K.stamp('THE ICE WINS', W * fx, 640 * U, tt + 0.25, t1, { size: 30, color: '#9fd8ee' }); });
    K.T(W / 2, H - 120 * U, 'THREE ATTEMPTS · THREE FAILURES', Q.three + 1.5, t1, { kind: 'red', size: 32 });
  }
  // ---------------------------------------------------------------- the oldest idea in this story (map 08)
  if (t > Q.destroy - 0.4 && t < Q.y1875 + 0.3) {
    const t1 = Q.y1875 - 0.1, [cx, cy] = K.S([960, 540]), k = K.scale();
    K.pulse(cx, cy, 150 * k, Q.destroy, t1, { color: '#8fe3ff' });
    K.card('Open_Polar_Sea', W / 2, 150 * U, Q.destroy + 0.2, t1, { kind: 'gold', size: 32 });
    K.hand('the oldest idea in this story', cx, cy + 240 * k, Q.oldest, t1, { size: 46 });
  }
  // ---------------------------------------------------------------- 1875: the Royal Navy — attempt 4 (map 03)
  if (t > Q.y1875 - 0.4 && t < Q.every + 0.3) {
    const t1 = Q.every - 0.1, uR = clamp((t - Q.push - 0.2) / (Q.top + 1.5 - Q.push));
    K.date('Date_1875', Q.y1875, Q.push);
    K.attempt(4, Q.y1875 + 0.3, t1);
    K.T(W * 0.66, H * 0.86 - 260 * U, 'BRITAIN SENDS THE ROYAL NAVY', Q.y1875 + 0.4, Q.warships + 0.2, { kind: 'white', size: 28, flag: 'f_Royal_Navy_White_Ensign' });
    const gy = H - 60 * U;
    K.I('s_HMS_Alert', W * 0.5, gy, 300, Q.warships, Q.push, { slide: 260, fo: 0.3 });
    K.I('s_HMS_Discovery', W * 0.8, gy, 300, Q.warships + 0.5, Q.push, { slide: 260, fo: 0.3 });
    K.card('Alert_Discovery', W * 0.65, gy + 10 * U, Q.warships + 0.6, Q.push, { kind: 'gold', size: 28 });
    K.portrait('George_Nares', Q.nares, t1, { y: 140 });
    // up the same channel the Polaris used
    K.RT('Hall_Polaris', Q.used - 0.2, t1, { u: 1, width: 6, dash: [12, 10], alpha: 0.55, head: false });
    K.T(W / 2, 64 * U, 'THE SAME CHANNEL AS THE POLARIS', Q.used, Q.top, { kind: 'blue', size: 28 });
    K.RT('Nares_Alert_and_Discovery', Q.push + 0.2, t1, { u: uR, width: 9 });
    K.ride('s_HMS_Alert', 'Nares_Alert_and_Discovery', uR, 110, Q.push + 0.2, t1, { dy: 22, dx: -30 });
    K.ride('s_HMS_Discovery', 'Nares_Alert_and_Discovery', Math.max(0, uR - 0.06), 110, Q.push + 0.4, t1, { dy: 50, dx: 40 });
    K.flag('f_Royal_Navy_White_Ensign', W - 160 * U, 200 * U, 50, Q.push + 0.4, t1);
    // where the open polar sea should begin …
    const [ox, oy] = K.S([975, 200]), k = K.scale(), R = Math.max(128 * k, 150 * U), aG = env(t, Q.should, Q.waste + 0.6, 0.5, 0.3);
    if (aG > 0) { ctx.save(); ctx.globalAlpha = aG * 0.6; ctx.fillStyle = '#2f8fb0'; ctx.beginPath(); ctx.arc(ox, oy, R, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    K.ring(ox, oy, R, Q.should, t1, { color: '#8fe3ff', dash: [14, 10], lw: 5 });
    K.T(ox, oy - R - 40 * U, 'OPEN POLAR SEA?', Q.should + 0.3, Q.waste, { kind: 'blue', size: 28 });
    // … a wasteland of ice
    const fw = K.im.i_Fade_To_White, aw = env(t, Q.waste, t1, 0.8, 0.4) * 0.9;
    if (fw && aw > 0) { ctx.save(); ctx.globalAlpha = aw; ctx.beginPath(); ctx.arc(ox, oy, R, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(fw, ox - R * 1.2, oy - R * 1.2, R * 2.4, R * 2.4); ctx.restore(); }
    K.O('Ice_Wall', Q.waste + 0.2, t1, { at: [ox, oy + R * 0.2], w: (1.7 * R) / U });
    K.T(ox, oy - R - 40 * U, 'A WASTELAND OF ICE', Q.waste + 0.2, Q.noopen, { kind: 'white', size: 30 });
    K.stamp('NO OPEN WATER · NO SHORTCUT', W * 0.3, H * 0.8, Q.noopen + 0.2, t1, { size: 40 });
  }
  if (t > Q.every - 0.4 && t < Q.idea + 0.3) {
    const t1 = Q.idea - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.every - 0.1, t1, { fi: 0.4, push: 0.035, fx: 0.7 });
    K.T(W / 2, H - 100 * U, 'ICE IN EVERY DIRECTION', Q.every + 0.4, t1, { kind: 'blue', size: 32 });
  }
  // ---------------------------------------------------------------- the open polar sea is dead (map 08)
  if (t > Q.idea - 0.4 && t < Q.foot + 0.3) {
    const t1 = Q.foot - 0.1, [cx, cy] = K.S([960, 540]), k = K.scale(), u = ease(clamp((t - Q.idea - 0.4) / 2.6));
    const img = K.im.i_Fade_To_White; if (img && u > 0) { ctx.save(); ctx.globalAlpha = env(t, Q.idea + 0.4, t1, 0.3, 0.4); ctx.beginPath(); ctx.arc(cx, cy, 165 * k * u, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(img, cx - 200 * k, cy - 200 * k, 400 * k, 400 * k); ctx.restore(); }
    K.T(W / 2, 150 * U, '300 YEARS OF BELIEF', Q.idea + 0.3, Q.isdead, { kind: 'gold', size: 30 });
    K.stamp('DEAD', cx, cy, Q.isdead, t1, { size: 80 });
  }
  // ---------------------------------------------------------------- May 1876: Markham's sledges reach 83°20′ (map 03)
  if (t > Q.foot - 0.4 && t < Q.apartM + 0.3) {
    const t1 = Q.apartM - 0.1, uR = clamp((t - Q.markham - 0.3) / (Q.m8320 + 0.3 - Q.markham - 0.3));
    K.T(W / 2, 150 * U, 'ON FOOT, PULLING SLEDGES', Q.foot + 0.2, Q.may1876, { kind: 'white', size: 30, flag: 'f_United_Kingdom_1801' });
    K.date('Date_MAY_1876', Q.may1876, t1);
    K.portrait('Albert_Hastings_Markham', Q.markham, t1, { y: 140 });
    K.RT('Markham_83_20', Q.markham + 0.3, t1, { u: uR, width: 10 });
    const [mx, my] = K.S(K.routePt('Markham_83_20', uR));
    K.I('s_Loaded_Sledge', mx - 70 * U, my + 30 * U, 80, Q.foot + 0.3, t1, { bob: 2 });
    K.A('s_British_Sledge_Sailor', mx + 40 * U, my + 30 * U, 110, 4, Q.foot + 0.4, t1, { march: 1, gap: 0.45 });
    K.T(mx, my - 150 * U, '83°20′N · A NEW RECORD', Q.m8320 + 0.4, t1, { kind: 'gold', size: 28 });
  }
  // ---------------------------------------------------------------- scurvy
  if (t > Q.apartM - 0.4 && t < Q.winter + 0.3) {
    const t1 = Q.winter - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.apartM - 0.1, t1, { blur: 10, bright: 0.42, push: 0.02 });
    const fog = K.im.i_Fog_Snow_Wind_Layer; if (fog) { ctx.save(); ctx.globalAlpha = env(t, Q.apartM, t1, 0.4, 0.3) * 0.6; const x = -((t * 60 * U) % W); ctx.drawImage(fog, x, 0, W, H); ctx.drawImage(fog, x + W, 0, W, H); ctx.restore(); }
    K.I('s_British_Sledge_Sailor', W * 0.27, H - 20 * U, 720, Q.apartM, t1, { slide: -300 });
    K.T(W * 0.68, 150 * U, 'THE MEN ARE FALLING APART', Q.apartM + 0.2, Q.gums, { kind: 'white', size: 30 });
    K.T(W * 0.68, 300 * U, 'GUMS BLEED', Q.gums, t1, { kind: 'red', size: 34 });
    K.T(W * 0.68, 400 * U, 'LEGS SWELL', Q.legs, t1, { kind: 'red', size: 34 });
    K.T(W * 0.68, 500 * U, 'OLD WOUNDS OPEN', Q.wounds, t1, { kind: 'red', size: 34 });
    K.stamp('SCURVY', W * 0.68, 660 * U, Q.scurvy, t1, { size: 64 });
    K.O('Food_Shortage_Marker', Q.scurvy + 0.8, t1, { at: [W * 0.6, 870 * U], w: 120 });
    K.T(W * 0.75, 870 * U, 'NO FRESH FOOD', Q.scurvy + 0.9, t1, { kind: 'gold', size: 28 });
  }
  // ---------------------------------------------------------------- no second winter: retreat south (map 03)
  if (t > Q.winter - 0.4) {
    const t1 = 336.6, ub = clamp((t - Q.retreats - 0.3) / 2.6);
    const fog = K.im.i_Fog_Snow_Wind_Layer; if (fog) { ctx.save(); ctx.globalAlpha = env(t, Q.winter + 0.4, t1, 0.6, 0.3) * 0.3; const x = -((t * 90 * U) % W); ctx.drawImage(fog, x, 0, W, H); ctx.drawImage(fog, x + W, 0, W, H); ctx.restore(); }
    K.T(W / 2, 150 * U, "CAN'T SURVIVE ANOTHER WINTER", Q.winter + 0.2, Q.retreats, { kind: 'white', size: 30 });
    K.RT('Nares_Alert_and_Discovery', Q.winter, t1, { u: 1, width: 7, alpha: 0.7, head: false });
    K.ride('s_HMS_Alert', 'Nares_Alert_and_Discovery', 1 - ub, 110, Q.winter, t1, { dy: 22, dx: -30, flip: ub > 0 });
    K.ride('s_HMS_Discovery', 'Nares_Alert_and_Discovery', Math.max(0, 0.94 - ub), 110, Q.winter + 0.2, t1, { dy: 50, dx: 40, flip: ub > 0 });
    K.T(W / 2, 64 * U, '1876 · RETREAT SOUTH', Q.retreats, t1, { kind: 'gold', size: 32 });
    K.iceWins(Q.retreats + 0.4, t1);
  }
}
