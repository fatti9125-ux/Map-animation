// Turns the tables in cast.js into people. You rarely need to edit this file.
//   CAST.actor(key)        one jointed person, with a mouth that can open
//   CAST.rider(key)        the same person on a horse
//   CAST.crowd(set, kind)  many people in one draw call. kind = army name + action, e.g. 'guardsHold', 'raidersRun'; add a mood after a colon: 'folkStand:shock' (moods: engine/faces.js)
(() => {
const { human, rider, crowd, pose } = PUP, bare = d => ({ ...d, itemF: undefined, itemB: undefined });
const seed = s => { let n = 0; for (const ch of s) n = (n * 31 + ch.charCodeAt(0)) % 9973; return n; };
// action: [pose over one cycle (p = 0..2 PI), what to change in the costume, does the figure travel?]
const ACT = {
  Hold: [p => pose.hold(p)], Stand: [p => pose.stand(0, { torso: .04 + .025 * Math.sin(p), head: .06 * Math.sin(p + 1), armF: -.3 + .06 * Math.sin(p), foreF: -.8, armB: -.25, foreB: -.75, itemF: 1.05 })],
  Fight: [p => pose.stab(p)], Chop: [p => pose.chop(p)], Throw: [p => pose.lob(p)], Shoot: [p => pose.shoot(p), d => ({ ...d, itemF: undefined, itemB: 'bow' })],
  Work: [p => pose.dig(p), d => ({ ...d, itemF: 'pick', itemB: undefined })], Cheer: [p => pose.cheer(p), bare], Plead: [p => pose.plead(p), bare], Mourn: [p => pose.mourn(p), bare],
  Walk: [p => pose.walk(p, { torso: .1, head: .1, armF: -.35, foreF: -.8, armB: -.3, foreB: -.7, itemF: 1.05 }), 0, 1], March: [p => pose.walk(p, { armF: -.6, foreF: -1.05, itemF: 1.62, armB: -.5, foreB: -.9, itemB: 1.4 }), 0, 1],
  Run: [p => pose.run(p), 0, 1], Carry: [p => pose.carry(p), (d, i) => ({ ...d, itemF: i % 2 ? 'basket' : 'bundle', itemB: undefined }), 1],
  Fallen: [pose.lying, bare, 0, { cw: 480, ch: 250, tall: 560, lie: 1 }],
  Mounted: [p => ({ ...pose.mount(0), neck: .08 + .05 * Math.sin(p), head: .25 + .08 * Math.sin(p + 1), tail: .12 * Math.sin(p) }), 0, 0, 0, 1], Trot: [p => pose.trot(p), 0, 1, 0, 1], Gallop: [p => pose.gallop(p), 0, 1, 0, 1] };
const NAMES = Object.keys(ACT), HORSES = [{ col: '#7a4a2c' }, { col: '#4a3228', mane: '#1a1214' }, { col: '#b98a5a', mane: '#e8d8b8' }, { col: '#d9d0c4', mane: '#9a9088' }, { col: '#8f5a30', blaze: 1 }];
const look = k => { if (typeof k === 'object') return k; const d = CAST.people[k]; if (!d) throw new Error(`cast.js has nobody called "${k}". People: ${Object.keys(CAST.people).join(', ')}`); return d; };
const made = {};
function split(kind0) { const [kind, mood] = kind0.split(':'), a = NAMES.find(n => kind.endsWith(n)), army = a && kind.slice(0, -a.length); if (!a || !CAST.armies[army]) throw new Error(`no crowd "${kind}". A crowd is an army (${Object.keys(CAST.armies).join(', ')}) + an action (${NAMES.join(', ')})`); if (mood && !PUP.MOOD[mood]) throw new Error(`no mood "${mood}". There are: ${Object.keys(PUP.MOOD).join(', ')}`); return [army, a, mood && PUP.MOOD[mood]]; }
Object.assign(CAST, {
  actor: k => human({ ...look(k), mouth: 1 }, 1000 + seed(k)),
  rider: k => rider(look(k).horse || HORSES[seed(k) % 5], { ...look(k), mouth: 1 }, 700 + seed(k) % 5 * 37),
  moves: kind => !!ACT[split(kind)[1]][2],
  crowd(S, kind, n) {
    const [army, a, mood] = split(kind), [ps0, dress, , size, horse] = ACT[a], ps = mood ? (p, b) => ({ ...ps0(p, b), ph: Math.round(p / (Math.PI / 4)) % 4 }) : ps0, ks = CAST.armies[army];
    const defs = made[kind] = made[kind] || Array.from({ length: Math.max(3, Math.min(6, ks.length)) }, (_, i) => { let d = look(ks[i % ks.length]); if (dress) d = dress(d, i); if (mood) d = { ...d, face: mood[i % mood.length] }; return horse ? rider(d.horse || HORSES[i % 5], d, 700 + seed(army) + i * 37) : human(d, 100 + seed(army) + i * 40); });
    const m = crowd(defs, n, { ...(size || {}), pose: ps, key: kind }); m.visible = false; S.add(m); return m;
  } });
})();
