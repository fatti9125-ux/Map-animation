// North Pole 10:01–11:14 — Andrée's balloon from Svalbard (attempt 8): down on the ice, vanished for 33 years, the 1930 camp on
// Kvitøya and the 93 saved photos; the record a few hundred km from the pole; two claims coming; the Duke of the Abruzzi and
// Cagni's 86°34′ (attempt 9), the last record nobody argues about.
import { clamp, lerp, ease, env } from '../../src/atlas.js';

export const T0 = 600.5, T1 = 676.0;
export const IMG = ['bg_Arctic_Pressure_Ridges.jpg', 'i_Andree_3_Team.png', 'i_Route_Uncertainty_Question_Marks.png', 'i_Lost_Party_Marker.png', 'i_Ice_Crack.png',
  'i_Fog_Snow_Wind_Layer.png', 'i_Pole_Glow.png',
  's_Ornen_Balloon.png', 's_Andree_Last_Camp.png', 's_Andree_Camera.png', 's_Recovered_Negatives.png', 's_Stella_Polare.png', 's_Husky_Dog_Team.png', 's_Loaded_Sledge.png',
  's_Salomon_Andree.png', 's_Umberto_Cagni.png',
  'c_Salomon_Andree_Card.jpg', 'c_Knut_Fraenkel_Card.jpg', 'c_Nils_Strindberg_Card.jpg', 'c_Frederick_Cook_Card.jpg', 'c_Robert_Peary_Card.jpg',
  'c_Duke_of_the_Abruzzi_Card.jpg', 'c_Umberto_Cagni_Card.jpg',
  'f_Sweden_Country_Identifier.png', 'f_Sweden_Andree_Union_Mark_Illustrative.png', 'f_Italy_Plain_Country_Identifier.png', 'f_Italy_Kingdom_Merchant_Cagni_1900.png',
  'f_Italian_Flag_Drop.png', 'f_United_States_45_Stars_Cook_Claim.png', 'f_United_States_46_Stars_Peary_1909.png'];

let Q = {};
export function setup(K) {
  const c = (p, a) => K.cue(p, a);
  Q = {
    next: c('The next year, a Swedish engineer', 601.4), andree: c('named Salomon', 603.4), fly: c('tries to fly over the problem', 604.7), july97: c('In July 1897', 606.6),
    two: c('he and two companions', 607.7), off: c('take off from Svalbard', 608.9), hydrogen: c('in a hydrogen balloon', 610.5), plan: c('The plan is to float over the ice', 612.5),
    straight: c('straight to the pole', 614.2), after: c('After two days and three', 615.8), down: c('it comes down on the ice', 618.2), walking: c('The three men start walking', 619.6),
    disappear: c('then they disappear', 621.4), y33: c('For 33 years, nobody knows', 622.5), y1930: c('In 1930, their last camp', 626.1), island: c('on a small Arctic island', 628.5),
    bodies: c('with their bodies', 629.9), diaries: c('their diaries', 630.9), film: c('and their camera film', 631.6), frames: c('Out of 240 frames', 633.1),
    photos: c('93 photos are saved', 634.9), pictures: c('pictures from men who died', 636.9), bynow: c('By now, the record is just', 640.4), hundred: c('a few hundred kilometers', 642.4),
    within: c('Within 12 years', 644.4), claim: c('two men will claim', 645.4), onefam: c('One of them will become', 648.0), lied: c('and he may have lied', 651.7),
    y1900: c('In 1900, an Italian expedition', 653.9), duke: c('the Duke of the Abruzzi', 655.9), fjl: c('sends a team north from Franz Josef', 657.4), leader: c('Its leader on the ice', 660.5),
    cagni: c('Umberto', 661.9), reaches: c('reaches 86 degrees 34', 663.4), beats: c("He beats Nansen's record", 666.1), km35: c('by about 35 kilometers', 667.4),
    longt: c('for a long time', 669.2), last: c('the last record that nobody', 670.9),
  };
  const W_ = (t0, t1, start, moves = [], o = {}) => ({ map: 'W', wcam: true, t0, t1, start, moves, fi: 0.5, ...o });
  const mv = (t, x, y, w, d = 1.2) => K.mv(t, x, y, w, d);
  return {
    stages: [
      W_(Q.next - 0.1, Q.bodies - 0.1, [1060, 480, 1000], [mv(Q.off, 1075, 470, 560, 1.3), mv(Q.plan, 1020, 450, 760), mv(Q.after, 1075, 455, 460), mv(Q.y33, 1060, 450, 900, 1.0),
        mv(Q.y1930, 1090, 450, 420, 1.2)]),
      { map: null, t0: Q.bodies - 0.1, t1: Q.bynow - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.bynow - 0.1, Q.within - 0.1, [990, 430, 1000], [mv(Q.hundred, 975, 410, 620, 1.2)]),
      { map: null, t0: Q.within - 0.1, t1: Q.y1900 - 0.1, start: [960, 540, 1920], fi: 0.45, fill: '#081420' },
      W_(Q.y1900 - 0.1, T1, [1080, 430, 900], [mv(Q.fjl, 1085, 400, 460, 1.2), mv(Q.leader, 1050, 395, 520), mv(Q.beats, 1040, 390, 700, 1.0), mv(Q.last, 1020, 420, 1100, 1.3)]),
    ],
    barShow: [[Q.bynow - 0.3, Q.within - 0.2], [Q.reaches - 0.5, 674.0]],
    barSteps: [[Q.reaches + 0.4, 86 + 34 / 60, '1900', '#ba4352', 'CAGNI']],
    sfx: [[Q.next, 'slide'], [Q.andree, 'slide'], [Q.fly, 'rise'], [Q.july97, 'ding'], [Q.two, 'slide'], [Q.off, 'data/northpole/sfx/Map_Whoosh.wav', 0.5], [Q.hydrogen, 'pop'],
      [Q.plan, 'draw'], [Q.straight, 'pop'], [Q.after, 'type'], [Q.down, 'drop'], [Q.down + 0.2, 'data/northpole/sfx/Ice_Crack.wav', 0.6], [Q.walking, 'draw'], [Q.disappear, 'rumble'],
      [Q.y33, 'type'], [Q.y1930, 'ding'], [Q.island, 'pop'], [Q.bodies, 'pop'], [Q.diaries, 'pop'], [Q.film, 'pop'], [Q.frames, 'patter'], [Q.photos, 'rise'], [Q.pictures, 'pop'],
      [Q.bynow, 'data/northpole/sfx/Map_Whoosh.wav', 0.6], [Q.hundred, 'draw'], [Q.within, 'ding'], [Q.claim, 'slide'], [Q.claim + 0.5, 'slide'], [Q.lied, 'stamp'],
      [Q.y1900, 'ding'], [Q.duke, 'slide'], [Q.fjl, 'pop'], [Q.leader, 'slide'], [Q.cagni + 0.3, 'draw'], [Q.reaches + 0.4, 'rise'], [Q.beats, 'pop'], [Q.km35, 'draw'], [Q.last, 'ding']],
    shakes: [[Q.down, Q.down + 0.6, 5]],
  };
}

export function draw(K, t) {
  const { U, W, H, ctx, C } = K;
  const SE = 'f_Sweden_Andree_Union_Mark_Illustrative', IT = 'f_Italy_Kingdom_Merchant_Cagni_1900';
  const fog = (t0, t1, k = 0.5, sp = 70) => { const img = K.im.i_Fog_Snow_Wind_Layer; const a = env(t, t0, t1, 0.5, 0.4) * k; if (!img || a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const x = -((t * sp * U) % W); ctx.drawImage(img, x, 0, W, H); ctx.drawImage(img, x + W, 0, W, H); ctx.restore(); };

  // ---------------------------------------------------------------- 1897: Andrée's balloon from Svalbard — attempt 8
  if (t < Q.bodies + 0.3) {
    const t1 = Q.bodies - 0.1, tA = Q.y33 - 0.1, u = clamp((t - Q.plan - 0.3) / (Q.down - Q.plan - 0.3));
    K.attempt(8, Q.next + 0.2, tA);
    K.T(W / 2, H - 90 * U, 'A SWEDISH ENGINEER', Q.next + 0.2, Q.fly, { kind: 'white', size: 30, flag: 'f_Sweden_Country_Identifier' });
    K.portrait('Salomon_Andree', Q.andree, tA, { y: 140, w: 210 });
    K.T(W / 2, H - 90 * U, 'FLY OVER THE PROBLEM', Q.fly, Q.july97 + 0.4, { kind: 'gold', size: 30 });
    K.date('Date_11_JULY_1897', Q.july97, Q.after);
    K.portrait('Knut_Fraenkel', Q.two, tA, { y: 140, w: 210, x: 270 });
    K.portrait('Nils_Strindberg', Q.two + 0.4, tA, { y: 140, w: 210, x: 496 });
    K.P('Danes Island', 'SVALBARD', Q.off, tA, { up: 50 });
    K.flag(SE, ...K.S(K.pin('Danes Island')).map((v, i) => v + (i ? -150 : 90) * U), 32, Q.off + 0.2, Q.plan);
    K.card('Ornen_The_Eagle', W / 2, H - 90 * U, Q.hydrogen - 0.2, Q.plan + 0.4, { kind: 'white', size: 28, flag: SE });
    // float straight to the pole: the plan (dashed) vs what happened
    K.P([960, 400], 'NORTH POLE', Q.plan + 0.9, Q.after, { red: true, side: 'left', up: 40 });
    K.Q(K.pin('Danes Island'), [960, 400], Q.plan + 0.2, Q.after, { color: '#ffd23a', dash: [16, 10], width: 7, bend: -0.12, dur: 1.0 });
    K.T(W / 2, H - 90 * U, 'FLOAT OVER THE ICE · STRAIGHT TO THE POLE', Q.plan + 0.5, Q.after, { kind: 'gold', size: 28 });
    K.RT('Andree_Balloon_Flight', Q.plan + 0.3, tA, { u, width: 9 });
    const [bx, by] = K.S(K.routePt('Andree_Balloon_Flight', u)), lift = (1 - clamp((t - Q.down) / 1.2)) * 50 * U;
    K.I('s_Ornen_Balloon', bx, by - lift + 10 * U, 160, Q.hydrogen, Q.walking + 0.3, { bob: 4, fo: 0.4 });
    K.card('Balloon_Time', W / 2, H - 90 * U, Q.after + 0.2, Q.down, { kind: 'gold', size: 30 });
    K.O('Ice_Crack', Q.down, Q.walking + 0.5, { at: [bx, by + 10 * U], w: 300, pop: false, reveal: clamp((t - Q.down) / 0.5), alpha: 0.85 });
    K.stamp('DOWN ON THE ICE', bx + 280 * U, by - 120 * U, Q.down + 0.1, Q.walking + 0.3, { size: 40 });
    // walking … gone
    const uw = clamp((t - Q.walking - 0.2) / (Q.y33 - Q.walking - 0.2));
    K.RT('Andree_Final_Camp', Q.walking + 0.2, tA, { u: uw, width: 8, dash: [12, 10] });
    const [wx, wy] = K.S(K.routePt('Andree_Final_Camp', uw)), fade = 1 - clamp((t - Q.disappear - 0.2) / 0.8);
    K.O('Andree_3_Team', Q.walking, tA, { at: [wx, wy + 4 * U], w: 90, alpha: fade });
    K.O('Route_Uncertainty_Question_Marks', Q.disappear, tA, { at: [wx, wy - 40 * U], w: 260, nobox: true });
    K.O('Lost_Party_Marker', Q.disappear + 0.3, tA, { at: [wx + 120 * U, wy - 50 * U], w: 70 });
    K.T(W / 2, H - 90 * U, 'THE THREE START WALKING', Q.walking + 0.1, Q.disappear, { kind: 'white', size: 28 });
    K.T(W / 2, H - 90 * U, '…THEN THEY DISAPPEAR', Q.disappear + 0.1, Q.y33, { kind: 'red', size: 30 });
    // 33 years of silence: 1897 → 1930
    const aY = env(t, Q.y33, Q.y1930, 0.3, 0.4); K.dim(aY * 0.5);
    if (aY > 0) { const yr = Math.round(lerp(1897, 1930, ease(clamp((t - Q.y33 - 0.2) / 2.6)))); K.big(String(yr), 520, Q.y33, Q.y1930, { size: 120, color: '#ffd23a' }); }
    K.T(W / 2, 380 * U, '33 YEARS · NOBODY KNOWS WHAT HAPPENED', Q.y33 + 0.2, Q.y1930, { kind: 'white', size: 30 });
    // 1930: the last camp on Kvitøya
    const [kx, ky] = K.S(K.pin('Kvitoya'));
    K.date('Date_1930', Q.y1930, t1);
    K.P('Kvitoya', 'KVITØYA', Q.island - 0.3, t1, { up: 50 });
    K.I('s_Andree_Last_Camp', kx - 150 * U, ky + 40 * U, 150, Q.y1930 + 0.4, t1, {});
    K.T(W / 2, H - 90 * U, 'THEIR LAST CAMP · A SMALL ARCTIC ISLAND', Q.y1930 + 0.6, t1, { kind: 'gold', size: 28 });
  }
  // ---------------------------------------------------------------- bodies · diaries · film → 240 frames, 93 photos saved
  if (t > Q.bodies - 0.4 && t < Q.bynow + 0.3) {
    const t1 = Q.bynow - 0.1, t2 = Q.frames - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.bodies - 0.1, t1, { blur: 16, bright: 0.3 });
    fog(Q.bodies, t1, 0.35, 40);
    K.I('s_Andree_Last_Camp', W * 0.22, H - 120 * U, 380, Q.bodies - 0.1, t2, { fo: 0.3 });
    K.T(W * 0.22, 220 * U, 'THEIR BODIES', Q.bodies + 0.1, t2, { kind: 'white', size: 28 });
    K.portrait('Salomon_Andree', Q.diaries - 0.2, t2, { x: 0.5 * W / U - 110, y: 300, w: 220 });
    K.T(W * 0.5, 220 * U, 'THEIR DIARIES', Q.diaries, t2, { kind: 'white', size: 28 });
    K.I('s_Andree_Camera', W * 0.78, H - 120 * U, 380, Q.film, t2, { fo: 0.3 });
    K.T(W * 0.78, 220 * U, 'THEIR CAMERA FILM', Q.film + 0.1, t2, { kind: 'gold', size: 28 });
    // 240 frames, 93 saved
    const a = env(t, Q.frames, t1, 0.3, 0.4);
    if (a > 0) { const cols = 20, rows = 12, cw = 44 * U, ch = 30 * U, gap = 8 * U, x0 = W * 0.36 - (cols * (cw + gap)) / 2, y0 = 260 * U;
      const lit = clamp((t - Q.photos) / 1.6);
      ctx.save(); ctx.globalAlpha = a;
      for (let i = 0; i < cols * rows; i++) { const r = Math.floor(i / cols), cc = i % cols, x = x0 + cc * (cw + gap), y = y0 + r * (ch + gap);
        const shown = clamp((t - Q.frames - i * 0.006) / 0.2); if (shown <= 0) continue;
        const saved = ((i * 37 + 11) % 240) < 93, on = saved && ((i * 37 + 11) % 240) / 93 < lit;
        ctx.globalAlpha = a * shown; ctx.fillStyle = on ? '#f0c273' : 'rgba(70,90,110,0.85)'; K.rr(x, y, cw, ch, 4 * U); ctx.fill();
        if (on) { ctx.strokeStyle = '#fff6d8'; ctx.lineWidth = 1.5 * U; ctx.stroke(); } }
      ctx.restore(); }
    K.T(W * 0.36, 180 * U, '240 FRAMES', Q.frames + 0.1, Q.photos, { kind: 'white', size: 30 });
    K.card('Recovered_Photos', W * 0.36, 180 * U, Q.photos, t1, { kind: 'gold', size: 30 });
    K.I('s_Recovered_Negatives', W * 0.83, H - 110 * U, 400, Q.frames + 0.2, t1, {});
    K.hand('pictures from men who died 33 years earlier', W * 0.4, H - 130 * U, Q.pictures, t1, { size: 42, color: '#ffe6a8' });
  }
  // ---------------------------------------------------------------- the record: a few hundred km from the pole
  if (t > Q.bynow - 0.4 && t < Q.within + 0.3) {
    const t1 = Q.within - 0.1, [px, py] = K.S([960, 400]), k = K.scale(), r = (90 - (86 + 14 / 60)) * 15 * k;
    K.RT('Nansen_and_Johansen_North', Q.bynow, t1, { u: 1, width: 8 });
    K.O('Pole_Glow', Q.bynow, t1, { at: [px, py], w: 80, glow: '#ff6060' });
    K.P([960, 400], 'NORTH POLE', Q.bynow + 0.2, t1, { red: true, side: 'left', up: -50 });
    if (t > Q.hundred) { const a = env(t, Q.hundred, t1, 0.3, 0.4), u = ease(clamp((t - Q.hundred) / 0.9)); ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([12 * U, 9 * U]);
      ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 4 * U; ctx.beginPath(); ctx.arc(px, py, r, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); ctx.stroke(); ctx.restore(); }
    K.T(W * 0.42, H - 90 * U, 'THE RECORD · ~420 km FROM THE POLE', Q.hundred + 0.2, t1, { kind: 'gold', size: 30 });
  }
  // ---------------------------------------------------------------- two men will claim the pole; one may have lied
  if (t > Q.within - 0.4 && t < Q.y1900 + 0.3) {
    const t1 = Q.y1900 - 0.1;
    K.full('bg_Arctic_Pressure_Ridges', Q.within - 0.1, t1, { blur: 14, bright: 0.3, fx: 0.7 });
    K.T(W / 2, 110 * U, 'WITHIN 12 YEARS', Q.within, t1, { kind: 'gold', size: 34 });
    K.portrait('Frederick_Cook', Q.claim, t1, { x: W * 0.3 / U - 150, y: 220, w: 300 });
    K.portrait('Robert_Peary', Q.claim + 0.5, t1, { x: W * 0.7 / U - 150, y: 220, w: 300 });
    K.flag('f_United_States_45_Stars_Cook_Claim', W * 0.3, 640 * U, 40, Q.claim + 0.2, t1);
    K.flag('f_United_States_46_Stars_Peary_1909', W * 0.7, 640 * U, 40, Q.claim + 0.7, t1);
    K.T(W / 2, H - 160 * U, 'TWO MEN WILL CLAIM THE POLE', Q.claim + 0.4, Q.onefam + 0.2, { kind: 'white', size: 30 });
    K.big('?', 480, Q.claim + 0.8, t1, { size: 150, color: '#ffd23a', serif: false });
    K.pulse(W / 2, 480 * U, 120 * U, Q.onefam + 1.0, Q.lied, { color: '#ffd23a' });
    K.hand('who got there first?', W / 2, 700 * U, Q.onefam + 1.4, t1, { size: 44, color: '#ffe6a8' });
    K.T(W / 2, H - 160 * U, 'ONE BECOMES FAMOUS', Q.onefam + 0.3, Q.lied, { kind: 'gold', size: 30 });
    K.stamp('HE MAY HAVE LIED', W / 2, H - 160 * U, Q.lied, t1, { size: 46 });
  }
  // ---------------------------------------------------------------- 1900: the Duke of the Abruzzi, Cagni's 86°34′ (attempt 9)
  if (t > Q.y1900 - 0.4) {
    const t1 = 673.9, u = clamp((t - Q.cagni - 0.3) / (Q.reaches + 0.3 - Q.cagni - 0.3)), [sx, sy] = K.S(K.routePt('Cagni_Record', 0));
    K.attempt(9, Q.y1900 + 0.2, t1);
    K.T(W / 2, 64 * U, '1900', Q.y1900, Q.reaches, { kind: 'gold', size: 34 });
    K.T(W / 2, H - 90 * U, 'AN ITALIAN EXPEDITION', Q.y1900 + 0.4, Q.fjl, { kind: 'white', size: 30, flag: 'f_Italy_Plain_Country_Identifier' });
    K.portrait('Duke_of_the_Abruzzi', Q.duke, t1, { y: 140, w: 220 });
    K.I('s_Stella_Polare', sx + 70 * U, sy + 80 * U, 120, Q.duke + 0.4, t1, { bob: 2 });
    K.flag(IT, sx + 150 * U, sy - 10 * U, 30, Q.duke + 0.6, t1);
    K.P('Franz Josef Land', 'FRANZ JOSEF LAND', Q.fjl, Q.beats, { up: 70 });
    K.T(W / 2, H - 90 * U, 'A TEAM SENT NORTH ON THE ICE', Q.fjl + 0.4, Q.leader, { kind: 'blue', size: 28 });
    K.portrait('Umberto_Cagni', Q.leader + 0.4, t1, { y: 140, w: 220, x: 290 });
    K.RT('Cagni_Record', Q.cagni + 0.3, t1, { u, width: 9 });
    const [cx, cy] = K.S(K.routePt('Cagni_Record', u));
    K.I('s_Husky_Dog_Team', cx + 50 * U, cy + 30 * U, 66, Q.cagni + 0.3, t1, { bob: 1 });
    K.T(W / 2, H - 90 * U, 'UMBERTO CAGNI · LEADER ON THE ICE', Q.cagni, Q.reaches, { kind: 'white', size: 28, flag: IT });
    K.date('Date_25_APRIL_1900', Q.reaches, t1);
    K.G('f_Italian_Flag_Drop', cx, cy - 70 * U, 60, Q.reaches + 0.3, t1, {});
    K.T(W / 2, H - 90 * U, '86°34′N · A NEW RECORD', Q.reaches + 0.4, Q.beats, { kind: 'gold', size: 30 });
    // vs Nansen's 86°14′
    K.RT('Nansen_and_Johansen_North', Q.beats, t1, { u: 1, width: 7, alpha: 0.75 });
    K.card('Cagni_Margin', W / 2, H - 90 * U, Q.km35, Q.last, { kind: 'gold', size: 30 });
    K.T(W / 2, H - 90 * U, 'THE LAST RECORD NOBODY ARGUES ABOUT', Q.last, t1, { kind: 'gold', size: 32 });
  }
}
