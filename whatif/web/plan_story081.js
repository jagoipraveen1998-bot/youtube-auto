const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('lab', 5), st("1 IN 3 PEOPLE", 5, { px: 86, col: R }), sub("THEN FORGOTTEN", 14, { px: 64, col: Y })] },
  { els: [w('city', 1), st('EPISODE 81', 0, { col: R }), ttl("THE 1918 FLU", 104)] },
  { els: [w('front', 0), st("CROWDED ARMY CAMPS", 8, { px: 78, col: Y })] },
  { els: [w('rail', 1), st("BY TRAIN + SHIP", 9, { px: 86, col: O })] },
  { els: [w('globe', 0, { lon: -4, lat: 40, spin: 4 }), st("\"SPANISH FLU\"?", 4, { px: 86, col: Y }), sub("NOT FROM SPAIN", 8, { px: 64, col: R })] },
  { els: [w('scriptorium', 0), st("SPAIN'S PAPERS WERE FREE", 9, { px: 58, col: Y }), sub("OTHERS KEPT QUIET", 16, { px: 64, col: O })] },
  { els: [w('globe', 0, { lon: -60, lat: 30, spin: 26 }), st("WHERE DID IT START?", 4, { px: 74, col: B })] },
  { els: [w('city', 0, { wx: 'rain' }), st("THE SECOND WAVE", 4, { px: 86, col: R })] },
  { els: [w('city', 4), st("HEALTHY YOUNG ADULTS", 4, { px: 70, col: R })] },
  { els: [w('lab', 0), st("NO VACCINE", 3, { px: 86, col: R }), sub("NO ANTIBIOTICS", 6, { px: 64, col: R })] },
  { els: [w('city', 1, { t0: 4 }), st("SCHOOLS CLOSED", 2, { px: 86, col: Y }), sub("MASKS ON", 7, { px: 64, col: B })] },
  { els: [w('front', 2), st("50 MILLION+ DEAD", 2, { px: 86, col: R }), sub("MORE THAN THE WAR", 6, { px: 64, col: O })] },
  { els: [w('india', 2), { t: 'shade', a: 0.35 }, st("INDIA: HIT HARDEST", 0, { px: 78, col: Y }), sub("MILLIONS DIED", 8, { px: 64, col: R })] },
  { els: [w('lab', 5, { t0: 6 }), st("NOW: ORDINARY FLU", 14, { px: 82, col: G })] },
  { els: [w('space', 7), st("EVERYONE'S PROBLEM", 11, { px: 78, col: Y })] },
  { els: [w('city', 0, { dark: 1 }), st("DANCE · SPEND · FORGET", 6, { px: 64, col: Y })] },
  { els: [w('things', 9), st('EPISODE 82', 0, { y: 380, px: 80, col: R }), ttl("THE GREAT DEPRESSION", 70, 560)] }
];
export const CLK = ["1918", "THE STORY OF US", "SPRING 1918", "1918", "1918", "1918", "1918", "AUTUMN 1918", "AUTUMN 1918", "1918", "1918", "1918–1920", "1918", "1920", "THE LESSON", "AD 1920s", "COMING NEXT"];
