const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('space', 7), st("2 POSSIBLE EARTHS", 7, { px: 82, col: Y })] },
  { els: [w('green', 1), st('EPISODE 15', 0, { col: R }), ttl("TWO EARTHS", 104)] },
  { els: [w('green', 2), st("+2.8°C", 13, { px: 86, col: R })] },
  { els: [w('iceage', 0), st("ICE AGE: ONLY 5–6°C COLDER", 12, { px: 54, col: B })] },
  { els: [w('green', 2, { t0: 4 }), st("DANGEROUS SUMMERS", 2, { px: 82, col: R }), sub("MOST REEFS GONE", 11, { px: 64, col: O })] },
  { els: [w('green', 1, { t0: 0.5 }), st("SEA: +½ METER OR MORE", 8, { px: 67, col: B })] },
  { els: [w('india', 1), st("MILLIONS HAD TO MOVE", 0, { px: 70, col: R })] },
  { els: [w('futcity', 0), st("A SECOND EARTH", 4, { px: 86, col: G })] },
  { els: [w('green', 0), st("CUT POLLUTION FAST", 4, { px: 78, col: G }), sub("STILL HOTTER FIRST", 11, { px: 64, col: O })] },
  { els: [w('green', 3), st("THE HEATING STOPS", 10, { px: 82, col: G })] },
  { els: [w('futcity', 1), st("BACK TOWARDS 1.5°C", 5, { px: 78, col: G })] },
  { els: [w('futcity', 0, { t0: 5 }), st("QUIET · CLEAN · GREEN", 3, { px: 67, col: G })] },
  { els: [w('ship', 0), st("NOT PERFECT", 3, { px: 86, col: O }), sub("CHILDREN PLAY OUTSIDE", 12, { px: 64, col: G })] },
  { els: [w('mill', 3), st("WE WALK TOWARDS THE FIRST", 15, { px: 56, col: R })] },
  { els: [w('wheels', 5), st("THE WHEEL IS TURNING", 13, { px: 70, col: Y })] },
  { els: [w('robot', 0), st("WHAT WILL WE TELL THEM?", 13, { px: 61, col: Y })] },
  { els: [w('colony', 0), st('EPISODE 16', 0, { y: 380, px: 80, col: R }), ttl("BORN ON MARS", 100, 560)] }
];
export const CLK = ["2100", "THE STORY OF TOMORROW", "EARTH ONE", "REMEMBER", "EARTH ONE", "EARTH ONE", "EARTH ONE", "EARTH TWO", "EARTH TWO", "AROUND 2050", "2100", "EARTH TWO", "EARTH TWO", "TODAY", "TODAY", "2100", "COMING NEXT"];
