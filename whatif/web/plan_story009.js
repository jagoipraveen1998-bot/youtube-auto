const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('savanna', 6, { wx: 'wind' }), st("1974 · ETHIOPIA", 1, { px: 86, col: Y }), sub("A BONE STICKS OUT", 7, { px: 64, col: O })] },
  { els: [w('savanna', 7), st("A FAMOUS SKELETON", 9, { px: 82, col: Y })] },
  { els: [w('savanna', 3, { who: 'luc' }), st('EPISODE 9', 0, { col: R }), ttl("LUCY", 104)] },
  { els: [w('savanna', 6, { t0: 3 }), st("DONALD JOHANSON", 3, { px: 86, col: Y }), sub("HUNDREDS OF PIECES", 12, { px: 64, col: O })] },
  { els: [w('savanna', 7, { t0: 4 }), st("~40% OF A SKELETON", 5, { px: 78, col: Y }), sub("3.2 MILLION YEARS OLD", 13, { px: 64, col: R })] },
  { els: [w('savanna', 8), st("A PARTY IN CAMP", 4, { px: 86, col: O })] },
  { els: [w('savanna', 8, { t0: 5 }), st("LUCY", 3, { px: 86, col: Y }), sub("“YOU ARE MARVELOUS”", 14, { px: 64, col: G })] },
  { els: [w('savanna', 3, { who: 'luc', beside: 1 }), st("110 CM TALL", 4, { px: 86, col: Y })] },
  { els: [w('savanna', 3, { who: 'luc', zoom: 0.35, zy: -0.2 }), st("CHIMP-SIZED BRAIN", 1, { px: 82, col: O })] },
  { els: [w('savanna', 0, { who: 'luc' }), st("BUILT TO WALK UPRIGHT", 7, { px: 67, col: G })] },
  { els: [w('savanna', 14, { who: 'luc' }), st("AUSTRALOPITHECUS AFARENSIS", 2, { px: 54, col: Y }), sub("~1 MILLION YEARS", 12, { px: 64, col: G })] },
  { els: [w('savanna', 10), st("THEIR FOOTPRINTS!", 4, { px: 82, col: Y })] },
  { els: [w('savanna', 9), st("LAETOLI, TANZANIA", 1, { px: 82, col: Y }), sub("WET VOLCANIC ASH", 12, { px: 64, col: O })] },
  { els: [w('savanna', 9, { t0: 4 }), st("TWO WALKED ACROSS", 0, { px: 82, col: Y }), sub("FROZEN IN STONE", 14, { px: 64, col: B })] },
  { els: [w('savanna', 10, { t0: 4 }), st("ALMOST LIKE OURS", 5, { px: 86, col: G }), sub("HEEL + BIG TOE", 8, { px: 64, col: Y })] },
  { els: [w('savanna', 0, { who: 'luc', t0: 3 }), st("WALKED LIKE US", 3, { px: 86, col: G }), sub("DIDN'T THINK LIKE US", 8, { px: 64, col: O })] },
  { els: [w('savanna', 11), st("A SIMPLE ROCK", 8, { px: 86, col: Y })] },
  { els: [w('savanna', 12), st('EPISODE 10', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST TOOLS", 93, 560)] }
];
export const CLK = ["AD 1974", "AD 1974", "THE STORY OF US", "AD 1974", "3.2 MILLION YEARS AGO", "AD 1974", "AD 1974", "3.2 MILLION YEARS AGO", "3.2 MILLION YEARS AGO", "3.2 MILLION YEARS AGO", "EAST AFRICA", "3.6 MILLION YEARS AGO", "3.6 MILLION YEARS AGO", "3.6 MILLION YEARS AGO", "3.6 MILLION YEARS AGO", "3 MILLION YEARS AGO", "3.3 MILLION YEARS AGO", "COMING NEXT"];
