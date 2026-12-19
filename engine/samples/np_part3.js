// North Pole episode, part 3 of 3: 11:14 → 16:37 (from "Nine years later…" to the end).
import { create as full } from './np_full.js';

export const OFF = 673.5, END = 997.2;
export function create(canvas, W, H) { return full(canvas, W, H, { off: OFF, end: END, vo: 'data/northpole/vo_part3.wav' }); }
