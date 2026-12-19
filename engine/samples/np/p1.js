// North Pole 0:00–2:10 — cold open (the Jeannette in the ice), the twist (snowmobile 1968, Moon 1969), the three questions,
// what the North Pole actually is (no land: sea ice on a 4 km ocean, drifting and cracking), the FARTHEST NORTH bar.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 0, T1 = 131.2;
export const IMG = ['bg_Jeannette_Frozen_In_Ice.jpg', 'bg_Moon_Horizon_1969.jpg', 'bg_Arctic_Pressure_Ridges.jpg',
  'i_Opening_Black.png', 'i_Fog_Snow_Wind_Layer.png', 'i_Ice_Crack.png', 'i_Damage_Splinters.png', 'i_Crew_33_On_Ice.png', 'i_Open_Water_Lead.png', 'i_Lost_Party_Marker.png',
  'i_Food_Shortage_Marker.png', 'i_Pole_Glow.png', 'i_South_Pole_Land_Cutaway.png', 'i_Sea_Ice_Ocean_Cutaway.png', 'i_Deep_Water_Layer.png', 'i_Thin_Ice_Layer.png',
  'i_Ice_Drift_Arrows.png', 'i_Pressure_Ridge.png', 'i_Parry_Sledge_Team.png', 'i_Drifting_Floe.png', 'i_Compass_Rose.png', 'i_Crew_Marker.png',
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `i_Globe_Frame_0${i}.png`),
  's_USS_Jeannette.png', 's_Jeannette_Crushed.png', 's_US_Navy_Arctic_Sailor.png', 's_Food_Crates_and_Barrels.png', 's_Loaded_Sledge.png', 's_Arctic_Whaleboat.png',
  's_English_Sailor_1607.png', 's_Soviet_Arctic_Scientist.png', 's_Norwegian_Explorer_In_Fur.png', 's_Plaisted_Snowmobile.png', 's_Snowmobile_Rider_1968.png', 's_Apollo_Lunar_Lander.png',
  's_British_Sledge_Sailor.png',
  'f_United_States_38_Stars_1879_And_1881.png', 'f_United_States_50_Stars_1960_Onward.png', 'f_Canada_1965_Onward.png', 'f_Generic_Record_Pennant.png'];

let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    closing: c('Now the ice is closing in', 2), crack: c('The wooden hull starts', 4), drag: c('The crew drag food', 6), sinks: c('On the 13th of June', 10),
    sinkWord: c('the ship sinks', 12), men33: c('33 men are left', 14), middle: c('in the middle of the Arctic Ocean', 16), came: c('They came here to reach', 18),
    never: c('They will never see it', 20), home: c('And most of them will never', 22), back: c("We'll come back to them", 24), dozens: c('their story is only one of dozens', 26),
    hundreds: c('For hundreds of years', 29), sci: c('scientists', 31), adv: c('adventurers', 32), point: c('tried to reach one point', 33), crushed: c('Ships were crushed', 36),
    starved: c('Men starved', 37), vanished: c('Some vanished without a trace', 38), strange: c('And here is the strangest part', 40), first: c('The first team to travel over the ice', 42),
    nobody: c('in a way that nobody disputes', 45), april: c('April 1968', 47), snow: c('on a snowmobile', 49), moon: c('15 months later', 51), asfast: c('We reach the moon almost as fast', 54),
    q1: c('So why couldn', 59), q2: c('Which famous explorer', 63), q3: c('And who really got there first', 67), order: c("Let's go through the whole story", 70),
    attempt: c('Every attempt', 72), record: c('every record', 72), disaster: c('and every disaster', 73), understand: c('First, you need to understand', 76),
    south: c('The South Pole sits on a continent', 79), solid: c('Solid ground', 82), noland: c('The North Pole has no land at all', 86), ocean: c('It is in the middle of an ocean', 89),
    deep: c('The water underneath is more than four', 90), floats: c('On top of it floats a layer of sea ice', 94), thick: c('usually only two to three meters thick', 96),
    nearest: c('The nearest land is about 700', 99), still: c('And that ice is never still', 102), drifts: c('It drifts', 104), cracks: c('it cracks', 104),
    opens: c('it opens into channels', 106), slams: c('then slams shut', 108), ridges: c('into ridges taller', 109), walking: c('So you are not walking toward a place', 111),
    moving: c('you are walking on a moving surface', 114), nothing: c('toward a point that has nothing', 116), remember: c('Remember this', 118), right: c('On the right side of the screen', 122),
    track: c("we'll track the farthest", 124), climbs: c('Every time the record breaks', 127), next: c('In the 1500s', 129),
  };
  const JS = [885, 235]; // where the Jeannette sank (map 04)
  return {
    stages: [
      { map: null, t0: 0, t1: Q.sinks - 0.1, start: [960, 540, 1920], fi: 0, fo: 0.35, fill: '#06121c' },
      { map: '04', t0: Q.sinks - 0.1, t1: Q.back + 0.7, start: [JS[0] + 10, JS[1] + 40, 640], fi: 0.35,
        moves: [K.mv(Q.middle, 900, 200, 1150, 1.6), K.mv(Q.came, 925, 150, 960, 1.2), K.mv(Q.back, 960, 300, 1900, 1.0)] },
      { map: '01', t0: Q.back + 0.7, t1: Q.point - 0.2, start: [960, 540, 1500], fi: 0.6, moves: [K.mv(Q.hundreds, 960, 560, 1300, 1.4)] },
      { map: null, t0: Q.point - 0.2, t1: Q.crushed - 0.4, start: [960, 540, 1920], fi: 0.3, fo: 0.4, fill: '#030a14' }, // the globe
      { map: '01', t0: Q.crushed - 0.4, t1: Q.first - 0.1, start: [960, 540, 760], fi: 0.4, push: 0.012, moves: [K.mv(Q.strange, 960, 540, 420, 1.3)] },
      { map: '06', t0: Q.first - 0.1, t1: Q.moon - 0.1, start: [958, 700, 900], fi: 0.45, moves: [{ ...K.mv(Q.first + 1.0, 958, 660, 820, 3.5), close: true }, K.mv(Q.april, 960, 640, 900, 1.4)] },
      { map: null, t0: Q.moon - 0.1, t1: Q.order - 0.2, start: [960, 540, 1920], fi: 0.4, fill: '#04080e' }, // moon + questions (full-frame pictures)
      { map: '01', t0: Q.order - 0.2, t1: Q.understand + 2.2, start: [960, 560, 1920], fi: 0.5, moves: [K.mv(Q.understand, 960, 540, 380, 2.0)] },
      { map: '07', t0: Q.understand + 2.2, t1: Q.nearest - 0.2, start: [960, 540, 1500], fi: 0.5, quiet: true, push: 0.008 },
      { map: '01', t0: Q.nearest - 0.2, t1: Q.still - 0.1, start: [960, 560, 820], fi: 0.4, moves: [K.mv(Q.nearest + 0.6, 945, 570, 640, 1.4)] },
      { map: '07', t0: Q.still - 0.1, t1: Q.ridges + 0.1, start: [960, 540, 1400], fi: 0.4, rot: (t) => (t - Q.still) * 0.012, moves: [K.mv(Q.opens, 960, 540, 1100, 1.3)] },
      { map: null, t0: Q.ridges + 0.1, t1: Q.walking - 0.1, start: [960, 540, 1920], fi: 0.3, fill: '#04080e' },
      { map: '07', t0: Q.walking - 0.1, t1: Q.right - 0.3, start: [960, 560, 900], fi: 0.4, rot: (t) => -(t - Q.walking) * 0.006, moves: [K.mv(Q.nothing, 960, 540, 640, 1.6)] },
      { map: '01', t0: Q.right - 0.3, t1: Q.next + 0.6, start: [1060, 560, 1700], fi: 0.5 },
    ],
    barShow: [[Q.right + 0.4, Q.next + 0.4]],
    sfx: [[0, 'data/northpole/sfx/Arctic_Wind_Loop.wav', 0.8, Q.sinks + 1], [Q.closing, 'data/northpole/sfx/Hull_Creak.wav', 0.9], [Q.crack, 'data/northpole/sfx/Ice_Crack.wav', 0.9],
      [Q.drag + 0.2, 'slide'], [Q.drag + 1.0, 'slide'], [Q.drag + 1.8, 'slide'], [Q.drag + 2.4, 'slide'], [Q.sinks, 'drop'], [Q.sinkWord + 0.2, 'data/northpole/sfx/Hull_Creak.wav', 0.9],
      [Q.sinkWord + 0.4, 'data/northpole/sfx/Water_Splash.wav', 0.9], [Q.men33, 'patter'], [Q.came + 0.2, 'draw'], [Q.never, 'stamp'], [Q.home, 'pop'], [Q.dozens + 0.2, 'draw'],
      [Q.hundreds + 0.3, 'pop'], [Q.sci + 0.1, 'pop'], [Q.adv + 0.1, 'pop'], [Q.point, 'data/northpole/sfx/Map_Whoosh.wav', 0.8], [Q.crushed, 'data/northpole/sfx/Ice_Crack.wav', 0.6],
      [Q.starved, 'pop'], [Q.vanished, 'pop'], [Q.first + 1.5, 'draw'], [Q.nobody, 'pop'], [Q.april, 'ding'], [Q.snow, 'pop'], [Q.moon, 'rise'], [Q.asfast, 'pop'], [Q.asfast + 1.2, 'pop'],
      [Q.q1, 'ding'], [Q.q2, 'ding'], [Q.q3, 'ding'], [Q.attempt, 'type'], [Q.record, 'type'], [Q.disaster, 'type'], [Q.understand + 2, 'data/northpole/sfx/Map_Whoosh.wav', 0.7],
      [Q.south, 'slide'], [Q.noland, 'stamp'], [Q.deep, 'draw'], [Q.floats, 'pop'], [Q.nearest + 0.4, 'draw'], [Q.cracks, 'data/northpole/sfx/Ice_Crack.wav', 0.9],
      [Q.opens, 'data/northpole/sfx/Water_Splash.wav', 0.5], [Q.slams, 'data/northpole/sfx/Ice_Crack.wav', 0.9], [Q.slams + 0.3, 'rumble'], [Q.walking, 'slide'], [Q.moving, 'pop'],
      [Q.right, 'slide'], [Q.climbs, 'rise']],
    shakes: [[Q.closing, Q.closing + 1.6, 5], [Q.crack, Q.crack + 0.9, 9], [Q.sinkWord + 0.2, Q.sinkWord + 1.2, 8], [Q.cracks, Q.cracks + 0.6, 6], [Q.slams, Q.slams + 1.0, 10]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, C } = K;
  const JS = [885, 235];
  // ---------------------------------------------------------------- cold open: the ship frozen in the ice
  if (t < Q.sinks + 0.4) {
    K.full('bg_Jeannette_Frozen_In_Ice', 0, Q.sinks - 0.05, { fi: 0, fo: 0.35, push: 0.02, fx: 0.5, fy: 0.45 });
    const fog = K.im.i_Fog_Snow_Wind_Layer; if (fog) { const a = env(t, 0, Q.sinks - 0.05, 0.5, 0.35); ctx.save(); ctx.globalAlpha = a * 0.9; const x = -((t * 60 * U) % W);
      ctx.drawImage(fog, x, 0, W, H); ctx.drawImage(fog, x + W, 0, W, H); ctx.restore(); }
    K.T(W / 2, 140 * U, 'STUCK IN THE ICE · ALMOST 2 YEARS', 0.9, Q.closing + 0.4, { kind: 'blue', size: 30 });
    K.T(W / 2, 140 * U, 'THE ICE IS CLOSING IN', Q.closing + 0.45, Q.crack, { kind: 'red', size: 30 });
    K.O('Ice_Crack', Q.closing + 0.1, Q.sinks, { at: [W * 0.47, H * 0.5], w: 900, reveal: clamp((t - Q.closing - 0.1) / 1.4), rot: 0.3, pop: false });
    K.O('Damage_Splinters', Q.crack, Q.sinks, { at: [W * 0.5, H * 0.47], w: 560, pop: true });
    K.T(W / 2, 140 * U, 'THE HULL CRACKS', Q.crack + 0.05, Q.drag - 0.1, { kind: 'red', size: 30 });
    // the crew drag supplies onto the ice
    const gy = H - 40 * U;
    K.I('s_US_Navy_Arctic_Sailor', W * 0.13, gy, 400, Q.drag + 0.1, Q.sinks, { slide: -260 });
    K.I('s_Food_Crates_and_Barrels', W * 0.33, gy, 230, Q.drag + 0.7, Q.sinks, { slide: -200 });
    K.I('s_Loaded_Sledge', W * 0.62, gy, 230, Q.drag + 1.5, Q.sinks, { slide: 220 });
    K.I('s_Arctic_Whaleboat', W * 0.85, gy, 220, Q.drag + 2.1, Q.sinks, { slide: 260 });
    K.T(W / 2, 140 * U, 'FOOD · SLEDS · SMALL BOATS', Q.drag + 0.2, Q.sinks - 0.1, { kind: 'gold', size: 30 });
    if (t < 1.4) { ctx.save(); ctx.globalAlpha = 1 - clamp(t / 1.3); ctx.drawImage(K.im.i_Opening_Black, 0, 0, W, H); ctx.restore(); }
  }
  // ---------------------------------------------------------------- the ship sinks north of Siberia (map 04)
  if (t > Q.sinks - 0.5 && t < Q.back + 1.2) {
    const [sx, sy] = K.S(JS);
    K.date('Date_13_JUNE_1881', Q.sinks, Q.men33 - 0.2);
    K.I('s_USS_Jeannette', sx, sy + 40 * U * K.scale() / 5.5, 170, Q.sinks, Q.sinkWord + 0.35, { fo: 0.2, bob: 2 });
    K.O('Open_Water_Lead', Q.sinkWord + 0.2, Q.back + 0.6, { at: [sx + 20 * U, sy + 6 * U], w: 300, rot: -0.15, pop: false, alpha: 0.75, reveal: clamp((t - Q.sinkWord - 0.2) / 0.8) });
    K.I('s_Jeannette_Crushed', sx, sy + 50 * U, 170, Q.sinkWord + 0.25, Q.back + 0.6, { fi: 0.15 });
    K.O('Damage_Splinters', Q.sinkWord + 0.25, Q.sinkWord + 1.8, { at: [sx, sy - 40 * U], w: 360 });
    K.T(sx, sy - 190 * U, 'USS JEANNETTE', Q.sinks + 0.3, Q.sinkWord + 0.1, { kind: 'white', size: 28, flag: 'f_United_States_38_Stars_1879_And_1881' });
    K.T(sx, sy - 190 * U, 'THE SHIP SINKS', Q.sinkWord + 0.2, Q.men33 - 0.2, { kind: 'red', size: 28 });
    K.O('Crew_33_On_Ice', Q.men33, Q.back + 0.6, { at: [sx + 330 * U, sy - 40 * U], w: 400 });
    K.T(sx + 330 * U, sy + 50 * U, '33 MEN ON THE ICE', Q.men33 + 0.3, Q.came - 0.1, { kind: 'gold', size: 28 });
    K.T(W / 2, 64 * U, 'THE MIDDLE OF THE ARCTIC OCEAN', Q.middle, Q.came + 0.3, { kind: 'blue', size: 30 });
    // they came for the pole: dashed arrow ship → pole, struck out
    const pole = [960, 18];
    K.P(pole, 'NORTH POLE', Q.came, Q.back + 0.6, { red: true, up: 40 });
    K.Q(JS, pole, Q.came + 0.2, Q.back + 0.6, { color: '#ffd23a', dash: [16, 12], bend: -0.25, dur: 1.2, width: 8 });
    if (t > Q.never) { const [px, py] = K.S(pole), [ax, ay] = [lerp(sx, px, 0.55), lerp(sy, py, 0.55)]; K.stamp('NEVER REACHED', ax + 60 * U, ay, Q.never, Q.back + 0.6, { size: 40 }); }
    K.O('Lost_Party_Marker', Q.home, Q.back + 0.6, { at: [sx + 560 * U, sy - 60 * U], w: 90 });
    K.hand('most never see home again', sx + 520 * U, sy + 330 * U, Q.home + 0.2, Q.back + 0.6, { size: 38 });
  }
  // ---------------------------------------------------------------- dozens of expeditions (map 01)
  if (t > Q.back + 0.2 && t < Q.point + 0.3) {
    const R = ['Fram_Entry', 'Fram_Drift', 'Jeannette_San_Francisco_to_Ice', 'Jeannette_Ice_Drift', 'Hudson_Hopewell', 'Hall_Polaris', 'Nares_Alert_and_Discovery', 'Parry_Boat_Sledges', 'Nansen_and_Johansen_North',
      'Cagni_Record', 'Andree_Balloon_Flight', 'Peary_Claim_Solid_Reveal', 'Norge_Svalbard_Pole_Alaska', 'Soviet_Air_Landing_1948', 'Nautilus_Submerged_1958', 'Wreckage_Transpolar_Drift', 'Plaisted_Snowmobile_Route', 'Wally_Herbert_Dog_Teams'];
    R.forEach((n, i) => K.RT(n, Q.dozens + 0.1 + i * 0.16, Q.point, { dur: 0.9, width: 6, alpha: 0.95 }));
    K.T(W / 2, 64 * U, 'DOZENS OF EXPEDITIONS', Q.dozens + 0.4, Q.point, { kind: 'gold', size: 32 });
    K.dim(env(t, Q.hundreds, Q.point, 0.4, 0.3) * 0.35);
    const gy = H - 50 * U;
    [['s_English_Sailor_1607', 'SAILORS', Q.hundreds + 0.4, 0.3], ['s_Soviet_Arctic_Scientist', 'SCIENTISTS', Q.sci, 0.5], ['s_Norwegian_Explorer_In_Fur', 'ADVENTURERS', Q.adv, 0.7]].forEach(([img, lab, tt, fx]) => {
      K.I(img, W * fx, gy, 440, tt, Q.point, {}); K.T(W * fx, gy - 490 * U, lab, tt + 0.1, Q.point, { kind: 'white', size: 26 }); });
  }
  // ---------------------------------------------------------------- the globe, turning; zoom to the top
  if (t > Q.point - 0.4 && t < Q.crushed + 0.2) {
    const a = env(t, Q.point - 0.2, Q.crushed - 0.4, 0.3, 0.4), u = clamp((t - Q.point) / (Q.crushed - Q.point));
    const fr = K.im[`i_Globe_Frame_0${1 + (Math.floor((t - Q.point) * 5) % 8)}`];
    if (fr && a > 0) { const s = lerp(1, 3.2, ease(clamp((u - 0.45) / 0.55))), h = 820 * U * s, w = h * fr.width / fr.height;
      ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(120,200,255,0.6)'; ctx.shadowBlur = 60 * U; ctx.drawImage(fr, W / 2 - w / 2, H / 2 - h / 2, w, h); ctx.restore();
      K.O('Pole_Glow', Q.point + 0.6, Q.crushed - 0.3, { at: [W / 2, H / 2], w: 90 * s, glow: '#ff6060' });
      K.pulse(W / 2, H / 2, 120 * U, Q.point + 0.8, Q.crushed - 0.3, { color: '#ffd23a' });
      K.T(W / 2, 64 * U, 'ONE POINT AT THE TOP OF THE PLANET', Q.point + 0.3, Q.crushed - 0.4, { kind: 'gold', size: 30 }); }
  }
  // ---------------------------------------------------------------- ships crushed · men starved · vanished
  if (t > Q.crushed - 0.5 && t < Q.first + 0.3) {
    K.dim(env(t, Q.crushed - 0.3, Q.strange, 0.4, 0.4) * 0.3);
    const y = H * 0.56, t1 = Q.strange + 0.2;
    K.I('s_Jeannette_Crushed', W * 0.22, y + 40 * U, 230, Q.crushed, t1); K.T(W * 0.22, y + 110 * U, 'SHIPS CRUSHED', Q.crushed + 0.1, t1, { kind: 'red', size: 30 });
    K.O('Food_Shortage_Marker', Q.starved, t1, { at: [W * 0.5, y - 60 * U], w: 170 }); K.T(W * 0.5, y + 110 * U, 'MEN STARVED', Q.starved + 0.1, t1, { kind: 'red', size: 30 });
    K.O('Lost_Party_Marker', Q.vanished, t1, { at: [W * 0.78, y - 60 * U], w: 160 }); K.T(W * 0.78, y + 110 * U, 'VANISHED', Q.vanished + 0.1, t1, { kind: 'red', size: 30 });
    const [px, py] = K.S([960, 540]);
    K.O('Pole_Glow', Q.strange, Q.first, { at: [px, py], w: 110, glow: '#ff6060' }); K.pulse(px, py, 150 * U, Q.strange + 0.3, Q.first);
    K.hand('the strangest part…', px, py - 170 * U, Q.strange + 0.4, Q.first, { size: 48 });
  }
  // ---------------------------------------------------------------- 1968: snowmobiles over the ice (map 06)
  if (t > Q.first - 0.4 && t < Q.moon + 0.3) {
    const t1 = Q.moon - 0.1, u = clamp((t - Q.first - 1.4) / (Q.snow + 0.8 - Q.first - 1.4));
    K.P([960, 486], 'NORTH POLE', Q.first + 0.3, t1, { red: true, up: -70 });
    K.P('Ellesmere Island', 'ELLESMERE ISLAND', Q.first + 0.6, t1, { side: 'left' });
    K.RT('Plaisted_Snowmobile_Route', Q.first + 1.4, t1, { u, width: 10 });
    const [sx, sy] = K.S(K.routePt('Plaisted_Snowmobile_Route', u));
    K.I('s_Plaisted_Snowmobile', sx, sy + 26 * U, 110, Q.first + 1.4, t1, { bob: 3 });
    const [ox, oy] = K.S([953.5, 858.5]); K.flag('f_Canada_1965_Onward', ox - 70 * U, oy - 40 * U, 44, Q.first + 0.9, t1);
    K.T(W * 0.72, H * 0.86, 'OVER THE ICE · UNDISPUTED', Q.nobody, t1, { kind: 'gold', size: 30 });
    K.date('Date_19_APRIL_1968', Q.april, t1);
    K.T(W * 0.75, H * 0.72, 'ON A SNOWMOBILE', Q.snow, t1, { kind: 'white', size: 30, flag: 'f_United_States_50_Stars_1960_Onward' });
    K.I('s_Plaisted_Snowmobile', W * 0.2, H - 40 * U, 250, Q.snow - 0.2, t1, { slide: -300 });
  }
  // ---------------------------------------------------------------- 15 months later: the Moon
  if (t > Q.moon - 0.4 && t < Q.q1 + 0.3) {
    const t1 = Q.q1 - 0.1;
    K.full('bg_Moon_Horizon_1969', Q.moon - 0.1, t1, { fi: 0.4, push: 0.02 });
    K.full('bg_Moon_Horizon_1969', Q.asfast, t1, { fi: 0.5, blur: 10, bright: 0.45, push: 0.02 });
    K.I('s_Apollo_Lunar_Lander', W * 0.66, H * 0.9, 470, Q.moon + 0.4, Q.asfast + 0.1, { fo: 0.3 });
    K.date('Date_20_JULY_1969', Q.moon + 0.5, Q.asfast);
    K.T(W * 0.3, H * 0.3, 'HUMANS WALK ON THE MOON', Q.moon + 1.0, Q.asfast, { kind: 'white', size: 30 });
    // side by side: the top of the world vs the Moon
    const y = H * 0.74;
    K.I('s_Plaisted_Snowmobile', W * 0.28, y, 250, Q.asfast + 0.1, t1, { slide: -200 });
    K.I('s_Apollo_Lunar_Lander', W * 0.72, y, 330, Q.asfast + 0.9, t1, { slide: 200 });
    K.card('Date_19_APRIL_1968', W * 0.28, y + 70 * U, Q.asfast + 0.3, t1, { kind: 'gold', size: 32 });
    K.card('Date_20_JULY_1969', W * 0.72, y + 70 * U, Q.asfast + 1.1, t1, { kind: 'gold', size: 32 });
    K.T(W * 0.28, H * 0.2, 'TOP OF THE WORLD', Q.asfast + 0.3, t1, { kind: 'blue', size: 28 });
    K.T(W * 0.72, H * 0.2, 'THE MOON', Q.asfast + 1.1, t1, { kind: 'blue', size: 28 });
    K.Q([W * 0.4, H * 0.42], [W * 0.6, H * 0.42], Q.asfast + 1.6, t1, { screen: true, bend: -0.3, color: '#ffd23a', dur: 0.8 });
    K.T(W / 2, H * 0.31, '15 MONTHS', Q.asfast + 1.9, t1, { kind: 'gold', size: 34 });
  }
  // ---------------------------------------------------------------- the three questions
  if (t > Q.q1 - 0.4 && t < Q.order + 0.3) {
    const t1 = Q.order - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.q1 - 0.3, t1, { blur: 8, bright: 0.5, push: 0.03 });
    const fog = K.im.i_Fog_Snow_Wind_Layer; if (fog) { ctx.save(); ctx.globalAlpha = env(t, Q.q1, t1, 0.5, 0.4) * 0.7; const x = -((t * 50 * U) % W); ctx.drawImage(fog, x, 0, W, H); ctx.drawImage(fog, x + W, 0, W, H); ctx.restore(); }
    [[Q.q1, 'Question_1', 1], [Q.q2, 'Question_2', 2], [Q.q3, 'Question_3', 3]].forEach(([tt, n, i]) => {
      const y = (250 + i * 170) * U, r = K.card(n, W / 2 + 40 * U, y, tt, t1, { kind: 'gold', size: 44 });
      if (r) { const bx = r[0] - 56 * U, a = env(t, tt, t1, 0.2, 0.4); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(bx, y, 38 * U, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
        ctx.lineWidth = 4 * U; ctx.strokeStyle = C.gold; ctx.stroke(); ctx.fillStyle = C.gold; ctx.font = `900 ${40 * U}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i), bx, y + 2 * U); ctx.restore(); }
      const act = env(t, tt, (i < 3 ? [Q.q2, Q.q3][i - 1] : t1), 0.2, 0.2); if (act > 0 && r) K.hand('?', r[0] + r[1] + 50 * U, y - 4 * U + Math.sin(t * 4) * 6 * U, tt + 0.3, i < 3 ? [Q.q2, Q.q3][i - 1] : t1, { size: 70, color: '#ffd23a' });
    });
  }
  // ---------------------------------------------------------------- the whole story in order (map 01): every attempt, record, disaster
  if (t > Q.order - 0.4 && t < Q.understand + 2.5) {
    const t1 = Q.understand + 0.3;
    // timeline ruler 1607 → 1968
    const a = env(t, Q.order, t1, 0.4, 0.4), u = ease(clamp((t - Q.order - 0.2) / 1.6)), x0 = W * 0.12, x1 = W * 0.88, y = H - 110 * U;
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 10 * U; ctx.strokeStyle = C.cream; ctx.lineWidth = 5 * U; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, u), y); ctx.stroke();
      [1607, 1827, 1871, 1875, 1881, 1893, 1897, 1909, 1926, 1968].forEach((yr, i) => { const f = (yr - 1607) / (1968 - 1607); if (f > u) return; const x = lerp(x0, x1, f);
        ctx.fillStyle = yr === 1968 ? '#ffd23a' : C.cream; ctx.beginPath(); ctx.arc(x, y, 8 * U, 0, Math.PI * 2); ctx.fill();
        if ([1607, 1827, 1871, 1909, 1968].includes(yr)) { ctx.font = `700 ${26 * U}px "Libre Baskerville"`; ctx.textAlign = 'center'; ctx.fillText(String(yr), x, y + 42 * U); } });
      ctx.restore(); K.dim(0); }
    K.T(W * 0.24, 150 * U, 'EVERY ATTEMPT', Q.attempt, t1, { kind: 'blue', size: 32 });
    K.T(W * 0.5, 150 * U, 'EVERY RECORD', Q.record, t1, { kind: 'gold', size: 32 });
    K.T(W * 0.76, 150 * U, 'EVERY DISASTER', Q.disaster, t1, { kind: 'red', size: 32 });
    K.P([960, 540], 'NORTH POLE', Q.understand + 0.2, Q.understand + 2.4, { red: true });
    const [px, py] = K.S([960, 540]); K.O('Pole_Glow', Q.understand, Q.understand + 2.4, { at: [px, py], w: 120, glow: '#ff6060' });
  }
  // ---------------------------------------------------------------- what the North Pole actually is: two cutaways
  if (t > Q.understand + 2 && t < Q.nearest + 0.2) {
    const t1 = Q.nearest - 0.2;
    K.dim(env(t, Q.south - 0.3, t1, 0.4, 0.3) * 0.45);
    const aS = env(t, Q.south, Q.noland - 0.1, 0.4, 0.35), aN = env(t, Q.noland, t1, 0.35, 0.35);
    if (aS > 0) { const p = K.panel(aS, [['South_Pole_Land_Cutaway', Q.south, 0.5]], { w: 1240, y: H / 2 + 40 * U, bg: '#9fd0e4' });
      K.T(W / 2, 120 * U, 'SOUTH POLE · ANTARCTICA', Q.south + 0.1, Q.noland - 0.1, { kind: 'white', size: 32 });
      if (p) { K.T(p[0] + 980 * p[2], p[1] + 470 * p[3], 'ICE · THOUSANDS OF METRES', Q.solid + 0.8, Q.noland - 0.1, { kind: 'blue', size: 24 });
        K.T(p[0] + 980 * p[2], p[1] + 900 * p[3], 'SOLID ROCK', Q.solid, Q.noland - 0.1, { kind: 'gold', size: 26 }); } }
    if (aN > 0) { const p = K.panel(aN, [['Deep_Water_Layer', Q.noland, 0.5], ['Sea_Ice_Ocean_Cutaway', Q.noland + 0.1, 0.5], ['Thin_Ice_Layer', Q.floats, 0.5, 'up']], { w: 1240, y: H / 2 + 40 * U, bg: '#9fd0e4' });
      K.T(W / 2, 120 * U, 'NORTH POLE', Q.noland + 0.1, t1, { kind: 'white', size: 32 });
      K.stamp('NO LAND', W * 0.74, H * 0.36, Q.noland + 0.6, Q.ocean + 0.6, { size: 46 });
      if (p) { const top = p[1] + 300 * p[3], bot = p[1] + 1050 * p[3], ax = p[0] + 1500 * p[2];
        K.arrow([[ax, top + 20 * U], [ax, lerp(top + 20 * U, bot, clamp((t - Q.deep) / 1.6))]], 1, { color: '#ffd23a', width: 8, alpha: env(t, Q.deep, t1, 0.2, 0.35) });
        K.T(p[0] + 1150 * p[2], p[1] + 820 * p[3], 'MORE THAN 4 KM DEEP', Q.deep + 0.6, t1, { kind: 'gold', size: 28 });
        K.T(p[0] + 620 * p[2], p[1] + 905 * p[3], 'IN THE MIDDLE OF AN OCEAN', Q.ocean, t1, { kind: 'blue', size: 26 });
        K.card('Sea_Ice_Thickness', p[0] + 520 * p[2], p[1] + 115 * p[3], Q.floats + 0.4, t1, { kind: 'blue', size: 28 });
        K.ring(p[0] + 520 * p[2], p[1] + 270 * p[3], 70 * U, Q.thick, t1, { color: '#ffd23a' });
        K.T(p[0] + 960 * p[2], p[1] + 300 * p[3], 'ABOUT ONE STOREY THICK', Q.thick + 0.5, t1, { kind: 'gold', size: 22 });
        K.pulse(ax, bot - 10 * U, 60 * U, Q.deep + 1.8, t1, { color: '#ffd23a' }); K.O('Compass_Rose', Q.ocean + 1.2, t1, { at: [p[0] + 1780 * p[2], p[1] + 160 * p[3]], w: 110, rot: Math.sin(t * 1.3) * 0.3 }); } }
  }
  // ---------------------------------------------------------------- nearest land ~700 km (map 01)
  if (t > Q.nearest - 0.5 && t < Q.still + 0.3) {
    const t1 = Q.still - 0.1, [px, py] = K.S([960, 540]), r700 = (700 / 111.2) * 16.97 * K.scale();
    K.P([960, 540], 'NORTH POLE', Q.nearest - 0.1, t1, { red: true, side: 'left' });
    K.ring(px, py, r700, Q.nearest + 0.3, t1, { color: '#ffd23a', dash: [14, 10], lw: 5 });
    const land = K.llMap('01', 83.66, -30.6);
    K.Q([960, 540], land, Q.nearest + 0.5, t1, { color: '#ffd23a', bend: 0.05, dur: 0.8, width: 7 });
    K.P(land, 'NEAREST LAND', Q.nearest + 1.2, t1, { side: 'left', up: 30 });
    K.card('Nearest_Land', W / 2, 150 * U, Q.nearest + 0.4, t1, { kind: 'gold', size: 32 });
  }
  // ---------------------------------------------------------------- the ice is never still (map 07, slowly turning)
  if (t > Q.still - 0.4 && t < Q.ridges + 0.4) {
    const t1 = Q.ridges + 0.1, drift = (t - Q.still) * 40 * U;
    K.O('Ice_Drift_Arrows', Q.drifts - 0.2, t1, { at: [W / 2 + drift, H / 2], w: 1600, pop: false });
    K.T(W / 2, 150 * U, 'IT DRIFTS', Q.drifts, Q.cracks, { kind: 'blue', size: 32 });
    K.O('Ice_Crack', Q.cracks, t1, { at: [W * 0.45, H * 0.55], w: 1300, reveal: clamp((t - Q.cracks) / 0.6), pop: false, glow: 'rgba(0,30,60,0.6)' });
    K.T(W / 2, 150 * U, 'IT CRACKS', Q.cracks + 0.05, Q.opens, { kind: 'blue', size: 32 });
    K.O('Open_Water_Lead', Q.opens, t1, { at: [W * 0.55, H * 0.62], w: 1250, reveal: clamp((t - Q.opens) / 0.8), pop: false });
    K.T(W / 2, 150 * U, 'CHANNELS OF FREEZING WATER', Q.opens + 0.05, Q.slams, { kind: 'blue', size: 32 });
    K.O('Pressure_Ridge', Q.slams + 0.1, t1, { at: [W / 2, H * 0.62 - ease(clamp((t - Q.slams) / 0.5)) * 40 * U], w: 1100 });
    K.T(W / 2, 150 * U, 'SLAMS SHUT · PILES UP', Q.slams + 0.05, t1, { kind: 'red', size: 32 });
  }
  if (t > Q.ridges - 0.2 && t < Q.walking + 0.3) {
    const t1 = Q.walking - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.ridges + 0.1, t1, { fi: 0.3, push: 0.03, fx: 0.4 });
    K.I('s_British_Sledge_Sailor', W * 0.3, H * 0.86, 300, Q.ridges + 0.5, t1, { slide: -160 });
    K.T(W * 0.3, H * 0.92, 'TALLER THAN A MAN', Q.ridges + 0.7, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- walking on a moving surface toward an unmarked point (map 07)
  if (t > Q.walking - 0.4 && t < Q.right + 0.2) {
    const t1 = Q.right - 0.3, [px, py] = K.S([960, 540]);
    const fx = W * 0.3 - (t - Q.walking) * 16 * U, fy = H * 0.64; // the floe slides away from the pole…
    K.O('Drifting_Floe', Q.walking, t1, { at: [fx, fy], w: 760, pop: false });
    K.O('Parry_Sledge_Team', Q.walking + 0.3, t1, { at: [fx + 60 * U + (t - Q.walking) * 10 * U, fy - 10 * U], w: 330 }); // …while the team walks toward it
    const an = Math.atan2(py - fy, px - fx), ca = Math.cos(an), sa = Math.sin(an);
    K.arrow([[fx + ca * 260 * U, fy + sa * 260 * U - 30 * U], [fx + ca * 470 * U, fy + sa * 470 * U - 30 * U]], clamp((t - Q.walking - 0.6) / 0.6), { color: '#3fb86b', width: 10, alpha: env(t, Q.walking + 0.6, t1, 0.2, 0.3) });
    K.arrow([[fx - ca * 330 * U, fy - sa * 330 * U + 40 * U], [fx - ca * 520 * U, fy - sa * 520 * U + 40 * U]], clamp((t - Q.moving) / 0.6), { color: '#3f8fe0', width: 10, alpha: env(t, Q.moving, t1, 0.2, 0.3) });
    K.T(fx + ca * 470 * U, fy + sa * 470 * U - 60 * U, 'WALKING NORTH', Q.walking + 0.9, t1, { kind: 'white', size: 22 });
    K.T(clamp(fx - ca * 420 * U, 180 * U, W - 180 * U), clamp(fy - sa * 420 * U + 110 * U, 120 * U, H - 60 * U), 'ICE DRIFTS BACK', Q.moving + 0.3, t1, { kind: 'blue', size: 22 });
    K.T(W / 2, 150 * U, 'A MOVING SURFACE', Q.moving + 0.1, t1, { kind: 'blue', size: 30 });
    K.ring(px, py, 60 * U, Q.nothing, t1, { color: '#ffffff', dash: [8, 8], lw: 4 });
    K.T(px, py - 190 * U, '90°N · NOTHING MARKS IT', Q.nothing + 0.4, t1, { kind: 'white', size: 24 });
    K.O('Compass_Rose', Q.nothing + 0.2, t1, { at: [W - 160 * U, H - 170 * U], w: 150, rot: Math.sin(t * 2.4) * 0.6 });
    K.T(W / 2, H - 90 * U, 'THE ICE WILL DECIDE ALMOST EVERY ATTEMPT', Q.remember + 0.3, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- the FARTHEST NORTH bar is introduced (drawn by the engine)
  if (t > Q.right - 0.4) {
    const [bx0, by0, , by1] = K.barRect(), t1 = Q.next + 0.3;
    K.hand('we track it here →', bx0 - 230 * U, by0 + 120 * U, Q.track, t1, { size: 40 });
    K.I('f_Generic_Record_Pennant', bx0 - 120 * U, by1 - 10 * U, 120, Q.track + 0.5, t1, { bob: 4 });
    K.T(bx0 - 150 * U, by1 + 50 * U, 'EVERY RECORD → THE FLAG CLIMBS', Q.climbs, t1, { kind: 'gold', size: 24 });
    const u = clamp((t - Q.climbs - 0.3) / 1.4);
    K.arrow([[bx0 - 30 * U, by1 - 60 * U], [bx0 - 30 * U, lerp(by1 - 60 * U, by0 + 160 * U, u)]], 1, { color: '#ffd23a', width: 8, alpha: env(t, Q.climbs + 0.3, t1, 0.2, 0.4) });
    const [px, py] = K.S([960, 540]); K.P([960, 540], 'NORTH POLE', Q.right, t1, { red: true, side: 'left' }); K.pulse(px, py, 80 * U, Q.right + 0.4, t1);
  }
}
