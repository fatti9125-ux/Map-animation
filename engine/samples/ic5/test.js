import * as K from './kit2d.js'; import * as S from './sets2d.js'; import { flag } from '../ironcurtain_map.js';
export async function create(c, W, H) { await K.loadCast(); S.setFlag(flag); const g = c.getContext('2d'); const L = ['street', 'street:night', 'field', 'road', 'hall', 'press', 'office', 'cells', 'station', 'room', 'strip', 'mesh'];
  return { duration: L.length, sfx: [], render(t) { const [n, a] = L[Math.floor(t)].split(':'); g.setTransform(1, 0, 0, 1, 0, 0); K.put(g, S.set(n, ...(a ? [a] : [])));
    if (n === 'street') { S.wireCoil(g, [900, 1010], [955, 640], 150, 24); K.people(g, [['vopoG', 1250, 900, 420, { f: -1, p: K.pose.rifle() }], ['schumann', 1080, 860, 420, { f: -1 }], ['woman1w', 640, 900, 400, { face: 'sad0' }], ['man1', 430, 930, 420, {}], ['boyw', 250, 930, 300, { face: 'oh' }]]); S.flagPole(g, 'gdr', 1500, 780, 420, t); }
    if (n === 'road') { K.people(g, [['eman', 700, 900, 400, { f: -1, p: K.pose.carry() }], ['ewoman', 900, 910, 390, { f: -1 }], ['echild', 1040, 920, 280, { f: -1 }]]); const h = K.handAt(700, 900, 400, -1); S.suitcase(g, h[0], h[1], 90); }
    if (n === 'strip') { S.meshFence(g, -160, 2080, 330, 130); S.wireFence(g, -160, 2080, 850, 150); S.jeep(g, 900, 760, 60); S.dog(g, 500, 600, 90, 1, 1); S.minePost(g, 300, 480, 40); S.mine(g, 600, 470, 40); S.tower(g, 1600, 520, 380); }
    if (n === 'mesh') { S.meshFence(g, -160, 2080, 900, 640, { dev: 1 }); K.person(g, 'eman', 960, 990, 360, { face: 'dots' }); }
    if (n === 'field') { S.truck(g, 700, 900, 90); S.blockWall(g, 1000, 2080, 950, 300, .7); }
    if (n === 'station') { S.train(g, 200, 744, 70, 2); K.put(g, S.set('stationF')); K.person(g, 'youngm', 900, 960, 400, { f: -1 }); }
    if (n === 'office') { S.desk(g, 760, 930, 640, 230); K.person(g, 'minister', 760, 760, 420, {}); K.person(g, 'colonel', 1300, 950, 440, { f: -1 }); }
    if (n === 'hall') { K.person(g, 'churchill', 1500, 800, 430, { f: -1 }); }
    if (n === 'press') { K.person(g, 'official', 1000, 800, 430, { f: -1 }); }
  } }; }
