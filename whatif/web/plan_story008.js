const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('savanna', 1), st("7 MILLION YEARS AGO", 0, { px: 74, col: Y }), sub("THE TREE SPLITS IN TWO", 7, { px: 64, col: G })] },
  { els: [w('savanna', 5), st("CHIMPANZEES", 4, { px: 86, col: O }), sub("AND YOU", 9, { px: 64, col: Y })] },
  { els: [w('savanna', 1, { t0: 3 }), st('EPISODE 8', 0, { col: R }), ttl("OUR APE ANCESTORS", 82)] },
  { els: [w('savanna', 14, { who: 'tou' }), st("AFRICA GETS DRIER", 10, { px: 82, col: O }), sub("FORESTS BREAK UP", 13, { px: 64, col: G })] },
  { els: [w('savanna', 1, { t0: 6 }), st("APES IN THE TREES", 0, { px: 82, col: Y })] },
  { els: [w('savanna', 4), st("2001 · CHAD", 1, { px: 86, col: Y }), sub("A 7-MILLION-YEAR SKULL", 14, { px: 64, col: R })] },
  { els: [w('savanna', 2), st("TOUMAI", 3, { px: 86, col: Y }), sub("“HOPE OF LIFE”", 10, { px: 64, col: G })] },
  { els: [w('savanna', 3, { who: 'tou' }), st("NEAR THE SPLIT", 2, { px: 86, col: O })] },
  { els: [w('savanna', 2, { t0: 1 }), st("SPINE FROM BELOW", 9, { px: 86, col: Y }), sub("MAYBE WALKED UPRIGHT", 21, { px: 64, col: G })] },
  { els: [w('savanna', 3, { who: 'tou', k: 1 }), st("ARDIPITHECUS", 10, { px: 86, col: Y }), sub("“ARDI”", 14, { px: 64, col: G })] },
  { els: [w('savanna', 1, { who: 'tou' }), st("CLIMBED TREES", 2, { px: 86, col: G }), sub("WALKED ON TWO LEGS", 9, { px: 64, col: Y })] },
  { els: [w('savanna', 0, { who: 'tou' }), st("WHY STAND UP?", 1, { px: 86, col: O })] },
  { els: [w('savanna', 0, { who: 'luc', carry: 1 }), st("LESS ENERGY", 3, { px: 86, col: G }), sub("FREE HANDS", 9, { px: 64, col: Y })] },
  { els: [w('savanna', 14, { wx: 'wind', who: 'luc' }), st("SEE FURTHER", 6, { px: 86, col: B })] },
  { els: [w('savanna', 3, { who: 'luc' }), st("WALKING CAME FIRST", 7, { px: 78, col: Y }), sub("BIG BRAINS LATER", 10, { px: 64, col: O })] },
  { els: [w('savanna', 1, { t0: 9 }), st("OUR CLOSEST RELATIVES", 4, { px: 67, col: Y }), sub("WE SHARE MOST DNA", 8, { px: 64, col: G })] },
  { els: [w('savanna', 6), st("THE MOST FAMOUS FOSSIL", 15, { px: 64, col: Y })] },
  { els: [w('savanna', 7), st('EPISODE 9', 0, { y: 380, px: 80, col: R }), ttl("LUCY", 100, 560)] }
];
export const CLK = ["7 MILLION YEARS AGO", "7 MILLION YEARS AGO", "THE STORY OF US", "7 MILLION YEARS AGO", "7 MILLION YEARS AGO", "AD 2001", "AD 2001", "7 MILLION YEARS AGO", "7 MILLION YEARS AGO", "4.4 MILLION YEARS AGO", "4.4 MILLION YEARS AGO", "THE BIG QUESTION", "UPRIGHT", "UPRIGHT", "4 MILLION YEARS AGO", "TODAY", "AD 1974", "COMING NEXT"];
