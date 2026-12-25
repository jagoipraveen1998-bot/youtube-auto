const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('lab', 2), st("A MEDICINE FOR ONE PERSON", 9, { px: 56, col: Y })] },
  { els: [w('lab', 4), st('EPISODE 8', 0, { col: R }), ttl("MEDICINE FOR YOU", 88)] },
  { els: [w('lab', 3), st("ONE WRONG LETTER", 4, { px: 86, col: R })] },
  { els: [w('lab', 4, { t0: 2 }), st("6 MONTHS LATER: HOME", 2, { px: 70, col: G })] },
  { els: [w('things', 4, { plain: 1 }), st("RARE + EXPENSIVE", 2, { px: 86, col: O })] },
  { els: [w('lab', 3, { t0: 5 }), st("LIKELY", 0, { px: 86, col: Y }), sub("HELP FOR RARE DISEASES", 11, { px: 64, col: G })] },
  { els: [w('things', 4), st("CANCER VACCINES", 4, { px: 86, col: Y })] },
  { els: [w('digital', 5), st("AI FINDS ILLNESS EARLIER", 6, { px: 58, col: B })] },
  { els: [w('things', 7), st("A GUESS", 1, { px: 86, col: O }), sub("YOUR WATCH WARNS YOU", 3, { px: 64, col: Y })] },
  { els: [w('lab', 1), st("A STEP BACKWARDS", 8, { px: 86, col: R })] },
  { els: [w('lab', 1, { t0: 4 }), st("GERMS THAT DON'T DIE", 1, { px: 70, col: R })] },
  { els: [w('lab', 1, { t0: 9 }), st("~2 MILLION DEATHS A YEAR", 11, { px: 58, col: R })] },
  { els: [w('things', 4, { plain: 1, t0: 4 }), st("FINISH YOUR MEDICINE", 1, { px: 70, col: G }), sub("NO ANTIBIOTICS FOR A COLD", 13, { px: 56, col: Y })] },
  { els: [w('city', 2), st("WHO CAN PAY?", 9, { px: 86, col: R })] },
  { els: [w('futcity', 1), st("FOR EVERYONE?", 1, { px: 86, col: Y })] },
  { els: [w('robot', 0), st("WATER · FOOD · SLEEP · CARE", 11, { px: 52, col: G })] },
  { els: [w('colony', 2), st('EPISODE 9', 0, { y: 380, px: 80, col: R }), ttl("A HOME ON THE MOON", 78, 560)] }
];
export const CLK = ["2025", "THE STORY OF TOMORROW", "2025", "2025", "TODAY", "2040", "TODAY", "TODAY", "2040", "THE PROBLEM", "THE PROBLEM", "2050", "YOU CAN HELP", "THE QUESTION", "THE QUESTION", "THE BASICS", "COMING NEXT"];
