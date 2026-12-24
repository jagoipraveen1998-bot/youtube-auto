const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 9), st("AS BRIGHT AS THE MOON", 12, { px: 67, col: Y }), sub("SEEN AT NOON", 23, { px: 64, col: O })] },
  { els: [w('stars', 0), st('EPISODE 18', 0, { col: R }), ttl("100,000 YEARS", 104)] },
  { els: [w('cosmos', 9, { t0: -1 }), st("ORION'S SHOULDER", 2, { px: 86, col: Y })] },
  { els: [w('cosmos', 4), st("OLD + ENORMOUS", 1, { px: 86, col: O })] },
  { els: [w('cosmos', 9, { t0: 0.4 }), st("LIKELY", 0, { px: 86, col: Y }), sub("A SUPERNOVA", 11, { px: 64, col: R })] },
  { els: [w('cosmos', 9, { t0: 3 }), st("TOO FAR TO HURT US", 2, { px: 78, col: G })] },
  { els: [w('space', 7), st("CHANGED TOO", 7, { px: 86, col: Y })] },
  { els: [w('green', 1), st("DELAYED BY OUR GAS?", 23, { px: 74, col: O })] },
  { els: [w('space', 7, { lon: -60 }), st("ALMOST GONE", 12, { px: 86, col: R })] },
  { els: [w('savanna', 0), st("A GUESS", 3, { px: 86, col: O }), sub("A LITTLE DIFFERENT", 8, { px: 64, col: Y })] },
  { els: [w('lab', 4), st("CHANGED ON PURPOSE?", 7, { px: 74, col: Y })] },
  { els: [w('space', 6), st("THE FOOTPRINTS REMAIN", 6, { px: 67, col: G })] },
  { els: [w('space', 4), st("STILL FLYING", 12, { px: 86, col: B })] },
  { els: [w('space', 4, { t0: 5 }), st("PASSING ANOTHER STAR", 10, { px: 70, col: Y })] },
  { els: [w('things', 2), st("MUSIC · VOICES · A KISS", 3, { px: 61, col: Y })] },
  { els: [w('stars', 0, { t0: 5 }), st("\"WE WERE HERE\"", 14, { px: 86, col: G })] },
  { els: [w('cosmos', 6), st('EPISODE 19', 0, { y: 380, px: 80, col: R }), ttl("ONE GIANT CONTINENT", 74, 560)] }
];
export const CLK = ["ONE NIGHT", "THE STORY OF TOMORROW", "BETELGEUSE", "BETELGEUSE", "WITHIN ~100,000 YEARS", "DON'T WORRY", "OUR PLANET", "THE NEXT ICE AGE", "NIAGARA FALLS", "PEOPLE", "PEOPLE", "THE MOON", "IN THE DARK", "~40,000 YEARS", "THE GOLDEN RECORD", "THE MESSAGE", "COMING NEXT"];
