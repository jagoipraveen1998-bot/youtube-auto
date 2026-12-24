const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('wheels', 4), st("LATER THAN FARMING", 7, { px: 78, col: O }), sub("NOT FOR CARTS", 13, { px: 64, col: Y })] },
  { els: [w('wheels', 3), st('EPISODE 23', 0, { col: R }), ttl("THE WHEEL", 104)] },
  { els: [w('sumer', 5), st("THE POTTER'S WHEEL", 5, { px: 78, col: Y })] },
  { els: [w('wheels', 4, { t0: 4 }), st("HARDER THAN IT SOUNDS", 8, { px: 67, col: O })] },
  { els: [w('wheels', 3, { t0: 3 }), st("ROUND WHEEL + AXLE", 4, { px: 78, col: Y }), sub("TIGHT = STUCK, LOOSE = WOBBLE", 17, { px: 48, col: O })] },
  { els: [w('wheels', 0, { wx: 'mist' }), st("WHEELED CARTS", 0, { px: 86, col: Y }), sub("MIDDLE EAST + EUROPE", 13, { px: 64, col: G })] },
  { els: [w('wheels', 1), st("THE OLDEST WOODEN WHEEL", 1, { px: 61, col: Y })] },
  { els: [w('wheels', 1, { t0: 4 }), st("5,000+ YEARS OLD", 3, { px: 86, col: R }), sub("STILL ON ITS AXLE", 14, { px: 64, col: G })] },
  { els: [w('wheels', 0, { wx: 'rain', t0: 4 }), st("SOLID PLANKS", 4, { px: 86, col: O }), sub("PULLED BY OXEN", 16, { px: 64, col: Y })] },
  { els: [w('wheels', 3, { t0: 6 }), st("SPOKES!", 5, { px: 86, col: Y }), sub("LIGHTER + FASTER", 6, { px: 64, col: G })] },
  { els: [w('wheels', 2, { wx: 'wind' }), st("CHARIOTS", 7, { px: 86, col: Y }), sub("ACROSS THE STEPPES", 15, { px: 64, col: O })] },
  { els: [w('wheels', 2, { wx: 'wind', t0: 4 }), st("FAST + FAR", 9, { px: 86, col: R })] },
  { els: [w('wheels', 6), st("HARVESTS · STONE · TRADE", 3, { px: 58, col: Y }), sub("ROADS FOLLOWED", 9, { px: 64, col: G })] },
  { els: [w('andes', 0), st("NO WHEELS NEEDED", 9, { px: 86, col: O }), sub("LLAMAS + FOOTPATHS", 16, { px: 64, col: G })] },
  { els: [w('wheels', 5), st("CARS · CLOCKS", 5, { px: 86, col: Y }), sub("TURBINES", 10, { px: 64, col: B })] },
  { els: [w('wheels', 1, { t0: 7 }), st("A ROUND PIECE OF WOOD", 4, { px: 67, col: Y })] },
  { els: [w('nile', 0), st('EPISODE 24', 0, { y: 380, px: 80, col: R }), ttl("EGYPT & THE PYRAMIDS", 70, 560)] }
];
export const CLK = ["3500 BC", "THE STORY OF US", "BEFORE CARTS", "THE HARD PART", "THE HARD PART", "3500 BC", "SLOVENIA", "SLOVENIA", "3500 BC", "2000 BC", "2000 BC", "2000 BC", "THE ANCIENT WORLD", "THE INCA", "TODAY", "NOT BAD", "COMING NEXT"];
