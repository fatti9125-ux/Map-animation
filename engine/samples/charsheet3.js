import { sprite, contactShadow } from '../src/core.js';
import { buildKit, stickArms, mapFace } from '../src/characters.js';
export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const kit = await buildKit();
  return { duration: 1, sfx: [], render() {
    ctx.fillStyle = '#6f979e'; ctx.fillRect(0, 0, W, H);
    ['soldier', 'officer', 'sci', 'woman', 'womanSick', 'doctor', 'v0', 'v1'].forEach((k, i) => {
      const x = 120 + i * 235, y = 470, h = 360; contactShadow(ctx, x, y, 170); sprite(ctx, kit[k], x, y, h, { shadow: false }); stickArms(ctx, x, y, h, { right: i === 1 ? 'wave' : 'rest', t: 0.3 });
    });
    ['loco', 'wagon', 'canister', 'lab', 'house', 'spysat'].forEach((k, i) => sprite(ctx, kit[k], 140 + i * 290, 720, 150, { anchor: 'center' }));
    ['neutral', 'angry', 'furious', 'worried', 'shock', 'happy', 'sly', 'sad'].forEach((m, i) => {
      ctx.fillStyle = ['#c8283a', '#4a5d8f', '#d9822b', '#2fbf72'][i % 4]; ctx.beginPath(); ctx.roundRect(40 + i * 235, 860, 200, 200, 30); ctx.fill();
      mapFace(ctx, 140 + i * 235, 935, 140, { mood: m, look: [0.4, 0.2], sweat: m === 'worried' });
    });
  } };
}
