// Ottoman Empire — full episode (12:42) in the 'sat' map look: Blue Marble satellite (deep-blue sea, lighter shelves,
// green/brown land), vivid near-opaque territories, every element in full colour. Story & layout = ottoman_full.
// Needs data/ottoman/img/plate_XX_sat.jpg (scripts/sat_plates.py).
import { setMapStyle } from '../src/atlas.js';
import * as FULL from './ottoman_full.js';

export const DURATION = FULL.DURATION;

export async function create(canvas, W, H) {
  setMapStyle('sat');
  return FULL.create(canvas, W, H);
}
