// Short 2 (9:16, ~72 s): Vienna 1529 and 1683, the winged Hussars' charge and the year the empire peaked and began to fall.
import { makeShort } from './ott/short.js';
export const DURATION = 72.5;
export const create = makeShort({ name: 'short_vienna', title: ['The charge that', 'saved Vienna'], duration: DURATION,
  zoomAt: (te) => (te > 603 ? 1.15 : 1.45) }); // the closing 1683 map pulls wide so the whole empire fits
