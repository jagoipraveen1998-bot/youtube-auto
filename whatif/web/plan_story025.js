const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('indus', 4), st("DRAINS", 13, { px: 86, col: B }), sub("+ TOILETS AT HOME", 18, { px: 64, col: Y })] },
  { els: [w('indus', 0), st('EPISODE 25', 0, { col: R }), ttl("THE INDUS VALLEY", 88)] },
  { els: [w('globe', 0, { lon: 72, lat: 28, R: 36 }), st("THE INDUS RIVER", 2, { px: 86, col: B }), sub("PAKISTAN + NW INDIA", 8, { px: 64, col: Y })] },
  { els: [w('indus', 0, { t0: 4 }), st("MOHENJO-DARO", 4, { px: 86, col: Y }), sub("+ HARAPPA", 6, { px: 64, col: O })] },
  { els: [w('indus', 5), st("STREETS IN A GRID", 11, { px: 82, col: Y })] },
  { els: [w('indus', 1), st("STANDARD BRICKS", 7, { px: 86, col: O })] },
  { els: [w('indus', 4, { t0: 4 }), st("WELLS + BATHROOMS", 5, { px: 82, col: B }), sub("COVERED DRAINS", 11, { px: 64, col: Y })] },
  { els: [w('indus', 2), st("THE GREAT BATH", 7, { px: 86, col: B })] },
  { els: [w('indus', 3, { t0: 5 }), st("STANDARD WEIGHTS", 3, { px: 86, col: Y }), sub("COTTON · BEADS · SHELLS", 6, { px: 61, col: G })] },
  { els: [w('indus', 3), st("STONE SEALS", 4, { px: 86, col: Y })] },
  { els: [w('indus', 3, { t0: 2 }), st("NOBODY CAN READ IT", 6, { px: 78, col: R })] },
  { els: [w('indus', 1, { t0: 5 }), st("NO PALACES", 4, { px: 86, col: O }), sub("WHO WAS IN CHARGE?", 15, { px: 64, col: Y })] },
  { els: [w('indus', 0, { wx: 'wind', empty: 1 }), st("THE CITIES EMPTY", 10, { px: 86, col: O })] },
  { els: [w('collapse', 1), st("DRIER CLIMATE", 6, { px: 86, col: O }), sub("WEAKER MONSOON", 8, { px: 64, col: B })] },
  { els: [w('farm', 2, { wx: 'rain' }), st("SMALLER VILLAGES", 6, { px: 86, col: G }), sub("FORGOTTEN", 12, { px: 64, col: O })] },
  { els: [w('indus', 2, { empty: 1 }), st("DUG UP AGAIN", 2, { px: 86, col: Y })] },
  { els: [w('bronze', 0), st('EPISODE 26', 0, { y: 380, px: 80, col: R }), ttl("THE BRONZE AGE", 100, 560)] }
];
export const CLK = ["2500 BC", "THE STORY OF US", "2500 BC", "2500 BC", "2500 BC", "2500 BC", "2500 BC", "MOHENJO-DARO", "2500 BC", "2500 BC", "2500 BC", "THE MYSTERY", "AFTER 1900 BC", "AFTER 1900 BC", "AFTER 1900 BC", "THE 1920s", "COMING NEXT"];
