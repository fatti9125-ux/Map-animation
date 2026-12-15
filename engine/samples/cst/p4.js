// Part 4 (6:40–10:04): the Caliphate rises and builds a navy → Kallinikos and Greek fire (the state secret) → siege 2:
// the 670s base at Cyzicus, spring attacks / winter returns, ships burn, 678 storm, the debate → siege 3: 717–718,
// Maslama's army and fleet, the claimed numbers, Leo III, Greek fire on the approach, food by sea, the winter camp,
// Egyptian fleets desert, the Bulgars strike, 15 August 718, storms → it stopped the Caliphate's advance into Europe.
import { clamp, lerp, ease } from '../../src/atlas.js';

export const T0 = 400.6, T1 = 604.6;
export const PLATES = ['05', '01', '07', '06', '02'];
export const IMG = ['g_630s', 'g_The_Caliphate', 'g_Arabs_Map_Badge', 'g_Arabs_Symbolic_Standard', 'g_Arabs_Route_Arrow', 'terr_Early_Caliphate_Editorial.png', 'Caliphate_Infantry',
  'Caliphate_Galley', 'g_Persians_Map_Badge', 'g_Persians_Symbolic_Standard', 'g_Sea_Failed', 'g_Sea_Lit', 'g_Walls_Lit', 'g_Chain_Lit', 'g_c672', 'card_Kallinikos', 'p_Kallinikos',
  'Recipe_Sealed_and_Locked', 'bg_Dawn_Constantinople.jpg', 'g_Greek_Fire', 'Byzantine_Dromon', 'g_Bronze_Prow_Detail', 'g_Fire_Plume', 'g_Fire_On_Water', 'g_State_Secret',
  'g_Locked_Secret', 'g_Legend_Question_Marker', 'g_674_678', 'g_Siege_02', 'g_Cyzicus', 'g_Sea_of_Marmara', 'g_Spring_Advance', 'g_Autumn_Return', 'g_678', 'g_Weather_Storm',
  'g_Sinking_Ship_Wake', 'g_Blockade_Debated', 'g_Result_Holds', 'g_717_718', 'g_Siege_03', 'card_Maslama', 'p_Maslama', 'g_Europe', 'g_718_Fleet_And_Army', 'card_Leo_III',
  'p_Leo_III', 'g_718_Defenders', 'Byzantine_Defender', 'Food_Supply_Stores', 'bg_Camp_Winter_718.jpg', 'g_718_Winter', 'g_Thermometer_Falling', 'g_Snow_Far', 'g_Snow_Near',
  'Umayyad_Winter_Camp', 'g_Food_Supply_Fade', 'g_Plague_Map_Token', 'g_Egyptian_Reinforcements', 'g_Bulgars', 'g_Bulgars_Map_Badge', 'g_Bulgars_Symbolic_Standard',
  'g_Bulgars_Route_Arrow', 'Bulgar_Cavalry', 'card_Tervel', 'p_Tervel', 'g_Bulgars_Chronicle_Claims', 'g_718_08_15', 'g_The_Walls_Hold', 'g_718_Ships_Return', 'g_Arrow_Shatter_Burst',
  'g_Smoke_Puff', 'g_Golden_Horn', 'g_Constantinople', 'Caliphate_Infantry'];

const CPL = [28.98, 41.01], ARAB = [42.3, 25.5], MECCA = [39.83, 21.42], SYR = [37.15, 35.95], EGY = [31.25, 29.98], PERSIA = [52.6, 32.1], CYZ = [27.89, 40.39], ABY = [26.4, 40.19];
const GOLD = '#f0b429';
let Q = {};

export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    s630: c('From the 630s', 399), power: c('a new power comes out of Arabia', 400), arabia: c('Arabia', 401), armies: c('The armies of the early Muslim Caliphate', 403),
    calif: c('Caliphate take Syria', 403), syria: c('Syria and Egypt', 405), egypt: c('and Egypt from the Romans', 405), conquer: c('Then they conquer', 407), persia: c('the entire Persian Empire', 408),
    decades: c('Within a few decades', 410), stretch: c('stretches from North Africa', 411), nafr: c('North Africa to Central Asia', 412), casia: c('Central Asia', 413),
    learned: c('And it has learned something', 415), never: c('the Persians never did', 416), navy: c('It builds a navy', 418), notsafe: c('Now the sea is no longer safe', 420),
    c672: c('Around 672', 422), refugee: c('a refugee arrives in Constantinople', 423), fromsyr: c('from Syria', 425), name: c('His name is Kalinikos', 426), arch: c('He is an architect', 428),
    secret: c('he brings a secret', 429), liquid: c('call it liquid fire', 431), greek: c('We call it Greek fire', 433), burning: c('It is a burning liquid', 435), pumped: c('pumped through a tube', 436),
    sticks: c('It sticks to ships', 439), keeps: c('It keeps burning on the water', 440), water: c('Water does not put it out', 442), recipe: c('The recipe is a state secret', 444),
    state: c('state secret', 445), workers: c('Workers only know their own part', 446), capture: c('Even when enemies capture', 448), cant: c('they can\'t make it work', 450),
    guarded: c('The secret is guarded so well', 451), lost: c('lost forever', 453), today: c('Today, historians think', 454), petrol: c('petroleum', 456), nosure: c('no one knows for sure', 458),
    s670: c('In the 670s', 460), sends: c('the Caliphate sends its fleets', 461), base: c('They set up a base at Cyzicus', 463), cyz: c('Cyzicus', 464), marmara: c('on the Sea of Marmara', 465),
    spring: c('Every spring', 467), attack: c('sail out and attack', 468), winter: c('Every winter', 469), pull: c('pull back to their base', 470), first: c('And for the first time', 471),
    meet: c('they meet Greek fire', 472), burn: c('Arab ships burn on the water', 474), y678: c('In 678', 476), gives: c('the Caliphate gives up', 477), home: c('On the way home, a storm', 479),
    storm: c('a storm wrecks', 480), argue: c('Historians argue about how big', 481), loose: c('Some think it was a loose blockade', 485), earlier: c('Some think it happened a few years earlier', 488),
    survives: c('But either way, the city survives', 491),
    y40: c('40 years later', 493), back: c('the Caliphate comes back', 494), once: c('it wants the city once and for all', 496), summer: c('In the summer of 717', 498), maslama: c('led by Maslama', 500),
    brother: c('the Caliph\'s brother', 502), crosses: c('crosses into Europe', 503), digs: c('digs in outside the land walls', 504), fleet: c('A huge fleet sails into', 507),
    sources: c('Sources from the time give', 510), n120: c('One gives 120', 513), n1800: c('Another gives 1', 516), inflated: c('Modern historians think these numbers are inflated', 518),
    largest: c('one of the largest attacks', 521), inside: c('Inside the city is a new emperor', 524), leo: c('Leo III', 526), months: c('only been on the throne', 528),
    n15: c('Historians estimate he has around 15', 530), afleet: c('When the Arab fleet sails up', 533), gfire: c('attack it with Greek fire', 536), part: c('Part of the fleet burns', 539),
    rest: c('The rest can\'t block the city', 540), food: c('Ships keep bringing food in', 543), wint: c('Then comes the winter', 544), harsh: c('one of the harshest', 546),
    snow: c('Snow covers the ground', 548), tents: c('The besiegers are outside the walls', 551), foodout: c('Food runs out', 554), famine: c('Famine and disease spread', 555),
    sprg: c('In the spring, the Caliphate sends two new fleets', 558), xian: c('many of their sailors are Egyptian Christians', 561), desert: c('They desert to the Byzantines', 564),
    captured: c('The ships are captured or burned', 566), ally: c('from the north comes an unexpected ally', 568), bulgars: c('The Bulgars attack the Arab camp', 571),
    chron: c('One Byzantine Chronicle claims', 573), n22: c('they kill 22', 574), aug15: c('On the 15th of August', 577), lifted: c('the siege is lifted', 579),
    storms: c('storms hit the fleet again', 582), five: c('only five ships made it back', 584), exag: c('That number is probably exaggerated, too', 587), real: c('But the disaster is real', 590),
    neverAgain: c('The Caliphate never again seriously tries', 592), important: c('one of the most important battles', 596), stopped: c('It\'s stopped the Caliphate\'s advance', 599),
    europe: c('into Europe from the east', 600), next: c('The next threat comes from the north', 600),
  };
  const moves = [
    { t0: Q.s630 - 0.2, t1: Q.s630 + 1.6, to: [36, 31, 46] },
    { t0: Q.decades - 0.2, t1: Q.decades + 1.4, to: [27, 32, 72] },
    { t0: Q.c672 - 0.3, t1: Q.c672 + 1.3, to: [32.4, 38.9, 15] },
    { t0: Q.s670 - 0.5, t1: Q.s670 - 0.4, to: [27.9, 40.6, 4.0], cut: true },
    { t0: Q.y40 - 0.3, t1: Q.y40 + 1.3, to: [28.25, 40.75, 4.0] },
    { t0: Q.sprg - 0.7, t1: Q.sprg - 0.6, to: [31, 35.6, 32], cut: true },
    { t0: Q.ally - 0.2, t1: Q.ally + 1.4, to: [27.6, 42.6, 10] },
    { t0: Q.storms - 0.4, t1: Q.storms + 1.0, to: [27.9, 40.6, 4.0] },
    { t0: Q.neverAgain - 0.2, t1: Q.neverAgain + 1.6, to: [30, 38, 36] },
  ];
  const cityMoves = [
    { t0: Q.inside - 0.6, t1: Q.inside - 0.5, to: [960, 545, 0.985] },
    { t0: Q.afleet - 0.3, t1: Q.afleet + 1.1, to: [1330, 700, 0.72] },
    { t0: Q.food + 0.2, t1: Q.food + 1.4, to: [1180, 640, 0.86] },
  ];
  const sfx = [[Q.s630, 'ding'], [Q.power, 'pop'], [Q.arabia, 'pop'], [Q.calif, 'draw'], [Q.egypt, 'draw'], [Q.persia, 'draw'], [Q.persia + 0.8, 'bonk'], [Q.stretch, 'draw'],
    [Q.nafr, 'type'], [Q.casia, 'type'], [Q.never, 'stamp'], [Q.navy, 'pop'], [Q.navy + 0.5, 'pop'], [Q.notsafe, 'stamp'], [Q.c672, 'ding'], [Q.refugee, 'draw'], [Q.name, 'slide'],
    [Q.arch, 'type'], [Q.secret, 'pop'], [Q.liquid, 'wipe'], [Q.greek, 'stamp'], [Q.burning, 'slide'], [Q.pumped, 'pop'], [Q.pumped + 0.7, 'scratch'], [Q.sticks, 'pop'], [Q.keeps, 'pop'],
    [Q.water, 'stamp'], [Q.recipe, 'slide'], [Q.state, 'stamp'], [Q.workers, 'pop'], [Q.workers + 0.5, 'pop'], [Q.workers + 1.0, 'pop'], [Q.capture, 'slide'], [Q.cant, 'stamp'],
    [Q.lost, 'stamp'], [Q.today, 'type'], [Q.nosure, 'type'], [Q.s670, 'wipe'], [Q.sends, 'draw'], [Q.cyz, 'pop'], [Q.marmara, 'pop'], [Q.spring, 'draw'], [Q.winter, 'draw'], [Q.meet, 'scratch'],
    [Q.burn, 'pop'], [Q.y678, 'ding'], [Q.gives, 'stamp'], [Q.storm, 'rumble'], [Q.argue, 'type'], [Q.loose, 'pop'], [Q.earlier, 'pop'], [Q.survives, 'ding'], [Q.y40, 'ding'],
    [Q.once, 'stamp'], [Q.maslama, 'slide'], [Q.crosses, 'draw'], [Q.digs, 'pop'], [Q.fleet, 'draw'], [Q.sources, 'slide'], [Q.n120, 'pop'], [Q.n1800, 'pop'], [Q.inflated, 'pop'],
    [Q.largest, 'type'], [Q.inside, 'wipe'], [Q.leo, 'slide'], [Q.n15, 'pop'], [Q.afleet, 'draw'], [Q.gfire, 'scratch'], [Q.part, 'bonk'], [Q.rest, 'type'], [Q.food, 'draw'],
    [Q.wint, 'wipe'], [Q.harsh, 'pop'], [Q.snow, 'type'], [Q.tents, 'pop'], [Q.foodout, 'pop'], [Q.famine, 'pop'], [Q.sprg, 'wipe'], [Q.sprg + 0.5, 'draw'], [Q.xian, 'type'],
    [Q.desert, 'draw'], [Q.captured, 'bonk'], [Q.ally, 'draw'], [Q.bulgars, 'draw'], [Q.bulgars + 1.2, 'bonk'], [Q.chron, 'slide'], [Q.aug15, 'ding'], [Q.lifted, 'ding'],
    [Q.storms, 'rumble'], [Q.five, 'slide'], [Q.exag, 'pop'], [Q.real, 'stamp'], [Q.neverAgain, 'stamp'], [Q.important, 'type'], [Q.stopped, 'draw']];
  return { moves, cityMoves, sfx, shakes: [[Q.storm, Q.storm + 1.4, 5], [Q.storms, Q.storms + 1.2, 5]] };
}

export function draw(K, t) {
  const { ctx, W, H, U, im, C, ea } = K;
  const S = K.S, CS = K.CS;
  const cu = (t0, d = 1.0) => clamp((t - t0) / d);
  let cin = 0, mini = 1;

  // ---------------------------------------------------------------- 400–423: the Caliphate comes out of Arabia and builds a navy (map 05)
  if (t < Q.c672 + 1.6) {
    const e = Q.c672 + 1.2;
    K.date('g_630s', Q.s630, Q.c672 - 0.2);
    const rv = clamp((t - Q.armies) / 9.0);
    K.terr(null, GOLD, ea(Q.armies, e, 0.5, 0.6) * 0.92, { img: 'terr_Early_Caliphate_Editorial.png', plate: '05', reveal: [MECCA[0], MECCA[1], rv * rv * 0.9 + 0.08] });
    K.P(MECCA, 'ARABIA', Q.arabia, e, { side: 'right', size: 22 });
    { const [x, y] = S(ARAB); K.flag('g_Arabs_Symbolic_Standard', x + 14 * U, y - 46 * U, 40, Q.power, e);
      K.G('g_Arabs_Map_Badge', x + 150 * U, y + 40 * U, 150, Q.power + 0.4, e);
      K.A('Caliphate_Infantry', x + 175 * U, y + 140 * U, 64, 5, Q.armies, e, { gap: 0.45 }); }
    { const [x, y] = S([50.5, 28.0]); K.G('g_The_Caliphate', x, y, 330, Q.calif, e); }
    K.P(CPL, '', Q.s630 + 1.0, e, { star: true });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 62 * U, 34, Q.s630 + 1.1, Q.egypt + 1.0); }
    K.RT('05_Arabia_to_Syria', Q.syria - 0.3, e, { dur: 1.2, width: 10 });
    K.P(SYR, 'SYRIA', Q.syria, e, { side: 'left', size: 20 });
    K.RT('05_Arabia_to_Egypt', Q.egypt - 0.3, e, { dur: 1.2, width: 10 });
    K.P(EGY, 'EGYPT', Q.egypt, e, { side: 'left', size: 20 });
    K.T(W / 2, 170 * U, 'TAKEN FROM THE ROMANS', Q.egypt + 0.5, Q.conquer, { kind: 'red', size: 28, flag: K.labarum });
    K.RT('05_Arabia_to_Persia', Q.conquer, e, { dur: 1.4, width: 10 });
    { const [x, y] = S(PERSIA); K.G('g_Persians_Map_Badge', x, y - 60 * U, 140, Q.conquer + 0.6, Q.decades);
      K.burst('g_Arrow_Shatter_Burst', x, y - 60 * U, 200, Q.persia + 0.6, 0.9); }
    K.T(W / 2, 170 * U, 'THE WHOLE PERSIAN EMPIRE', Q.persia, Q.decades, { kind: 'gold', size: 28 });
    K.RT('05_Across_North_Africa', Q.stretch, e, { dur: 1.8, width: 10 });
    { const [x, y] = S([5.0, 31.5]); K.T(x, y, 'NORTH AFRICA', Q.nafr, e, { kind: 'gold', size: 24 }); }
    { const [x, y] = S([54.5, 39.5]); K.T(x, y, 'CENTRAL ASIA', Q.casia, e, { kind: 'gold', size: 24 }); }
    K.T(W / 2, 150 * U, 'SOMETHING PERSIA NEVER DID', Q.never, Q.navy + 1.2, { kind: 'white', size: 28 });
    // the navy
    [[[33.0, 33.6], 0], [[29.4, 32.3], 0.3], [[24.0, 33.4], 0.6]].forEach(([ll, d], i) => { const [x, y] = S(ll); K.I('Caliphate_Galley', x, y, 58, Q.navy + d, e, { bob: 4, flip: i === 2 }); });
    K.RT('05_Caliphate_Fleet_North', Q.navy + 0.8, e, { dur: 1.4, width: 9 });
    { const [x, y] = S([22.5, 37.0]); K.G('g_Arabs_Route_Arrow', x, y, 170, Q.navy + 1.0, e, { nobox: true }); }
    K.T(W / 2, 150 * U, 'THE SEA IS NO LONGER SAFE', Q.notsafe, e, { kind: 'red', size: 30 });
    K.G('g_Sea_Failed', W - 205 * U, 118 * U, 110, Q.notsafe + 0.3, e);
  }
  // ---------------------------------------------------------------- 423–432: c. 672 — Kallinikos comes from Syria with a secret
  if (t > Q.c672 - 0.4 && t < Q.liquid + 0.8) {
    const e = Q.liquid + 0.6;
    K.date('g_c672', Q.c672 + 0.2, e);
    K.P(CPL, 'CONSTANTINOPLE', Q.c672 + 0.8, e, { star: true, side: 'left', size: 22 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 62 * U, 36, Q.refugee, e); }
    K.P(SYR, 'SYRIA', Q.c672 + 1.0, e, { side: 'right', size: 22 });
    K.RT('05_Kallinikos_from_Syria', Q.refugee, e, { dur: 2.0, width: 10 });
    { const p = K.routePt('05_Kallinikos_from_Syria', clamp((t - Q.refugee) / 2.0)); const [x, y] = S(p); K.D('p_Kallinikos', x, y + 75 * U, 46, '', Q.refugee + 0.2, e); }
    K.card('card_Kallinikos', Q.name - 0.2, e, { w: 260, y: 170 });
    { const [x, y] = S([33.5, 39.0]); K.T(x, y, 'ARCHITECT', Q.arch, e, { kind: 'gold', size: 26 }); }
    { const [x, y] = S(CPL); K.I('Recipe_Sealed_and_Locked', x + 40 * U, y + 190 * U, 110, Q.secret, e); K.T(x + 40 * U, y + 230 * U, 'A SECRET', Q.secret + 0.3, e, { kind: 'red', size: 24 }); }
  }
  // ---------------------------------------------------------------- 432–461: Greek fire and its secret (showcase over the city at dawn, blurred)
  const gf = K.full('bg_Dawn_Constantinople.jpg', Q.liquid, Q.s670 + 0.1, { blur: 10, bright: 0.45, fi: 0.5, fo: 0.4, push: 0.004 });
  if (gf > 0) {
    const sh = ea(Q.liquid + 0.2, Q.recipe + 0.3, 0.3, 0.4);
    K.T(W / 2, 120 * U, 'LIQUID FIRE', Q.liquid + 0.3, Q.greek - 0.1, { kind: 'gold', size: 34 });
    K.G('g_Greek_Fire', W / 2, 120 * U, 380, Q.greek, Q.s670, { glow: 'rgba(240,122,42,0.8)' });
    // the ship that fires it, and the enemy ship that burns
    K.I('Byzantine_Dromon', 560 * U, 900 * U, 380, Q.liquid + 0.4, Q.recipe + 0.3, { bob: 6, alpha: sh });
    K.I('Caliphate_Galley', 1450 * U, 930 * U, 330, Q.burning, Q.recipe + 0.3, { bob: 6, flip: true, alpha: sh });
    K.G('g_Bronze_Prow_Detail', 840 * U, 700 * U, 230, Q.pumped, Q.recipe + 0.3, { alpha: sh });
    { const u = ease(clamp((t - Q.pumped - 0.6) / 0.6)); if (u > 0) K.G('g_Fire_Plume', lerp(900, 1080, u) * U, 700 * U, 330 * (0.4 + 0.6 * u), Q.pumped + 0.6, Q.recipe + 0.3, { alpha: sh, nobox: true, pop: false }); }
    K.G('g_Fire_On_Water', 1450 * U, 740 * U, 250, Q.sticks, Q.recipe + 0.3, { alpha: sh, nobox: true });
    K.G('g_Fire_On_Water', 1150 * U, 990 * U, 230, Q.keeps, Q.recipe + 0.3, { alpha: sh, nobox: true });
    const tag = (txt, a, b, kind = 'white') => K.T(W / 2, 220 * U, txt, a, b, { kind, size: 28 });
    tag('A BURNING LIQUID', Q.burning, Q.pumped - 0.1);
    tag('PUMPED THROUGH A TUBE ON THE BOW', Q.pumped, Q.sticks - 0.1, 'gold');
    tag('IT STICKS TO SHIPS', Q.sticks, Q.keeps - 0.1, 'red');
    tag('IT KEEPS BURNING ON THE WATER', Q.keeps, Q.water - 0.1, 'red');
    tag('WATER DOES NOT PUT IT OUT', Q.water, Q.recipe + 0.2, 'red');
    // the state secret
    const sa = ea(Q.recipe + 0.2, Q.s670 + 0.1, 0.4, 0.4);
    K.I('Recipe_Sealed_and_Locked', W / 2, 760 * U, 340, Q.recipe + 0.3, Q.lost + 1.0, { alpha: sa });
    K.G('g_State_Secret', W / 2, 220 * U, 400, Q.state, Q.workers - 0.1);
    K.G('g_Locked_Secret', W / 2 - 330 * U, 560 * U, 120, Q.state + 0.3, Q.lost + 1.0);
    K.T(W / 2, 220 * U, 'WORKERS KNOW ONLY THEIR OWN PART', Q.workers, Q.capture - 0.1, { kind: 'gold', size: 28 });
    [[400, 440, 'PART 1'], [W / U / 2, 340, 'PART 2'], [1520, 440, 'PART 3']].forEach(([x, y, s], i) => K.T(x * U, y * U, s, Q.workers + 0.5 + i * 0.5, Q.capture - 0.1, { kind: 'blue', size: 24 }));
    K.I('Caliphate_Infantry', 380 * U, 1040 * U, 400, Q.capture, Q.lost + 1.0, { alpha: sa });
    K.G('g_Bronze_Prow_Detail', 1450 * U, 820 * U, 230, Q.capture + 0.3, Q.lost + 1.0);
    K.T(W / 2, 220 * U, 'ENEMIES CAPTURE THE EQUIPMENT…', Q.capture, Q.cant - 0.1, { kind: 'white', size: 28 });
    K.T(W / 2, 220 * U, '…AND CAN\'T MAKE IT WORK', Q.cant, Q.guarded - 0.1, { kind: 'red', size: 28 });
    K.G('g_Legend_Question_Marker', 700 * U, 400 * U, 90, Q.cant + 0.3, Q.lost + 1.0);
    K.T(W / 2, 220 * U, 'GUARDED SO WELL…', Q.guarded, Q.lost - 0.1, { kind: 'white', size: 28 });
    K.T(W / 2, 220 * U, '…IT IS LOST FOREVER', Q.lost, Q.today - 0.1, { kind: 'red', size: 30 });
    // today: probably petroleum
    const pa = ea(Q.today, Q.s670 + 0.1, 0.3, 0.4);
    if (pa > 0) { K.dim(0.25 * pa); }
    K.T(W / 2, 470 * U, 'TODAY: MAINLY PETROLEUM?', Q.today + 0.3, Q.s670, { kind: 'gold', size: 34 });
    K.G('g_Legend_Question_Marker', W / 2, 640 * U, 130, Q.today + 0.3, Q.s670);
    K.G('g_Fire_Plume', W / 2 - 330 * U, 650 * U, 260, Q.petrol - 0.4, Q.s670); K.G('g_Fire_On_Water', W / 2 + 330 * U, 660 * U, 230, Q.petrol + 0.2, Q.s670); K.T(W / 2, 330 * U, 'THE EXACT RECIPE IS LOST', Q.today + 1.6, Q.petrol - 0.2, { kind: 'white', size: 24 });
    K.T(W / 2, 820 * U, 'NO ONE KNOWS FOR SURE', Q.nosure, Q.s670, { kind: 'white', size: 30 });
    cin = gf;
  }
  // ---------------------------------------------------------------- 461–494: siege 2 — the 670s: the base at Cyzicus (map 06)
  if (t > Q.s670 - 0.6 && t < Q.y40 + 1.4) {
    mini = 0;
    const e = Q.y40 + 1.0;
    K.date('g_674_678', Q.s670, Q.y678 - 0.2);
    K.siege(2, Q.s670 + 0.3, e);
    K.P(CPL, 'CONSTANTINOPLE', Q.s670 + 0.3, e, { star: true, side: 'left', size: 22 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 62 * U, 36, Q.s670 + 0.5, e); }
    K.Q([25.6, 39.65], CYZ, Q.sends, Q.spring, { color: GOLD, bend: -0.15, dur: 1.2, width: 10 });
    { const [x, y] = S([26.3, 40.0]); K.flag('g_Arabs_Symbolic_Standard', x + 14 * U, y - 46 * U, 38, Q.sends + 0.3, Q.home); K.G('g_Arabs_Map_Badge', x + 20 * U, y + 100 * U, 140, Q.sends + 0.5, Q.home); }
    K.P(CYZ, 'CYZICUS', Q.spring - 0.1, e, { side: 'left', size: 22 }); K.P(CYZ, '', Q.cyz, Q.spring);
    { const [x, y] = S(CYZ); K.G('g_Cyzicus', x + 20 * U, y + 110 * U, 230, Q.base + 0.2, Q.spring - 0.1);
      K.I('Caliphate_Galley', x + 70 * U, y - 10 * U, 60, Q.base + 0.5, e, { bob: 3 }); }
    { const [x, y] = S([28.35, 40.78]); K.G('g_Sea_of_Marmara', x, y, 260, Q.marmara, Q.meet - 0.2); }
    // every spring out, every winter back
    K.RT('06_Cyzicus_Spring_Advance', Q.spring, Q.meet + 3, { dur: 1.4, width: 10 });
    K.ride('Caliphate_Galley', '06_Cyzicus_Spring_Advance', (t - Q.spring) / 1.6, 56, Q.spring + 0.1, Q.winter, { flip: false });
    { const [x, y] = S([28.6, 40.62]); K.G('g_Spring_Advance', x, y + 50 * U, 290, Q.spring + 0.4, Q.winter + 1.0); }
    K.RT('06_Cyzicus_Autumn_Return', Q.winter, Q.meet + 3, { dur: 1.4, width: 10, alpha: 0.85 });
    K.ride('Caliphate_Galley', '06_Cyzicus_Autumn_Return', (t - Q.winter) / 1.6, 56, Q.winter + 0.1, Q.first, { flip: true });
    { const [x, y] = S([27.35, 40.9]); K.G('g_Autumn_Return', x, y, 290, Q.winter + 0.4, Q.first + 1.0); }
    // Greek fire meets the Arab ships
    { const [x, y] = S([29.05, 40.86]); K.I('Byzantine_Dromon', x, y, 70, Q.first, Q.y678, { bob: 4, flip: true }); K.G('g_Greek_Fire', x + 10 * U, y + 60 * U, 220, Q.meet, Q.burn + 1.6); }
    [[[28.62, 40.82], 0], [[28.4, 40.72], 0.4], [[28.75, 40.68], 0.8]].forEach(([ll, d]) => { const [x, y] = S(ll); K.I('Caliphate_Galley', x, y, 54, Q.meet + 0.2 + d * 0.5, Q.y678 + 0.5, { bob: 3 });
      K.G('g_Fire_On_Water', x, y - 30 * U, 110, Q.burn + d, Q.y678 + 0.5, { nobox: true }); });
    { const [x, y] = S([28.62, 40.82]); K.T(x - 60 * U, y + 120 * U, 'ARAB SHIPS BURN', Q.burn + 0.2, Q.y678 + 0.3, { kind: 'red', size: 24 }); }
    // 678: the Caliphate gives up; a storm wrecks the fleet on the way home
    K.date('g_678', Q.y678, Q.argue);
    K.T(W / 2, 170 * U, 'THE CALIPHATE GIVES UP', Q.gives, Q.storm + 1.2, { kind: 'gold', size: 28 });
    K.Q(CYZ, [26.75, 40.1], Q.home, Q.argue + 0.5, { color: GOLD, dash: [14, 10], bend: 0.2, dur: 1.0, width: 9 });
    { const [x, y] = S([26.85, 40.12]); K.G('g_Weather_Storm', x, y - 90 * U, 160, Q.storm, Q.argue + 0.5); K.G('g_Sinking_Ship_Wake', x, y + 40 * U, 170, Q.storm + 0.5, Q.argue + 0.5, { nobox: true }); }
    // how big was it?
    K.G('g_Blockade_Debated', W / 2, 170 * U, 440, Q.argue, Q.survives - 0.1);
    { const [x, y] = S(CPL); K.G('g_Legend_Question_Marker', x - 150 * U, y + 130 * U, 80, Q.argue + 0.5, Q.survives); }
    { const [x, y] = S([28.95, 40.55]); K.T(x, y, 'A LOOSE BLOCKADE?', Q.loose, Q.survives, { kind: 'blue', size: 24 }); K.T(x, y + 70 * U, 'A FEW YEARS EARLIER?', Q.earlier, Q.survives, { kind: 'blue', size: 24 }); }
    K.G('g_Result_Holds', W / 2, 170 * U, 420, Q.survives, e);
  }
  // ---------------------------------------------------------------- 494–526: siege 3 — 717: Maslama's army and the great fleet (map 06)
  if (t > Q.y40 - 0.4 && t < Q.inside + 0.4) {
    mini = 0;
    const e = Q.inside + 0.2;
    K.date('g_717_718', Q.y40 + 0.2, e);
    K.siege(3, Q.back, e);
    K.P(CPL, 'CONSTANTINOPLE', Q.y40 + 0.6, e, { star: true, side: 'right', size: 22 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 62 * U, 36, Q.y40 + 0.8, e); }
    K.T(W / 2, 170 * U, 'ONCE AND FOR ALL', Q.once, Q.summer + 1.0, { kind: 'red', size: 30 });
    K.card('card_Maslama', Q.maslama - 0.2, Q.sources - 0.2, { w: 250, y: 170 });
    K.T(W / 2, 170 * U, 'THE CALIPH\'S BROTHER', Q.brother, Q.crosses + 1.0, { kind: 'gold', size: 28 });
    K.RT('06_717_Land_Force', Q.crosses - 0.2, e, { dur: 1.6, width: 11 });
    K.ride('Caliphate_Infantry', '06_717_Land_Force', (t - Q.crosses + 0.2) / 1.6, 60, Q.crosses, Q.digs + 0.4, { bob: 0 });
    { const [x, y] = S([27.6, 41.25]); K.G('g_Europe', x, y, 230, Q.crosses + 0.6, Q.fleet); }
    { const [x, y] = S([28.7, 41.12]); K.A('Caliphate_Infantry', x, y, 64, t > Q.n120 ? 8 : 5, Q.digs, e, { gap: 0.42 }); K.flag('g_Arabs_Symbolic_Standard', x - 90 * U, y - 110 * U, 36, Q.digs + 0.2, e); }
    { const [x, y] = S([28.7, 41.12]); K.T(x - 70 * U, y + 80 * U, 'DUG IN AT THE LAND WALLS', Q.digs + 0.3, Q.sources, { kind: 'red', size: 22 }); K.T(x - 70 * U, y + 80 * U, '120,000 MEN?', Q.n120 + 0.2, e, { kind: 'gold', size: 24 }); }
    K.RT('06_717_Naval_Force', Q.fleet, e, { dur: 2.0, width: 11 });
    [0, 0.35, 0.7].forEach((d, i) => K.ride('Caliphate_Galley', '06_717_Naval_Force', Math.min(0.86 - i * 0.07, (t - Q.fleet - d) / 2.4), 54, Q.fleet + d, e, {}));
    { const [x, y] = S([27.9, 40.75]); K.G('g_Sea_of_Marmara', x, y + 60 * U, 250, Q.fleet + 0.6, Q.sources); }
    // the claimed numbers
    K.G('g_718_Fleet_And_Army', 1500 * U, 960 * U, 460, Q.sources + 0.4, e);
    { const [x, y] = S([29.7, 40.4]); K.G('g_Arabs_Map_Badge', x, y - 90 * U, 150, Q.back + 0.2, Q.crosses + 0.4); K.A('Caliphate_Infantry', x, y + 30 * U, 64, 5, Q.back + 0.6, Q.crosses + 0.4, { gap: 0.42 });
      K.flag('g_Arabs_Symbolic_Standard', x + 110 * U, y - 40 * U, 34, Q.back + 0.4, Q.crosses + 0.4); K.T(x, y + 110 * U, 'SUMMER 717', Q.summer, Q.crosses + 0.4, { kind: 'gold', size: 24 }); }
    [[[27.7, 40.65], 0], [[27.95, 40.55], 0.2], [[28.2, 40.62], 0.4], [[27.5, 40.52], 0.6], [[28.4, 40.5], 0.8]].forEach(([ll, d], i) => { const [x, y] = S(ll); K.I('Caliphate_Galley', x, y, 46, Q.n1800 + d, e, { bob: 3, flip: i % 2 === 1 }); });
    { const [x, y] = S([27.95, 40.42]); K.T(x, y + 10 * U, '1,800 SHIPS?', Q.n1800 + 0.4, e, { kind: 'gold', size: 26 }); }
    K.G('g_Legend_Question_Marker', 1200 * U, 960 * U, 80, Q.inflated + 0.3, e);
    K.T(700 * U, 1000 * U, 'PROBABLY INFLATED', Q.inflated + 0.2, Q.largest - 0.1, { kind: 'red', size: 28 });
    K.T(700 * U, 1000 * U, 'ONE OF THE LARGEST ATTACKS OF THE AGE', Q.largest, e, { kind: 'gold', size: 28 });
  }
  // ---------------------------------------------------------------- 526–546: inside — Leo III, Greek fire on the approach, food by sea (city schematic)
  const cA = ea(Q.inside - 0.6, Q.wint + 0.5, 0.5, 0.5);
  if (cA > 0) {
    K.cityBase(cA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => cA * ea(t0, t1, fi, fo);
    const END = Q.wint + 0.6;
    K.CL('Historic_City_Triangle_Gold', 1, cA, { fa: 0.4 });
    K.CL('Land_Walls_Glow', cu(Q.inside, 1.0), q(Q.inside, END, 0.1, 0.01), { glow: '#f0c273' });
    { const [x, y] = CS(880, 600); K.flag(K.labarum, x, y, 40, Q.inside + 0.3, END); }
    K.card('card_Leo_III', Q.leo - 0.3, Q.n15 + 1.4, { w: 250, y: 170 });
    K.T(W / 2, 96 * U, 'ON THE THRONE FOR A FEW MONTHS', Q.months, Q.afleet - 0.2, { kind: 'gold', size: 28 });
    { const [x, y] = CS(700, 620); K.D('p_Leo_III', x, y, 52, 'LEO III', Q.months + 0.5, END); }
    K.G('g_718_Defenders', 1560 * U, 960 * U, 440, Q.n15, Q.afleet + 0.6);
    { const [x, y] = CS(560, 560); K.A('Byzantine_Defender', x, y, 80, 3, Q.n15 + 0.3, END, { gap: 0.5 }); }
    { const [x, y] = CS(180, 650); K.A('Caliphate_Infantry', x, y, 80, 5, Q.inside + 0.6, END, { gap: 0.42 }); K.flag('g_Arabs_Symbolic_Standard', x - 70 * U, y - 130 * U, 34, Q.inside + 0.8, END); }
    // the Arab fleet sails up toward the city — and meets Greek fire
    K.CL('Arab_Fleet_Approach_717', cu(Q.afleet, 1.2), q(Q.afleet, END));
    [0, 0.5].forEach((d, i) => { const u = clamp((t - Q.afleet - d) / 2.2); const [x, y] = CS(lerp(1640, 1560, u) - i * 90, lerp(1040, 800, u) + i * 40); K.I('Caliphate_Galley', x, y, 74, Q.afleet + d, Q.part + 2.0, { bob: 4 }); });
    { const [x, y] = CS(1600, 600); K.I('Byzantine_Dromon', x, y, 84, Q.gfire - 0.3, END, { bob: 4, flip: true }); }
    { const u = ease(clamp((t - Q.gfire) / 0.5)); const [x, y] = CS(1590, 690); if (u > 0) K.G('g_Fire_Plume', x, y + 20 * U, 200 * (0.4 + 0.6 * u), Q.gfire, Q.part + 1.0, { nobox: true, pop: false, alpha: cA }); }
    [[1560, 800], [1470, 840]].forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy); K.G('g_Fire_On_Water', x, y - 30 * U, 150, Q.part + i * 0.3, Q.food + 1.0, { nobox: true, alpha: cA }); });
    K.T(W / 2, 96 * U, 'PART OF THE FLEET BURNS', Q.part, Q.rest - 0.1, { kind: 'red', size: 30 });
    K.T(W / 2, 96 * U, 'THEY CAN\'T BLOCK THE CITY BY SEA', Q.rest, Q.wint + 0.4, { kind: 'blue', size: 28 });
    const hud = (n, i, t0) => K.G(n, W - (330 - i * 125) * U, 118 * U, 108, t0, END, { alpha: cA });
    hud('g_Walls_Lit', 0, Q.rest + 0.2); hud('g_Sea_Lit', 1, Q.rest + 0.5); hud('g_Chain_Lit', 2, Q.rest + 0.8);
    K.CL('Supply_Ships_Open_Sea', cu(Q.food, 1.2), q(Q.food, END), { glow: '#8fdcf5' });
    { const u = clamp((t - Q.food) / 1.8); const [x, y] = CS(lerp(1440, 1520, u), lerp(925, 700, u)); K.I('Byzantine_Dromon', x, y, 64, Q.food + 0.1, END, { bob: 3 }); }
    { const [x, y] = CS(1180, 640); K.I('Food_Supply_Stores', x, y, 110, Q.food + 0.9, END); }
    cin = cA;
  }
  // ---------------------------------------------------------------- 546–560: the winter of 717–718 in the camp outside the walls
  const wa = K.full('bg_Camp_Winter_718.jpg', Q.wint, Q.sprg - 0.2, { fi: 0.6, fo: 0.5, push: 0.010 });
  if (wa > 0) {
    K.snow(wa * clamp(0.5 + (t - Q.wint) / 6));
    K.G('g_718_Winter', 1500 * U, 950 * U, 460, Q.harsh, Q.sprg - 0.3);
    K.G('g_Thermometer_Falling', 260 * U, 260 * U, 150, Q.harsh + 0.3, Q.sprg - 0.3);
    K.T(W / 2, 120 * U, 'ONE OF THE HARSHEST WINTERS', Q.harsh, Q.snow - 0.1, { kind: 'blue', size: 30 });
    K.T(W / 2, 120 * U, 'SNOW FOR MORE THAN 3 MONTHS', Q.snow, Q.tents - 0.1, { kind: 'white', size: 30 });
    K.I('Umayyad_Winter_Camp', 620 * U, 1030 * U, 300, Q.tents, Q.sprg - 0.3);
    K.A('Caliphate_Infantry', 1050 * U, 1050 * U, 200, 3, Q.tents + 0.4, Q.sprg - 0.3, { gap: 0.55 });
    K.T(W / 2, 120 * U, 'THE BESIEGERS ARE OUTSIDE, IN TENTS', Q.tents, Q.foodout - 0.1, { kind: 'gold', size: 30 });
    K.G('g_Food_Supply_Fade', 1500 * U, 600 * U, 170, Q.foodout, Q.sprg - 0.3);
    K.T(W / 2, 120 * U, 'FOOD RUNS OUT', Q.foodout, Q.famine - 0.1, { kind: 'red', size: 32 });
    K.G('g_Plague_Map_Token', 1500 * U, 380 * U, 120, Q.famine + 0.2, Q.sprg - 0.3);
    K.T(W / 2, 120 * U, 'FAMINE AND DISEASE', Q.famine, Q.sprg - 0.3, { kind: 'red', size: 32 });
    cin = Math.max(cin, wa);
  }
  // ---------------------------------------------------------------- 560–570: spring — two fleets from Egypt; Christian sailors desert (map 05)
  if (t > Q.sprg - 0.6 && t < Q.ally + 1.6) {
    const e = Q.ally + 1.2;
    K.P(EGY, 'EGYPT', Q.sprg + 0.2, e, { side: 'left', size: 22 });
    K.P(CPL, 'CONSTANTINOPLE', Q.sprg + 0.3, e, { star: true, side: 'left', size: 20 });
    K.RT('05_Two_Egyptian_Fleets', Q.sprg + 0.4, e, { dur: 1.6, width: 10 });
    K.RT('05_Egyptian_Fleet_Second', Q.sprg + 0.9, e, { dur: 1.6, width: 10 });
    { const [x, y] = S([26.3, 34.2]); K.G('g_Egyptian_Reinforcements', x, y, 380, Q.sprg + 1.0, e); }
    const desert = ease(clamp((t - Q.desert) / 0.8));
    [['05_Two_Egyptian_Fleets', 0], ['05_Egyptian_Fleet_Second', 0.5]].forEach(([r, d], i) => { const u = clamp((t - Q.sprg - 0.4 - d) / 3.0) * 0.55 + desert * 0.25;
      const [x, y] = S(K.routePt(r, u)); K.I('Caliphate_Galley', x, y, 56, Q.sprg + 0.5 + d, e, { bob: 3 });
      K.G('g_Fire_On_Water', x, y - 30 * U, 100, Q.captured + i * 0.4, e, { nobox: true });
      if (t > Q.desert) K.flag(K.labarum, x + 40 * U, y - 80 * U, 28, Q.desert + 0.3 + i * 0.3, e); });
    { const [x, y] = S([35.6, 30.4]); K.T(x + 40 * U, y, 'EGYPTIAN CHRISTIANS', Q.xian + 0.4, e, { kind: 'blue', size: 24, flag: K.labarum }); }
    K.T(W / 2 + 380 * U, 170 * U, 'THEY DESERT TO THE BYZANTINES', Q.desert, Q.captured - 0.1, { kind: 'gold', size: 28 });
    K.T(W / 2 + 380 * U, 170 * U, 'CAPTURED OR BURNED', Q.captured, Q.ally + 0.3, { kind: 'red', size: 30 });
  }
  // ---------------------------------------------------------------- 570–583: an unexpected ally — the Bulgars attack the Arab camp; 15 August 718 (map 07)
  if (t > Q.ally - 0.4 && t < Q.storms + 1.2) {
    const e = Q.storms + 0.8;
    K.P(CPL, 'CONSTANTINOPLE', Q.ally + 0.8, e, { star: true, side: 'right', size: 20 });
    { const [x, y] = S([28.6, 41.15]); K.I('Umayyad_Winter_Camp', x - 30 * U, y + 10 * U, 70, Q.ally + 1.0, e); K.flag('g_Arabs_Symbolic_Standard', x - 110 * U, y - 70 * U, 30, Q.ally + 1.2, e); }
    K.RT('07_718_Bulgar_Relief', Q.bulgars - 0.4, e, { dur: 1.6, width: 11 });
    K.ride('Bulgar_Cavalry', '07_718_Bulgar_Relief', Math.min(0.86, (t - Q.bulgars + 0.4) / 1.6), 74, Q.bulgars - 0.3, e, { bob: 0, flip: true });
    { const [x, y] = S([26.0, 44.13]); K.flag('g_Bulgars_Symbolic_Standard', x + 14 * U, y - 46 * U, 40, Q.ally + 0.6, e);
      K.G('g_Bulgars', x - 170 * U, y + 30 * U, 230, Q.bulgars, e);
      K.G('g_Bulgars_Map_Badge', x - 170 * U, y + 125 * U, 140, Q.bulgars + 0.3, e);
      K.A('Bulgar_Cavalry', x + 40 * U, y + 150 * U, 70, 4, Q.ally + 0.9, e, { gap: 0.45 }); }
    K.T(W / 2, 150 * U, 'AN UNEXPECTED ALLY', Q.ally + 0.4, Q.bulgars, { kind: 'gold', size: 30 });
    K.card('card_Tervel', Q.bulgars, Q.aug15 - 0.2, { w: 240, y: 170 });
    { const [x, y] = S([28.6, 41.15]); K.burst('g_Arrow_Shatter_Burst', x - 30 * U, y - 30 * U, 170, Q.bulgars + 1.2, 0.9); K.burst('g_Smoke_Puff', x - 30 * U, y - 40 * U, 160, Q.bulgars + 1.5, 1.4); }
    { const [x, y] = S([27.0, 42.7]); K.G('g_Bulgars_Route_Arrow', x, y, 160, Q.bulgars + 0.6, e, { nobox: true }); }
    K.G('g_Bulgars_Chronicle_Claims', 1480 * U, 720 * U, 440, Q.chron, e);
    K.T(W / 2, 150 * U, 'THE BULGARS ATTACK THE ARAB CAMP', Q.bulgars + 0.6, Q.aug15 - 0.2, { kind: 'red', size: 28 });
    K.date('g_718_08_15', Q.aug15, e, 300);
    K.G('g_The_Walls_Hold', W / 2, 200 * U, 360, Q.lifted, e);
  }
  // ---------------------------------------------------------------- 583–594: storms on the way home — five ships back? (map 06)
  if (t > Q.storms - 0.5 && t < Q.neverAgain + 1.8) {
    mini = 0;
    const e = Q.neverAgain + 0.4;
    K.RT('06_718_Retreat_Via_Marmara', Q.storms - 0.2, e, { dur: 1.4, width: 11 });
    K.ride('Caliphate_Galley', '06_718_Retreat_Via_Marmara', (t - Q.storms) / 2.0, 56, Q.storms, e, {});
    { const [x, y] = S([26.75, 40.1]); K.G('g_Weather_Storm', x, y - 110 * U, 170, Q.storms + 0.5, e); K.G('g_Sinking_Ship_Wake', x + 60 * U, y + 30 * U, 170, Q.storms + 1.0, e, { nobox: true }); }
    { const [x, y] = S([27.4, 40.35]); K.G('g_Sinking_Ship_Wake', x, y, 150, Q.storms + 1.4, e, { nobox: true }); }
    K.G('g_718_Ships_Return', 1500 * U, 960 * U, 440, Q.five - 0.2, e);
    K.G('g_Legend_Question_Marker', 1220 * U, 960 * U, 80, Q.exag + 0.2, e);
    K.T(W / 2, 170 * U, 'PROBABLY EXAGGERATED', Q.exag, Q.real - 0.1, { kind: 'white', size: 28 });
    K.T(W / 2, 170 * U, 'BUT THE DISASTER IS REAL', Q.real, e, { kind: 'red', size: 30 });
    K.P(CPL, 'CONSTANTINOPLE', Q.storms + 0.2, e, { star: true, side: 'left', size: 22 });
  }
  // ---------------------------------------------------------------- 594–604: never again; one of the most important battles — it stopped the advance into Europe
  if (t > Q.neverAgain - 0.4 && t < Q.next + 0.8) {
    const e = Q.next + 0.5;
    K.terr(null, GOLD, ea(Q.neverAgain + 0.6, e, 0.6, 0.5) * 0.8, { img: 'terr_Early_Caliphate_Editorial.png', plate: '05' });
    K.P(CPL, 'CONSTANTINOPLE', Q.neverAgain + 1.0, e, { star: true, side: 'left', size: 22 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 62 * U, 36, Q.neverAgain + 1.1, e); }
    { const [x, y] = S([37.5, 33.6]); K.G('g_Arabs_Map_Badge', x, y, 150, Q.neverAgain + 0.8, e); K.burst('g_Arrow_Shatter_Burst', x, y, 200, Q.neverAgain + 1.6, 0.9); }
    K.siege(3, Q.neverAgain + 0.4, e);
    K.T(W / 2, 150 * U, 'NEVER AGAIN', Q.neverAgain + 1.0, Q.important - 0.1, { kind: 'red', size: 32 });
    { const [x, y] = S(CPL); K.T(x - 30 * U, y + 90 * U, 'NO MORE ATTEMPTS ON THE CITY', Q.neverAgain + 2.1, e, { kind: 'white', size: 22, align: 'right' }); }
    K.G('g_Result_Holds', 300 * U, 600 * U, 380, Q.important - 1.5, e);
    K.T(W / 2, 150 * U, 'ONE OF THE MOST IMPORTANT BATTLES IN HISTORY', Q.important, e, { kind: 'gold', size: 28 });
    // the stopped advance: an arrow from Anatolia toward Europe, blocked at the city
    K.Q([33.5, 38.6], [29.6, 40.9], Q.stopped - 0.2, e, { color: GOLD, bend: -0.15, dur: 0.8, width: 12, head: false });
    { const [x, y] = S([29.45, 40.95]); const u = ease(clamp((t - Q.stopped - 0.5) / 0.4)); if (u > 0) { ctx.save(); ctx.globalAlpha = ea(Q.stopped + 0.5, e, 0.1, 0.4); ctx.translate(x, y); ctx.rotate(0.6);
      ctx.fillStyle = '#e04a3a'; ctx.strokeStyle = 'rgba(18,28,35,0.9)'; ctx.lineWidth = 4 * U; ctx.fillRect(-9 * U, -48 * U * u, 18 * U, 96 * U * u); ctx.strokeRect(-9 * U, -48 * U * u, 18 * U, 96 * U * u); ctx.restore(); } }
    { const [x, y] = S([21.5, 42.2]); K.G('g_Europe', x, y, 250, Q.europe - 0.4, e); }
    { const [x, y] = S([33.0, 37.2]); K.T(x, y, 'STOPPED', Q.stopped + 0.6, e, { kind: 'red', size: 28 }); }
  }
  return { cin, mini };
}
