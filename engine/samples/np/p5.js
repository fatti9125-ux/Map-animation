// North Pole 7:41–10:01 — the Jeannette's wreckage turns up off Greenland (a current across the top of the world), Nansen's idea,
// the Fram's round hull, 1893 frozen in on purpose (attempt 7), the drift too slow, Nansen & Johansen on foot to 86°14′,
// the stone hut on Franz Josef Land, Jackson by pure chance, the Fram breaks free, every man home.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 460.5, T1 = 602.0;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'bg_Arctic_Stone_Winter_Camp.jpg',
  'i_Ice_Drift_Arrows.png', 'i_Pressure_Ridge.png', 'i_Food_Shortage_Marker.png', 'i_Fram_13_Crew.png', 'i_Nansen_2_Explorers.png', 'i_Ice_Crack.png',
  'i_Standard_Hull_Crush_Diagram.png', 'i_Fram_Rounded_Hull_Lift_Diagram.png', 'i_Fog_Snow_Wind_Layer.png', 'i_Pole_Glow.png', 'i_Damage_Splinters.png',
  's_Jeannette_Wreckage_Floe.png', 's_Jeannette_Crushed.png', 's_Fram.png', 's_HMS_Alert.png', 's_USS_Polaris.png', 's_Husky_Dog_Team.png', 's_Loaded_Sledge.png',
  's_Nansen_Stone_Hut.png', 's_Walrus.png', 's_Polar_Bear.png', 's_Fridtjof_Nansen.png', 's_Hjalmar_Johansen.png', 's_Frederick_Jackson.png', 's_Norwegian_Explorer_In_Fur.png',
  'c_Fridtjof_Nansen_Card.jpg', 'c_Hjalmar_Johansen_Card.jpg', 'c_Frederick_Jackson_Card.jpg',
  'f_Norway_Fram_Union_Mark_Illustrative.png', 'f_Norwegian_Flag_Drop.png', 'f_United_Kingdom_1801.png', 'f_United_States_38_Stars_1879_And_1881.png'];

const NO = 'f_Norway_Fram_Union_Mark_Illustrative';
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    secret: c('one more secret', 461.5), three: c('Three years after the ship sinks', 463.5), found: c('pieces of it are found', 466.3), greenland: c('off the coast of Greenland', 468.8),
    other: c('on the other side of the Arctic', 470.6), think: c('Think about what that means', 472.4), carried: c('The ice carried the wreckage', 473.8),
    across: c('all the way across the Arctic', 475.4), current: c('There must be a current', 477.6), topw: c('flowing across the top of the world', 478.8),
    young: c('one young Norwegian scientist', 481.0), insane: c('sounds completely insane', 484.0), name: c('His name is', 485.9), idea: c('His idea is this', 488.2),
    fights: c('Everyone else fights the ice', 489.5), trapped: c('Every ship that gets trapped', 491.2), crushedN: c('gets crushed', 492.6), letice: c('why not let the ice take you', 494.0),
    build: c('Build a ship that', 496.2), sail: c('Sail it into the ice', 498.1), purpose: c('on purpose', 500.2), freeze: c('let it freeze in', 500.9), drift: c('and drift across the top', 501.9),
    over: c('maybe right over the pole', 503.9), sameway: c('the same way the wreckage did', 505.4), builds: c('He builds a ship called', 507.3), hull: c('Its hull is round', 508.9),
    bowl: c('like a bowl', 510.2), squeezes: c('When the ice squeezes it', 511.6), crack: c("it doesn't crack", 512.8), pushed: c('It gets pushed up', 513.9),
    y1893: c('In 1893, the Fram sails', 516.0), men13: c('with 13 men on board', 517.7), autumn: c('By the autumn, it is frozen', 519.6), planned: c('exactly as planned', 521.7),
    works: c('And it works', 523.3), sq2: c('The ice squeezes, the ship rises', 524.2), rises: c('the ship rises', 525.3), warm: c('the men stay warm', 526.3),
    problem: c("There's just one problem", 528.4), slow: c('The drift is too slow', 529.8), straight: c("isn't heading straight for the pole", 531.4),
    march: c('So in March 1895', 533.9), crazier: c('even crazier', 536.4), leaves: c('He leaves the ship with one', 538.0), johansen: c('Hjalmar Johansen', 540.4),
    dogs: c('plus sleds and dogs', 541.9), foot: c('head for the pole on foot', 543.7), reach: c('They reach 86 degrees', 546.1), farthest: c('the farthest north anyone', 548.9),
    closer: c('closer to the pole than anyone', 551.4), chaos: c('the ice ahead is a chaos', 554.5), food: c("their food won't last", 557.2), turn: c('They turn back', 558.9),
    problem2: c('now they have a problem', 560.1), drifted: c('Their ship has drifted on', 561.4), cant: c("They can't go back to it", 563.3), islands: c('They reach a group of frozen islands', 564.9),
    hut: c('a hut of stones', 568.0), roof: c('a roof made of walrus skin', 569.4), living: c('living on', 571.4), june96: c('In June 1896', 573.9), dog: c('he hears a dog bark', 576.4),
    walks: c('He walks toward the sound', 578.2), british: c('a British explorer', 580.2), jackson: c('Frederick Jackson', 581.4), camped: c('who was camped on the same', 582.4),
    chance: c('By pure chance', 584.5), saved: c('they are saved', 585.7), twomonths: c('Two months later, the Fram breaks', 587.3), spitz: c('near Spitzbergen', 589.7),
    drifted2: c('drifted across the Arctic', 591.2), hoped: c('just as Nansen hoped', 592.4), every: c('Every single man comes home', 594.1), didnt: c("Nansen didn't reach the pole", 596.5),
    proved: c('he proved that the Arctic', 598.4),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.5, ...o });
  const mv = (t, x, y, w, d = 1.2) => K.mv(t, x, y, w, d);
  return {
    stages: [
      W_(T0, Q.name - 0.1, [935, 470, 1500], [mv(Q.three, 925, 330, 900, 1.3), mv(Q.found, 925, 700, 900, 1.3), mv(Q.think, 935, 520, 1400, 1.1), mv(Q.current, 950, 470, 1400, 1.2)]),
      { map: null, t0: Q.name - 0.1, t1: Q.sail - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.sail - 0.1, Q.builds - 0.1, [1080, 420, 1320], [mv(Q.freeze, 1000, 330, 1000, 1.2), mv(Q.over, 975, 450, 1250, 1.2)]),
      { map: null, t0: Q.builds - 0.1, t1: Q.y1893 - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#0b1824' },
      W_(Q.y1893 - 0.1, Q.chaos - 0.1, [1130, 470, 1170], [mv(Q.autumn, 985, 260, 640, 1.3), mv(Q.works, 1005, 300, 760), mv(Q.problem, 990, 340, 900),
        mv(Q.march, 1005, 340, 520, 1.2), mv(Q.reach, 1000, 360, 470, 1.0)]),
      { map: null, t0: Q.chaos - 0.1, t1: Q.turn - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.turn - 0.1, Q.hut - 0.1, [1040, 370, 620], [mv(Q.drifted, 1045, 400, 760), mv(Q.islands, 1095, 400, 520, 1.2)]),
      { map: null, t0: Q.hut - 0.1, t1: Q.walks - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.walks - 0.1, Q.twomonths - 0.1, [1105, 410, 520], [mv(Q.jackson, 1110, 405, 450, 1.0)]),
      W_(Q.twomonths - 0.1, T1, [1050, 420, 900], [mv(Q.drifted2, 1020, 380, 1170, 1.3), mv(Q.didnt, 1010, 420, 1300, 1.2)]),
    ],
    barShow: [[Q.reach - 0.5, Q.chaos - 0.2]],
    barSteps: [[Q.reach + 0.4, 86 + 14 / 60, '1895', '#249abd', 'NANSEN']],
    sfx: [[Q.secret, 'ding'], [Q.three + 0.3, 'pop'], [Q.found, 'pop'], [Q.greenland, 'draw'], [Q.think, 'rise'], [Q.carried, 'draw'], [Q.current, 'data/northpole/sfx/Map_Whoosh.wav', 0.6],
      [Q.young, 'slide'], [Q.insane, 'stamp'], [Q.name, 'ding'], [Q.idea, 'type'], [Q.fights, 'slide'], [Q.crushedN, 'data/northpole/sfx/Ice_Crack.wav', 0.8], [Q.letice, 'pop'],
      [Q.build, 'slide'], [Q.sail, 'draw'], [Q.freeze, 'data/northpole/sfx/Ice_Crack.wav', 0.5], [Q.drift, 'draw'], [Q.over, 'ding'], [Q.builds, 'slide'], [Q.hull, 'pop'],
      [Q.squeezes, 'data/northpole/sfx/Hull_Creak.wav', 0.8], [Q.crack, 'pop'], [Q.pushed, 'rise'], [Q.y1893, 'ding'], [Q.men13, 'patter'], [Q.y1893 + 0.5, 'draw'],
      [Q.autumn, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.planned, 'pop'], [Q.works, 'stamp'], [Q.sq2, 'data/northpole/sfx/Hull_Creak.wav', 0.6], [Q.rises, 'rise'], [Q.warm, 'pop'],
      [Q.problem, 'type'], [Q.slow, 'draw'], [Q.straight, 'pop'], [Q.march, 'ding'], [Q.crazier, 'stamp'], [Q.leaves, 'slide'], [Q.johansen, 'slide'], [Q.dogs, 'patter'], [Q.foot, 'draw'],
      [Q.reach + 0.4, 'rise'], [Q.chaos, 'data/northpole/sfx/Ice_Crack.wav', 0.8], [Q.food, 'pop'], [Q.turn, 'draw'], [Q.drifted, 'draw'], [Q.cant, 'stamp'], [Q.islands, 'pop'],
      [Q.hut, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.6, 5], [Q.roof, 'pop'], [Q.living, 'pop'], [Q.june96, 'ding'], [Q.dog, 'pop'], [Q.walks, 'draw'], [Q.jackson, 'slide'],
      [Q.saved, 'stamp'], [Q.twomonths, 'ding'], [Q.twomonths + 0.4, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.drifted2, 'draw'], [Q.every, 'patter'], [Q.every + 0.8, 'rise'],
      [Q.didnt, 'pop'], [Q.proved, 'stamp']],
    shakes: [[Q.crushedN, Q.crushedN + 0.7, 7], [Q.chaos, Q.chaos + 0.8, 6]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, C } = K;
  const M = (la, lo) => K.llMap('W', la, lo);
  const fog = (t0, t1, k = 0.5, sp = 70) => { const img = K.im.i_Fog_Snow_Wind_Layer; const a = env(t, t0, t1, 0.5, 0.4) * k; if (!img || a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const x = -((t * sp * U) % W); ctx.drawImage(img, x, 0, W, H); ctx.drawImage(img, x + W, 0, W, H); ctx.restore(); };

  // ---------------------------------------------------------------- one more secret: the wreckage turns up off Greenland
  if (t < Q.name + 0.3) {
    const t1 = Q.name - 0.1, [sx, sy] = K.S(K.routePt('Wreckage_Transpolar_Drift', 0)), [gx, gy] = K.S(K.routePt('Wreckage_Transpolar_Drift', 1));
    K.hand('one more secret…', W / 2, H - 110 * U, Q.secret + 0.1, Q.three + 0.4, { size: 50, color: '#ffd23a' });
    K.I('s_Jeannette_Crushed', sx, sy + 50 * U, 110, T0, t1, {});
    K.P(K.routePt('Wreckage_Transpolar_Drift', 0), 'SANK HERE · 1881', Q.three + 0.3, t1, { up: -50 });
    K.T(W / 2, 64 * U, 'THREE YEARS LATER · 1884', Q.three + 0.5, Q.think, { kind: 'gold', size: 32 });
    K.I('s_Jeannette_Wreckage_Floe', gx, gy + 40 * U, 150, Q.found, t1, { bob: 3 });
    K.card('Jeannette_Wreckage', gx + 260 * U, gy - 40 * U, Q.found + 0.2, t1, { kind: 'white', size: 26, flag: 'f_United_States_38_Stars_1879_And_1881' });
    K.P('Greenland', 'GREENLAND', Q.greenland, t1, { side: 'left', up: 40 });
    K.T(W / 2, H - 90 * U, 'THE OTHER SIDE OF THE ARCTIC', Q.other, Q.think, { kind: 'blue', size: 30 });
    K.hand('think about what that means…', W * 0.25, 560 * U, Q.think + 0.1, Q.carried, { size: 46 });
    // the ice carried it across
    const u = clamp((t - Q.carried - 0.2) / 2.2);
    K.RT('Wreckage_Transpolar_Drift', Q.carried + 0.2, t1, { u, width: 10, glow: '#7fe8ff' });
    const [wx, wy] = K.S(K.routePt('Wreckage_Transpolar_Drift', u));
    if (t > Q.carried + 0.2 && u < 1) K.I('s_Jeannette_Wreckage_Floe', wx, wy + 30 * U, 100, Q.carried + 0.2, Q.carried + 2.6, { pop: false, bob: 2 });
    K.T(W * 0.25, 560 * U, 'ALL THE WAY ACROSS THE ARCTIC OCEAN', Q.across, Q.current, { kind: 'white', size: 30 });
    K.P([960, 400], 'NORTH POLE', Q.carried + 0.5, t1, { red: true, side: 'left', up: 40 });
    // a current across the top of the world: flowing streaks along the drift
    if (t > Q.current) { const pl = Array.from({ length: 30 }, (_, i) => K.S(K.routePt('Wreckage_Transpolar_Drift', i / 29)));
      const a = env(t, Q.current, t1, 0.4, 0.4); for (let k = 0; k < 4; k++) { const ph = ((t - Q.current) * 0.35 + k / 4) % 1;
        const seg = pl.slice(Math.floor(ph * 24), Math.floor(ph * 24) + 6); if (seg.length > 1) K.arrow(seg, 1, { color: '#bff4ff', width: 6, alpha: a * 0.9, head: true, glow: '#7fe8ff' }); } }
    K.T(W / 2, 64 * U, 'A CURRENT ACROSS THE TOP OF THE WORLD', Q.topw - 0.2, Q.young, { kind: 'blue', size: 30 });
    K.T(W / 2, 64 * U, 'A YOUNG NORWEGIAN SCIENTIST', Q.young + 0.1, t1, { kind: 'white', size: 30, flag: NO });
    K.stamp('INSANE?', W * 0.73, H * 0.74, Q.insane, t1, { size: 46, color: '#ffd23a' });
  }
  // ---------------------------------------------------------------- Fridtjof Nansen: let the ice take you
  if (t > Q.name - 0.4 && t < Q.sail + 0.3) {
    const t1 = Q.sail - 0.1, gy = H - 60 * U;
    K.full('bg_Arctic_Pressure_Ridges', Q.name - 0.1, t1, { blur: 10, bright: 0.4, push: 0.012, fx: 0.3 });
    K.portrait('Fridtjof_Nansen', Q.name, t1, { x: 80, y: 190, w: 360 });
    K.T(260 * U, 690 * U, 'FRIDTJOF NANSEN', Q.name + 0.3, t1, { kind: 'white', size: 28, flag: NO });
    K.T(W * 0.64, 140 * U, 'HIS IDEA', Q.idea, Q.fights, { kind: 'gold', size: 32 });
    K.T(W * 0.64, 140 * U, 'EVERYONE ELSE FIGHTS THE ICE', Q.fights + 0.1, Q.letice, { kind: 'red', size: 30 });
    const t2 = Q.build - 0.1;
    K.I('s_HMS_Alert', W * 0.47, gy - 120 * U, 220, Q.fights + 0.2, t2, { slide: 220 });
    K.I('s_USS_Polaris', W * 0.66, gy - 120 * U, 220, Q.fights + 0.5, t2, { slide: 220 });
    K.I('s_Jeannette_Crushed', W * 0.85, gy - 120 * U, 220, Q.trapped + 0.3, t2, { slide: 220 });
    K.T(W * 0.66, 290 * U, 'EVERY TRAPPED SHIP IS CRUSHED', Q.crushedN, Q.build - 0.1, { kind: 'red', size: 30 });
    K.hand('so why not let the ice take you?', W * 0.66, 400 * U, Q.letice, t2, { size: 50, color: '#ffd23a' });
    K.I('s_Fram', W * 0.68, gy, 560, Q.build, t1, { slide: 380, bob: 3 });
    K.T(W * 0.68, 140 * U, 'A SHIP THAT CAN’T BE CRUSHED', Q.build + 0.1, t1, { kind: 'gold', size: 32 });
  }
  // ---------------------------------------------------------------- the plan on the map: into the ice north of Siberia, drift over the pole
  if (t > Q.sail - 0.4 && t < Q.builds + 0.3) {
    const t1 = Q.builds - 0.1, u = clamp((t - Q.sail - 0.2) / (Q.freeze - Q.sail));
    K.RT('Fram_Entry', Q.sail + 0.1, t1, { u, width: 9 });
    const [fx, fy] = K.ride('s_Fram', 'Fram_Entry', u, 110, Q.sail + 0.1, t1, { dy: 20 });
    K.T(W / 2, H - 90 * U, 'INTO THE ICE NORTH OF SIBERIA · ON PURPOSE', Q.purpose - 0.3, Q.drift, { kind: 'white', size: 28, flag: NO });
    K.O('Ice_Crack', Q.freeze, t1, { at: [fx, fy + 10 * U], w: 300, pop: false, reveal: clamp((t - Q.freeze) / 0.6), alpha: 0.85 });
    // the planned drift: over the pole, like the wreckage
    const pl = [M(79, 132), M(84, 120), M(88, 70), [960, 400], M(86, -25), M(82, -10), M(79, -5)].map((p) => K.S(p));
    K.arrow(pl, clamp((t - Q.drift) / 2.0), { color: '#ffd23a', width: 8, dash: [16, 10], alpha: env(t, Q.drift, t1, 0.2, 0.4) });
    K.P([960, 400], 'NORTH POLE', Q.over, t1, { red: true, side: 'left', up: 40 });
    K.pulse(...K.S([960, 400]), 90 * U, Q.over, t1, { color: '#ffd23a' });
    K.T(W / 2, H - 90 * U, 'DRIFT ACROSS THE TOP OF THE WORLD', Q.drift + 0.2, Q.sameway, { kind: 'gold', size: 30 });
    K.RT('Wreckage_Transpolar_Drift', Q.sameway, t1, { u: clamp((t - Q.sameway) / 1.2), width: 6, alpha: 0.7 });
    K.T(W / 2, H - 90 * U, 'THE SAME WAY THE WRECKAGE DID', Q.sameway + 0.1, t1, { kind: 'blue', size: 30 });
  }
  // ---------------------------------------------------------------- the Fram: a round hull, lifted by the ice
  if (t > Q.builds - 0.4 && t < Q.y1893 + 0.3) {
    const t1 = Q.y1893 - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.builds - 0.1, t1, { blur: 14, bright: 0.32 });
    K.I('s_Fram', W / 2, H - 70 * U, 640, Q.builds, Q.hull + 0.2, { slide: 300, fo: 0.3 });
    K.T(W / 2, 110 * U, 'THE FRAM', Q.builds + 0.2, t1, { kind: 'gold', size: 36, flag: NO });
    const a = env(t, Q.hull, t1, 0.4, 0.3);
    K.panel(a, [['Fram_Rounded_Hull_Lift_Diagram', Q.hull + 0.1, 0.5], ['Standard_Hull_Crush_Diagram', Q.squeezes, 0.5]], { w: 1240, y: H / 2 + 40 * U });
    K.T(W * 0.66, H - 80 * U, 'ROUND · LIKE A BOWL', Q.bowl, t1, { kind: 'white', size: 28 });
    K.T(W * 0.31, H - 80 * U, 'A NORMAL HULL CRACKS', Q.squeezes + 0.2, t1, { kind: 'red', size: 28 });
    K.stamp('PUSHED UP ON TOP', W * 0.66, 260 * U, Q.pushed, t1, { size: 34, color: '#7fe0a0', rot: -0.04 });
  }
  // ---------------------------------------------------------------- 1893: 13 men, frozen in as planned (attempt 7) → the drift too slow → March 1895 on foot
  if (t > Q.y1893 - 0.4 && t < Q.chaos + 0.3) {
    const t1 = Q.chaos - 0.1, uE = clamp((t - Q.y1893 - 0.3) / (Q.autumn - Q.y1893 - 0.3));
    K.attempt(7, Q.y1893 + 0.2, t1);
    K.date('Date_24_JUNE_1893', Q.y1893, Q.autumn);
    K.RT('Fram_Entry', Q.y1893 + 0.3, t1, { u: uE, width: 8, alpha: t > Q.works ? 0.6 : 1 });
    // the Fram drifts: slowly, then left behind once the two leave
    const uD = clamp((t - Q.works) / (Q.chaos - Q.works)) * 0.62;
    K.RT('Fram_Drift', Q.works, t1, { u: uD, width: 9 });
    const onE = t < Q.works, [fx, fy] = K.S(onE ? K.routePt('Fram_Entry', uE) : K.routePt('Fram_Drift', uD));
    K.I('s_Fram', fx, fy + 22 * U, 110, Q.y1893 + 0.3, t1, { bob: onE ? 3 : 1 });
    K.flag(NO, fx + 70 * U, fy - 90 * U, 30, Q.y1893 + 0.6, Q.leaves);
    K.card('Fram_13', W / 2, H - 90 * U, Q.y1893 + 0.4, Q.men13 - 0.1, { kind: 'white', size: 30, flag: NO });
    K.O('Fram_13_Crew', Q.men13, Q.autumn, { at: [W / 2, H - 180 * U], w: 520 });
    K.T(W / 2, H - 90 * U, '13 MEN ON BOARD', Q.men13 + 0.1, Q.autumn, { kind: 'gold', size: 30 });
    K.O('Ice_Crack', Q.autumn, Q.works, { at: [fx, fy + 10 * U], w: 320, pop: false, reveal: clamp((t - Q.autumn) / 0.6), alpha: 0.85 });
    K.T(W / 2, H - 90 * U, 'FROZEN IN · EXACTLY AS PLANNED', Q.autumn + 0.2, Q.works, { kind: 'blue', size: 30 });
    K.stamp('IT WORKS', W * 0.3, H * 0.3, Q.works, Q.problem, { size: 44, color: '#7fe0a0' });
    [['ICE SQUEEZES', Q.sq2], ['THE SHIP RISES', Q.rises], ['WARM AND FED', Q.warm]].forEach(([s, tt], i) => K.T(W * (0.27 + i * 0.23), H - 90 * U, s, tt, Q.problem, { kind: i === 1 ? 'gold' : 'white', size: 28 }));
    K.T(W / 2, 64 * U, 'ONE PROBLEM', Q.problem, Q.march, { kind: 'red', size: 32 });
    K.T(W * 0.33, H - 90 * U, 'THE DRIFT IS TOO SLOW', Q.slow, Q.march, { kind: 'red', size: 28 });
    K.P([960, 400], 'NORTH POLE', Q.straight - 0.2, t1, { red: true, side: 'left', up: 40 });
    if (t > Q.straight) K.Q([fx, fy], K.S([960, 400]), Q.straight, Q.march + 0.5, { screen: true, color: '#ffd23a', dash: [14, 10], width: 7, bend: 0.1, dur: 0.8 });
    K.T(W * 0.67, H - 90 * U, 'NOT STRAIGHT FOR THE POLE', Q.straight + 0.2, Q.march, { kind: 'red', size: 28 });
    // March 1895: Nansen and Johansen leave the ship
    K.date('Date_14_MARCH_1895', Q.march, Q.reach);
    K.stamp('EVEN CRAZIER', W * 0.72, H * 0.6, Q.crazier, Q.leaves + 0.6, { size: 44, color: '#ffd23a' });
    K.portrait('Fridtjof_Nansen', Q.leaves, t1, { y: 140, w: 220 });
    K.portrait('Hjalmar_Johansen', Q.johansen, t1, { y: 140, w: 220, x: 290 });
    const uN = clamp((t - Q.foot) / (Q.reach + 0.2 - Q.foot));
    K.RT('Nansen_and_Johansen_North', Q.foot, t1, { u: uN, width: 9 });
    const [nx, ny] = K.S(K.routePt('Nansen_and_Johansen_North', uN));
    K.I('s_Husky_Dog_Team', nx + 60 * U, ny + 30 * U, 70, Q.dogs, t1, { bob: 1 });
    K.O('Nansen_2_Explorers', Q.dogs, t1, { at: [nx - 40 * U, ny + 4 * U], w: 70 });
    K.hand('~660 km to the pole', W * 0.72, 300 * U, Q.foot + 0.3, Q.reach + 0.2, { size: 44, color: '#ffd23a' });
    K.T(W / 2, H - 90 * U, 'SLEDS · DOGS · ON FOOT FOR THE POLE', Q.dogs + 0.2, Q.reach, { kind: 'white', size: 28 });
    K.date('Date_7_APRIL_1895', Q.reach, t1);
    K.G('f_Norwegian_Flag_Drop', nx + 10 * U, ny - 70 * U, 60, Q.reach + 0.3, t1, { shadow: true });
    K.T(W * 0.42, H - 90 * U, '86°14′N · FARTHEST NORTH EVER', Q.farthest - 0.4, t1, { kind: 'gold', size: 30 });
    K.hand('closer than anyone in history', W * 0.42, H - 190 * U, Q.closer, t1, { size: 40 });
  }
  // ---------------------------------------------------------------- a chaos of ridges, the food won't last
  if (t > Q.chaos - 0.4 && t < Q.turn + 0.3) {
    const t1 = Q.turn - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.chaos - 0.1, t1, { push: 0.03, fx: 0.6 });
    K.I('s_Husky_Dog_Team', W * 0.25, H - 40 * U, 230, Q.chaos, t1, { slide: -240 });
    K.I('s_Norwegian_Explorer_In_Fur', W * 0.42, H - 30 * U, 380, Q.chaos + 0.3, t1, { slide: -240 });
    K.T(W * 0.66, 150 * U, 'A CHAOS OF RIDGES', Q.chaos + 0.2, t1, { kind: 'white', size: 32 });
    K.O('Food_Shortage_Marker', Q.food, t1, { at: [W * 0.66, 330 * U], w: 120 });
    K.T(W * 0.66, 460 * U, 'THE FOOD WON’T LAST', Q.food + 0.1, t1, { kind: 'red', size: 32 });
  }
  // ---------------------------------------------------------------- they turn back; the ship has drifted on; Franz Josef Land
  if (t > Q.turn - 0.4 && t < Q.hut + 0.3) {
    const t1 = Q.hut - 0.1, uS = clamp((t - Q.turn - 0.2) / (Q.islands + 0.6 - Q.turn));
    K.RT('Nansen_and_Johansen_North', Q.turn - 0.1, t1, { u: 1, width: 7, alpha: 0.6 });
    K.RT('Nansen_and_Johansen_South', Q.turn + 0.2, t1, { u: uS, width: 9 });
    const [nx, ny] = K.S(K.routePt('Nansen_and_Johansen_South', uS));
    K.O('Nansen_2_Explorers', Q.turn, t1, { at: [nx, ny + 4 * U], w: 60 });
    { const [rx, ry] = K.S(K.routePt('Nansen_and_Johansen_North', 1)); K.O('Pressure_Ridge', Q.turn, Q.islands, { at: [rx, ry - 60 * U], w: 240, nobox: true }); }
    K.T(W / 2, 64 * U, 'THEY TURN BACK', Q.turn + 0.1, Q.drifted, { kind: 'white', size: 32 });
    const uD = lerp(0.62, 0.8, clamp((t - Q.turn) / (Q.hut - Q.turn)));
    K.RT('Fram_Drift', Q.turn, t1, { u: uD, width: 8 });
    const [fx, fy] = K.S(K.routePt('Fram_Drift', uD));
    K.I('s_Fram', fx, fy + 22 * U, 100, Q.turn, t1, { bob: 1 });
    K.T(W / 2, 64 * U, 'THE SHIP HAS DRIFTED ON', Q.drifted + 0.1, Q.islands, { kind: 'red', size: 32 });
    K.stamp('NO WAY BACK', W * 0.3, H * 0.72, Q.cant, Q.islands + 0.4, { size: 44 });
    K.P('Franz Josef Land', 'FRANZ JOSEF LAND', Q.islands + 0.2, t1, { up: 50 });
    K.card('Franz_Josef_Winter', W / 2, 64 * U, Q.islands + 0.3, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- the stone hut; bear and walrus; a dog barks (June 1896)
  if (t > Q.hut - 0.4 && t < Q.twomonths + 0.3) {
    const t1 = Q.walks - 0.1, gy = H - 40 * U;
    K.full('bg_Arctic_Stone_Winter_Camp', Q.hut - 0.1, t1, { push: 0.02, fx: 0.3 });
    fog(Q.hut, Q.june96, 0.5);
    K.date('Date_WINTER_1895_96', Q.hut, Q.june96);
    K.I('s_Nansen_Stone_Hut', W * 0.3, gy, 380, Q.hut, t1, { slide: -200 });
    K.T(W * 0.3, 200 * U, 'A HUT OF STONES', Q.hut + 0.2, t1, { kind: 'white', size: 30 });
    K.T(W * 0.3, 295 * U, 'ROOF: WALRUS SKIN', Q.roof, t1, { kind: 'gold', size: 28 });
    K.I('s_Polar_Bear', W * 0.62, gy, 250, Q.living, t1, { slide: 260 });
    K.I('s_Walrus', W * 0.85, gy, 220, Q.living + 0.4, t1, { slide: 260 });
    K.T(W * 0.73, 200 * U, 'LIVING ON BEAR AND WALRUS', Q.living + 0.2, Q.june96, { kind: 'white', size: 28 });
    K.date('Date_17_JUNE_1896', Q.june96, Q.twomonths - 0.1);
    K.hand('“a dog barks…”', W * 0.73, 300 * U, Q.dog, t1, { size: 50, color: '#ffd23a' });
    K.T(W * 0.73, 200 * U, 'ACCORDING TO NANSEN', Q.june96 + 0.6, t1, { kind: 'blue', size: 26 });
  }
  // ---------------------------------------------------------------- Frederick Jackson, by pure chance
  if (t > Q.walks - 0.4 && t < Q.twomonths + 0.3) {
    const t1 = Q.twomonths - 0.1, [jx, jy] = K.S(K.routePt('Jackson_Encounter', 1));
    K.P('Franz Josef Land', 'FRANZ JOSEF LAND', Q.walks, t1, { side: 'left', up: -70 });
    K.RT('Jackson_Encounter', Q.walks + 0.2, t1, { dur: 1.0, width: 9 });
    K.portrait('Fridtjof_Nansen', Q.walks, t1, { y: 140, w: 230 });
    K.portrait('Frederick_Jackson', Q.jackson, t1, { y: 140, w: 230, side: 'right' });
    K.I('s_Fridtjof_Nansen', jx - 120 * U, jy + 150 * U, 220, Q.walks + 0.3, t1, { slide: -120 });
    K.I('s_Frederick_Jackson', jx + 120 * U, jy + 150 * U, 220, Q.jackson + 0.2, t1, { slide: 120, flip: true });
    K.T(W / 2, H - 90 * U, 'A BRITISH EXPLORER · FREDERICK JACKSON', Q.british, Q.camped + 0.2, { kind: 'white', size: 28, flag: 'f_United_Kingdom_1801' });
    K.T(W / 2, H - 90 * U, 'CAMPED ON THE SAME ISLANDS', Q.camped + 0.3, Q.chance, { kind: 'blue', size: 28 });
    K.T(W / 2, H - 90 * U, 'BY PURE CHANCE', Q.chance, t1, { kind: 'gold', size: 30 });
    K.stamp('SAVED', jx + 160 * U, jy - 150 * U, Q.saved, t1, { size: 56, color: '#7fe0a0' });
  }
  // ---------------------------------------------------------------- August 1896: the Fram breaks free near Spitsbergen; every man home
  if (t > Q.twomonths - 0.4) {
    const t1 = T1 + 0.3, u = clamp((t - Q.twomonths - 0.2) / 2.4);
    K.date('Date_13_AUGUST_1896', Q.twomonths, Q.drifted2);
    K.RT('Fram_Drift', Q.twomonths - 0.1, t1, { u: t > Q.drifted2 ? clamp((t - Q.drifted2) / 1.4) : 0.8, width: 9 });
    K.RT('Fram_Breaks_Free', Q.twomonths + 0.2, t1, { u, width: 9 });
    const [fx, fy] = K.S(K.routePt('Fram_Breaks_Free', u));
    K.I('s_Fram', fx, fy + 24 * U, 120, Q.twomonths, t1, { bob: 3 });
    K.flag(NO, fx + 80 * U, fy - 90 * U, 32, Q.twomonths + 0.3, t1);
    K.P('Spitsbergen', 'SPITSBERGEN', Q.spitz, Q.every, { up: 50 });
    K.T(W / 2, H - 90 * U, 'THE FRAM BREAKS OUT OF THE ICE', Q.twomonths + 0.3, Q.drifted2, { kind: 'white', size: 30 });
    K.T(W / 2, H - 90 * U, 'ACROSS THE ARCTIC · JUST AS NANSEN HOPED', Q.drifted2 + 0.2, Q.every, { kind: 'gold', size: 30 });
    K.dim(env(t, Q.every, t1, 0.4, 0.4) * 0.35);
    K.O('Fram_13_Crew', Q.every, t1, { at: [W / 2, H * 0.28], w: 600 });
    K.T(W / 2, H * 0.28 + 120 * U, 'EVERY SINGLE MAN COMES HOME', Q.every + 0.2, t1, { kind: 'gold', size: 32 });
    K.portrait('Fridtjof_Nansen', Q.didnt, t1, { y: 140, w: 230 });
    K.T(W * 0.3, H - 90 * U, 'NO POLE', Q.didnt + 0.2, T1 - 0.5, { kind: 'red', size: 30 });
    K.T(W * 0.64, H - 90 * U, 'BUT THE ARCTIC CAN BE SURVIVED', Q.proved, T1 - 0.5, { kind: 'gold', size: 30 });
  }
}
