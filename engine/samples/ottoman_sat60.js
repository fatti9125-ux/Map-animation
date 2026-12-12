// Ottoman Empire — 62 s preview of the opening in the 'sat' map look (Blue Marble satellite: deep-blue sea with lighter
// shelves, green/brown land, vivid territory colours, every element in full colour). Same story & elements as ottoman_full.
// Needs data/ottoman/img/plate_XX_sat.jpg (scripts/sat_plates.py).
import { setMapStyle, clamp } from '../src/atlas.js';
import * as FULL from './ottoman_full.js';

export const DURATION = 62;

export async function create(canvas, W, H) {
  setMapStyle('sat');
  const scene = await FULL.create(canvas, W, H);
  const ctx = canvas.getContext('2d');
  const render = (t) => {
    scene.render(t);
    const fo = clamp((t - (DURATION - 0.9)) / 0.8); // after "...split among small Turkish principalities."
    if (fo > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  };
  return { ...scene, render, duration: DURATION, sfx: scene.sfx.filter((s) => s[0] < DURATION - 0.5) };
}
