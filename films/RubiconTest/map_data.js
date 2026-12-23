// THE MAP. Longitude and latitude, rough on purpose: the painting is a sketch, not a survey. This coast is invented for the sample film.
// Real places: trace the coast with 20 to 60 points from a public-domain map (Natural Earth), and check each town's position. See references/sets.md
window.MAP_DATA = {
  box: [0, 40, 12, 48],                                   // west, south, east, north
  land: [[[-1, 47], [2.4, 46.6], [4, 47.1], [6.4, 46.4], [8.2, 46.9], [13, 46], [13, 39], [7.6, 39], [6.8, 41], [5.2, 41.7], [4.6, 43], [3, 43.4], [1.6, 42.6], [-1, 42.8]], [[8.6, 47.4], [10.4, 47.3], [10.9, 47.8], [9.4, 48.4], [8.4, 48]]],
  zones: [{ col: '#c8573f', pts: [[7.4, 38], [7.6, 42.4], [9.4, 44], [13, 44.4], [13, 38]] }],            // a tinted territory
  rivers: [[[[9.6, 45.4], [7.6, 44.6], [6.2, 43.6], [5.3, 42.6], [4.7, 42.4]], 1]],                        // [points, width]
  mountains: [[10.4, 45.2, 1.2], [11.2, 45, 1.1], [9.8, 45.6, 1], [10.9, 42.2, 1], [11.5, 41.6, 1.1], [2.3, 45.6, .8]],
  towns: { hill: { at: [6.6, 44.4], size: 1.4, roof: '#a5603c' }, harbour: { at: [3.4, 44.1], size: .9 }, north: { at: [6.9, 45.9], size: .8 } } };
