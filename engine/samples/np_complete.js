// North Pole episode, complete: 0:00 → 16:37 in one continuous render (all nine scene parts).
import { create as full, DURATION } from './np_full.js';

export const END = DURATION;
export function create(canvas, W, H) { return full(canvas, W, H, { off: 0, end: END }); }
