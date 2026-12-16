// Part 6 (11:34–15:09): the empire c.1050 → the Seljuks → Manzikert 1071, Romanos IV taken → civil war, Anatolia lost →
// a call for help → the First Crusade (1095) passes the city → the westerners see its walls, churches, gold → 1202: the Fourth
// Crusade gathers in Venice, aims at Egypt, cannot pay → Dandolo → Alexios Angelos and his promise → the fleet turns to
// Constantinople → July 1203: Galata, the chain falls → Isaac restored, Alexios crowned → the promise fails → 1204: 9 and 12
// April attacks from the Golden Horn → over the masts → the looting, the bronze horses to Venice → the city falls, to a
// Christian army, through the Golden Horn. All times come from the VO word timings (K.cue); the words between 828.5 and
// 835.8 are missing from the word list, so those beats are timed from "The Usurper emperor flees".
import { clamp, lerp, ease } from '../../src/atlas.js';

export const T0 = 693.8, T1 = 909.1;
export const PLATES = ['01', '08', '09', '02'];
export const IMG = ['g_c1050', 'terr_Byzantium_1050_Editorial.png', 'terr_Seljuk_Anatolia_Post_1071_Editorial.png', 'terr_Byzantine_Coasts_Post_1071_Editorial.png',
  'Byzantine_Defender', 'Food_Supply_Stores', 'g_Seljuk_Turks', 'Seljuk_Cavalry', 'card_Alp_Arslan', 'p_Alp_Arslan', 'g_1071_08_26', 'g_Manzikert',
  'card_Romanos_IV', 'p_Romanos_IV', 'g_Arrow_Shatter_Burst', 'g_Smoke_Puff', 'g_A_Call_for_Help', 'g_1095', 'g_First_Crusade_1095', 'g_Crusaders_Symbolic_Standard',
  'g_Crusaders_Map_Badge', 'g_Crusaders_Route_Arrow', 'Crusader_Knight', 'bg_Dawn_Constantinople.jpg', 'New_Rome_City', 'Theodosian_Intact_Tower',
  'Hagia_Sophia_Pre_1453', 'Silver_Marks_and_Treasury', 'g_1202', 'g_Venice', 'g_Fourth_Crusade_1202', 'Venetian_Transport_1204', 'card_Enrico_Dandolo',
  'p_Enrico_Dandolo', 'g_Blind_In_90s', 'card_Alexios_IV_Angelos', 'p_Alexios_IV_Angelos', 'card_Isaac_II_Angelos', 'p_Isaac_II_Angelos', 'card_Alexios_III_Angelos',
  'p_Alexios_III_Angelos', 'g_Alexios_Promise', 'bg_Theodosian_Walls.jpg', 'g_1203_July', 'g_1203_08_01', 'g_Siege_06', 'g_Galata', 'g_Golden_Horn', 'g_Bosporus',
  'Galata_Harbour_Chain_Tower', 'g_Walls_Lit', 'g_Sea_Lit', 'g_Sea_Failed', 'g_Chain_Lit', 'g_Chain_Failed', 'Hagia_Sophia_Worshippers', 'g_1204_04_09',
  'g_1204_04_12', 'g_Weather_Storm', 'bg_Golden_Horn_1204.jpg', 'Venetian_Flying_Bridge', 'Venetian_Sailor', 'g_1204_Looting', 'g_Fire_On_Water', 'Byzantium_Greek_Town',
  'Bronze_Horses_of_St_Marks', 'g_Result_Falls', 'g_Persians_Map_Badge', 'g_Arabs_Map_Badge'];

const CPL = [28.98, 41.01], VEN = [12.32, 45.44], ROME = [12.5, 41.9], JER = [35.23, 31.78], EGY = [31.25, 29.98], MANZ = [42.54, 39.15];
const PURPLE = '#8e5bd0', GREEN = '#8cc63f';
let Q = {};

export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    recov: c('has recovered', 694), balk: c('holds the Balkans', 695), anat: c('all of Anatolia', 696), turkey: c('now Turkey', 699),
    anat2: c('Anatolia is where', 700), soldiers: c('its soldiers', 701), food: c('its food', 703), newpow: c('a new power is arriving', 704), seljuk: c('the Seljuk Turks', 706),
    aug: c('On the 26th of August', 708), army: c('the Byzantine army meets', 710), seljuks2: c('meets the Seljuks', 711), fortress: c('a fortress called', 712),
    manz: c('called Manzikert', 713), lose: c('The Byzantines lose', 716), emperor: c('The Emperor Romanos', 717), prisoner: c('taken prisoner', 719),
    notend: c('The battle itself is not', 720), worse: c('What comes after is worse', 722), civil: c('years of civil war', 725), generals: c('Byzantine generals fight', 727),
    turkish: c('Turkish groups move', 730), deep: c('deep into Anatolia', 731), within: c('Within about 10 years', 733), heart: c('the heart of Anatolia', 735), lost: c('is lost', 736),
    needs: c('The empire needs soldiers', 737), asks: c('asks the Christian West', 739), help: c('for help', 741), y1095: c('In 1095', 742), answer: c('the answer comes', 743),
    first: c('the First Crusade', 744), tens: c('Tens of thousands', 746), knights: c('western knights march', 747), pass: c('pass right through', 749),
    jer: c('way to Jerusalem', 751), firstTime: c('For the first time', 752.5), see: c('see the city', 754), walls: c('its walls', 756), churches: c('its churches', 757),
    gold: c('its gold', 758), forget: c('dont forget it', 759),
    y1202: c('In 1202', 760), army2: c('an army of western', 761), gathers: c('gathers in Venice', 763), fourth: c('the Fourth Crusade', 765), egypt: c('goal is Egypt', 766),
    jer2: c('then Jerusalem', 768), problem: c('have a problem', 770), ordered: c('ordered a huge fleet', 771), pay: c('cannot pay', 774),
    ruler: c('The ruler of Venice', 775), dandolo: c('Enrico Dandolo', 777), blind: c('completely blind', 778), s90: c('in his 90s', 781), sharp: c('sharpest politicians', 783),
    young: c('a young Byzantine prince', 786), offer: c('with an offer', 788), alexios: c('is Alexios Angelos', 789), father: c('His father', 791), over: c('been overthrown', 792),
    blinded: c('and blinded', 793), brother: c('his own brother', 794), promise: c('makes a promise', 796), ifC: c('If the Crusaders put', 797), throne: c('back on the throne', 799),
    marks: c('pay them 200', 800), silver: c('silver marks', 802), payoff: c('pay off Venice', 803), fund: c('fund the Crusade', 805),
    turns: c('Crusade turns toward', 806), july: c('In July 1203', 809), arrives: c('the fleet arrives', 810), weak: c('the weak point', 812), dont: c('They dont start', 814),
    land: c('They land at Galata', 816), gh: c('side of the Golden Horn', 818), capture: c('capture the tower', 819), chain: c('end of the chain', 821), falls: c('The chain falls', 822),
    sails: c('Venetian fleet sails', 823), flees: c('The Usurper emperor flees', 826),
    keep: c('keep his promise', 834), treasury: c('The Treasury doesnt', 836), taxes: c('raises taxes', 839), melts: c('melts down church', 840), people: c('the people of the city', 842),
    early: c('In early 1204', 844), killed: c('overthrown and killed', 846), now: c('Now, the Crusaders are camped', 848), richest: c('richest cities', 850), unpaid: c('Unpaid', 851),
    march: c('In March 1204', 853), decision: c('make a decision', 854), take: c('take the city for themselves', 856), divide: c('divide the empire', 858),
    apr9: c('On the 9th of April', 860), attack: c('attack the sea walls', 861), weather: c('Bad weather and arrows', 864), back: c('drive them back', 865),
    three: c('Three days later', 867), apr12: c('the 12th of April', 867.8), again: c('try again', 869), thistime: c('This time, the weather', 870),
    close: c('Venetian ships get close', 872), reach: c('reach the towers', 874), climb: c('Soldiers climb across', 876), small: c('A small group gets inside', 878),
    looted: c('city is looted', 879), ch: c('Churches, palaces', 882), pal: c('palaces, and homes', 883), homes: c('homes are stripped', 883),
    bronze: c('Bronze horses', 885), chariot: c('chariot track', 886), shipped: c('shipped to Venice', 887), stmark: c('St. Mark\'s Basilica', 890),
    after900: c('After almost 900 years', 891), cfalls: c('the city falls', 894), notP: c('Not to the Persians', 895), notA: c('not to the Arabs', 896),
    but: c('but to a Christian army', 897), jer3: c('going to Jerusalem', 899), look: c('And look at how', 901), notLW: c('Not through the great land walls', 902),
    ghorn: c('through the Golden Horn', 903), oneplace: c('the one place where', 905), chain2: c('the chain was supposed', 906), protect: c('protect the city', 907),
  };
  // the words between 828.5 and 835.8 are not in the word list (heard: "the old emperor is freed", "Alexios is crowned
  // co-emperor on the 1st of August 1203", "But he cannot keep his promise")
  Q.freed = Q.flees + 3.1; Q.crowned = Q.flees + 4.0; Q.aug1 = Q.flees + 6.2;
  const moves = [
    { t0: Q.recov, t1: Q.recov + 2.0, to: [31.5, 40.3, 24] },
    { t0: Q.newpow, t1: Q.newpow + 1.8, to: [36.5, 39.0, 24] },
    { t0: Q.seljuks2 - 0.2, t1: Q.seljuks2 + 1.4, to: [41.8, 39.0, 9] },
    { t0: Q.notend, t1: Q.notend + 2.0, to: [35.5, 39.2, 20] },
    { t0: Q.needs + 1.3, t1: Q.needs + 3.3, to: [21, 41.2, 57] },
    { t0: Q.see + 0.6, t1: Q.see + 0.67, to: [13, 44.6, 10], cut: true },
    { t0: Q.egypt - 0.3, t1: Q.egypt + 1.3, to: [22, 39.1, 53] },
    { t0: Q.ruler - 0.2, t1: Q.ruler + 1.4, to: [14.5, 44.6, 12] },
    { t0: Q.young - 0.2, t1: Q.young + 1.6, to: [20, 43.2, 24] },
    { t0: Q.turns + 1.3, t1: Q.turns + 2.9, to: [28.9, 41.0, 5] },
    { t0: Q.bronze - 1.2, t1: Q.bronze - 1.13, to: [20, 41.2, 27], cut: true },
    { t0: Q.notP, t1: Q.notP + 0.07, to: [29.0, 41.0, 8], cut: true },
  ];
  const cityMoves = [
    { t0: Q.july - 0.6, t1: Q.july - 0.53, to: [960, 545, 0.985], cut: true },
    { t0: Q.land - 0.2, t1: Q.land + 1.4, to: [1130, 470, 0.82] },
    { t0: Q.flees - 0.3, t1: Q.flees + 1.3, to: [960, 545, 0.985] },
    { t0: Q.apr9 + 0.1, t1: Q.apr9 + 1.5, to: [1000, 470, 0.85] },
    { t0: Q.climb, t1: Q.climb + 0.07, to: [960, 545, 0.985], cut: true },
    { t0: Q.notP, t1: Q.notP + 0.07, to: [960, 545, 0.985], cut: true },
  ];
  const sfx = [[Q.recov, 'slide'], [Q.recov + 0.4, 'draw'], [Q.balk, 'pop'], [Q.anat, 'pop'], [Q.turkey, 'pop'], [Q.soldiers, 'pop'], [Q.food, 'pop'], [Q.newpow + 0.3, 'draw'],
    [Q.seljuk, 'pop'], [Q.seljuk + 0.4, 'slide'], [Q.aug, 'slide'], [Q.army - 0.2, 'draw'], [Q.army + 0.2, 'slide'], [Q.seljuks2 + 0.3, 'pop'], [Q.manz, 'pop'], [Q.manz + 0.8, 'rumble'],
    [Q.lose, 'draw'], [Q.lose + 0.4, 'stamp'], [Q.emperor, 'pop'], [Q.prisoner, 'stamp'], [Q.notend + 0.3, 'pop'], [Q.worse, 'stamp'], [Q.civil, 'pop'], [Q.generals, 'draw'],
    [Q.turkish, 'draw'], [Q.deep, 'pop'], [Q.within, 'pop'], [Q.heart, 'wipe'], [Q.lost, 'stamp'], [Q.needs, 'pop'], [Q.asks, 'draw'], [Q.help, 'pop'], [Q.y1095, 'slide'],
    [Q.first, 'pop'], [Q.tens, 'draw'], [Q.knights, 'pop'], [Q.pass, 'ding'], [Q.jer, 'pop'], [Q.firstTime - 0.3, 'wipe'], [Q.see, 'pop'], [Q.walls, 'pop'], [Q.churches, 'pop'],
    [Q.gold, 'pop'], [Q.forget, 'stamp'], [Q.y1202, 'slide'], [Q.army2, 'pop'], [Q.gathers, 'draw'], [Q.fourth, 'pop'], [Q.egypt + 0.3, 'draw'], [Q.jer2, 'pop'],
    [Q.problem, 'stamp'], [Q.ordered, 'pop'], [Q.pay, 'bonk'], [Q.dandolo, 'slide'], [Q.blind, 'pop'], [Q.sharp, 'pop'], [Q.young + 0.4, 'draw'], [Q.alexios - 0.3, 'wipe'],
    [Q.alexios, 'slide'], [Q.father, 'slide'], [Q.over, 'stamp'], [Q.blinded, 'stamp'], [Q.brother, 'slide'], [Q.promise, 'wipe'], [Q.throne, 'pop'], [Q.marks, 'pop'],
    [Q.silver, 'pop'], [Q.payoff, 'draw'], [Q.fund, 'pop'], [Q.turns, 'draw'], [Q.july, 'slide'], [Q.arrives, 'pop'], [Q.weak, 'ding'], [Q.dont, 'bonk'], [Q.land, 'draw'],
    [Q.capture, 'pop'], [Q.capture + 0.4, 'rumble'], [Q.falls, 'stamp'], [Q.sails, 'draw'], [Q.flees, 'draw'], [Q.freed, 'pop'], [Q.crowned, 'pop'], [Q.aug1, 'slide'],
    [Q.keep, 'stamp'], [Q.treasury, 'bonk'], [Q.taxes, 'pop'], [Q.melts, 'pop'], [Q.people, 'pop'], [Q.killed, 'stamp'], [Q.now, 'pop'], [Q.richest, 'ding'], [Q.unpaid, 'stamp'],
    [Q.march, 'slide'], [Q.decision, 'pop'], [Q.take, 'draw'], [Q.divide, 'stamp'], [Q.apr9, 'slide'], [Q.attack, 'draw'], [Q.weather, 'rumble'], [Q.back, 'draw'],
    [Q.three, 'pop'], [Q.apr12, 'slide'], [Q.again, 'draw'], [Q.thistime, 'ding'], [Q.close - 0.2, 'wipe'], [Q.reach, 'pop'], [Q.climb, 'pop'], [Q.small, 'stamp'],
    [Q.looted, 'draw'], [Q.looted + 0.4, 'rumble'], [Q.ch, 'pop'], [Q.pal, 'pop'], [Q.homes, 'pop'], [Q.bronze, 'pop'], [Q.shipped, 'draw'], [Q.stmark, 'ding'],
    [Q.after900 - 0.2, 'wipe'], [Q.cfalls, 'stamp'], [Q.notP, 'bonk'], [Q.notA, 'bonk'], [Q.but, 'pop'], [Q.jer3, 'pop'], [Q.look - 0.2, 'wipe'], [Q.notLW, 'ding'],
    [Q.ghorn, 'draw'], [Q.chain2, 'stamp']];
  return { moves, cityMoves, sfx, shakes: [[Q.manz + 0.8, Q.manz + 2.2, 6], [Q.falls, Q.falls + 1.0, 5], [Q.cfalls, Q.cfalls + 1.2, 6]] };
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
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  const seg = (x0, y0, x1, y1, v) => { if (v <= 0) return; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, v), lerp(y0, y1, v)); ctx.stroke(); };
  [[16, 'rgba(18,28,35,0.85)'], [9, '#ff6f5e']].forEach(([lw, col]) => { ctx.lineWidth = lw * U; ctx.strokeStyle = col;
    seg(x - r, y - r, x + r, y + r, clamp(u * 2)); seg(x + r, y - r, x - r, y + r, clamp(u * 2 - 1)); });
  ctx.restore(); };
/** pulsing ring (focus on a place) */
const ring = (K, x, y, r, t0, t1, col = '#f0c273') => { const a = K.ea(t0, t1, 0.2, 0.4); if (a <= 0) return; const { ctx, U } = K, p = ((K.t - t0) % 1.2) / 1.2;
  ctx.save(); ctx.lineWidth = 5 * U; [0, 0.5].forEach((o) => { const q = (p + o) % 1; ctx.globalAlpha = a * (1 - q); ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, r * U * (0.5 + q), 0, Math.PI * 2); ctx.stroke(); });
  ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(18,28,35,0.85)'; ctx.lineWidth = 9 * U; ctx.beginPath(); ctx.arc(x, y, r * 0.5 * U, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 5 * U; ctx.stroke(); ctx.restore(); };
/** a screen-space arrow drawn on between t0 and t0 + dur */
const sArrow = (K, pts, t0, t1, dur, color, width = 10) => K.arrow(pts, (K.t - t0) / dur, { color, width, alpha: K.ea(t0, t1, 0.1, 0.4) });

export function draw(K, t) {
  const { ctx, W, H, U, ea } = K;
  const S = K.S, CS = K.CS;
  let cin = 0, mini = 1;

  // ================================================================ 693.8–738: the empire c.1050, the Seljuks, Manzikert, Anatolia lost
  if (t < Q.needs + 3.4) {
    const endA = Q.needs + 3.0;
    // territory: Byzantium c.1050 (purple) → after 1071 only the coasts; the Seljuk interior (green)
    const b1050 = ea(Q.recov + 0.3, Q.heart + 1.2, 0.5, 1.0), bPost = ea(Q.heart + 0.2, endA, 1.0, 0.6);
    K.terr(null, PURPLE, b1050 * 0.62, { img: 'terr_Byzantium_1050_Editorial.png', plate: '08', reveal: [CPL[0], CPL[1], clamp((t - Q.recov - 0.3) / 2.2)] });
    K.terr(null, PURPLE, bPost * 0.62, { img: 'terr_Byzantine_Coasts_Post_1071_Editorial.png', plate: '08' });
    K.terr(null, GREEN, ea(Q.turkish, endA, 0.4, 0.6) * 0.6, { img: 'terr_Seljuk_Anatolia_Post_1071_Editorial.png', plate: '08', reveal: [MANZ[0], MANZ[1], clamp((t - Q.turkish) / 3.2)] });
    K.date('g_c1050', Q.recov, Q.aug - 0.2);
    K.P(CPL, 'CONSTANTINOPLE', Q.recov + 0.2, Q.army + 0.3, { star: true, side: 'right', size: 20 });
    K.P(CPL, 'CONSTANTINOPLE', Q.notend + 2.1, endA, { star: true, side: 'right', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x - 26 * U, y - 60 * U, 34, Q.recov + 0.4, Q.army + 0.3); K.flag(K.labarum, x - 26 * U, y - 60 * U, 34, Q.notend + 2.1, endA); }
    K.P([23.92, 43.75], 'BALKANS', Q.balk, Q.newpow + 0.1, { side: 'right', size: 22 });
    K.P([34.93, 39.5], 'ANATOLIA', Q.anat, Q.newpow + 0.2, { side: 'right', size: 22 });
    { const [x, y] = S([34.93, 39.5]); K.T(x, y + 96 * U, 'TODAY: TURKEY', Q.turkey, Q.newpow + 0.2, { kind: 'white', size: 22 }); }
    // where its soldiers and food come from
    { const [x, y] = S([31.6, 38.6]); K.A('Byzantine_Defender', x, y, 96, 4, Q.soldiers - 0.2, Q.aug - 0.2, { gap: 0.42 });
      K.T(x, y + 40 * U, 'SOLDIERS', Q.soldiers, Q.aug - 0.2, { kind: 'gold', size: 20 }); }
    { const [x, y] = S([38.2, 38.2]); K.I('Food_Supply_Stores', x, y, 104, Q.food - 0.1, Q.aug - 0.2);
      K.T(x, y + 36 * U, 'FOOD', Q.food + 0.1, Q.aug - 0.2, { kind: 'gold', size: 20 }); }
    // a new power from the east: the Seljuk Turks
    K.RT('08_Seljuk_Advance', Q.newpow + 0.3, Q.seljuks2 + 0.2, { dur: 1.8, width: 13, color: GREEN });
    { const [x, y] = S([46.0, 37.3]); K.A('Seljuk_Cavalry', x, y, 104, 4, Q.seljuk - 0.2, Q.seljuks2 - 0.1, { flip: true, gap: 0.42, march: 1 });
      K.G('g_Seljuk_Turks', x - 40 * U, y + 80 * U, 300, Q.seljuk, Q.seljuks2 - 0.1); }
    K.card('card_Alp_Arslan', Q.seljuk + 0.4, Q.seljuks2 - 0.2, { w: 270, y: 180 });

    // ---- Manzikert, 26 August 1071
    K.date('g_1071_08_26', Q.aug, Q.notend + 0.4);
    K.RT('08_Romanos_to_Manzikert', Q.army - 0.2, Q.manz + 0.6, { dur: 1.8, width: 12 });
    K.ride('Byzantine_Defender', '08_Romanos_to_Manzikert', clamp((t - Q.army) / 1.6) * 0.9, 84, Q.army, Q.seljuks2 + 0.6, { dy: -6 });
    K.card('card_Romanos_IV', Q.army + 0.4, Q.notend + 0.4, { w: 270, y: 180, x: 60 * U });
    { const [x, y] = S([40.35, 39.3]); K.A('Byzantine_Defender', x, y, 120, 5, Q.seljuks2 + 0.6, Q.notend + 0.3, { gap: 0.42 });
      K.flag(K.labarum, x - 110 * U, y - 150 * U, 40, Q.seljuks2 + 0.8, Q.notend + 0.3);
      strike(K, x, y - 60 * U, 54, Q.lose + 0.3, Q.notend + 0.3); }
    { const [x, y] = S([44.6, 39.0]); K.A('Seljuk_Cavalry', x, y, 124, 5, Q.seljuks2 + 0.4, Q.notend + 0.3, { flip: true, gap: 0.42 });
      K.D('p_Alp_Arslan', x + 40 * U, y - 230 * U, 62, 'ALP ARSLAN', Q.seljuks2 + 0.9, Q.notend + 0.3);
      K.G('g_Seljuk_Turks', x, y + 80 * U, 260, Q.seljuks2 + 0.6, Q.notend + 0.3); }
    K.P(MANZ, '', Q.fortress, Q.notend + 0.3, { star: true });
    { const [x, y] = S(MANZ); K.G('g_Manzikert', x, y + 130 * U, 300, Q.manz, Q.lose - 0.1);
      K.burst('g_Arrow_Shatter_Burst', x, y - 20 * U, 200, Q.manz + 0.8, 1.0); K.burst('g_Smoke_Puff', x - 60 * U, y, 220, Q.manz + 1.2, 1.4);
      K.burst('g_Arrow_Shatter_Burst', x + 40 * U, y + 30 * U, 170, Q.manz + 1.9, 0.9); }
    K.RT('08_Byzantine_Army_Breaks', Q.lose, Q.notend + 0.3, { dur: 1.2, width: 12 });
    K.T(W / 2, 960 * U, 'THE BYZANTINES LOSE', Q.lose + 0.2, Q.emperor, { kind: 'red', size: 30 });
    { const [x, y] = S([42.9, 39.75]); K.D('p_Romanos_IV', x, y, 66, 'ROMANOS IV', Q.emperor, Q.notend + 0.3); }
    K.T(W / 2, 960 * U, 'THE EMPEROR IS TAKEN PRISONER', Q.prisoner, Q.notend + 0.4, { kind: 'red', size: 30 });

    // ---- after Manzikert: worse — civil war, the Turks move in, the heart of Anatolia is lost
    K.T(W / 2, 170 * U, 'NOT THE END', Q.notend + 0.4, Q.worse, { kind: 'white', size: 30 });
    K.T(W / 2, 170 * U, 'WHAT COMES AFTER IS WORSE', Q.worse, Q.civil - 0.2, { kind: 'red', size: 30 });
    K.T(W / 2, 170 * U, 'CIVIL WAR', Q.civil, Q.within - 0.1, { kind: 'red', size: 32 });
    { const [ax, ay] = S([32.0, 39.8]), [bx, by] = S([35.6, 39.8]);
      K.flag(K.labarum, ax - 40 * U, ay - 140 * U, 38, Q.civil + 0.2, Q.within + 0.6); K.flag(K.labarum, bx + 40 * U, by - 140 * U, 38, Q.civil + 0.4, Q.within + 0.6);
      K.A('Byzantine_Defender', ax, ay, 96, 2, Q.civil + 0.3, Q.within + 0.6, { gap: 0.45 });
      K.A('Byzantine_Defender', bx, by, 96, 2, Q.civil + 0.5, Q.within + 0.6, { flip: true, gap: 0.45 });
      const mx = (ax + bx) / 2;
      sArrow(K, [[ax + 70 * U, ay - 60 * U], [mx + 30 * U, ay - 30 * U]], Q.generals, Q.within + 0.6, 0.5, '#e07766', 9);
      sArrow(K, [[bx - 70 * U, by - 60 * U], [mx - 30 * U, by - 30 * U]], Q.generals + 0.2, Q.within + 0.6, 0.5, '#e07766', 9);
      K.burst('g_Arrow_Shatter_Burst', mx, ay - 40 * U, 150, Q.generals + 0.7, 0.9);
      K.T(mx, ay + 46 * U, 'GENERALS FIGHT FOR THE THRONE', Q.generals + 0.2, Q.within + 0.6, { kind: 'gold', size: 22 }); }
    K.RT('08_Seljuk_Advance', Q.turkish, endA, { dur: 2.0, width: 13, color: GREEN });
    K.ride('Seljuk_Cavalry', '08_Seljuk_Advance', clamp((t - Q.turkish) / 2.2) * 0.85, 86, Q.turkish + 0.1, Q.deep + 0.6, { flip: true, dy: -8 });
    { const [x, y] = S([37.2, 38.0]); K.A('Seljuk_Cavalry', x, y, 96, 4, Q.deep, endA, { flip: true, gap: 0.42, march: 1 }); }
    K.T(W / 2, 960 * U, 'TURKISH GROUPS MOVE DEEP INTO ANATOLIA', Q.turkish + 0.3, Q.within + 1.4, { kind: 'white', size: 26 });
    K.T(W / 2, 170 * U, 'WITHIN ABOUT 10 YEARS', Q.within, Q.needs - 0.1, { kind: 'gold', size: 30 });
    K.T(W / 2, 960 * U, 'THE HEART OF ANATOLIA IS LOST', Q.lost - 0.2, endA, { kind: 'red', size: 30 });
    K.T(W / 2, 170 * U, 'THE EMPIRE NEEDS SOLDIERS', Q.needs, endA, { kind: 'gold', size: 30 });
  }

  // ================================================================ 738–753: a call for help; the First Crusade (1095)
  if (t > Q.needs + 1.0 && t < Q.firstTime + 1.0) {
    const end = Q.firstTime + 0.6;
    K.P(CPL, 'CONSTANTINOPLE', Q.needs + 2.0, end, { star: true, side: 'right', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x - 26 * U, y - 60 * U, 34, Q.needs + 2.1, end); }
    K.RT('09_Appeal_to_Rome', Q.asks + 0.3, end, { dur: 1.6, width: 12 });
    K.P(ROME, 'ROME', Q.asks + 0.9, end, { side: 'left', size: 20 });
    { const [x, y] = S([20.5, 43.6]); K.G('g_A_Call_for_Help', x, y - 60 * U, 360, Q.help - 0.2, Q.first + 0.8); }
    K.date('g_1095', Q.y1095, end);
    { const [x, y] = S([7.6, 48.4]); K.flag('g_Crusaders_Symbolic_Standard', x + 14 * U, y - 52 * U, 44, Q.first - 0.2, end);
      K.G('g_First_Crusade_1095', x - 150 * U, y + 90 * U, 380, Q.first, end); K.G('g_Crusaders_Map_Badge', x - 120 * U, y + 190 * U, 150, Q.first + 0.4, end);
      K.A('Crusader_Knight', x + 170 * U, y + 100 * U, 92, 4, Q.knights - 0.2, end, { gap: 0.42, march: 1 }); }
    K.RT('09_First_Crusade_West_to_East', Q.tens, end, { dur: 4.6, width: 13 });
    K.ride('Crusader_Knight', '09_First_Crusade_West_to_East', 0.05 + clamp((t - Q.tens - 0.2) / 5.0) * 0.86, 80, Q.tens + 0.2, end, { dy: -6 });
    K.RT('09_First_Crusade_Southern_Track', Q.knights + 0.4, end, { dur: 2.4, width: 11 });
    K.ride('Crusader_Knight', '09_First_Crusade_Southern_Track', 0.08 + clamp((t - Q.knights - 0.5) / 2.6) * 0.76, 74, Q.knights + 0.5, end, { dy: -6 });
    { const [x, y] = S([21.0, 50.6]); Grot(K, 'g_Crusaders_Route_Arrow', x, y, 260, 0.3, Q.knights + 0.2, end); }
    { const [x, y] = S(CPL); ring(K, x, y, 64, Q.pass, end); K.T(x - 50 * U, y + 90 * U, 'THROUGH CONSTANTINOPLE', Q.pass + 0.3, end, { kind: 'gold', size: 22, align: 'right' }); }
    K.P(JER, 'JERUSALEM', Q.jer, end, { side: 'left', size: 20 });
  }

  // ================================================================ 753–761: the westerners see the city: walls, churches, gold
  const sA = ea(Q.firstTime - 0.4, Q.y1202 - 0.1, 0.45, 0.45);
  if (sA > 0) {
    const end = Q.y1202 - 0.1;
    K.full('bg_Dawn_Constantinople.jpg', Q.firstTime - 0.4, end, { blur: 7, bright: 0.52, fi: 0.45, fo: 0.45, push: 0.012 });
    K.T(W / 2, 150 * U, 'FOR THE FIRST TIME, WESTERN ARMIES SEE THE CITY', Q.firstTime, end, { kind: 'gold', size: 30 });
    K.I('New_Rome_City', W / 2, 620 * U, 330, Q.see - 0.3, Q.walls - 0.1);
    K.I('Crusader_Knight', 230 * U, 980 * U, 250, Q.firstTime + 0.6, end);
    K.I('Crusader_Knight', W - 230 * U, 980 * U, 250, Q.firstTime + 1.0, end, { flip: true });
    [['Theodosian_Intact_Tower', 'ITS WALLS', Q.walls], ['Hagia_Sophia_Pre_1453', 'ITS CHURCHES', Q.churches], ['Silver_Marks_and_Treasury', 'ITS GOLD', Q.gold]]
      .forEach(([img, lab, t0], i) => { const x = W / 2 + (i - 1) * 430 * U; K.I(img, x, 680 * U, 270, t0, end); K.T(x, 740 * U, lab, t0 + 0.1, end, { kind: 'gold', size: 26 }); });
    K.T(W / 2, 900 * U, 'THEY DON’T FORGET IT', Q.forget, end, { kind: 'red', size: 32 });
    cin = Math.max(cin, sA);
  }

  // ================================================================ 761–786: 1202, Venice: the Fourth Crusade, Egypt, the fleet it can't pay, Dandolo
  if (t > Q.y1202 - 0.6 && t < Q.young + 0.4) {
    const end = Q.young;
    K.date('g_1202', Q.y1202, Q.ruler - 0.1);
    K.P(VEN, '', Q.y1202 - 0.2, end, { star: true });
    { const [x, y] = S(VEN);
      K.G('g_Venice', x + 40 * U, y - 104 * U, 220, Q.gathers, Q.egypt - 0.3); K.G('g_Venice', x + 40 * U, y - 104 * U, 220, Q.egypt + 1.4, end);
      K.A('Crusader_Knight', x - 200 * U, y + 80 * U, 96, 4, Q.army2, Q.egypt - 0.2, { gap: 0.42, march: 1 });
      K.flag('g_Crusaders_Symbolic_Standard', x + 56 * U, y - 34 * U, 40, Q.fourth - 0.2, end); }
    K.RT('09_Venetian_Fleet_Gathers', Q.army2 + 0.2, Q.egypt - 0.2, { dur: 1.6, width: 11 });
    [0, 0.3, 0.6].forEach((d, i) => K.ride('Venetian_Transport_1204', '09_Venetian_Fleet_Gathers', clamp((t - Q.army2 - 0.3 - d) / 2.4) * (0.82 - i * 0.12), 62, Q.army2 + 0.3 + d, Q.egypt - 0.2, { dy: -4 }));
    K.G('g_Fourth_Crusade_1202', W / 2, 960 * U, 480, Q.fourth, Q.egypt + 0.2);
    // the goal: Egypt, then Jerusalem
    K.RT('09_Planned_Route_to_Egypt', Q.egypt + 0.3, Q.problem + 0.2, { dur: 2.2, width: 12 });
    K.P(EGY, 'EGYPT', Q.egypt + 0.8, Q.problem + 0.2, { side: 'left', size: 22 });
    K.P(JER, 'JERUSALEM', Q.jer2, Q.problem + 0.2, { side: 'right', size: 20 });
    K.P(CPL, 'CONSTANTINOPLE', Q.egypt + 0.6, Q.ruler - 0.2, { star: true, side: 'right', size: 18 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x - 26 * U, y - 56 * U, 30, Q.egypt + 0.7, Q.ruler - 0.2); }
    { const [x, y] = S([20.0, 35.3]); K.G('g_Crusaders_Map_Badge', x, y, 150, Q.egypt + 1.2, Q.problem + 0.2); }
    // a problem: a huge fleet, no money
    K.T(W / 2, 960 * U, 'THE CRUSADERS HAVE A PROBLEM', Q.problem, Q.ruler - 0.2, { kind: 'red', size: 28 });
    { const [x, y] = S(VEN); K.A('Venetian_Transport_1204', x + 90 * U, y + 190 * U, 58, 4, Q.ordered, end, { gap: 0.5 });
      K.T(x + 90 * U, y + 230 * U, 'A HUGE FLEET', Q.ordered + 0.3, Q.ruler - 0.2, { kind: 'gold', size: 20 });
      K.I('Silver_Marks_and_Treasury', x - 210 * U, y + 200 * U, 100, Q.pay - 0.3, Q.ruler - 0.2); strike(K, x - 210 * U, y + 150 * U, 40, Q.pay, Q.ruler - 0.2);
      K.T(x - 210 * U, y + 240 * U, 'THEY CAN’T PAY', Q.pay + 0.2, Q.ruler - 0.2, { kind: 'red', size: 22 }); }
    // the Doge: Enrico Dandolo
    K.card('card_Enrico_Dandolo', Q.dandolo - 0.3, end, { w: 270, y: 180 });
    K.G('g_Blind_In_90s', W - 195 * U, 560 * U, 330, Q.blind, end);
    { const [x, y] = S(VEN); K.D('p_Enrico_Dandolo', x - 150 * U, y + 30 * U, 62, 'DANDOLO', Q.dandolo, end); }
    K.T(W / 2, 960 * U, 'ONE OF THE SHARPEST POLITICIANS IN EUROPE', Q.sharp, end, { kind: 'gold', size: 26 });
  }

  // ================================================================ 786–809: Alexios Angelos, his family, his promise; the turn to Constantinople
  if (t > Q.young - 0.4 && t < Q.july + 1.2) {
    const end = Q.july + 1.0;
    K.P(VEN, '', Q.young - 0.2, end, { star: true });
    { const [x, y] = S(VEN); K.G('g_Venice', x + 40 * U, y - 104 * U, 220, Q.young - 0.2, end); K.flag('g_Crusaders_Symbolic_Standard', x + 56 * U, y - 34 * U, 40, Q.young - 0.2, end); }
    K.P(CPL, 'CONSTANTINOPLE', Q.young + 1.4, end, { star: true, side: 'left', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 34, Q.young + 1.5, end); }
    K.RT('09_Alexios_to_Crusader_Camp', Q.young + 0.4, Q.turns, { dur: 2.4, width: 11 });
    { const u = 0.12 + clamp((t - Q.young - 0.4) / 2.6) * 0.78; const [x, y] = S(K.routePt('09_Alexios_to_Crusader_Camp', u));
      K.D('p_Alexios_IV_Angelos', x, y - 70 * U, 60, 'ALEXIOS', Q.young + 0.5, Q.payoff - 0.1); }
    K.T(W / 2, 170 * U, 'A YOUNG PRINCE WITH AN OFFER', Q.offer - 0.2, Q.alexios, { kind: 'gold', size: 28 });
    // after the family panel: the promise
    K.T(W / 2, 170 * U, 'PUT HIS FAMILY BACK ON THE THRONE', Q.ifC, Q.marks, { kind: 'gold', size: 28 });
    K.G('g_Alexios_Promise', W / 2 + 40 * U, 330 * U, 440, Q.marks, Q.turns);
    K.I('Silver_Marks_and_Treasury', W / 2 + 40 * U, 640 * U, 150, Q.silver, Q.turns);
    { const [vx, vy] = S(VEN); sArrow(K, [[W / 2 - 60 * U, 560 * U], [lerp(W / 2 - 60 * U, vx + 40 * U, 0.5), vy + 210 * U], [vx + 60 * U, vy + 70 * U]], Q.payoff, Q.turns, 0.7, '#f0c273', 10);
      K.A('Crusader_Knight', vx + 40 * U, vy + 260 * U, 90, 4, Q.fund, Q.turns + 0.4, { gap: 0.42 }); }
    K.T(W / 2 + 40 * U, 720 * U, 'ENOUGH TO PAY OFF VENICE', Q.payoff, Q.fund, { kind: 'white', size: 24 });
    K.T(W / 2 + 40 * U, 720 * U, 'ENOUGH TO FUND THE CRUSADE', Q.fund, Q.turns, { kind: 'white', size: 24 });
    // the turn: the fleet sails for Constantinople
    K.RT('09_Fourth_Crusade_Fleet_Diversion', Q.turns, end, { dur: 2.0, width: 13 });
    [0, 0.3, 0.6].forEach((d, i) => K.ride('Venetian_Transport_1204', '09_Fourth_Crusade_Fleet_Diversion', clamp((t - Q.turns - d) / 2.2) * (0.9 - i * 0.1), 60, Q.turns + d, end, { dy: -4 }));
    K.T(W / 2, 170 * U, 'THE CRUSADE TURNS TOWARD CONSTANTINOPLE', Q.turns + 0.2, Q.turns + 2.3, { kind: 'red', size: 28 });
  }
  // ---- 789.8–797.6: the family (cinematic panel): Alexios, his father Isaac II, his uncle Alexios III
  const fA = ea(Q.alexios - 0.3, Q.ifC - 0.1, 0.45, 0.45);
  if (fA > 0) {
    const end = Q.ifC - 0.1;
    K.full('bg_Theodosian_Walls.jpg', Q.alexios - 0.3, end, { blur: 14, bright: 0.36, fi: 0.45, fo: 0.45 });
    const cx = (i) => W / 2 + (i - 1) * 470 * U;
    K.card('card_Alexios_IV_Angelos', Q.alexios, end, { w: 270, y: 280, x: cx(0) - 135 * U });
    K.T(cx(0), 660 * U, 'THE PRINCE', Q.alexios + 0.2, end, { kind: 'gold', size: 24 });
    K.card('card_Isaac_II_Angelos', Q.father, end, { w: 270, y: 280, x: cx(1) - 135 * U });
    K.T(cx(1), 660 * U, 'HIS FATHER, THE EMPEROR', Q.father + 0.2, end, { kind: 'gold', size: 24 });
    K.T(cx(1), 720 * U, 'OVERTHROWN', Q.over, Q.blinded, { kind: 'red', size: 26 });
    K.T(cx(1), 720 * U, 'OVERTHROWN · BLINDED', Q.blinded, end, { kind: 'red', size: 26 });
    K.card('card_Alexios_III_Angelos', Q.brother - 0.2, end, { w: 270, y: 280, x: cx(2) - 135 * U });
    K.T(cx(2), 660 * U, 'BY HIS OWN BROTHER', Q.brother, end, { kind: 'red', size: 24 });
    sArrow(K, [[cx(2) - 150 * U, 440 * U], [cx(1) + 150 * U, 440 * U]], Q.brother + 0.2, end, 0.4, '#e07766', 10);
    K.T(W / 2, 880 * U, 'ALEXIOS MAKES A PROMISE', Q.promise, end, { kind: 'white', size: 30 });
    K.T(W / 2, 170 * U, 'ALEXIOS ANGELOS', Q.alexios, end, { kind: 'gold', size: 32 });
    cin = Math.max(cin, fA);
  }

  // ================================================================ 809.5–872: the city, July 1203 → April 1204 (city schematic)
  const cA = ea(Q.july + 0.4, Q.bronze - 0.3, 0.5, 0.5);
  if (cA > 0) {
    K.cityBase(cA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => cA * ea(t0, t1, fi, fo);
    const A = (t0, t1) => ({ alpha: cA, t0, t1 });
    void A;
    K.CL('Historic_City_Triangle_Gold', 1, q(Q.july + 0.4, Q.looted + 0.4, 0.4, 0.5), { fa: 0.4 });
    K.date('g_1203_July', Q.july + 0.1, Q.freed - 0.4);
    K.siege(6, Q.july + 0.6, Q.bronze - 0.3);
    // HUD: land walls idle, the sea walls and the chain
    // (portrait: the HUD row sits above the frame, under the hook title, so it never meets the centred tags)
    const hx = (k) => (K.portrait ? W / 2 + (k - 1) * 125 * U : W - 330 * U + k * 125 * U), hy = K.portrait ? -62 * U : 118 * U;
    K.G('g_Walls_Lit', hx(0), hy, 108, Q.weak, Q.close, { alpha: cA });
    K.G('g_Sea_Lit', hx(1), hy, 108, Q.weak + 0.2, Q.close, { alpha: cA });
    K.G('g_Chain_Lit', hx(2), hy, 108, Q.weak + 0.4, Q.falls, { alpha: cA });
    K.G('g_Chain_Failed', hx(2), hy, 108, Q.falls, Q.close, { alpha: cA });
    // the fleet arrives at the mouth of the Bosporus
    { const [x, y] = CS(1760, 330); K.G('g_Bosporus', x, y, 220, Q.arrives, Q.flees, { alpha: cA }); }
    const SHIPS = [[1640, 760], [1760, 690], [1560, 860]];
    SHIPS.forEach(([sx, sy], i) => { const [x, y] = CS(sx, sy); K.I('Venetian_Transport_1204', x, y, 74, Q.arrives + i * 0.25, Q.sails + 0.2 + i * 0.3, { bob: 3, alpha: cA }); });
    { const [x, y] = CS(1640, 760); K.flag('g_Crusaders_Symbolic_Standard', x + 70 * U, y - 60 * U, 34, Q.arrives + 0.4, Q.sails + 0.2); }
    K.CL('Golden_Horn_Water_Glow', 1, q(Q.weak + 0.3, Q.dont, 0.3, 0.4), { glow: '#9ed2e5' });
    K.T(W / 2 - 160 * U, 990 * U, 'STRAIGHT FOR THE WEAK POINT', Q.weak, Q.dont, { kind: 'gold', size: 26 });
    // not the land walls
    K.CL('Land_Walls_Glow', 1, q(Q.dont, Q.land + 0.4, 0.2, 0.4), { glow: '#f0c273' });
    { const [x, y] = CS(385, 580); strike(K, x, y, 40, Q.dont + 0.3, Q.land + 0.4); }
    { const [x, y] = CS(640, 720); K.T(x, y, 'NOT THE LAND WALLS', Q.dont + 0.2, Q.land + 0.4, { kind: 'red', size: 28 }); }
    // they land at Galata and take the chain tower
    K.CL('Galata_Landing_1203', clamp((t - Q.land) / 1.4), q(Q.land, Q.flees + 0.6, 0.1, 0.4));
    { const [x, y] = CS(1150, 170); K.G('g_Galata', x, y, 220, Q.land + 0.6, Q.flees + 0.4, { alpha: cA }); }
    { const [x, y] = CS(1230, 300); K.A('Crusader_Knight', x, y, 92, 3, Q.land + 1.0, Q.apr9 + 0.2, { gap: 0.42, alpha: cA }); }
    { const [x, y] = CS(1140, 285); K.flag('g_Crusaders_Symbolic_Standard', x, y, 36, Q.land + 1.2, Q.apr9 + 0.2); }
    { const [x, y] = CS(760, 370); K.G('g_Golden_Horn', x, y, 230, Q.gh, Q.flees + 0.4, { alpha: cA }); }
    K.CL('Golden_Horn_Chain_Raised', 1, q(Q.land, Q.falls + 0.3, 0.3, 0.3));
    { const [x, y] = CS(1395, 455); K.I('Galata_Harbour_Chain_Tower', x, y, 118, Q.capture - 0.4, Q.flees + 0.6, { alpha: cA });
      K.burst('g_Arrow_Shatter_Burst', x, y - 70 * U, 170, Q.capture + 0.3, 0.9); K.burst('g_Smoke_Puff', x, y - 60 * U, 190, Q.capture + 0.6, 1.3); }
    { const [x, y] = CS(1458, 388); K.T(x, y, 'TOWER TAKEN', Q.capture + 0.4, Q.falls, { kind: 'red', size: 22, align: 'left' }); }
    K.CL('Golden_Horn_Chain_Lowered', clamp((t - Q.falls) / 0.6), q(Q.falls, Q.apr9 + 0.4, 0.1, 0.4));
    { const [x, y] = CS(1455, 545); K.burst('g_Arrow_Shatter_Burst', x, y, 190, Q.falls + 0.1, 1.0); ring(K, x, y, 60, Q.falls, Q.sails + 0.6, '#ff6f5e'); }
    { const [x, y] = CS(1300, 700); K.T(x, y, 'THE CHAIN FALLS', Q.falls + 0.2, Q.flees, { kind: 'red', size: 28 }); }
    // the Venetian fleet sails into the Golden Horn
    K.CL('Venetian_Entry_After_Chain_Lowered', clamp((t - Q.sails) / 1.8), q(Q.sails, Q.flees + 1.0, 0.1, 0.4));
    [0, 1, 2].forEach((i) => { const u = clamp((t - Q.sails - i * 0.3) / 2.2) * (1 - i * 0.16); const [sx, sy] = cityPt(K, 'Venetian_Entry_After_Chain_Lowered', u);
      const [x, y] = CS(sx, sy + 24); K.I('Venetian_Transport_1204', x, y, 74, Q.sails + i * 0.3, Q.apr9 + 0.4, { bob: 3, alpha: cA, flip: true, pop: false }); });
    K.T(W / 2 - 120 * U, 990 * U, 'THE VENETIAN FLEET SAILS IN', Q.sails + 0.2, Q.flees - 0.1, { kind: 'gold', size: 28 });
    // the usurper flees; Isaac II freed; Alexios IV crowned co-emperor (1 August 1203)
    { const u = clamp((t - Q.flees - 0.2) / 2.2), [x, y] = CS(lerp(700, 330, ease(u)), lerp(640, 760, ease(u)));
      K.D('p_Alexios_III_Angelos', x, y, 60, 'ALEXIOS III', Q.flees, Q.flees + 2.8);
      { const [ax, ay] = CS(720, 790), [bx, by] = CS(330, 910); sArrow(K, [[ax, ay], [bx, by]], Q.flees + 0.4, Q.flees + 2.8, 1.4, '#e07766', 9); }
      { const [tx, ty] = CS(560, 560); K.T(tx, ty, 'THE USURPER FLEES', Q.flees + 0.3, Q.freed - 0.2, { kind: 'red', size: 26 }); } }
    { const [x, y] = CS(820, 600); K.D('p_Isaac_II_Angelos', x, y, 64, 'ISAAC II', Q.freed, Q.now - 0.2); K.T(x, y + 124 * U, 'FREED · RESTORED', Q.freed + 0.2, Q.keep - 0.2, { kind: 'gold', size: 22 }); }
    { const [x, y] = CS(1090, 660); K.D('p_Alexios_IV_Angelos', x, y, 64, 'ALEXIOS IV', Q.crowned, Q.now - 0.2);
      K.T(x, y + 124 * U, 'CO-EMPEROR', Q.crowned + 0.2, Q.killed, { kind: 'gold', size: 22 });
      strike(K, x, y, 46, Q.killed, Q.now - 0.2); K.T(x, y + 124 * U, 'OVERTHROWN · KILLED', Q.killed, Q.now - 0.2, { kind: 'red', size: 22 }); }
    K.date('g_1203_08_01', Q.aug1, Q.early - 0.1);
    // the promise cannot be kept
    { const [px, py] = K.portrait ? [W / 2 - 150 * U, 1000 * U] : CS(670, 200); K.G('g_Alexios_Promise', px, py, 420, Q.keep - 0.3, Q.people);
    strike(K, px, py, 50, Q.keep + 0.2, Q.people); }
    { const [x, y] = CS(1330, 900); K.I('Silver_Marks_and_Treasury', x, y, 120, Q.treasury - 0.2, Q.early); strike(K, x, y - 60 * U, 40, Q.treasury + 0.3, Q.early);
      K.T(x, y + 40 * U, 'THE TREASURY IS EMPTY', Q.treasury + 0.3, Q.early, { kind: 'red', size: 22 }); }
    { const [x, y] = CS(560, 860); K.T(x, y, 'TAXES RAISED', Q.taxes, Q.early, { kind: 'white', size: 24 }); }
    { const [x, y] = CS(1300, 690); K.I('Hagia_Sophia_Pre_1453', x, y, 120, Q.melts - 0.2, Q.now - 0.4); K.burst('g_Smoke_Puff', x, y - 60 * U, 200, Q.melts + 0.3, 1.4);
      const [tx, ty] = CS(1400, 600); K.T(tx, ty, 'CHURCH TREASURES MELTED', Q.melts + 0.2, Q.now - 0.4, { kind: 'red', size: 22, align: 'left' }); }
    { const [x, y] = CS(860, 900); K.I('Hagia_Sophia_Worshippers', x, y, 110, Q.people, Q.now - 0.4);
      K.T(W / 2, 170 * U, 'THE PEOPLE TURN AGAINST HIM', Q.people + 0.2, Q.early, { kind: 'red', size: 28 }); }
    K.T(W / 2, 78 * U, 'EARLY 1204', Q.early, Q.march - 0.1, { kind: 'white', size: 30 });
    // the Crusaders, camped and unpaid, decide to take the city
    { const [x, y] = CS(1170, 225); K.A('Crusader_Knight', x, y, 88, 3, Q.now, Q.apr9 + 0.2, { gap: 0.42, alpha: cA }); }
    { const [x, y] = CS(960, 250); K.T(x, y, 'CAMPED OUTSIDE', Q.now + 0.3, Q.unpaid, { kind: 'gold', size: 22 }); K.T(x, y, 'UNPAID', Q.unpaid, Q.decision, { kind: 'red', size: 26 }); }
    K.CL('Historic_City_Triangle_Gold', 1, q(Q.richest, Q.unpaid + 1.0, 0.3, 0.5), { glow: '#f0c273', fa: 0.25 });
    { const [x, y] = CS(760, 640); K.T(x, y, 'ONE OF THE RICHEST CITIES IN THE WORLD', Q.richest, Q.march, { kind: 'gold', size: 24 }); }
    K.T(W / 2, 78 * U, 'MARCH 1204', Q.march, Q.apr9 - 0.1, { kind: 'white', size: 30 });
    { const [x, y] = CS(1440, 250); K.D('p_Enrico_Dandolo', x, y, 58, 'DANDOLO', Q.decision, Q.apr9 + 0.2); }
    { const [x, y] = CS(1440, 420); K.G('g_Crusaders_Map_Badge', x, y, 140, Q.decision + 0.3, Q.apr9 + 0.2, { alpha: cA }); }
    { const [ax, ay] = CS(1180, 330), [bx, by] = CS(860, 620); sArrow(K, [[ax, ay], [lerp(ax, bx, 0.5) + 30 * U, lerp(ay, by, 0.5) - 40 * U], [bx, by]], Q.take, Q.apr9 + 0.2, 0.8, '#e07766', 12); }
    { const [x, y] = CS(700, 780); K.T(x, y, 'TAKE THE CITY', Q.take + 0.2, Q.divide, { kind: 'red', size: 28 }); K.T(x, y, 'DIVIDE THE EMPIRE', Q.divide, Q.apr9 + 0.2, { kind: 'red', size: 28 }); }

    // ---- 9 April 1204: the attack from the Golden Horn is driven back; 12 April: again
    K.date('g_1204_04_09', Q.apr9, Q.apr12 - 0.1);
    K.CL('Sea_Walls_Golden_Horn', 1, q(Q.attack + 0.6, Q.close, 0.3, 0.4), { glow: '#f0c273' });
    K.CL('Venetian_April_9_Attack', clamp((t - Q.attack) / 1.2), q(Q.attack, Q.three, 0.1, 0.4));
    K.CL('Venetian_April_9_Withdrawal', clamp((t - Q.back) / 1.2), q(Q.back, Q.again, 0.1, 0.4));
    const out = clamp((t - Q.back) / 1.6);
    [0, 1, 2].forEach((i) => { const u = clamp((t - Q.attack - i * 0.25) / 1.6); const [ax, ay] = cityPt(K, 'Venetian_April_9_Attack', u * (1 - i * 0.2));
      const [wx, wy] = cityPt(K, 'Venetian_April_9_Withdrawal', out * (1 - i * 0.15)); const p = out > 0 ? [wx, wy] : [ax, ay];
      const [x, y] = CS(p[0] + (i - 1) * 30, p[1] + 26 + (i - 1) * 18); K.I('Venetian_Transport_1204', x, y, 70, Q.attack + i * 0.25, Q.again, { bob: 3, alpha: cA, flip: out <= 0, pop: false }); });
    { const [x, y] = CS(1150, 250); K.I('g_Weather_Storm', x, y + 90 * U, 170, Q.weather - 0.1, Q.thistime + 0.3); }
    { const [x, y] = CS(880, 565); K.A('Byzantine_Defender', x, y, 90, 4, Q.weather + 0.2, Q.close, { gap: 0.42, alpha: cA }); }
    [[985, 470, 0], [1040, 450, 0.3], [930, 480, 0.6]].forEach(([bx, by, d]) => { const [x, y] = CS(bx, by); K.burst('g_Arrow_Shatter_Burst', x, y - 20 * U, 120, Q.weather + 0.5 + d, 0.8); });
    { const [x, y] = CS(1180, 650); K.T(x, y, 'DRIVEN BACK', Q.back + 0.2, Q.three + 0.4, { kind: 'red', size: 28 }); }
    K.T(W / 2, 170 * U, 'BAD WEATHER AND ARROWS', Q.weather, Q.three, { kind: 'white', size: 28 });
    K.T(W / 2, 170 * U, 'THREE DAYS LATER', Q.three, Q.thistime, { kind: 'gold', size: 28 });
    K.date('g_1204_04_12', Q.apr12, Q.close);
    K.CL('Venetian_April_12_Attack', clamp((t - Q.again) / 1.2), q(Q.again, Q.close + 0.4, 0.1, 0.4));
    [0, 1, 2].forEach((i) => { const u = clamp((t - Q.again - i * 0.25) / 1.8) * (1 - i * 0.18); const [sx, sy] = cityPt(K, 'Venetian_April_12_Attack', u);
      const [x, y] = CS(sx + (i - 1) * 30, sy + 26 + (i - 1) * 18); K.I('Venetian_Transport_1204', x, y, 70, Q.again + i * 0.25, Q.close + 0.4, { bob: 3, alpha: cA, flip: true, pop: false }); });
    K.T(W / 2, 170 * U, 'THIS TIME THE WEATHER IS ON THEIR SIDE', Q.thistime, Q.close, { kind: 'gold', size: 28 });

    // ---- 880–885.5: the breach and three days of looting
    K.CL('Wall_Breach_1204', clamp((t - Q.small) / 1.0), q(Q.small, Q.bronze - 0.3, 0.1, 0.4));
    K.CL('Historic_City_Triangle_Latin_1204', clamp((t - Q.looted) / 1.0), q(Q.looted, Q.bronze - 0.3, 0.4, 0.4), { fa: 0.55 });
    K.CL('City_Fires_1204_Markers', clamp((t - Q.looted - 0.3) / 1.0), q(Q.looted + 0.3, Q.bronze - 0.3, 0.2, 0.4));
    [[622, 592], [724, 514], [865, 570], [916, 690], [1225, 655], [1064, 778], [581, 752]].forEach(([fx, fy], i) => { const [x, y] = CS(fx, fy);
      K.I('g_Fire_On_Water', x, y + 10 * U, 64, Q.looted + 0.4 + i * 0.22, Q.bronze - 0.3, { alpha: cA }); K.burst('g_Smoke_Puff', x, y - 40 * U, 130, Q.looted + 0.6 + i * 0.22, 1.6); });
    K.G('g_1204_Looting', K.portrait ? W / 2 : W - 300 * U, K.portrait ? -62 * U : 170 * U, 400, Q.looted + 0.3, Q.bronze - 0.3, { alpha: cA });
    [['Hagia_Sophia_Pre_1453', 'CHURCHES', Q.ch], ['New_Rome_City', 'PALACES', Q.pal], ['Byzantium_Greek_Town', 'HOMES', Q.homes]]
      .forEach(([img, lab, t0], i) => { const x = W / 2 + (i - 1) * (K.portrait ? 320 : 380) * U + (K.portrait ? 0 : 120) * U; K.I(img, x, 975 * U, 104, t0, Q.bronze - 0.3, { alpha: cA }); K.T(x, 1012 * U, lab, t0 + 0.1, Q.bronze - 0.3, { kind: 'red', size: 22 }); });
    K.T(W / 2, 170 * U, 'LOOTED FOR THREE DAYS', Q.looted + 0.2, Q.homes + 0.5, { kind: 'red', size: 28 });
    K.T(W / 2, 170 * U, 'STRIPPED', Q.homes + 0.5, Q.bronze - 0.3, { kind: 'red', size: 30 });
    cin = Math.max(cin, cA); mini = Math.min(mini, 1 - cA);
  }

  // ================================================================ 872–880: over the masts (cinematic)
  const mA = ea(Q.close - 0.3, Q.looted, 0.45, 0.45);
  if (mA > 0) {
    const end = Q.looted;
    K.full('bg_Golden_Horn_1204.jpg', Q.close - 0.3, end, { blur: 2, bright: 0.8, fi: 0.45, fo: 0.45, push: 0.015 });
    K.I('Venetian_Transport_1204', W / 2 + 60 * U, 1000 * U, 430, Q.close, end, { bob: 4 });
    K.I('Venetian_Sailor', W / 2 - 330 * U, 1010 * U, 230, Q.close + 0.8, end);
    K.A('Byzantine_Defender', W / 2 + 560 * U, 500 * U, 96, 3, Q.close + 1.4, end, { flip: true, gap: 0.42 });
    K.I('Venetian_Flying_Bridge', W / 2 + 300 * U, 600 * U, 250, Q.reach, end, { flip: false });
    [0, 0.7].forEach((d) => { const u = clamp((t - Q.climb - d) / 1.6); if (t < Q.climb + d) return; K.I('Crusader_Knight', lerp(W / 2 + 200 * U, W / 2 + 430 * U, u), lerp(520 * U, 450 * U, u), 100, Q.climb + d, end, { pop: false }); });
    K.burst('g_Arrow_Shatter_Burst', W / 2 + 520 * U, 420 * U, 200, Q.small + 0.1, 1.0);
    K.T(W / 2, 150 * U, 'THE SHIPS GET CLOSE TO THE WALLS', Q.close, Q.reach, { kind: 'gold', size: 30 });
    K.T(W / 2, 150 * U, 'TOWERS REACHED FROM THE MASTS', Q.reach, Q.climb, { kind: 'gold', size: 30 });
    K.T(W / 2, 150 * U, 'SOLDIERS CLIMB ACROSS', Q.climb, Q.small, { kind: 'white', size: 30 });
    K.T(W / 2, 150 * U, 'A SMALL GROUP GETS INSIDE', Q.small, end, { kind: 'red', size: 32 });
    cin = Math.max(cin, mA);
  }

  // ================================================================ 885.5–892: the bronze horses go to Venice
  if (t > Q.bronze - 0.6 && t < Q.after900 + 0.8) {
    const end = Q.after900 + 0.4;
    K.P(CPL, 'CONSTANTINOPLE', Q.bronze - 0.4, end, { star: true, side: 'left', size: 20 });
    { const [x, y] = S(CPL); K.flag(K.labarum, x + 26 * U, y - 60 * U, 34, Q.bronze - 0.3, end);
      K.I('Bronze_Horses_of_St_Marks', x - 170 * U, y - 110 * U, 110, Q.bronze, Q.shipped + 0.2);
      K.T(x - 170 * U, y - 250 * U, 'FROM THE CHARIOT TRACK', Q.chariot, Q.shipped + 0.6, { kind: 'gold', size: 20 }); }
    const pts = K.meta.routes['09_Fourth_Crusade_Fleet_Diversion'].pts[0].slice().reverse();
    K.arrow(pts.map((p) => S(p)), (t - Q.shipped + 0.2) / 2.4, { color: '#f0c273', width: 12, alpha: ea(Q.shipped - 0.2, end, 0.1, 0.4) });
    { const u = clamp((t - Q.shipped) / 2.6), back = (k) => K.routePt('09_Fourth_Crusade_Fleet_Diversion', 1 - k);
      const [x, y] = S(back(0.1 + u * 0.8)); K.I('Venetian_Transport_1204', x, y, 66, Q.shipped, Q.stmark + 0.2, { bob: 3 }); K.I('Bronze_Horses_of_St_Marks', x, y - 60 * U, 60, Q.shipped + 0.1, Q.stmark + 0.2); }
    K.P(VEN, '', Q.shipped + 0.4, end, { star: true });
    { const [x, y] = S(VEN); K.G('g_Venice', x - 170 * U, y + 20 * U, 220, Q.shipped + 0.4, end);
      K.I('Bronze_Horses_of_St_Marks', x + 100 * U, y + 190 * U, 120, Q.stmark - 0.3, end);
      K.T(x + 100 * U, y + 230 * U, 'ST. MARK’S BASILICA', Q.stmark, end, { kind: 'gold', size: 22 }); }
  }

  // ================================================================ 892–901.3: after 900 years the city falls — to a Christian army
  const zA = ea(Q.after900 - 0.3, Q.look, 0.45, 0.45);
  if (zA > 0) {
    const end = Q.look;
    K.full('bg_Theodosian_Walls.jpg', Q.after900 - 0.3, end, { blur: 10, bright: 0.4, fi: 0.45, fo: 0.45, push: 0.01 });
    K.T(W / 2, 170 * U, 'AFTER ALMOST 900 YEARS', Q.after900, end, { kind: 'gold', size: 34 });
    K.G('g_Siege_06', W / 2 - 210 * U, 330 * U, 340, Q.after900 + 0.5, end);
    K.G('g_Result_Falls', W / 2 + 210 * U, 330 * U, 340, Q.cfalls, end);
    [['g_Walls_Lit', -1], ['g_Sea_Failed', 0], ['g_Chain_Failed', 1]].forEach(([n, i], k) => K.G(n, W / 2 + i * 150 * U, 490 * U, 120, Q.cfalls + 0.3 + k * 0.25, end));
    [['g_Persians_Map_Badge', Q.notP, -1], ['g_Arabs_Map_Badge', Q.notA, 0]].forEach(([n, t0, i]) => { const x = W / 2 + i * 300 * U - 150 * U;
      K.G(n, x, 690 * U, 180, t0, end); strike(K, x, 690 * U, 44, t0 + 0.3, end); });
    K.G('g_Crusaders_Map_Badge', W / 2 + 450 * U, 690 * U, 180, Q.but, end);
    K.flag('g_Crusaders_Symbolic_Standard', W / 2 + 600 * U, 650 * U, 46, Q.but + 0.2, end);
    K.T(W / 2, 860 * U, 'A CHRISTIAN ARMY', Q.but + 0.3, Q.jer3, { kind: 'red', size: 30 });
    K.T(W / 2, 860 * U, 'THAT WAS GOING TO JERUSALEM', Q.jer3, end, { kind: 'white', size: 30 });
    cin = Math.max(cin, zA);
  }

  // ================================================================ 901.3–909.1: and how — not the land walls, through the Golden Horn, past the chain
  const hA = ea(Q.look - 0.3, T1 + 0.3, 0.45, 0.5);
  if (hA > 0) {
    K.cityBase(hA);
    const q = (t0, t1, fi = 0.2, fo = 0.4) => hA * ea(t0, t1, fi, fo);
    K.CL('Historic_City_Triangle_Gold', 1, hA, { fa: 0.35 });
    K.siege(6, Q.look - 0.3, T1 + 0.3);
    K.CL('Land_Walls_Glow', 1, q(Q.notLW, T1 + 0.3, 0.3, 0.4), { glow: '#f0c273' });
    K.G('g_Walls_Lit', W - 330 * U, 118 * U, 108, Q.notLW + 0.2, T1 + 0.3, { alpha: hA });
    { const [x, y] = CS(740, 700); K.T(x, y, 'NOT THROUGH THE LAND WALLS', Q.notLW + 0.2, T1 + 0.3, { kind: 'gold', size: 26 }); }
    K.CL('Golden_Horn_Water_Glow', 1, q(Q.ghorn, T1 + 0.3, 0.3, 0.4), { glow: '#ff6f5e' });
    { const [x, y] = CS(720, 200); K.G('g_Golden_Horn', x, y, 230, Q.ghorn, T1 + 0.3, { alpha: hA }); }
    K.CL('Venetian_April_12_Attack', clamp((t - Q.ghorn) / 1.2), q(Q.ghorn, T1 + 0.3, 0.1, 0.4));
    K.G('g_Sea_Failed', W - 205 * U, 118 * U, 108, Q.ghorn + 0.3, T1 + 0.3, { alpha: hA });
    K.CL('Golden_Horn_Chain_Lowered', 1, q(Q.oneplace, T1 + 0.3, 0.2, 0.4));
    { const [x, y] = CS(1455, 545); ring(K, x, y, 70, Q.oneplace, T1 + 0.3, '#ff6f5e'); }
    K.G('g_Chain_Failed', W - 80 * U, 118 * U, 108, Q.chain2, T1 + 0.3, { alpha: hA });
    { const [x, y] = CS(1280, 760); K.T(x, y, 'WHERE THE CHAIN WAS', Q.chain2, T1 + 0.3, { kind: 'red', size: 26 }); K.T(x, y + 46 * U, 'SUPPOSED TO PROTECT THE CITY', Q.chain2 + 0.4, T1 + 0.3, { kind: 'red', size: 26 }); }
    cin = Math.max(cin, hA); mini = Math.min(mini, 1 - hA);
  }
  return { cin, mini };
}
