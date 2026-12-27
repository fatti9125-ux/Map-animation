import * as K from './kit.js';
export async function create(c, W, H) { await K.loadRP(); const g = c.getContext('2d'); K.setZoom(1);
  const P = [['valerian', 'crassus', 'crassusT', 'publius', 'pompey', 'caesar', 'antony', 'augustus'], ['shapur', 'surena', 'pking', 'par1', 'par2', 'par3', 'cata', 'pguard'], ['leg1', 'leg2', 'cent', 'eagle', 'signum', 'plutarch', 'senator', 'arab1']];
  return { duration: 9, sfx: [], render(t) { const n = Math.floor(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#e9d3a4'; g.fillRect(0, 0, W, H);
    if (n < 3) P[n].forEach((w, i) => K.person(g, w, 140 + i * 235, 860, 480, {}));
    if (n === 3) [['shapur', 'stand', 'rein'], ['surena', 'walk', 'point'], ['par1', 'gallop', 'aim'], ['par2', 'gallop', 'loose', 1]].forEach(([w, go, arms, turn], i) => K.mount(g, w, 300 + i * 450, 860, 300, { go, arms, turn, ph: i * 1.3 }));
    if (n === 4) [['cata', 'gallop', 'couch'], ['cata2', 'walk', 'up'], ['cavR', 'gallop', 'charge']].forEach(([w, go, arms], i) => K.mount(g, w, 380 + i * 560, 860, 330, { go, arms, ph: i * 1.3 }));
    if (n === 5) ['@camelp', '@camelp2', '@camel3', '@mule'].forEach((w, i) => K.mount(g, w, 300 + i * 440, 860, 330, { go: i % 2 ? 'walk' : 'stand', ph: i }));
    if (n === 6) [['arab1', 'gallop', 'charge'], ['arab2', 'gallop', 'raise'], ['publius', 'stand', 'rein'], ['antony', 'walk', 'point']].forEach(([w, go, arms], i) => K.mount(g, w, 300 + i * 440, 860, 300, { go, arms, ph: i * 1.7 }));
  } }; }
