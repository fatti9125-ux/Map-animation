import { create as createEpisode } from './anthrax.js';
export const DURATION = 1;
export const create = (canvas, W, H) => createEpisode(canvas, W, H, { short: true, thumb: true });
