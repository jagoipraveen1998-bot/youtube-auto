const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('space', 7, { lon: 78 }), st("LET'S SEE WHERE IT GOES", 8, { px: 61, col: Y })] },
  { els: [w('futcity', 0), st('EPISODE 1', 0, { col: R }), ttl("2027", 104)] },
  { els: [w('digital', 2), st("NOBODY SEES THE FUTURE", 0, { px: 64, col: R }), sub("BUT WE SEE PATTERNS", 9, { px: 64, col: G })] },
  { els: [w('digital', 0), st("AI + SCIENCE", 3, { px: 86, col: Y })] },
  { els: [w('robot', 2), st("ALMOST SURE", 6, { px: 86, col: G }), sub("LIKELY · A GUESS", 8, { px: 64, col: O })] },
  { els: [w('stars', 0), st("ALMOST SURE", 6, { px: 86, col: G })] },
  { els: [w('cosmos', 0), st("TOTAL ECLIPSE", 6, { px: 86, col: Y }), sub("6+ MINUTES OF NIGHT", 21, { px: 64, col: O })] },
  { els: [w('cosmos', 0, { t0: 5 }), st("LONGEST ON LAND UNTIL 2114", 11, { px: 54, col: Y })] },
  { els: [w('india', 0), st("INDIA: A PARTIAL ECLIPSE", 4, { px: 58, col: Y }), sub("USE ECLIPSE GLASSES!", 24, { px: 64, col: R })] },
  { els: [w('city', 3), st("BIGGER CHANGES", 4, { px: 86, col: Y })] },
  { els: [w('space', 5), st("LIKELY", 0, { px: 86, col: Y }), sub("ARTEMIS III: DOCKING TEST", 4, { px: 56, col: B })] },
  { els: [w('digital', 5), st("LIKELY", 0, { px: 86, col: Y }), sub("MORE IS MADE WITH AI", 11, { px: 64, col: B })] },
  { els: [w('things', 7), st("A GUESS", 1, { px: 86, col: O }), sub("\"IS THIS REAL?\"", 14, { px: 64, col: Y })] },
  { els: [w('city', 2), st("+200,000 PEOPLE A DAY", 7, { px: 67, col: Y })] },
  { els: [w('india', 3), st("SMALL CHOICES", 8, { px: 86, col: G })] },
  { els: [w('futcity', 1), st("NOT WRITTEN. DECIDED.", 11, { px: 67, col: Y })] },
  { els: [w('space', 2), st('EPISODE 2', 0, { y: 380, px: 80, col: R }), ttl("2028", 100, 560)] }
];
export const CLK = ["THE FUTURE", "THE STORY OF TOMORROW", "HOW IT WORKS", "HOW IT WORKS", "3 LABELS", "2 AUGUST 2027", "2 AUGUST 2027", "2 AUGUST 2027", "2 AUGUST 2027", "2027", "2027", "2027", "2027", "EVERY DAY", "2027", "THE SECRET", "COMING NEXT"];
