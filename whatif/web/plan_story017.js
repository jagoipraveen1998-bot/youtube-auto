const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('globe', 0, { lon: -100, lat: 40, R: 44 }), st("ONLY 13,000 YEARS?", 9, { px: 78, col: Y })] },
  { els: [w('savanna', 10), st("FOOTPRINTS", 4, { px: 86, col: Y })] },
  { els: [w('globe', 0, { lon: -140, lat: 55, ice: 1, shelf: 1 }), st('EPISODE 17', 0, { col: R }), ttl("REACHING THE AMERICAS", 67)] },
  { els: [w('globe', 0, { lon: -168, lat: 64, ice: 1, shelf: 1, R: 38 }), st("LOWER SEAS", 8, { px: 86, col: B }), sub("SIBERIA + ALASKA JOINED", 10, { px: 61, col: Y })] },
  { els: [w('iceage', 0, { wx: 'snow' }), st("BERINGIA", 3, { px: 86, col: Y }), sub("MAMMOTHS · BISON · HORSES", 10, { px: 56, col: G })] },
  { els: [w('icecamp', 6, { wx: 'wind', walk: 1, nodog: 1 }), st("INTO NORTH AMERICA", 9, { px: 78, col: Y })] },
  { els: [w('globe', 0, { lon: -130, lat: 58, ice: 1, shelf: 1, path: 'am' }), st("HOW? WHEN?", 1, { px: 86, col: O })] },
  { els: [w('savanna', 10, { t0: 8 }), st("WHITE SANDS", 1, { px: 86, col: Y }), sub("THOUSANDS OF PRINTS", 10, { px: 64, col: G })] },
  { els: [w('savanna', 10, { t0: 3 }), st("21,000-23,000 YEARS OLD", 10, { px: 61, col: R })] },
  { els: [w('savanna', 10, { t0: 6 }), st("TESTED AGAIN", 10, { px: 86, col: Y }), sub("SAME ANSWER", 17, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: -100, lat: 48, ice: 1, shelf: 1, R: 42 }), st("PEAK OF THE ICE AGE", 9, { px: 74, col: B })] },
  { els: [w('raft', 0, { wx: 'mist' }), st("BY BOAT?", 15, { px: 86, col: Y }), sub("THE PACIFIC COAST", 18, { px: 64, col: B })] },
  { els: [w('globe', 0, { lon: -75, lat: -10, path: 'am', spin: 4 }), st("ALL THE WAY SOUTH", 12, { px: 82, col: Y })] },
  { els: [w('globe', 0, { lon: -65, lat: -15, R: 42 }), st("TUNDRA · DESERT", 4, { px: 86, col: B }), sub("RAINFOREST · ANDES", 6, { px: 64, col: G })] },
  { els: [w('iceage', 1, { wx: 'mist' }), st("GIANT ANIMALS", 8, { px: 86, col: O }), sub("NOW, PEOPLE", 13, { px: 64, col: Y })] },
  { els: [w('farm', 0, { sow: 1 }), st("PLANT SEEDS", 16, { px: 86, col: G })] },
  { els: [w('farm', 0), st('EPISODE 18', 0, { y: 380, px: 80, col: R }), ttl("HOW FARMING BEGAN", 82, 560)] }
];
export const CLK = ["13,000 YEARS AGO?", "WAIT…", "THE STORY OF US", "THE ICE AGE", "THE ICE AGE", "THE ICE AGE", "THE ICE AGE", "NEW MEXICO", "AD 2021", "AD 2023", "21,000 YEARS AGO", "THE ICE AGE", "THOUSANDS OF YEARS", "THE AMERICAS", "THE AMERICAS", "12,000 YEARS AGO", "COMING NEXT"];
