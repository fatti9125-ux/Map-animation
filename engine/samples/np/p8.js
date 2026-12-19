// North Pole 13:18–14:43 — the age of flight: Byrd's disputed flight (9 May 1926); the airship Norge from Svalbard (Amundsen,
// Nobile, Ellsworth) over the pole on 12 May 1926 — three flags — to Alaska; Soviet planes land at the pole (1948);
// USS Nautilus under the ice (1958); by airship, plane and submarine — but nobody has crossed the ice.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 797.8, T1 = 883.2;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'i_Route_Uncertainty_Question_Marks.png', 'i_Diary_Card_Crack.png', 'i_Norge_16_Crew.png', 'i_Pole_Glow.png',
  'i_Fog_Snow_Wind_Layer.png', 'i_Thin_Ice_Layer.png',
  's_Josephine_Ford.png', 's_Norge_Airship.png', 's_Soviet_Ski_Plane_1948.png', 's_USS_Nautilus.png', 's_Soviet_Arctic_Scientist.png', 's_Aleksandr_Kuznetsov.png',
  's_Richard_Byrd.png', 's_Roald_Amundsen.png', 's_Umberto_Nobile.png', 's_Lincoln_Ellsworth.png',
  'c_Richard_Byrd_Card.jpg', 'c_Roald_Amundsen_Card.jpg', 'c_Umberto_Nobile_Card.jpg', 'c_Lincoln_Ellsworth_Card.jpg', 'c_Aleksandr_Kuznetsov_Card.jpg', 'c_Soviet_Arctic_Scientist_Card.jpg',
  'f_United_States_48_Stars_Norge_1926.png', 'f_Norway_Norge_1926.png', 'f_Italy_Kingdom_State_Norge_1926.png', 'f_Norwegian_Flag_Drop.png', 'f_American_Flag_Drop.png',
  'f_Italian_Flag_Drop.png', 'f_Soviet_Union_1948.png'];

const US = 'f_United_States_48_Stars_Norge_1926', NO = 'f_Norway_Norge_1926', IT = 'f_Italy_Kingdom_State_Norge_1926', SU = 'f_Soviet_Union_1948';
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    walk: c("If you can't walk to the pole", 798.2), fly: c('maybe you can fly over it', 799.5), may9: c('On the 9th of May', 801.2), byrd: c('Richard Byrd', 803.7),
    flew: c('says he flew to the pole', 804.5), later: c('but later evidence', 807.1), diary: c('his own diary undermines', 808.4), two: c('Two days later, an airship', 811.4),
    lifts: c('lifts off from Svalbard', 813.8), men16: c('with 16 men on board', 815.1), leader: c('Its leader is', 816.8), amundsen: c('Roald Amundsen', 817.5),
    south: c('first to the South Pole', 820.2), pilot: c('The pilot is the Italian', 821.1), nobile: c('Umberto Nobile', 824.9), money: c('The money comes from', 826.0),
    ellsworth: c('Lincoln Ellsworth', 828.0), early: c('In the early hours of the 12th', 829.5), passes: c('passes over the North Pole', 832.4), drop: c('The crew drop three flags', 834.3),
    nor: c('Norwegian, American, and Italian', 836.7), am: c('American, and Italian', 837.4), ital: c('and Italian', 838.0), alaska: c('Two days later, they land in Alaska', 839.1),
    land: c('land in Alaska', 840.0), firstv: c('This is the first time anyone', 841.4), verified: c('verified and convincing', 844.9), nobody: c('But nobody has set foot', 847.4),
    crossed: c('nobody has crossed the ice', 849.5), y1948: c('In April, 1948, Soviet planes', 851.8), soviet: c('Soviet planes land', 853.6), step: c('The scientists step out', 856.3),
    firstp: c('They are the first people confirmed', 859.3), y58: c('10 years later, an American nuclear', 862.8), nautilus: c('USS Nautilus', 865.8), under: c('passes right under the pole', 867.0),
    dark: c('in the dark', 870.2), people: c('People have now reached the pole', 871.4), airship: c('by airship', 872.7), plane: c('by plane', 873.8), sub: c('and by submarine', 874.5),
    one: c("But one thing still hasn't been done", 876.1), crossing: c('crossing the ice itself', 879.3), surface: c('on the surface, all the way', 880.7),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.5, ...o });
  const mv = (t, x, y, w, d = 1.2) => K.mv(t, x, y, w, d);
  return {
    stages: [
      W_(T0 + 0.1, Q.two - 0.1, [1000, 450, 1150], [mv(Q.byrd, 1010, 440, 760, 1.2), mv(Q.later, 1010, 440, 600, 0.9)]),
      W_(Q.two - 0.1, Q.y1948 - 0.1, [1040, 470, 900], [mv(Q.leader, 1020, 440, 1000, 1.1), mv(Q.early, 990, 420, 760, 1.2), mv(Q.drop, 962, 405, 460, 0.8),
        mv(Q.alaska, 840, 300, 1150, 1.3), mv(Q.nobody, 900, 380, 1300, 1.2)]),
      W_(Q.y1948 - 0.1, Q.y58 - 0.1, [1030, 330, 900], [mv(Q.step, 968, 395, 460, 1.0)]),
      W_(Q.y58 - 0.1, Q.people - 0.1, [880, 330, 1250], [mv(Q.under, 960, 390, 900, 1.2)]),
      { map: null, t0: Q.people - 0.1, t1: T1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
    ],
    barShow: [[Q.passes - 0.3, Q.nobody - 0.2]],
    barSteps: [[Q.passes + 0.3, 90, '1926 · BY AIR', '#148475', 'NORGE']],
    sfx: [[Q.walk, 'ding'], [Q.fly, 'rise'], [Q.may9, 'ding'], [Q.byrd, 'slide'], [Q.flew, 'data/northpole/sfx/Map_Whoosh.wav', 0.6], [Q.later, 'pop'],
      [Q.diary + 0.6, 'data/northpole/sfx/Ice_Crack.wav', 0.5], [Q.two, 'ding'], [Q.lifts, 'rise'], [Q.men16, 'patter'], [Q.amundsen, 'slide'], [Q.nobile, 'slide'],
      [Q.ellsworth, 'slide'], [Q.early, 'ding'], [Q.passes, 'rise'], [Q.nor, 'drop'], [Q.am, 'drop'], [Q.ital + 0.3, 'drop'], [Q.alaska, 'draw'], [Q.land, 'pop'],
      [Q.verified, 'stamp'], [Q.nobody, 'pop'], [Q.crossed, 'pop'], [Q.y1948, 'ding'], [Q.soviet, 'data/northpole/sfx/Map_Whoosh.wav', 0.6], [Q.step, 'slide'], [Q.firstp, 'rise'],
      [Q.y58, 'ding'], [Q.nautilus, 'rumble'], [Q.under, 'draw'], [Q.airship, 'pop'], [Q.plane, 'pop'], [Q.sub, 'pop'], [Q.one, 'type'], [Q.crossing, 'draw']],
    shakes: [],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, meta } = K;
  const POLE = [960, 400];
  // ---------------------------------------------------------------- the age of flight: Byrd, 9 May 1926 (disputed)
  if (t < Q.two + 0.3) {
    const t1 = Q.two - 0.1, u = clamp((t - Q.flew) / 2.2);
    K.T(W / 2, 64 * U, meta.cards.Age_of_Flight || 'THE AGE OF FLIGHT', Q.walk, Q.may9, { kind: 'gold', size: 32 });
    K.hand('…fly over it?', W * 0.3, H * 0.62, Q.fly, Q.may9 + 0.6, { size: 54, color: '#ffd23a' });
    K.P('Svalbard', 'SVALBARD', Q.walk + 0.3, t1, { up: 46 });
    K.P(POLE, 'NORTH POLE', Q.walk + 0.5, t1, { red: true, side: 'left', up: -110 });
    K.date('Date_9_MAY_1926', Q.may9, t1);
    K.portrait('Richard_Byrd', Q.byrd - 0.2, t1, { y: 140, w: 220 });
    K.T(W / 2, H - 90 * U, 'THE AMERICAN RICHARD BYRD', Q.byrd, Q.later, { kind: 'white', size: 28, flag: US });
    K.RT('Byrd_Claim_1926', Q.flew, t1, { u, width: 8 });
    const [bx, by] = K.S(K.routePt('Byrd_Claim_1926', u));
    K.I('s_Josephine_Ford', bx, by + 10 * U, 70, Q.flew - 0.2, t1, { bob: 4 });
    K.T(W / 2, H - 90 * U, 'LATER EVIDENCE · HIS OWN DIARY', Q.later + 0.2, t1, { kind: 'red', size: 28 });
    K.O('Diary_Card_Crack', Q.diary + 0.5, t1, { at: [154 * U, 270 * U], w: 70, nobox: true, reveal: clamp((t - Q.diary - 0.5) / 0.4) });
    const [qx, qy] = K.S(K.routePt('Byrd_Claim_1926', 0.6));
    K.O('Route_Uncertainty_Question_Marks', Q.diary, t1, { at: [qx + 60 * U, qy + 10 * U], w: 200, nobox: true });
    K.stamp('DOUBTFUL', W * 0.7, H * 0.32, Q.diary + 0.6, t1, { size: 40 });
  }
  // ---------------------------------------------------------------- the Norge: Svalbard → pole (12 May 1926, 01:25) → Alaska
  if (t > Q.two - 0.4 && t < Q.y1948 + 0.3) {
    const t1 = Q.y1948 - 0.1, PU = 0.31;
    const u = t < Q.early ? lerp(0, 0.2, clamp((t - Q.lifts) / (Q.early - Q.lifts))) : t < Q.passes + 0.6 ? lerp(0.2, PU, clamp((t - Q.early) / (Q.passes + 0.6 - Q.early))) : lerp(PU, 1, ease(clamp((t - Q.alaska) / 1.6)));
    K.date('Date_11_MAY_1926', Q.two, Q.leader);
    K.P('Svalbard', 'SVALBARD', Q.two + 0.2, Q.alaska, { up: 46 });
    K.P(POLE, 'NORTH POLE', Q.two + 0.4, t1, { red: true, up: -120 });
    K.T(W / 2, H - 90 * U, 'AN AIRSHIP · THE NORGE', Q.two + 0.6, Q.men16, { kind: 'white', size: 28, flag: NO });
    K.RT('Norge_Svalbard_Pole_Alaska', Q.lifts, t1, { u, width: 9 });
    const [nx, ny] = K.S(K.routePt('Norge_Svalbard_Pole_Alaska', u));
    K.I('s_Norge_Airship', nx, ny - 20 * U, 70, Q.two + 0.3, t1, { bob: 4 });
    K.card('Norge_16', W / 2, H - 90 * U, Q.men16, Q.leader, { kind: 'gold', size: 30 });
    K.O('Norge_16_Crew', Q.men16 + 0.2, Q.leader, { at: [W / 2, H - 190 * U], w: 560 });
    // the three men behind it
    K.portrait('Roald_Amundsen', Q.amundsen - 0.2, Q.alaska, { y: 140, w: 210 });
    K.T(W / 2, H - 90 * U, 'LEADER · ROALD AMUNDSEN', Q.amundsen, Q.pilot, { kind: 'white', size: 28, flag: NO });
    K.T(W / 2, 64 * U, 'FIRST TO THE SOUTH POLE', Q.south, Q.early, { kind: 'gold', size: 30 });
    K.portrait('Umberto_Nobile', Q.nobile - 0.4, Q.alaska, { y: 140, w: 210, x: 270 });
    K.T(W / 2, H - 90 * U, 'PILOT · DESIGNER · UMBERTO NOBILE', Q.pilot + 0.4, Q.money, { kind: 'white', size: 28, flag: IT });
    K.portrait('Lincoln_Ellsworth', Q.ellsworth - 0.3, Q.alaska, { y: 140, w: 210, x: 496 });
    K.T(W / 2, H - 90 * U, 'THE MONEY · LINCOLN ELLSWORTH', Q.money + 0.3, Q.early, { kind: 'white', size: 28, flag: US });
    // over the pole
    K.date('Date_12_MAY_1926_0125', Q.early, Q.alaska);
    const [px, py] = K.S(POLE);
    K.O('Pole_Glow', Q.passes, Q.alaska + 0.4, { at: [px, py], w: 90, glow: '#ff6060' });
    K.pulse(px, py, 120 * U, Q.passes, Q.alaska, { color: '#ffd23a' });
    K.T(W / 2, H - 90 * U, 'OVER THE NORTH POLE', Q.passes + 0.3, Q.drop, { kind: 'gold', size: 30 });
    [['f_Norwegian_Flag_Drop', Q.nor, -70], ['f_American_Flag_Drop', Q.am, 0], ['f_Italian_Flag_Drop', Q.ital + 0.3, 70]].forEach(([img, tt, dx]) =>
      K.G(img, px + dx * U, py + 70 * U - (1 - ease(clamp((t - tt) / 0.5))) * 120 * U, 66, tt, Q.alaska + 0.4, {}));
    K.T(W / 2, H - 90 * U, 'THREE FLAGS DROPPED ON THE ICE', Q.drop + 0.2, Q.alaska, { kind: 'white', size: 28 });
    // → Alaska
    K.date('Date_14_MAY_1926', Q.alaska, t1);
    K.P('Teller Alaska', 'TELLER · ALASKA', Q.land, t1, { side: 'left', up: 46 });
    K.T(W / 2, H - 90 * U, 'THE FIRST VERIFIED ARRIVAL · BY AIR', Q.firstv + 0.3, Q.nobody, { kind: 'gold', size: 30 });
    K.stamp('VERIFIED', W * 0.6, H * 0.24, Q.verified, Q.nobody + 0.3, { size: 46, color: '#7fe0a0' });
    K.T(W / 2, H - 150 * U, 'NOBODY HAS SET FOOT THERE', Q.nobody + 0.2, t1, { kind: 'red', size: 28 });
    K.T(W / 2, H - 80 * U, 'NOBODY HAS CROSSED THE ICE', Q.crossed + 0.2, t1, { kind: 'red', size: 28 });
  }
  // ---------------------------------------------------------------- April 1948: Soviet planes land; the first people to stand at the pole
  if (t > Q.y1948 - 0.4 && t < Q.y58 + 0.3) {
    const t1 = Q.y58 - 0.1, u = clamp((t - Q.soviet) / 2.0), [px, py] = K.S(POLE);
    K.date('Date_23_APRIL_1948', Q.y1948, t1);
    K.T(W / 2, H - 90 * U, 'SOVIET PLANES LAND ON THE ICE', Q.y1948 + 0.5, Q.step, { kind: 'white', size: 28, flag: SU });
    K.P(POLE, 'NORTH POLE', Q.y1948 + 0.3, t1, { red: true, side: 'left', up: -110 });
    K.RT('Soviet_Air_Landing_1948', Q.soviet - 0.3, t1, { u, width: 8 });
    const [sx, sy] = K.S(K.routePt('Soviet_Air_Landing_1948', u));
    K.I('s_Soviet_Ski_Plane_1948', sx + 30 * U, sy + 20 * U, 90, Q.y1948 + 0.4, t1, { bob: u < 1 ? 3 : 0 });
    K.portrait('Aleksandr_Kuznetsov', Q.step - 0.2, t1, { y: 140, w: 210 });
    K.portrait('Soviet_Arctic_Scientist', Q.step + 0.3, t1, { y: 140, w: 210, x: 270 });
    K.I('s_Soviet_Arctic_Scientist', px - 120 * U, py + 150 * U, 170, Q.step + 0.4, t1, { slide: -80 });
    K.I('s_Aleksandr_Kuznetsov', px - 270 * U, py + 150 * U, 150, Q.step + 0.7, t1, { slide: -80 });
    K.flag(SU, px + 70 * U, py - 80 * U, 40, Q.step + 0.8, t1);
    K.T(W / 2, H - 90 * U, 'SCIENTISTS STAND ON THE SPOT', Q.step + 0.3, Q.firstp, { kind: 'white', size: 28 });
    K.T(W / 2, H - 90 * U, 'THE FIRST PEOPLE CONFIRMED AT THE POLE', Q.firstp + 0.2, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- 1958: USS Nautilus under the pole, in the dark
  if (t > Q.y58 - 0.4 && t < Q.people + 0.3) {
    const t1 = Q.people - 0.1, u = clamp((t - Q.nautilus + 0.4) / (t1 - Q.nautilus)), [px, py] = K.S(POLE);
    K.date('Date_3_AUGUST_1958', Q.y58, t1);
    K.dim(env(t, Q.under, t1, 0.6, 0.3) * 0.5, '2,8,18');
    K.P(POLE, 'NORTH POLE', Q.y58 + 0.3, t1, { red: true, up: -60 });
    K.RT('Nautilus_Submerged_1958', Q.nautilus - 0.4, t1, { u, width: 8, dash: [14, 10] });
    const [nx, ny] = K.S(K.routePt('Nautilus_Submerged_1958', u));
    K.I('s_USS_Nautilus', nx, ny + 22 * U, 56, Q.y58 + 0.5, t1, { bob: 2 });
    K.T(W / 2, H - 90 * U, 'AN AMERICAN NUCLEAR SUBMARINE', Q.y58 + 0.5, Q.nautilus, { kind: 'white', size: 28, flag: US });
    K.card('Nautilus', W / 2, H - 90 * U, Q.nautilus, Q.under, { kind: 'gold', size: 30, flag: US });
    K.T(W / 2, H - 90 * U, 'UNDER THE POLE · BENEATH THE ICE', Q.under + 0.2, t1, { kind: 'blue', size: 28 });
    K.pulse(px, py, 100 * U, Q.under + 0.8, t1, { color: '#8fe3ff' });
    K.hand('in the dark', W * 0.7, H * 0.3, Q.dark, t1, { size: 50, color: '#bfefff' });
  }
  // ---------------------------------------------------------------- by airship, by plane, by submarine … but not across the ice
  if (t > Q.people - 0.4) {
    const t1 = T1 + 0.3, aD = env(t, Q.one, t1, 0.4, 0.4);
    K.full('bg_Arctic_Pressure_Ridges', Q.people - 0.1, t1, { blur: 12, bright: 0.36, push: 0.012 });
    K.T(W / 2, 64 * U, 'THE POLE IS REACHED…', Q.people + 0.1, Q.one, { kind: 'gold', size: 32 });
    const items = [['s_Norge_Airship', 'BY AIRSHIP', Q.airship, 0.2, 120, NO], ['s_Soviet_Ski_Plane_1948', 'BY PLANE', Q.plane, 0.5, 170, SU], ['s_USS_Nautilus', 'BY SUBMARINE', Q.sub, 0.8, 110, US]];
    items.forEach(([img, lab, tt, fx, h, fl]) => { K.I(img, W * fx, 520 * U, h, tt - 0.3, t1, { slide: 120, bob: 3, alpha: 1 - aD * 0.45 }); K.T(W * fx, 620 * U, lab, tt, t1, { kind: 'white', size: 28, flag: fl }); });
    K.T(W / 2, 64 * U, 'ONE THING STILL NOT DONE', Q.one + 0.1, t1, { kind: 'red', size: 32 });
    K.hand('without any doubt?', W / 2, 720 * U, Q.one + 1.4, t1, { size: 44, color: '#ffe6a8' });
    K.big('ACROSS THE ICE · ON THE SURFACE', 800, Q.crossing, t1, { size: 54, color: '#ffd23a' });
    K.hand('all the way to the pole', W / 2, 900 * U, Q.surface + 0.3, t1, { size: 44, color: '#ffe6a8' });
  }
}
