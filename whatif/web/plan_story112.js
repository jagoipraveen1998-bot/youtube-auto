const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 5), st("ALMOST 10 BILLION", 4, { px: 82, col: Y }), sub("WHAT'S FOR DINNER?", 14, { px: 64, col: O })] },
  { els: [w('robot', 1), st('EPISODE 12', 0, { col: R }), ttl("DINNER IN 2050", 100)] },
  { els: [w('india', 0), st("ALMOST SURE", 0, { px: 86, col: G }), sub("1 BILLION+ MORE TO FEED", 8, { px: 61, col: Y })] },
  { els: [w('futcity', 0), st("LIKELY", 0, { px: 86, col: Y }), sub("2 IN 3 LIVE IN TOWNS", 1, { px: 64, col: B })] },
  { els: [w('green', 2), st("MORE HEAT · LESS WATER", 9, { px: 64, col: R })] },
  { els: [w('robot', 0), st("MOSTLY THE SAME FOOD", 9, { px: 70, col: G })] },
  { els: [w('farm', 0), st("NEW, TOUGHER CROPS", 5, { px: 78, col: G })] },
  { els: [w('robot', 1, { t0: 4 }), st("LIKELY", 0, { px: 86, col: Y }), sub("ROBOT FARMERS", 2, { px: 64, col: B })] },
  { els: [w('farm', 0, { t0: 5 }), st("MILLETS COME BACK", 0, { px: 82, col: Y }), sub("HARDLY ANY WATER", 13, { px: 64, col: B })] },
  { els: [w('lab', 2), st("MEAT FROM CELLS", 1, { px: 86, col: Y }), sub("STILL EXPENSIVE", 14, { px: 64, col: O })] },
  { els: [w('jungle', 0), st("2 BILLION EAT INSECTS", 3, { px: 67, col: Y }), sub("A GUESS", 16, { px: 64, col: O })] },
  { els: [w('robot', 0, { t0: 3 }), st("THE ANSWER IS AT HOME", 8, { px: 67, col: G })] },
  { els: [w('city', 2, { dark: 1 }), st("1 BILLION MEALS WASTED", 8, { px: 64, col: R })] },
  { els: [w('india', 3, { plain: 1 }), st("100s OF MILLIONS HUNGRY", 5, { px: 61, col: R })] },
  { els: [w('colony', 1), st("GROW + SHARE", 12, { px: 86, col: G }), sub("STOP WASTING", 16, { px: 64, col: Y })] },
  { els: [w('robot', 0, { t0: 6 }), st("AN EMPTY PLATE", 7, { px: 86, col: Y })] },
  { els: [w('cosmos', 3), st('EPISODE 13', 0, { y: 380, px: 80, col: R }), ttl("THE VISITOR OF 2061", 74, 560)] }
];
export const CLK = ["2050", "THE STORY OF TOMORROW", "2050", "2050", "2050", "2050", "2050", "2050", "2050", "2050", "TODAY", "TODAY", "EVERY DAY", "EVERY DAY", "THE ANSWER", "TONIGHT", "COMING NEXT"];
