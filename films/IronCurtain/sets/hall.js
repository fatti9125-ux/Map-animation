// SET 'hall': a college hall (Fulton, Missouri, 1946) or, with S.set('press'), a press room (East Berlin, 1989).
// Stage x 2 to 11, z -6.5 to 2, top at S.STAGE (0.9). The speaker stands on the stage at about (4.6, -1) facing -x.
// The audience stands on the floor at x -14 to 1, z -5 to 3, facing +x. Back wall at z = -7 with tall windows.
// S.set('fulton'): lectern, US and UK flags. S.set('press'): long table with microphones, GDR flags.
(() => {
const { T, PI, box, solid, sunRig } = E, { M, mesh, pole, banner, f } = KIT;
SETS.hall = function hallSet() {
  const S = new T.Scene(); S.background = new T.Color('#2a2026'); S.STAGE = .9;
  S.L = sunRig(S, { sun: '#fff0d4', si: 2.2, sky: '#c8c0d8', gnd: '#8a6a4a', hi: 1.15, pos: [-6, 14, 10], tgt: [0, 1, -1], ext: 16, size: 1536 });
  S.Y = (x, z) => (x >= 2 && x <= 11 && z >= -6.5 && z <= 2) ? S.STAGE : 0; S.ground = S.Y;
  const fl = mesh(new T.PlaneGeometry(60, 30).rotateX(-PI / 2).toNonIndexed(), M.wood, false); S.add(fl);
  const wall = [box(-30, 0, -7.4, 30, 10, -7)], win = [], pil = [];
  for (let x = -24; x <= 24; x += 6) { win.push(box(x - 1.1, 2.6, -7.05, x + 1.1, 8.2, -6.95)); pil.push(box(x + 2.5, 0, -7.1, x + 3.5, 10, -6.7)); }
  S.add(solid(wall, 4, M.pale), solid(win, 2, f('#c9dbe8')), solid(pil, 3, M.stone), solid([box(-30, 0, -7.05, 30, 1.1, -6.9)], 2, M.wood));
  S.add(solid([box(2, 0, -6.5, 11, S.STAGE, 2), box(1.9, S.STAGE - .1, -6.6, 11.1, S.STAGE + .04, 2.1)], 2, M.wood));
  S.add(solid([box(-.2, 0, -.6, 2, .45, .6), box(.6, .45, -.6, 2, .9, .6)], 1.5, M.wood));   // steps up to the stage
  S.fulton = new T.Group(); S.fulton.add(solid([box(3.2, S.STAGE, -1.5, 3.9, S.STAGE + 1.15, -.5), box(3.0, S.STAGE + 1.1, -1.6, 3.95, S.STAGE + 1.25, -.4)], 1.2, M.wood));
  S.flagUS = banner('#b8262c', 'us', 3.6); S.flagUK = banner('#243c7a', 'uk', 3.6); S.flagUS.position.set(8.6, S.STAGE, -5.6); S.flagUK.position.set(5.2, S.STAGE, -5.9); S.fulton.add(S.flagUS, S.flagUK); S.add(S.fulton);
  S.press = new T.Group(); const tb = [box(3.0, S.STAGE + .72, -4.2, 3.9, S.STAGE + .8, 1.4)]; for (const z of [-4, 1.2]) for (const x of [3.1, 3.8]) tb.push(box(x - .04, S.STAGE, z - .04, x + .04, S.STAGE + .72, z + .04));
  S.press.add(solid(tb, 1.4, M.wood), solid([box(3.0, S.STAGE, -4.2, 3.08, S.STAGE + .72, 1.4)], 1.4, f('#5a3a3a')));
  const mic = []; for (const [z, a] of [[-.9, .3], [-.5, -.2], [-.1, .4], [.3, -.3], [-1.3, .1]]) mic.push(pole([3.5, S.STAGE + .8, z], [3.2 - .1 * a, S.STAGE + 1.12, z + .08 * a], .03), box(3.08 - .1 * a, S.STAGE + 1.08, z - .05 + .08 * a, 3.24 - .1 * a, S.STAGE + 1.2, z + .05 + .08 * a));
  S.press.add(solid(mic, 1, f('#2f2d38'))); S.gdr1 = banner('#c0282d', 'gdr', 3.6); S.gdr1.position.set(7.4, S.STAGE, -5.8); S.press.add(S.gdr1); S.add(S.press);
  S.lamp = new T.PointLight('#ffe2b0', 22, 22, 1.3); S.lamp.position.set(3, 6, 3); S.add(S.lamp);
  S.set = k => { S.fulton.visible = k !== 'press'; S.press.visible = k === 'press'; };
  S.reset = () => S.set('fulton');
  S.o = { ink: 1.3, hatch: .3, vig: .45 };
  return S; };
})();
