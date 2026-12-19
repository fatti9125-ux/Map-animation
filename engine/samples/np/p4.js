// North Pole 5:36–7:41 — the US Army at Lady Franklin Bay (Greely, attempt 5): Lockwood & Brainard's record, the supply ship
// turns back, the rescue ship is crushed, Cape Sabine, 7 alive; then the USS Jeannette (attempt 6): San Francisco → Bering Strait,
// frozen in, two years adrift, crushed, 33 men on the ice, the boats, the Lena Delta, De Long's last entry, 13 survive.
// Every map stage is drawn on the master map W (raw W pixels, wcam), so the orientation never changes.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 336.0, T1 = 462.5;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'bg_Jeannette_Frozen_In_Ice.jpg',
  'i_Greely_25_At_Camp.png', 'i_Greely_7_Survivors.png', 'i_Ice_Wall.png', 'i_Ice_Crack.png', 'i_Damage_Splinters.png', 'i_Food_Shortage_Marker.png',
  'i_Fog_Snow_Wind_Layer.png', 'i_Ice_Drift_Arrows.png', 'i_Crew_33_On_Ice.png', 'i_Open_Water_Lead.png', 'i_Lost_Party_Marker.png',
  'i_Route_Uncertainty_Question_Marks.png', 'i_Jeannette_13_Survivors.png', 'i_Crew_Marker.png',
  's_Lady_Franklin_Bay_Camp.png', 's_Neptune_1882.png', 's_Proteus_Crushed_1883.png', 's_Rescue_Ship_1884.png', 's_Cape_Sabine_Shelter.png',
  's_Husky_Dog_Team.png', 's_US_Navy_Arctic_Sailor.png', 's_Food_Crates_and_Barrels.png', 's_USS_Jeannette.png', 's_Jeannette_Crushed.png',
  's_Arctic_Whaleboat.png', 's_Loaded_Sledge.png', 's_Adolphus_Greely.png', 's_George_W_De_Long.png',
  'c_Adolphus_Greely_Card.jpg', 'c_James_Booth_Lockwood_Card.jpg', 'c_David_Legge_Brainard_Card.jpg', 'c_George_W_De_Long_Card.jpg',
  'f_United_States_38_Stars_1879_And_1881.png'];

const US = 'f_United_States_38_Stars_1879_And_1881';
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    y1881: c('In 1881, the United States Army', 336.7), base: c('sets up a base in the far', 339), men25: c('25 men led by', 341.5), greely: c('Lieutenant Adolphus', 342.5),
    plan: c('The plan is simple', 344.1), stay: c('stay in the far North', 345.3), science: c('do science', 346.6), explore: c('explore', 347.2), ship: c('a ship will come to supply', 347.8),
    cant: c("And if the ship can't reach", 349.9), rescue: c('a rescue ship will come', 351.4),
    two: c('Two of his men', 353.8), lockwood: c('James Lockwood', 354.6), brainard: c('David Brainard', 355.6), travel: c('travel North along the coast', 356.6),
    record: c('set a new record', 359.2), deg: c('83 degrees 24 minutes', 360.2), wrong: c('Then everything goes wrong', 362.6),
    y1882: c('In 1882, the supply ship', 364.5), turns: c('turns back', 367.3), y1883: c('In 1883, the rescue ship', 368.6), crushed: c('is crushed by the ice', 370.4),
    sinks: c('and sinks', 372.2), nobody: c('Nobody is coming', 373.4), south: c('leads his men South', 375.2), hoping: c('hoping to meet a ship', 376.4),
    cape: c('They reach a bare, rocky cape', 377.9), trapped: c('trapped there for the winter', 379.6), food: c('The food runs out', 381.4), hunger: c('men die of hunger', 382.5),
    soldier: c('One soldier keeps stealing', 384.3), executed: c('has him executed', 387.6), arrive: c('When rescue ships finally arrive', 389.3), june: c('in June, 1884', 391.1),
    seven: c('only seven men are still alive', 392.4), onedies: c('One dies days later', 394.6), six: c('six make it home', 396.0),
    remember: c('Now, remember the ship', 397.6), same: c('At the same time that', 400.3), waiting: c('waiting in the North of Canada', 402.4),
    another: c('another American expedition', 404.6), different: c('something completely different', 406.3),
    leaves: c('leaves San Francisco', 409.0), july: c('in July, 1879', 410.4), captain: c('Its captain', 411.8), long: c('wants to reach the pole from the Pacific', 413.4),
    pacific: c('from the Pacific side', 414.4), bering: c('through the Bering Strait', 415.8), september: c('By September, the ship is frozen', 417.4),
    twoyears: c('For almost two years', 420.5), drifts: c('It just drifts with the ice', 423.1), wants: c('wherever the ice wants to go', 424.4),
    june13: c('Then, on the 13th of June', 425.7), crushes: c('the ice crushes it', 428.4), standing: c('The 33 men are now standing', 430.6),
    siberia: c('far from the coast of Siberia', 432.6), drag: c('They drag their boats', 435.3), weeks: c('over the ice for weeks', 436.9), openw: c('When they reach open water', 438.6),
    row: c('they row', 440.4), sept: c('In September, the boats are separated', 441.3), lena: c('lands in the frozen delta', 445.4), lenaR: c('of the Lena River', 446.9),
    walking: c('They start walking', 448.5), village: c('searching for a village', 449.6), journal: c('keeps writing in his journal', 451.4),
    last: c('His last entry is dated', 452.4), oct30: c('the 30th of October', 454.4), of33: c('Of the 33 men', 456.8), die20: c('20 die', 458.0), surv13: c('13 survive', 459.4),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.5, ...o });
  const mv = (t, x, y, w, d = 1.2) => K.mv(t, x, y, w, d);
  return {
    stages: [
      // Greely: wide → Lady Franklin Bay → the plan → Lockwood & Brainard up the Greenland coast → Smith Sound (1882, 1883) → Cape Sabine
      W_(T0, Q.food - 0.1, [890, 600, 1240], [mv(Q.base, 895, 535, 520, 1.3), mv(Q.plan, 885, 560, 760), mv(Q.two, 920, 525, 560), mv(Q.wrong, 900, 545, 700, 0.8),
        mv(Q.y1882, 862, 565, 470), mv(Q.nobody, 870, 555, 620, 0.8), mv(Q.south, 880, 535, 470), mv(Q.cape, 866, 545, 420)], { fi: 0.01 }),
      { map: null, t0: Q.food - 0.1, t1: Q.arrive - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.arrive - 0.1, Q.remember - 0.1, [870, 575, 640], [mv(Q.june, 866, 560, 470), mv(Q.onedies, 875, 555, 760, 1.0)]),
      { map: null, t0: Q.remember - 0.1, t1: Q.same - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      // the Jeannette: both expeditions at once → San Francisco → Bering Strait → frozen in → adrift → crushed
      W_(Q.same - 0.1, Q.drag - 0.1, [800, 380, 1500], [mv(Q.leaves - 0.3, 520, 350, 1040, 1.4), mv(Q.september, 860, 230, 600, 1.4), mv(Q.drifts, 885, 220, 520),
        mv(Q.standing, 930, 210, 700, 1.0)]),
      { map: null, t0: Q.drag - 0.1, t1: Q.sept - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.sept - 0.1, Q.journal - 0.1, [960, 230, 900], [mv(Q.sept + 0.6, 990, 165, 460), mv(Q.lena, 1010, 150, 380)]),
      { map: null, t0: Q.journal - 0.1, t1: Q.of33 - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.of33 - 0.1, T1, [940, 250, 1300], []),
    ],
    barShow: [[Q.record - 0.4, Q.y1882 - 0.2]],
    barSteps: [[Q.deg + 0.2, 83 + 24 / 60, '1882', '#bd8b23', 'LOCKWOOD']],
    sfx: [[Q.y1881 + 0.2, 'ding'], [Q.base + 0.4, 'pop'], [Q.men25, 'patter'], [Q.greely, 'slide'], [Q.stay, 'pop'], [Q.science, 'pop'], [Q.explore, 'pop'], [Q.ship, 'slide'],
      [Q.rescue, 'slide'], [Q.lockwood, 'slide'], [Q.brainard, 'slide'], [Q.travel + 0.2, 'draw'], [Q.deg + 0.2, 'rise'], [Q.wrong, 'stamp'], [Q.wrong + 0.1, 'rumble'],
      [Q.y1882, 'ding'], [Q.y1882 + 0.4, 'draw'], [Q.turns, 'drop'], [Q.y1883, 'ding'], [Q.crushed, 'data/northpole/sfx/Ice_Crack.wav', 0.9], [Q.crushed + 0.1, 'data/northpole/sfx/Hull_Creak.wav', 0.8],
      [Q.sinks, 'data/northpole/sfx/Water_Splash.wav', 0.8], [Q.nobody, 'stamp'], [Q.south, 'draw'], [Q.cape, 'pop'], [Q.trapped, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.6, 5],
      [Q.food, 'slide'], [Q.hunger, 'pop'], [Q.soldier, 'slide'], [Q.executed, 'stamp'], [Q.arrive, 'draw'], [Q.june, 'ding'], [Q.seven, 'patter'], [Q.onedies, 'pop'], [Q.six, 'rise'],
      [Q.six + 0.6, 'stamp'], [Q.remember, 'data/northpole/sfx/Hull_Creak.wav', 0.7], [Q.same, 'data/northpole/sfx/Map_Whoosh.wav', 0.7], [Q.waiting, 'pop'], [Q.another, 'pop'],
      [Q.leaves, 'ding'], [Q.captain, 'slide'], [Q.long, 'draw'], [Q.bering, 'pop'], [Q.september, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.twoyears, 'type'],
      [Q.drifts, 'draw'], [Q.june13, 'ding'], [Q.crushes, 'data/northpole/sfx/Ice_Crack.wav', 1.0], [Q.crushes + 0.15, 'data/northpole/sfx/Hull_Creak.wav', 0.9],
      [Q.standing, 'patter'], [Q.siberia, 'draw'], [Q.drag, 'slide'], [Q.weeks, 'slide'], [Q.openw, 'data/northpole/sfx/Water_Splash.wav', 0.7], [Q.row, 'data/northpole/sfx/Water_Splash.wav', 0.5],
      [Q.sept, 'ding'], [Q.sept + 0.6, 'draw'], [Q.lena, 'pop'], [Q.walking, 'slide'], [Q.journal, 'type'], [Q.oct30, 'ding'], [Q.of33, 'patter'], [Q.die20, 'drop'], [Q.surv13, 'rise'],
      [Q.surv13 + 0.6, 'stamp']],
    shakes: [[Q.wrong, Q.wrong + 0.7, 6], [Q.crushed, Q.crushed + 1.0, 9], [Q.crushes, Q.crushes + 1.1, 10]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, C } = K;
  const M = (la, lo) => K.llMap('W', la, lo);
  const fog = (t0, t1, k = 0.5, sp = 70) => { const img = K.im.i_Fog_Snow_Wind_Layer; const a = env(t, t0, t1, 0.5, 0.4) * k; if (!img || a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const x = -((t * sp * U) % W); ctx.drawImage(img, x, 0, W, H); ctx.drawImage(img, x + W, 0, W, H); ctx.restore(); };

  // ---------------------------------------------------------------- 1881: the US Army base at Lady Franklin Bay — attempt 5
  if (t < Q.two + 0.3) {
    const t1 = Q.two - 0.1, [bx, by] = K.S(K.pin('Lady Franklin Bay'));
    K.date('Date_1881', Q.y1881 + 0.2, Q.plan - 0.1);
    K.T(W / 2, H - 90 * U, 'THE U.S. ARMY GOES NORTH', Q.y1881 + 0.5, Q.base + 0.2, { kind: 'white', size: 30, flag: US });
    K.attempt(5, Q.base, t1);
    K.RT('Greely_Lady_Franklin_Bay', Q.base, t1, { dur: 1.0, width: 8 });
    K.P('Lady Franklin Bay', 'LADY FRANKLIN BAY', Q.base + 0.5, Q.plan, { up: -60 });
    K.I('s_Lady_Franklin_Bay_Camp', bx + 170 * U, by + 120 * U, 150, Q.base + 0.8, Q.plan, { bob: 0 });
    K.O('Greely_25_At_Camp', Q.men25, Q.plan, { at: [bx + 470 * U, by + 40 * U], w: 330 });
    K.card('Lady_Franklin_Bay_25', W / 2, H - 90 * U, Q.men25 + 0.3, Q.plan, { kind: 'gold', size: 30 });
    K.portrait('Adolphus_Greely', Q.greely, Q.plan + 0.2, { y: 140 });
    // the plan
    K.dim(env(t, Q.plan, t1, 0.4, 0.3) * 0.45);
    K.T(W / 2, 64 * U, 'THE PLAN', Q.plan, t1, { kind: 'gold', size: 34 });
    [['STAY IN THE FAR NORTH', Q.stay], ['DO SCIENCE', Q.science], ['EXPLORE', Q.explore]].forEach(([s, tt], i) => K.T(W * 0.27, (230 + i * 95) * U, '✓ ' + s, tt, t1, { kind: 'white', size: 30 }));
    K.I('s_Neptune_1882', W * 0.66, 470 * U, 230, Q.ship, t1, { slide: 260, bob: 3 });
    K.T(W * 0.66, 540 * U, 'A SUPPLY SHIP EVERY YEAR', Q.ship + 0.3, t1, { kind: 'blue', size: 26 });
    K.I('s_Rescue_Ship_1884', W * 0.66, 830 * U, 210, Q.rescue, t1, { slide: 260, bob: 3 });
    K.T(W * 0.66, 900 * U, 'PLAN B · A RESCUE SHIP NEXT YEAR', Q.rescue + 0.2, t1, { kind: 'gold', size: 26 });
    K.hand("if the ship can't get through…", W * 0.27, 600 * U, Q.cant + 0.2, t1, { size: 40, color: '#ffd23a' });
  }
  // ---------------------------------------------------------------- Lockwood & Brainard: 83°24′ along the Greenland coast
  if (t > Q.two - 0.4 && t < Q.wrong + 0.3) {
    const t1 = Q.wrong - 0.1, u = clamp((t - Q.travel - 0.2) / (Q.deg - Q.travel));
    K.portrait('James_Booth_Lockwood', Q.lockwood, t1, { y: 140, w: 220 });
    K.portrait('David_Legge_Brainard', Q.brainard, t1, { y: 140, w: 220, x: 290 });
    K.T(W * 0.42, H - 90 * U, 'TWO OF GREELY’S MEN', Q.two + 0.1, Q.travel, { kind: 'white', size: 28 });
    K.P('Lady Franklin Bay', 'BASE', Q.two + 0.2, t1, { side: 'left', up: 40 });
    K.P('Greenland', 'GREENLAND', Q.travel, t1, { up: -50 });
    K.RT('Lockwood_and_Brainard', Q.travel + 0.2, t1, { u, width: 9 });
    const [sx, sy] = K.ride('s_Husky_Dog_Team', 'Lockwood_and_Brainard', u, 70, Q.travel + 0.2, t1, { dy: 10 });
    K.T(W * 0.42, H - 90 * U, 'NORTH ALONG THE COAST OF GREENLAND', Q.travel + 0.3, Q.record, { kind: 'blue', size: 28 });
    K.flag(US, sx + 30 * U, sy - 120 * U, 34, Q.deg, t1);
    K.T(W * 0.42, H - 90 * U, '83°24′N · A NEW RECORD', Q.deg + 0.2, t1, { kind: 'gold', size: 32 });
  }
  // ---------------------------------------------------------------- everything goes wrong
  if (t > Q.wrong - 0.3 && t < Q.y1882 + 0.4) {
    K.dim(env(t, Q.wrong, Q.y1882, 0.15, 0.4) * 0.4, '40,6,6');
    K.stamp('EVERYTHING GOES WRONG', W / 2, H / 2, Q.wrong, Q.y1882 - 0.1, { size: 54 });
  }
  // ---------------------------------------------------------------- 1882: the supply ship turns back · 1883: the rescue ship is crushed
  if (t > Q.y1882 - 0.4 && t < Q.nobody + 0.3) {
    const t1 = Q.nobody - 0.1;
    K.P('Lady Franklin Bay', 'GREELY', Q.y1882, t1, { up: -50 });
    // 1882
    const a82 = Q.y1883 - 0.1, uF = clamp((t - Q.y1882 - 0.4) / (Q.turns - Q.y1882 - 0.4)), uB = clamp((t - Q.turns - 0.2) / 1.4);
    K.date('Date_1882', Q.y1882, a82);
    K.RT('Greely_1882_Supply_Turnback', Q.y1882 + 0.4, a82, { u: uF, width: 8 });
    const [ix, iy] = K.S(M(79.2, -69));
    K.O('Ice_Wall', Q.y1882 + 0.8, a82, { at: [ix, iy - 10 * U], w: 250, rot: -0.6 });
    K.ride('s_Neptune_1882', 'Greely_1882_Supply_Turnback', uF * (1 - uB * 0.9), 110, Q.y1882 + 0.4, a82, { dy: 20, flip: uB > 0 });
    K.T(W / 2, H - 90 * U, 'THE SUPPLY SHIP CAN’T GET THROUGH', Q.y1882 + 0.4, Q.turns, { kind: 'white', size: 28, flag: US });
    K.T(W / 2, H - 90 * U, 'IT TURNS BACK', Q.turns + 0.1, a82, { kind: 'red', size: 32 });
    // 1883
    const uP = clamp((t - Q.y1883 - 0.3) / (Q.crushed - Q.y1883 - 0.3)), [px, py] = K.S(K.routePt('Greely_1883_Proteus_Loss', 1));
    K.date('Date_1883', Q.y1883, t1);
    K.RT('Greely_1883_Proteus_Loss', Q.y1883 + 0.3, t1, { u: uP, width: 8 });
    K.T(W / 2, H - 90 * U, 'THE RESCUE SHIP', Q.y1883 + 0.2, Q.crushed, { kind: 'white', size: 28, flag: US });
    K.O('Ice_Crack', Q.crushed - 0.1, t1, { at: [px, py + 20 * U], w: 420, pop: false, reveal: clamp((t - Q.crushed + 0.1) / 0.6), alpha: 0.9 });
    K.I('s_Proteus_Crushed_1883', px, py + 60 * U, 120, Q.crushed, t1, { fi: 0.15, bob: 0 });
    K.O('Damage_Splinters', Q.crushed + 0.05, Q.sinks + 0.8, { at: [px, py], w: 300 });
    K.T(W / 2, H - 90 * U, 'CRUSHED BY THE ICE · IT SINKS', Q.crushed + 0.1, t1, { kind: 'red', size: 32 });
  }
  // ---------------------------------------------------------------- nobody is coming → south to Cape Sabine, trapped for the winter
  if (t > Q.nobody - 0.3 && t < Q.food + 0.3) {
    const t1 = Q.food - 0.1, u = clamp((t - Q.south - 0.2) / (Q.cape - Q.south));
    K.dim(env(t, Q.nobody, Q.south, 0.2, 0.4) * 0.45);
    K.stamp('NOBODY IS COMING', W / 2, H / 2, Q.nobody, Q.south - 0.1, { size: 60 });
    K.RT('Greely_Camp_to_Cape_Sabine', Q.south + 0.2, t1, { u, width: 9 });
    const [gx, gy] = K.S(K.routePt('Greely_Camp_to_Cape_Sabine', u));
    K.I('s_Arctic_Whaleboat', gx + 40 * U, gy + 30 * U, 60, Q.south + 0.2, t1, { bob: 2 });
    K.A('s_US_Navy_Arctic_Sailor', gx - 40 * U, gy + 40 * U, 70, 4, Q.south + 0.3, t1, { march: 1, gap: 0.42 });
    K.portrait('Adolphus_Greely', Q.south, t1, { y: 140 });
    K.T(W / 2, H - 90 * U, 'SOUTH · HOPING TO MEET A SHIP', Q.hoping, Q.cape, { kind: 'white', size: 28 });
    const [cx, cy] = K.S(K.pin('Cape Sabine'));
    K.P('Cape Sabine', null, Q.cape, t1, {});
    K.I('s_Cape_Sabine_Shelter', cx - 40 * U, cy + 120 * U, 100, Q.cape + 0.3, t1, { bob: 0 });
    K.card('Cape_Sabine', cx + 190 * U, cy - 70 * U, Q.cape + 0.2, t1, { kind: 'gold', size: 28 });
    K.T(W / 2, H - 90 * U, 'BARE ROCK · TRAPPED FOR THE WINTER', Q.trapped, t1, { kind: 'blue', size: 30 });
    fog(Q.trapped, t1 + 0.3, 0.55);
  }
  // ---------------------------------------------------------------- hunger, cold, a thief executed (full frame)
  if (t > Q.food - 0.4 && t < Q.arrive + 0.3) {
    const t1 = Q.arrive - 0.1, gy = H - 40 * U;
    K.full('bg_Arctic_Pressure_Ridges', Q.food - 0.1, t1, { blur: 10, bright: 0.36, push: 0.01 });
    fog(Q.food, t1, 0.45, 50);
    K.I('s_Cape_Sabine_Shelter', W * 0.27, gy - 40 * U, 330, Q.food - 0.1, t1, { bob: 0 });
    K.I('s_Food_Crates_and_Barrels', W * 0.56, gy - 30 * U, 170, Q.food + 0.1, t1, { slide: 160 });
    K.O('Food_Shortage_Marker', Q.food + 0.3, t1, { at: [W * 0.56, gy - 290 * U], w: 120 });
    K.T(W * 0.27, 150 * U, 'THE FOOD RUNS OUT', Q.food + 0.1, t1, { kind: 'red', size: 32 });
    K.T(W * 0.27, 245 * U, 'HUNGER · COLD', Q.hunger, t1, { kind: 'red', size: 30 });
    K.I('s_US_Navy_Arctic_Sailor', W * 0.78, gy, 460, Q.soldier, t1, { slide: 300 });
    K.T(W * 0.62, 150 * U, 'A SOLDIER STEALS FOOD', Q.soldier + 0.2, t1, { kind: 'white', size: 30 });
    K.Q([W * 0.72, H * 0.62], [W * 0.6, gy - 120 * U], Q.soldier + 0.6, Q.executed, { screen: true, color: '#ffd23a', dash: [12, 9], width: 6, bend: -0.3, dur: 0.8 });
    K.portrait('Adolphus_Greely', Q.executed - 0.6, t1, { side: 'right', y: 200, w: 220 });
    K.stamp('EXECUTED', W * 0.62, 330 * U, Q.executed, t1, { size: 58 });
  }
  // ---------------------------------------------------------------- June 1884: rescue — 7 alive, 6 make it home
  if (t > Q.arrive - 0.4 && t < Q.remember + 0.3) {
    const t1 = Q.remember - 0.1, u = clamp((t - Q.arrive - 0.2) / (Q.seven - Q.arrive)), [cx, cy] = K.S(K.pin('Cape Sabine'));
    K.date('Date_22_JUNE_1884', Q.june, t1);
    K.RT('Greely_1884_Rescue', Q.arrive + 0.2, t1, { u, width: 9 });
    K.ride('s_Rescue_Ship_1884', 'Greely_1884_Rescue', u, 110, Q.arrive + 0.2, t1, { dy: 30, dx: 30 });
    K.T(W / 2, H - 90 * U, 'RESCUE SHIPS ARRIVE', Q.arrive + 0.3, Q.seven, { kind: 'white', size: 28, flag: US });
    K.P('Cape Sabine', 'CAPE SABINE', Q.arrive, t1, { side: 'left', up: -50 });
    K.O('Greely_7_Survivors', Q.seven, t1, { at: [cx - 360 * U, cy + 60 * U], w: 250 });
    K.card('Greely_Rescue_Count', W / 2, H - 90 * U, Q.seven + 0.2, Q.onedies, { kind: 'gold', size: 32 });
    K.T(W * 0.42, H - 90 * U, 'ONE DIES DAYS LATER', Q.onedies + 0.1, t1, { kind: 'red', size: 28 });
    K.T(W * 0.74, H - 90 * U, 'SIX MAKE IT HOME', Q.six + 0.1, t1, { kind: 'gold', size: 28 });
    K.iceWins(Q.six + 0.7, t1);
  }
  // ---------------------------------------------------------------- remember the ship at the start?
  if (t > Q.remember - 0.4 && t < Q.same + 0.3) {
    const t1 = Q.same - 0.1;
    K.full('bg_Jeannette_Frozen_In_Ice', Q.remember - 0.1, t1, { push: 0.025, fy: 0.45 });
    fog(Q.remember, t1, 0.6);
    K.hand('remember this ship?', W * 0.68, 170 * U, Q.remember + 0.3, t1, { size: 54, color: '#ffd23a' });
    K.T(W * 0.68, 270 * U, 'USS JEANNETTE', Q.remember + 0.9, t1, { kind: 'white', size: 30, flag: US });
  }
  // ---------------------------------------------------------------- the same time, the other side: San Francisco → Bering Strait — attempt 6
  if (t > Q.same - 0.4 && t < Q.september + 0.3) {
    const t0 = Q.same - 0.1, t1 = Q.leaves - 0.2, [gx, gy] = K.S(K.pin('Cape Sabine')), [bx, by] = K.S(K.pin('Bering Strait'));
    K.T(W / 2, 64 * U, 'AT THE SAME TIME', Q.same + 0.1, t1, { kind: 'gold', size: 32 });
    K.pulse(gx, gy, 90 * U, Q.same + 0.3, t1, { color: '#ffd23a' });
    K.P('Cape Sabine', 'GREELY · WAITING IN CANADA', Q.waiting, t1, { up: 40 });
    K.pulse(bx, by, 90 * U, Q.another, t1, { color: '#8fe3ff' });
    K.P('Bering Strait', 'ANOTHER AMERICAN EXPEDITION', Q.another, t1, { side: 'left', up: -50 });
    K.flag(US, bx + 70 * U, by - 40 * U, 36, Q.another + 0.2, t1);
    K.T(W / 2, H - 90 * U, 'SOMETHING COMPLETELY DIFFERENT', Q.different, t1, { kind: 'blue', size: 30 });
  }
  if (t > Q.leaves - 0.6 && t < Q.drag + 0.3) { K.attempt(6, Q.leaves, Q.drag - 0.1); K.portrait('George_W_De_Long', Q.captain, Q.twoyears, { y: 140 }); }
  if (t > Q.leaves - 0.6 && t < Q.september + 0.3) {
    const t1 = Q.september - 0.1, u = clamp((t - Q.long - 0.2) / (Q.september - 0.2 - Q.long));
    K.date('Date_8_JULY_1879', Q.july, Q.pacific);
    K.P('San Francisco', 'SAN FRANCISCO', Q.leaves, t1, { up: 40 });
    K.RT('Jeannette_San_Francisco_to_Ice', Q.long + 0.2, t1, { u, width: 9 });
    const [sx, sy] = K.ride('s_USS_Jeannette', 'Jeannette_San_Francisco_to_Ice', u, 120, Q.leaves, t1, { dy: 20 });
    K.card('Jeannette', sx, sy + 140 * U, Q.leaves + 0.3, Q.long, { kind: 'white', size: 26 });
    K.flag(US, sx + 90 * U, sy - 60 * U, 34, Q.leaves + 0.4, t1);
    K.T(W * 0.5, H - 90 * U, 'TO THE POLE FROM THE PACIFIC SIDE', Q.pacific, t1, { kind: 'blue', size: 30 });
    K.P('Bering Strait', 'BERING STRAIT', Q.bering, t1, { up: 50 });
  }
  // ---------------------------------------------------------------- frozen in → two years adrift → crushed, 13 June 1881
  if (t > Q.september - 0.4 && t < Q.drag + 0.3) {
    const t1 = Q.drag - 0.1, uD = clamp((t - Q.drifts) / (Q.june13 - Q.drifts));
    K.RT('Jeannette_San_Francisco_to_Ice', Q.september - 0.2, t1, { u: 1, width: 6, alpha: 0.6, head: false });
    const [fx, fy] = K.S(K.routePt('Jeannette_Ice_Drift', 0)), [ex, ey] = K.S(K.routePt('Jeannette_Ice_Drift', 1));
    K.O('Ice_Crack', Q.september + 0.2, Q.drifts, { at: [fx, fy + 10 * U], w: 380, pop: false, reveal: clamp((t - Q.september - 0.2) / 0.8), alpha: 0.85 });
    K.T(W / 2, H - 90 * U, 'FROZEN INTO THE ICE · SEPTEMBER 1879', Q.september + 0.3, Q.twoyears, { kind: 'blue', size: 30 });
    K.O('Ice_Drift_Arrows', Q.twoyears, Q.june13, { at: [lerp(fx, ex, 0.5), lerp(fy, ey, 0.5) + 30 * U], w: 760, alpha: 0.75, pop: false, nobox: true });
    K.T(W / 2, H - 90 * U, '~2 YEARS · IT CAN’T MOVE ON ITS OWN', Q.twoyears + 0.2, Q.wants, { kind: 'white', size: 30 });
    K.RT('Jeannette_Ice_Drift', Q.drifts, t1, { u: uD, width: 9 });
    const [jx, jy] = K.S(K.routePt('Jeannette_Ice_Drift', uD));
    K.I('s_USS_Jeannette', jx, jy + 20 * U, 120, Q.september - 0.2, Q.crushes + 0.1, { fo: 0.15, bob: 1 });
    K.hand('wherever the ice wants to go', W / 2, H - 100 * U, Q.wants, Q.june13, { size: 44 });
    K.date('Date_13_JUNE_1881', Q.june13, Q.standing);
    K.I('s_Jeannette_Crushed', jx, jy + 30 * U, 130, Q.crushes, t1, { fi: 0.12 });
    K.O('Damage_Splinters', Q.crushes + 0.05, Q.crushes + 1.6, { at: [jx, jy - 30 * U], w: 300 });
    K.stamp('CRUSHED', jx + 260 * U, jy - 90 * U, Q.crushes + 0.1, Q.standing, { size: 46 });
    K.O('Crew_33_On_Ice', Q.standing, t1, { at: [jx + 340 * U, jy - 20 * U], w: 330 });
    K.T(jx + 340 * U, jy + 70 * U, '33 MEN ON THE FROZEN OCEAN', Q.standing + 0.2, t1, { kind: 'gold', size: 26 });
    const sib = M(72.0, 150);
    K.P(sib, 'SIBERIA', Q.siberia, t1, { up: -40 });
    K.Q([jx, jy], K.S(sib), Q.siberia + 0.2, t1, { screen: true, color: '#9fd8ee', dash: [12, 10], width: 6, head: true, bend: 0.12, dur: 0.8 });
    K.T(W / 2, H - 90 * U, 'FAR FROM THE COAST', Q.siberia + 0.5, t1, { kind: 'blue', size: 30 });
  }
  // ---------------------------------------------------------------- dragging boats for weeks → open water, they row
  if (t > Q.drag - 0.4 && t < Q.sept + 0.3) {
    const t1 = Q.sept - 0.1, gy = H - 50 * U;
    K.full('bg_Arctic_Pressure_Ridges', Q.drag - 0.1, Q.openw + 0.4, { push: 0.03, fx: 0.4 });
    K.I('s_Arctic_Whaleboat', W * 0.36, gy, 260, Q.drag, Q.openw + 0.2, { slide: -280 });
    K.I('s_Loaded_Sledge', W * 0.62, gy + 10 * U, 200, Q.drag + 0.4, Q.openw + 0.2, { slide: 240 });
    K.A('s_US_Navy_Arctic_Sailor', W * 0.82, gy, 330, 3, Q.drag + 0.6, Q.openw + 0.2, { march: 1, gap: 0.45 });
    K.T(W / 2, 140 * U, 'DRAGGING BOATS AND SLEDS', Q.drag + 0.2, Q.openw, { kind: 'white', size: 30 });
    K.T(W / 2, 235 * U, 'FOR WEEKS', Q.weeks, Q.openw, { kind: 'gold', size: 30 });
    // open water
    const a = env(t, Q.openw - 0.1, t1, 0.5, 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#0a2238'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    K.O('Open_Water_Lead', Q.openw, t1, { at: [W / 2, H * 0.62], w: 1900, pop: false, alpha: 0.95, nobox: true });
    const bob = Math.sin(t * 2.2) * 6 * U;
    K.I('s_Arctic_Whaleboat', W * 0.5 + (t - Q.openw) * 30 * U, H * 0.68 + bob, 230, Q.openw + 0.2, t1, { pop: false });
    K.T(W / 2, 140 * U, 'OPEN WATER · THEY ROW', Q.row - 0.2, t1, { kind: 'blue', size: 32 });
  }
  // ---------------------------------------------------------------- September 1881: the boats separate · the Lena Delta · walking
  if (t > Q.sept - 0.4 && t < Q.journal + 0.3) {
    const t1 = Q.journal - 0.1, u = clamp((t - Q.sept - 0.6) / 2.8);
    K.T(W / 2, 64 * U, 'SEPTEMBER 1881', Q.sept, Q.lena, { kind: 'gold', size: 34 });
    [['Jeannette_DeLong_Boat', 'DE LONG', 0], ['Jeannette_Melville_Boat', 'MELVILLE', 0.25], ['Jeannette_Chipp_Boat_Last_Known', 'CHIPP', 0.5]].forEach(([r, lab, d]) => {
      const uu = clamp(u - d * 0.3); K.RT(r, Q.sept + 0.6, t1, { u: uu, width: 8 });
      K.ride('s_Arctic_Whaleboat', r, uu, 46, Q.sept + 0.6 + d, Q.lena + (lab === 'DE LONG' ? 5 : 0), { dy: 12 }); });
    const [cx, cy] = K.S(K.routePt('Jeannette_Chipp_Boat_Last_Known', 1));
    K.O('Lost_Party_Marker', Q.sept + 2.4, t1, { at: [cx - 10 * U, cy - 70 * U], w: 70 });
    K.T(cx - 190 * U, cy - 70 * U, 'CHIPP · LOST', Q.sept + 2.5, Q.lena + 0.5, { kind: 'red', size: 24 });
    K.T(W / 2, H - 90 * U, 'THE BOATS ARE SEPARATED', Q.sept + 0.8, Q.lena, { kind: 'white', size: 30 });
    const [lx, ly] = K.S(K.pin('Lena Delta'));
    K.P('Lena Delta', null, Q.lena, t1, {});
    K.card('Lena_Delta', lx + 160 * U, ly + 110 * U, Q.lena + 0.2, t1, { kind: 'gold', size: 28 });
    K.T(W / 2, H - 90 * U, 'DE LONG’S GROUP · THE FROZEN LENA DELTA', Q.lenaR, Q.walking, { kind: 'white', size: 28 });
    K.portrait('George_W_De_Long', Q.lena, t1, { y: 140 });
    K.A('s_US_Navy_Arctic_Sailor', lx - 40 * U, ly + 40 * U, 70, 4, Q.walking, t1, { march: 1, gap: 0.42 });
    K.O('Route_Uncertainty_Question_Marks', Q.village, t1, { at: [lx - 20 * U, ly - 100 * U], w: 300, nobox: true });
    K.T(W / 2, H - 90 * U, 'WALKING · SEARCHING FOR A VILLAGE', Q.village, t1, { kind: 'blue', size: 28 });
  }
  // ---------------------------------------------------------------- the journal: last entry 30 October 1881
  if (t > Q.journal - 0.4 && t < Q.of33 + 0.3) {
    const t1 = Q.of33 - 0.1;
    K.full('bg_Jeannette_Frozen_In_Ice', Q.journal - 0.1, t1, { blur: 12, bright: 0.34, push: 0.01 });
    fog(Q.journal, t1, 0.4, 40);
    K.portrait('George_W_De_Long', Q.journal, t1, { x: 240, y: 230, w: 380 });
    K.T(W * 0.63, 230 * U, 'HE KEEPS WRITING HIS JOURNAL', Q.journal + 0.2, Q.last, { kind: 'white', size: 30 });
    K.T(W * 0.63, 230 * U, 'HIS LAST ENTRY', Q.last + 0.1, t1, { kind: 'white', size: 30 });
    K.date('Date_30_OCTOBER_1881', Q.oct30, t1);
    K.hand('“Sunday. 140th day.”', W * 0.63, 420 * U, Q.last + 0.6, t1, { size: 56, color: '#ffe6a8' });
    K.hand('“Mr. Collins dying.”', W * 0.63, 540 * U, Q.oct30 + 0.6, t1, { size: 48, color: '#ffe6a8' });
  }
  // ---------------------------------------------------------------- 33 men: 20 die, 13 survive
  if (t > Q.of33 - 0.4) {
    const t1 = T1 + 0.3, [jx, jy] = K.S(K.routePt('Jeannette_Ice_Drift', 1));
    K.RT('Jeannette_San_Francisco_to_Ice', Q.of33 - 0.1, t1, { u: 1, width: 6, alpha: 0.5, head: false });
    K.RT('Jeannette_Ice_Drift', Q.of33 - 0.1, t1, { u: 1, width: 7, alpha: 0.7 });
    K.I('s_Jeannette_Crushed', jx, jy + 30 * U, 110, Q.of33 - 0.1, t1, {});
    K.dim(env(t, Q.of33, t1, 0.4, 0.4) * 0.35);
    K.card('Jeannette_Count', W / 2, 64 * U, Q.of33 + 0.1, t1, { kind: 'gold', size: 34 });
    K.O('Crew_33_On_Ice', Q.of33 + 0.2, Q.die20 + 0.3, { at: [W / 2, H * 0.52], w: 640 });
    K.T(W * 0.4, H - 120 * U, '20 DIE', Q.die20, t1, { kind: 'red', size: 34 });
    K.O('Jeannette_13_Survivors', Q.surv13, t1, { at: [W / 2, H * 0.52], w: 640 });
    K.T(W * 0.7, H - 120 * U, '13 SURVIVE', Q.surv13 + 0.1, t1, { kind: 'gold', size: 34 });
    K.iceWins(Q.surv13 + 0.8, t1);
  }
}
