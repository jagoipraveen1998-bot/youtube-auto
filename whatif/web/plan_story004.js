const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cret', 0), st("66 MILLION YEARS AGO", 0, { px: 70, col: Y }), sub("ONE ORDINARY DAY", 4, { px: 64, col: R })] },
  { els: [w('cret', 4, { mode: 'burn' }), st("A FEW HOURS", 9, { px: 86, col: R })] },
  { els: [w('globe', 0, { pan: 0.3, ast: 1, lon: -40 }), st('EPISODE 4', 0, { col: R }), ttl("THE DAY THE ASTEROID HIT", 58)] },
  { els: [w('cret', 1, { wx: 'mist' }), st("T. REX", 6, { px: 86, col: R }), sub("TRICERATOPS", 9, { px: 64, col: Y })] },
  { els: [w('cret', 2), st("FLOWERS EVERYWHERE", 0, { px: 78, col: Y }), sub("SMALL MAMMALS HIDE", 3, { px: 64, col: G })] },
  { els: [w('cret', 3, { bol: 1 }), st("12 KM WIDE", 5, { px: 86, col: R })] },
  { els: [w('globe', 0, { pan: 0.3, ast: 1, lon: -60, lat: 18, t0: 4 }), st("20x FASTER THAN A BULLET", 3, { px: 58, col: R })] },
  { els: [w('globe', 0, { pan: 0.3, imp: 2, lon: -75, lat: 18, R: 42 }), st("NEAR MEXICO", 9, { px: 86, col: Y })] },
  { els: [w('globe', 0, { pan: 0.3, imp: 0.3, lon: -82, lat: 20, R: 30, spin: 0 }), st("30 KM DEEP", 7, { px: 86, col: R })] },
  { els: [w('globe', 0, { pan: 0.3, imp: -3, lon: -84, lat: 20, R: 34, spin: 0 }), st("180 KM CRATER", 6, { px: 86, col: Y }), sub("CHICXULUB", 16, { px: 64, col: O })] },
  { els: [w('globe', 0, { pan: 0.3, imp: -8, lon: -60, lat: 15, R: 50 }), st("ROCK FLIES INTO SPACE", 7, { px: 67, col: R }), sub("THE SKY HEATS UP", 13, { px: 64, col: O })] },
  { els: [w('tsunami', 0), st("WILDFIRES", 0, { px: 86, col: O }), sub("GIANT TSUNAMI", 7, { px: 64, col: B })] },
  { els: [w('globe', 0, { pan: 0.3, imp: -16, ddark: 0.16, lon: -40, lat: 12 }), st("THE SUN BLOCKED", 4, { px: 86, col: R }), sub("DARK + COLD FOR YEARS", 11, { px: 64, col: B })] },
  { els: [w('cret', 5, { mode: 'dark' }), st("PLANTS STOP", 0, { px: 86, col: O }), sub("EVERYTHING STARVES", 4, { px: 64, col: R })] },
  { els: [w('cret', 5, { mode: 'dark', t0: 6 }), st("3 IN 4 SPECIES GONE", 1, { px: 74, col: R })] },
  { els: [w('cret', 6), st("SOME MADE IT", 1, { px: 86, col: G }), sub("BIRDS · TURTLES · MAMMALS", 5, { px: 56, col: Y })] },
  { els: [w('cret', 2, { t0: 5 }), st("THE AGE OF MAMMALS", 9, { px: 78, col: Y })] },
  { els: [w('paleo', 1), st('EPISODE 5', 0, { y: 380, px: 80, col: R }), ttl("HOW MAMMALS TOOK OVER", 67, 560)] }
];
export const CLK = ["66 MILLION YEARS AGO", "66 MILLION YEARS AGO", "THE STORY OF US", "66 MILLION YEARS AGO", "66 MILLION YEARS AGO", "66 MILLION YEARS AGO", "66 MILLION YEARS AGO", "IMPACT", "IMPACT", "IMPACT", "MINUTES LATER", "HOURS LATER", "MONTHS LATER", "YEARS LATER", "YEARS LATER", "SURVIVORS", "66 MILLION YEARS AGO", "COMING NEXT"];
