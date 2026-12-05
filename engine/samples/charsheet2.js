import { sprite, contactShadow } from '../src/core.js';
import { buildKit, stickArms, pegPt, shovel } from '../src/characters.js';
export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const kit = await buildKit();
  return { duration: 1, sfx: [], render() {
    ctx.fillStyle = '#cdb88f'; ctx.fillRect(0, 0, W, H);
    const big = [['fr', 'rest'], ['frWorried', 'up'], ['us', 'rest'], ['usHappy', 'wave'], ['w1', 'shovel'], ['w3', 'rest']];
    big.forEach(([k, pose], i) => {
      const x = 170 + i * 310, y = 560, h = 420;
      contactShadow(ctx, x, y, 210);
      sprite(ctx, kit[k], x, y, h, { shadow: false });
      if (pose === 'shovel') { const hand = pegPt(x, y, h, 196, 214); stickArms(ctx, x, y, h, { left: 'hold', lt: pegPt(x, y, h, 170, 205), right: 'hold', rt: hand }); shovel(ctx, hand[0], hand[1], 160, -0.35); }
      else stickArms(ctx, x, y, h, { left: pose === 'up' ? 'up' : 'rest', right: pose === 'wave' ? 'wave' : pose === 'up' ? 'up' : 'rest', t: 0.3 });
    });
    // miniatures crowd (map scale)
    for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) {
      const x = 120 + c * 62 + r * 30, y = 760 + r * 70, h = 90, k = ['w1', 'w2', 'w3', 'w4'][(r + c) % 4];
      contactShadow(ctx, x, y, 50, 0.4); sprite(ctx, kit[k], x, y, h, { shadow: false });
      const hand = pegPt(x, y, h, 196, 214); stickArms(ctx, x, y, h, { right: 'hold', rt: hand }); shovel(ctx, hand[0], hand[1], 40, -0.4);
    }
    ['w1d', 'w2d', 'w3d'].forEach((k, i) => { ctx.save(); ctx.translate(1250 + i * 160, 960); ctx.rotate(-1.45); sprite(ctx, kit[k], 0, 0, 120, { shadow: false }); ctx.restore(); });
  } };
}
