// Short "He said he reached the North Pole" (9:16): two men claim the pole; Cook is rejected, so it must be Peary; National
// Geographic and Congress make him a hero; four problems (the navigator sent back, no longitude, the speeds, the blank diary
// days); Wally Herbert 1989: probably ~97 km short; National Geographic still says yes; the argument never ends.
// Drawn in EPISODE time for a 1080 x 1920 frame (U = 1 at 1080 wide): hook title 0–300, tags at 330/400, the action 430–1400,
// captions ~1490 (drawn by np/short.js), busts and name tags 1560–1920.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 640, T1 = 800;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'i_Route_Uncertainty_Question_Marks.png', 'i_Crew_Marker.png', 'i_Compass_Rose.png', 'i_Pressure_Ridge.png',
  'i_Open_Water_Lead.png', 'i_Blank_Diary_April_6_7.png', 'i_Diary_Card_Crack.png', 'i_Pole_Glow.png',
  's_Peary_Field_Diary.png', 's_Sextant_and_Compass.png', 's_Robert_Peary.png', 's_Frederick_Cook.png', 's_Wally_Herbert.png', 's_Matthew_Henson.png',
  's_Ootah.png', 's_Egigingwah.png', 's_Husky_Dog_Team.png', 's_Loaded_Sledge.png',
  'f_United_States_45_Stars_Cook_Claim.png', 'f_United_States_46_Stars_Peary_1909.png', 'f_Denmark_Country_Identifier.png', 'f_United_Kingdom_1801.png'];

const COOK = 'f_United_States_45_Stars_Cook_Claim', PEARY = 'f_United_States_46_Stars_Peary_1909', UK = 'f_United_Kingdom_1801';
const POLE = [960, 400];
let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    two: c('two men will claim', 645.5), oneof: c('One of them will become', 647.9), famous: c('most famous explorers', 649.3), lied: c('may have lied', 652.2),
    anAm: c('an American doctor', 677.8), cook: c('Frederick Cook', 679.1),
    announces: c('announces that he reached', 679.8), april08: c('April, 1908', 683.0), days: c('Days later, another American', 684.8), peary: c('Robert Peary', 686.4),
    pann: c('announces that he reached it', 687.3), april09: c('April, 1909', 689.6), attacks: c("attacks Cook's claim", 691.7), cant: c("Cook can't produce", 693.8),
    danish: c('A Danish panel', 695.7), rejects: c('rejects his claim', 696.5), most: c('Most experts do not', 698.0), mustbe: c('so it must be Peary', 699.9),
    ngs: c('The National Geographic Society checks', 713.6),
    confirms: c('confirms his claim', 716.2), congress: c('The US Congress', 717.7), hero: c('national hero', 719.8), problem: c("there's a problem", 721.2),
    several: c('several actually', 722.4), p1: c('First, the only trained navigator', 724.1), man: c('the man who could check', 727.0), sent: c('was sent back', 729.0),
    after: c('After that, nobody on the team', 731.6), confirm: c('could confirm where they were', 733.2),
    p2: c("Second, Peary's records", 735.2), longit: c('no longitude readings', 736.6), words: c('In other words', 738.5), steering: c('steering in the right direction', 740.2),
    p3: c('Third, look at his speed', 742.5),
    navback: c('After the navigator turns back', 744.1), doubles: c('roughly doubles', 747.9), wayback: c('On the way back', 749.2), quad: c('roughly quadruples', 750.1),
    broken: c('over broken, moving ice', 751.5), ridges: c('ridges and open water', 753.2), p4: c('And fourth, his diary', 755.8), blank: c('is blank for the', 757.3),
    important: c('the two most important days', 759.8), note: c('The note that says', 762.0), loose: c('loose pages', 765.0), slipped: c('slipped into the diary', 766.1),
    y1989: c('In 1989, the British', 768.0), wally: c('Wally Herbert', 770.2), crossed: c('crossed the Arctic Ocean himself', 772.1), studies: c("studies Peary's records", 774.0),
    concludes: c('He concludes that Peary', 775.6), probably: c('probably did not reach', 776.9), within: c('within about 97', 779.6), ngs2: c('The National Geographic Society, which had', 782.4),
    sponsored: c('which had sponsored Peary', 784.1), own: c('commissions its own study', 785.7), made: c('concludes that he made it', 787.7), many: c('Many experts disagree', 789.2),
    argument: c('The argument has never', 791.4), maybe: c('So maybe the ice won again', 793.2), believed: c("the world believed it hadn't", 796.0),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.4, push: 0.002, ...o });
  const mv = (t, x, y, w, d = 1.1) => K.mv(t, x, y, w, d);
  return {
    stages: [
      W_(644.6, 701.8, [958, 540, 600], [mv(Q.oneof, 952, 540, 560, 2.0), K.cut(677.0, 905, 540, 520), mv(Q.days, 945, 540, 560, 1.0),
        mv(Q.cant, 905, 540, 500, 1.0), mv(Q.mustbe, 950, 540, 560, 1.0)]),
      W_(713.0, 735.1, [930, 540, 590], [mv(Q.congress, 952, 540, 560, 1.0), mv(Q.p1, 922, 470, 470, 1.1), mv(Q.after, 938, 452, 470, 1.0)]),
      { map: null, t0: 735.1, t1: 767.7, start: [960, 540, 1920], fi: 0.4, fill: '#081420' },
      W_(767.6, 798.6, [930, 540, 600], [mv(Q.concludes, 945, 530, 540, 1.1), mv(Q.ngs2, 955, 540, 600, 1.0)]),
    ],
    sfx: [[Q.two, 'whoosh', 0.8, 0.5], [Q.two + 0.1, 'slide'], [Q.two + 0.4, 'slide'], [646.4, 'draw'], [Q.famous, 'ding'], [Q.lied, 'stamp'],
      [Q.anAm, 'slide'], [Q.announces + 0.2, 'draw'], [Q.april08, 'ding'], [Q.peary, 'slide'], [Q.pann + 0.2, 'draw'], [Q.april09, 'ding'],
      [Q.attacks, 'stamp'], [Q.cant, 'pop'], [Q.danish, 'slide'], [Q.rejects + 0.1, 'stamp'], [Q.mustbe, 'rise'], [Q.ngs, 'type'], [Q.confirms, 'stamp'],
      [Q.congress, 'rise'], [Q.hero, 'ding'], [Q.several, 'stamp'], [Q.p1, 'type'], [Q.man, 'pop'], [Q.sent, 'draw'], [Q.after, 'pop'], [Q.confirm, 'tick'],
      [Q.p2, 'type'], [Q.longit, 'pop'], [Q.steering, 'draw'], [Q.p3, 'type'], [Q.p3 + 0.6, 'rise'], [Q.doubles, 'rise'], [Q.quad, 'rise'],
      [Q.broken, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.p4, 'type'], [Q.blank, 'pop'], [Q.note, 'slide'], [Q.loose + 0.2, 'data/northpole/sfx/Ice_Crack.wav', 0.4],
      [Q.y1989, 'ding'], [Q.wally, 'slide'], [Q.crossed, 'draw'], [Q.concludes, 'slide'], [Q.probably, 'stamp'], [Q.within, 'draw'], [Q.made, 'stamp'],
      [Q.many, 'stamp'], [Q.maybe + 1.3, 'stamp']],
    shakes: [[Q.lied, Q.lied + 0.5, 6], [Q.attacks, Q.attacks + 0.4, 5], [Q.several, Q.several + 0.4, 5], [Q.broken, Q.broken + 0.6, 6]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, meta } = K;
  const TOP = 330 * U, ROW2 = 400 * U, NAME = 1868 * U;
  const top = (txt, t0, t1, o = {}) => K.T(W / 2, TOP, txt, t0, t1, { kind: 'gold', size: 34, ...o });
  const row2 = (txt, t0, t1, o = {}) => K.T(W / 2, ROW2, txt, t0, t1, { kind: 'blue', size: 26, ...o });
  // a big painted bust rising from the bottom edge; x in 1080-px units
  const bust = (img, x, t0, t1, o = {}) => K.I(img, x * U, H + 14 * U, o.h || 400, t0, t1, { slide: o.slide ?? 0, flip: !!o.flip, pop: false, fi: 0.35 });
  const name = (txt, x, t0, t1, o = {}) => K.T(x * U, NAME, txt, t0, t1, { kind: 'white', size: 26, ...o });
  // soft coloured glow behind a bust
  const glow = (x, y, r, t0, t1, col = '255,210,90') => { const a = env(t, t0, t1, 0.4, 0.4); if (a <= 0) return; const g = ctx.createRadialGradient(x * U, y * U, 0, x * U, y * U, r * U);
    g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect((x - r) * U, (y - r) * U, 2 * r * U, 2 * r * U); };

  // ---------------------------------------------------------------- hook: two men claim the pole; one of them may have lied
  if (t > 644 && t < 654) {
    const t1 = 653.6, [px, py] = K.S(POLE);
    K.O('Pole_Glow', Q.two, t1, { at: [px, py], w: 100, glow: '#ff6060' });
    K.P(POLE, 'NORTH POLE', Q.two + 0.1, t1, { red: true, up: -52, size: 28 });
    top('TWO MEN · ONE POLE', Q.two + 0.1, Q.famous);
    K.RT('Cook_Claim_1908', Q.two + 0.8, t1, { dur: 1.2, width: 9, dash: [16, 10] });
    K.RT('Peary_Claim_1909', Q.two + 1.1, t1, { dur: 1.2, width: 9, glow: t > Q.oneof ? '#ffd23a' : null });
    glow(800, 1720, 260, Q.oneof + 0.1, t1);
    bust('s_Frederick_Cook', 270, Q.two, t1, { slide: -320 });
    bust('s_Robert_Peary', 810, Q.two + 0.3, t1, { slide: 320 });
    name('FREDERICK COOK', 270, Q.two + 0.5, t1, { flag: COOK });
    name('ROBERT PEARY', 810, Q.two + 0.8, t1, { flag: PEARY, kind: 'gold' });
    K.big('VS', 1700, Q.two + 0.6, Q.oneof + 0.2, { serif: false, size: 90, color: '#ffd23a' });
    top('ONE OF HISTORY’S MOST FAMOUS', Q.famous, t1, { size: 32 });
    K.ring(810 * U, 1730 * U, 190 * U, Q.oneof + 0.2, t1, { color: '#ffd23a', lw: 5 });
    const [qx, qy] = K.S(K.routePt('Peary_Claim_1909', 0.8));
    K.O('Route_Uncertainty_Question_Marks', Q.lied - 0.7, t1, { at: [qx + 70 * U, qy + 10 * U], w: 240, nobox: true });
    K.stamp('HE MAY HAVE LIED', W / 2, 1150 * U, Q.lied, t1, { size: 58 });
  }

  // ---------------------------------------------------------------- two headlines: Cook 1908, Peary 1909; Peary attacks Cook
  if (t > 677 && t < 702) {
    const t1 = 701.8, [px, py] = K.S(POLE);
    K.O('Pole_Glow', 677.4, t1, { at: [px, py], w: 80, glow: '#ff6060' });
    K.P(POLE, 'NORTH POLE', 677.5, t1, { red: true, up: -52, size: 28 });
    // Cook
    bust('s_Frederick_Cook', 280, Q.anAm - 0.1, Q.mustbe + 0.3, { slide: -320 });
    name('FREDERICK COOK', 280, Q.anAm + 0.4, Q.mustbe + 0.3, { flag: COOK });
    top('AN AMERICAN DOCTOR', Q.anAm + 0.1, Q.announces);
    top('“I REACHED THE POLE!”', Q.announces, Q.april08, { kind: 'white' });
    K.RT('Cook_Claim_1908', Q.announces + 0.2, Q.mustbe + 0.3, { dur: 1.6, width: 9, alpha: t > Q.rejects ? 0.45 : 1 });
    top(meta.cards.Date_21_APRIL_1908 || '21 APRIL 1908', Q.april08, Q.days, { size: 38 });
    K.flag(COOK, px - 130 * U, py - 60 * U, 44, Q.april08 + 0.2, Q.rejects);
    // Peary
    top('DAYS LATER…', Q.days, Q.pann);
    bust('s_Robert_Peary', 800, Q.peary - 0.3, Q.mustbe, { slide: 320 });
    name('ROBERT PEARY', 800, Q.peary + 0.1, Q.mustbe, { flag: PEARY, kind: 'gold' });
    top('ANOTHER AMERICAN · ANOTHER CLAIM', Q.pann, Q.april09, { kind: 'white', size: 30 });
    K.RT('Peary_Claim_1909', Q.pann + 0.2, t1, { dur: 1.6, width: 9, glow: t > Q.mustbe ? '#ffd23a' : null });
    top(meta.cards.Date_6_APRIL_1909 || '6 APRIL 1909', Q.april09, Q.attacks, { size: 38 });
    K.flag(PEARY, px - 46 * U, py - 64 * U, 44, Q.april09 + 0.2, t1);
    // the attack
    if (t > Q.attacks) K.Q([700 * U, 1640 * U], [400 * U, 1640 * U], Q.attacks, Q.cant, { screen: true, color: '#ff5a4a', width: 10, bend: 0.45, dur: 0.5 });
    top('HE ATTACKS COOK’S CLAIM', Q.attacks + 0.05, Q.cant, { kind: 'red' });
    // Cook: no proof, rejected
    const [cx, cy] = K.S(K.routePt('Cook_Claim_1908', 0.5));
    K.O('Route_Uncertainty_Question_Marks', Q.cant, Q.mustbe, { at: [cx - 30 * U, cy], w: 240, nobox: true });
    top('NO CONVINCING PROOF', Q.cant + 0.1, Q.danish, { kind: 'red' });
    top('A DANISH PANEL', Q.danish, Q.most, { kind: 'white', flag: 'f_Denmark_Country_Identifier' });
    K.stamp(meta.cards.Claim_Rejected || 'CLAIM REJECTED', 300 * U, 1700 * U, Q.rejects, Q.mustbe + 0.3, { size: 40, rot: -0.12 });
    top('MOST EXPERTS DON’T ACCEPT IT', Q.most + 0.1, Q.mustbe, { kind: 'blue', size: 32 });
    // … so it must be Peary: he takes centre stage
    glow(540, 1700, 300, Q.mustbe, t1 + 0.2);
    bust('s_Robert_Peary', 540, Q.mustbe, t1 + 0.3, { h: 470 });
    name('ROBERT PEARY', 540, Q.mustbe + 0.2, t1 + 0.3, { flag: PEARY, kind: 'gold', size: 30 });
    top('…SO IT MUST BE PEARY', Q.mustbe + 0.1, t1 + 0.3, { size: 36 });
    K.pulse(px, py, 110 * U, Q.mustbe + 0.3, t1, { color: '#ffd23a' });
  }

  // ---------------------------------------------------------------- confirmed: National Geographic, Congress, a hero … but there are problems
  if (t > 713 && t < 724.6) {
    const t1 = 724.4, [px, py] = K.S(POLE);
    K.O('Pole_Glow', 713.3, t1, { at: [px, py], w: 80, glow: '#ff6060' });
    K.P(POLE, 'NORTH POLE', 713.4, t1, { red: true, up: -52, size: 28 });
    K.P('Ellesmere Island', 'ELLESMERE ISLAND', Q.ngs + 0.4, Q.congress, { side: 'left', up: 44, size: 24 });
    K.RT('Peary_Claim_1909', 713.3, t1, { u: 1, width: 8, alpha: 0.85 });
    K.RT('Peary_Claim_Solid_Reveal', Q.confirms, t1, { dur: 1.4, width: 10, glow: '#ffd23a' });
    glow(540, 1700, 300, 713.3, t1, t > Q.problem ? '255,110,90' : '255,210,90');
    bust('s_Robert_Peary', 540, 713.2, t1 + 0.3, { h: 470 });
    name('ROBERT PEARY', 540, 713.4, Q.hero, { flag: PEARY, kind: 'gold', size: 30 });
    top('NATIONAL GEOGRAPHIC SOCIETY', Q.ngs + 0.1, Q.congress, { kind: 'white', size: 32 });
    row2('CHECKS HIS RECORDS…', Q.ngs + 0.8, Q.confirms);
    K.stamp('CONFIRMED', W / 2, 1120 * U, Q.confirms, Q.congress + 0.5, { size: 54, color: '#7fe0a0' });
    K.flag(PEARY, px - 50 * U, py - 66 * U, 46, Q.congress, t1);
    top('THE U.S. CONGRESS THANKS HIM', Q.congress + 0.1, Q.problem, { size: 32, flag: PEARY });
    name('A NATIONAL HERO', 540, Q.hero, t1 + 0.3, { kind: 'gold', size: 32 });
    K.flag(PEARY, 190 * U, 1640 * U, 70, Q.hero + 0.1, Q.problem + 0.3);
    K.flag(PEARY, 900 * U, 1640 * U, 70, Q.hero + 0.3, Q.problem + 0.3);
    K.ring(540 * U, 1700 * U, 230 * U, Q.hero, Q.problem, { color: '#ffd23a', lw: 5 });
    if (t > Q.problem) K.dim(0.4 * ease(clamp((t - Q.problem) / 0.6)));
    K.hand('but there’s a problem…', W / 2, 1000 * U, Q.problem + 0.1, t1, { size: 56, color: '#ffd23a' });
    K.stamp('SEVERAL, ACTUALLY', W / 2, 1160 * U, Q.several, t1, { size: 52 });
  }

  // ---------------------------------------------------------------- problem 1: the only navigator is sent back before the final stretch
  if (t > 723.8 && t < 735.6) {
    const t1 = 735.3, [px, py] = K.S(POLE);
    K.P(POLE, 'NORTH POLE', 723.9, t1, { red: true, up: -52, size: 28 });
    K.RT('Peary_Claim_1909', 723.9, t1, { u: 1, width: 8, alpha: 0.85 });
    top('01 · THE ONLY NAVIGATOR', Q.p1 + 0.1, Q.sent, { kind: 'red' });
    const uT = lerp(0.2, 0.62, clamp((t - Q.p1) / (Q.sent - Q.p1))), [tx, ty] = K.S(K.routePt('Peary_Claim_1909', uT));
    [['s_Robert_Peary', -78], ['s_Matthew_Henson', -26], ['s_Ootah', 26], ['s_Egigingwah', 78]].forEach(([img, dx], i) => K.I(img, tx + dx * U, ty + 58 * U, 76, Q.p1 + 0.2 + i * 0.12, t1, { bob: 1 }));
    K.I('s_Husky_Dog_Team', tx + 160 * U, ty + 50 * U, 64, Q.p1 + 0.6, t1, { bob: 1 });
    const uN = t < Q.sent ? uT : lerp(0.62, 0.12, clamp((t - Q.sent) / 1.8)), [nx, ny] = K.S(K.routePt('Peary_Claim_1909', uN));
    K.O('Crew_Marker', Q.p1 + 0.6, t1, { at: [nx - 96 * U, ny + 22 * U], w: 52 });
    K.ring(nx - 96 * U, ny + 22 * U, 52 * U, Q.man, Q.sent + 1.0, { color: '#ffd23a' });
    if (t > Q.sent) K.Q([tx - 60 * U, ty + 110 * U], [nx - 60 * U, ny + 120 * U], Q.sent, t1, { screen: true, color: '#ff5a4a', width: 7, dash: [12, 9], bend: -0.2, dur: 1.4 });
    // bottom: the navigator's tools, then nothing
    K.I('s_Sextant_and_Compass', 300 * U, 1905 * U, 300, Q.p1 + 0.5, Q.sent + 1.2, { slide: -280 });
    name('THE NAVIGATOR', 300, Q.p1 + 0.9, Q.sent + 1.2, { kind: 'blue' });
    bust('s_Robert_Peary', 810, Q.p1 + 0.3, t1, { h: 380, slide: 300 });
    name('PEARY', 810, Q.p1 + 0.6, t1, { flag: PEARY, kind: 'gold' });
    top('SENT BACK BEFORE THE LAST STRETCH', Q.sent + 0.1, Q.after, { kind: 'red', size: 30 });
    const [qx, qy] = K.S(K.routePt('Peary_Claim_1909', 0.86));
    K.O('Route_Uncertainty_Question_Marks', Q.after, t1, { at: [qx + 60 * U, qy + 10 * U], w: 260, nobox: true });
    K.O('Route_Uncertainty_Question_Marks', Q.after + 0.3, t1, { at: [300 * U, 1720 * U], w: 300, nobox: true });
    top('NOBODY LEFT TO CHECK', Q.after + 0.1, t1, { kind: 'white' });
    row2('POSITION: ???', Q.confirm, t1, { kind: 'red', size: 28 });
    K.pulse(px, py, 100 * U, Q.confirm, t1, { color: '#ff7a68' });
  }

  // ---------------------------------------------------------------- problems 2–4 (full frame over the pressure ridges)
  if (t > 734.8 && t < 768) {
    K.full('bg_Arctic_Pressure_Ridges', 735.0, 767.7, { blur: 5, bright: 0.52, push: 0.006, fx: 0.55, fy: 0.75 });
  }
  // 2: no longitude readings
  if (t > 734.8 && t < 742.6) {
    const t1 = 742.4, cx = W / 2, cy = 800 * U;
    top('02 · NO LONGITUDE READINGS', Q.p2 + 0.1, t1, { kind: 'red' });
    K.I('s_Peary_Field_Diary', W / 2, 1390 * U, 330, Q.p2 + 0.2, t1, { slide: -300 });
    K.O('Compass_Rose', Q.longit, t1, { at: [cx, cy], w: 300, rot: (t - Q.longit) * 2.4 + Math.sin(t * 3.1) * 0.8 });
    row2('NO PROOF OF DIRECTION', Q.words, t1, { kind: 'gold', size: 28 });
    if (t > Q.steering - 0.6) { const a = env(t, Q.steering - 0.6, t1, 0.2, 0.4);
      [[-0.95, '#ff5a4a'], [0, '#ffd23a'], [0.95, '#ff5a4a']].forEach(([an, col], i) => { const L = 230 * U, ox = cx + Math.sin(an) * 170 * U, oy = cy - Math.cos(an) * 170 * U;
        const pts = [[ox, oy], [ox + Math.sin(an) * L * 0.5, oy - Math.cos(an) * L * 0.5], [ox + Math.sin(an) * L * 0.95, oy - Math.cos(an) * L * 0.8]];
        K.arrow(pts, clamp((t - Q.steering + 0.6 - i * 0.25) / 0.7), { color: col, width: 8, dash: [12, 9], alpha: a }); }); }
    K.hand('which way was he heading?', 380 * U, 1690 * U, Q.steering + 0.2, t1, { size: 46, color: '#ffe6a8' });
    K.I('s_Robert_Peary', 870 * U, H + 14 * U, 300, Q.longit + 0.4, t1, { slide: 300, pop: false });
  }
  // 3: the speeds — 1×, 2×, 4×
  if (t > 742.3 && t < 755.9) {
    const t3 = 755.7, aC = env(t, Q.p3, t3, 0.3, 0.4), base = 1320 * U, bw = 220 * U;
    top('03 · LOOK AT HIS SPEED', Q.p3 + 0.1, t3, { kind: 'red' });
    if (aC > 0) [[270, 1, Q.p3 + 0.6, 'BEFORE', '#9fd8ee'], [540, 2, Q.doubles, 'FINAL PUSH', '#f0c273'], [810, 4, Q.quad, 'RETURN', '#ff7a68']].forEach(([x, k, tt, lab, col]) => {
      const g = ease(clamp((t - tt) / 0.8)); if (t < tt - 0.05) return; const h = k * 160 * U * g; x *= U;
      ctx.save(); ctx.globalAlpha = aC; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16 * U; K.rr(x - bw / 2, base - h, bw, h, 12 * U); ctx.fillStyle = col; ctx.fill(); ctx.restore();
      K.T(x, base + 40 * U, lab, tt, t3, { kind: 'white', size: 24 }); K.T(x, base - h - 42 * U, `${k}×`, tt + 0.3, t3, { kind: k === 4 ? 'red' : 'gold', size: 34 }); });
    K.hand('after the navigator turns back…', W / 2, 480 * U, Q.navback, Q.doubles, { size: 50, color: '#ffe6a8' });
    row2('NO NAVIGATOR · NO CHECK', Q.navback + 1.6, Q.doubles + 0.4, { kind: 'red', size: 28 });
    // a dog sledge crossing the bottom at the claimed speed: 1× → 2× → 4×
    if (t > Q.p3 + 0.6 && t < Q.broken + 0.4) { const v = (tt) => (tt < Q.doubles ? 1 : tt < Q.quad ? 2 : 4) * 130; let d = 0;
      for (let s = Q.p3 + 0.6; s < t; s += 0.05) d += v(s) * 0.05; const x = ((d + 100) % 1340) - 130;
      K.I('s_Husky_Dog_Team', x * U, 1790 * U, 130, Q.p3 + 0.6, Q.broken + 0.2, { bob: 4, pop: false });
      K.I('s_Loaded_Sledge', (x - 150) * U, 1790 * U, 110, Q.p3 + 0.6, Q.broken + 0.2, { bob: 2, pop: false }); }
    K.O('Pressure_Ridge', Q.broken, t3, { at: [300 * U, 1740 * U], w: 330, nobox: true });
    K.O('Open_Water_Lead', Q.ridges + 0.4, t3, { at: [790 * U, 1730 * U], w: 300 });
    name(meta.cards.Claimed_Speeds || 'BEFORE 1× → FINAL PUSH 2× → RETURN 4×', 540, Q.wayback, Q.broken, { kind: 'gold' });
    name('OVER BROKEN, MOVING ICE', 540, Q.broken + 0.1, t3, { kind: 'red', size: 30 });
  }
  // 4: the diary is blank for 6 and 7 April
  if (t > 755.6 && t < 768) {
    const t1 = 767.7;
    top('04 · TWO BLANK DAYS', Q.p4 + 0.1, t1, { kind: 'red' });
    K.I('s_Peary_Field_Diary', W / 2, 1060 * U, 420, Q.p4, Q.blank, { slide: 300 });
    K.O('Blank_Diary_April_6_7', Q.blank - 0.2, t1, { at: [W / 2, 800 * U], w: 990 });
    K.T(W / 2, 1110 * U, meta.cards.Diary_Blank_Days || '6 APRIL · 7 APRIL', Q.blank + 0.3, t1, { kind: 'gold', size: 32 });
    K.hand('the two most important days of his life', W / 2, 1220 * U, Q.important, Q.note, { size: 42, color: '#ffe6a8' });
    K.O('Diary_Card_Crack', Q.loose, t1, { at: [W / 2, 800 * U], w: 120, nobox: true, reveal: clamp((t - Q.loose) / 0.5) });
    K.T(W / 2, 1220 * U, 'WRITTEN ON LOOSE PAGES', Q.loose, t1, { kind: 'red', size: 30 });
    K.hand('“the pole at last!”', 400 * U, 1660 * U, Q.note + 0.2, t1, { size: 56, color: '#ffd23a' });
    name('SLIPPED IN LATER?', 400, Q.slipped + 0.2, t1, { kind: 'white', size: 30 });
    K.I('s_Robert_Peary', 870 * U, H + 14 * U, 300, Q.p4 + 0.6, t1, { slide: 300, pop: false });
    K.O('Route_Uncertainty_Question_Marks', Q.important + 0.4, Q.note, { at: [380 * U, 1720 * U], w: 280, nobox: true });
  }

  // ---------------------------------------------------------------- 1989: Wally Herbert — probably ~97 km short; NGS still says yes; the argument never ends
  if (t > 767.5 && t < 799) {
    const t1 = 798.6, [px, py] = K.S(POLE), k = K.scale();
    K.O('Pole_Glow', 767.8, t1, { at: [px, py], w: 80, glow: '#ff6060' });
    K.P(POLE, 'NORTH POLE', 767.9, t1, { red: true, up: -52, size: 28 });
    K.RT('Peary_Claim_1909', 768.0, t1, { u: 1, width: 9, glow: t > Q.ngs2 && t < Q.many ? '#ffd23a' : null });
    top(meta.cards.Date_1989 || '1989', Q.y1989 + 0.05, Q.wally, { size: 38 });
    bust('s_Wally_Herbert', 270, Q.wally - 0.3, Q.maybe, { slide: -320 });
    name('WALLY HERBERT', 270, Q.wally, Q.maybe, { flag: UK });
    top('BRITISH POLAR EXPLORER', Q.wally + 0.1, Q.crossed + 0.6, { kind: 'white', flag: UK });
    K.RT('Wally_Herbert_Dog_Teams', Q.crossed, Q.concludes + 0.5, { dur: 1.6, width: 9 });
    top('HE CROSSED THE ARCTIC OCEAN', Q.crossed + 0.6, Q.concludes, { kind: 'blue', size: 32 });
    K.I('s_Peary_Field_Diary', 810 * U, 1905 * U, 260, Q.studies, Q.concludes + 0.2, { slide: 300 });
    name('PEARY’S RECORDS', 810, Q.studies + 0.3, Q.concludes + 0.2, { kind: 'blue' });
    bust('s_Robert_Peary', 850, Q.concludes, t1, { slide: 300 });
    name('PEARY', 850, Q.concludes + 0.3, t1, { flag: PEARY, kind: 'gold' });
    K.stamp('PROBABLY NOT', W / 2, 1150 * U, Q.probably, Q.ngs2, { size: 56 });
    if (t > Q.within) { const r = (97 / 111.2) * 15 * k, a = env(t, Q.within, Q.ngs2 + 1, 0.3, 0.4), u = ease(clamp((t - Q.within) / 0.9));
      ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([12 * U, 9 * U]); ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 5 * U; ctx.shadowColor = '#ff5a4a'; ctx.shadowBlur = 12 * U;
      ctx.beginPath(); ctx.arc(px, py, r, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); ctx.stroke(); ctx.restore(); }
    top(meta.cards.Wally_Herbert_97km || '~97 KM SHORT', Q.within + 0.3, Q.ngs2, { kind: 'red', size: 32 });
    // National Geographic's own study says yes; many disagree; never settled
    top('NATIONAL GEOGRAPHIC’S OWN STUDY', Q.ngs2 + 0.2, Q.made, { kind: 'white', size: 30 });
    row2('IT HAD SPONSORED PEARY', Q.sponsored + 0.2, Q.made, { kind: 'gold', size: 28 });
    K.stamp('“HE MADE IT”', W / 2, 1150 * U, Q.made, Q.many, { size: 56, color: '#7fe0a0' });
    top('MANY EXPERTS DISAGREE', Q.many, Q.argument, { kind: 'red' });
    K.stamp(meta.cards.Claim_Disputed || 'CLAIM DISPUTED', W / 2, 1150 * U, Q.many + 0.3, Q.maybe, { size: 56 });
    K.O('Route_Uncertainty_Question_Marks', Q.many + 0.2, t1, { at: [px + 120 * U, py + 40 * U], w: 240, nobox: true });
    top('THE ARGUMENT NEVER ENDED', Q.argument, t1, { kind: 'red', size: 32 });
    K.pulse(px, py, 130 * U, Q.maybe, t1, { color: '#9fd8ee' });
    K.iceWins(Q.maybe + 1.3, t1, true);
    K.hand('…and maybe the world believed it hadn’t', W / 2, 1080 * U, Q.believed - 0.7, t1, { size: 44, color: '#ffe6a8' });
  }
}
