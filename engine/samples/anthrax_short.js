// "The Anthrax Island" — 9:16 summary short (~1:34) built from spliced lines of the episode VO.
// Same engine + cast (user's 4K-reference characters on illustrated sets), vertical layout.
import { create as createEpisode } from './anthrax.js';
export const DURATION = 93.6;
export const create = (canvas, W, H) => createEpisode(canvas, W, H, { short: true });
