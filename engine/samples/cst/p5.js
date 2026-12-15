// Part 5 (10:05–11:34; p4 owns the sentence before "The next threat"): the Bulgars (Krum: 811 kills the emperor, the skull-cup legend, 813 at the
// walls, the ditch, siege engines, dies April 814) → the Rus (Kiev and the rivers, 860 ~200 ships in the Bosporus, 941 Igor,
// Greek fire) → five sieges, five failures → "cannot be taken" → the next army comes from the west, and it is Christian → 1071.
import { clamp, lerp, ease } from '../../src/atlas.js';

export const T0 = 600.6, T1 = 693.8;
export const PLATES = ['01', '07', '02'];
export const IMG = ['g_Bulgars', 'g_Bulgars_Map_Badge', 'g_Bulgars_Symbolic_Standard', 'g_Bulgars_Route_Arrow', 'card_Krum', 'p_Krum', 'card_Nikephoros_I',
  'p_Nikephoros_I', 'g_811', 'g_813', 'g_814_April', 'g_Siege_01', 'g_Siege_02', 'g_Siege_03', 'g_Siege_04', 'g_Siege_05', 'g_Krum_Legend_Cup', 'g_Legend_Question_Marker',
  'Bulgar_Cavalry', 'Medieval_Stone_Thrower', 'Byzantine_Defender', 'g_The_Rus', 'g_Rus_Map_Badge', 'g_Rus_Symbolic_Standard', 'g_Rus_Route_Arrow', 'card_Igor_of_Kiev',
  'p_Igor_of_Kiev', 'g_860', 'g_941', 'g_860_and_941', 'g_Rus_Fleet_860_Claim', 'g_Rus_Fleet_941_Claim', 'Rus_Longship', 'Rus_Raider', 'Byzantine_Dromon',
  'g_Fire_On_Water', 'g_Fire_Plume', 'g_Sinking_Ship_Wake', 'g_Black_Sea', 'g_Constantinople', 'g_The_Walls_Hold', 'g_Europe', 'g_Crusaders_Symbolic_Standard',
  'g_Crusaders_Map_Badge', 'g_Arrow_Shatter_Burst', 'g_Walls_Lit', 'g_Sea_Lit', 'g_Chain_Lit', 'g_Smoke_Puff',
  'g_Golden_Horn', 'g_Bosporus', 'bg_Theodosian_Walls.jpg'];

const CPL = [28.98, 41.01];
let Q = {};

export function setup(K) {
  const c = (p, a) => K.cue(p, a), e = (p, a) => K.cueEnd(p, a);
  Q = {
    north: c('The next threat comes from the north', 604),
    bulgars: c('The Bulgars, who helped', 606), y718: c('in 718, are now', 607), rivals: c('now its rivals', 608),
    y811: c('In 811, the Bulgar', 611), krum: c('Krum destroys', 612), army: c('a Byzantine army and kills', 613), kills: c('kills the emperor himself', 614),
    legend: c('Legend says Krum', 617), skull: c('skull into a drinking', 618), cup: c('drinking cup', 619),
    y813: c('In 813, Krum', 621), marches: c('marches to the walls', 622), looks: c('He looks at them', 625), ditch: c('He orders a ditch', 626), dug: c('ditch dug', 626),
    noatt: c('does not attack', 628), prep: c('starts preparing a real siege', 630), engines: c('siege engines and', 632), hugeArmy: c('a huge army', 633),
    y814: c('in April 814', 634), before: c('before the attack begins', 636), dies: c('Krum dies suddenly', 638),
    rus: c('Then come the Rus', 639), viking: c('Viking traders', 640), raiders: c('raiders who have settled', 641), rivers: c('rivers of what is now', 643),
    ukraine: c('Ukraine and Russia', 644),
    y860: c('In 860, about', 646), ships200: c('200 Rus ships', 647), appear: c('appear in the Bosporus', 649), warning: c('without warning', 650),
    burn: c('They burn the suburbs', 651), touch: c('cannot touch the walls', 653), walls: c('the walls. In 941', 654),
    y941: c('In 941, Prince', 655), igor: c('Prince Igor of Kiev', 656), larger: c('much larger fleet', 658),
    claim: c('Some sources claim', 659), believable: c('A more believable source', 662), says1000: c('says 1 ,000', 663),
    gfire: c('The Byzantines meet them with Greek fire', 665), greek: c('Greek fire. Rus', 666), jump: c('warriors jump into the sea', 668), flames: c('escape the flames', 669),
    sink: c('Some sink under', 670), armor: c('weight of their armor', 671),
    five: c('Five sieges', 673), failures: c('Five failures', 674), y1000: c('By the year', 675), reput: c('has a reputation', 676),
    cannot: c('Constantinople cannot be taken', 678), taken: c('be taken', 679),
    nextArmy: c('But the next army', 681), east: c('from the east or the north', 682), northX: c('or the north', 683), west: c('It comes from the west', 685),
    christian: c('it is Christian', 687), back: c('To understand how that happens', 688), y1071: c('year 1071', 690),
  };
  void e;
  const moves = [
    { t0: Q.north, t1: Q.north + 2.0, to: [28.2, 43.4, 13.5] },
    { t0: Q.legend + 0.1, t1: Q.legend + 0.2, to: [28.6, 42.6, 11], cut: true },
    { t0: Q.marches + 0.6, t1: Q.marches + 2.4, to: [28.5, 42.0, 6.5] },
    { t0: Q.rus - 0.62, t1: Q.rus - 0.55, to: [31.5, 47.6, 20], cut: true },
    { t0: Q.y860 + 0.2, t1: Q.y860 + 2.0, to: [29.2, 44.4, 20] },
    { t0: Q.y941 - 0.55, t1: Q.y941 - 0.48, to: [31.0, 46.6, 40], cut: true },
    { t0: Q.gfire - 1.3, t1: Q.gfire + 0.5, to: [29.2, 41.42, 1.9] },
    { t0: Q.jump, t1: Q.jump + 2.4, to: [29.18, 41.45, 1.55] },
    { t0: Q.nextArmy - 0.5, t1: Q.nextArmy - 0.43, to: [22.0, 43.0, 40], cut: true },
    { t0: Q.back + 0.3, t1: Q.back + 2.6, to: [33.5, 40.0, 22] },
  ];
  const cityMoves = [
    { t0: Q.looks - 0.4, t1: Q.looks - 0.3, to: [904, 545, 0.94] },
    { t0: Q.prep, t1: Q.prep + 1.6, to: [860, 560, 0.9] },
    { t0: Q.burn - 0.5, t1: Q.burn - 0.4, to: [1180, 520, 0.84] },
    { t0: Q.touch, t1: Q.touch + 1.4, to: [960, 545, 0.985] },
  ];
  const sfx = [[Q.north + 0.3, 'draw'], [Q.bulgars, 'pop'], [Q.bulgars + 0.2, 'draw'], [Q.y718, 'pop'], [Q.rivals, 'stamp'],
    [Q.y811, 'slide'], [Q.krum, 'slide'], [Q.army, 'rumble'], [Q.kills, 'stamp'], [Q.legend - 0.3, 'wipe'], [Q.skull, 'pop'], [Q.cup, 'pop'], [Q.y813, 'slide'],
    [Q.marches, 'draw'], [Q.looks - 0.4, 'wipe'], [Q.looks + 0.3, 'draw'], [Q.ditch, 'draw'], [Q.noatt, 'stamp'], [Q.engines, 'pop'], [Q.engines + 0.4, 'pop'],
    [Q.hugeArmy, 'pop'], [Q.y814, 'slide'], [Q.dies, 'stamp'], [Q.rus - 0.1, 'wipe'], [Q.rus + 0.3, 'pop'], [Q.viking, 'pop'], [Q.rivers, 'draw'], [Q.y860, 'slide'],
    [Q.ships200, 'draw'], [Q.ships200 + 0.6, 'pop'], [Q.burn - 0.4, 'wipe'], [Q.burn, 'draw'], [Q.burn + 0.4, 'rumble'], [Q.touch, 'ding'], [Q.y941 - 0.1, 'wipe'],
    [Q.igor, 'slide'], [Q.larger, 'draw'], [Q.claim, 'pop'], [Q.believable, 'stamp'], [Q.gfire - 0.3, 'wipe'], [Q.greek, 'rumble'], [Q.jump, 'pop'], [Q.sink, 'pop'],
    [Q.five, 'stamp'], [Q.failures, 'stamp'], [Q.y1000, 'pop'], [Q.cannot, 'ding'], [Q.nextArmy - 0.2, 'wipe'], [Q.east, 'draw'], [Q.east + 0.8, 'bonk'], [Q.northX + 0.3, 'bonk'],
    [Q.west, 'draw'], [Q.christian, 'stamp'], [Q.y1071, 'slide']];
  return { moves, cityMoves, sfx, shakes: [[Q.army, Q.army + 1.2, 6], [Q.greek, Q.greek + 1.4, 5]] };
}

/** a point along a city-schematic layer (1920 frame), u = 0..1 */
const cityPt = (K, layer, u) => { const L = K.CITY[layer].find((e) => e.pts && e.pts.length && !/^#(12|21)/.test(e.stroke || '')) || K.CITY[layer][0]; const n = Math.round(clamp(u) * 120); return L.pts[n]; };
/** a pack graphic drawn rotated (route-arrow graphics) */
const Grot = (K, img, x, y, w, ang, t0, t1) => { img = K.im[img]; if (!img) return; const a = K.ea(t0, t1, 0.25, 0.4); if (a <= 0) return; const { ctx, U } = K;
  const ww = w * U, hh = ww * img.height / img.width, u = clamp((K.t - t0) / 0.6);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.rect(-ww / 2, -hh, ww * ease(u), hh * 2); ctx.clip();
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 * U; ctx.drawImage(img, -ww / 2, -hh / 2, ww, hh); ctx.restore(); };
/** red X strike over a point */
const strike = (K, x, y, r, t0, t1) => { const a = K.ea(t0, t1, 0.1, 0.4); if (a <= 0) return; const { ctx, U } = K, u = clamp((K.t - t0) / 0.35);
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(18,28,35,0.85)'; ctx.lineWidth = 16 * U;
  const seg = (x0, y0, x1, y1, v) => { if (v <= 0) return; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, v), lerp(y0, y1, v)); ctx.stroke(); };
  [[16, '#ff6f5e'], [9, '#ff6f5e']].forEach(([lw, col], k) => { ctx.lineWidth = (k ? lw : lw + 7) * U; ctx.strokeStyle = k ? col : 'rgba(18,28,35,0.85)';
    seg(x - r, y - r, x + r, y + r, clamp(u * 2)); seg(x + r, y - r, x - r, y + r, clamp(u * 2 - 1)); });
  ctx.restore(); };

export function draw(K, t) {
  const { ctx, W, H, U, C, ea } = K;
  const S = K.S, CS = K.CS;
  let cin = 0, mini = 1;
  // ---------------------------------------------------------------- 605–617: the Bulgars, Krum kills the emperor (811)
  if (t > Q.north - 0.2 && t < Q.legend + 0.2) {
    const end = Q.legend - 0.25;
    const dan = [26.0, 44.13];
    K.P(CPL, 'CONSTANTINOPLE', Q.north + 1.0, end, { star: true, side: 'right', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 36, Q.north + 1.1, end); }
    // from the north: the Bulgar arrow graphic, the standard, badge and label at the Danube
    { const [x, y] = S([27.4, 42.7]); Grot(K, 'g_Bulgars_Route_Arrow', x, y, 280, 1.1, Q.north + 0.3, end); }
    { const [x, y] = S(dan); K.flag('g_Bulgars_Symbolic_Standard', x + 14 * U, y - 50 * U, 42, Q.bulgars, end);
      K.G('g_Bulgars_Map_Badge', x + 150 * U, y - 40 * U, 160, Q.bulgars + 0.2, end);
      K.A('Bulgar_Cavalry', x - 40 * U, y + 120 * U, 82, 4, Q.bulgars + 0.6, end, { march: 1, gap: 0.42, flip: false }); }
    // 718: they helped save the city -> now rivals
    { const [x, y] = S([31.6, 42.6]); K.T(x, y, '718 · THEY SAVED THE CITY', Q.y718, Q.rivals - 0.1, { kind: 'gold', size: 22, align: 'left' });
      K.T(x, y, 'NOW ITS RIVALS', Q.rivals, Q.y811 + 0.4, { kind: 'red', size: 26, align: 'left' }); }
    // 811: Krum destroys a Byzantine army and kills the emperor
    K.date('g_811', Q.y811, end);
    K.card('card_Krum', Q.krum, end, { w: 270, y: 180 });
    { const [x, y] = S([27.1, 42.5]); K.A('Byzantine_Defender', x, y, 76, 5, Q.army, end, { flip: false, gap: 0.42 });
      K.burst('g_Smoke_Puff', x, y - 40 * U, 220, Q.army + 0.4, 1.4); K.burst('g_Arrow_Shatter_Burst', x, y - 30 * U, 160, Q.army + 0.6, 0.9);
      strike(K, x, y - 30 * U, 40, Q.army + 0.8, end); K.T(x, y + 44 * U, 'ARMY DESTROYED', Q.army + 0.7, end, { kind: 'red', size: 22 }); }
    K.card('card_Nikephoros_I', Q.kills - 0.4, end, { w: 270, y: 180, x: 60 * U });
    K.T(60 * U + 135 * U, 530 * U, 'EMPEROR KILLED', Q.kills, end, { kind: 'red', size: 26 });
    cin = 0;
  }
  // ---------------------------------------------------------------- 617.5–622: the legend of the skull cup
  if (t > Q.legend - 0.6 && t < Q.y813 + 0.6) {
    const end = Q.y813 + 0.2;
    const fa = ea(Q.legend - 0.5, end, 0.45, 0.4);
    K.full('bg_Theodosian_Walls.jpg', Q.legend - 0.5, end, { blur: 14, bright: 0.38, fi: 0.45, fo: 0.4 });
    if (fa > 0) {
      K.T(W / 2, 150 * U, 'LEGEND SAYS…', Q.legend, end, { kind: 'gold', size: 34 });
      K.D('p_Krum', W / 2 - 430 * U, 520 * U, 120, 'KRUM', Q.legend + 0.3, end);
      K.D('p_Nikephoros_I', W / 2 + 430 * U, 520 * U, 120, 'NIKEPHOROS I', Q.skull - 0.2, end);
      K.G('g_Krum_Legend_Cup', W / 2, 540 * U, 300, Q.cup - 0.4, end, { nobox: false });
      K.G('g_Legend_Question_Marker', W / 2 + 205 * U, 360 * U, 100, Q.cup + 0.4, end);
      K.T(W / 2, 830 * U, 'THE EMPEROR’S SKULL AS A DRINKING CUP?', Q.cup, end, { kind: 'white', size: 28 });
    }
    cin = Math.max(cin, fa);
  }
  // ---------------------------------------------------------------- 622–626: 813, Krum marches to the walls (map)
  if (t > Q.y813 - 0.4 && t < Q.looks + 0.5) {
    const end = Q.looks;
    K.date('g_813', Q.y813, Q.looks + 0.4);
    K.siege(4, Q.y813 + 0.5, Q.looks + 0.4);
    K.P(CPL, 'CONSTANTINOPLE', Q.y813 + 0.2, end, { star: true, side: 'right', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 34, Q.y813 + 0.3, end); }
    K.RT('07_813_Krum_Approach', Q.marches - 0.3, end, { dur: 2.2, width: 12 });
    const u = clamp((t - Q.marches + 0.3) / 2.2);
    K.ride('Bulgar_Cavalry', '07_813_Krum_Approach', u, 78, Q.marches - 0.2, end, { dy: -8, bob: 3 });
    { const [x, y] = S([26.0, 44.13]); K.flag('g_Bulgars_Symbolic_Standard', x + 14 * U, y - 50 * U, 40, Q.y813 + 0.3, end); K.G('g_Bulgars', x - 150 * U, y + 60 * U, 220, Q.y813 + 0.4, Q.marches + 0.6); }
    { const [x, y] = S(K.routePt('07_813_Krum_Approach', Math.min(0.78, Math.max(0.15, u)))); K.D('p_Krum', x + 110 * U, y - 60 * U, 56, '', Q.marches, end); }
  }
  // ---------------------------------------------------------------- 626–640: Krum at the land walls (city schematic)
  const kA = ea(Q.looks - 0.4, Q.rus, 0.4, 0.5);
  if (kA > 0) {
    K.cityBase(kA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => kA * ea(t0, t1, fi, fo);
    K.CL('Historic_City_Triangle_Gold', 1, kA, { fa: 0.4 });
    K.CL('Land_Walls_Glow', 1, kA, { glow: '#f0c273' });
    { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 230, Q.looks - 0.4, Q.y814 - 0.1, { alpha: kA }); }
    K.CL('Krum_Outside_Western_Walls_813', clamp((t - Q.looks - 0.2) / 1.2), q(Q.looks, Q.rus, 0.1, 0.4));
    { const [x, y] = CS(110, 250); K.D('p_Krum', x, y, 58, 'KRUM', Q.looks + 0.2, Q.rus); }
    { const [x, y] = CS(255, 250); K.flag('g_Bulgars_Symbolic_Standard', x, y - 40 * U, 40, Q.looks + 0.4, Q.rus); }
    // the ditch
    K.CL('Siege_Ditch_Mark', clamp((t - Q.ditch) / 1.4), q(Q.ditch, Q.rus, 0.1, 0.4));
    { const [x, y] = CS(150, 560); K.T(x, y, 'A DITCH', Q.dug, Q.noatt + 1.4, { kind: 'gold', size: 24 }); }
    // he does not attack
    K.T(W / 2 + 150 * U, 960 * U, 'HE DOES NOT ATTACK', Q.noatt, Q.prep + 0.6, { kind: 'red', size: 30 });
    K.G('g_Walls_Lit', W - 205 * U, 118 * U, 108, Q.noatt + 0.3, Q.rus, { alpha: kA });
    // a real siege: siege engines and a huge army
    K.T(W / 2 + 150 * U, 960 * U, 'PREPARING A REAL SIEGE', Q.prep + 0.6, Q.before, { kind: 'gold', size: 28 });
    { const [x, y] = CS(95, 560); K.I('Medieval_Stone_Thrower', x, y, 112, Q.engines, Q.dies + 0.4); }
    { const [x, y] = CS(110, 770); K.I('Medieval_Stone_Thrower', x, y, 104, Q.engines + 0.4, Q.dies + 0.4); }
    { const [x, y] = CS(560, 160); K.A('Bulgar_Cavalry', x, y, 80, 6, Q.hugeArmy, Q.dies + 0.6, { march: 1, gap: 0.4, flip: true }); }
    // April 814: Krum dies
    K.date('g_814_April', Q.y814, Q.rus);
    K.T(W / 2 + 150 * U, 960 * U, 'BEFORE THE ATTACK BEGINS…', Q.before, Q.dies, { kind: 'white', size: 26 });
    { const [x, y] = CS(110, 250); strike(K, x, y, 38, Q.dies, Q.rus); }
    K.T(W / 2 + 150 * U, 960 * U, 'KRUM DIES SUDDENLY', Q.dies, Q.rus, { kind: 'red', size: 30 });
    { const [x, y] = CS(110, 250); K.burst('g_Smoke_Puff', x, y, 180, Q.dies + 0.1, 1.2); }
    K.G('g_The_Walls_Hold', W / 2 + 150 * U, 860 * U, 400, Q.dies + 0.5, Q.rus);
    K.siege(4, Q.looks - 0.4, Q.rus);
    cin = Math.max(cin, kA); mini = Math.min(mini, 1 - kA);
  }
  // ---------------------------------------------------------------- 640–651: the Rus, from Kiev down the rivers; 860
  if (t > Q.rus - 0.3 && t < Q.burn) {
    const end = Q.burn - 0.3;
    const kiev = [30.52, 50.45], dn = [31.89, 46.49];
    K.P(kiev, 'KIEV', Q.rus + 0.2, Q.y860 + 0.1, { side: 'right', size: 22 });
    { const [x, y] = S(kiev); K.flag('g_Rus_Symbolic_Standard', x - 62 * U, y - 52 * U, 42, Q.rus + 0.3, Q.y860 + 0.1);
      K.G('g_The_Rus', x - 260 * U, y + 30 * U, 230, Q.rus + 0.4, Q.y860 + 0.1); K.G('g_Rus_Map_Badge', x + 170 * U, y + 90 * U, 150, Q.rus + 0.6, Q.y860 + 0.1);
      K.A('Rus_Raider', x - 230 * U, y + 200 * U, 70, 4, Q.viking, Q.y860 + 1.8, { gap: 0.42 }); }
    K.T(W / 2 + 260 * U, 990 * U, 'VIKING TRADERS AND RAIDERS', Q.viking + 0.2, Q.rivers - 0.2, { kind: 'gold', size: 28 });
    // the rivers
    const r860 = K.meta.routes['07_Rus_Voyage_860'].pts[0], riv = r860.filter((p) => p[1] > 46.4);
    K.glow(riv, ea(Q.rivers, Q.y860 + 1.8, 0.4, 0.5) * 0.9, { color: '#9ed2e5', width: 9 });
    K.P(dn, 'DNIEPER', Q.rivers + 0.3, Q.y860 + 1.8, { side: 'left', size: 20 });
    K.P([33.49, 44.62], 'CHERSON', Q.ukraine - 0.2, Q.y860 + 1.8, { side: 'right', size: 20 });
    K.T(W / 2 + 260 * U, 990 * U, 'UKRAINE · RUSSIA TODAY', Q.ukraine, Q.y860 - 0.1, { kind: 'white', size: 26 });
    { const [x, y] = S([35.6, 49.3]); Grot(K, 'g_Rus_Route_Arrow', x, y, 240, 1.5, Q.rivers + 0.4, Q.y860 + 1.8); }
    // 860: about 200 ships, without warning
    K.date('g_860', Q.y860 + 0.15, end);
    K.siege(5, Q.y860 + 0.4, end);
    K.RT('07_Rus_Voyage_860', Q.ships200 - 0.2, end, { dur: 2.4, width: 12 });
    [0, 0.12, 0.24].forEach((d, i) => K.ride('Rus_Longship', '07_Rus_Voyage_860', 0.08 + 0.8 * clamp((t - Q.ships200 - d * 3) / 2.8), 54 - i * 6, Q.ships200 + d, end, { dy: -6 }));
    { const [x, y] = S([33.46, 43.1]); K.G('g_Black_Sea', x + 60 * U, y, 230, Q.ships200 - 0.5, end); }
    K.G('g_Rus_Fleet_860_Claim', W - 330 * U, 960 * U, 460, Q.ships200 + 0.4, end);
    K.P(CPL, 'CONSTANTINOPLE', Q.y860 + 1.7, end, { star: true, side: 'left', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 34, Q.y860 + 1.8, end); }
    { const [x, y] = S([29.06, 41.15]); K.T(x + 40 * U, y - 70 * U, 'WITHOUT WARNING', Q.warning, end, { kind: 'red', size: 24, align: 'left' }); }
  }
  // ---------------------------------------------------------------- 652–656: they burn the suburbs, cannot touch the walls (city)
  const rA = ea(Q.burn - 0.5, Q.y941, 0.4, 0.4);
  if (rA > 0) {
    K.cityBase(rA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => rA * ea(t0, t1, fi, fo);
    K.CL('Historic_City_Triangle_Gold', 1, rA, { fa: 0.4 });
    K.CL('Rus_Fleet_From_Bosporus', clamp((t - Q.burn + 0.4) / 1.4), q(Q.burn - 0.4, Q.y941, 0.1, 0.4));
    { const [x, y] = CS(1740, 330); K.G('g_Bosporus', x, y, 230, Q.burn - 0.4, Q.y941, { alpha: rA }); }
    [[0.25, 0], [0.55, 1], [0.85, 2]].forEach(([u, i]) => { const [fx, fy] = cityPt(K, 'Rus_Fleet_From_Bosporus', clamp((t - Q.burn + 0.4) / 1.4) * u / 0.85); const [x, y] = CS(fx + 20, fy + 10);
      K.I('Rus_Longship', x, y, 58, Q.burn - 0.2 + i * 0.25, Q.y941, { bob: 3, alpha: rA }); });
    // the suburbs burn (outside the walls: Galata side and the far shore)
    [[1240, 300, 0], [1350, 170, 0.4], [1830, 420, 0.8], [1820, 700, 1.2]].forEach(([fx, fy, d]) => { const [x, y] = CS(fx, fy);
      K.I('g_Fire_On_Water', x, y + 16 * U, 70, Q.burn + 0.3 + d, Q.y941, { alpha: rA, pop: true }); K.burst('g_Smoke_Puff', x, y - 30 * U, 120, Q.burn + 0.4 + d, 1.6); });
    { const [x, y] = CS(1150, 120); K.T(x, y, 'SUBURBS BURN', Q.burn + 0.4, Q.y941, { kind: 'red', size: 26 }); }
    K.CL('Land_Walls_Glow', 1, q(Q.touch, Q.y941, 0.3, 0.4), { glow: '#f0c273' });
    K.CL('Sea_Walls_Golden_Horn', 1, q(Q.touch + 0.2, Q.y941, 0.3, 0.4), { glow: '#f0c273' });
    K.CL('Sea_Walls_Marmara', 1, q(Q.touch + 0.4, Q.y941, 0.3, 0.4), { glow: '#f0c273' });
    K.G('g_The_Walls_Hold', W / 2 - 160 * U, 960 * U, 420, Q.touch + 0.4, Q.y941);
    K.siege(5, Q.burn - 0.5, Q.y941);
    cin = Math.max(cin, rA); mini = Math.min(mini, 1 - rA);
  }
  // ---------------------------------------------------------------- 656–666: 941, Prince Igor's much larger fleet; claims
  if (t > Q.y941 - 0.3 && t < Q.gfire) {
    const end = Q.gfire - 0.3;
    const kiev = [30.52, 50.45];
    K.date('g_941', Q.y941 + 0.1, end);
    K.siege(5, Q.y941, end);
    const kEnd = Q.gfire - 1.25;
    K.P(kiev, 'KIEV', Q.y941 + 0.2, kEnd, { side: 'right', size: 22 });
    { const [x, y] = S(kiev); K.flag('g_Rus_Symbolic_Standard', x - 62 * U, y - 52 * U, 42, Q.y941 + 0.3, kEnd); K.D('p_Igor_of_Kiev', x - 170 * U, y + 30 * U, 60, '', Q.igor, kEnd); }
    K.card('card_Igor_of_Kiev', Q.igor + 0.1, end, { w: 270, y: 180 });
    K.RT('07_Rus_Voyage_941', Q.larger - 0.3, end, { dur: 2.2, width: 13 });
    [0, 0.08, 0.16, 0.24, 0.32].forEach((d, i) => K.ride('Rus_Longship', '07_Rus_Voyage_941', 0.08 + 0.7 * clamp((t - Q.larger - d * 3) / 3.2), 56 - i * 4, Q.larger + d * 2, end, { dy: -6, dx: (i % 2 ? 36 : -36) }));
    K.P(CPL, 'CONSTANTINOPLE', Q.y941 + 0.6, end, { star: true, side: 'left', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 34, Q.y941 + 0.7, end); }
    { const [x, y] = S([33.46, 43.1]); K.G('g_Black_Sea', x + 60 * U, y, 230, Q.y941 + 0.4, end); }
    // 10,000 ships? -> 1,000
    K.T(W / 2 + 260 * U, 960 * U, 'SOME SOURCES: 10,000 SHIPS', Q.claim, end, { kind: 'red', size: 26 });
    { const [x, y] = [W / 2 + 260 * U, 960 * U]; strike(K, x, y, 26, Q.believable, end); }
    K.G('g_Rus_Fleet_941_Claim', W - 330 * U, 690 * U, 460, Q.believable + 0.2, end);
  }
  // ---------------------------------------------------------------- 666–674: Greek fire at the mouth of the Bosporus (close-up)
  if (t > Q.gfire - 0.5 && t < Q.five + 0.4) {
    const end = Q.five;
    K.date('g_860_and_941', Q.gfire - 0.2, end);
    K.T(W / 2, 170 * U, 'GREEK FIRE', Q.greek, end, { kind: 'gold', size: 34 });
    // Byzantine dromons (left) spray fire at the Rus longships (right)
    const D = [[29.0, 41.5], [28.98, 41.33]], R = [[29.4, 41.55], [29.47, 41.42], [29.36, 41.3]];
    D.forEach((p, i) => { const [x, y] = S(p); K.I('Byzantine_Dromon', x, y, 150, Q.gfire + i * 0.3, end, { bob: 5 }); K.flag(K.labarum, x - 40 * U, y - 190 * U, 30, Q.gfire + 0.2 + i * 0.3, end); });
    R.forEach((p, i) => { const [x, y] = S(p); const burn = Q.greek + 0.5 + i * 0.6, sinkT = Q.sink + i * 0.3;
      const sk = clamp((t - sinkT) / 1.6), aa = 1 - sk * 0.85;
      ctx.save(); ctx.translate(0, sk * 30 * U); K.I('Rus_Longship', x, y, 130, Q.gfire + 0.3 + i * 0.25, end, { flip: true, bob: 5, alpha: aa }); ctx.restore();
      K.I('g_Fire_On_Water', x, y + 14 * U, 120, burn, end, { pop: true });
      K.G('g_Sinking_Ship_Wake', x, y + 30 * U, 170, sinkT + 0.2, end, { nobox: true }); });
    // the fire jets
    D.forEach((p, i) => { const [x, y] = S(p), [tx, ty] = S(R[i]); const u = clamp((t - Q.greek - 0.2 - i * 0.5) / 0.6); if (u <= 0) return; const a = ea(Q.greek + i * 0.5, end, 0.1, 0.5);
      const img = K.im.g_Fire_Plume; if (!img) return; const ang = Math.atan2(ty - y, tx - x), L = Math.hypot(tx - x, ty - y) * 0.7 * ease(u), hh = L * img.height / img.width;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x + 60 * U, y - 70 * U); ctx.rotate(ang); ctx.drawImage(img, 0, -hh / 2, L, hh); ctx.restore(); });
    { const [x, y] = S([29.65, 41.62]); K.D('p_Igor_of_Kiev', x, y, 54, 'IGOR', Q.gfire + 0.6, end); K.flag('g_Rus_Symbolic_Standard', x + 110 * U, y - 10 * U, 34, Q.gfire + 0.5, end); }
    K.T(W / 2, 960 * U, 'WARRIORS JUMP INTO THE SEA', Q.jump, Q.sink, { kind: 'white', size: 26 });
    K.T(W / 2, 960 * U, 'SUNK BY THE WEIGHT OF THEIR ARMOUR', Q.sink, end, { kind: 'red', size: 26 });
    { const [x, y] = S([29.66, 41.36]); [0, 0.5, 0.9].forEach((d, i) => K.I('Rus_Raider', x + (i - 1) * 80 * U, y + 40 * U, 72, Q.jump + d, Q.sink + 0.8 + d * 0.5, { alpha: 1 - clamp((t - Q.sink - d * 0.4) / 0.8) })); }
  }
  // ---------------------------------------------------------------- 674–681: five sieges, five failures — cannot be taken
  const sb = ea(Q.five - 0.4, Q.nextArmy, 0.4, 0.4);
  if (sb > 0) {
    K.full('bg_Theodosian_Walls.jpg', Q.five - 0.4, Q.nextArmy, { blur: 10, bright: 0.42, fi: 0.4, fo: 0.4, push: 0.01 });
    [1, 2, 3, 4, 5].forEach((n, i) => { const x = W / 2 + (i - 2) * 360 * U; K.G(`g_Siege_0${n}`, x, 360 * U, 320, Q.five + i * 0.18, Q.nextArmy);
      const [cx, cy] = [x, 470 * U]; const u = clamp((t - Q.failures - i * 0.15) / 0.3); if (u > 0) { ctx.save(); ctx.globalAlpha = sb * ea(Q.failures + i * 0.15, Q.nextArmy, 0.05, 0.4);
        ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(18,28,35,0.85)'; ctx.lineWidth = 15 * U; ctx.beginPath(); ctx.moveTo(cx - 26 * U, cy); ctx.lineTo(cx - 8 * U, cy + 18 * U); ctx.lineTo(cx + 28 * U, cy - 20 * U); ctx.stroke();
        ctx.strokeStyle = '#8cd17a'; ctx.lineWidth = 8 * U; ctx.stroke(); ctx.restore(); } });
    K.T(W / 2, 175 * U, 'FIVE SIEGES · FIVE FAILURES', Q.five + 0.2, Q.nextArmy, { kind: 'gold', size: 36 });
    K.T(W / 2, 600 * U, 'BY THE YEAR 1000', Q.y1000, Q.cannot - 0.1, { kind: 'white', size: 28 });
    K.G('g_Constantinople', W / 2, 600 * U, 420, Q.cannot, Q.nextArmy);
    [['g_Walls_Lit', -1], ['g_Sea_Lit', 0], ['g_Chain_Lit', 1]].forEach(([n, i], k) => K.G(n, W / 2 + i * 150 * U, 770 * U, 120, Q.reput + 0.2 + k * 0.3, Q.nextArmy));
    K.T(W / 2, 935 * U, 'CANNOT BE TAKEN', Q.taken, Q.nextArmy, { kind: 'gold', size: 34 });
    K.flag(K.labarum, W / 2 + 270 * U, 590 * U, 48, Q.cannot + 0.2, Q.nextArmy);
    cin = Math.max(cin, sb);
  }
  // ---------------------------------------------------------------- 681.6–693.8: not east, not north: the west — and Christian; back to 1071
  if (t > Q.nextArmy - 0.3) {
    const end = Q.back + 1.0;
    K.P(CPL, 'CONSTANTINOPLE', Q.nextArmy, T1, { star: true, side: 'right', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 34, Q.nextArmy + 0.1, T1); }
    K.Q([41.0, 38.6], [30.2, 40.8], Q.east, end, { color: '#e07766', width: 11, bend: 0.12, dur: 0.8 });
    { const [x, y] = S([33.6, 40.0]); strike(K, x, y, 30, Q.east + 0.8, end); }
    K.Q([31.5, 49.0], [29.2, 41.6], Q.northX - 0.2, end, { color: '#e07766', width: 11, bend: -0.1, dur: 0.8 });
    { const [x, y] = S([30.3, 45.6]); strike(K, x, y, 30, Q.northX + 0.6, end); }
    K.Q([8.5, 46.5], [28.2, 41.3], Q.west, end, { color: '#d7c894', width: 15, bend: -0.12, dur: 1.2 });
    { const [x, y] = S([8.5, 46.5]); K.flag('g_Crusaders_Symbolic_Standard', x + 14 * U, y - 52 * U, 46, Q.west + 0.3, end);
      K.G('g_Europe', x + 40 * U, y + 90 * U, 220, Q.west + 0.4, end); }
    { const [x, y] = S([16.0, 41.6]); K.G('g_Crusaders_Map_Badge', x, y, 150, Q.christian, end); }
    K.T(W / 2, 150 * U, 'FROM THE WEST · CHRISTIAN', Q.christian + 0.2, end, { kind: 'gold', size: 32 });
    K.T(W / 2, 150 * U, 'BACK TO 1071', Q.y1071 - 0.3, T1 + 0.4, { kind: 'white', size: 34 });
  }
  return { cin, mini };
}
