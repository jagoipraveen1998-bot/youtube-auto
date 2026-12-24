const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('india', 5), st("100 YEARS OLD", 11, { px: 86, col: Y })] },
  { els: [w('india', 0), st('EPISODE 10', 0, { col: R }), ttl("INDIA AT 100", 104)] },
  { els: [w('india', 3, { plain: 1 }), st("A CHILD TODAY → 25+", 1, { px: 74, col: Y })] },
  { els: [w('city', 5), st("A DEVELOPED COUNTRY?", 6, { px: 70, col: Y })] },
  { els: [w('india', 0, { t0: 5 }), st("ALMOST SURE", 0, { px: 86, col: G }), sub("~1.6 BILLION PEOPLE", 12, { px: 64, col: Y })] },
  { els: [w('city', 2), st("LIKELY", 0, { px: 86, col: Y }), sub("TOP 3 ECONOMY", 6, { px: 64, col: G })] },
  { els: [w('india', 3, { plain: 1, t0: 4 }), st("BIG ≠ GOOD FOR ALL", 12, { px: 78, col: O })] },
  { els: [w('india', 1), st("HALF ARE UNDER ~29", 7, { px: 78, col: G })] },
  { els: [w('mill', 0), st("SCHOOLS + REAL JOBS", 10, { px: 74, col: Y })] },
  { els: [w('green', 2), st("HEAT · 45°C+", 5, { px: 86, col: R })] },
  { els: [w('green', 2, { t0: 4 }), st("LIKELY", 0, { px: 86, col: Y }), sub("LONGER HEATWAVES", 1, { px: 64, col: R })] },
  { els: [w('futcity', 0), st("TREES + WHITE ROOFS", 14, { px: 74, col: G })] },
  { els: [w('things', 7), st("A GUESS", 1, { px: 86, col: O }), sub("AN AI TEACHER FOR HER", 14, { px: 64, col: Y })] },
  { els: [w('lab', 0, { empty: 1 }), st("SHE SOLVES IT?", 7, { px: 86, col: G })] },
  { els: [w('india', 2), st("THEY IMAGINED A COUNTRY", 8, { px: 61, col: Y })] },
  { els: [w('india', 0, { t0: 9 }), st("WHAT WILL YOU IMAGINE?", 3, { px: 64, col: Y })] },
  { els: [w('digital', 2), st('EPISODE 11', 0, { y: 380, px: 80, col: R }), ttl("SMARTER THAN US?", 88, 560)] }
];
export const CLK = ["15 AUGUST 2047", "THE STORY OF TOMORROW", "2047", "2047", "2047", "2047", "2047", "TODAY", "THE WORK", "THE HARDER ENEMY", "2047", "2047", "2047", "2047", "1947", "2047 → 2147", "COMING NEXT"];
