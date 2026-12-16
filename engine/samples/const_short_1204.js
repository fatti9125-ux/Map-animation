// Short (9:16, ~1:49): the Fourth Crusade. A crusade bound for Jerusalem can't pay Venice, a Byzantine prince buys it,
// the chain falls, the money never comes, and in 1204 a Christian army takes the city through the one place the chain guarded.
// Cut from the Constantinople episode (part 6); VO: scripts/splice_ranges.py … 761.0-769.9,770.4-776.1,786.7-789.75,
// 796.7-829.5,837.4-839.98,848.5-885.2,892.0-909.0 1.4
import { makeShort } from './cst/short.js';
export const DURATION = 108.52;
// the prince's route (Venice → Constantinople, episode 786.5–809) needs a wider portrait shot so both ends stay on screen
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const camAt = (t, c) => { const w = Math.min(sm((t - 786.4) / 0.8), sm((809.2 - t) / 0.6)); return [c[0] + (20.6 - c[0]) * w * 0.5, c[1], c[2] * (1 + 0.42 * w)]; };
export const create = makeShort({ name: 'short_1204', title: ['The Crusade that', 'sacked Constantinople'], duration: DURATION, camAt });
