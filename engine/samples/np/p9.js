// North Pole 14:43–16:37 — 1968: Ralph Plaisted's snowmobiles from northern Canada to the pole (19 April), confirmed by a US Air
// Force plane; 1969: Wally Herbert on foot; the Moon; the three answers (no land, the wrong map, proof); Peary probably never
// got there; Plaisted first beyond doubt; every one of them moved the flag further north — the pole, still moving.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 882.6, T1 = 997.2;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'bg_Moon_Horizon_1969.jpg', 'i_Plaisted_4_Team.png', 'i_Pressure_Ridge.png', 'i_Ice_Crack.png', 'i_Open_Water_Lead.png',
  'i_Aircraft_Confirmation_Ring.png', 'i_Pole_Glow.png', 'i_Deep_Water_Layer.png', 'i_Sea_Ice_Ocean_Cutaway.png', 'i_Thin_Ice_Layer.png', 'i_Ice_Drift_Arrows.png',
  'i_Compass_Rose.png', 'i_Route_Uncertainty_Question_Marks.png', 'i_Damage_Splinters.png', 'i_Fog_Snow_Wind_Layer.png',
  's_Plaisted_Snowmobile.png', 's_Snowmobile_Rider_1968.png', 's_Ralph_Plaisted.png', 's_Walter_Pederson.png', 's_Gerald_Pitzl.png', 's_Jean_Luc_Bombardier.png',
  's_USAF_Confirmation_Plane.png', 's_Husky_Dog_Team.png', 's_Wally_Herbert.png', 's_Apollo_Lunar_Lander.png', 's_HMS_Alert.png', 's_USS_Polaris.png', 's_USS_Jeannette.png',
  's_Jeannette_Crushed.png', 's_Robert_Peary.png', 's_Peary_Field_Diary.png', 's_Hopewell.png',
  'c_Ralph_Plaisted_Card.jpg', 'c_Walter_Pederson_Card.jpg', 'c_Gerald_Pitzl_Card.jpg', 'c_Jean_Luc_Bombardier_Card.jpg', 'c_Wally_Herbert_Card.jpg', 'c_Robert_Peary_Card.jpg',
  'c_Henry_Hudson_Card.jpg', 'c_William_Edward_Parry_Card.jpg', 'c_Charles_Francis_Hall_Card.jpg', 'c_George_Nares_Card.jpg', 'c_Adolphus_Greely_Card.jpg',
  'c_George_W_De_Long_Card.jpg', 'c_Fridtjof_Nansen_Card.jpg', 'c_Salomon_Andree_Card.jpg', 'c_Umberto_Cagni_Card.jpg',
  'f_United_States_50_Stars_1960_Onward.png', 'f_Generic_Record_Pennant.png', 'f_Canada_1965_Onward.png', 'f_United_Kingdom_1801.png', 'f_American_Flag_Drop.png'];

const US = 'f_United_States_50_Stars_1960_Onward', CA = 'f_Canada_1965_Onward', UK = 'f_United_Kingdom_1801';
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    y68: c('In 1968, an American insurance', 882.9), salesman: c('insurance salesman', 884.9), plaisted: c('Ralph Plaisted', 886.0), canada: c('from Northern Canada', 887.6),
    team: c('with a small team', 888.6), machine: c('a new kind of machine', 890.1), snow: c('snowmobiles', 891.9), ride: c('They ride north across', 893.3),
    stopped: c('stopped everyone for centuries', 896.8), ridges: c('centuries, ridges', 897.8), cracks: c('cracks, open water', 899.4), water: c('open water', 900.1),
    apr19: c('On the 19th of April, 1968', 901.2), reach: c('they reach the North Pole', 903.6), proof: c('there is proof', 906.2), next: c('The next day, a US Air Force', 907.6),
    af: c('US Air Force plane', 908.4), confirms: c('independently confirms', 910.3), firsts: c('It is the first surface journey', 913.1), disputes: c('nobody disputes', 915.5),
    y69: c('One year later, in April 1969', 917.1), wally: c("Wally Herbert's team", 919.8), foot: c('on foot with dog teams', 921.3), peery: c('the way Peery said', 923.3),
    moon: c('Three months after that, humans land', 926.3), why: c("So why couldn't anyone reach", 929.3), a1: c('First, because there is nothing there', 933.0),
    noland: c('no land', 935.6), thin: c('Just thin ice floating', 936.4), deep: c('four kilometers deep', 938.5), drifts: c('ice that drifts, cracks', 940.4), treadmill: c('a walk on a treadmill', 943.7),
    a2: c('Second, because people believed', 945.7), wrongmap: c('the wrong map', 947.4), y300: c('For 300 years', 948.6), open: c('searched for an open sea', 949.9),
    ships: c('kept sending ships', 952.9), crushed: c('which the ice crushed', 954.1), a3: c('Third, because surviving', 956.1), prove: c("You also had to prove", 958.7),
    landmarks: c('With no landmarks', 960.5), argued: c('every claim could be argued', 963.2), q2: c('Which famous explorer probably', 965.2), robert: c('Robert Peery', 968.5),
    decades: c('believed him for decades', 970.1), q3: c('And who got there first', 972.1), overice: c('Over the ice, beyond any doubt', 973.6), rp: c('Ralph Plaested', 975.6),
    hudson: c('Hudson', 979.1), parry: c('Perry', 979.6), hall: c('Hall', 980.3), nares: c('Nairs', 980.8), greely: c('Greeley', 981.3), delong: c('Delong', 981.8),
    nansen: c('Nansen', 982.5), andree: c('Andre', 983.1), cagni: c('Cagney', 983.6), peary: c('Peery', 984.1), none: c('none of them reached it', 985.0),
    every: c('but every one of them moved', 987.3), point: c('And the point they were all', 991.1), still: c('still out there', 992.8), middle: c('still in the middle', 994.1), moving: c('still moving', 996.2),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.5, ...o });
  const mv = (t, x, y, w, d = 1.2) => K.mv(t, x, y, w, d);
  const F = (t0, t1) => ({ map: null, t0, t1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' });
  return {
    stages: [
      W_(T0 + 0.1, Q.y69 - 0.1, [800, 520, 1150], [mv(Q.canada, 850, 500, 760, 1.1), mv(Q.ride, 905, 455, 640, 1.2), mv(Q.reach, 948, 412, 470, 0.9),
        mv(Q.next, 945, 405, 760, 1.1), mv(Q.firsts, 935, 425, 1000, 1.2)]),
      W_(Q.y69 - 0.1, Q.moon - 0.1, [880, 360, 1150], [mv(Q.peery, 930, 400, 1000, 1.1)]),
      F(Q.moon - 0.1, Q.why - 0.1), F(Q.why - 0.1, Q.a2 - 0.1),
      { map: '08', t0: Q.a2 - 0.1, t1: Q.a3 - 0.1, start: [960, 560, 1250], fi: 0.5, push: 0.01, moves: [K.mv(Q.ships, 960, 540, 1000, 1.3)] },
      F(Q.a3 - 0.1, Q.hudson - 0.4),
      W_(Q.hudson - 0.4, T1, [960, 440, 1400], [mv(Q.point, 960, 410, 820, 2.0), mv(Q.middle, 960, 400, 520, 2.0)]),
    ],
    barShow: [[Q.reach - 0.4, Q.y69 - 0.2], [Q.every - 0.3, Q.point + 1.0]],
    barSteps: [[Q.reach + 0.3, 90, '1968 · ON ICE', '#8952b7', 'PLAISTED']],
    sfx: [[Q.y68, 'ding'], [Q.plaisted, 'slide'], [Q.canada, 'pop'], [Q.team, 'patter'], [Q.snow, 'rise'], [Q.ride, 'draw'], [Q.ridges, 'data/northpole/sfx/Ice_Crack.wav', 0.6],
      [Q.cracks, 'pop'], [Q.water + 0.3, 'data/northpole/sfx/Water_Splash.wav', 0.5], [Q.apr19, 'ding'], [Q.reach + 0.3, 'rise'], [Q.proof, 'stamp'], [Q.next, 'ding'],
      [Q.af, 'data/northpole/sfx/Map_Whoosh.wav', 0.7], [Q.confirms + 0.4, 'pop'], [Q.firsts, 'rise'], [Q.y69, 'ding'], [Q.wally, 'slide'], [Q.foot, 'patter'], [Q.peery, 'draw'],
      [Q.moon, 'rumble'], [Q.why, 'ding'], [Q.a1, 'type'], [Q.noland, 'pop'], [Q.deep, 'pop'], [Q.drifts, 'data/northpole/sfx/Ice_Crack.wav', 0.5], [Q.a2, 'type'], [Q.open, 'draw'],
      [Q.ships, 'slide'], [Q.crushed, 'data/northpole/sfx/Hull_Creak.wav', 0.8], [Q.a3, 'type'], [Q.prove, 'pop'], [Q.argued, 'stamp'], [Q.q2, 'type'], [Q.robert, 'slide'],
      [Q.q3, 'type'], [Q.rp, 'rise'], ...['hudson', 'parry', 'hall', 'nares', 'greely', 'delong', 'nansen', 'andree', 'cagni', 'peary'].map((k) => [Q[k], 'pop']),
      [Q.none, 'pop'], [Q.every, 'rise'], [Q.point, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.5, 5], [Q.moving, 'ding']],
    shakes: [[Q.ridges, Q.ridges + 0.5, 4], [Q.crushed, Q.crushed + 0.7, 6]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, meta } = K;
  const POLE = [960, 400];
  // ---------------------------------------------------------------- 1968: Plaisted's snowmobiles, from northern Canada to the pole; the Air Force confirms
  if (t < Q.y69 + 0.3) {
    const t1 = Q.y69 - 0.1, u = clamp((t - Q.ride) / (Q.reach + 0.2 - Q.ride)), [px, py] = K.S(POLE);
    K.date('Date_1968', Q.y68, Q.stopped - 0.3);
    K.T(44 * U, 64 * U, meta.cards.Final_Attempt || 'FINAL ATTEMPT', Q.y68 + 0.3, Q.ride, { kind: 'blue', size: 28, align: 'left' });
    K.portrait('Ralph_Plaisted', Q.plaisted - 0.3, t1, { y: 140, w: 210 });
    K.T(W / 2, H - 90 * U, 'AN AMERICAN INSURANCE SALESMAN · RALPH PLAISTED', Q.salesman, Q.canada, { kind: 'white', size: 26, flag: US });
    K.P(K.routePt('Plaisted_Snowmobile_Route', 0), 'NORTHERN CANADA', Q.canada, Q.reach, { side: 'left', up: 46 });
    const [ex, ey] = K.S(K.routePt('Plaisted_Snowmobile_Route', 0));
    K.flag(CA, ex + 50 * U, ey - 60 * U, 34, Q.canada + 0.2, Q.reach);
    [['Walter_Pederson', 270], ['Gerald_Pitzl', 496], ['Jean_Luc_Bombardier', 722]].forEach(([n, x], i) => K.portrait(n, Q.team + i * 0.3, Q.ride + 0.6, { y: 140, w: 210, x }));
    K.T(W / 2, H - 90 * U, 'A SMALL TEAM', Q.team + 0.2, Q.machine, { kind: 'white', size: 28 });
    K.T(W / 2, H - 90 * U, 'A NEW KIND OF MACHINE · SNOWMOBILES', Q.machine + 0.2, Q.ride + 0.4, { kind: 'gold', size: 28 });
    K.I('s_Snowmobile_Rider_1968', W * 0.78, H - 150 * U, 300, Q.snow - 0.2, Q.ride + 0.6, { slide: 260 });
    K.P(POLE, 'NORTH POLE', Q.y68 + 0.6, t1, { red: true, side: 'left', up: -130 });
    K.RT('Plaisted_Snowmobile_Route', Q.ride, t1, { u, width: 9 });
    const [sx, sy] = K.S(K.routePt('Plaisted_Snowmobile_Route', u));
    K.I('s_Plaisted_Snowmobile', sx, sy + 24 * U, 80, Q.snow, t1, { bob: 2 });
    K.O('Plaisted_4_Team', Q.ride, t1, { at: [sx - 110 * U, sy + 10 * U], w: 110 });
    // ridges, cracks, open water along the way
    [['Pressure_Ridge', Q.ridges + 0.3, 0.35, 170, 'RIDGES', 0.27], ['Ice_Crack', Q.cracks, 0.55, 150, 'CRACKS', 0.5], ['Open_Water_Lead', Q.water + 0.3, 0.75, 120, 'OPEN WATER', 0.73]].forEach(([n, tt, uu, w, lab, fx]) => {
      const [ix, iy] = K.S(K.routePt('Plaisted_Snowmobile_Route', uu)); K.O(n, tt, Q.apr19 + 0.4, { at: [ix + 120 * U, iy - 30 * U], w, nobox: n === 'Pressure_Ridge' });
      K.T(W * fx, H - 90 * U, lab, tt, Q.apr19, { kind: 'red', size: 28 }); });
    K.T(W / 2, 64 * U, 'THE SAME BROKEN, MOVING ICE', Q.stopped - 0.2, Q.apr19, { kind: 'white', size: 30 });
    // 19 April: the pole — proof
    K.date('Date_19_APRIL_1968', Q.apr19, Q.next);
    K.O('Pole_Glow', Q.reach, t1, { at: [px, py], w: 90, glow: '#ff6060' });
    K.G('f_American_Flag_Drop', px + 70 * U, py - 40 * U, 60, Q.reach + 0.6, t1, {});
    K.stamp('THIS TIME · PROOF', W * 0.68, H * 0.7, Q.proof, Q.next + 0.6, { size: 42, color: '#7fe0a0' });
    // the next day: a US Air Force plane confirms the position
    K.date('Date_20_APRIL_1968', Q.next, t1);
    const ua = clamp((t - Q.af) / 4.0);
    K.I('s_USAF_Confirmation_Plane', lerp(-260 * U, W + 260 * U, ua), lerp(470 * U, 330 * U, ua), 110, Q.af, Q.af + 4.0, { pop: false, fi: 0.1, fo: 0.1 });
    K.O('Aircraft_Confirmation_Ring', Q.confirms + 0.4, t1, { at: [px, py], w: 200 });
    K.card('Air_Force_Confirmation', W / 2, H - 90 * U, Q.confirms + 0.2, Q.firsts, { kind: 'gold', size: 30, flag: US });
    K.T(W / 2, H - 90 * U, 'THE FIRST SURFACE JOURNEY NOBODY DISPUTES', Q.firsts + 0.2, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- 1969: Wally Herbert on foot with dog teams — the way Peary said he did it
  if (t > Q.y69 - 0.4 && t < Q.moon + 0.3) {
    const t1 = Q.moon - 0.1, u = clamp((t - Q.wally) / (Q.foot + 0.6 - Q.wally)) * 0.66, [px, py] = K.S(POLE);
    K.date('Date_6_APRIL_1969', Q.y69, t1);
    K.portrait('Wally_Herbert', Q.wally - 0.4, t1, { y: 140, w: 210 });
    K.T(W / 2, H - 90 * U, 'WALLY HERBERT’S TEAM · ON FOOT', Q.wally, Q.peery, { kind: 'white', size: 28, flag: UK });
    K.P(POLE, 'NORTH POLE', Q.y69 + 0.3, t1, { red: true, up: 60 });
    K.RT('Wally_Herbert_Dog_Teams', Q.wally - 0.2, t1, { u, width: 9 });
    const [dx, dy] = K.S(K.routePt('Wally_Herbert_Dog_Teams', u));
    K.I('s_Husky_Dog_Team', dx, dy + 22 * U, 70, Q.wally, t1, { bob: 2 });
    K.flag(UK, px + 40 * U, py - 70 * U, 36, Q.foot + 0.6, t1);
    K.RT('Peary_Claim_1909', Q.peery, t1, { dur: 1.2, width: 7 });
    K.portrait('Robert_Peary', Q.peery, t1, { y: 140, w: 210, x: 270 });
    K.T(W / 2, H - 90 * U, 'THE WAY PEARY SAID HE DID IT · 60 YEARS EARLIER', Q.peery + 0.2, t1, { kind: 'gold', size: 26 });
  }
  // ---------------------------------------------------------------- July 1969: the Moon
  if (t > Q.moon - 0.4 && t < Q.why + 0.3) {
    const t1 = Q.why - 0.1;
    K.full('bg_Moon_Horizon_1969', Q.moon - 0.1, t1, { push: 0.02 });
    K.I('s_Apollo_Lunar_Lander', W * 0.66, H * 0.9, 430, Q.moon + 0.3, t1, {});
    K.date('Date_20_JULY_1969', Q.moon + 0.2, t1);
    K.hand('three months later…', W * 0.3, H * 0.3, Q.moon + 0.4, t1, { size: 50, color: '#ffd23a' });
  }
  // ---------------------------------------------------------------- why 400 years? 1: no land — thin ice on a deep ocean, drifting
  if (t > Q.why - 0.4 && t < Q.a2 + 0.3) {
    const t1 = Q.a2 - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.why - 0.1, t1, { blur: 14, bright: 0.32, push: 0.01 });
    K.card('Question_1', W / 2, 420 * U, Q.why, Q.a1, { kind: 'gold', size: 40 });
    K.big('400 YEARS', 580, Q.why + 0.8, Q.a1, { size: 110, color: '#ffd23a' });
    K.card('Answer_1', W / 2, 64 * U, Q.a1, t1, { kind: 'gold', size: 32 });
    const aN = env(t, Q.a1 + 0.4, t1, 0.4, 0.4);
    if (aN > 0) { const p = K.panel(aN, [['Deep_Water_Layer', Q.a1 + 0.4, 0.5], ['Sea_Ice_Ocean_Cutaway', Q.a1 + 0.7, 0.5], ['Thin_Ice_Layer', Q.thin, 0.5, 'up']], { w: 1240, y: H / 2 + 30 * U, bg: '#9fd0e4' });
      K.O('Ice_Drift_Arrows', Q.drifts, t1, { at: [W / 2, p[1] + 150 * U], w: 700, nobox: true, dx: Math.sin(t * 1.2) * 30 * U }); }
    K.T(W / 2, H - 90 * U, 'NO LAND', Q.noland, Q.deep, { kind: 'red', size: 30 });
    K.card('Arctic_Ocean_Depth', W / 2, H - 90 * U, Q.deep, Q.drifts, { kind: 'blue', size: 28 });
    K.T(W / 2, H - 90 * U, 'IT DRIFTS · IT CRACKS', Q.drifts + 0.2, Q.treadmill, { kind: 'white', size: 28 });
    K.T(W / 2, H - 90 * U, 'EVERY JOURNEY · A WALK ON A TREADMILL', Q.treadmill, t1, { kind: 'gold', size: 28 });
  }
  // ---------------------------------------------------------------- 2: the wrong map — 300 years searching for an open sea; ships crushed
  if (t > Q.a2 - 0.4 && t < Q.a3 + 0.3) {
    const t1 = Q.a3 - 0.1, gy = H - 60 * U;
    K.card('Answer_2', W / 2, 64 * U, Q.a2, t1, { kind: 'gold', size: 32 });
    K.card('Open_Polar_Sea', W / 2, 160 * U, Q.open, t1, { kind: 'blue', size: 30 });
    K.T(W / 2, H - 90 * U, 'FOR 300 YEARS', Q.y300, Q.ships, { kind: 'white', size: 30 });
    [['s_Hopewell', 0.16], ['s_HMS_Alert', 0.38], ['s_USS_Polaris', 0.6], ['s_USS_Jeannette', 0.82]].forEach(([img, fx], i) =>
      K.I(img, W * fx, gy, 200, Q.ships + i * 0.25, Q.crushed + 0.4, { slide: 200, bob: 2 }));
    K.I('s_Jeannette_Crushed', W * 0.5, gy, 260, Q.crushed + 0.3, t1, {});
    K.O('Damage_Splinters', Q.crushed + 0.3, t1, { at: [W * 0.5, gy - 120 * U], w: 300, nobox: true });
    K.stamp('CRUSHED', W * 0.5, H * 0.45, Q.crushed + 0.3, t1, { size: 48 });
  }
  // ---------------------------------------------------------------- 3: proof — no landmarks, every claim argued; Peary probably never; Plaisted first beyond doubt
  if (t > Q.a3 - 0.4 && t < Q.hudson) {
    const t1 = Q.hudson - 0.5, t3 = Q.q2 - 0.1, t4 = Q.q3 - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.a3 - 0.1, t1, { blur: 14, bright: 0.32, push: 0.01, fx: 0.3 });
    K.card('Answer_3', W / 2, 64 * U, Q.a3, t3, { kind: 'gold', size: 32 });
    K.hand('surviving wasn’t enough…', W / 2, 260 * U, Q.a3 + 0.5, Q.prove, { size: 50, color: '#ffe6a8' });
    K.hand('you had to prove you’d been there', W / 2, 260 * U, Q.prove, t3, { size: 50, color: '#ffd23a' });
    K.O('Compass_Rose', Q.a3 + 0.7, t3, { at: [W * 0.3, 560 * U], w: 230, rot: (t - Q.a3) * 2.0 });
    K.I('s_Peary_Field_Diary', W * 0.68, 720 * U, 300, Q.prove + 0.2, t3, {});
    K.O('Route_Uncertainty_Question_Marks', Q.landmarks + 0.5, t3, { at: [W * 0.68, 470 * U], w: 300, nobox: true });
    K.T(W / 2, H - 90 * U, 'NO LANDMARKS · NO WAY TO CHECK', Q.landmarks + 0.2, Q.argued, { kind: 'white', size: 28 });
    K.T(W / 2, H - 90 * U, 'EVERY CLAIM COULD BE ARGUED WITH', Q.argued, t3, { kind: 'red', size: 28 });
    // Peary
    K.card('Question_2', W / 2, 64 * U, Q.q2, t4, { kind: 'gold', size: 30 });
    K.portrait('Robert_Peary', Q.q2 + 0.5, t4, { x: W / 2 / U - 160, y: 170, w: 320 });
    K.stamp(meta.cards.Claim_Disputed || 'CLAIM DISPUTED', W * 0.72, H * 0.5, Q.robert + 0.5, t4, { size: 40 });
    K.hand('the world believed him for decades', W / 2, H - 100 * U, Q.decades, t4, { size: 44, color: '#ffe6a8' });
    // Plaisted
    K.card('Question_3', W / 2, 64 * U, Q.q3, t1, { kind: 'gold', size: 30 });
    K.T(W / 2, 150 * U, 'OVER THE ICE · BEYOND ANY DOUBT', Q.overice, t1, { kind: 'white', size: 28 });
    K.portrait('Ralph_Plaisted', Q.q3 + 0.5, t1, { x: W * 0.3 / U - 150, y: 220, w: 300 });
    K.I('s_Plaisted_Snowmobile', W * 0.66, 700 * U, 300, Q.overice + 0.3, t1, { slide: 260, bob: 2 });
    K.T(W * 0.66, 780 * U, 'SNOWMOBILES · 1968', Q.rp + 0.6, t1, { kind: 'gold', size: 30, flag: US });
  }
  // ---------------------------------------------------------------- every one of them moved the flag a little further north … the point, still moving
  if (t > Q.hudson - 0.6) {
    const t1 = T1 + 0.3, tP = Q.point + 0.6, [px, py] = K.S(POLE);
    const who = [['Henry_Hudson', 'hudson', 'Hudson_Hopewell'], ['William_Edward_Parry', 'parry', 'Parry_Boat_Sledges'], ['Charles_Francis_Hall', 'hall', 'Hall_Polaris'],
      ['George_Nares', 'nares', 'Nares_Alert_and_Discovery'], ['Adolphus_Greely', 'greely', 'Lockwood_and_Brainard'], ['George_W_De_Long', 'delong', 'Jeannette_Ice_Drift'],
      ['Fridtjof_Nansen', 'nansen', 'Nansen_and_Johansen_North'], ['Salomon_Andree', 'andree', 'Andree_Balloon_Flight'], ['Umberto_Cagni', 'cagni', 'Cagni_Record'], ['Robert_Peary', 'peary', 'Peary_Claim_1909']];
    const cw = 148, gap = 20, x0 = W / 2 / U - (who.length * cw + (who.length - 1) * gap) / 2;
    who.forEach(([n, k, r], i) => { K.RT(r, Q[k] - 0.1, Q.middle, { dur: 0.9, width: 6, alpha: 0.9 });
      K.portrait(n, Q[k] - 0.15, tP, { x: x0 + i * (cw + gap), y: 1080 - 40 - cw * 1300 / 1100, w: cw }); });
    who.forEach(([, , r], i) => { const [ex, ey] = K.S(K.routePt(r, 1)); K.G('f_Generic_Record_Pennant', ex, ey - 22 * U, 34, Q.every + 0.3 + i * 0.25, Q.middle, {}); });
    K.P(POLE, 'NORTH POLE', Q.hudson, t1, { red: true, side: 'left', up: -46 });
    K.T(W / 2, 64 * U, 'NONE OF THEM PROVED IT', Q.none, Q.every, { kind: 'red', size: 32 });
    K.T(W / 2, 64 * U, 'EVERY ONE MOVED THE FLAG FURTHER NORTH', Q.every + 0.1, Q.point, { kind: 'gold', size: 32 });
    K.T(W * 0.22, 300 * U, 'EACH ONE · A NEW FARTHEST NORTH', Q.every + 1.6, Q.point, { kind: 'gold', size: 26 });
    K.ring(px, py, 70 * U, Q.every + 2.6, Q.point + 0.2, { color: '#ffd23a' });
    // the point: still out there, still moving
    K.O('Pole_Glow', Q.point, t1, { at: [px, py], w: 110, glow: '#ff6060' });
    K.pulse(px, py, 150 * U, Q.point + 0.3, t1, { color: '#ffd23a' });
    K.O('Ice_Drift_Arrows', Q.still, t1, { at: [px, py + 160 * U], w: 640, nobox: true, alpha: 0.85, dx: (t - Q.still) * 14 * U });
    K.hand('still out there…', W / 2, H - 170 * U, Q.still, t1, { size: 54, color: '#ffe6a8' });
    K.hand('still moving.', W / 2, H - 90 * U, Q.moving - 0.3, t1, { size: 54, color: '#ffd23a' });
  }
}
