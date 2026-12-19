// North Pole episode, part 2 of 3: 5:36 → 11:14 (Greely, the Jeannette, Nansen and the Fram, Andrée's balloon, Cagni's record).
import { create as full } from './np_full.js';

export const OFF = 336.5, END = 674.0;
export function create(canvas, W, H) { return full(canvas, W, H, { off: OFF, end: END, vo: 'data/northpole/vo_part2.wav' }); }
