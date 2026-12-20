// Short (9:16, ~1:57): "He said he reached the North Pole" — Cook vs Peary, the four problems with Peary's claim, Wally Herbert's
// 1989 verdict and an argument that never ended. Cut from the North Pole episode (11:14–13:18 + the hook line at 10:45); VO:
// scripts/splice_ranges.py … 645.55-653.05,677.9-693.05,693.8-701.35,713.7-723.5,724.2-734.9,735.25-741.9,742.6-755.3,
// 755.9-767.3,768.05-781.6,782.4-797.75 1.6
import { makeShort } from './np/short.js';
export const DURATION = 116.51;
export const create = makeShort({ name: 'short_peary', part: 'short_peary', title: ['He said he reached', 'the North Pole'], duration: DURATION });
