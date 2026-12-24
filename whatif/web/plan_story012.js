const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cave', 1), st("1–2% NEANDERTHAL DNA", 8, { px: 70, col: Y })] },
  { els: [w('iceage', 11, { wx: 'snow' }), st("WHO WERE THEY?", 1, { px: 86, col: O })] },
  { els: [w('cave', 0), st('EPISODE 12', 0, { col: R }), ttl("THE NEANDERTHALS", 88)] },
  { els: [w('iceage', 11, { go: 1 }), st("EUROPE + WESTERN ASIA", 3, { px: 67, col: Y })] },
  { els: [w('iceage', 11, { wx: 'snow', t0: 3 }), st("BUILT FOR THE COLD", 2, { px: 78, col: B }), sub("SHORT + STRONG", 6, { px: 64, col: Y })] },
  { els: [w('cave', 1, { k: 1 }), st("BRAINS AS BIG AS OURS", 1, { px: 67, col: Y })] },
  { els: [w('iceage', 12), st("HUNTED BISON + DEER", 1, { px: 74, col: O }), sub("OFTEN UP CLOSE", 10, { px: 64, col: R })] },
  { els: [w('cave', 0, { haft: 1 }), st("SKILLED TOOLS + FIRE", 2, { px: 70, col: Y }), sub("GLUE FROM BIRCH TAR", 9, { px: 64, col: O })] },
  { els: [w('cave', 0, { care: 1, t0: 4 }), st("CARED FOR THE INJURED", 1, { px: 67, col: G }), sub("OLD WOUNDS HEALED", 13, { px: 64, col: Y })] },
  { els: [w('cave', 4), st("BURIED THEIR DEAD", 2, { px: 82, col: Y })] },
  { els: [w('iceage', 11, { sap: 1 }), st("OUR SPECIES ARRIVES", 2, { px: 74, col: G })] },
  { els: [w('cave', 1, { two: 1 }), st("THEY MET", 6, { px: 86, col: Y }), sub("AND HAD CHILDREN", 10, { px: 64, col: G })] },
  { els: [w('iceage', 11, { wx: 'mist', go: 1, t0: 4, snow: 1 }), st("THEN THEY DISAPPEAR", 7, { px: 74, col: R })] },
  { els: [w('globe', 0, { ice: 0.7, lon: 25, lat: 45, R: 44, shelf: 0.6 }), st("WHY?", 0, { px: 86, col: O }), sub("NOBODY KNOWS FOR SURE", 1, { px: 64, col: Y })] },
  { els: [w('iceage', 12, { t0: 3, snow: 1 }), st("NO SINGLE REASON", 6, { px: 86, col: O })] },
  { els: [w('cave', 1, { k: 3 }), st("NOT DIM CAVEMEN", 2, { px: 86, col: R }), sub("ANOTHER WAY TO BE HUMAN", 7, { px: 61, col: G })] },
  { els: [w('cave', 1, { sap: 1 }), st("THE NEWCOMERS?", 4, { px: 86, col: Y })] },
  { els: [w('cave', 1, { sap: 1, k: 1 }), st('EPISODE 13', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST HOMO SAPIENS", 64, 560)] }
];
export const CLK = ["IN YOUR DNA", "400,000–40,000 YEARS AGO", "THE STORY OF US", "400,000–40,000 YEARS AGO", "ICE AGE EUROPE", "ICE AGE EUROPE", "ICE AGE EUROPE", "ICE AGE EUROPE", "ICE AGE EUROPE", "ICE AGE EUROPE", "~45,000 YEARS AGO", "~45,000 YEARS AGO", "40,000 YEARS AGO", "40,000 YEARS AGO", "40,000 YEARS AGO", "NEANDERTHALS", "300,000 YEARS AGO", "COMING NEXT"];
