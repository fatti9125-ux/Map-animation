// Part 8 (18:44.8–21:58.8): the night of 28 May 1453 (Hagia Sophia) → the final assault of 29 May, Giustiniani wounded,
// the Kerkoporta legend, the city falls → Constantine XI vanishes, the Roman state ends, Mehmed's capital, Caesar of Rome →
// the answers (geography, the sea, weapons and allies; what broke it twice; gunpowder and a hollow empire) →
// Istanbul today, the walls still standing → nine sieges, seven held, two fell — both after the enemy took the water.
// Every VO time comes from K.cue (word timings); the picture changes at least every ~2.5 s.
import { clamp, lerp, ease } from '../../src/atlas.js';

export const T0 = 1124.8, T1 = 1318.8;
export const PLATES = ['01', '02', '03'];
export const IMG = ['bg_Hagia_Sophia_Night.jpg', 'bg_Theodosian_Walls.jpg', 'bg_Dawn_Constantinople.jpg', 'bg_Golden_Horn_1204.jpg', 'bg_Modern_Istanbul_Wall.jpg',
  'terr_Justinian_565_Editorial.png', 'cut_Wall_Cutaway_Combined.svg', 'cut_Defender_Arrow_Overlay.svg',
  'g_1453_05_28', 'g_Hagia_Sophia', 'p_Justinian_I', 'Hagia_Sophia_Pre_1453', 'Hagia_Sophia_Worshippers', 'Byzantine_Defender', 'Genoese_Defender', 'Ottoman_Infantry',
  'Ottoman_Camp_Drums', 'g_Fire_On_Water', 'g_1453_05_29', 'g_Arrow_Shatter_Burst', 'card_Giovanni_Giustiniani', 'Giustiniani_Escort_Vignette', 'g_Legend_Question_Marker',
  'Kerkoporta_Legend_Gate', 'g_Kerkoporta_Legend', 'g_1453_Siege_Duration', 'g_The_Walls_Fall', 'g_Result_Falls', 'g_City_Focus_Red_Dot', 'g_City_Focus_Gold_Dot',
  'card_Constantine_XI', 'p_Constantine_XI', 'g_Constantinople', 'card_Mehmed_II', 'p_Mehmed_II', 'g_Caesar_of_Rome', 'g_Question_1', 'g_Question_2', 'g_Question_3',
  'g_Answer_1_Geography', 'g_Answer_1_Sea', 'g_Answer_1_Weapons_And_Allies', 'g_Answer_2_Control_Of_Water', 'g_Answer_3_Gunpowder_And_Decline',
  'g_Golden_Horn', 'g_Sea_of_Marmara', 'g_Bosporus', 'Avar_Cavalry', 'Theodosian_Intact_Tower', 'Theodosian_Breached_Tower', 'g_Smoke_Puff', 'Byzantine_Dromon', 'g_Sea_Lit',
  'g_Sea_Failed', 'g_Chain_Failed', 'g_Walls_Lit', 'Food_Supply_Stores', 'Caliphate_Infantry', 'g_Food_Supply_Fade', 'g_Greek_Fire', 'g_Fire_Plume', 'Caliphate_Galley',
  'Rus_Longship', 'p_Timur', 'g_1422', 'g_1204_04_12', 'g_1453_04_22', 'Venetian_Transport_1204', 'g_Venice', 'Rumeli_Hisari_Landmark', 'Galley_on_Land_Rollers',
  'Urban_Bombard_Exterior', 'g_Cannon_Flash_Visual', 'Stone_Bombard_Ball', 'g_1453_City_Population', 'Byzantium_Greek_Town', 'g_c657_BC', 'g_Europe', 'g_Asia',
  'g_Istanbul', 'g_Final_Score',
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `g_Siege_0${n}`),
  ...['Ottomans', 'Crusaders', 'Arabs', 'Rus', 'Bulgars', 'Avars'].flatMap((f) => [`g_${f}_Symbolic_Standard`, `g_${f}_Map_Badge`])];

const CPL = [28.98, 41.01];
const BOS = [[28.997, 41.048], [29.024, 41.075], [29.05, 41.122], [29.068, 41.156], [29.095, 41.203], [29.112, 41.229]];
const TOWERS = [[452, 360], [402, 560], [352, 790]];
let Q = {}, SEG = {};

export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    d28: c('28th of May', 1125), acc: c('according to accounts', 1126), people: c('people from all over', 1128), hs: c('Hagia Sophia, the great', 1130),
    just: c('built by Justinian', 1132), y900: c('900 years earlier', 1133), greeks: c('Greeks and Westerners', 1135), west: c('Westerners', 1135),
    churches: c('whose churches', 1137), argued: c('argued with each other', 1137), pray: c('pray together', 1139), soldiers: c('Then the soldiers', 1141),
    walls1: c('back to the walls', 1141), outside: c('Outside, the Ottoman', 1143), ottArmy: c('Ottoman army is getting', 1143), drums: c('Drums', 1146),
    fires: c('fires, and prayers', 1146), prayers: c('prayers fill the camp', 1146), morning: c('the next morning', 1149), early: c('In the early hours', 1152),
    d29: c('29th of May', 1153), assault: c('final assault begins', 1154), wave: c('Wave after wave', 1156), attacks: c('attacks the walls', 1157),
    giu: c('Justinian is badly', 1158), wounded: c('badly wounded', 1159), carried: c('carried away', 1160), brk: c('The defenders begin', 1161),
    story: c('One story says', 1163), gate: c('small gate', 1164), kirk: c('Kirkoporta', 1165), open: c('left open by mistake', 1167),
    enter: c('Ottoman soldiers get in', 1169), hist: c('Historians aren t sure', 1171), certain: c('What is certain', 1173), through: c('The Ottomans break through', 1175),
    falls: c('the city falls', 1176), emperor: c('The last emperor', 1178), c11: c('Constantine the 11th', 1178), never: c('never seen again', 1180),
    most: c('Most accounts say', 1182), disagree: c('they disagree on how', 1184), body: c('His body is never', 1185), ident: c('clearly identified', 1186),
    roman: c('The Roman state', 1188), italy: c('began in Italy', 1189), more: c('more than 2', 1190), ends: c('ends here', 1192),
    mehmed: c('Mehmed makes Constantinople', 1194), cpl: c('Constantinople his capital', 1194), capital: c('his capital', 1195), mosque: c('The Hagia Sophia becomes', 1196),
    mosque2: c('a mosque', 1197), title: c('takes a new title', 1199), caesar: c('Caesar of Rome', 1200), why: c('So why could no one', 1201),
    takeC: c('take Constantinople for', 1203), thousand: c('for a thousand years', 1204), first: c('First, geography', 1206), water: c('Water on three sides', 1207),
    three: c('three sides', 1207), army: c('an army could only', 1208), onedir: c('one direction', 1210), lw: c('the land walls on that side', 1211),
    strongest: c('strongest in the medieval', 1213), medieval: c('medieval world', 1213), second: c('Second, the sea', 1215), controlled: c('empire controlled the water', 1217),
    fed: c('fed and supplied', 1219), forever: c('forever', 1220), camped: c('armies camped outside', 1222), food: c('ran out of food', 1224),
    third: c('Third, its weapons', 1226), gfire: c('Greek fire burned', 1228), calif: c('Caliphate and the Rus', 1230), rus: c('Rus, and again', 1230),
    someone: c('someone else attacked', 1232), behind: c('from behind', 1234), bulg: c('The Bulgars in 718', 1235), timur: c('Timur in 1402', 1237),
    rebels: c('rebels in 1422', 1238), broke: c('So what finally broke', 1240), twice: c('Twice', 1242), both: c('Both times, the attackers', 1243),
    tookSea: c('took away the sea', 1245), y1204: c('In 1204, the Venetians', 1246), venet: c('the Venetians broke', 1247), chain: c('broke the chain', 1248),
    came: c('came in through', 1249), gh: c('golden horn', 1249), y1453: c('In 1453, Mehmed', 1250), mcontrol: c('Mehmed controlled the Bosporus', 1252),
    bosp: c('the Bosporus and dragged', 1253), dragged: c('dragged his ships', 1254), around: c('around the chain', 1255), stretch: c('stretching the defenders', 1256),
    thin: c('so thin', 1257), broken: c('the land walls could finally', 1258), changed: c('And what changed', 1260), gun: c('Gunpowder', 1263),
    nothing: c('a city that had nothing', 1264), nothingLeft: c('nothing left behind', 1265), thousandWalls: c('For a thousand years, the walls', 1267),
    protected: c('protected an empire', 1268), by1453: c('By 1453, they were', 1270), fewTens: c('a city of a few tens', 1272), noArmy: c('no army', 1275),
    noFleet: c('no fleet', 1276), noAllies: c('no allies coming', 1277), didntFail: c("The walls didn't fail", 1278), empireDid: c('The empire behind them did', 1279),
    keeps: c('The city keeps its place', 1281), continents: c('two continents', 1283), underOtt: c('Under the Ottomans', 1284), greatCap: c('great capital again', 1286),
    five: c('five more centuries', 1287), today: c('Today, it is Istanbul', 1289), ist: c('Istanbul, a city', 1290), millions: c('millions', 1291),
    still: c('And the walls are still', 1292), stillThere: c('still there', 1293), runFrom: c('run from the Sea', 1295), marm: c('Sea of Marmara to', 1296),
    ghorn: c('the Golden Horn', 1297), towers: c('Some towers have', 1298), restored: c('restored', 1299), cracked: c('others are cracked', 1299), cars: c('Cars drive through', 1302),
    avars: c('Avars, Arabs', 1303), arabs: c('Arabs, Bulgars', 1304), bulgars: c('Bulgars, and Ottomans', 1305), otts: c('Ottomans once stood', 1305),
    walk: c('You can walk', 1307), middle: c('middle of the city', 1308), nine: c('Nine great sieges', 1310), seven: c('Seven times the walls', 1311),
    held: c('walls held', 1312), bothFell: c('both times they fell', 1313), enemy: c('the enemy had first', 1314), water2: c('control of the water', 1315),
  };
  // full-frame sections (cinematics and the city schematic), in time order; between them the map shows
  SEG = {
    s1: [T0, Q.greeks - 0.3], s2: [Q.greeks - 0.3, Q.emperor - 0.1], s3: [Q.emperor - 0.1, Q.roman - 0.1],
    s4: [Q.why - 0.1, Q.first - 0.1], s5: [Q.first - 0.1, Q.strongest - 0.2], s6: [Q.strongest - 0.2, Q.second - 0.1], s7: [Q.second - 0.1, Q.third - 0.1],
    s8: [Q.broke - 0.1, Q.y1204 - 0.1], s9: [Q.y1204 - 0.1, Q.changed - 0.1], s10: [Q.changed - 0.1, Q.nothing - 0.1], s11: [Q.nothing - 0.1, Q.thousandWalls - 0.1],
    s12: [Q.didntFail - 0.2, Q.keeps - 0.1], s13: [Q.today - 0.1, Q.still - 0.1], s14: [Q.still - 0.1, Q.runFrom - 0.3], s15: [Q.runFrom - 0.3, Q.towers - 0.1],
    s16: [Q.towers - 0.1, Q.nine - 0.2], s17: [Q.nine - 0.2, T1 + 2],
  };
  const FULL = [960, 545, 0.985], cityCut = (t, to = FULL) => ({ t0: t - 0.15, t1: t - 0.05, to });
  return {
    moves: [
      { t0: T0 + 0.8, t1: T0 + 0.9, to: [20.7, 40.5, 26], cut: true },
      { t0: Q.mehmed, t1: Q.mehmed + 1.7, to: [28.7, 40.8, 11] },
      { t0: Q.why + 0.6, t1: Q.why + 0.7, to: [33.0, 41.5, 28], cut: true },
      { t0: Q.someone, t1: Q.someone + 1.4, to: [33.5, 41.0, 26] },
      { t0: Q.broke + 0.6, t1: Q.broke + 0.7, to: [16.0, 38.5, 46], cut: true },
      { t0: Q.by1453 + 0.2, t1: Q.by1453 + 2.2, to: [28.9, 41.0, 11] },
      { t0: Q.didntFail + 0.4, t1: Q.didntFail + 0.5, to: [29.0, 41.06, 2.6], cut: true },
      { t0: Q.underOtt, t1: Q.underOtt + 4.0, to: [29.0, 41.04, 2.25] },
    ],
    cityMoves: [
      cityCut(SEG.s2[0], [1150, 600, 0.75]),
      { t0: Q.soldiers, t1: Q.soldiers + 1.4, to: FULL },
      { t0: Q.outside, t1: Q.outside + 1.4, to: [600, 520, 0.72] },
      { t0: Q.gate - 0.3, t1: Q.gate + 1.0, to: [520, 430, 0.5] },
      { t0: Q.certain, t1: Q.certain + 1.4, to: FULL },
      ...['s5', 's7', 's9', 's11', 's12', 's15'].map((k) => cityCut(SEG[k][0])),
    ],
    shakes: [[Q.assault, Q.assault + 1.2, 6], [Q.attacks, Q.attacks + 1.6, 8], [Q.through, Q.through + 1.5, 8], [Q.gun, Q.gun + 1.1, 11]],
    sfx: [[T0 + 0.1, 'wipe'], [Q.d28, 'ding'], [Q.acc, 'type'], [Q.people, 'type'], [Q.hs, 'pop'], [Q.just, 'pop'], [Q.y900, 'type'], [SEG.s2[0], 'wipe'], [Q.greeks, 'pop'],
      [Q.west, 'pop'], [Q.churches, 'pop'], [Q.argued, 'type'], [Q.pray, 'ding'], [Q.soldiers, 'draw'], [Q.walls1, 'pop'], [Q.ottArmy, 'pop'], [Q.drums, 'bonk'],
      [Q.drums + 0.5, 'bonk'], [Q.fires, 'pop'], [Q.prayers, 'type'], [Q.morning, 'type'], [Q.early, 'slide'], [Q.d29, 'ding'], [Q.assault, 'rumble'], [Q.wave, 'draw'],
      [Q.wave + 0.4, 'draw'], [Q.wave + 0.7, 'draw'], [Q.attacks, 'bonk'], [Q.attacks + 0.3, 'bonk'], [Q.attacks + 0.6, 'bonk'], [Q.giu, 'slide'], [Q.wounded, 'stamp'],
      [Q.carried, 'pop'], [Q.brk, 'scratch'], [Q.story, 'pop'], [Q.kirk, 'pop'], [Q.open, 'type'], [Q.enter, 'draw'], [Q.hist, 'type'], [Q.certain, 'slide'],
      [Q.through, 'rumble'], [Q.through + 0.2, 'draw'], [Q.falls, 'stamp'], [SEG.s3[0], 'wipe'], [Q.emperor, 'slide'], [Q.never, 'type'], [Q.most, 'type'],
      [Q.disagree, 'type'], [Q.body, 'pop'], [Q.ident, 'type'], [Q.roman, 'wipe'], [Q.roman + 0.2, 'pop'], [Q.italy, 'type'], [Q.more, 'draw'], [Q.ends, 'stamp'],
      [Q.mehmed, 'slide'], [Q.capital, 'pop'], [Q.mosque, 'pop'], [Q.mosque2, 'type'], [Q.caesar, 'stamp'], [SEG.s4[0], 'wipe'], [Q.why + 0.3, 'pop'], [Q.thousand, 'type'],
      [SEG.s5[0], 'wipe'], [Q.water, 'draw'], [Q.three, 'draw'], [Q.army, 'draw'], [Q.onedir, 'type'], [Q.lw, 'draw'], [SEG.s6[0], 'wipe'], [Q.medieval, 'draw'],
      [SEG.s7[0], 'wipe'], [Q.controlled, 'pop'], [Q.fed, 'draw'], [Q.forever, 'type'], [Q.camped, 'pop'], [Q.food, 'stamp'], [Q.third, 'wipe'], [Q.gfire, 'pop'],
      [Q.calif, 'pop'], [Q.rus, 'pop'], [Q.behind, 'type'], [Q.bulg, 'draw'], [Q.timur, 'draw'], [Q.rebels, 'draw'], [SEG.s8[0], 'wipe'], [Q.twice, 'stamp'],
      [Q.both + 0.5, 'slide'], [Q.tookSea, 'pop'], [SEG.s9[0], 'wipe'], [Q.y1204, 'ding'], [Q.venet, 'pop'], [Q.chain, 'scratch'], [Q.came, 'draw'], [Q.y1453, 'ding'],
      [Q.mcontrol, 'pop'], [Q.dragged, 'draw'], [Q.around, 'type'], [Q.stretch, 'pop'], [Q.thin, 'type'], [Q.broken, 'bonk'], [SEG.s10[0], 'wipe'], [Q.gun, 'rumble'],
      [Q.gun + 0.1, 'bonk'], [SEG.s11[0], 'wipe'], [Q.nothing + 0.3, 'type'], [Q.thousandWalls, 'wipe'], [Q.protected, 'type'], [Q.by1453, 'type'],
      [Q.fewTens, 'slide'], [Q.noArmy, 'stamp'], [Q.noFleet, 'stamp'], [Q.noAllies, 'stamp'], [SEG.s12[0], 'wipe'], [Q.didntFail, 'type'], [Q.empireDid, 'type'],
      [Q.keeps, 'wipe'], [Q.continents, 'pop'], [Q.underOtt, 'pop'], [Q.greatCap, 'pop'], [Q.five, 'type'], [SEG.s13[0], 'wipe'], [Q.ist, 'pop'], [Q.millions, 'type'],
      [SEG.s14[0], 'wipe'], [Q.stillThere, 'type'], [SEG.s15[0], 'wipe'], [Q.runFrom, 'draw'], [SEG.s16[0], 'wipe'], [Q.restored, 'pop'], [Q.cracked, 'pop'],
      [Q.cars, 'type'], [Q.avars, 'pop'], [Q.arabs, 'pop'], [Q.bulgars, 'pop'], [Q.otts, 'pop'], [Q.walk, 'type'], [SEG.s17[0], 'wipe'],
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [Q.nine + 0.2 + i * 0.11, 'pop']), [Q.seven, 'ding'], [Q.held, 'stamp'], [Q.bothFell, 'bonk'], [Q.enemy + 0.3, 'slide']],
  };
}

export function draw(K, t) {
  const { ctx, W, H, U, im, ea } = K;
  const S = K.S, CS = K.CS;
  const cu = (t0, d = 1.0) => clamp((t - t0) / d);
  // section alpha: full-frame sections overlap the next one by 0.4 s so the map never flashes between two of them
  const toMap = new Set(['s3', 's7', 's11', 's12']), fromMap = new Set(['s4', 's8', 's12']);
  const seg = (k) => { const [a, b] = SEG[k]; return toMap.has(k) ? ea(a, b + 0.35, fromMap.has(k) ? 0.45 : 0.4, 0.45) : ea(a, b + 0.8, k === 's1' ? 0.6 : fromMap.has(k) ? 0.45 : 0.4, 0.4); };
  const cin = (k, img, o = {}) => { const [a, b] = SEG[k]; return toMap.has(k) ? K.full(img, a, b + 0.35, { fi: fromMap.has(k) ? 0.45 : 0.4, fo: 0.45, ...o })
    : K.full(img, a, b + 0.8, { fi: k === 's1' ? 0.6 : fromMap.has(k) ? 0.45 : 0.4, fo: 0.4, ...o }); };
  const hud = (n, i, t0, t1, a = 1) => K.G(n, W - (330 - i * 125) * U, 118 * U, 108, t0, t1, { alpha: a });
  const towers = (a, t0, img = 'Theodosian_Intact_Tower') => TOWERS.forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy + 30); K.I(img, x, y, 80, t0 + i * 0.15, 9999, { alpha: a }); });
  const waters = (a, t0 = 0, labels = false) => {
    [['Marmara_Water_Glow', 0], ['Bosporus_Water_Glow', 0.4], ['Golden_Horn_Water_Glow', 0.7]].forEach(([n, d]) => K.CL(n, 1, a * ea(t0 + d, 9999, 0.6, 0.1), { glow: '#b4def0' }));
    if (labels) { { const [x, y] = CS(820, 1000); K.G('g_Sea_of_Marmara', x, y, 250, t0, 9999, { alpha: a }); } { const [x, y] = CS(1740, 330); K.G('g_Bosporus', x, y, 220, t0 + 0.4, 9999, { alpha: a }); }
      { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 250, t0 + 0.7, 9999, { alpha: a }); } }
  };
  let cov = 0;

  // ================================================================ MAP SECTIONS (drawn first: the full-frame sections cover them)
  // ---- A: the Roman state began in Italy and ends here → Mehmed's capital → Caesar of Rome
  if (t > Q.roman - 0.5 && t < Q.why + 1) {
    const [rx, ry] = S([12.5, 41.9]);
    K.P([12.5, 41.9], 'ROME', Q.roman + 0.1, Q.mehmed, { side: 'left', size: 22 });
    K.flag(K.labarum, rx + 10 * U, ry - 66 * U, 40, Q.roman + 0.25, Q.mehmed);
    K.T(rx + 40 * U, ry + 90 * U, 'BEGAN IN ITALY', Q.italy, Q.mehmed, { kind: 'gold', size: 26 });
    K.Q([12.5, 41.9], CPL, Q.more, Q.mehmed, { color: '#f0c273', bend: -0.12, width: 9, dur: 1.2 });
    { const [x0, y0] = S([12.5, 41.9]), [x1, y1] = S(CPL); K.T((x0 + x1) / 2, Math.min(y0, y1) - 150 * U, '2,000+ YEARS', Q.more + 0.4, Q.mehmed, { kind: 'gold', size: 28 }); }
    { const [x, y] = S(CPL); K.G('g_City_Focus_Red_Dot', x, y, 110, Q.ends, Q.mehmed, { nobox: true });
      K.T(x, y + 82 * U, 'ENDS HERE', Q.ends + 0.1, Q.mehmed, { kind: 'red', size: 28 });
      K.D('p_Constantine_XI', x, y - 150 * U, 54, '', Q.ends + 0.3, Q.mehmed); }
    // Mehmed's capital
    K.card('card_Mehmed_II', Q.mehmed + 0.2, Q.why + 0.3, { w: 270, y: 200 });
    K.GL('g_Constantinople', CPL, 290, Q.cpl + 0.3, Q.why + 0.3, { dy: 95 });
    K.P(CPL, 'CAPITAL', Q.capital, Q.why + 0.3, { star: true, side: 'left', size: 22 });
    K.FL('g_Ottomans_Symbolic_Standard', CPL, Q.capital + 0.2, Q.why + 0.3, { dx: 52, dy: -66, h: 42 });
    const [hx, hy] = S(CPL);
    K.I('Hagia_Sophia_Pre_1453', hx + 300 * U, hy + 50 * U, 150, Q.mosque, Q.why + 0.3);
    K.T(hx + 300 * U, hy + 150 * U, 'BECOMES A MOSQUE', Q.mosque2, Q.why + 0.3, { kind: 'gold', size: 26 });
    K.T(W / 2 - 160 * U, 190 * U, 'A NEW TITLE', Q.title, Q.caesar, { kind: 'white', size: 28 });
    K.G('g_Caesar_of_Rome', W / 2 - 160 * U, 190 * U, 460, Q.caesar, Q.why + 0.3);
  }
  // ---- B: weapons and allies — Greek fire, the Caliphate and the Rus fleets, attackers from behind (Bulgars, Timur, rebels)
  if (t > Q.third - 0.5 && t < Q.broke + 1) {
    const e = Q.broke + 0.3;
    K.G('g_Answer_1_Weapons_And_Allies', W / 2, 86 * U, 600, Q.third, e, { pop: false });
    K.P(CPL, '', Q.third + 0.3, e, { star: true });
    K.FL(K.labarum, CPL, Q.third + 0.5, e, { dx: 30, dy: -60, h: 38 });
    // Greek fire: a dromon's fire jet sets a Caliphate galley alight; the Rus longship burns in the Black Sea
    const fe = Q.bulg;
    { const [x, y] = S([23.37, 38.44]); K.I('Byzantine_Dromon', x, y, 100, Q.gfire, fe, { bob: 3 }); }
    { const [x, y] = S([25.0, 38.62]); K.G('g_Fire_Plume', x, y, 130, Q.gfire + 0.3, fe, { nobox: true }); }
    { const [x, y] = S([26.75, 38.44]); K.I('Caliphate_Galley', x, y, 100, Q.gfire + 0.1, fe, { flip: true, bob: 3 });
      K.G('g_Fire_On_Water', x, y - 30 * U, 80, Q.calif, fe, { nobox: true }); K.flag('g_Arabs_Symbolic_Standard', x + 80 * U, y - 70 * U, 34, Q.calif + 0.1, fe); }
    { const [x, y] = S([24.9, 38.44]); K.G('g_Greek_Fire', x, y + 75 * U, 250, Q.gfire, fe); }
    { const [x, y] = S([32.2, 43.4]); K.I('Rus_Longship', x, y, 96, Q.rus - 0.2, fe, { bob: 3 }); K.G('g_Fire_On_Water', x, y - 34 * U, 84, Q.rus + 0.1, fe, { nobox: true });
      K.flag('g_Rus_Symbolic_Standard', x + 90 * U, y - 76 * U, 34, Q.rus, fe); K.G('g_Rus_Map_Badge', x + 230 * U, y - 30 * U, 150, Q.rus + 0.2, fe); }
    K.T(W / 2, 200 * U, 'ATTACKED FROM BEHIND', Q.behind, e, { kind: 'gold', size: 28 });
    // the Bulgars in 718
    K.RT('07_718_Bulgar_Relief', Q.bulg, e, { dur: 1.2, width: 10 });
    K.FL('g_Bulgars_Symbolic_Standard', [26.0, 44.13], Q.bulg + 0.1, e, { dx: -26, dy: -46, h: 36 });
    K.GL('g_Bulgars_Map_Badge', [26.0, 44.13], 160, Q.bulg + 0.25, e, { dx: -170, dy: 20 });
    { const [x, y] = S([26.0, 44.13]); K.T(x - 170 * U, y + 92 * U, '718', Q.bulg + 0.4, e, { kind: 'gold', size: 24 }); }
    // Timur in 1402
    K.RT('11_Timur_Ankara_1402', Q.timur, e, { dur: 1.3, width: 10 });
    { const [x, y] = S([44.0, 38.0]); K.D('p_Timur', x, y - 140 * U, 54, 'TIMUR', Q.timur + 0.1, e); }
    K.P([32.86, 39.93], 'ANKARA', Q.timur + 0.5, Q.rebels - 0.1, { side: 'right', size: 20 });
    { const [x0, y0] = S([44.0, 38.0]), [x1, y1] = S([32.86, 39.93]); K.T(lerp(x0, x1, 0.45), lerp(y0, y1, 0.45) - 90 * U, '1402', Q.timur + 0.7, e, { kind: 'gold', size: 24 }); }
    // rebels in 1422: the Ottoman army pulls back from the city
    K.RT('11_1422_Ottoman_Pullback', Q.rebels, e, { dur: 1.0, width: 10 });
    K.FL('g_Ottomans_Symbolic_Standard', [31.5, 39.9], Q.rebels + 0.2, e, { dx: -28, dy: -46, h: 34 });
    { const [x, y] = S([31.5, 39.9]); K.G('g_1422', x, y + 85 * U, 160, Q.rebels + 0.3, e); K.T(x, y + 160 * U, 'REBELS', Q.rebels + 0.5, e, { kind: 'red', size: 24 }); }
  }
  // ---- C: the walls protected an empire → by 1453, one city
  if (t > Q.thousandWalls - 0.5 && t < Q.didntFail + 1) {
    const e = Q.didntFail + 0.3;
    const ta = ea(Q.thousandWalls, Q.by1453 + 1.6, 0.3, 1.3);
    K.terr(null, '#8e5bd0', ta, { img: 'terr_Justinian_565_Editorial.png', plate: '03', reveal: [CPL[0], CPL[1], clamp((t - Q.thousandWalls) / 1.6)] });
    K.P(CPL, '', Q.thousandWalls + 0.3, e, { star: true });
    K.FL(K.labarum, CPL, Q.thousandWalls + 0.5, e, { dx: 30, dy: -60, h: 38 });
    K.T(W / 2, 150 * U, 'THE WALLS PROTECTED AN EMPIRE', Q.protected, Q.by1453 - 0.1, { kind: 'gold', size: 30 });
    K.T(W / 2, 150 * U, 'BY 1453: ONE CITY', Q.by1453, e, { kind: 'red', size: 30 });
    { const [x, y] = S(CPL); K.G('g_City_Focus_Red_Dot', x, y, 120, Q.by1453 + 1.6, e, { nobox: true }); }
    K.G('g_1453_City_Population', 1490 * U, 950 * U, 470, Q.fewTens, e);
    K.T(380 * U, 430 * U, 'NO ARMY', Q.noArmy, e, { kind: 'red', size: 30 });
    K.T(380 * U, 520 * U, 'NO FLEET', Q.noFleet, e, { kind: 'red', size: 30 });
    K.T(380 * U, 610 * U, 'NO ALLIES COMING', Q.noAllies, e, { kind: 'red', size: 30 });
  }
  // ---- D: between two continents → the Ottomans' great capital
  if (t > Q.keeps - 0.5 && t < Q.today + 1) {
    const e = Q.today + 0.4;
    K.glow(BOS, ea(Q.keeps + 0.2, e, 0.8, 0.4) * 0.7, { color: '#8fdcf5', width: 9 });
    { const [x, y] = S(CPL); K.G('g_City_Focus_Gold_Dot', x, y, 110, Q.keeps, e, { nobox: true }); }
    K.GL('Byzantium_Greek_Town', CPL, 200, Q.keeps + 0.5, Q.underOtt, { dy: -70, kind: 'el' });
    K.GL('g_c657_BC', CPL, 190, Q.keeps + 0.8, Q.underOtt, { dy: -205 });
    K.GL('g_Europe', [28.55, 41.3], 190, Q.continents, e);
    K.GL('g_Asia', [29.45, 40.85], 190, Q.continents + 0.3, e);
    K.FL('g_Ottomans_Symbolic_Standard', CPL, Q.underOtt + 0.2, e, { dx: 54, dy: -68, h: 44 });
    K.GL('g_Ottomans_Map_Badge', CPL, 170, Q.underOtt + 0.4, e, { dx: 250, dy: -40 });
    K.P(CPL, 'GREAT CAPITAL', Q.greatCap, e, { star: true, side: 'left', size: 22 });
    K.T(W / 2, 150 * U, '~5 MORE CENTURIES', Q.five, e, { kind: 'gold', size: 30 });
  }

  // ================================================================ FULL-FRAME SECTIONS (time order)
  // ---- s1: the evening of 28 May, Hagia Sophia
  { const a = cin('s1', 'bg_Hagia_Sophia_Night.jpg', { push: 0.01 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s1[1] + 0.6;
      K.date('g_1453_05_28', Q.d28, e, 320);
      K.G('g_Hagia_Sophia', W / 2, 200 * U, 400, Q.hs, e);
      K.T(W / 2, 960 * U, 'ACCORDING TO ACCOUNTS FROM THE TIME', Q.acc, Q.people - 0.1, { kind: 'white', size: 24 });
      K.T(W / 2, 960 * U, 'PEOPLE FROM ALL OVER THE CITY', Q.people, e, { kind: 'gold', size: 28 });
      K.D('p_Justinian_I', 300 * U, 500 * U, 90, 'JUSTINIAN', Q.just, e);
      K.T(300 * U, 690 * U, '900 YEARS EARLIER', Q.y900, e, { kind: 'gold', size: 26 }); } }
  // ---- s2: the city that night → the final assault → the city falls
  { const a = seg('s2'); cov = Math.max(cov, a);
    if (a > 0) {
      const e = SEG.s2[1] + 0.6, q = (t0, t1, fi = 0.2, fo = 0.4) => a * ea(t0, t1, fi, fo);
      K.cityBase(a);
      const night = 1 - 0.8 * ease(clamp((t - Q.early) / 3));
      K.dim(a * 0.5 * night, '4,12,30');
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.3 });
      K.CL('Land_Walls_Glow', 1, a, { glow: '#f0c273' });
      K.CL('Night_28_May', 1, q(SEG.s2[0], Q.soldiers + 1.0));
      // Hagia Sophia: Greeks and Westerners pray together
      { const [x, y] = CS(1242, 645); K.I('Hagia_Sophia_Pre_1453', x, y, 140, SEG.s2[0], Q.outside, { alpha: a }); }
      { const [x, y] = CS(1242, 718); K.G('g_Hagia_Sophia', x, y, 230, SEG.s2[0], Q.outside, { alpha: a, pop: false }); }
      K.T(560 * U, 300 * U, 'GREEKS', Q.greeks, Q.soldiers, { kind: 'blue', size: 30, flag: K.labarum });
      K.T(1560 * U, 300 * U, 'WESTERNERS', Q.west, Q.soldiers, { kind: 'gold', size: 30, flag: im.g_Crusaders_Symbolic_Standard });
      { const [hx, hy] = CS(1242, 520);
        K.arrow([[640 * U, 340 * U], [lerp(640 * U, hx, 0.5), 360 * U], [hx - 60 * U, hy - 10 * U]], (t - Q.greeks - 0.2) / 0.8, { color: '#f0c273', width: 7, dash: [14, 10], alpha: q(Q.greeks, Q.soldiers) });
        K.arrow([[1480 * U, 340 * U], [lerp(1480 * U, hx, 0.5), 360 * U], [hx + 60 * U, hy - 10 * U]], (t - Q.west - 0.2) / 0.8, { color: '#f0c273', width: 7, dash: [14, 10], alpha: q(Q.west, Q.soldiers) }); }
      { const [x, y] = CS(1060, 760); K.I('Hagia_Sophia_Worshippers', x, y, 160, Q.churches, Q.soldiers + 0.4, { alpha: a }); }
      K.T(W / 2, 150 * U, 'ARGUED FOR CENTURIES', Q.argued, Q.pray - 0.1, { kind: 'red', size: 30 });
      K.T(W / 2, 150 * U, 'NOW THEY PRAY TOGETHER', Q.pray, Q.soldiers, { kind: 'gold', size: 30 });
      // the soldiers go back to the walls
      { const [hx, hy] = CS(1180, 560);
        [[480, 380], [430, 600], [380, 810]].forEach(([fx, fy], i) => { const [x1, y1] = CS(fx + 40, fy); K.arrow([[hx, hy], [lerp(hx, x1, 0.5), lerp(hy, y1, 0.5) - 30 * U], [x1, y1]], (t - Q.soldiers - 0.3 - i * 0.15) / 0.9,
          { color: '#9ed2e5', width: 7, alpha: q(Q.soldiers + 0.3, Q.outside + 0.6) }); }); }
      [[505, 400, 'Byzantine_Defender'], [462, 620, 'Genoese_Defender'], [410, 830, 'Byzantine_Defender']].forEach(([fx, fy, n], i) => { const [x, y] = CS(fx, fy); K.I(n, x, y, 66, Q.walls1 + i * 0.2, Q.brk + 0.8, { flip: true, alpha: a }); });
      // outside: the Ottoman camp — drums, fires, prayers
      { const [x, y] = CS(150, 640); K.A('Ottoman_Infantry', x, y, 86, 7, Q.ottArmy, Q.emperor + 0.6, { march: t > Q.wave ? 1 : 0, gap: 0.42, alpha: a }); }
      { const [x, y] = CS(205, 470); K.flag('g_Ottomans_Symbolic_Standard', x, y, 40, Q.ottArmy + 0.3, e); }
      { const [x, y] = CS(170, 340); K.G('g_Ottomans_Map_Badge', x, y, 160, Q.ottArmy + 0.4, Q.wave, { alpha: a }); }
      { const [x, y] = CS(250, 875); K.I('Ottoman_Camp_Drums', x, y, 100, Q.drums, Q.wave, { alpha: a }); }
      [[70, 780], [290, 740], [120, 690]].forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy); K.G('g_Fire_On_Water', x, y, 62, Q.fires + i * 0.15, Q.wave, { nobox: true, alpha: a }); });
      K.T(W / 2 + 120 * U, 150 * U, 'DRUMS, FIRES AND PRAYERS', Q.prayers, Q.morning - 0.1, { kind: 'gold', size: 28 });
      K.T(W / 2 + 120 * U, 150 * U, 'THE NEXT MORNING DECIDES EVERYTHING', Q.morning, Q.assault - 0.1, { kind: 'white', size: 28 });
      // 29 May: the final assault
      K.siege(9, Q.early, e);
      K.date('g_1453_05_29', Q.d29, Q.giu - 0.2, 320);
      K.T(W / 2 + 120 * U, 170 * U, 'THE FINAL ASSAULT', Q.assault, Q.giu - 0.1, { kind: 'red', size: 30 });
      ['North', 'Centre', 'South'].forEach((n, i) => K.CL(`1453_Assault_Wave_${n}`, cu(Q.wave + i * 0.35, 0.9), q(Q.wave + i * 0.35, e, 0.1, 0.4)));
      { const [x, y] = CS(130, 370); K.A('Ottoman_Infantry', x, y, 80, 5, Q.wave + 0.2, e, { march: 1, gap: 0.42, alpha: a }); }
      { const [x, y] = CS(170, 880); K.A('Ottoman_Infantry', x, y, 80, 5, Q.wave + 0.6, e, { march: 1, gap: 0.42, alpha: a }); }
      [[431, 398], [393, 584], [329, 804]].forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy); K.burst('g_Arrow_Shatter_Burst', x, y, 130, Q.attacks + i * 0.3, 0.9); });
      // Giustiniani wounded and carried away
      K.card('card_Giovanni_Giustiniani', Q.giu, Q.brk + 1.4, { w: 250, y: 170 });
      K.T(W - 185 * U, 500 * U, 'BADLY WOUNDED', Q.wounded, Q.brk + 1.4, { kind: 'red', size: 24 });
      { const u = ease(clamp((t - Q.carried) / 2.6)), [x0, y0] = CS(500, 650), [x1, y1] = CS(800, 690); K.I('Giustiniani_Escort_Vignette', lerp(x0, x1, u), lerp(y0, y1, u), 130, Q.carried, Q.brk + 1.4, { alpha: a }); }
      K.T(W / 2 + 120 * U, 170 * U, 'THE DEFENDERS BREAK', Q.brk, Q.story - 0.1, { kind: 'red', size: 30 });
      K.CL('Wall_Breach_1453', cu(Q.brk + 0.3, 0.6), q(Q.brk + 0.3, e, 0.1, 0.4));
      // the Kerkoporta legend
      { const [x, y] = CS(445, 285); K.G('g_Legend_Question_Marker', x, y, 100, Q.story, Q.certain + 0.2, { alpha: a }); }
      { const [x, y] = CS(720, 505); K.I('Kerkoporta_Legend_Gate', x, y, 190, Q.gate, Q.certain + 0.2, { alpha: a }); }
      K.CL('Kerkoporta_Legend_Marker', cu(Q.kirk, 0.5), q(Q.kirk, Q.certain + 0.2), { fa: 0.22 });
      { const [x, y] = CS(720, 540); K.G('g_Kerkoporta_Legend', x, y, 380, Q.kirk, Q.certain + 0.2, { alpha: a }); }
      K.T(W / 2, 150 * U, 'LEFT OPEN BY MISTAKE?', Q.open, Q.enter - 0.1, { kind: 'red', size: 30 });
      K.T(W / 2, 150 * U, 'OTTOMAN SOLDIERS GET IN?', Q.enter, Q.hist - 0.1, { kind: 'red', size: 30 });
      { const [x, y] = CS(445, 445); K.G('g_City_Focus_Red_Dot', x, y, 90, Q.open + 0.5, Q.certain + 0.2, { nobox: true, alpha: a }); }
      { const [x, y] = CS(560, 400); K.flag('g_Ottomans_Symbolic_Standard', x, y, 40, Q.enter + 0.5, Q.certain + 0.2); }
      { const [x0, y0] = CS(260, 430), [xm, ym] = CS(445, 445), [x1, y1] = CS(600, 470); K.arrow([[x0, y0], [xm, ym], [x1, y1]], (t - Q.enter) / 0.9, { color: '#d45a54', width: 9, alpha: q(Q.enter, Q.certain + 0.2) }); }
      { const [x, y] = CS(300, 520); K.A('Ottoman_Infantry', x, y, 80, 3, Q.enter + 0.3, Q.certain + 0.2, { march: 1, gap: 0.45, alpha: a }); }
      K.T(W / 2, 150 * U, "HISTORIANS AREN'T SURE", Q.hist, Q.certain + 0.2, { kind: 'white', size: 30 });
      // what is certain: the Ottomans break through, the city falls
      K.G('g_1453_Siege_Duration', 1560 * U, 960 * U, 440, Q.certain + 0.4, e);
      K.CL('Historic_City_Triangle_Red_1453', cu(Q.through, 1.0), q(Q.through, e, 0.6, 0.4), { fa: 1 });
      [[[430, 420], [900, 470]], [[400, 600], [960, 600]], [[345, 800], [900, 740]]].forEach(([p0, p1], i) => { const [x0, y0] = CS(...p0), [x1, y1] = CS(...p1);
        K.arrow([[x0, y0], [x1, y1]], (t - Q.through - 0.2 - i * 0.15) / 0.8, { color: '#d45a54', width: 11, alpha: q(Q.through, e) }); });
      { const [x, y] = CS(1030, 560); K.G('g_City_Focus_Red_Dot', x, y, 120, Q.falls + 0.2, e, { nobox: true, alpha: a }); K.flag('g_Ottomans_Symbolic_Standard', x + 30 * U, y - 70 * U, 46, Q.through + 0.9, e); }
      K.G('g_The_Walls_Fall', W / 2 + 120 * U, 175 * U, 430, Q.falls, e);
    } }
  // ---- s3: Constantine XI, never seen again
  { const a = cin('s3', 'bg_Theodosian_Walls.jpg', { blur: 8, bright: 0.42 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s3[1] + 0.35;
      K.card('card_Constantine_XI', Q.emperor + 0.1, e, { w: 330, x: 330 * U, y: 190 });
      K.T(495 * U, 650 * U, 'THE LAST EMPEROR', Q.c11, e, { kind: 'gold', size: 28 });
      K.G('g_Legend_Question_Marker', 770 * U, 300 * U, 110, Q.body, e);
      K.T(1250 * U, 330 * U, 'NEVER SEEN AGAIN', Q.never, e, { kind: 'red', size: 30 });
      K.T(1250 * U, 450 * U, 'MOST ACCOUNTS: HE DIED THAT DAY', Q.most, e, { kind: 'white', size: 26 });
      K.T(1250 * U, 570 * U, 'THEY DISAGREE ON HOW', Q.disagree, e, { kind: 'white', size: 26 });
      K.T(1250 * U, 690 * U, 'BODY NEVER CLEARLY IDENTIFIED', Q.ident, e, { kind: 'red', size: 26 }); } }
  // ---- s4: question 1
  { const a = cin('s4', 'bg_Dawn_Constantinople.jpg', { blur: 5, bright: 0.5 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s4[1] + 0.8;
      K.G('g_Constantinople', W / 2, 300 * U, 380, Q.takeC, e);
      K.G('g_Question_1', W / 2, 440 * U, 820, Q.why + 0.3, e);
      K.T(W / 2, 580 * U, 'FOR A THOUSAND YEARS?', Q.thousand, e, { kind: 'gold', size: 32 }); } }
  // ---- s5: answer 1 — geography
  { const a = seg('s5'); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s5[1] + 0.8;
      K.cityBase(a);
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.4 });
      waters(a, Q.water, true);
      { const [x0, y0] = CS(-20, 620), [x1, y1] = CS(320, 600); K.arrow([[x0, y0], [lerp(x0, x1, 0.5), y0 - 8 * U], [x1, y1]], (t - Q.army) / 0.8, { color: '#e07766', width: 12, alpha: a * ea(Q.army, e, 0.1, 0.4) }); }
      { const [x, y] = CS(150, 800); K.A('Avar_Cavalry', x, y, 84, 5, Q.army + 0.3, e, { march: 1, gap: 0.42, alpha: a }); }
      K.CL('West_Only_Exposure_Red', cu(Q.onedir, 0.8), a * ea(Q.onedir, e, 0.1, 0.4), { glow: '#e07766' });
      { const [, y] = CS(150, 360); K.T(28 * U, y, 'ONE DIRECTION', Q.onedir, e, { kind: 'red', size: 28, align: 'left' }); }
      K.CL('Land_Walls_Glow', cu(Q.lw, 1.0), a * ea(Q.lw, e, 0.1, 0.4), { glow: '#f0c273' });
      towers(a, Q.lw + 0.4);
      K.G('g_Answer_1_Geography', W / 2, 86 * U, 600, Q.first, e); } }
  // ---- s6: the strongest land walls of the medieval world (cutaway)
  { const a = cin('s6', 'bg_Theodosian_Walls.jpg', { blur: 9, bright: 0.5 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s6[1] + 0.8;
      K.cutPanel(a, [['cut_Wall_Cutaway_Combined.svg', SEG.s6[0] + 0.1, 0.5], ['cut_Defender_Arrow_Overlay.svg', Q.medieval, 0.5]]);
      K.G('g_Answer_1_Geography', W / 2, 60 * U, 560, SEG.s6[0], e, { pop: false, fi: 0 });
      K.T(W / 2, 1042 * U, 'THE STRONGEST WALLS IN THE MEDIEVAL WORLD', Q.strongest + 0.2, e, { kind: 'gold', size: 26 }); } }
  // ---- s7: answer 2 — the sea
  { const a = seg('s7'); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s7[1] + 0.35;
      K.cityBase(a);
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.4 });
      waters(a, SEG.s7[0] - 1);
      K.CL('Land_Walls_Glow', 1, a, { glow: '#f0c273' });
      { const [x, y] = CS(820, 1000); K.G('g_Sea_of_Marmara', x, y, 250, Q.second + 0.4, e, { alpha: a }); }
      { const [x, y] = CS(1260, 1010); K.I('Byzantine_Dromon', x, y, 110, Q.controlled, e, { bob: 4, alpha: a }); }
      hud('g_Sea_Lit', 2, Q.controlled + 0.3, e, a);
      K.CL('Supply_Ships_Open_Sea', cu(Q.fed, 0.9), a * ea(Q.fed, e, 0.1, 0.4));
      { const [x, y] = CS(1050, 720); K.I('Food_Supply_Stores', x, y, 128, Q.fed + 0.4, e, { alpha: a }); }
      K.T(W / 2, 200 * U, 'FED AND SUPPLIED FOREVER', Q.forever, Q.camped - 0.1, { kind: 'blue', size: 28 });
      { const [x, y] = CS(150, 440); K.A('Avar_Cavalry', x, y, 80, 4, Q.camped, e, { gap: 0.42, alpha: a }); }
      { const [x, y] = CS(170, 800); K.A('Caliphate_Infantry', x, y, 74, 5, Q.camped + 0.3, e, { gap: 0.42, alpha: a }); }
      { const [x, y] = CS(160, 590); K.G('g_Food_Supply_Fade', x, y, 110, Q.food, e, { alpha: a }); }
      K.T(W / 2, 200 * U, 'THEY RAN OUT OF FOOD FIRST', Q.food + 0.4, e, { kind: 'red', size: 28 });
      K.G('g_Answer_1_Sea', W / 2, 86 * U, 600, Q.second, e); } }
  // ---- s8: question 2 — what broke it? twice
  { const a = cin('s8', 'bg_Golden_Horn_1204.jpg', { blur: 5, bright: 0.48 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s8[1] + 0.8;
      K.G('g_Question_2', W / 2, 360 * U, 760, Q.broke + 0.3, e);
      K.T(W / 2, 480 * U, 'TWICE', Q.twice, e, { kind: 'red', size: 44 });
      K.G('g_Siege_06', W / 2 - 220 * U, 620 * U, 320, Q.twice + 0.2, e);
      K.G('g_Siege_09', W / 2 + 220 * U, 620 * U, 320, Q.twice + 0.4, e);
      K.G('g_Result_Falls', W / 2 - 220 * U, 720 * U, 250, Q.twice + 0.6, e);
      K.G('g_Result_Falls', W / 2 + 220 * U, 720 * U, 250, Q.twice + 0.8, e);
      K.G('g_Answer_2_Control_Of_Water', W / 2, 890 * U, 600, Q.both + 0.5, e);
      K.G('g_Sea_Failed', W / 2 + 400 * U, 890 * U, 100, Q.tookSea + 0.3, e); } }
  // ---- s9: 1204 through the Golden Horn; 1453 the Bosporus and the ships over land
  { const a = seg('s9'); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s9[1] + 0.8, q = (t0, t1, fi = 0.2, fo = 0.4) => a * ea(t0, t1, fi, fo);
      K.cityBase(a);
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.35 });
      waters(a, SEG.s9[0] - 1);
      K.CL('Land_Walls_Glow', 1, a, { glow: '#f0c273' });
      K.CL('Golden_Horn_Chain_Raised', 1, q(SEG.s9[0], Q.chain + 0.1, 0, 0.2), { glow: '#f0c273' });
      K.CL('Golden_Horn_Chain_Lowered', 1, q(Q.chain, Q.y1453 + 0.2));
      K.CL('Golden_Horn_Chain_Raised', cu(Q.y1453 + 0.2, 0.6), q(Q.y1453 + 0.2, e), { glow: '#f0c273' });
      K.date('g_1204_04_12', Q.y1204, Q.y1453 - 0.1, 320);
      { const [x, y] = CS(1650, 810); K.I('Venetian_Transport_1204', x, y, 130, Q.venet, Q.y1453 - 0.1, { bob: 4, alpha: a });
        K.G('g_Venice', x, y + 70 * U, 190, Q.venet + 0.2, Q.y1453 - 0.1, { alpha: a }); K.flag('g_Crusaders_Symbolic_Standard', x + 110 * U, y - 150 * U, 38, Q.venet + 0.3, Q.y1453 - 0.1); }
      { const [x, y] = CS(1560, 420); K.G('g_Chain_Failed', x, y, 96, Q.chain + 0.2, Q.y1453, { alpha: a }); }
      K.CL('Venetian_Entry_After_Chain_Lowered', cu(Q.came, 1.0), q(Q.came, Q.y1453));
      { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 250, Q.gh, Q.y1453 + 0.3, { alpha: a }); }
      // 1453
      K.date('g_1453_04_22', Q.y1453, e, 320);
      { const [x, y] = CS(1760, 255); K.I('Rumeli_Hisari_Landmark', x, y, 130, Q.mcontrol, e, { alpha: a }); }
      { const [x, y] = CS(1700, 430); K.D('p_Mehmed_II', x, y, 52, 'MEHMED II', Q.mcontrol + 0.2, e); }
      { const [x, y] = CS(1590, 420); K.flag('g_Ottomans_Symbolic_Standard', x, y, 38, Q.mcontrol + 0.4, e); }
      K.CL('Bosporus_Water_Glow', cu(Q.bosp, 0.8), q(Q.bosp, e), { glow: '#e07766', stroke: '#e07766' });
      K.CL('Overland_Log_Track', cu(Q.dragged, 1.2), q(Q.dragged, e));
      K.CL('Ottoman_Ships_Overland_22_April', cu(Q.dragged + 0.3, 1.8), q(Q.dragged + 0.3, e));
      { const L = K.CITY.Ottoman_Ships_Overland_22_April, pts = (L.find((q) => q.pts && q.pts.length && !/^#(12|21)/.test(q.stroke || '')) || L[0]).pts, u = clamp((t - Q.dragged - 0.3) / 2.6), [fx, fy] = pts[Math.min(120, Math.round(u * 120))], [x, y] = CS(fx, fy);
        K.I('Galley_on_Land_Rollers', x, y - 4 * U, 92, Q.dragged + 0.3, e, { alpha: a }); }
      K.T(640 * U, 170 * U, 'AROUND THE CHAIN', Q.around, Q.thin - 0.1, { kind: 'gold', size: 28 });
      [[700, 375], [900, 450], [1100, 512], [1300, 578], [500, 420], [440, 650]].forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy);
        K.I('Byzantine_Defender', x, y, 52, Q.stretch + i * 0.18, e, { flip: i >= 4, alpha: a }); });
      K.T(640 * U, 170 * U, 'STRETCHED THIN', Q.thin, e, { kind: 'red', size: 28 });
      K.CL('Wall_Breach_1453', cu(Q.broken, 0.6), q(Q.broken, e, 0.1, 0.4));
      { const [x, y] = CS(372, 600); K.I('Theodosian_Breached_Tower', x, y, 86, Q.broken + 0.2, e, { alpha: a }); K.burst('g_Smoke_Puff', x, y - 60 * U, 160, Q.broken + 0.2, 1.6); }
    } }
  // ---- s10: question 3 — gunpowder
  { const a = cin('s10', 'bg_Theodosian_Walls.jpg', { blur: 6, bright: 0.5 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s10[1] + 0.8;
      K.G('g_Question_3', W / 2, 250 * U, 760, Q.changed + 0.2, e);
      K.G('g_Answer_3_Gunpowder_And_Decline', W / 2, 390 * U, 600, Q.gun + 0.4, e);
      K.I('Urban_Bombard_Exterior', 700 * U, 930 * U, 300, Q.gun - 0.2, e);
      K.burst('g_Cannon_Flash_Visual', 980 * U, 740 * U, 280, Q.gun + 0.1, 0.9);
      { const u = clamp((t - Q.gun - 0.15) / 0.7), x = lerp(1000, 1640, ease(u)) * U, y = (lerp(740, 900, u) - Math.sin(u * Math.PI) * 120) * U;
        K.I('Stone_Bombard_Ball', x, y, 70, Q.gun + 0.15, e, { pop: false, fi: 0.05 }); } } }
  // ---- s11: a city with nothing left behind its walls
  { const a = seg('s11'); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s11[1] + 0.35;
      K.cityBase(a);
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.5 * (1 - 0.92 * ease(clamp((t - Q.nothingLeft) / 1.2))) });
      waters(a, SEG.s11[0] - 1);
      K.CL('Land_Walls_Glow', 1, a, { glow: '#f0c273' });
      towers(a, SEG.s11[0] - 1);
      K.T(W / 2, 170 * U, 'NOTHING LEFT BEHIND ITS WALLS', Q.nothing + 0.3, e, { kind: 'red', size: 30 }); } }
  // ---- s12: the walls didn't fail; the empire behind them did
  { const a = seg('s12'); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s12[1] + 0.35;
      K.cityBase(a);
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.45 });
      waters(a, SEG.s12[0] - 1);
      // the empire behind the walls drains away from the east (the pack's retreating-territory idea)
      { const u = ease(clamp((t - Q.empireDid) / 1.6)); if (u > 0) { const g = ctx.createLinearGradient(W * (1 - 0.75 * u), 0, W, 0);
        g.addColorStop(0, 'rgba(8,12,18,0)'); g.addColorStop(0.35, `rgba(8,12,18,${0.72 * a})`); g.addColorStop(1, `rgba(8,12,18,${0.8 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } }
      K.CL('Land_Walls_Glow', 1, a, { glow: '#f0c273' });
      towers(a, SEG.s12[0] - 1);
      K.T(W / 2, 200 * U, "THE WALLS DIDN'T FAIL", Q.didntFail + 0.2, e, { kind: 'gold', size: 32 });
      K.T(W / 2, 290 * U, 'THE EMPIRE BEHIND THEM DID', Q.empireDid, e, { kind: 'red', size: 32 }); } }
  // ---- s13: Istanbul today
  { const a = cin('s13', 'bg_Dawn_Constantinople.jpg', { push: 0.015 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s13[1] + 0.8;
      K.G('g_Istanbul', W / 2, 300 * U, 420, Q.ist, e);
      K.T(W / 2, 430 * U, 'A CITY OF MILLIONS', Q.millions, e, { kind: 'gold', size: 32 }); } }
  // ---- s14: the walls are still there
  { const a = cin('s14', 'bg_Modern_Istanbul_Wall.jpg', { push: 0.014 }); cov = Math.max(cov, a);
    if (a > 0) K.T(W / 2, 150 * U, 'THE WALLS ARE STILL THERE', Q.stillThere, SEG.s14[1] + 0.8, { kind: 'gold', size: 32 }); }
  // ---- s15: from the Sea of Marmara to the Golden Horn (today's line of the walls)
  { const a = seg('s15'); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s15[1] + 0.8;
      K.cityBase(a);
      K.CL('Historic_City_Triangle_Gold', 1, a, { fa: 0.3 });
      waters(a, SEG.s15[0] - 1);
      K.CL('Theodosian_Wall_Modern_Trace', cu(Q.runFrom, 1.3), a * ea(Q.runFrom, e, 0.1, 0.4), { glow: '#8de5ec' });
      { const [x, y] = CS(820, 1000); K.G('g_Sea_of_Marmara', x, y, 250, Q.marm, e, { alpha: a }); }
      { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 250, Q.ghorn, e, { alpha: a }); }
      { const [, y] = CS(150, 560); K.T(28 * U, y, 'STILL STANDING', Q.runFrom + 0.5, e, { kind: 'blue', size: 28, align: 'left' }); } } }
  // ---- s16: restored towers, cracked towers, the gates where the attackers stood, walk along them
  { const a = cin('s16', 'bg_Modern_Istanbul_Wall.jpg', { push: 0.012, fx: 0.4 }); cov = Math.max(cov, a);
    if (a > 0) { const e = SEG.s16[1] + 0.8;
      K.I('Theodosian_Intact_Tower', 470 * U, 1030 * U, 210, Q.towers + 0.2, Q.cars);
      K.T(470 * U, 790 * U, 'RESTORED', Q.restored, Q.cars, { kind: 'gold', size: 28 });
      K.I('Theodosian_Breached_Tower', 1450 * U, 1030 * U, 210, Q.cracked, Q.cars);
      K.T(1450 * U, 790 * U, 'CRACKED · COVERED IN PLANTS', Q.cracked + 0.3, Q.cars, { kind: 'white', size: 26 });
      K.T(W / 2, 150 * U, 'CARS DRIVE THROUGH THE GATES', Q.cars, e, { kind: 'white', size: 30 });
      [['Avars', Q.avars], ['Arabs', Q.arabs], ['Bulgars', Q.bulgars], ['Ottomans', Q.otts]].forEach(([f, t0], i) => { const x = W / 2 + (i - 1.5) * 380 * U;
        K.flag(`g_${f}_Symbolic_Standard`, x + 14 * U, 430 * U, 64, t0, e); K.G(`g_${f}_Map_Badge`, x, 640 * U, 210, t0 + 0.15, e); });
      K.T(W / 2, 860 * U, 'YOU CAN WALK ALONG THEM TODAY', Q.walk, e, { kind: 'gold', size: 30 });
      K.T(W / 2, 960 * U, 'THROUGH THE MIDDLE OF THE CITY', Q.middle, e, { kind: 'white', size: 26 }); } }
  // ---- s17: nine great sieges — seven held, two fell, both after the enemy took the water
  { const a = cin('s17', 'bg_Dawn_Constantinople.jpg', { blur: 8, bright: 0.38, push: 0.006 }); cov = Math.max(cov, a);
    if (a > 0) { const e = T1 + 2;
      K.T(W / 2, 170 * U, 'NINE GREAT SIEGES', Q.nine + 0.1, e, { kind: 'gold', size: 34 });
      for (let i = 0; i < 9; i++) { const fell = i === 5 || i === 8, x = W / 2 + ((i % 3) - 1) * 360 * U, y = (300 + Math.floor(i / 3) * 130) * U;
        const glow = fell ? (t > Q.bothFell ? 'rgba(230,90,80,0.95)' : null) : (t > Q.seven + i * 0.08 ? 'rgba(240,194,115,0.9)' : null);
        K.G(`g_Siege_0${i + 1}`, x, y, 300, Q.nine + 0.2 + i * 0.11, e, glow ? { glow } : {}); }
      K.G('g_Final_Score', W / 2, 720 * U, 700, Q.held, e);
      K.G('g_Answer_2_Control_Of_Water', W / 2, 860 * U, 600, Q.enemy + 0.3, e); } }

  // the HUD (walls hold, the sea is lost, no allies) spans the map shot and the city shot after it
  if (t > Q.fewTens && t < Q.keeps + 0.5) {
    const e = Q.keeps + 0.2;
    hud('g_Walls_Lit', 0, Q.fewTens + 1.2, e); hud('g_Sea_Failed', 1, Q.noFleet, e); hud('g_Chain_Failed', 2, Q.noAllies, e);
  }
  return { cin: cov };
}
