const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('space', 3), st("A CHILD WATCHING THIS", 2, { px: 67, col: Y }), sub("ON ANOTHER PLANET", 13, { px: 64, col: O })] },
  { els: [w('space', 0, { t0: 2 }), st('EPISODE 99', 0, { col: R }), ttl("THE NEXT STEP", 104)] },
  { els: [w('india', 0), st("8 BILLION PEOPLE", 8, { px: 86, col: Y })] },
  { els: [w('city', 5), st("PEAK: ~10 BILLION", 9, { px: 82, col: Y })] },
  { els: [w('city', 3), st("32 YEARS → 70+", 16, { px: 86, col: Y })] },
  { els: [w('space', 3, { t0: 5 }), st("ROBOTS ON MARS", 4, { px: 86, col: Y }), sub("LOOKING FOR ANCIENT LIFE", 11, { px: 58, col: G })] },
  { els: [w('optics', 1), st("CHANDRAYAAN-3 · 2023", 1, { px: 70, col: Y }), sub("INDIA FIRST NEAR THE SOUTH POLE", 6, { px: 45, col: G })] },
  { els: [w('space', 2), st("MOON BASES", 5, { px: 86, col: Y }), sub("TRIPS TO MARS?", 13, { px: 64, col: O })] },
  { els: [w('stars', 0), st("13 BILLION YEARS AGO", 12, { px: 70, col: Y })] },
  { els: [w('space', 4), st("VOYAGER 1", 4, { px: 86, col: Y }), sub("FURTHEST FROM EARTH", 13, { px: 64, col: B })] },
  { els: [w('space', 4, { t0: 6 }), st("55 LANGUAGES", 8, { px: 86, col: Y }), sub("+ MUSIC", 11, { px: 64, col: G })] },
  { els: [w('space', 7), st("THIS ONE", 7, { px: 86, col: G })] },
  { els: [w('stars', 0, { t0: 6 }), st("THOUSANDS OF PLANETS", 3, { px: 70, col: Y }), sub("NO KNOWN LIFE", 9, { px: 64, col: R })] },
  { els: [w('jungle', 1), st("RAIN · WHALES · MANGO TREES", 6, { px: 52, col: G })] },
  { els: [w('green', 3), st("A ROCKET?", 6, { px: 86, col: Y }), sub("OR CARE OF HOME?", 13, { px: 64, col: G })] },
  { els: [w('savanna', 0), st("THE WHOLE STORY", 8, { px: 86, col: Y })] },
  { els: [w('cave', 0), st('EPISODE 100', 0, { y: 380, px: 80, col: R }), ttl("THE STORY OF US", 93, 560)] }
];
export const CLK = ["ONE DAY", "THE STORY OF US", "NOVEMBER 2022", "AD 2080s?", "1900 → TODAY", "RIGHT NOW", "23 AUGUST 2023", "SOON?", "WEBB TELESCOPE", "SINCE 1977", "THE GOLDEN RECORD", "HOME", "SO FAR", "ONLY HERE", "OUR CHOICE", "ONE MORE", "COMING NEXT"];
