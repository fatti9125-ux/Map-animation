// North Pole episode, part 1 of 3: 0:00 → 5:36 (ends on "In 1876, it retreats south.").
import { create as full } from './np_full.js';

export const END = 336.6;
export function create(canvas, W, H) { return full(canvas, W, H, { off: 0, end: END }); }
