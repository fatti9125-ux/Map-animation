// Constantinople episode, the rest after the first delivery: 4:51 (291.0 s, "In the early 600s…") to the end.
// Same scenes as const_full.js, time-shifted; VO = data/const/vo_rest.wav (the full VO cut at 291.0 s).
import { create as full, DURATION } from './const_full.js';

export const OFF = 291.0;
export function create(canvas, W, H) { return full(canvas, W, H, { off: OFF, end: DURATION, vo: 'data/const/vo_rest.wav' }); }
