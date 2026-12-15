// Part 7 (15:09–18:45): the Latin Empire and Nicaea → 1261 → the Ottomans rise and surround the city → Bayezid's blockade
// (1394), Nicopolis (1396), Manuel II in the West, Timur at Ankara (1402) → Murad II (1422) → Mehmed II, Rumeli Hisari (1452)
// → Urban's bombard → 6 April 1453: armies, defenders, Giustiniani, population → cannons by day, repairs by night → the chain
// → the ships dragged over land behind Galata (22 April) → the defenders stretched thin, the final attack is coming.
// All times come from the VO word timings (K.cue).
import { clamp, lerp, ease } from '../../src/atlas.js';

export const T0 = 909.1, T1 = 1124.8;
export const PLATES = ['01', '02', '09', '10', '11', '12'];
export const IMG = ['Hagia_Sophia_Pre_1453', 'g_Hagia_Sophia', 'g_Crusaders_Symbolic_Standard', 'g_Crusaders_Map_Badge', 'Crusader_Knight',
  'terr_Latin_Empire_1204_Editorial.png', 'terr_Nicaea_1204_Editorial.png', 'terr_Epirus_1204_Editorial.png', 'terr_Trebizond_1204_Editorial.png',
  'terr_Restored_1261_Editorial.png', 'terr_Ottoman_Origin_Editorial.png', 'terr_Ottoman_1394_Editorial.png', 'terr_Timurid_East_Editorial.png',
  'g_Latin_Empire', 'g_Nicaea', 'g_Epirus', 'g_Trebizond', 'g_Asia', 'g_Europe', 'g_1261', 'card_Michael_VIII', 'g_Map_Faction_Colour_Swap', 'g_Food_Supply_Fade',
  'g_Ottomans', 'g_Ottomans_Map_Badge', 'g_Ottomans_Symbolic_Standard', 'Ottoman_Infantry', 'g_City_Focus_Gold_Dot', 'g_City_Focus_Red_Dot',
  'g_1394', 'g_1394_1402', 'g_Siege_07', 'card_Bayezid_I', 'p_Bayezid_I', 'g_1396', 'g_Nicopolis', 'g_Arrow_Shatter_Burst',
  'card_Manuel_II', 'p_Manuel_II', 'card_Timur', 'Seljuk_Cavalry', 'g_1402', 'g_Ankara', 'g_Walls_Idle', 'g_Walls_Lit', 'g_Sea_Lit', 'g_Sea_Idle', 'g_Sea_Failed',
  'g_Chain_Lit', 'g_Chain_Failed', 'g_1422', 'g_Siege_08', 'card_Murad_II', 'p_Murad_II', 'Early_Cannon_1422', 'g_Cannon_Flash_Visual', 'g_Smoke_Puff', 'g_The_Walls_Hold',
  'g_1451', 'card_Mehmed_II', 'p_Mehmed_II', 'bg_Dawn_Constantinople.jpg', 'g_1452', 'Rumeli_Hisari_Landmark', 'g_Rumeli_Hisari', 'Anadolu_Hisari_Landmark',
  'g_Anadolu_Hisari', 'Ottoman_Galley_1453', 'Venetian_Transport_1204', 'g_Black_Sea', 'bg_Theodosian_Walls.jpg', 'card_Urban_Orban', 'Silver_Marks_and_Treasury',
  'Urban_Bombard_Exterior', 'Stone_Bombard_Ball', 'g_Urban_Bombard_Script_Scale', 'Theodosian_Breached_Tower', 'Theodosian_Intact_Tower', 'g_1453_04_06', 'g_Siege_09',
  'g_1453_Armies', 'g_Mehmed_II_Age', 'Byzantine_Defender', 'g_1453_Foreign_Defenders', 'Genoese_Defender', 'Venetian_Sailor', 'card_Giovanni_Giustiniani',
  'g_1453_City_Population', 'g_City_Peak_Population', 'Night_Repair_Workers', 'Harbour_Chain_on_Floats', 'g_The_Chain', 'bg_Galata_Overland_1453.jpg', 'g_1453_04_22',
  'Galley_on_Land_Rollers', 'Ottoman_Ship_Haulers', 'g_Galata', 'g_1453_Overland_Fleet', 'Ottoman_Camp_Drums', 'g_Golden_Horn', 'g_Fire_Plume'];

const CPL = [28.98, 41.01], SOGUT = [30.18, 40.02], NICAEA = [29.72, 40.43], ANKARA = [32.86, 39.93], NICOP = [24.9, 43.7];
// the Bosporus from the Black Sea mouth down to the forts (lon/lat, traced on plate 12)
const STRAIT = [[29.111, 41.232], [29.092, 41.205], [29.076, 41.182], [29.083, 41.155], [29.081, 41.142]];
let Q = {};

export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    crusaders: c('The Crusaders crown', 908), hagia: c('Hagia Sophia', 910), latin: c('Latin Empire', 912), nobles: c('Byzantine nobles escape', 914),
    states: c('their own states', 916), strongest: c('The strongest is', 917), nicaea: c('Nicaea, just across', 918), asia: c('in Asia', 919), y1261: c('In 1261', 920),
    take: c('take Constantinople back', 922), never: c('never recovers', 925), half: c('half empty', 927), poor: c('and poor', 928), anatolia: c('And in Anatolia', 929),
    rising: c('new power is rising', 930), ottomans: c('The Ottomans start', 932), small: c('small Turkish state', 933), nw: c('northwest Anatolia', 934),
    century: c('Within a century', 936), cross: c('cross into Europe', 937), balkans: c('the Balkans', 939), late1300: c('By the late 1300s', 940),
    itself: c('the city itself', 943), surrounded: c('surrounded by Ottoman land', 945), every: c('every side', 946), y1394: c('In 1394', 948), bayezid: c('Bayezid I', 949),
    blockade: c('under blockade', 951), years: c('lasts for years', 953), crusade: c('A crusade from western Europe', 954), save: c('to save the city', 956),
    destroys: c('Bayezid destroys it', 958), nicopolis: c('Nicopolis in 1396', 959), y1396: c('1396', 960), manuel: c('Emperor Manuel II', 962), travels: c('travels as far', 963),
    paris: c('Paris and London', 964), london: c('London', 965), begging: c('begging for help', 966), polite: c('polite welcomes', 967), nothing: c('almost nothing else', 968),
    close: c('close to the end', 970), far: c('happens far away', 972), timur: c('conqueror Timur', 974), invades: c('invades Anatolia', 976), y1402: c('In 1402', 978),
    crushes: c('he crushes', 979), ankara: c('at Ankara', 981), prisoner: c('the sultan prisoner', 982), civil: c('civil war', 984), ends: c('The blockade ends', 986),
    walls: c('saved by its walls', 987), luck: c('saved by luck', 990), y1422: c('In 1422', 992), murad: c('Murad II, besieges', 994), cannons: c('early cannons', 997),
    rebellion: c('a rebellion breaks out', 999), brother: c('own brother', 1002), lifts: c('Murad lifts the siege', 1003), hold: c('the walls hold', 1005),
    running: c('running out of luck', 1007), y1451: c('In 1451', 1009), mehmed: c('Mehmed II', 1012), age: c('19 years old', 1014), goal: c('one goal', 1016),
    y1452: c('In 1452', 1017), fortress: c('builds a fortress', 1018), european: c('European shore', 1020), bosph: c('Bosphorus in just', 1021), months: c('few months', 1022),
    strait: c('controls the strait', 1023), ships: c('Ships coming from', 1025), stopped: c('be stopped', 1026), sea: c('The Sia, which saved', 1027), closing: c('starting to close', 1030),
    weapon: c('he finds a weapon', 1032), urban: c('cannon maker named Urban', 1033), hungary: c('from Hungary', 1035), offered: c('offered his services', 1036),
    afford: c('They can t afford', 1038), mcan: c('Mehmed can', 1039), bombard: c('builds a giant bombard', 1041), meters: c('8 meters long', 1043), balls: c('fires stone balls', 1044),
    kg: c('270 kilograms', 1046), reload: c('takes hours to reload', 1048), hits: c('when it hits', 1050), shake: c('walls shake', 1052), apr6: c('On the 6th of April', 1053),
    begins: c('the siege begins', 1055), armyEst: c('Modern historians estimate', 1057), k50: c('50', 1060), inside: c('Inside the city, there', 1062), k7: c('7', 1064),
    foreign: c('are foreigners', 1066), genoese: c('Genoese and Venetian', 1068), venetian: c('Venetian', 1069), commanded: c('land walls are commanded', 1070),
    giust: c('Giovanni Giustiniani', 1073), pop: c('whole population', 1075), tenth: c('a tenth of what', 1079), day: c('Every day', 1081), outer: c('the outer wall', 1083),
    night: c('Every night', 1084), wood: c('with wood', 1086), chain: c('The chain is raised', 1089), fleet: c('Ottoman fleet can t get past', 1092),
    nobody: c('something nobody expects', 1095), apr22: c('Around the 22nd', 1097), road: c('build a road of greased logs', 1099), galata: c('behind Galata', 1101),
    drag: c('They drag dozens', 1102), lower: c('lower them into', 1104), behind: c('behind the chain', 1106), count: c('One count says', 1108),
    bypassed: c('has been bypassed', 1110), guard: c('have to guard the sea walls', 1113), dont: c('they don t have', 1117), exhausted: c('defenders are exhausted', 1118),
    camp: c('The Ottoman camp', 1121), final: c('one final attack', 1122),
  };
  const moves = [
    { t0: Q.crusaders - 0.3, t1: Q.crusaders + 1.6, to: [29.5, 40.0, 25] },
    { t0: Q.y1261, t1: Q.y1261 + 1.3, to: [29.0, 40.6, 9] },
    { t0: Q.anatolia, t1: Q.anatolia + 1.6, to: [29.0, 41.3, 22] },
    { t0: Q.late1300, t1: Q.late1300 + 1.3, to: [29.2, 41.0, 7] },
    { t0: Q.y1394 + 0.6, t1: Q.y1394 + 0.7, to: [22.0, 44.6, 15], cut: true }, // under the city schematic
    { t0: Q.manuel, t1: Q.manuel + 1.6, to: [14.0, 47.0, 44] },
    { t0: Q.close, t1: Q.close + 1.4, to: [29.0, 41.0, 4.5] },
    { t0: Q.far + 0.3, t1: Q.far + 2.2, to: [38.0, 39.5, 26] },
    { t0: Q.y1402 - 0.2, t1: Q.y1402 + 1.2, to: [35.0, 39.8, 14] },
    { t0: Q.civil, t1: Q.civil + 1.3, to: [31.0, 40.6, 11] },
    { t0: Q.ends, t1: Q.ends + 1.3, to: [29.3, 41.05, 5] },
    { t0: Q.y1422 + 1.0, t1: Q.y1422 + 1.1, to: [30.6, 40.3, 9], cut: true }, // under the city schematic
    { t0: Q.lifts, t1: Q.lifts + 2.4, to: [30.3, 40.4, 8] },
    { t0: Q.mehmed, t1: Q.mehmed + 0.1, to: [29.06, 41.15, 0.8], cut: true }, // under the Mehmed cinematic
    { t0: Q.months + 0.4, t1: Q.months + 1.6, to: [29.07, 41.13, 0.7] },
    { t0: Q.ships - 0.2, t1: Q.ships + 1.4, to: [29.08, 41.15, 0.62] },
    { t0: Q.sea, t1: Q.sea + 1.6, to: [29.05, 41.12, 0.85] },
  ];
  const cityMoves = [
    { t0: Q.y1394 - 0.3, t1: Q.y1394 - 0.2, to: [880, 560, 0.94] },
    { t0: Q.blockade, t1: Q.blockade + 1.6, to: [700, 560, 0.85] },
    { t0: Q.y1422 - 0.3, t1: Q.y1422 - 0.2, to: [900, 560, 0.94] },
    { t0: Q.cannons, t1: Q.cannons + 1.0, to: [760, 560, 0.86] },
    { t0: Q.apr6 - 1.0, t1: Q.apr6 - 0.9, to: [960, 545, 0.985] },
    { t0: Q.inside, t1: Q.inside + 1.2, to: [800, 560, 0.88] },
    { t0: Q.pop, t1: Q.pop + 1.2, to: [960, 545, 0.985] },
    { t0: Q.day, t1: Q.day + 1.0, to: [620, 560, 0.78] },
    { t0: Q.chain, t1: Q.chain + 1.4, to: [1250, 520, 0.62] },
    { t0: Q.lower - 0.5, t1: Q.lower - 0.45, to: [1300, 430, 0.62] },
    { t0: Q.guard, t1: Q.guard + 1.4, to: [1050, 480, 0.75] },
    { t0: Q.exhausted - 0.6, t1: Q.exhausted + 0.8, to: [960, 545, 0.985] },
  ];
  const s = (k, kind, d = 0) => [Q[k] + d, kind];
  const sfx = [s('crusaders', 'pop', 0.7), s('hagia', 'pop'), s('latin', 'wipe'), s('nobles', 'draw', 0.4), s('states', 'pop', 0.3), s('states', 'pop', 0.7), s('nicaea', 'pop'),
    s('asia', 'slide'), s('y1261', 'slide', 0.2), s('take', 'draw'), s('take', 'pop', 0.7), s('take', 'wipe', 1.4), s('never', 'stamp', 0.3), s('half', 'pop', 0.5),
    s('ottomans', 'wipe', 0.2), s('ottomans', 'pop', 0.8), s('small', 'type'), s('century', 'draw'), s('cross', 'draw', 0.2), s('balkans', 'wipe'), s('itself', 'ding', 0.2),
    s('surrounded', 'draw'), s('every', 'stamp', 0.2), s('y1394', 'wipe', -0.3), s('y1394', 'slide', 0.4), s('bayezid', 'slide'), s('blockade', 'draw'), s('years', 'slide'),
    s('crusade', 'draw'), s('destroys', 'draw'), s('nicopolis', 'bonk', 0.4), s('nicopolis', 'scratch', 0.6), s('y1396', 'stamp'), s('manuel', 'slide', 0.5),
    s('travels', 'draw'), s('paris', 'pop', 0.5), s('london', 'pop', 0.3), s('begging', 'type'), s('polite', 'pop'), s('nothing', 'stamp'), s('close', 'ding', 1.0),
    s('timur', 'wipe', 0.3), s('timur', 'slide', 0.6), s('invades', 'draw'), s('y1402', 'slide', 0.3), s('crushes', 'bonk', 0.5), s('ankara', 'scratch'), s('prisoner', 'stamp'),
    s('civil', 'type'), s('walls', 'pop', 0.8), s('luck', 'ding'), s('y1422', 'wipe', -0.3), s('y1422', 'slide', 0.3), s('murad', 'slide'), s('murad', 'pop', 0.8),
    s('cannons', 'bonk', 0.6), s('cannons', 'bonk', 1.4), s('rebellion', 'stamp', 0.4), s('brother', 'type'), s('lifts', 'draw'), s('hold', 'ding'), s('running', 'stamp'),
    s('y1451', 'wipe', -0.2), s('y1451', 'slide', 0.4), s('mehmed', 'slide'), s('age', 'type'), s('goal', 'stamp'), s('y1452', 'wipe', -0.2), s('y1452', 'slide', 0.3),
    s('fortress', 'pop'), s('european', 'pop'), s('bosph', 'pop'), s('months', 'type'), s('strait', 'draw'), s('ships', 'slide'), s('stopped', 'bonk'), s('stopped', 'scratch', 0.2),
    s('sea', 'pop'), s('sea', 'pop', 0.3), s('sea', 'pop', 0.6), s('closing', 'stamp'), s('weapon', 'wipe'), s('urban', 'slide'), s('hungary', 'type'), s('offered', 'draw'),
    s('afford', 'stamp'), s('mcan', 'pop'), s('mcan', 'draw', 0.2), s('bombard', 'drop'), s('meters', 'draw'), s('balls', 'pop'), s('kg', 'slide'), s('reload', 'tick'),
    s('hits', 'bonk', 0.4), s('shake', 'rumble', -0.2), s('shake', 'bonk'), s('apr6', 'wipe', -0.4), s('apr6', 'slide', 0.4), s('begins', 'stamp'), s('armyEst', 'patter'),
    s('k50', 'slide'), s('inside', 'pop', 0.4), s('foreign', 'slide'), s('genoese', 'pop'), s('venetian', 'pop'), s('commanded', 'slide', 1.0), s('pop', 'slide', 0.5),
    s('tenth', 'stamp'), s('day', 'bonk', 0.4), s('day', 'bonk', 1.2), s('outer', 'scratch'), s('outer', 'bonk', 0.3), s('night', 'wipe'), s('wood', 'type'), s('chain', 'draw', 0.5),
    s('chain', 'pop', 1.2), s('fleet', 'draw'), s('fleet', 'bonk', 1.0), s('nobody', 'wipe', 0.2), s('apr22', 'slide'), s('road', 'pop', 0.3), s('galata', 'pop'), s('drag', 'patter'),
    s('lower', 'wipe', -0.3), s('lower', 'draw'), s('behind', 'pop'), s('count', 'slide'), s('bypassed', 'stamp'), s('guard', 'draw'), s('dont', 'type'), s('exhausted', 'type'),
    s('camp', 'patter'), s('final', 'stamp')];
  return { moves, cityMoves, sfx, shakes: [[Q.shake - 0.2, Q.shake + 1.6, 10], [Q.day + 0.4, Q.day + 1.4, 5], [Q.outer + 0.2, Q.outer + 1.2, 5]] };
}

export function draw(K, t) {
  const { ctx, W, H, U, im, C, ea } = K;
  const S = K.S, CS = K.CS, q = Q;
  const cu = (t0, d = 1.0) => clamp((t - t0) / d);
  let cin = 0;
  const CR = '#d94f45', NIC = '#8e5bd0', OTT = '#e0602f', TIM = '#2bb39a';
  const OSTD = 'g_Ottomans_Symbolic_Standard', CSTD = 'g_Crusaders_Symbolic_Standard';
  // top-right defence icons (WALLS / SEA / CHAIN), as in part 2
  const hud = (n, i, t0, t1, a = 1) => K.G(n, W - (330 - i * 125) * U, 118 * U, 108, t0, t1, { alpha: a });

  // ================================================================ A. 909–931: the Latin Empire and the Greek states (map 10) → 1261
  if (t < q.anatolia + 1.5) {
    const out = q.anatolia + 1.2;
    K.P(CPL, '', q.crusaders, out, { star: true });
    { const [x, y] = S(CPL); K.I('Hagia_Sophia_Pre_1453', x - 70 * U, y - 16 * U, 92, q.hagia - 0.4, q.y1261, {});
      K.G('g_Hagia_Sophia', x - 70 * U, y - 140 * U, 220, q.hagia, q.latin + 0.8);
      K.flag(CSTD, x + 44 * U, y - 60 * U, 40, q.crusaders + 0.6, q.take + 0.9);
      K.T(x + 110 * U, y + 60 * U, 'A CRUSADER IS CROWNED EMPEROR', q.crusaders + 1.0, q.latin + 2.2, { kind: 'red', size: 22, align: 'left' }); }
    // territories
    const la = ea(q.latin, q.take + 2.6, 0.6, 0.8);
    K.terr(null, CR, la * 0.92, { img: 'terr_Latin_Empire_1204_Editorial.png', plate: '10', reveal: [28.98, 41.01, cu(q.latin, 1.2)] });
    K.terr(null, '#3f8fe0', ea(q.states + 0.3, q.take + 2.6, 0.5, 0.8) * 0.9, { img: 'terr_Epirus_1204_Editorial.png', plate: '10' });
    K.terr(null, '#2bb39a', ea(q.states + 0.7, q.take + 2.6, 0.5, 0.8) * 0.9, { img: 'terr_Trebizond_1204_Editorial.png', plate: '10' });
    K.terr(null, NIC, ea(q.strongest + 0.6, q.take + 2.6, 0.5, 0.8), { img: 'terr_Nicaea_1204_Editorial.png', plate: '10', reveal: [29.72, 40.43, cu(q.strongest + 0.6, 1.0)] });
    K.terr(null, NIC, ea(q.take + 1.0, out, 0.3, 0.5) * 0.9, { img: 'terr_Restored_1261_Editorial.png', plate: '10', reveal: [28.98, 41.01, cu(q.take + 1.0, 1.6)] });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 44 * U, y - 60 * U, 40, q.take + 1.0, out); }
    K.GL('g_Latin_Empire', [25.6, 42.55], 270, q.latin + 0.4, q.y1261);
    K.GL('g_Crusaders_Map_Badge', [25.3, 40.55], 200, q.latin + 0.8, q.y1261);
    // the nobles escape: three curved arrows out of the city
    [[[20.8, 39.6], 0.0], [[38.8, 40.9], 0.25], [[29.9, 39.2], 0.5]].forEach(([b, d]) => K.Q(CPL, b, q.nobles + d, q.y1261, { color: '#c9a8f0', width: 7, bend: 0.2, dur: 0.9 }));
    K.GL('g_Epirus', [20.4, 38.4], 190, q.states + 0.3, q.y1261);
    K.GL('g_Trebizond', [39.6, 42.55], 230, q.states + 0.7, q.y1261);
    K.GL('g_Nicaea', [30.8, 37.6], 230, q.nicaea, q.y1261);
    { const [x, y] = S(NICAEA); K.flag(K.labarum, x - 34 * U, y - 40 * U, 34, q.nicaea + 0.2, out); }
    { const [x, y] = S([21.4, 40.7]); K.flag(K.labarum, x, y, 28, q.states + 0.4, q.y1261); }
    { const [x, y] = S([40.6, 40.95]); K.flag(K.labarum, x, y, 28, q.states + 0.8, q.y1261); }
    K.GL('g_Asia', [34.6, 38.3], 170, q.asia, q.y1261);
    K.T(W / 2, 170 * U, 'THE STRONGEST: NICAEA', q.strongest, q.asia + 1.2, { kind: 'gold', size: 28 });
    // 1261: Nicaea takes the city back
    K.date('g_1261', q.y1261 + 0.2, q.never + 0.4);
    K.P(NICAEA, 'NICAEA', q.y1261 + 1.4, out, { side: 'right', size: 22 });
    K.RT('10_1261_Nicaea_to_the_City', q.take, out, { dur: 1.2, width: 12 });
    K.card('card_Michael_VIII', q.take + 0.7, q.half + 1.0, { w: 270, y: 180 });
    K.G('g_Map_Faction_Colour_Swap', 1560 * U, 950 * U, 260, q.take + 1.4, q.half + 1.0);
    K.T(W / 2, 170 * U, 'BUT IT NEVER RECOVERS', q.never + 0.3, out - 0.4, { kind: 'red', size: 28 });
    { const [x, y] = S(CPL); K.G('g_Food_Supply_Fade', x - 190 * U, y - 40 * U, 120, q.half + 0.5, out);
      K.T(x - 260 * U, y + 70 * U, 'HALF EMPTY · POOR', q.half, out, { kind: 'white', size: 24, align: 'right' }); }
  }

  // ================================================================ B. 931–949: the Ottomans rise (map 11) and surround the city
  if (t > q.anatolia - 0.5 && t < q.y1394 + 1.2) {
    const out = q.y1394 + 0.8;
    K.terr(null, OTT, ea(q.ottomans + 0.2, q.late1300 + 0.6, 0.5, 0.4), { img: 'terr_Ottoman_Origin_Editorial.png', plate: '11' });
    K.terr(null, OTT, ea(q.balkans, out, 0.8, 0.4) * lerp(0.8, 0.42, ease(cu(q.late1300, 1.3))), { img: 'terr_Ottoman_1394_Editorial.png', plate: '11', reveal: [30.18, 40.02, cu(q.balkans, 2.2)] });
    K.P(SOGUT, 'SÖĞÜT', q.ottomans + 0.6, q.late1300 + 0.4, { side: 'right', size: 22 });
    { const [x, y] = S(SOGUT); K.flag(OSTD, x - 30 * U, y - 62 * U, 38, q.ottomans + 0.8, q.late1300 + 0.4); }
    K.GL('g_Ottomans', [31.8, 38.7], 240, q.ottomans + 0.3, q.late1300 + 0.4);
    K.GL('g_Ottomans_Map_Badge', [34.6, 40.0], 200, q.ottomans + 0.9, q.late1300 + 0.4);
    K.T(W / 2, 170 * U, 'A SMALL TURKISH STATE', q.small, q.nw + 0.1, { kind: 'gold', size: 28 });
    K.T(W / 2, 170 * U, 'NORTHWEST ANATOLIA', q.nw + 0.2, q.century, { kind: 'white', size: 26 });
    K.RT('11_Early_Ottoman_Rise', q.century, q.late1300 + 0.4, { dur: 1.6, width: 11 });
    K.RT('10_Ottomans_Cross_into_Europe', q.cross, q.late1300 + 0.4, { dur: 1.6, width: 11 });
    K.ride('Ottoman_Infantry', '10_Ottomans_Cross_into_Europe', (t - q.cross) / 2.4, 60, q.cross, q.late1300 + 0.4, { dy: -6 });
    K.GL('g_Europe', [21.6, 42.2], 190, q.cross + 0.6, q.late1300 + 0.4);
    K.P([23.92, 43.75], 'BALKANS', q.balkans, q.late1300 + 0.4, { side: 'left', size: 22 });
    K.T(W / 2, 170 * U, 'WITHIN A CENTURY', q.century + 0.1, q.balkans + 0.8, { kind: 'red', size: 28 });
    // the late 1300s: the empire is the city
    { const [x, y] = S(CPL);
      K.G('g_City_Focus_Gold_Dot', x, y, 90, q.itself - 0.4, q.surrounded + 1.6, { nobox: true });
      K.G('g_City_Focus_Red_Dot', x, y, 90, q.surrounded + 1.4, out, { nobox: true });
      K.flag(K.labarum, x + 40 * U, y - 70 * U, 36, q.late1300 + 0.6, out);
      K.T(x, y - 175 * U, 'THE EMPIRE = THE CITY', q.itself, out, { kind: 'gold', size: 26 }); }
    [[[-1, 0.35], 0], [[-0.6, -0.55], 0.2], [[0.75, 0.5], 0.4], [[0.9, -0.45], 0.6]].forEach(([[dx, dy], d]) => K.Q([CPL[0] + dx * 1.6, CPL[1] + dy * 1.6], [CPL[0] + dx * 0.45, CPL[1] + dy * 0.45], q.surrounded + d, out, { color: '#e07766', width: 8, bend: 0.12, dur: 0.6 }));
    K.T(W / 2, 960 * U, 'OTTOMAN LAND ON EVERY SIDE', q.every - 0.2, out, { kind: 'red', size: 28 });
  }

  // ================================================================ C. 948–956: 1394, Bayezid's blockade (city)  ·  1422 (city) is section H
  const cA = Math.max(ea(q.y1394 - 0.3, q.crusade + 0.3, 0.5, 0.6), ea(q.y1422 - 0.3, q.rebellion + 0.3, 0.5, 0.6),
    ea(q.apr6 - 0.9, q.nobody + 1.3, 0.5, 0.6), ea(q.lower - 0.4, T1 + 0.9, 0.5, 0.6));
  if (cA > 0) {
    K.cityBase(cA);
    const qa = (t0, t1, fi = 0.2, fo = 0.4) => cA * ea(t0, t1, fi, fo);
    K.CL('Historic_City_Triangle_Gold', 1, cA, { fa: 0.4 });
    const ghA = ea(q.apr6, q.day, 0, 0.3);
    { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 230, 0, 9999, { fi: 0, fo: 0, pop: false, alpha: cA * ghA }); }
    // land walls: gold; red where the guns break them
    const breached = t > q.outer && t < q.wood + 1.2;
    K.CL('Land_Walls_Glow', 1, cA, breached ? { stroke: '#e07766', glow: '#e07766' } : { glow: '#f0c273' });
    // --- 1394
    if (t < q.crusade + 1) {
      K.date('g_1394', q.y1394 + 0.2, q.years + 0.2);
      K.date('g_1394_1402', q.years + 0.2, q.crusade + 0.3, 300);
      K.siege(7, q.y1394 + 0.4, q.crusade + 0.3);
      K.card('card_Bayezid_I', q.bayezid, q.crusade + 0.3, { w: 270, y: 180 });
      K.CL('1394_Land_Blockade', cu(q.blockade, 1.6), qa(q.blockade, q.crusade + 0.3, 0.1, 0.4));
      { const [x, y] = CS(130, 640); K.A('Ottoman_Infantry', x, y, 110, 8, q.blockade - 0.2, q.crusade + 0.3, { march: 1, gap: 0.4 }); }
      { const [x, y] = CS(110, 380); K.flag(OSTD, x, y, 40, q.bayezid + 0.4, q.crusade + 0.3); }
      { const [x, y] = CS(640, 560); K.flag(K.labarum, x, y, 40, q.y1394 + 0.6, q.crusade + 0.3); }
      { const [x, y] = CS(700, 990); K.T(x, y, 'BLOCKADE · FOR YEARS', q.years, q.crusade + 0.3, { kind: 'red', size: 28 }); }
    }
    // --- 1422
    if (t > q.y1422 - 1 && t < q.rebellion + 1) {
      K.date('g_1422', q.y1422 + 0.2, q.rebellion + 0.3);
      K.siege(8, q.y1422 + 0.4, q.rebellion + 0.3);
      K.card('card_Murad_II', q.murad, q.rebellion + 0.3, { w: 270, y: 180 });
      { const [x, y] = CS(150, 560); K.A('Ottoman_Infantry', x, y, 110, 8, q.murad + 0.8, q.rebellion + 0.3, { march: 1, gap: 0.4 }); }
      { const [x, y] = CS(110, 330); K.flag(OSTD, x, y, 40, q.murad + 0.6, q.rebellion + 0.3); }
      { const [x, y] = CS(190, 770); K.I('Early_Cannon_1422', x, y, 70, q.cannons, q.rebellion + 0.3); K.burst('g_Cannon_Flash_Visual', x + 95 * U, y - 40 * U, 150, q.cannons + 0.6, 0.6); K.burst('g_Cannon_Flash_Visual', x + 95 * U, y - 40 * U, 150, q.cannons + 1.4, 0.6); }
      { const [a0, b0] = CS(290, 720), [a1, b1] = CS(370, 650); K.arrow([[a0, b0], [(a0 + a1) / 2, b0 - 40 * U], [a1, b1]], (t - q.cannons - 0.6) / 0.4, { color: '#e07766', width: 6, alpha: qa(q.cannons + 0.6, q.rebellion + 0.3) }); }
      { const [x, y] = CS(700, 990); K.T(x, y, 'EARLY CANNONS', q.cannons + 0.3, q.rebellion + 0.3, { kind: 'red', size: 28 }); }
    }
    // --- 6 April 1453 → late May
    if (t > q.apr6 - 1) {
      const sA = ea(q.apr6 - 0.5, q.day, 0.3, 0.4);
      K.date('g_1453_04_06', q.apr6 + 0.2, q.armyEst);
      K.siege(9, q.begins, q.nobody + 0.3);
      K.G('g_Mehmed_II_Age', 200 * U, 192 * U, 300, q.armyEst, q.inside);
      // the armies: a huge Ottoman crowd outside, a small group inside
      { const [x, y] = CS(150, 470); K.A('Ottoman_Infantry', x, y, 96, 12, q.k50 - 0.4, q.day, { march: 1, gap: 0.36 }); }
      { const [x, y] = CS(150, 730); K.A('Ottoman_Infantry', x, y, 96, 12, q.k50 - 0.1, q.day, { march: 1, gap: 0.36 }); }
      { const [x, y] = CS(95, 300); K.flag(OSTD, x, y, 40, q.k50 - 0.5, q.day); }
      { const [x, y] = CS(560, 640); K.A('Byzantine_Defender', x, y, 80, 3, q.k7 - 0.3, q.day, { gap: 0.5 }); }
      { const [x, y] = CS(560, 480); K.flag(K.labarum, x, y, 36, q.k7 - 0.1, q.day); }
      { const [x, y] = CS(760, 660); K.I('Genoese_Defender', x, y, 92, q.genoese, q.day); }
      { const [x, y] = CS(860, 670); K.I('Venetian_Sailor', x, y, 92, q.venetian, q.day); }
      K.G('g_1453_Armies', 1560 * U, 960 * U, 440, q.k50 - 0.4, q.foreign);
      K.G('g_1453_Foreign_Defenders', 1560 * U, 960 * U, 440, q.foreign, q.pop + 0.3);
      K.card('card_Giovanni_Giustiniani', q.commanded + 1.0, q.pop + 1.2, { w: 270, y: 180 });
      { const [x, y] = CS(275, 860); K.T(x, y, 'THE LAND WALLS', q.commanded + 0.6, q.pop + 1.2, { kind: 'gold', size: 24 }); }
      { const [x, y] = CS(470, 610); K.I('Genoese_Defender', x, y, 96, q.giust + 0.2, q.day, { pop: true });
        K.arrow([[W - 330 * U, 420 * U], [x + 60 * U, y - 60 * U]], cu(q.giust + 0.4, 0.6), { color: '#f0c273', width: 5, alpha: ea(q.giust + 0.4, q.pop + 1.0, 0.1, 0.4) }); }
      K.T(W - 195 * U, 540 * U, 'GENOESE COMMANDER', q.giust + 0.3, q.pop + 1.2, { kind: 'gold', size: 22 });
      K.G('g_1453_City_Population', 1560 * U, 960 * U, 440, q.pop + 0.5, q.day);
      K.G('g_City_Peak_Population', 1560 * U, 810 * U, 380, q.tenth - 0.6, q.day, { alpha: 0.9 });
      K.T(1560 * U, 690 * U, 'A TENTH OF WHAT IT ONCE WAS', q.tenth, q.day, { kind: 'red', size: 22 });
      void sA;
      // every day: the guns; every night: the repairs
      const TW = [[452, 360], [402, 560], [352, 790]];
      if (t > q.day - 0.5 && t < q.chain + 0.5) {
        const dA = ea(q.day, q.chain + 0.2, 0.3, 0.4);
        [[150, 430, 0.4], [140, 700, 1.2]].forEach(([fx, fy, d]) => { const [x, y] = CS(fx, fy);
          K.I('Urban_Bombard_Exterior', x, y, 64, q.day + d - 0.3, q.chain + 0.2);
          K.burst('g_Cannon_Flash_Visual', x + 70 * U, y - 34 * U, 140, q.day + d, 0.6); K.burst('g_Cannon_Flash_Visual', x + 70 * U, y - 34 * U, 140, q.day + d + 2.0, 0.6); });
        K.CL('Wall_Breach_1453', cu(q.outer, 0.6), cA * ea(q.outer, q.wood + 1.2, 0.1, 0.5));
        TW.forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy + 30); K.I(t > q.wood + 1.0 ? 'Theodosian_Intact_Tower' : 'Theodosian_Breached_Tower', x, y, 74, i ? q.outer + i * 0.25 : q.outer, q.chain + 0.2);
          if (t < q.night) K.burst('g_Smoke_Puff', x, y - 40 * U, 140, q.outer + i * 0.3, 1.4); });
        // night
        const nA = ea(q.night, q.chain, 0.5, 0.5); if (nA > 0) { ctx.fillStyle = `rgba(6,14,40,${0.45 * nA})`; ctx.fillRect(0, 0, W, H); }
        { const [x, y] = CS(610, 700); K.I('Night_Repair_Workers', x, y, 150, q.night + 0.3, q.chain); }
        K.T(W / 2, 1000 * U, 'BY DAY THE GUNS', q.day + 0.3, q.night, { kind: 'red', size: 28 });
        K.T(W / 2, 1000 * U, 'BY NIGHT: WOOD · EARTH · STONES', q.wood - 0.2, q.chain, { kind: 'gold', size: 26 });
        void dA;
      }
      // the chain
      const chainOn = t > q.chain + 0.4;
      K.CL('Golden_Horn_Chain_Raised', cu(q.chain + 0.5, 1.0), qa(q.chain + 0.5, 9999, 0.1, 0.01), { glow: t > q.bypassed + 0.4 ? '#9aa3a8' : '#f0c273' });
      if (chainOn) {
        { const [x, y] = CS(1610, 560); K.I('Harbour_Chain_on_Floats', x, y, 64, q.chain + 1.2, q.nobody + 0.3); }
        { const [x, y] = CS(1640, 420); K.G('g_The_Chain', x, y, 220, q.chain + 1.2, q.nobody + 0.3); }
        K.CL('Ottoman_Ships_Stopped_At_Chain', cu(q.fleet, 0.9), qa(q.fleet, q.nobody + 0.3, 0.1, 0.4));
        { const [x, y] = CS(1660, 820); K.I('Ottoman_Galley_1453', x, y, 76, q.fleet - 0.2, q.nobody + 0.3, { bob: 4 }); }
        { const [x, y] = CS(1488, 570); K.burst('g_Arrow_Shatter_Burst', x, y, 120, q.fleet + 1.0, 0.9); }
        { const [x, y] = CS(1330, 760); K.T(x, y, 'THE FLEET CAN’T PASS', q.fleet + 0.6, q.nobody + 0.3, { kind: 'red', size: 24 }); }
      }
      // the ships come over the hill behind Galata
      if (t > q.lower - 0.5) {
        K.CL('Overland_Log_Track', cu(q.lower - 0.2, 1.0), qa(q.lower - 0.2, 9999, 0.1, 0.01));
        K.CL('Ottoman_Ships_Overland_22_April', cu(q.lower + 0.4, 1.6), qa(q.lower + 0.4, q.guard + 1.0, 0.1, 0.5));
        { const tr = K.CITY.Ottoman_Ships_Overland_22_April[1].pts, u = clamp((t - q.lower - 0.4) / 2.6), i = Math.min(tr.length - 1, Math.round(u * (tr.length - 1))), [x, y] = CS(tr[i][0], tr[i][1]);
          K.I('Galley_on_Land_Rollers', x, y + 20 * U, 62, q.lower + 0.4, q.behind + 0.6); }
        [[1000, 470, 0], [1170, 520, 0.4], [880, 430, 0.8]].forEach(([fx, fy, d]) => { const [x, y] = CS(fx, fy); K.I('Ottoman_Galley_1453', x, y, 58, q.behind + d, q.exhausted, { bob: 3 }); });
        K.G('g_1453_Overland_Fleet', 1560 * U, 960 * U, 440, q.count, q.guard + 0.6);
        K.T(W / 2, 1000 * U, 'BYPASSED · NOT BROKEN', q.bypassed + 0.3, q.guard + 0.4, { kind: 'gold', size: 26 });
        K.CL('Sea_Walls_Golden_Horn', cu(q.guard, 1.2), qa(q.guard, q.final + 2, 0.1, 0.5), { stroke: '#e07766', glow: '#e07766' });
        [[700, 380, 0.3], [960, 470, 0.6], [1220, 560, 0.9]].forEach(([fx, fy, d]) => { const [x, y] = CS(fx, fy); K.I('Byzantine_Defender', x, y, 60, q.guard + d, q.exhausted, { flip: true }); });
        { const [x, y] = CS(1000, 700); K.T(x, y, 'SOLDIERS THEY DON’T HAVE', q.dont, q.exhausted + 0.2, { kind: 'red', size: 26 }); }
        K.T(W / 2, 170 * U, 'THE DEFENDERS ARE EXHAUSTED', q.exhausted + 0.3, T1 + 0.9, { kind: 'white', size: 28 });
        { const [x, y] = CS(170, 600); K.I('Ottoman_Camp_Drums', x, y, 110, q.camp, T1 + 0.9); }
        { const [x, y] = CS(150, 840); K.A('Ottoman_Infantry', x, y, 90, 10, q.camp + 0.5, T1 + 0.9, { march: 1, gap: 0.36 }); }
        { const [x, y] = CS(100, 380); K.flag(OSTD, x, y, 40, q.camp + 0.3, T1 + 0.9); }
        { const [x, y] = CS(40, 250); K.T(x, y, 'ONE FINAL ATTACK', q.final, T1 + 0.9, { kind: 'red', size: 30, align: 'left' }); }
      }
      // WALLS / SEA / CHAIN
      if (t > q.chain + 0.5) {
        hud('g_Walls_Lit', 0, q.chain + 0.6, T1 + 0.9, cA);
        hud(t > q.lower + 0.4 ? 'g_Sea_Failed' : 'g_Sea_Lit', 1, q.chain + 0.8, T1 + 0.9, cA);
        hud(t > q.bypassed + 0.4 ? 'g_Chain_Failed' : 'g_Chain_Lit', 2, q.chain + 1.0, T1 + 0.9, cA);
      }
    }
    cin = cA;
  }

  // ================================================================ D. 955–962: Nicopolis 1396 (map 11)
  if (t > q.crusade - 1 && t < q.manuel + 2.2) {
    const out = q.manuel + 1.6;
    K.RT('11_Nicopolis_Relief_Crusade', q.crusade + 0.2, out, { dur: 1.6, width: 12 });
    K.ride('Crusader_Knight', '11_Nicopolis_Relief_Crusade', (t - q.crusade - 0.2) / 3.6, 92, q.crusade + 0.2, q.nicopolis + 0.5, { dy: -8 });
    { const [x, y] = S([19.6, 46.6]); K.flag(CSTD, x, y - 30 * U, 40, q.crusade + 0.3, out); K.G('g_Crusaders_Map_Badge', x - 140 * U, y + 20 * U, 190, q.crusade + 0.5, out); }
    K.T(W / 2, 170 * U, 'A CRUSADE TO SAVE THE CITY', q.save - 0.6, q.destroys + 0.4, { kind: 'gold', size: 28 });
    K.RT('11_Bayezid_to_Nicopolis', q.destroys, out, { dur: 1.2, width: 12 });
    K.ride('Ottoman_Infantry', '11_Bayezid_to_Nicopolis', (t - q.destroys) / 1.6, 92, q.destroys, out, { dy: -8 });
    { const [x, y] = S([27.4, 42.6]); K.flag(OSTD, x + 40 * U, y, 40, q.destroys + 0.2, out); K.G('g_Ottomans_Map_Badge', x + 20 * U, y + 120 * U, 190, q.destroys + 1.2, out);
      K.D('p_Bayezid_I', x + 150 * U, y - 110 * U, 52, '', q.destroys + 0.1, out); }
    { const [x, y] = S(NICOP); K.burst('g_Arrow_Shatter_Burst', x, y - 30 * U, 200, q.nicopolis + 0.4, 1.0); K.G('g_Nicopolis', x - 40 * U, y + 90 * U, 230, q.nicopolis + 0.2, out); }
    K.date('g_1396', q.y1396, out);
    K.T(W / 2, 170 * U, 'THE CRUSADE IS DESTROYED', q.destroys + 2.2, out, { kind: 'red', size: 28 });
  }

  // ================================================================ E. 962–975: Manuel II in the West (map 09) → the city near the end
  if (t > q.manuel - 0.5 && t < q.far + 2.6) {
    const out = q.close + 1.2;
    K.P(CPL, '', q.manuel + 0.3, q.far + 2.2, { star: true });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 30 * U, y - 60 * U, 34, q.manuel + 0.5, out); }
    K.card('card_Manuel_II', q.manuel + 0.5, q.nothing + 1.6, { w: 270, y: 180 });
    K.RT('09_Manuel_II_Western_Journey', q.travels, out, { dur: 2.2, width: 11 });
    { const [lo, la] = K.routePt('09_Manuel_II_Western_Journey', clamp((t - q.travels) / 2.2)), [x, y] = S([lo, la]); K.D('p_Manuel_II', x, y - 90 * U, 40, '', q.travels + 0.1, out); }
    K.P([2.35, 48.86], 'PARIS', q.paris + 0.4, out, { side: 'left', size: 22 });
    K.P([-0.13, 51.5], 'LONDON', q.london + 0.2, out, { side: 'left', size: 22 });
    K.T(W / 2, 170 * U, 'BEGGING FOR HELP', q.begging, q.polite + 0.2, { kind: 'gold', size: 28 });
    { const [x, y] = S([1.0, 46.0]); K.T(x, y, 'POLITE WELCOMES', q.polite, out, { kind: 'white', size: 24 }); }
    { const [x, y] = S([1.0, 46.0]); K.T(x, y + 60 * U, 'ALMOST NOTHING ELSE', q.nothing, out, { kind: 'red', size: 24 }); }
    { const [x, y] = S([4.0, 43.6]); K.I('Silver_Marks_and_Treasury', x, y + 40 * U, 90, q.nothing + 0.3, out); K.burst('g_Arrow_Shatter_Burst', x, y - 30 * U, 130, q.nothing + 0.6, 0.8); }
    // the city is close to the end
    { const [x, y] = S(CPL); K.G('g_City_Focus_Red_Dot', x, y, 110, q.close + 0.8, q.far + 2.2, { nobox: true });
      K.T(x - 120 * U, y - 150 * U, 'CLOSE TO THE END', q.close + 1.0, q.far + 0.4, { kind: 'red', size: 28, align: 'right' }); }
  }

  // ================================================================ F. 973–992: Timur, Ankara 1402 → civil war → saved by luck
  if (t > q.far && t < q.y1422 + 0.6) {
    const out = q.y1422 + 0.2;
    K.terr(null, OTT, ea(q.far + 0.6, q.ends + 0.6, 0.6, 0.6) * (0.75 + (t > q.civil + 0.4 && t < q.ends ? 0.2 * Math.sin(t * 9) : 0)), { img: 'terr_Ottoman_1394_Editorial.png', plate: '11' });
    K.terr(null, TIM, ea(q.timur + 0.3, q.ends + 0.6, 0.6, 0.6) * 0.85, { img: 'terr_Timurid_East_Editorial.png', plate: '11', reveal: [52.0, 38.0, cu(q.timur + 0.3, 1.6)] });
    K.card('card_Timur', q.timur + 0.6, q.prisoner - 0.2, { w: 270, y: 180 });
    { const [x, y] = S([46.5, 37.0]); K.T(x, y, 'TIMURIDS', q.timur + 0.9, q.y1402, { kind: 'blue', size: 26 }); }
    K.GL('g_Ottomans', [30.6, 41.95], 220, q.far + 0.9, q.y1402);
    { const [x, y] = S([28.5, 40.0]); K.flag(OSTD, x, y, 34, q.far + 1.1, q.ends); }
    K.RT('11_Timur_Ankara_1402', q.invades, q.ends + 0.6, { dur: 2.0, width: 12 });
    K.ride('Seljuk_Cavalry', '11_Timur_Ankara_1402', (t - q.invades) / 3.6, 64, q.invades, q.ends + 0.4, { dy: -8, flip: true });
    K.date('g_1402', q.y1402 + 0.3, q.civil + 0.2);
    { const [x, y] = S(ANKARA);
      K.A('Ottoman_Infantry', x - 120 * U, y + 6 * U, 64, 6, q.crushes - 0.4, q.ends + 0.4, { gap: 0.42 });
      K.burst('g_Arrow_Shatter_Burst', x - 40 * U, y - 40 * U, 220, q.crushes + 0.5, 1.0);
      K.G('g_Ankara', x - 10 * U, y + 90 * U, 210, q.ankara, q.ends + 0.4);
      K.D('p_Bayezid_I', x - 290 * U, y - 70 * U, 56, '', q.crushes + 0.4, q.ends + 0.4);
      K.T(x - 290 * U, y - 175 * U, 'THE SULTAN TAKEN PRISONER', q.prisoner, q.ends + 0.4, { kind: 'red', size: 24 }); }
    K.T(W / 2, 170 * U, 'OTTOMAN CIVIL WAR', q.civil, q.ends + 0.6, { kind: 'red', size: 28 });
    // the blockade ends: the city is saved — by luck
    { const [x, y] = S(CPL); K.P(CPL, 'CONSTANTINOPLE', q.ends + 0.4, out, { star: true, side: 'right', size: 22 });
      K.flag(K.labarum, x - 40 * U, y - 66 * U, 36, q.ends + 0.6, out);
      K.T(x + 40 * U, y + 110 * U, 'BLOCKADE OVER', q.ends + 0.6, out, { kind: 'gold', size: 26, align: 'left' }); }
    hud('g_Walls_Lit', 0, q.walls + 0.8, out);
    K.T(W / 2, 170 * U, 'NOT THE WALLS…', q.walls + 0.3, q.luck - 0.1, { kind: 'white', size: 28 });
    K.T(W / 2, 170 * U, '…SAVED BY LUCK', q.luck, out, { kind: 'gold', size: 30 });
  }

  // ================================================================ H2. 1000–1011: the rebellion, Murad lifts the siege (map 11)
  if (t > q.rebellion - 1 && t < q.y1451 + 1) {
    const out = q.y1451 + 0.6;
    K.P(CPL, '', q.rebellion - 0.4, out, { star: true });
    { const [x, y] = S(CPL); K.D('p_Murad_II', x - 130 * U, y - 10 * U, 46, '', q.rebellion - 0.2, q.running);
      K.flag(OSTD, x + 50 * U, y + 90 * U, 34, q.rebellion, q.lifts + 2.2); }
    { const [x, y] = S([32.4, 39.4]); K.burst('g_Fire_Plume', x, y, 160, q.rebellion + 0.4, 1.4); K.G('g_Smoke_Puff', x, y - 20 * U, 140, q.rebellion + 0.4, q.lifts + 2.4, { nobox: true, alpha: 0.85 });
      K.T(x, y + 80 * U, 'REBELLION IN ANATOLIA', q.rebellion + 0.4, q.lifts + 2.4, { kind: 'red', size: 24 });
      K.T(x, y + 140 * U, 'LED BY HIS OWN BROTHER', q.brother - 0.4, q.lifts + 2.4, { kind: 'white', size: 22 }); }
    K.RT('11_1422_Ottoman_Pullback', q.lifts, q.running + 0.4, { dur: 1.4, width: 12 });
    K.ride('Ottoman_Infantry', '11_1422_Ottoman_Pullback', (t - q.lifts) / 2.0, 56, q.lifts, q.running + 0.4, { dy: -8, flip: true });
    K.G('g_The_Walls_Hold', W / 2, 170 * U, 330, q.hold, q.running);
    hud('g_Walls_Lit', 0, q.hold + 0.2, out);
    { const [x, y] = S(CPL); K.G('g_City_Focus_Red_Dot', x, y, 100, q.running - 0.2, out, { nobox: true }); }
    K.T(W / 2, 170 * U, 'RUNNING OUT OF LUCK', q.running, out, { kind: 'red', size: 30 });
  }

  // ================================================================ G. 1010–1019: Mehmed II (cinematic over dawn Constantinople)
  const mA = K.full('bg_Dawn_Constantinople.jpg', q.y1451 - 0.2, q.y1452 + 0.3, { blur: 8, bright: 0.5, fi: 0.5, fo: 0.5 });
  if (mA > 0) {
    K.date('g_1451', q.y1451 + 0.3, q.y1452 + 0.2);
    K.card('card_Mehmed_II', q.mehmed - 1.0, q.y1452 + 0.2, { w: 330, y: 260, x: 520 * U });
    K.T(1000 * U, 330 * U, 'A NEW SULTAN', q.y1451 + 1.4, q.y1452 + 0.2, { kind: 'white', size: 30, align: 'left' });
    K.T(1000 * U, 430 * U, '19 YEARS OLD', q.age, q.y1452 + 0.2, { kind: 'gold', size: 32, align: 'left' });
    K.T(1000 * U, 530 * U, 'ONE GOAL: THE CITY', q.goal, q.y1452 + 0.2, { kind: 'red', size: 32, align: 'left' });
    K.flag(OSTD, 1100 * U, 700 * U, 64, q.mehmed + 0.3, q.y1452 + 0.2);
    K.G('g_Ottomans_Map_Badge', 1300 * U, 740 * U, 150, q.mehmed + 0.6, q.y1452 + 0.2);
    cin = Math.max(cin, mA);
  }

  // ================================================================ I. 1018–1033: Rumeli Hisari, the strait closes (plate 12)
  if (t > q.y1452 - 0.6 && t < q.weapon + 1.2) {
    const out = q.weapon + 0.8;
    K.date('g_1452', q.y1452 + 0.3, q.strait);
    { const [x, y] = S([29.056, 41.085]); K.I('Rumeli_Hisari_Landmark', x - 190 * U, y + 40 * U, 150, q.fortress + 0.2, out); K.G('g_Rumeli_Hisari', x - 190 * U, y + 86 * U, 250, q.fortress + 0.5, out);
      K.flag(OSTD, x - 330 * U, y - 120 * U, 40, q.fortress + 0.4, out); }
    { const [x, y] = S([29.066, 41.083]); K.I('Anadolu_Hisari_Landmark', x + 200 * U, y + 40 * U, 130, q.bosph, out); K.G('g_Anadolu_Hisari', x + 200 * U, y + 86 * U, 250, q.bosph + 0.3, out); }
    K.GL('g_Europe', [28.83, 41.17], 190, q.european, out);
    K.GL('g_Asia', [29.33, 41.17], 170, q.european + 0.4, out);
    K.T(W / 2, 960 * U, 'BUILT IN A FEW MONTHS', q.months, Math.min(q.ships, q.strait + 0.25), { kind: 'gold', size: 28 });
    // the guns close the strait
    K.glow([[29.035, 41.1], [29.095, 41.094]], ea(q.strait + 0.2, out, 0.3, 0.4) * (0.75 + 0.25 * Math.sin(t * 6)), { color: '#e07766', width: 9 });
    { const [x, y] = S([29.068, 41.104]); K.I('Ottoman_Galley_1453', x, y, 72, q.strait, out, { bob: 4 }); }
    K.T(W / 2, 960 * U, 'NOW HE CONTROLS THE STRAIT', q.strait + 0.3, q.sea, { kind: 'red', size: 28 });
    K.GL('g_Black_Sea', [29.2, 41.25], 230, q.ships - 0.2, out);
    { // a merchant ship from the Black Sea, stopped above the forts
      const u = clamp((t - q.ships) / 1.8), L = STRAIT.length - 1, f = u * L, i = Math.min(L - 1, Math.floor(f)), s = f - i;
      const ll = [lerp(STRAIT[i][0], STRAIT[i + 1][0], s), lerp(STRAIT[i][1], STRAIT[i + 1][1], s)], [x, y] = S(ll);
      K.I('Venetian_Transport_1204', x, y, 86, q.ships, out, { bob: 4 });
      K.burst('g_Arrow_Shatter_Burst', x, y - 50 * U, 160, q.stopped + 0.2, 0.9);
      K.T(x + 90 * U, y - 40 * U, 'STOPPED', q.stopped + 0.2, out, { kind: 'red', size: 26, align: 'left' }); }
    hud('g_Walls_Lit', 0, q.sea, out); hud(t > q.closing ? 'g_Sea_Failed' : 'g_Sea_Lit', 1, q.sea + 0.3, out); hud('g_Chain_Lit', 2, q.sea + 0.6, out);
    K.T(W / 2, 960 * U, 'THE SEA IS STARTING TO CLOSE', Math.max(q.closing, q.sea + 0.1), out, { kind: 'red', size: 28 });
  }

  // ================================================================ J. 1033–1054: Urban and his bombard (cinematic over the walls)
  const uA = K.full('bg_Theodosian_Walls.jpg', q.weapon, q.apr6, { blur: 8, bright: 0.5, fi: 0.5, fo: 0.5 });
  if (uA > 0) {
    ctx.save(); ctx.translate(K.shake[0] * 2, K.shake[1] * 2);
    K.T(W / 2, 170 * U, 'A NEW WEAPON', q.weapon + 0.2, q.urban + 0.4, { kind: 'gold', size: 30 });
    K.card('card_Urban_Orban', q.urban + 0.2, q.apr6, { w: 270, y: 180, x: 60 * U });
    K.T(370 * U, 540 * U, 'FROM HUNGARY', q.hungary, q.bombard, { kind: 'white', size: 24, align: 'left' });
    // he offers himself to the Byzantines (who can't pay), then to Mehmed (who can)
    K.flag(K.labarum, 1250 * U, 330 * U, 56, q.offered, q.bombard);
    K.arrow([[620 * U, 330 * U], [900 * U, 290 * U], [1180 * U, 330 * U]], (t - q.offered) / 0.8, { color: '#b4def0', width: 8, alpha: uA * ea(q.offered, q.bombard, 0.1, 0.4) });
    K.I('Silver_Marks_and_Treasury', 1460 * U, 380 * U, 90, q.afford - 0.2, q.bombard);
    K.burst('g_Arrow_Shatter_Burst', 1460 * U, 340 * U, 160, q.afford + 0.3, 0.9);
    K.T(1300 * U, 460 * U, 'THEY CAN’T AFFORD HIM', q.afford, q.bombard, { kind: 'red', size: 24 });
    K.D('p_Mehmed_II', 1300 * U, 690 * U, 64, '', q.mcan, q.bombard);
    K.flag(OSTD, 1460 * U, 660 * U, 46, q.mcan + 0.2, q.bombard);
    K.arrow([[620 * U, 520 * U], [900 * U, 640 * U], [1210 * U, 690 * U]], (t - q.mcan - 0.2) / 0.8, { color: C.gold, width: 8, alpha: uA * ea(q.mcan + 0.2, q.bombard, 0.1, 0.4) });
    K.T(1300 * U, 820 * U, 'MEHMED CAN', q.mcan + 0.3, q.bombard, { kind: 'gold', size: 26 });
    // the great bombard
    K.I('Urban_Bombard_Exterior', 1080 * U, 930 * U, 320, q.bombard, q.apr6);
    { const a = uA * ea(q.meters, q.hits, 0.2, 0.4); if (a > 0) { const u = ease(clamp((t - q.meters) / 0.6)), x0 = 840 * U, x1 = lerp(x0, 1320 * U, u), y = 575 * U;
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.gold; ctx.lineWidth = 4 * U; ctx.beginPath(); ctx.moveTo(x0, y - 14 * U); ctx.lineTo(x0, y + 14 * U); ctx.moveTo(x0, y); ctx.lineTo(x1, y);
        if (u >= 1) { ctx.moveTo(x1, y - 14 * U); ctx.lineTo(x1, y + 14 * U); } ctx.stroke(); ctx.restore(); } }
    K.T(1080 * U, 520 * U, 'ABOUT 8 METRES LONG', q.meters + 0.3, q.hits, { kind: 'gold', size: 26 });
    K.I('Stone_Bombard_Ball', 1560 * U, 950 * U, 120, q.balls + 0.2, q.hits - 0.1);
    K.G('g_Urban_Bombard_Script_Scale', 1560 * U, 700 * U, 440, q.kg, q.hits - 0.1);
    K.T(W / 2, 170 * U, 'HOURS TO RELOAD', q.reload + 0.2, q.hits + 0.4, { kind: 'white', size: 28 });
    // it fires: the old walls shake
    K.burst('g_Cannon_Flash_Visual', 1380 * U, 700 * U, 360, q.hits + 0.3, 0.8);
    K.arrow([[1400 * U, 700 * U], [1560 * U, 620 * U], [1700 * U, 760 * U]], (t - q.hits - 0.4) / 0.4, { color: '#e07766', width: 8, alpha: uA * ea(q.hits + 0.4, q.apr6, 0.1, 0.3) });
    K.I('Theodosian_Breached_Tower', 1730 * U, 960 * U, 230, q.shake - 0.3, q.apr6);
    K.burst('g_Smoke_Puff', 1730 * U, 760 * U, 300, q.shake - 0.1, 1.6);
    K.T(W / 2, 170 * U, 'THE OLD WALLS SHAKE', q.shake, q.apr6, { kind: 'red', size: 30 });
    ctx.restore();
    cin = Math.max(cin, uA);
  }

  // ================================================================ L. 1095–1105: the road of greased logs (cinematic)
  const gA = K.full('bg_Galata_Overland_1453.jpg', q.nobody + 0.1, q.lower + 0.2, { fi: 0.6, fo: 0.5, push: 0.01 });
  if (gA > 0) {
    K.dim(0.12 * gA);
    K.T(W / 2, 170 * U, 'SOMETHING NOBODY EXPECTS', q.nobody + 0.5, q.apr22 + 0.6, { kind: 'gold', size: 30 });
    K.date('g_1453_04_22', q.apr22 + 0.2, q.lower);
    K.T(W / 2, 170 * U, 'A ROAD OF GREASED LOGS', q.road + 0.3, q.lower, { kind: 'white', size: 28 });
    { const dx = (t - q.road) * 28 * U; K.I('Galley_on_Land_Rollers', 1300 * U - dx, 960 * U, 300, q.road + 0.2, q.lower);
      K.I('Ottoman_Ship_Haulers', 760 * U - dx, 980 * U, 230, q.drag, q.lower); }
    K.G('g_Galata', 1480 * U, 420 * U, 250, q.galata, q.lower);
    K.T(560 * U, 560 * U, 'DOZENS OF SHIPS OVER LAND', q.drag + 0.4, q.lower, { kind: 'red', size: 26 });
    cin = Math.max(cin, gA);
  }
  return { cin };
}
