// Character turnaround sheet for visual QA
import { sprite, contactShadow } from '../src/core.js';
import { buildKit, googlyEyes } from '../src/characters.js';
export async function create(canvas, W, H) {
  const ctx = canvas.getContext('2d');
  const kit = await buildKit();
  return { duration: 1, sfx: [], render() {
    ctx.fillStyle = '#cdb88f'; ctx.fillRect(0, 0, W, H);
    const items = ['king', 'kingSmug', 'kingHappy', 'kingWorried', 'boer', 'boerAngry'];
    items.forEach((k, i) => { const x = 160 + i * 300, y = 520; contactShadow(ctx, x, y, 200); sprite(ctx, kit[k], x, y, 380); });
    [[0.12, 'neutral'], [0.3, 'angry'], [0.5, 'worried'], [0.7, 'happy'], [0.88, 'surprised']].forEach(([fx, m]) => googlyEyes(ctx, W * fx, 800, 220, { mood: m, look: [0.5, 0.2] }));
  } };
}
