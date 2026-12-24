const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('things', 0, { t0: 1 }), st("ONE IDEA CHANGED EVERYTHING", 2, { px: 52, col: Y })] },
  { els: [w('mill', 1), st('EPISODE 71', 0, { col: R }), ttl("THE STEAM ENGINE", 88)] },
  { els: [w('medtown', 1), st("MUSCLES · WIND · WATER", 6, { px: 64, col: Y })] },
  { els: [w('mill', 2), st("THE MINES KEPT FLOODING", 5, { px: 61, col: R })] },
  { els: [w('mill', 1, { t0: 4 }), st("1712", 1, { px: 86, col: Y }), sub("NEWCOMEN'S ENGINE", 4, { px: 64, col: O })] },
  { els: [w('mill', 2, { t0: 6 }), st("IT WASTED ITS HEAT", 4, { px: 78, col: R })] },
  { els: [w('mill', 1, { t0: 9 }), st("JAMES WATT", 3, { px: 86, col: Y })] },
  { els: [w('mill', 1, { t0: 14 }), st("A SEPARATE CHAMBER", 15, { px: 78, col: Y }), sub("TO COOL THE STEAM", 5, { px: 64, col: B })] },
  { els: [w('mill', 3), st("FAR LESS COAL", 3, { px: 86, col: G })] },
  { els: [w('mill', 1, { t0: 19 }), st("IT TURNS A WHEEL", 5, { px: 86, col: Y })] },
  { els: [w('mill', 0), st("ANY PLACE · ANY HOUR", 11, { px: 70, col: Y })] },
  { els: [w('steppe', 0), st("1 HORSE = 1 HORSEPOWER", 8, { px: 64, col: Y }), sub("HIS WAY TO SELL ENGINES", 1, { px: 61, col: G })] },
  { els: [w('things', 0, { t0: 2 }), st("60 WATTS?", 2, { px: 86, col: Y }), sub("NAMED AFTER JAMES WATT", 10, { px: 64, col: B })] },
  { els: [w('rail', 3), st("ENERGY THAT NEVER TIRES", 6, { px: 61, col: Y })] },
  { els: [w('mill', 3, { t0: 6 }), st("COAL HAD A COST", 4, { px: 86, col: R })] },
  { els: [w('mill', 2, { t0: 11 }), st("WHOLE TOWNS GREW", 1, { px: 86, col: O })] },
  { els: [w('mill', 0, { t0: 7 }), st('EPISODE 72', 0, { y: 380, px: 80, col: R }), ttl("THE FACTORY AGE", 93, 560)] }
];
export const CLK = ["AD 1700s", "THE STORY OF US", "AD 1700", "AD 1700", "AD 1712", "AD 1712", "AD 1764", "AD 1765", "AD 1776", "AD 1780s", "AD 1780s", "HORSEPOWER", "THE WATT", "AD 1800", "AD 1800", "AD 1800", "COMING NEXT"];
