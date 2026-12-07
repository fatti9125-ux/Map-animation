import { contactShadow, sprite } from '../src/core.js';
import { buildKitV3, rodArms } from '../src/characters.js';
export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const k = await buildKitV3();
  const bg = await new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.src = '../data/plates/room.jpg'; });
  return { duration: 1, sfx: [], render() {
    ctx.drawImage(bg, 0, 0, W, H);
    ['soldier_neutral', 'scientist_neutral', 'worker_neutral', 'woman_worried', 'doctor_neutral', 'general_smile', 'villagerW_smile', 'hazmat_neutral'].forEach((n, i) => {
      const x = 130 + i * 235, y = H * 0.93, h = 520;
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.filter = 'blur(6px)'; ctx.beginPath(); ctx.ellipse(x, y, 90, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      sprite(ctx, k[n], x, y, h, { shadow: false });
      rodArms(ctx, x, y, h, { right: i === 1 ? 'out' : i === 5 ? 'up' : 'rest' });
    });
  } };
}
