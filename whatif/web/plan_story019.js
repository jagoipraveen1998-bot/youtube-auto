const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('gobekli', 0), st("7,000 YEARS OLDER", 4, { px: 82, col: Y }), sub("THAN THE GREAT PYRAMID", 10, { px: 64, col: O })] },
  { els: [w('gobekli', 1), st("BEFORE FARMING?", 13, { px: 86, col: O })] },
  { els: [w('gobekli', 0, { t0: 4 }), st('EPISODE 19', 0, { col: R }), ttl("GÖBEKLI TEPE", 104)] },
  { els: [w('gobekli', 5, { wx: 'mist', mound: 1, dig: 1 }), st("AN ORDINARY MOUND?", 13, { px: 78, col: Y })] },
  { els: [w('gobekli', 4, { dig: 1 }), st("RINGS OF PILLARS", 4, { px: 86, col: Y }), sub("SHAPED LIKE A “T”", 13, { px: 64, col: O })] },
  { els: [w('gobekli', 1, { dig: 1 }), st("5.5 METERS TALL", 4, { px: 86, col: Y }), sub("MANY TONNES", 12, { px: 64, col: O })] },
  { els: [w('gobekli', 6, { wx: 'wind' }), st("11,600 YEARS AGO", 4, { px: 86, col: R })] },
  { els: [w('gobekli', 6, { t0: 4 }), st("NO WRITING · NO METAL", 2, { px: 67, col: O }), sub("NO POTTERY", 7, { px: 64, col: Y })] },
  { els: [w('gobekli', 2), st("STONE PEOPLE", 8, { px: 86, col: Y }), sub("ARMS + HANDS", 10, { px: 64, col: G })] },
  { els: [w('gobekli', 3), st("FOXES · SNAKES · BOARS", 5, { px: 64, col: Y }), sub("VULTURES · SCORPIONS", 9, { px: 64, col: O })] },
  { els: [w('farm', 2), st("FARMS FIRST", 12, { px: 86, col: G }), sub("THEN MONUMENTS", 10, { px: 64, col: Y })] },
  { els: [w('gobekli', 1, { t0: 3 }), st("HUNTER-GATHERERS", 9, { px: 86, col: Y })] },
  { els: [w('gobekli', 0, { night: 1 }), st("GATHERINGS · FEASTS", 6, { px: 74, col: O }), sub("CEREMONIES", 9, { px: 64, col: Y })] },
  { els: [w('gobekli', 0, { night: 1, t0: 5 }), st("CROWDS NEED FOOD", 17, { px: 86, col: O }), sub("SO… FARMING?", 13, { px: 64, col: G })] },
  { els: [w('gobekli', 4, { wx: 'mist' }), st("OLDEST KNOWN", 4, { px: 86, col: Y })] },
  { els: [w('gobekli', 0, { dig: 1 }), st("STILL BEING DUG UP", 2, { px: 78, col: G })] },
  { els: [w('catal', 3), st("REAL TOWNS", 8, { px: 86, col: Y })] },
  { els: [w('catal', 0), st('EPISODE 20', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST TOWNS", 93, 560)] }
];
export const CLK = ["9600 BC", "9600 BC", "THE STORY OF US", "TURKEY", "TURKEY", "TURKEY", "9600 BC", "9600 BC", "9600 BC", "9600 BC", "THE OLD IDEA", "THE IDEA FLIPPED", "9600 BC", "9600 BC", "9600 BC", "TODAY", "7000 BC", "COMING NEXT"];
