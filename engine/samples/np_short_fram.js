// Short (9:16, ~2:10): "The ship built to get trapped in ice" — the Jeannette crushed, its wreckage across the Arctic, Nansen's Fram
// frozen in on purpose, 86°14′N on foot, the stone hut, Jackson by pure chance, every man home. Cut from the North Pole episode
// (6:47–10:01); VO: scripts/splice_ranges.py … 407.75-411.35,425.6-430.05,463.45-471.65,477.55-487.45,489.5-495.6,496.1-505.25,
// 507.2-515.6,515.98-528.08,528.4-533.25,533.85-545.5,546.0-551.25,558.85-564.5,564.9-571.15,573.9-586.6,587.27-595.9,596.4-600.7 1.6
import { makeShort } from './np/short.js';
export const DURATION = 130.14;
export const create = makeShort({ name: 'short_fram', part: 'short_fram', title: ['The ship built to', 'get trapped in ice'], duration: DURATION, padTop: 225 });
