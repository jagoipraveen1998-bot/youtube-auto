const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 2, { dark: 1 }), st("TURN OFF EVERY LIGHT", 0, { px: 70, col: Y })] },
  { els: [w('things', 0), st('EPISODE 76', 0, { col: R }), ttl("ELECTRICITY", 104)] },
  { els: [w('mill', 2, { wx: 'storm' }), st("LIGHTNING · SPARKS", 5, { px: 78, col: Y })] },
  { els: [w('lab', 2), st("ALESSANDRO VOLTA", 3, { px: 86, col: Y }), sub("FIRST TRUE BATTERY", 9, { px: 64, col: G })] },
  { els: [w('things', 3), st("MICHAEL FARADAY", 3, { px: 86, col: Y }), sub("MAGNET → ELECTRICITY", 9, { px: 64, col: B })] },
  { els: [w('blast', 2), st("STILL WORKS THIS WAY", 1, { px: 70, col: G })] },
  { els: [w('things', 0, { t0: 1 }), st("EDISON'S TEAM · 1879", 6, { px: 70, col: Y }), sub("ONE THAT LASTED", 14, { px: 64, col: G })] },
  { els: [w('things', 0, { t0: 5 }), st("JOSEPH SWAN TOO", 2, { px: 86, col: Y })] },
  { els: [w('city', 0, { dark: 1 }), st("NEW YORK · 1882", 6, { px: 86, col: Y }), sub("A POWER STATION", 11, { px: 64, col: O })] },
  { els: [w('things', 3, { t0: 5 }), st("TESLA + WESTINGHOUSE", 9, { px: 70, col: Y }), sub("ALTERNATING CURRENT", 17, { px: 64, col: B })] },
  { els: [w('city', 1, { dark: 1 }), st("AC WON", 6, { px: 86, col: G })] },
  { els: [w('city', 0, { dark: 1, t0: 5 }), st("STREETS GLOWED", 1, { px: 86, col: Y }), sub("FACTORIES ALL NIGHT", 2, { px: 64, col: O })] },
  { els: [w('city', 2, { dark: 1, t0: 5 }), st("SLEEP · WORK · PLAY", 10, { px: 74, col: Y })] },
  { els: [w('india', 3, { plain: 1 }), st("100s OF MILLIONS WITHOUT IT", 2, { px: 52, col: R })] },
  { els: [w('things', 3, { t0: 4 }), st("SOMETHING ELSE…", 4, { px: 86, col: B })] },
  { els: [w('things', 1), st("A HUMAN VOICE", 4, { px: 86, col: Y })] },
  { els: [w('things', 1, { t0: 4 }), st('EPISODE 77', 0, { y: 380, px: 80, col: R }), ttl("THE TELEPHONE", 100, 560)] }
];
export const CLK = ["EVERY NIGHT", "THE STORY OF US", "BEFORE 1800", "1800", "1831", "TODAY", "1879", "1879", "1882", "AD 1880s", "AD 1890s", "AD 1900s", "AD 1900s", "TODAY", "AD 1840s", "AD 1876", "COMING NEXT"];
