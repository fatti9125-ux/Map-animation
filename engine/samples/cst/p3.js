// Part 3 (4:51–6:40): siege 1 — 626. Persia wins its long war (Syria, Jerusalem, Egypt), Shahrbaraz camps at Chalcedon,
// the Avars and Slavs march to the land walls, the city is surrounded from two continents, Heraclius stays in the east;
// inside: Sergius and Bonus, 80,000? vs ~15,000, siege towers and catapults; the water: no Persian navy, the fleet's
// patrol, Slav boats and Persian rafts rammed and sunk; the Avars leave, Heraclius beats Persia — the sea saved the city.
import { clamp, lerp, ease } from '../../src/atlas.js';

export const T0 = 291.0, T1 = 400.6;
export const PLATES = ['01', '04', '02'];
export const IMG = ['terr_Sasanian_626_Editorial.png', 'terr_Avar_Zone_626_Editorial.png', 'g_Sasanian_Persia', 'g_Persians_Symbolic_Standard', 'g_Persians_Map_Badge',
  'g_Persians_Route_Arrow', 'Sasanian_Infantry', 'g_626', 'card_Shahrbaraz', 'p_Shahrbaraz', 'g_Chalcedon', 'g_Asia', 'g_Europe', 'g_Avars_Symbolic_Standard', 'g_Avars_Map_Badge',
  'g_Avars_Route_Arrow', 'g_Avars_And_Slavs', 'card_Avar_Khagan_626', 'p_Avar_Khagan_626', 'Avar_Cavalry', 'g_City_Focus_Red_Dot', 'card_Heraclius', 'p_Heraclius',
  'Byzantine_Defender', 'card_Patriarch_Sergius', 'p_Patriarch_Sergius', 'card_Bonus', 'p_Bonus', 'g_626_Attackers_Defenders', 'g_Legend_Question_Marker',
  'Avar_Siege_Tower', 'Medieval_Stone_Thrower', 'g_The_Walls_Hold', 'g_Walls_Lit', 'g_Sea_Lit', 'g_Chain_Lit', 'g_Bosporus', 'Byzantine_Dromon', 'g_626_08_07', 'g_626_07_29',
  'Slav_Monoxylon', 'Persian_Timber_Raft', 'g_Golden_Horn', 'g_Arrow_Shatter_Burst', 'g_Sinking_Ship_Wake', 'Byzantine_Sailor', 'g_Siege_01', 'g_Result_Holds',
  'g_Sea_of_Marmara', 'g_Smoke_Puff', 'g_Constantinople'];

const CPL = [28.98, 41.01], CHAL = [29.025, 40.994], CTES = [44.58, 33.09], SYR = [37.15, 35.95], JER = [35.23, 31.78], EGY = [31.25, 29.98], PAN = [19.1, 47.0];
const BOS = [[28.997, 41.048], [29.024, 41.075], [29.05, 41.122], [29.068, 41.156], [29.095, 41.203], [29.112, 41.229]];
const MARM = [[28.95, 40.985], [28.7, 40.93], [28.4, 40.86], [28.1, 40.76]];
let Q = {};

export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    early: c('In the early 600s', 290), persian: c('the Persian Empire is winning', 291), war: c('longest war', 292), romans: c('against the Romans', 293),
    take: c('Persian armies take Syria', 295), syria: c('Syria', 295), jer: c('then Jerusalem', 296), egy: c('then Egypt', 297), y626: c('By 626', 299),
    army: c('a Persian army under', 300), shar: c('Sharberaz', 300), camped: c('is camped at Chalcedon', 302), asian: c('Asian shore', 303), across: c('directly across the water', 305),
    same: c('At the same time', 308), north: c('from the north comes', 309), avars: c('the Avars, a nomad', 310), nomad: c('nomad empire', 311), slav: c('Slav allies', 313),
    march: c('They march straight', 315), walls: c('to the land walls', 315),
    surr: c('The city is now surrounded', 318), cont: c('two continents', 319), emperor: c('the Emperor isn\'t', 320), her: c('Heraclius is far', 322), east: c('to the east', 323),
    deep: c('deep into Persian territory', 324), notback: c('He decides not to come back', 327), sends: c('He sends part of his army', 329), keeps: c('keeps fighting', 330),
    inside: c('Inside the walls', 332), serg: c('the Patriarch Sergius', 333), church: c('the head of the church', 335), bonas: c('a commander named Bonas', 337),
    writer: c('One writer at the time', 339), n80: c('80', 340), exag: c('That number is probably exaggerated', 342), modern: c('Modern historians estimate', 344), n15: c('15', 346),
    june: c('From the 29th of June', 348), attack: c('the Avars attack the land walls', 349), towers: c('siege towers', 352), cata: c('catapults', 353),
    hold: c('The walls hold, but the real danger', 354), danger: c('the real danger is the water', 355), huge: c('The Persians have a huge army', 358), nonavy: c('no navy', 359),
    join: c('To join the attack', 361), cross: c('cross the Bosphorus', 362), km: c('only a few kilometers', 364), fleet: c('The Byzantine fleet patrols', 366), night: c('day and night', 368),
    aug: c('In August', 370), slavs: c('the Slavs try to attack', 370), gh: c('from the Golden Horn', 372), boats: c('in small boats', 373), rafts: c('The Persians try to cross on rafts', 375),
    ram: c('The Byzantine ships ram them', 377), sink: c('and sink them', 378), within: c('Within two days', 380), leave: c('give up and leave', 381),
    never: c('The Avars never seriously threaten', 383), year: c('a year later', 386), defeats: c('Heraclius defeats the Persians', 387), lands: c('in their own lands', 389),
    peace: c('forces them to make peace', 390), hold2: c('The walls hold, but this time', 392), sea: c('it is the sea that saves the city', 393), saves: c('saves the city', 394),
    notlong: c('But the peace with Persia', 396), last: c('doesn\'t last long', 397),
  };
  const moves = [
    { t0: Q.persian - 0.2, t1: Q.persian + 1.6, to: [38, 35.5, 32] },
    { t0: Q.camped - 0.5, t1: Q.camped + 1.3, to: [29.0, 41.02, 0.9] },
    { t0: Q.across + 0.3, t1: Q.across + 1.0, to: [29.0, 41.02, 0.82] },
    { t0: Q.same - 0.2, t1: Q.same + 1.6, to: [25.5, 44.0, 24] },
    { t0: Q.surr - 0.3, t1: Q.surr + 1.3, to: [29.0, 41.2, 7] },
    { t0: Q.her - 0.4, t1: Q.her + 1.2, to: [38, 38.5, 28] },
    { t0: Q.inside - 0.9, t1: Q.inside + 0.5, to: [28.97, 41.02, 1.3] },
    { t0: Q.within - 0.6, t1: Q.within - 0.5, to: [26.5, 44.0, 20], cut: true },
    { t0: Q.year - 0.6, t1: Q.year + 1.0, to: [40, 36, 30] },
    { t0: Q.hold2 + 0.9, t1: Q.hold2 + 2.5, to: [29.3, 41.0, 6] },
  ];
  const cityMoves = [
    { t0: Q.inside - 0.2, t1: Q.inside - 0.1, to: [960, 545, 0.985] },
    { t0: Q.attack - 0.4, t1: Q.attack + 0.9, to: [700, 600, 0.8] },
    { t0: Q.hold + 0.4, t1: Q.hold + 1.8, to: [960, 545, 0.985] },
    { t0: Q.huge - 0.2, t1: Q.huge + 1.2, to: [1360, 580, 0.72] },
    { t0: Q.aug - 0.2, t1: Q.aug + 1.2, to: [1200, 520, 0.8] },
  ];
  const sfx = [[Q.early, 'type'], [Q.persian + 0.4, 'draw'], [Q.romans, 'type'], [Q.take, 'draw'], [Q.syria, 'pop'], [Q.jer, 'pop'], [Q.egy, 'pop'], [Q.y626, 'ding'],
    [Q.shar, 'slide'], [Q.army, 'draw'], [Q.asian, 'pop'], [Q.across, 'draw'], [Q.avars, 'draw'], [Q.avars + 0.3, 'slide'], [Q.nomad, 'type'], [Q.slav, 'pop'], [Q.march, 'draw'],
    [Q.walls, 'type'], [Q.surr + 1.2, 'pop'], [Q.cont, 'pop'], [Q.emperor, 'type'], [Q.her, 'slide'], [Q.east, 'draw'], [Q.deep, 'type'], [Q.notback, 'stamp'], [Q.sends, 'draw'],
    [Q.keeps, 'bonk'], [Q.inside, 'wipe'], [Q.serg, 'slide'], [Q.bonas, 'slide'], [Q.n80 - 0.4, 'pop'], [Q.exag, 'pop'], [Q.n15, 'pop'], [Q.june, 'type'], [Q.attack, 'draw'],
    [Q.attack + 0.4, 'draw'], [Q.towers, 'pop'], [Q.cata, 'pop'], [Q.cata + 0.6, 'bonk'], [Q.hold, 'ding'], [Q.danger, 'draw'], [Q.huge, 'pop'], [Q.nonavy, 'stamp'], [Q.cross, 'draw'],
    [Q.km, 'type'], [Q.fleet, 'draw'], [Q.night, 'ding'], [Q.aug, 'ding'], [Q.slavs, 'draw'], [Q.rafts, 'draw'], [Q.ram, 'wipe'], [Q.ram + 0.6, 'bonk'], [Q.sink, 'bonk'],
    [Q.within, 'type'], [Q.leave, 'draw'], [Q.never, 'stamp'], [Q.defeats, 'draw'], [Q.lands, 'pop'], [Q.peace, 'ding'], [Q.hold2, 'ding'], [Q.sea, 'draw'], [Q.notlong, 'stamp']];
  return { moves, cityMoves, sfx, shakes: [[Q.ram + 0.6, Q.ram + 1.4, 6]] };
}

export function draw(K, t) {
  const { ctx, W, H, U, im, C, ea } = K;
  const S = K.S, CS = K.CS;
  const cu = (t0, d = 1.0) => clamp((t - t0) / d);
  let cin = 0, mini = 1;
  const PERS = '#f07a2a', AVAR = '#5fb24a';

  // ---------------------------------------------------------------- 291–305: Persia wins — Syria, Jerusalem, Egypt; Shahrbaraz heads for Chalcedon (map 04)
  if (t < Q.camped + 1.6) {
    const pa = ea(Q.persian + 0.2, Q.camped + 1.4, 0.4, 0.6);
    K.terr(null, PERS, pa, { img: 'terr_Sasanian_626_Editorial.png', plate: '04', reveal: [CTES[0], CTES[1], clamp((t - Q.persian - 0.2) / 2.2)] });
    K.T(W / 2, 78 * U, 'EARLY 600s', Q.early + 1.1, Q.y626 - 0.1, { kind: 'gold', size: 30 });
    { const [x, y] = S(CTES); K.flag('g_Persians_Symbolic_Standard', x + 14 * U, y - 46 * U, 40, Q.persian + 0.6, Q.camped + 1.2); }
    { const [x, y] = S([48.5, 34.0]); K.G('g_Sasanian_Persia', x, y, 330, Q.persian + 0.9, Q.camped + 1.2); }
    { const [x, y] = S([47.5, 30.6]); K.G('g_Persians_Map_Badge', x, y, 150, Q.war, Q.camped + 1.2); }
    K.T(W / 2, 170 * U, 'THE LONGEST WAR', Q.war, Q.take - 0.1, { kind: 'red', size: 30 });
    { const [x, y] = S([27.0, 38.3]); K.T(x, y, 'ROMANS', Q.romans, Q.camped + 1.2, { kind: 'gold', size: 26, flag: K.labarum }); }
    K.P(CPL, '', Q.persian + 0.4, Q.camped + 1.4, { star: true });
    // the conquests: Syria, Jerusalem, Egypt
    K.Q(CTES, SYR, Q.take, Q.camped + 1.2, { color: PERS, bend: 0.2, dur: 0.7 });
    K.P(SYR, 'SYRIA', Q.syria, Q.camped + 1.2, { side: 'right', size: 22 });
    K.Q(SYR, JER, Q.jer - 0.2, Q.camped + 1.2, { color: PERS, bend: -0.25, dur: 0.6 });
    K.P(JER, 'JERUSALEM', Q.jer, Q.camped + 1.2, { side: 'right', size: 22 });
    { const [x, y] = S(JER); K.burst('g_Arrow_Shatter_Burst', x, y, 110, Q.jer + 0.2, 0.9); }
    K.Q(JER, EGY, Q.egy - 0.3, Q.camped + 1.2, { color: PERS, bend: 0.25, dur: 0.6 });
    K.P(EGY, 'EGYPT', Q.egy, Q.camped + 1.2, { side: 'left', size: 22 });
    { const [x, y] = S(SYR, 70); K.A('Sasanian_Infantry', x + 30 * U, y, 52, 4, Q.syria + 0.2, Q.camped + 1.2, { flip: true, gap: 0.42 }); }
    { const [x, y] = S(EGY); K.A('Sasanian_Infantry', x + 120 * U, y + 20 * U, 46, 3, Q.egy + 0.3, Q.camped + 1.2, { flip: true, gap: 0.42 }); }
    K.date('g_626', Q.y626, Q.camped + 4.5);
    K.card('card_Shahrbaraz', Q.shar - 0.3, Q.camped + 0.4, { w: 260, y: 170 });
    K.RT('04_Persian_Advance_to_Chalcedon', Q.army, Q.camped + 1.2, { dur: 2.0, width: 11 });
    K.ride('Sasanian_Infantry', '04_Persian_Advance_to_Chalcedon', (t - Q.army) / 2.0, 70, Q.army + 0.2, Q.camped + 0.2, { flip: true });
    { const [x, y] = S([36.5, 37.6]); K.G('g_Persians_Route_Arrow', x, y, 170, Q.army + 0.5, Q.camped + 1.2, { nobox: true }); }
  }
  // ---------------------------------------------------------------- 304–310: camped at Chalcedon, across the water from the city (Landsat close-up)
  if (t > Q.camped && t < Q.same + 1.8) {
    const e1 = Q.same + 1.4;
    K.P(CPL, 'CONSTANTINOPLE', Q.camped + 1.0, e1, { star: true, side: 'left', size: 22 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x - 40 * U, y - 70 * U, 36, Q.camped + 1.3, e1); }
    K.P(CHAL, '', Q.camped + 1.1, e1);
    { const [x, y] = S([29.07, 40.975]); K.G('g_Chalcedon', x + 30 * U, y + 30 * U, 260, Q.camped + 1.2, e1); }
    { const [x, y] = S([29.12, 41.02]); K.A('Sasanian_Infantry', x + 40 * U, y, 74, 6, Q.camped + 1.5, e1, { flip: true, gap: 0.42 });
      K.flag('g_Persians_Symbolic_Standard', x + 20 * U, y - 150 * U, 40, Q.camped + 1.7, e1); }
    { const [x, y] = S([29.25, 41.12]); K.G('g_Asia', x + 60 * U, y - 40 * U, 220, Q.asian, e1); }
    { const [x, y] = S([28.75, 41.13]); K.G('g_Europe', x - 40 * U, y - 40 * U, 240, Q.asian + 0.4, e1); }
    K.Q(CHAL, CPL, Q.across, e1, { color: '#8fdcf5', dash: [14, 10], width: 7, bend: 0.5, dur: 0.6, head: true });
    K.T(W / 2, 960 * U, 'DIRECTLY ACROSS THE WATER', Q.across + 0.3, e1, { kind: 'blue', size: 28 });
  }
  // ---------------------------------------------------------------- 309–319: the Avars and their Slav allies march to the land walls (map 04)
  if (t > Q.same && t < Q.surr + 1.6) {
    const e2 = Q.surr + 1.2;
    K.terr(null, AVAR, ea(Q.avars - 0.2, e2, 0.5, 0.6), { img: 'terr_Avar_Zone_626_Editorial.png', plate: '04', reveal: [PAN[0], PAN[1], clamp((t - Q.avars + 0.2) / 1.8)] });
    { const [x, y] = S(PAN); K.flag('g_Avars_Symbolic_Standard', x + 14 * U, y - 46 * U, 40, Q.avars, e2);
      K.G('g_Avars_Map_Badge', x - 150 * U, y + 40 * U, 160, Q.avars + 0.3, e2);
      K.T(x + 60 * U, y - 150 * U, 'NOMAD EMPIRE · STEPPE', Q.nomad, e2, { kind: 'gold', size: 24 });
      K.A('Avar_Cavalry', x + 130 * U, y + 130 * U, 92, 5, Q.avars + 0.6, Q.march + 0.2, { march: 1, gap: 0.42 }); }
    K.card('card_Avar_Khagan_626', Q.avars + 0.2, Q.march + 0.4, { w: 250, y: 170 });
    { const [x, y] = S([23.4, 44.9]); K.G('g_Avars_And_Slavs', x, y, 320, Q.slav, e2); }
    { const [x, y] = S([22.0, 47.3]); K.I('Slav_Monoxylon', x, y, 46, Q.slav + 0.3, e2); }
    K.RT('04_Avar_Slav_Advance_from_Danube', Q.march, e2, { dur: 1.6, width: 11 });
    K.ride('Avar_Cavalry', '04_Avar_Slav_Advance_from_Danube', (t - Q.march) / 1.6, 80, Q.march + 0.1, e2, { bob: 0 });
    { const [x, y] = S([25.4, 41.6]); K.G('g_Avars_Route_Arrow', x, y, 170, Q.march + 0.6, e2, { nobox: true }); }
    K.P(CPL, '', Q.same + 1.2, e2, { star: true });
    { const [x, y] = S(CPL); K.T(x - 30 * U, y - 70 * U, 'STRAIGHT TO THE LAND WALLS', Q.walls, e2, { kind: 'red', size: 24, align: 'right' }); }
  }
  // ---------------------------------------------------------------- 319–324: surrounded from two continents, and the emperor is away
  if (t > Q.surr && t < Q.her + 1.4) {
    const e3 = Q.her + 1.0;
    K.P(CPL, '', Q.surr + 0.6, e3, { star: true });
    { const [x, y] = S(CPL); K.G('g_City_Focus_Red_Dot', x, y, 76, Q.surr + 1.0, e3, { nobox: true }); }
    { const [x, y] = S([27.6, 41.9]); K.G('g_Europe', x, y, 250, Q.cont, e3); }
    { const [x, y] = S([30.5, 40.45]); K.G('g_Asia', x, y, 210, Q.cont + 0.3, e3); }
    { const [x, y] = S([28.25, 41.28]); K.A('Avar_Cavalry', x, y, 84, 5, Q.surr + 1.0, e3, { march: 1, gap: 0.42 }); K.flag('g_Avars_Symbolic_Standard', x - 70 * U, y - 110 * U, 34, Q.surr + 1.2, e3); }
    { const [x, y] = S([29.55, 40.78]); K.A('Sasanian_Infantry', x, y, 84, 5, Q.surr + 1.2, e3, { flip: true, gap: 0.42 }); K.flag('g_Persians_Symbolic_Standard', x + 80 * U, y - 110 * U, 34, Q.surr + 1.4, e3); }
    K.T(W / 2, 150 * U, 'SURROUNDED FROM TWO CONTINENTS', Q.surr + 1.3, Q.emperor - 0.1, { kind: 'red', size: 30 });
    K.T(W / 2, 150 * U, 'AND THE EMPEROR IS AWAY', Q.emperor, e3, { kind: 'white', size: 30, flag: K.labarum });
  }
  // ---------------------------------------------------------------- 324–334: Heraclius far to the east, deep in Persian territory
  if (t > Q.her && t < Q.inside + 0.8) {
    const e4 = Q.inside + 0.4;
    K.terr(null, PERS, ea(Q.her + 0.4, e4, 0.5, 0.4), { img: 'terr_Sasanian_626_Editorial.png', plate: '04' });
    K.card('card_Heraclius', Q.her, Q.notback - 0.2, { w: 250, y: 170 });
    K.P(CPL, 'CONSTANTINOPLE', Q.her + 0.8, e4, { star: true, side: 'left', size: 20 });
    K.RT('04_Heraclius_Eastern_Campaign', Q.east, e4, { dur: 1.8, width: 11 });
    { const [x, y] = S([39.72, 41.0]); K.flag(K.labarum, x + 14 * U, y - 46 * U, 38, Q.east, e4); }
    K.ride('Byzantine_Defender', '04_Heraclius_Eastern_Campaign', (t - Q.east) / 1.8, 72, Q.east + 0.2, e4, { bob: 0 });
    { const [x, y] = S([46.4, 35.1]); K.D('p_Heraclius', x + 80 * U, y + 70 * U, 52, '', Q.deep + 0.3, e4); }
    { const [x, y] = S([46.0, 31.6]); K.T(x, y, 'DEEP IN PERSIAN LAND', Q.deep, e4, { kind: 'gold', size: 24 }); }
    { const [x, y] = S([33.6, 37.5]); K.T(x, y, 'HE DOES NOT COME BACK', Q.notback, e4, { kind: 'red', size: 26 }); }
    K.RT('04_Heraclius_Reinforcements', Q.sends, e4, { dur: 1.5, width: 10 });
    { const [x, y] = S([36.5, 40.2]); K.T(x, y, 'PART OF THE ARMY → THE CITY', Q.sends + 0.6, e4, { kind: 'blue', size: 22 }); }
    { const [x, y] = S([46.4, 35.1]); K.burst('g_Smoke_Puff', x, y - 20 * U, 150, Q.keeps, 1.4); K.T(x - 40 * U, y - 70 * U, 'KEEPS FIGHTING', Q.keeps + 0.2, e4, { kind: 'gold', size: 22, align: 'right' }); }
  }
  // ---------------------------------------------------------------- 334–382: inside the walls (city schematic)
  const cA = ea(Q.inside - 0.2, Q.within + 0.1, 0.6, 0.5);
  if (cA > 0) {
    K.cityBase(cA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => cA * ea(t0, t1, fi, fo);
    const END = Q.within + 0.2;
    K.CL('Historic_City_Triangle_Gold', 1, cA, { fa: 0.4 });
    K.CL('Land_Walls_Glow', cu(Q.inside + 0.6, 1.0), q(Q.inside + 0.6, END, 0.1, 0.01), { glow: t > Q.attack && t < Q.hold ? '#e07766' : '#f0c273' });
    { const [x, y] = CS(900, 600); K.flag(K.labarum, x, y, 40, Q.inside + 0.8, END); }
    K.card('card_Patriarch_Sergius', Q.serg, Q.bonas - 0.1, { w: 250, y: 170 });
    K.card('card_Bonus', Q.bonas, Q.writer + 1.6, { w: 250, y: 170 });
    { const [x, y] = CS(700, 700); K.D('p_Patriarch_Sergius', x, y, 50, 'SERGIUS', Q.church, Q.june); }
    { const [x, y] = CS(1010, 730); K.D('p_Bonus', x, y, 50, 'BONUS', Q.bonas + 0.6, Q.june); }
    // the numbers: 80,000? attackers outside, ~15,000 defenders inside
    { const [x, y] = CS(205, 660); K.A('Avar_Cavalry', x, y, 84, 5, Q.writer + 0.3, END, { march: 1, gap: 0.42 }); K.flag('g_Avars_Symbolic_Standard', x - 60 * U, y - 140 * U, 34, Q.writer + 0.5, END); }
    K.G('g_626_Attackers_Defenders', 1560 * U, 960 * U, 440, Q.n80 - 0.3, Q.june);
    { const [x, y] = CS(240, 590); K.G('g_Legend_Question_Marker', x, y - 120 * U, 66, Q.exag + 0.2, Q.june); }
    { const [x, y] = CS(600, 560); K.A('Byzantine_Defender', x, y, 84, 3, Q.n15 - 0.3, END, { gap: 0.5 });
      K.T(x + 80 * U, y - 140 * U, 'MODERN ESTIMATE: ~15,000', Q.modern, Q.june, { kind: 'blue', size: 22 }); }
    K.T(1560 * U, 850 * U, 'PROBABLY EXAGGERATED', Q.exag, Q.june, { kind: 'red', size: 22 });
    // 29 June: the Avars attack the land walls with towers and catapults
    K.T(W / 2, 78 * U, 'FROM 29 JUNE 626', Q.june, Q.hold - 0.1, { kind: 'gold', size: 28 });
    K.CL('Avar_Attack_West_626', cu(Q.attack, 0.9), q(Q.attack, Q.hold + 0.6));
    K.CL('Avar_Attack_Southwest_626', cu(Q.attack + 0.4, 0.9), q(Q.attack + 0.4, Q.hold + 0.6));
    { const [x, y] = CS(300, 470); K.I('Avar_Siege_Tower', x, y, 116, Q.towers, Q.hold + 0.6); }
    { const [x, y] = CS(250, 845); K.I('Avar_Siege_Tower', x, y, 104, Q.towers + 0.3, Q.hold + 0.6); }
    { const [x, y] = CS(95, 470); K.I('Medieval_Stone_Thrower', x, y, 96, Q.cata, Q.hold + 0.6); }
    if (t > Q.cata + 0.3 && t < Q.hold + 0.6) { const u = ((t - Q.cata - 0.3) % 1.3) / 0.8; if (u < 1) { const [ax, ay] = CS(120, 395), [bx, by] = CS(395, 560), mx = (ax + bx) / 2, my = Math.min(ay, by) - 140 * U;
      const s = ease(u), px = (1 - s) ** 2 * ax + 2 * (1 - s) * s * mx + s * s * bx, py = (1 - s) ** 2 * ay + 2 * (1 - s) * s * my + s * s * by;
      ctx.save(); ctx.globalAlpha = cA; ctx.fillStyle = '#8a7f72'; ctx.strokeStyle = '#2a241e'; ctx.lineWidth = 2 * U; ctx.beginPath(); ctx.arc(px, py, 9 * U, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    { const [x, y] = CS(410, 560); K.burst('g_Smoke_Puff', x, y, 120, Q.cata + 1.1, 1.0); }
    // the walls hold — the real danger is the water
    K.G('g_The_Walls_Hold', W / 2, 96 * U, 380, Q.hold, Q.danger - 0.1);
    const hud = (n, i, t0, t1 = END) => K.G(n, W - (330 - i * 125) * U, 118 * U, 108, t0, t1, { alpha: cA });
    hud('g_Walls_Lit', 0, Q.hold + 0.2); hud('g_Sea_Lit', 1, Q.night); hud('g_Chain_Lit', 2, Q.night + 0.4);
    K.T(W / 2, 96 * U, 'THE REAL DANGER: THE WATER', Q.danger, Q.aug - 0.1, { kind: 'blue', size: 30 });
    K.CL('Bosporus_Water_Glow', cu(Q.danger + 0.3, 0.9), q(Q.danger + 0.3, END, 0.1, 0.4), { glow: '#b4def0' });
    K.CL('Golden_Horn_Water_Glow', cu(Q.danger + 0.6, 0.9), q(Q.danger + 0.6, END, 0.1, 0.4), { glow: '#b4def0' });
    K.CL('Marmara_Water_Glow', cu(Q.danger + 0.9, 0.9), q(Q.danger + 0.9, END, 0.1, 0.4), { glow: '#b4def0' });
    { const [x, y] = CS(820, 1000); K.G('g_Sea_of_Marmara', x, y, 250, Q.danger + 1.0, Q.huge, { alpha: cA }); }
    // the Persians on the Asian shore: a huge army, no navy
    { const [x, y] = CS(1815, 720); K.A('Sasanian_Infantry', x, y, 72, 6, Q.huge, END, { flip: true, gap: 0.42 }); }
    { const [x, y] = CS(1840, 560); K.flag('g_Persians_Symbolic_Standard', x, y, 38, Q.huge + 0.3, END); }
    { const [x, y] = CS(1800, 860); K.G('g_Chalcedon', x, y, 230, Q.huge + 0.5, END); }
    { const [x, y] = CS(1800, 440); K.T(x, y, 'NO NAVY', Q.nonavy, Q.aug, { kind: 'red', size: 28 }); }
    { const [a0, a1] = CS(1735, 690), [b0, b1] = CS(1590, 650); K.arrow([[a0, a1], [lerp(a0, b0, 0.5), a1 - 30 * U], [b0, b1]], (t - Q.cross) / 0.7, { color: '#e09c55', width: 8, dash: [12, 10], alpha: q(Q.cross, Q.fleet) }); }
    { const [x, y] = CS(1590, 360); K.G('g_Bosporus', x, y, 230, Q.cross + 0.3, Q.aug); }
    { const [x, y] = CS(1430, 900); K.T(x, y, 'ONLY A FEW KM OF WATER', Q.km, Q.slavs, { kind: 'blue', size: 24 }); }
    // the Byzantine fleet patrols day and night
    K.CL('Byzantine_Fleet_Patrol_626', cu(Q.fleet, 1.2), q(Q.fleet, END));
    { const [x, y] = CS(1600, 560); K.I('Byzantine_Dromon', x, y, 88, Q.fleet + 0.5, Q.ram - 0.1, { bob: 5 }); }
    { const [x, y] = CS(1520, 780); K.I('Byzantine_Dromon', x, y, 78, Q.fleet + 0.9, Q.ram - 0.1, { bob: 5, flip: true }); }
    // August: Slav boats into the Golden Horn, Persian rafts across the strait
    K.date('g_626_08_07', Q.aug, Q.ram - 0.2, 300);
    K.CL('Slav_Boats_Into_Golden_Horn_626', cu(Q.slavs, 1.4), q(Q.slavs, END));
    { const u = clamp((t - Q.slavs) / 3.0); const [x, y] = CS(lerp(1300, 1080, u), lerp(510, 450, u)); K.I('Slav_Monoxylon', x, y, 50, Q.slavs + 0.3, Q.ram, { bob: 3, flip: true }); }
    { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 250, Q.gh, Q.ram, { alpha: cA }); }
    { const [x, y] = CS(1160, 370); K.T(x, y, 'SLAVS · SMALL BOATS', Q.boats, Q.ram, { kind: 'gold', size: 22 }); }
    K.CL('Persian_Rafts_626', cu(Q.rafts, 1.0), q(Q.rafts, END));
    { const u = clamp((t - Q.rafts) / 2.4); const [x, y] = CS(lerp(1690, 1610, u), lerp(745, 690, u)); K.I('Persian_Timber_Raft', x, y, 46, Q.rafts + 0.3, Q.ram, { bob: 3 }); }
    { const [x, y] = CS(1720, 620); K.T(x, y, 'RAFTS', Q.rafts + 0.6, Q.ram, { kind: 'red', size: 22 }); }
    cin = cA;
  }
  // ---------------------------------------------------------------- 379–382: rammed and sunk (a close look over the darkened city)
  const rm = ea(Q.ram - 0.1, Q.within + 0.1, 0.35, 0.4);
  if (rm > 0) {
    K.dim(0.62 * rm);
    const sl = ease(clamp((t - Q.ram) / 0.7));
    K.I('Byzantine_Dromon', lerp(260, 760, sl) * U, 830 * U, 420, Q.ram - 0.1, Q.within + 0.1, { pop: false, alpha: rm, bob: 6 });
    const sink = ease(clamp((t - Q.sink) / 1.2));
    ctx.save(); ctx.globalAlpha = rm; ctx.translate(1290 * U, (800 + sink * 70) * U); ctx.rotate(sink * 0.35); K.I('Persian_Timber_Raft', 0, 0, 170, Q.ram - 0.1, Q.within + 0.1, { pop: false, alpha: 1 - sink * 0.6 }); ctx.restore();
    ctx.save(); ctx.globalAlpha = rm; ctx.translate(1700 * U, (840 + sink * 60) * U); ctx.rotate(-sink * 0.3); K.I('Slav_Monoxylon', 0, 0, 120, Q.ram + 0.1, Q.within + 0.1, { pop: false, alpha: 1 - sink * 0.6, flip: true }); ctx.restore();
    K.burst('g_Arrow_Shatter_Burst', 1120 * U, 690 * U, 260, Q.ram + 0.6, 0.9);
    K.G('g_Sinking_Ship_Wake', 1300 * U, 870 * U, 300, Q.sink, Q.within + 0.1, { nobox: true, alpha: rm });
    K.G('g_Sinking_Ship_Wake', 1610 * U, 900 * U, 240, Q.sink + 0.3, Q.within + 0.1, { nobox: true, alpha: rm });
    K.I('Byzantine_Sailor', 300 * U, 1040 * U, 300, Q.ram + 0.3, Q.within + 0.1, { alpha: rm });
    K.T(W / 2, 170 * U, 'RAMMED AND SUNK', Q.ram + 0.5, Q.within + 0.1, { kind: 'red', size: 34 });
    cin = Math.max(cin, rm);
  }
  // ---------------------------------------------------------------- 382–388: the Avars give up within two days and leave
  if (t > Q.within - 0.6 && t < Q.year + 1.2) {
    const e5 = Q.year + 0.9;
    K.P(CPL, 'CONSTANTINOPLE', Q.within + 0.1, e5, { star: true, side: 'right', size: 20 });
    K.T(W / 2, 150 * U, 'WITHIN TWO DAYS', Q.within + 0.2, Q.never - 0.1, { kind: 'gold', size: 30 });
    K.RT('04_Avar_Retreat_North', Q.leave - 0.4, e5, { dur: 1.8, width: 11 });
    K.ride('Avar_Cavalry', '04_Avar_Retreat_North', Math.min(0.8, (t - Q.leave + 0.4) / 1.8), 80, Q.leave - 0.3, e5, { bob: 0 });
    { const [x, y] = S([23.5, 46.6]); K.flag('g_Avars_Symbolic_Standard', x + 14 * U, y - 46 * U, 38, Q.leave + 1.0, e5); K.G('g_Avars_Map_Badge', x - 170 * U, y + 30 * U, 150, Q.leave + 1.2, e5); }
    { const [x, y] = S([23.5, 46.6]); K.burst('g_Arrow_Shatter_Burst', x - 170 * U, y + 30 * U, 200, Q.never + 0.3, 0.9); }
    K.T(W / 2, 150 * U, 'NEVER A SERIOUS THREAT AGAIN', Q.never, e5, { kind: 'red', size: 30 });
  }
  // ---------------------------------------------------------------- 388–400: a year later Heraclius beats Persia at home; the sea saved the city
  if (t > Q.year - 0.6) {
    const e6 = Q.hold2 + 1.2;
    K.terr(null, PERS, ea(Q.year + 0.3, e6, 0.5, 0.6), { img: 'terr_Sasanian_626_Editorial.png', plate: '04' });
    K.RT('04_Persian_Retreat_East', Q.defeats, e6, { dur: 1.6, width: 11 });
    K.ride('Sasanian_Infantry', '04_Persian_Retreat_East', Math.min(0.8, (t - Q.defeats) / 1.6), 70, Q.defeats + 0.1, e6, { bob: 0 });
    { const [x, y] = S(CTES); K.D('p_Heraclius', x - 110 * U, y - 40 * U, 60, '', Q.defeats + 0.2, e6);
      K.flag(K.labarum, x + 14 * U, y - 46 * U, 40, Q.lands, e6);
      K.A('Byzantine_Defender', x + 40 * U, y + 120 * U, 54, 4, Q.lands + 0.2, e6, { gap: 0.5 });
      K.burst('g_Arrow_Shatter_Burst', x, y, 160, Q.lands + 0.4, 0.9);
      K.T(x - 20 * U, y - 160 * U, 'PERSIA MAKES PEACE', Q.peace, e6, { kind: 'gold', size: 26 }); }
    K.P(CPL, '', Q.year + 0.6, e6, { star: true });
    K.siege(1, Q.hold2, T1 + 0.3);
    K.G('g_Result_Holds', W / 2, 96 * U, 400, Q.hold2 + 0.2, Q.sea - 0.1);
    // close on the water around the city
    const wa = ea(Q.hold2 + 2.2, T1 + 0.4, 0.4, 0.3);
    K.glow(BOS, wa * 0.85, { color: '#8fdcf5', width: 12 });
    K.glow(MARM, wa * ea(Q.sea + 0.3, T1 + 0.4, 0.4, 0.3) * 0.85, { color: '#8fdcf5', width: 14 });
    K.P(CPL, 'CONSTANTINOPLE', Q.hold2 + 2.3, T1 + 0.4, { star: true, side: 'left', size: 22 });
    K.G('g_Sea_Lit', W - 205 * U, 118 * U, 120, Q.saves, T1 + 0.4, { glow: 'rgba(143,220,245,0.9)' });
    K.T(W / 2, 96 * U, 'THE SEA SAVED THE CITY', Q.sea, Q.notlong - 0.1, { kind: 'blue', size: 32 });
    K.T(W / 2, 96 * U, 'BUT THE PEACE DOESN\'T LAST', Q.notlong, T1 + 0.4, { kind: 'red', size: 30 });
  }
  return { cin, mini };
}
