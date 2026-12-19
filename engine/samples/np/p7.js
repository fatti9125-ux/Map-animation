// North Pole 11:14–13:18 — two headlines: Cook (21 April 1908) and Peary (6 April 1909); Cook rejected; Peary, Henson and four
// Inuit men (attempt 10); National Geographic and Congress; the four problems (navigator sent back, no longitude, the speeds,
// the blank diary days); Wally Herbert 1989: probably ~97 km short; the argument never ends — the ice wins?
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 673.5, T1 = 800.0;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'i_Route_Uncertainty_Question_Marks.png', 'i_Crew_Marker.png', 'i_Compass_Rose.png', 'i_Pressure_Ridge.png',
  'i_Open_Water_Lead.png', 'i_Blank_Diary_April_6_7.png', 'i_Diary_Card_Crack.png', 'i_Pole_Glow.png', 'i_Fog_Snow_Wind_Layer.png',
  's_Peary_Field_Diary.png', 's_Sextant_and_Compass.png', 's_Robert_Peary.png', 's_Matthew_Henson.png', 's_Ootah.png', 's_Egigingwah.png', 's_Seegloo.png', 's_Ooqueah.png',
  's_Inuit_Arctic_Guide.png', 's_Husky_Dog_Team.png', 's_Loaded_Sledge.png',
  'c_Frederick_Cook_Card.jpg', 'c_Robert_Peary_Card.jpg', 'c_Matthew_Henson_Card.jpg', 'c_Ootah_Card.jpg', 'c_Egigingwah_Card.jpg', 'c_Seegloo_Card.jpg', 'c_Ooqueah_Card.jpg',
  'c_Wally_Herbert_Card.jpg',
  'f_United_States_45_Stars_Cook_Claim.png', 'f_United_States_46_Stars_Peary_1909.png', 'f_Denmark_Country_Identifier.png', 'f_United_Kingdom_1801.png'];

const COOK = 'f_United_States_45_Stars_Cook_Claim', PEARY = 'f_United_States_46_Stars_Peary_1909', UK = 'f_United_Kingdom_1801';
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    nine: c('Nine years later', 674.0), headlines: c('two headlines', 675.9), first: c('First, an American doctor', 677.2), cook: c('Frederick Cook', 679.1),
    announces: c('announces that he reached', 679.8), april08: c('April, 1908', 683.0), days: c('Days later, another American', 684.8), peary: c('Robert Peary', 686.4),
    pann: c('announces that he reached it', 687.3), april09: c('April, 1909', 689.6), attacks: c("attacks Cook's claim", 691.7), cant: c("Cook can't produce", 693.8),
    danish: c('A Danish panel', 695.7), rejects: c('rejects his claim', 696.5), most: c('Most experts do not', 698.0), mustbe: c('so it must be Peary', 699.9),
    years: c('Peary has spent years', 701.6), final: c('On his final push', 704.4), henson: c('Matthew Henson', 707.3), four: c('four Inuit men', 708.7),
    uta: c('Uta', 710.2), eging: c('Egingwa', 710.9), siglu: c('Siglu', 711.9), ukwe: c('Ukwe', 712.6), ngs: c('The National Geographic Society checks', 713.6),
    confirms: c('confirms his claim', 716.2), congress: c('The US Congress', 717.7), hero: c('national hero', 719.8), problem: c("there's a problem", 721.2),
    several: c('several actually', 722.4), p1: c('First, the only trained navigator', 724.1), sent: c('was sent back', 729.0), after: c('After that, nobody on the team', 731.6),
    p2: c("Second, Peary's records", 735.2), longit: c('no longitude readings', 736.6), steering: c('steering in the right direction', 740.2), p3: c('Third, look at his speed', 742.5),
    navback: c('After the navigator turns back', 744.1), doubles: c('roughly doubles', 747.9), wayback: c('On the way back', 749.2), quad: c('roughly quadruples', 750.1),
    broken: c('over broken, moving ice', 751.5), ridges: c('ridges and open water', 753.2), p4: c('And fourth, his diary', 755.8), blank: c('is blank for the', 757.3),
    important: c('the two most important days', 759.8), note: c('The note that says', 762.0), loose: c('loose pages', 765.0), slipped: c('slipped into the diary', 766.1),
    y1989: c('In 1989, the British', 768.0), wally: c('Wally Herbert', 770.2), crossed: c('crossed the Arctic Ocean himself', 772.1), studies: c("studies Peary's records", 774.0),
    concludes: c('He concludes that Peary', 775.6), probably: c('probably did not reach', 776.9), within: c('within about 97', 779.6), ngs2: c('The National Geographic Society, which had', 782.4),
    own: c('commissions its own study', 785.7), made: c('concludes that he made it', 787.7), many: c('Many experts disagree', 789.2), argument: c('The argument has never', 791.4),
    maybe: c('So maybe the ice won again', 793.2), believed: c("the world believed it hadn't", 796.0),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.5, ...o });
  const mv = (t, x, y, w, d = 1.2) => K.mv(t, x, y, w, d);
  return {
    stages: [
      W_(T0 + 0.1, Q.years - 0.1, [960, 440, 1250], [mv(Q.announces, 905, 445, 720, 1.2), mv(Q.pann, 935, 445, 720, 1.0), mv(Q.cant, 900, 450, 560, 1.0), mv(Q.most, 940, 450, 820, 1.1)]),
      { map: null, t0: Q.years - 0.1, t1: Q.ngs - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.ngs - 0.1, Q.p2 - 0.1, [935, 450, 860], [mv(Q.congress, 950, 430, 700, 1.0), mv(Q.p1, 925, 448, 520, 1.1), mv(Q.after, 942, 430, 560, 1.0)]),
      { map: null, t0: Q.p2 - 0.1, t1: Q.y1989 - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.y1989 - 0.1, T1, [940, 390, 1300], [mv(Q.concludes, 945, 432, 520, 1.1), mv(Q.ngs2, 950, 425, 760, 1.0), mv(Q.maybe, 960, 430, 1150, 1.3)]),
    ],
    sfx: [[Q.nine, 'ding'], [Q.headlines, 'type'], [Q.cook, 'slide'], [Q.announces + 0.2, 'draw'], [Q.april08, 'ding'], [Q.peary, 'slide'], [Q.pann + 0.2, 'draw'], [Q.april09, 'ding'],
      [Q.attacks, 'stamp'], [Q.cant, 'pop'], [Q.danish, 'slide'], [Q.rejects + 0.1, 'stamp'], [Q.mustbe, 'rise'], [Q.years, 'slide'], [Q.final, 'type'], [Q.henson, 'pop'],
      [Q.uta, 'pop'], [Q.eging, 'pop'], [Q.siglu, 'pop'], [Q.ukwe, 'pop'], [Q.ngs, 'type'], [Q.confirms, 'stamp'], [Q.congress, 'rise'], [Q.several, 'stamp'], [Q.p1, 'type'],
      [Q.sent, 'draw'], [Q.after, 'pop'], [Q.p2, 'type'], [Q.longit, 'pop'], [Q.steering, 'draw'], [Q.p3, 'type'], [Q.doubles, 'rise'], [Q.quad, 'rise'],
      [Q.broken, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.p4, 'type'], [Q.blank, 'pop'], [Q.note, 'slide'], [Q.loose + 0.2, 'data/northpole/sfx/Ice_Crack.wav', 0.4],
      [Q.y1989, 'ding'], [Q.wally, 'slide'], [Q.crossed, 'draw'], [Q.probably, 'stamp'], [Q.within, 'draw'], [Q.made, 'pop'], [Q.many, 'stamp'], [Q.maybe + 1.3, 'stamp']],
    shakes: [[Q.broken, Q.broken + 0.6, 5]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, meta } = K;
  const POLE = [960, 400];
  // ---------------------------------------------------------------- two headlines: Cook 1908, Peary 1909; Cook rejected
  if (t < Q.years + 0.3) {
    const t1 = Q.years - 0.1, [px, py] = K.S(POLE);
    K.T(W / 2, 64 * U, 'NINE YEARS LATER', Q.nine, Q.april08, { kind: 'gold', size: 32 });
    K.hand('the world wakes up to two headlines…', W / 2, H - 110 * U, Q.headlines, Q.first + 0.4, { size: 46, color: '#ffd23a' });
    K.O('Pole_Glow', Q.nine + 0.3, t1, { at: [px, py], w: 70, glow: '#ff6060' });
    K.P(POLE, 'NORTH POLE', Q.nine + 0.5, t1, { red: true, up: -46 });
    // Cook
    K.portrait('Frederick_Cook', Q.cook - 0.2, Q.mustbe, { y: 140, w: 210 });
    K.T(W / 2, H - 90 * U, 'AN AMERICAN DOCTOR · FREDERICK COOK', Q.first + 0.5, Q.days, { kind: 'white', size: 28, flag: COOK });
    K.RT('Cook_Claim_1908', Q.announces + 0.2, Q.mustbe, { dur: 1.6, width: 8, alpha: t > Q.most ? 0.5 : 1 });
    K.date('Date_21_APRIL_1908', Q.april08, Q.days);
    // Peary
    K.portrait('Robert_Peary', Q.peary - 0.2, t1, { y: 140, w: 210, x: 270 });
    K.T(W / 2, 64 * U, 'DAYS LATER', Q.days, Q.april09, { kind: 'gold', size: 32 });
    K.T(W / 2, H - 90 * U, 'ANOTHER AMERICAN · ROBERT PEARY', Q.days + 0.5, Q.attacks, { kind: 'white', size: 28, flag: PEARY });
    K.RT('Peary_Claim_1909', Q.pann + 0.2, t1, { dur: 1.6, width: 8, glow: t > Q.mustbe ? '#ffd23a' : null });
    K.date('Date_6_APRIL_1909', Q.april09, Q.cant);
    // Peary attacks Cook's claim
    if (t > Q.attacks) K.Q([480 * U, 250 * U], [260 * U, 250 * U], Q.attacks, Q.cant, { screen: true, color: '#ff5a4a', width: 7, bend: 0.35, dur: 0.6 });
    K.T(W / 2, H - 90 * U, 'HE ATTACKS COOK’S CLAIM', Q.attacks + 0.1, Q.cant, { kind: 'red', size: 28 });
    // Cook: no proof, rejected
    const [cx, cy] = K.S(K.routePt('Cook_Claim_1908', 0.55));
    K.O('Route_Uncertainty_Question_Marks', Q.cant, Q.mustbe, { at: [cx - 40 * U, cy - 20 * U], w: 200, nobox: true });
    K.T(W / 2, 64 * U, 'NO CONVINCING PROOF', Q.cant + 0.1, Q.most, { kind: 'red', size: 32 });
    K.T(W / 2, H - 90 * U, 'A DANISH PANEL', Q.danish, Q.most, { kind: 'white', size: 28, flag: 'f_Denmark_Country_Identifier' });
    K.stamp(meta.cards.Claim_Rejected || 'CLAIM REJECTED', W * 0.3, H * 0.62, Q.rejects, Q.mustbe, { size: 40 });
    K.T(W / 2, H - 90 * U, 'MOST EXPERTS DO NOT ACCEPT IT', Q.most + 0.1, t1, { kind: 'blue', size: 28 });
    K.hand('…so it must be Peary', W * 0.72, H * 0.3, Q.mustbe, t1, { size: 48, color: '#ffd23a' });
    K.pulse(px, py, 90 * U, Q.mustbe, t1, { color: '#ffd23a' });
  }
  // ---------------------------------------------------------------- years of trying; the final push: Henson and four Inuit men (attempt 10)
  if (t > Q.years - 0.4 && t < Q.ngs + 0.3) {
    const t1 = Q.ngs - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.years - 0.1, t1, { blur: 12, bright: 0.38, push: 0.012, fx: 0.4 });
    K.attempt(10, Q.years + 0.1, t1);
    K.T(W / 2, 64 * U, 'YEARS OF TRYING', Q.years + 0.2, Q.final, { kind: 'gold', size: 32 });
    K.T(W / 2, 64 * U, meta.cards.Final_Attempt || 'FINAL ATTEMPT', Q.final, t1, { kind: 'gold', size: 32 });
    K.I('s_Husky_Dog_Team', W * 0.62, H - 40 * U, 200, Q.years + 0.4, Q.henson, { slide: 260 });
    K.I('s_Loaded_Sledge', W * 0.82, H - 40 * U, 170, Q.years + 0.7, Q.henson, { slide: 260 });
    K.I('s_Inuit_Arctic_Guide', W * 0.4, H - 30 * U, 360, Q.final + 0.3, Q.henson, { slide: -240 });
    const row = [['Robert_Peary', Q.years, 'ROBERT PEARY'], ['Matthew_Henson', Q.henson, null], ['Ootah', Q.uta, null], ['Egigingwah', Q.eging, null], ['Seegloo', Q.siglu, null], ['Ooqueah', Q.ukwe, null]];
    row.forEach(([n, tt, lab], i) => { const big = i === 0 && t < Q.henson, w = 260, x = 60 + i * 305;
      K.portrait(n, tt, t1, big ? { x: 80, y: 170, w: 330 } : { x, y: 230, w });
      if (!big) K.T((x + w / 2) * U, 590 * U, lab || meta.cards[n] || n.toUpperCase(), tt + 0.2, t1, { kind: i === 1 ? 'gold' : 'white', size: 22 }); });
    K.T(W / 2, H - 90 * U, 'HIS LONGTIME ASSISTANT · MATTHEW HENSON', Q.henson + 0.1, Q.four, { kind: 'gold', size: 28, flag: PEARY });
    K.T(W / 2, H - 90 * U, 'AND FOUR INUIT MEN', Q.four + 0.2, t1, { kind: 'white', size: 28 });
  }
  // ---------------------------------------------------------------- confirmed: National Geographic, Congress, a hero … and the problems (1: the navigator)
  if (t > Q.ngs - 0.4 && t < Q.p2 + 0.3) {
    const t1 = Q.p2 - 0.1, [px, py] = K.S(POLE);
    K.P(POLE, 'NORTH POLE', Q.ngs, t1, { red: true, up: -46 });
    K.P('Ellesmere Island', 'ELLESMERE ISLAND', Q.ngs + 0.3, Q.p1, { side: 'left', up: 40 });
    K.RT('Peary_Claim_1909', Q.ngs, t1, { u: 1, width: 7, alpha: 0.8 });
    K.RT('Peary_Claim_Solid_Reveal', Q.confirms, Q.p1, { dur: 1.4, width: 9, glow: '#ffd23a' });
    K.portrait('Robert_Peary', Q.ngs, t1, { y: 140, w: 210 });
    K.T(W / 2, 64 * U, 'NATIONAL GEOGRAPHIC SOCIETY', Q.ngs + 0.1, Q.congress, { kind: 'white', size: 30 });
    K.T(W / 2, H - 90 * U, 'CHECKS HIS RECORDS…', Q.ngs + 0.8, Q.confirms, { kind: 'blue', size: 28 });
    K.stamp('CONFIRMED', W * 0.7, H * 0.66, Q.confirms, Q.congress + 0.4, { size: 44, color: '#7fe0a0' });
    K.flag(PEARY, px - 60 * U, py - 70 * U, 40, Q.congress, Q.p1);
    K.T(W / 2, 64 * U, 'THE U.S. CONGRESS THANKS HIM', Q.congress + 0.1, Q.problem, { kind: 'gold', size: 30, flag: PEARY });
    K.T(W / 2, H - 90 * U, 'A NATIONAL HERO', Q.hero, Q.problem, { kind: 'gold', size: 32 });
    K.hand('but there’s a problem…', W * 0.5, H - 110 * U, Q.problem + 0.1, Q.p1, { size: 48, color: '#ffd23a' });
    K.stamp('SEVERAL, ACTUALLY', W * 0.74, H * 0.72, Q.several, Q.p1, { size: 40 });
    // problem 1: the only navigator turned back before the last stretch
    K.T(W / 2, 64 * U, '01 · THE ONLY NAVIGATOR IS SENT BACK', Q.p1 + 0.1, t1, { kind: 'red', size: 30 });
    const uT = lerp(0.2, 0.62, clamp((t - Q.p1) / (Q.sent - Q.p1))), [tx, ty] = K.S(K.routePt('Peary_Claim_1909', uT));
    [['s_Robert_Peary', -66], ['s_Matthew_Henson', -22], ['s_Ootah', 22], ['s_Egigingwah', 66]].forEach(([img, dx], i) => K.I(img, tx + dx * U, ty + 46 * U, 64, Q.p1 + 0.2 + i * 0.12, t1, { bob: 1 }));
    K.I('s_Husky_Dog_Team', tx + 130 * U, ty + 40 * U, 54, Q.p1 + 0.5, t1, { bob: 1 });
    const uN = t < Q.sent ? uT : lerp(0.62, 0.15, clamp((t - Q.sent) / 1.8)), [nx, ny] = K.S(K.routePt('Peary_Claim_1909', uN));
    K.O('Crew_Marker', Q.p1 + 0.6, t1, { at: [nx - 80 * U, ny + 20 * U], w: 44 });
    K.I('s_Sextant_and_Compass', nx - 150 * U, ny + 50 * U, 70, Q.p1 + 0.9, t1, {});
    K.T(nx - 120 * U, ny + 100 * U, 'THE NAVIGATOR', Q.p1 + 1.0, t1, { kind: 'white', size: 20 });
    if (t > Q.sent) K.Q([tx - 40 * U, ty + 70 * U], [nx - 40 * U, ny + 130 * U], Q.sent, t1, { screen: true, color: '#ff5a4a', width: 6, dash: [12, 9], bend: -0.2, dur: 1.4 });
    K.T(W / 2, H - 90 * U, 'SENT BACK BEFORE THE FINAL STRETCH', Q.sent + 0.1, Q.after, { kind: 'red', size: 28 });
    const [qx, qy] = K.S(K.routePt('Peary_Claim_1909', 0.84));
    K.O('Route_Uncertainty_Question_Marks', Q.after, t1, { at: [qx + 40 * U, qy], w: 220, nobox: true });
    K.T(W / 2, H - 90 * U, 'NOBODY LEFT TO CHECK WHERE THEY WERE', Q.after + 0.2, t1, { kind: 'white', size: 28 });
  }
  // ---------------------------------------------------------------- problems 2–4 (full frame): no longitude, the speeds, the blank diary days
  if (t > Q.p2 - 0.4 && t < Q.y1989 + 0.3) {
    const t1 = Q.y1989 - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.p2 - 0.1, t1, { blur: 14, bright: 0.32, push: 0.01, fx: 0.6 });
    // 2: no longitude readings
    const t2 = Q.p3 - 0.1;
    K.T(W / 2, 64 * U, '02 · NO LONGITUDE READINGS', Q.p2 + 0.1, t2, { kind: 'red', size: 32 });
    K.I('s_Peary_Field_Diary', W * 0.3, H * 0.78, 400, Q.p2 + 0.2, t2, { slide: -240 });
    K.I('s_Sextant_and_Compass', W * 0.3, H * 0.42, 180, Q.longit, t2, {});
    K.O('Compass_Rose', Q.longit + 0.3, t2, { at: [W * 0.7, 420 * U], w: 230, rot: (t - Q.longit) * 2.4 + Math.sin(t * 3.1) * 0.8 });
    if (t > Q.steering - 0.6) { const ox = W * 0.7, oy = 820 * U, a = env(t, Q.steering - 0.6, t2, 0.2, 0.4);
      [[-0.9, '#ff5a4a'], [-0.15, '#ffd23a'], [0.6, '#ff5a4a']].forEach(([an, col], i) => { const L = 300 * U, pts = [[ox, oy], [ox + Math.sin(an) * L * 0.5, oy - L * 0.55], [ox + Math.sin(an) * L, oy - L * 0.9]];
        K.arrow(pts, clamp((t - Q.steering + 0.6 - i * 0.25) / 0.7), { color: col, width: 7, dash: [12, 9], alpha: a }); }); }
    K.hand('which way was he heading?', W * 0.7, H - 80 * U, Q.steering + 0.3, t2, { size: 42, color: '#ffe6a8' });
    // 3: the speeds — 1×, 2×, 4×
    const t3 = Q.p4 - 0.1, aC = env(t, Q.p3, t3, 0.3, 0.4);
    K.T(W / 2, 64 * U, '03 · LOOK AT HIS SPEED', Q.p3 + 0.1, t3, { kind: 'red', size: 32 });
    if (aC > 0) { const base = 800 * U, bw = 190 * U;
      [[W * 0.3, 1, Q.p3 + 0.6, 'BEFORE', '#9fd8ee'], [W * 0.5, 2, Q.doubles, 'FINAL PUSH', '#f0c273'], [W * 0.7, 4, Q.quad, 'RETURN', '#ff7a68']].forEach(([x, k, tt, lab, col]) => {
        const g = ease(clamp((t - tt) / 0.8)); if (t < tt - 0.05) return; const h = k * 110 * U * g;
        ctx.save(); ctx.globalAlpha = aC; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; K.rr(x - bw / 2, base - h, bw, h, 10 * U); ctx.fillStyle = col; ctx.fill(); ctx.restore();
        K.T(x, base + 40 * U, lab, tt, t3, { kind: 'white', size: 24 }); K.T(x, base - h - 40 * U, `${k}×`, tt + 0.3, t3, { kind: k === 4 ? 'red' : 'gold', size: 30 }); }); }
    K.hand('after the navigator turns back…', W * 0.64, 420 * U, Q.navback, Q.doubles, { size: 44, color: '#ffe6a8' });
    K.T(W * 0.64, 500 * U, 'NO NAVIGATOR · NO CHECK', Q.navback + 1.7, Q.doubles + 0.4, { kind: 'red', size: 26 });
    K.T(W / 2, H - 90 * U, meta.cards.Claimed_Speeds || 'BEFORE 1× → FINAL PUSH 2× → RETURN 4×', Q.navback, Q.broken, { kind: 'gold', size: 28 });
    K.O('Pressure_Ridge', Q.broken, t3, { at: [W * 0.87, 560 * U], w: 260, nobox: true });
    K.O('Open_Water_Lead', Q.ridges + 0.6, t3, { at: [W * 0.87, 720 * U], w: 230 });
    K.T(W / 2, H - 90 * U, 'OVER BROKEN, MOVING ICE', Q.broken + 0.1, t3, { kind: 'red', size: 28 });
    // 4: the diary is blank for 6 and 7 April
    K.T(W / 2, 64 * U, '04 · TWO BLANK DAYS', Q.p4 + 0.1, t1, { kind: 'red', size: 32 });
    K.O('Blank_Diary_April_6_7', Q.blank - 0.2, t1, { at: [W * 0.42, 470 * U], w: 820 });
    K.T(W * 0.42, 760 * U, meta.cards.Diary_Blank_Days || '6 APRIL · 7 APRIL', Q.blank + 0.3, t1, { kind: 'gold', size: 30 });
    K.hand('the two most important days of his life', W * 0.42, 860 * U, Q.important, Q.note, { size: 42, color: '#ffe6a8' });
    K.O('Diary_Card_Crack', Q.loose, t1, { at: [W * 0.42, 470 * U], w: 110, nobox: true, reveal: clamp((t - Q.loose) / 0.5) });
    K.T(W * 0.84, 380 * U, meta.cards.Diary_Loose_Page || 'THE POLE AT LAST!', Q.note + 0.4, t1, { kind: 'gold', size: 28 });
    K.hand('“the pole at last”', W * 0.84, 300 * U, Q.note + 0.2, t1, { size: 42, color: '#ffd23a' });
    K.T(W * 0.42, 860 * U, 'WRITTEN ON LOOSE PAGES', Q.loose, t1, { kind: 'red', size: 28 });
    K.T(W * 0.84, 470 * U, 'SLIPPED IN LATER?', Q.slipped + 0.2, t1, { kind: 'white', size: 24 });
  }
  // ---------------------------------------------------------------- 1989: Wally Herbert — probably ~97 km short; NGS still says yes; the argument never ends
  if (t > Q.y1989 - 0.4 && t < 798.6) {
    const t1 = 798.2, [px, py] = K.S(POLE), k = K.scale();
    K.date('Date_1989', Q.y1989, Q.concludes);
    K.portrait('Wally_Herbert', Q.wally - 0.2, Q.maybe, { y: 140, w: 220 });
    K.T(W / 2, H - 90 * U, 'BRITISH POLAR EXPLORER · WALLY HERBERT', Q.wally, Q.crossed + 0.6, { kind: 'white', size: 28, flag: UK });
    K.RT('Wally_Herbert_Dog_Teams', Q.crossed, Q.concludes, { dur: 1.6, width: 8 });
    K.T(W / 2, H - 90 * U, 'HE CROSSED THE ARCTIC OCEAN HIMSELF', Q.crossed + 0.6, Q.concludes, { kind: 'blue', size: 28 });
    K.I('s_Peary_Field_Diary', 500 * U, 420 * U, 150, Q.studies, Q.concludes + 0.4, {});
    K.P(POLE, 'NORTH POLE', Q.y1989 + 0.3, t1, { red: true, up: -46 });
    K.RT('Peary_Claim_1909', Q.y1989 + 0.3, t1, { u: 1, width: 8 });
    K.portrait('Robert_Peary', Q.concludes, Q.maybe, { y: 140, w: 220, x: 290 });
    K.stamp('PROBABLY NOT', W * 0.74, H * 0.62, Q.probably, Q.ngs2, { size: 40 });
    // within ~97 km: a ring around the pole
    if (t > Q.within) { const r = (97 / 111.2) * 15 * k * W / 1920 * (1920 / W), a = env(t, Q.within, Q.maybe, 0.3, 0.4), u = ease(clamp((t - Q.within) / 0.9));
      ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([10 * U, 8 * U]); ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 4 * U; ctx.beginPath(); ctx.arc(px, py, r, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); ctx.stroke(); ctx.restore(); }
    K.card('Wally_Herbert_97km', W / 2, H - 90 * U, Q.within + 0.3, Q.ngs2, { kind: 'red', size: 30 });
    K.T(W / 2, 64 * U, 'NATIONAL GEOGRAPHIC’S OWN STUDY', Q.ngs2 + 0.2, Q.maybe, { kind: 'white', size: 30 });
    K.T(W / 2, H - 90 * U, '“HE MADE IT”', Q.made, Q.many, { kind: 'gold', size: 32 });
    K.stamp(meta.cards.Claim_Disputed || 'CLAIM DISPUTED', W * 0.74, H * 0.62, Q.many, Q.maybe, { size: 40 });
    K.T(W / 2, H - 90 * U, 'THE ARGUMENT HAS NEVER ENDED', Q.argument, Q.maybe, { kind: 'red', size: 30 });
    K.pulse(px, py, 110 * U, Q.maybe, t1, { color: '#9fd8ee' });
    K.iceWins(Q.maybe + 1.3, t1, true);
    K.hand('…and maybe the world believed it hadn’t', W * 0.6, H - 100 * U, Q.believed - 0.6, t1, { size: 44, color: '#ffe6a8' });
  }
}
