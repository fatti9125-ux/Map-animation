// Ottoman Empire — 33 s preview of the opening in the 'teal' map look (muted teal sea, sandy print-textured land,
// near-opaque territory colours). Same story, elements and layout as ottoman_full; only the map changes.
// Needs data/ottoman/img/plate_XX_teal.jpg (recoloured from the pack's plates).
import { setMapStyle, clamp } from '../src/atlas.js';
import * as FULL from './ottoman_full.js';

export const DURATION = 33;

export async function create(canvas, W, H) {
  setMapStyle('teal');
  const scene = await FULL.create(canvas, W, H);
  const ctx = canvas.getContext('2d');
  const render = (t) => {
    scene.render(t);
    const fo = clamp((t - (DURATION - 0.9)) / 0.8); // end of "...conquer three continents?"
    if (fo > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  };
  return { ...scene, render, duration: DURATION, sfx: scene.sfx.filter((s) => s[0] < DURATION - 0.5) };
}
