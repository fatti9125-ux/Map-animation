// Short "The ship built to get trapped in ice" (9:16): the Jeannette is crushed; three years later its wreckage turns up off
// Greenland — a current crosses the top of the world; Nansen builds the round-hulled Fram to be frozen in on purpose; it works,
// but the drift is too slow; Nansen and Johansen leave on foot to 86°14′N, can't get back, winter in a stone hut, hear a dog
// bark — Jackson — saved; the Fram breaks out near Spitsbergen and every man comes home.
// Drawn in EPISODE time for a 1080 x 1920 frame (U = 1 at 1080 wide); same lanes as np/short_peary.js.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 405, T1 = 602;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'bg_Arctic_Stone_Winter_Camp.jpg', 'bg_Jeannette_Frozen_In_Ice.jpg',
  'i_Ice_Drift_Arrows.png', 'i_Pressure_Ridge.png', 'i_Fram_13_Crew.png', 'i_Nansen_2_Explorers.png', 'i_Ice_Crack.png', 'i_Damage_Splinters.png',
  'i_Standard_Hull_Crush_Diagram.png', 'i_Fram_Rounded_Hull_Lift_Diagram.png', 'i_Fog_Snow_Wind_Layer.png', 'i_Pole_Glow.png',
  's_USS_Jeannette.png', 's_Jeannette_Wreckage_Floe.png', 's_Jeannette_Crushed.png', 's_Fram.png', 's_HMS_Alert.png', 's_USS_Polaris.png', 's_Husky_Dog_Team.png',
  's_Nansen_Stone_Hut.png', 's_Walrus.png', 's_Polar_Bear.png', 's_Fridtjof_Nansen.png', 's_Hjalmar_Johansen.png', 's_Frederick_Jackson.png',
  'f_Norway_Fram_Union_Mark_Illustrative.png', 'f_Norwegian_Flag_Drop.png', 'f_United_Kingdom_1801.png', 'f_United_States_38_Stars_1879_And_1881.png'];

const NO = 'f_Norway_Fram_Union_Mark_Illustrative', US = 'f_United_States_38_Stars_1879_And_1881', UK = 'f_United_Kingdom_1801';
const POLE = [960, 400];
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    uss: c('The USS Jeanette leaves', 407.7), sf: c('San Francisco', 409.0), july79: c('July, 1879', 410.0), then: c('Then, on the 13th of June', 425.6), crushes: c('the ice crushes it', 428.9),
    three: c('Three years after the ship sinks', 463.5), found: c('pieces of it are found', 466.3), greenland: c('off the coast of Greenland', 468.8),
    other: c('on the other side of the Arctic', 470.6), current: c('There must be a current', 477.6), topw: c('flowing across the top of the world', 478.8),
    young: c('one young Norwegian scientist', 481.0), insane: c('sounds completely insane', 484.0), name: c('His name is', 485.9),
    fights: c('Everyone else fights the ice', 489.5), trapped: c('Every ship that gets trapped', 491.2), crushedN: c('gets crushed', 492.6), letice: c('why not let the ice take you', 494.0),
    build: c('Build a ship that', 496.2), sail: c('Sail it into the ice', 498.1), purpose: c('on purpose', 500.2), freeze: c('let it freeze in', 500.9), drift: c('and drift across the top', 501.9),
    over: c('maybe right over the pole', 503.9), builds: c('He builds a ship called', 507.3), hull: c('Its hull is round', 508.9),
    bowl: c('like a bowl', 510.2), squeezes: c('When the ice squeezes it', 511.6), crack: c("it doesn't crack", 512.8), pushed: c('It gets pushed up', 513.9),
    y1893: c('In 1893, the Fram sails', 516.0), men13: c('with 13 men on board', 517.7), autumn: c('By the autumn, it is frozen', 519.6), planned: c('exactly as planned', 521.7),
    works: c('And it works', 523.3), sq2: c('The ice squeezes, the ship rises', 524.2), rises: c('the ship rises', 525.3), warm: c('the men stay warm', 526.3),
    problem: c("There's just one problem", 528.4), slow: c('The drift is too slow', 529.8), straight: c("isn't heading straight for the pole", 531.4),
    march: c('So in March 1895', 533.9), crazier: c('even crazier', 536.4), leaves: c('He leaves the ship with one', 538.0), johansen: c('Hjalmar Johansen', 540.4),
    dogs: c('plus sleds and dogs', 541.9), foot: c('head for the pole on foot', 543.7), reach: c('They reach 86 degrees', 546.1), farthest: c('the farthest north anyone', 548.9),
    turn: c('They turn back', 558.9), problem2: c('now they have a problem', 560.1), drifted: c('Their ship has drifted on', 561.4), cant: c("They can't go back to it", 563.3),
    islands: c('They reach a group of frozen islands', 564.9), winter: c('spend the whole winter', 566.8), hut: c('a hut of stones', 568.0), roof: c('a roof made of walrus skin', 569.4),
    june96: c('In June 1896', 573.9), according: c('according to Nansen', 575.2), dog: c('he hears a dog bark', 576.4),
    walks: c('He walks toward the sound', 578.2), british: c('a British explorer', 580.2), jackson: c('Frederick Jackson', 581.4), camped: c('who was camped on the same', 582.4),
    chance: c('By pure chance', 584.5), saved: c('they are saved', 585.7), twomonths: c('Two months later, the Fram breaks', 587.3), spitz: c('near Spitzbergen', 589.7),
    drifted2: c('drifted across the Arctic', 591.2), hoped: c('just as Nansen hoped', 592.4), every: c('Every single man comes home', 594.1), didnt: c("Nansen didn't reach the pole", 596.5),
    proved: c('he proved that the Arctic', 598.4),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.4, push: 0.002, ...o });
  const mv = (t, x, y, w, d = 1.1) => K.mv(t, x, y, w, d);
  const dark = (t0, t1) => ({ map: null, t0, t1, start: [960, 540, 1920], fi: 0.4, fill: '#081420' });
  return {
    stages: [
      W_(406.8, 411.9, [800, 300, 380]),
      dark(425.0, 430.6),
      W_(462.9, 488.0, [925, 330, 470], [mv(Q.found, 925, 650, 470, 1.4), mv(Q.other, 935, 490, 600, 1.2)]),
      dark(489.0, 496.0),
      W_(495.9, 506.0, [1100, 470, 600], [mv(Q.drift, 1060, 470, 600, 1.2)]),
      dark(507.0, 515.9),
      W_(515.8, 568.1, [1100, 470, 600], [mv(Q.autumn, 1010, 380, 470, 1.3), mv(Q.works, 1015, 390, 500, 1.0), mv(Q.march, 1005, 380, 420, 1.1),
        mv(Q.reach, 1000, 380, 400, 1.0), K.cut(558.0, 1050, 400, 420), mv(Q.islands, 1095, 400, 380, 1.1)]),
      dark(567.9, 578.2),
      W_(578.0, 587.2, [1105, 410, 400]),
      W_(587.0, 601.4, [1040, 420, 560]),
    ],
    sfx: [[Q.uss, 'whoosh', 0.8, 0.5], [Q.uss + 0.2, 'draw'], [Q.july79, 'ding'], [Q.then, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.5, 3.5], [Q.then + 0.1, 'ding'],
      [Q.crushes, 'data/northpole/sfx/Ice_Crack.wav', 0.9], [Q.crushes + 0.1, 'data/northpole/sfx/Hull_Creak.wav', 0.8], [Q.crushes + 0.2, 'stamp'],
      [Q.three + 0.3, 'pop'], [Q.found, 'pop'], [Q.greenland, 'slide'], [Q.other, 'draw'], [Q.current, 'data/northpole/sfx/Map_Whoosh.wav', 0.6],
      [Q.young, 'slide'], [Q.insane, 'stamp'], [Q.name, 'ding'], [Q.fights, 'slide'], [Q.fights + 0.3, 'slide'], [Q.crushedN, 'data/northpole/sfx/Ice_Crack.wav', 0.8], [Q.letice, 'pop'],
      [Q.build, 'slide'], [Q.sail, 'draw'], [Q.freeze, 'data/northpole/sfx/Ice_Crack.wav', 0.5], [Q.drift, 'draw'], [Q.over, 'ding'], [Q.builds, 'slide'], [Q.hull, 'pop'],
      [Q.squeezes, 'data/northpole/sfx/Hull_Creak.wav', 0.8], [Q.crack, 'pop'], [Q.pushed, 'rise'], [Q.y1893, 'ding'], [Q.men13, 'patter'], [Q.y1893 + 0.5, 'draw'],
      [Q.autumn, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.planned, 'pop'], [Q.works, 'stamp'], [Q.sq2, 'data/northpole/sfx/Hull_Creak.wav', 0.6], [Q.rises, 'rise'], [Q.warm, 'pop'],
      [Q.problem, 'type'], [Q.slow, 'draw'], [Q.straight, 'pop'], [Q.march, 'ding'], [Q.crazier, 'stamp'], [Q.leaves, 'slide'], [Q.johansen, 'slide'], [Q.dogs, 'patter'], [Q.foot, 'draw'],
      [Q.reach + 0.3, 'rise'], [Q.farthest, 'ding'], [Q.turn, 'draw'], [Q.drifted, 'draw'], [Q.cant, 'stamp'], [Q.islands, 'pop'], [Q.winter, 'type'],
      [Q.hut, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.6, 3.5], [Q.roof, 'pop'], [Q.june96, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.5, 4], [Q.june96 + 0.1, 'ding'],
      [Q.dog, 'pop'], [Q.walks, 'draw'], [Q.jackson, 'slide'], [Q.saved, 'stamp'], [Q.twomonths, 'ding'], [Q.twomonths + 0.4, 'data/northpole/sfx/Ice_Crack.wav', 0.6],
      [Q.drifted2, 'draw'], [Q.every, 'patter'], [Q.every + 0.8, 'rise'], [Q.didnt, 'pop'], [Q.proved, 'stamp']],
    shakes: [[Q.crushes, Q.crushes + 0.8, 9], [Q.crushedN, Q.crushedN + 0.6, 6], [Q.crazier, Q.crazier + 0.4, 4], [Q.cant, Q.cant + 0.4, 4]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, meta } = K;
  const TOP = 330 * U, ROW2 = 400 * U, NAME = 1868 * U;
  const M = (la, lo) => K.llMap('W', la, lo);
  const top = (txt, t0, t1, o = {}) => K.T(W / 2, TOP, txt, t0, t1, { kind: 'gold', size: 34, ...o });
  const row2 = (txt, t0, t1, o = {}) => K.T(W / 2, ROW2, txt, t0, t1, { kind: 'blue', size: 26, ...o });
  const bust = (img, x, t0, t1, o = {}) => K.I(img, x * U, H + 14 * U, o.h || 400, t0, t1, { slide: o.slide ?? 0, flip: !!o.flip, pop: false, fi: 0.35 });
  const name = (txt, x, t0, t1, o = {}) => K.T(x * U, NAME, txt, t0, t1, { kind: 'white', size: 26, ...o });
  const glow = (x, y, r, t0, t1, col = '255,210,90') => { const a = env(t, t0, t1, 0.4, 0.4); if (a <= 0) return; const g = ctx.createRadialGradient(x * U, y * U, 0, x * U, y * U, r * U);
    g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect((x - r) * U, (y - r) * U, 2 * r * U, 2 * r * U); };
  const fog = (t0, t1, k = 0.5, sp = 70) => { const img = K.im.i_Fog_Snow_Wind_Layer; const a = env(t, t0, t1, 0.5, 0.4) * k; if (!img || a <= 0) return;
    const h = H, w = h * img.width / img.height; ctx.save(); ctx.globalAlpha = a; const x = -((t * sp * U) % w); ctx.drawImage(img, x, 0, w, h); ctx.drawImage(img, x + w, 0, w, h); ctx.restore(); };
  const bg = (img, t0, t1, o = {}) => K.full(img, t0, t1, { blur: 5, bright: 0.52, push: 0.006, fx: 0.55, fy: 0.75, ...o });

  // ---------------------------------------------------------------- 1879: the USS Jeannette sails north
  if (t > 406.5 && t < 412) {
    const t1 = 411.8, u = lerp(0.55, 1, clamp((t - Q.uss) / 3.4));
    top('USS JEANNETTE', Q.uss + 0.05, Q.july79, { kind: 'white', flag: US });
    top(meta.cards.Date_8_JULY_1879 || 'JULY 1879', Q.july79, t1, { size: 38 });
    K.RT('Jeannette_San_Francisco_to_Ice', Q.uss, t1, { u, width: 9 });
    K.ride('s_USS_Jeannette', 'Jeannette_San_Francisco_to_Ice', u, 120, Q.uss, t1, { dy: 24 });
    K.P('Bering Strait', 'BERING STRAIT', Q.sf + 0.2, t1, { up: 56, size: 24 });
    K.I('s_USS_Jeannette', 540 * U, 1900 * U, 330, Q.uss + 0.2, t1, { slide: -360, bob: 3, pop: false });
    name('SAN FRANCISCO → THE NORTH POLE', 540, Q.sf, t1, { kind: 'blue', size: 26 });
  }
  // ---------------------------------------------------------------- 13 June 1881: the ice crushes it
  if (t > 425 && t < 431) {
    const t1 = 430.6;
    K.full('bg_Jeannette_Frozen_In_Ice', 425.0, t1, { push: 0.02, fx: 0.5, fy: 0.5, bright: 0.85 });
    fog(425.0, t1, 0.35, 90);
    top(meta.cards.Date_13_JUNE_1881 || '13 JUNE 1881', Q.then + 0.1, t1, { size: 38 });
    row2('FROZEN IN FOR ALMOST TWO YEARS', Q.then + 0.7, Q.crushes, { kind: 'white', size: 28 });
    K.O('Ice_Crack', Q.crushes, t1, { at: [W / 2, 1000 * U], w: 980, pop: false, reveal: clamp((t - Q.crushes) / 0.4), alpha: 0.9, nobox: true });
    K.I('s_Jeannette_Crushed', W / 2, 1880 * U, 380, Q.crushes, t1, {});
    K.O('Damage_Splinters', Q.crushes + 0.1, t1, { at: [W / 2, 1600 * U], w: 640, nobox: true });
    K.stamp('CRUSHED', W / 2, 760 * U, Q.crushes + 0.1, t1, { size: 70 });
  }
  // ---------------------------------------------------------------- 1884: the wreckage turns up off Greenland — the other side of the Arctic
  if (t > 463 && t < 488) {
    const t1 = 487.9, [sx, sy] = K.S(K.routePt('Wreckage_Transpolar_Drift', 0)), [gx, gy] = K.S(K.routePt('Wreckage_Transpolar_Drift', 1)), [px, py] = K.S(POLE);
    K.I('s_Jeannette_Crushed', sx, sy + 46 * U, 120, 463.2, t1, {});
    K.P(K.routePt('Wreckage_Transpolar_Drift', 0), 'SANK HERE · 1881', Q.three + 0.3, Q.found + 0.6, { up: 70, size: 24 });
    top('THREE YEARS LATER · 1884', Q.three + 0.05, Q.found, { size: 34 });
    K.I('s_Jeannette_Wreckage_Floe', gx, gy + 40 * U, 150, Q.found + 0.6, t1, { bob: 3 });
    top('PIECES OF THE SHIP ARE FOUND', Q.found + 0.1, Q.greenland, { kind: 'white', size: 32 });
    K.P('Greenland', 'GREENLAND', Q.greenland, Q.young, { side: 'left', up: 40, size: 24 });
    top('OFF THE COAST OF GREENLAND', Q.greenland + 0.05, Q.other, { size: 32 });
    K.I('s_Jeannette_Wreckage_Floe', 540 * U, 1905 * U, 330, Q.found + 0.2, Q.young, { slide: 340, bob: 3, pop: false });
    name(meta.cards.Jeannette_Wreckage || 'JEANNETTE WRECKAGE', 540, Q.found + 0.5, Q.young, { flag: US });
    K.RT('Wreckage_Transpolar_Drift', Q.other, t1, { dur: 1.8, width: 10, glow: '#7fe8ff' });
    top('THE OTHER SIDE OF THE ARCTIC', Q.other + 0.05, Q.topw - 0.2, { kind: 'blue', size: 32 });
    K.P(POLE, 'NORTH POLE', Q.other + 0.4, t1, { red: true, side: 'left', up: -52, size: 26 });
    // a current across the top of the world
    if (t > Q.current) { const pl = Array.from({ length: 30 }, (_, i) => K.S(K.routePt('Wreckage_Transpolar_Drift', i / 29)));
      const a = env(t, Q.current, t1, 0.4, 0.4); for (let k = 0; k < 4; k++) { const ph = ((t - Q.current) * 0.35 + k / 4) % 1;
        const seg = pl.slice(Math.floor(ph * 24), Math.floor(ph * 24) + 6); if (seg.length > 1) K.arrow(seg, 1, { color: '#bff4ff', width: 7, alpha: a * 0.9, head: true, glow: '#7fe8ff' }); } }
    K.O('Ice_Drift_Arrows', Q.topw, t1, { at: [px + 150 * U, py + 220 * U], w: 420, nobox: true, alpha: 0.85, dx: (t - Q.topw) * 10 * U });
    top('A CURRENT ACROSS THE TOP OF THE WORLD', Q.topw - 0.2, Q.young, { kind: 'blue', size: 28 });
    // a young Norwegian scientist
    glow(540, 1700, 300, Q.young, t1);
    bust('s_Fridtjof_Nansen', 540, Q.young, t1, { h: 450, slide: 340 });
    top('A YOUNG NORWEGIAN SCIENTIST', Q.young + 0.1, t1, { kind: 'white', size: 32, flag: NO });
    K.stamp('INSANE?', W / 2, 1130 * U, Q.insane, t1, { size: 64, color: '#ffd23a' });
    name('FRIDTJOF NANSEN', 540, Q.name + 0.1, t1, { flag: NO, kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- everyone else fights the ice — so why not let it take you?
  if (t > 489 && t < 496.2) {
    const t1 = 496.0, gy = 1060 * U;
    bg('bg_Arctic_Pressure_Ridges', 489.0, t1);
    top('EVERYONE ELSE FIGHTS THE ICE', Q.fights + 0.1, Q.letice, { kind: 'red', size: 32 });
    [['s_HMS_Alert', 190, Q.fights + 0.2], ['s_USS_Polaris', 540, Q.fights + 0.5], ['s_Jeannette_Crushed', 890, Q.trapped]].forEach(([img, x, tt], i) => {
      K.I(img, x * U, gy, 220, tt, t1, { slide: 260, bob: i < 2 ? 2 : 0 });
      K.O('Ice_Crack', Q.crushedN + i * 0.15, t1, { at: [x * U, gy - 70 * U], w: 300, pop: false, reveal: clamp((t - Q.crushedN - i * 0.15) / 0.4), alpha: 0.9, nobox: true }); });
    row2('EVERY TRAPPED SHIP IS CRUSHED', Q.crushedN, Q.letice, { kind: 'red', size: 28 });
    K.stamp('CRUSHED', W / 2, 1210 * U, Q.crushedN + 0.2, Q.letice, { size: 56 });
    K.hand('so why not let the ice take you?', W / 2, 1230 * U, Q.letice, t1, { size: 52, color: '#ffd23a' });
    bust('s_Fridtjof_Nansen', 280, 489.2, t1, { h: 380 });
    name('NANSEN', 280, 489.4, t1, { flag: NO, kind: 'gold' });
    K.I('s_Fram', 820 * U, 1905 * U, 300, Q.letice + 0.3, t1, { slide: 300, bob: 3, pop: false });
  }
  // ---------------------------------------------------------------- the plan: into the ice north of Siberia on purpose, drift over the pole
  if (t > 495.9 && t < 506) {
    const t1 = 505.8, u = clamp((t - Q.sail - 0.2) / (Q.freeze - Q.sail)), [px, py] = K.S(POLE);
    top('A SHIP THAT CAN’T BE CRUSHED', Q.build + 0.05, Q.sail, { size: 34 });
    K.I('s_Fram', 540 * U, 1905 * U, 330, Q.build, t1, { slide: 340, bob: 3, pop: false });
    K.RT('Fram_Entry', Q.sail + 0.1, t1, { u, width: 9 });
    const [fx, fy] = K.ride('s_Fram', 'Fram_Entry', u, 110, Q.sail + 0.1, t1, { dy: 20 });
    top('INTO THE ICE · ON PURPOSE', Q.sail + 0.05, Q.drift, { kind: 'white', flag: NO, size: 32 });
    K.O('Ice_Crack', Q.freeze, t1, { at: [fx, fy + 10 * U], w: 260, pop: false, reveal: clamp((t - Q.freeze) / 0.6), alpha: 0.85, nobox: true });
    row2('LET IT FREEZE IN', Q.freeze, Q.over, { kind: 'blue', size: 28 });
    const pl = [M(79, 132), M(84, 120), M(88, 70), POLE, M(86, -25), M(82, -10), M(79, -5)].map((p) => K.S(p));
    K.arrow(pl, clamp((t - Q.drift) / 2.0), { color: '#ffd23a', width: 8, dash: [16, 10], alpha: env(t, Q.drift, t1, 0.2, 0.4) });
    top('DRIFT ACROSS THE TOP OF THE WORLD', Q.drift + 0.05, Q.over, { size: 30 });
    K.P(POLE, 'NORTH POLE', Q.over - 0.3, t1, { red: true, up: -52, size: 26 });
    K.pulse(px, py, 100 * U, Q.over, t1, { color: '#ffd23a' });
    top('MAYBE RIGHT OVER THE POLE', Q.over + 0.05, t1, { size: 32 });
  }
  // ---------------------------------------------------------------- the Fram: a round hull, lifted by the ice
  if (t > 507 && t < 516) {
    const t1 = 515.9, a = env(t, Q.hull, t1, 0.4, 0.3);
    bg('bg_Arctic_Pressure_Ridges', 507.0, t1);
    top('THE FRAM', Q.builds + 0.2, t1, { size: 40, flag: NO });
    K.I('s_Fram', W / 2, 1380 * U, 700, Q.builds, Q.hull + 0.2, { slide: 320, bob: 3 });
    K.panel(a, [['Fram_Rounded_Hull_Lift_Diagram', Q.hull + 0.1, 0.5], ['Standard_Hull_Crush_Diagram', Q.squeezes, 0.5]], { w: 1000, y: 820 * U });
    K.T(W / 2, 1200 * U, 'ROUND · LIKE A BOWL', Q.bowl, t1, { kind: 'gold', size: 32 });
    K.I('s_Jeannette_Crushed', 270 * U, 1890 * U, 230, Q.squeezes, t1, { slide: -300 });
    name('A NORMAL HULL CRACKS', 270, Q.squeezes + 0.2, t1, { kind: 'red', size: 24 });
    K.O('Damage_Splinters', Q.crack, t1, { at: [270 * U, 1700 * U], w: 380, nobox: true });
    const lift = 40 * ease(clamp((t - Q.pushed) / 0.8));
    K.I('s_Fram', 810 * U, (1900 - lift) * U, 280, Q.squeezes + 0.3, t1, { slide: 300, bob: 2 });
    name('THE FRAM RISES', 810, Q.pushed, t1, { kind: 'gold', size: 24, flag: NO });
    K.stamp('PUSHED UP ON TOP', W / 2, 1290 * U, Q.pushed, t1, { size: 46, color: '#7fe0a0', rot: -0.04 });
  }
  // ---------------------------------------------------------------- 1893: 13 men, frozen in as planned — it works … but the drift is too slow
  if (t > 515.8 && t < 533.6) {
    const t1 = 533.5, uE = clamp((t - Q.y1893 - 0.3) / (Q.autumn - Q.y1893 - 0.3));
    top(meta.cards.Date_24_JUNE_1893 || '24 JUNE 1893', Q.y1893 + 0.05, Q.autumn, { size: 38 });
    K.RT('Fram_Entry', Q.y1893 + 0.3, t1, { u: uE, width: 8, alpha: t > Q.works ? 0.6 : 1 });
    const uD = t < Q.problem ? 0 : clamp((t - Q.problem) / 5) * 0.25;
    K.RT('Fram_Drift', Q.problem, t1, { u: uD, width: 9 });
    const onE = t < Q.problem, [fx, fy] = K.S(onE ? K.routePt('Fram_Entry', uE) : K.routePt('Fram_Drift', uD));
    K.I('s_Fram', fx, fy + 24 * U, 120, Q.y1893 + 0.3, t1, { bob: onE ? 3 : 1 });
    K.flag(NO, fx + 74 * U, fy - 96 * U, 30, Q.y1893 + 0.6, t1);
    K.O('Fram_13_Crew', Q.men13, Q.works, { at: [W / 2, 1650 * U], w: 820 });
    name(meta.cards.Fram_13 || 'FRAM · 13 MEN', 540, Q.y1893 + 0.4, Q.works, { flag: NO, kind: 'gold', size: 30 });
    K.O('Ice_Crack', Q.autumn, Q.problem, { at: [fx, fy + 10 * U], w: 320, pop: false, reveal: clamp((t - Q.autumn) / 0.6), alpha: 0.85, nobox: true });
    top('FROZEN IN · EXACTLY AS PLANNED', Q.autumn + 0.05, Q.works, { kind: 'blue', size: 30 });
    K.ring(fx, fy, 90 * U, Q.planned, Q.works + 0.5, { color: '#7fe0a0' });
    K.stamp('IT WORKS', W / 2, 1150 * U, Q.works, Q.problem, { size: 64, color: '#7fe0a0' });
    top('THE ICE SQUEEZES · THE SHIP RISES', Q.sq2, Q.problem, { size: 30 });
    const lift = 36 * ease(clamp((t - Q.rises) / 0.8));
    K.I('s_Fram', 540 * U, (1905 - lift) * U, 300, Q.works + 0.2, Q.problem + 0.3, { slide: 320, bob: 2, pop: false });
    row2('THE MEN STAY WARM AND FED', Q.warm, Q.problem, { kind: 'white', size: 28 });
    // one problem: too slow, and not straight for the pole
    top('ONE PROBLEM', Q.problem + 0.05, Q.slow, { kind: 'red' });
    top('THE DRIFT IS TOO SLOW', Q.slow + 0.05, Q.straight, { kind: 'red', size: 32 });
    K.O('Ice_Drift_Arrows', Q.slow, t1, { at: [W / 2, 1720 * U], w: 640, nobox: true, alpha: 0.9, dx: (t - Q.slow) * 6 * U });
    K.P(POLE, 'NORTH POLE', Q.straight - 0.3, t1 + 0.4, { red: true, side: 'left', up: -52, size: 26 });
    if (t > Q.straight) K.Q([fx, fy], K.S(POLE), Q.straight, t1, { screen: true, color: '#ffd23a', dash: [14, 10], width: 7, bend: 0.12, dur: 0.8 });
    top('NOT HEADING FOR THE POLE', Q.straight + 0.05, t1, { kind: 'red', size: 32 });
  }
  // ---------------------------------------------------------------- March 1895: Nansen and Johansen leave the ship → 86°14′N
  if (t > 533.7 && t < 551.6) {
    const t1 = 551.5, [px, py] = K.S(POLE), uD = 0.25;
    K.RT('Fram_Entry', 533.7, t1, { u: 1, width: 7, alpha: 0.5 });
    K.RT('Fram_Drift', 533.7, t1, { u: uD, width: 8 });
    const [fx, fy] = K.S(K.routePt('Fram_Drift', uD));
    K.I('s_Fram', fx, fy + 24 * U, 110, 533.7, t1, { bob: 1 });
    K.P(POLE, 'NORTH POLE', 533.8, t1, { red: true, side: 'left', up: -52, size: 26 });
    top(meta.cards.Date_14_MARCH_1895 || '14 MARCH 1895', Q.march + 0.05, Q.leaves, { size: 38 });
    K.stamp('EVEN CRAZIER', W / 2, 1150 * U, Q.crazier, Q.leaves + 0.8, { size: 60, color: '#ffd23a' });
    top('HE LEAVES THE SHIP', Q.leaves + 0.05, Q.johansen, { kind: 'white' });
    bust('s_Fridtjof_Nansen', 280, Q.leaves - 0.2, t1, { slide: -320 });
    name('NANSEN', 280, Q.leaves + 0.2, t1, { flag: NO, kind: 'gold' });
    bust('s_Hjalmar_Johansen', 810, Q.johansen - 0.2, t1, { slide: 320 });
    name('HJALMAR JOHANSEN', 810, Q.johansen + 0.1, t1, { flag: NO });
    top('ONE COMPANION · HJALMAR JOHANSEN', Q.johansen + 0.05, Q.dogs, { kind: 'white', size: 30 });
    const uN = clamp((t - Q.foot) / (Q.reach + 0.3 - Q.foot));
    K.RT('Nansen_and_Johansen_North', Q.foot, t1, { u: uN, width: 10 });
    const [nx, ny] = K.S(K.routePt('Nansen_and_Johansen_North', uN));
    K.I('s_Husky_Dog_Team', nx + 70 * U, ny + 36 * U, 80, Q.dogs, t1, { bob: 1 });
    K.O('Nansen_2_Explorers', Q.dogs, t1, { at: [nx - 40 * U, ny + 4 * U], w: 80 });
    top('SLEDS · DOGS · ON FOOT', Q.dogs + 0.05, Q.reach, { kind: 'gold', size: 32 });
    K.hand('~660 km to the pole', W / 2, 1240 * U, Q.foot + 0.3, Q.reach + 0.2, { size: 52, color: '#ffd23a' });
    // the record
    top(meta.cards.Date_7_APRIL_1895 || '7 APRIL 1895', Q.reach + 0.05, t1, { size: 38 });
    K.G('f_Norwegian_Flag_Drop', nx + 10 * U, ny - 80 * U, 70, Q.reach + 0.4, t1, { shadow: true });
    K.ring(nx, ny, 70 * U, Q.reach + 0.5, t1, { color: '#ffd23a', lw: 5 });
    K.big('86°14′N', 1180, Q.reach + 0.6, t1, { serif: false, size: 120, color: '#ffd23a' });
    row2('FARTHEST NORTH ANYONE HAS EVER BEEN', Q.farthest - 0.3, t1, { kind: 'gold', size: 26 });
  }
  // ---------------------------------------------------------------- they turn back; the ship has drifted on; Franz Josef Land
  if (t > 558.4 && t < 568.3) {
    const t1 = 568.1, uS = clamp((t - Q.turn - 0.2) / (Q.islands + 0.8 - Q.turn));
    K.P(POLE, 'NORTH POLE', 558.5, Q.islands, { red: true, side: 'left', up: -52, size: 26 });
    K.RT('Nansen_and_Johansen_North', 558.5, t1, { u: 1, width: 8, alpha: 0.6 });
    K.RT('Nansen_and_Johansen_South', Q.turn + 0.2, t1, { u: uS, width: 10 });
    const [nx, ny] = K.S(K.routePt('Nansen_and_Johansen_South', uS));
    K.O('Nansen_2_Explorers', Q.turn, t1, { at: [nx, ny + 4 * U], w: 70 });
    { const [rx, ry] = K.S(K.routePt('Nansen_and_Johansen_North', 1)); K.O('Pressure_Ridge', Q.turn, Q.islands, { at: [rx, ry - 70 * U], w: 240, nobox: true }); }
    top('THEY TURN BACK', Q.turn + 0.05, Q.drifted, { kind: 'white' });
    row2('NOW THEY HAVE A PROBLEM', Q.problem2, Q.islands, { kind: 'red', size: 28 });
    const uD = lerp(0.25, 0.8, clamp((t - Q.turn) / (Q.hut - Q.turn)));
    K.RT('Fram_Drift', 558.5, t1, { u: uD, width: 8 });
    const [fx, fy] = K.S(K.routePt('Fram_Drift', uD));
    K.I('s_Fram', fx, fy + 22 * U, 110, 558.5, t1, { bob: 1 });
    top('THE SHIP HAS DRIFTED ON', Q.drifted + 0.05, Q.islands, { kind: 'red', size: 32 });
    K.stamp('NO WAY BACK', W / 2, 1150 * U, Q.cant, Q.islands + 0.4, { size: 60 });
    bust('s_Fridtjof_Nansen', 280, 558.5, t1, {});
    name('NANSEN', 280, 558.6, t1, { flag: NO, kind: 'gold' });
    bust('s_Hjalmar_Johansen', 810, 558.5, t1, {});
    name('HJALMAR JOHANSEN', 810, 558.6, t1, { flag: NO });
    K.P('Franz Josef Land', 'FRANZ JOSEF LAND', Q.islands + 0.2, t1, { up: 60, size: 26 });
    top('A GROUP OF FROZEN ISLANDS', Q.islands + 0.05, Q.winter, { kind: 'blue', size: 32 });
    top(meta.cards.Franz_Josef_Winter || 'WINTER 1895–96', Q.winter, t1, { size: 30 });
  }
  // ---------------------------------------------------------------- the stone hut, walrus-skin roof … June 1896: a dog barks
  if (t > 567.8 && t < 578.4) {
    const t1 = 578.2;
    K.full('bg_Arctic_Stone_Winter_Camp', 567.9, t1, { push: 0.015, fx: 0.35, fy: 0.6 });
    fog(567.9, Q.june96 + 0.5, 0.55);
    top(meta.cards.Date_WINTER_1895_96 || 'WINTER 1895–96', 568.0, Q.june96, { size: 34 });
    K.I('s_Nansen_Stone_Hut', W / 2, 1330 * U, 470, Q.hut, t1, { slide: -260 });
    row2('A HUT OF STONES', Q.hut + 0.2, Q.roof, { kind: 'white', size: 30 });
    row2('ROOF: WALRUS SKIN', Q.roof, Q.june96, { kind: 'gold', size: 30 });
    K.I('s_Polar_Bear', 280 * U, 1905 * U, 270, Q.roof + 0.5, t1, { slide: -300 });
    K.I('s_Walrus', 810 * U, 1905 * U, 240, Q.roof + 0.2, t1, { slide: 300 });
    top(meta.cards.Date_17_JUNE_1896 || '17 JUNE 1896', Q.june96 + 0.05, t1, { size: 38 });
    row2('ACCORDING TO NANSEN', Q.according, t1, { kind: 'blue', size: 26 });
    K.hand('“a dog barks…”', W / 2, 560 * U, Q.dog, t1, { size: 64, color: '#ffd23a' });
    if (t > Q.dog) K.pulse(W / 2, 560 * U, 260 * U, Q.dog, t1, { color: '#ffd23a' });
  }
  // ---------------------------------------------------------------- Frederick Jackson, by pure chance — saved
  if (t > 577.9 && t < 587.4) {
    const t1 = 587.2, [jx, jy] = K.S(K.routePt('Jackson_Encounter', 1));
    K.P('Franz Josef Land', 'FRANZ JOSEF LAND', Q.walks, t1, { side: 'left', up: -80, size: 26 });
    K.RT('Jackson_Encounter', Q.walks + 0.2, t1, { dur: 1.0, width: 10 });
    K.I('s_Fridtjof_Nansen', jx - 110 * U, jy + 190 * U, 200, Q.walks + 0.3, t1, { slide: -120 });
    K.I('s_Frederick_Jackson', jx + 110 * U, jy + 190 * U, 200, Q.jackson + 0.2, t1, { slide: 120, flip: true });
    top('HE WALKS TOWARD THE SOUND', Q.walks + 0.05, Q.british, { kind: 'white', size: 32 });
    bust('s_Fridtjof_Nansen', 280, Q.walks, t1, { slide: -320 });
    name('NANSEN', 280, Q.walks + 0.2, t1, { flag: NO, kind: 'gold' });
    top('A BRITISH EXPLORER', Q.british + 0.05, Q.camped, { kind: 'white', flag: UK });
    bust('s_Frederick_Jackson', 810, Q.jackson - 0.2, t1, { slide: 320, flip: true });
    name('FREDERICK JACKSON', 810, Q.jackson + 0.1, t1, { flag: UK });
    top('CAMPED ON THE SAME ISLANDS', Q.camped + 0.05, Q.chance, { kind: 'blue', size: 32 });
    top('BY PURE CHANCE', Q.chance + 0.05, t1, { size: 36 });
    K.stamp('SAVED', W / 2, 1180 * U, Q.saved, t1, { size: 80, color: '#7fe0a0' });
  }
  // ---------------------------------------------------------------- August 1896: the Fram breaks out near Spitsbergen; every man home; the Arctic can be survived
  if (t > 586.9) {
    const t1 = 601.4, u = clamp((t - Q.twomonths - 0.2) / 2.4);
    top(meta.cards.Date_13_AUGUST_1896 || '13 AUGUST 1896', Q.twomonths + 0.05, Q.drifted2, { size: 38 });
    K.RT('Fram_Drift', 587.0, t1, { u: t > Q.drifted2 ? lerp(0.8, 1, clamp((t - Q.drifted2) / 1.2)) : 0.8, width: 9, glow: t > Q.drifted2 ? '#7fe8ff' : null });
    K.RT('Fram_Breaks_Free', Q.twomonths + 0.2, t1, { u, width: 9 });
    const [fx, fy] = K.S(K.routePt('Fram_Breaks_Free', u));
    K.I('s_Fram', fx, fy + 26 * U, 130, Q.twomonths, t1, { bob: 3 });
    K.flag(NO, fx + 82 * U, fy - 100 * U, 32, Q.twomonths + 0.3, t1);
    K.O('Ice_Crack', Q.twomonths + 0.4, Q.spitz + 1, { at: [fx, fy + 10 * U], w: 300, pop: false, reveal: clamp((t - Q.twomonths - 0.4) / 0.5), alpha: 0.85, nobox: true });
    row2('THE FRAM BREAKS OUT OF THE ICE', Q.twomonths + 0.4, Q.drifted2, { kind: 'white', size: 28 });
    K.P('Spitsbergen', 'SPITSBERGEN', Q.spitz, Q.didnt, { up: 56, size: 26 });
    K.P(POLE, 'NORTH POLE', Q.drifted2, t1, { red: true, side: 'left', up: -52, size: 26 });
    top('ACROSS THE ARCTIC · AS HE HOPED', Q.drifted2 + 0.05, Q.every, { size: 32 });
    glow(540, 1700, 320, Q.every, Q.didnt);
    K.I('s_Fram', 540 * U, 1905 * U, 330, Q.twomonths + 0.6, Q.didnt, { slide: 340, bob: 3, pop: false });
    K.O('Fram_13_Crew', Q.every, Q.didnt + 0.3, { at: [W / 2, 1310 * U], w: 860 });
    top('EVERY SINGLE MAN COMES HOME', Q.every + 0.05, Q.didnt, { size: 32 });
    // the verdict
    glow(540, 1700, 320, Q.didnt, t1 + 0.5);
    bust('s_Fridtjof_Nansen', 540, Q.didnt, t1 + 0.5, { h: 370, slide: 340 });
    name('FRIDTJOF NANSEN', 540, Q.didnt + 0.2, t1 + 0.5, { flag: NO, kind: 'gold', size: 30 });
    top('NO POLE…', Q.didnt + 0.05, Q.proved, { kind: 'red', size: 36 });
    top('BUT HE PROVED SOMETHING', Q.proved, t1 + 0.5, { size: 34 });
    K.stamp('IT CAN BE SURVIVED', W / 2, 1300 * U, Q.proved + 0.6, t1 + 0.5, { size: 54, color: '#7fe0a0' });
  }
}
