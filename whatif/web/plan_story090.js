const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('things', 7), st("BILLIONS OF THEM", 3, { px: 86, col: Y })] },
  { els: [w('things', 5), st('EPISODE 90', 0, { col: R }), ttl("THE TRANSISTOR", 100)] },
  { els: [w('digital', 3), st("GLASS TUBES", 3, { px: 86, col: Y }), sub("BIG · HOT · FRAGILE", 7, { px: 64, col: R })] },
  { els: [w('lab', 0), st("BELL LABS · 1947", 1, { px: 86, col: Y })] },
  { els: [w('things', 5, { t0: 5 }), st("THE FIRST TRANSISTOR", 10, { px: 70, col: Y })] },
  { els: [w('things', 5, { t0: 9 }), st("A TINY SWITCH", 3, { px: 86, col: Y }), sub("ON / OFF", 13, { px: 64, col: G })] },
  { els: [w('things', 2), st("A POCKET RADIO", 17, { px: 86, col: Y })] },
  { els: [w('digital', 1), st("MANY ON ONE PIECE", 10, { px: 82, col: Y }), sub("SILICON", 17, { px: 64, col: B })] },
  { els: [w('digital', 1, { t0: 5 }), st("THE CHIP", 15, { px: 86, col: Y }), sub("KILBY + NOYCE", 6, { px: 64, col: B })] },
  { els: [w('digital', 1, { t0: 9 }), st("MOORE'S LAW", 4, { px: 86, col: Y }), sub("DOUBLING, AGAIN + AGAIN", 13, { px: 61, col: G })] },
  { els: [w('things', 6), st("1971", 4, { px: 86, col: Y }), sub("2,300 TRANSISTORS", 8, { px: 64, col: G })] },
  { els: [w('digital', 1, { t0: 2 }), st("100 BILLION+", 8, { px: 86, col: Y })] },
  { els: [w('lab', 3), st("A FEW DOZEN ATOMS WIDE", 8, { px: 64, col: B })] },
  { els: [w('digital', 5), st("ON OFF · 1 0", 2, { px: 86, col: Y }), sub("EVERY PHOTO · SONG · MESSAGE", 5, { px: 50, col: G })] },
  { els: [w('india', 3, { plain: 1 }), st("THE INDIAN ZERO", 3, { px: 86, col: Y })] },
  { els: [w('digital', 0), st("IT CAN FOLLOW ORDERS", 11, { px: 70, col: G })] },
  { els: [w('things', 6), st('EPISODE 91', 0, { y: 380, px: 80, col: R }), ttl("THE COMPUTER", 100, 560)] }
];
export const CLK = ["RIGHT NOW", "THE STORY OF US", "AD 1940s", "DECEMBER 1947", "DECEMBER 1947", "HOW IT WORKS", "1954", "AD 1950s", "1958–59", "1965", "1971", "TODAY", "TODAY", "1 + 0", "REMEMBER EP 47?", "NEXT STEP", "COMING NEXT"];
