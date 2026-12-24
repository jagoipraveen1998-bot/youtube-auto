const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('nile', 0), st("TALLEST FOR 3,800 YEARS", 3, { px: 61, col: Y })] },
  { els: [w('nile', 4), st('EPISODE 24', 0, { col: R }), ttl("EGYPT & THE PYRAMIDS", 70)] },
  { els: [w('nile', 6), st("DESERT", 4, { px: 86, col: O }), sub("+ THE NILE", 10, { px: 64, col: B })] },
  { els: [w('nile', 3, { wx: 'mist' }), st("YEARLY FLOODS", 4, { px: 86, col: B }), sub("RICH BLACK MUD", 8, { px: 64, col: G })] },
  { els: [w('nile', 0, { t0: 4 }), st("ONE KING", 3, { px: 86, col: Y }), sub("LATER: PHARAOHS", 21, { px: 64, col: O })] },
  { els: [w('tablet', 6), st("PEOPLE < PHARAOH > GODS", 6, { px: 61, col: Y }), sub("LIFE AFTER DEATH", 14, { px: 64, col: G })] },
  { els: [w('nile', 4, { t0: 3 }), st("THE GREAT PYRAMID", 12, { px: 82, col: Y }), sub("BUILT FOR KHUFU", 21, { px: 64, col: O })] },
  { els: [w('nile', 0, { t0: 8 }), st("146 METERS TALL", 3, { px: 86, col: Y })] },
  { els: [w('nile', 1), st("2.3 MILLION BLOCKS", 5, { px: 78, col: Y }), sub("2+ TONNES EACH", 13, { px: 64, col: O })] },
  { els: [w('nile', 1, { t0: 4 }), st("WHO BUILT IT?", 0, { px: 86, col: Y }), sub("NOT SLAVES", 3, { px: 64, col: R })] },
  { els: [w('nile', 2), st("THE WORKERS' TOWN", 3, { px: 82, col: Y }), sub("BAKERIES + BREWERIES", 7, { px: 64, col: G })] },
  { els: [w('nile', 5, { wx: 'wind' }), st("SLEDGES · BOATS · RAMPS", 4, { px: 61, col: Y })] },
  { els: [w('tablet', 6, { t0: 4 }), st("MUMMIES", 2, { px: 86, col: Y })] },
  { els: [w('nile', 0, { night: 1 }), st("THEY MEASURED THE STARS", 6, { px: 61, col: B }), sub("A 365-DAY CALENDAR", 13, { px: 64, col: Y })] },
  { els: [w('nile', 3, { t0: 5 }), st("~3,000 YEARS", 4, { px: 86, col: Y })] },
  { els: [w('indus', 0), st("PERFECTLY PLANNED CITIES", 18, { px: 58, col: Y })] },
  { els: [w('indus', 2), st('EPISODE 25', 0, { y: 380, px: 80, col: R }), ttl("THE INDUS VALLEY", 88, 560)] }
];
export const CLK = ["2560 BC", "THE STORY OF US", "EGYPT", "EGYPT", "3100 BC", "EGYPT", "2560 BC", "2560 BC", "2560 BC", "2560 BC", "2560 BC", "2560 BC", "EGYPT", "EGYPT", "EGYPT", "FAR TO THE EAST", "COMING NEXT"];
