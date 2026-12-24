const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 4), st("COPY THE SUN?", 4, { px: 86, col: Y })] },
  { els: [w('cosmos', 7), st('EPISODE 7', 0, { col: R }), ttl("A STAR ON EARTH", 93)] },
  { els: [w('blast', 3, { t0: -0.5 }), st("ATOMS BECOME ONE", 7, { px: 86, col: Y }), sub("FUSION", 16, { px: 64, col: B })] },
  { els: [w('ship', 0), st("FROM WATER + LITHIUM", 11, { px: 70, col: B })] },
  { els: [w('lab', 0, { empty: 1 }), st("VERY, VERY HARD", 5, { px: 86, col: R })] },
  { els: [w('cosmos', 4, { t0: 4 }), st("10X HOTTER THAN THE SUN'S CORE", 4, { px: 46, col: R })] },
  { els: [w('cosmos', 7, { t0: 2 }), st("IT MUST FLOAT", 7, { px: 86, col: Y }), sub("GIANT MAGNETS", 13, { px: 64, col: B })] },
  { els: [w('space', 7, { lon: 10 }), st("33 COUNTRIES", 2, { px: 86, col: Y }), sub("INDIA TOO", 12, { px: 64, col: G })] },
  { els: [w('cosmos', 7, { t0: 5 }), st("FIRST EXPERIMENTS · 2034", 10, { px: 58, col: Y })] },
  { els: [w('cosmos', 7, { t0: 8 }), st("THE REAL TEST · 2039", 1, { px: 70, col: Y })] },
  { els: [w('mill', 1), st("NOT VERY SURE", 5, { px: 86, col: O }), sub("YEARS LATE", 12, { px: 64, col: R })] },
  { els: [w('city', 2), st("\"WE'LL BE FASTER\"", 6, { px: 82, col: Y })] },
  { els: [w('futcity', 1, { dark: 1 }), st("A GUESS", 1, { px: 86, col: O }), sub("FUSION AT HOME", 6, { px: 64, col: Y })] },
  { els: [w('green', 0), st("2 HOURS OF SUN = 1 YEAR", 17, { px: 61, col: Y })] },
  { els: [w('green', 3), st("SOLAR IS FUSION TOO", 0, { px: 74, col: G })] },
  { els: [w('futcity', 0), st("CLEAN POWER, DAY + NIGHT", 8, { px: 58, col: G })] },
  { els: [w('lab', 4), st('EPISODE 8', 0, { y: 380, px: 80, col: R }), ttl("MEDICINE FOR YOU", 88, 560)] }
];
export const CLK = ["THE SUN", "THE STORY OF TOMORROW", "FUSION", "THE FUEL", "THE PROBLEM", "THE PROBLEM", "THE TRICK", "ITER · FRANCE", "2034", "2039", "HONESTLY", "TODAY", "AFTER 2050", "TODAY", "TODAY", "ONE DAY", "COMING NEXT"];
