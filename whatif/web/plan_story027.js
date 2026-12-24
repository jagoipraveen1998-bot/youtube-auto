const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('shang', 0, { crack: 1 }), st("ASKING ANCESTORS", 8, { px: 86, col: Y }), sub("WITH FIRE + BONE", 14, { px: 64, col: O })] },
  { els: [w('shang', 4), st('EPISODE 27', 0, { col: R }), ttl("EARLY CHINA", 104)] },
  { els: [w('globe', 0, { lon: 112, lat: 33, R: 38 }), st("YELLOW RIVER", 8, { px: 86, col: Y }), sub("YANGTZE", 15, { px: 64, col: B })] },
  { els: [w('farm', 4), st("MILLET IN THE NORTH", 3, { px: 74, col: Y }), sub("RICE IN THE SOUTH", 8, { px: 64, col: G })] },
  { els: [w('shang', 5, { wx: 'mist' }), st("THE SHANG DYNASTY", 9, { px: 82, col: Y })] },
  { els: [w('shang', 4, { t0: 4 }), st("RULERS · GENERALS · PRIESTS", 4, { px: 52, col: Y })] },
  { els: [w('shang', 2), st("GOOD HARVEST?", 10, { px: 86, col: G }), sub("WIN THE BATTLE?", 15, { px: 64, col: R })] },
  { els: [w('shang', 0, { crack: 1, t0: 0.4 }), st("TURTLE SHELL + HOT METAL", 5, { px: 58, col: Y }), sub("CRACK!", 18, { px: 64, col: R })] },
  { els: [w('shang', 0, { t0: 4 }), st("ORACLE BONES", 10, { px: 86, col: Y })] },
  { els: [w('shang', 0, { t0: 7 }), st("OLDEST CHINESE WRITING", 4, { px: 64, col: Y }), sub("STILL USED TODAY", 16, { px: 64, col: G })] },
  { els: [w('shang', 2, { t0: 5 }), st("3,000+ YEARS OF WRITING", 6, { px: 61, col: Y })] },
  { els: [w('shang', 1), st("MASTERS OF BRONZE", 5, { px: 82, col: O }), sub("ANIMAL FACES", 15, { px: 64, col: Y })] },
  { els: [w('shang', 3), st("SILK", 3, { px: 86, col: Y }), sub("A GUARDED SECRET", 21, { px: 64, col: R })] },
  { els: [w('shang', 5, { wx: 'rain', t0: 4 }), st("THE ZHOU TAKE OVER", 8, { px: 78, col: R })] },
  { els: [w('shang', 4, { t0: 8 }), st("CHOSEN BY HEAVEN", 3, { px: 86, col: Y }), sub("USED FOR 3,000 YEARS", 18, { px: 64, col: O })] },
  { els: [w('collapse', 4), st("ABOUT TO COLLAPSE", 14, { px: 82, col: R })] },
  { els: [w('collapse', 0), st('EPISODE 28', 0, { y: 380, px: 80, col: R }), ttl("THE BRONZE AGE COLLAPSE", 61, 560)] }
];
export const CLK = ["1200 BC", "THE STORY OF US", "CHINA", "LONG BEFORE KINGS", "1600 BC", "THE SHANG", "THE SHANG", "THE SHANG", "1200 BC", "1200 BC", "1200 BC > TODAY", "THE SHANG", "CHINA", "1046 BC", "THE ZHOU", "1200 BC", "COMING NEXT"];
