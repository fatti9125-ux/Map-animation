// Short (9:16, ~2:13): from the 1941 invasion and the stop at Moscow to the Stalingrad trap — the turning point.
// Cut from the full Soviet episode (see sov/short.js); VO: scripts/splice_ranges.py … 35.2-44.5,48.0-52.2,90.3-120.9,125.8-211.9 1.4
import { makeShort } from './sov/short.js';
export const DURATION = 133.3;
// wider camera for the invasion overview and the Stalingrad shots, so edge labels (Germany, Volga, Stalingrad, allied armies) fit
const camAt = (t, c) => (t < 60 ? [c[0], c[1], c[2] * 1.25] : t > 125 ? [c[0] + c[2] * 0.065, c[1], c[2] * 1.3] : c);
export const create = makeShort({ name: 'short_stalingrad', title: ['How Stalingrad', 'turned the war'], duration: DURATION, camAt });
