const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('globe', 0, { lon: 60, lat: 18, spin: 6 }), st("8 BILLION PEOPLE", 5, { px: 86, col: Y }), sub("ONE SPECIES", 11, { px: 64, col: G })] },
  { els: [w('cave', 0, { sap: 1 }), st('EPISODE 13', 0, { col: R }), ttl("THE FIRST HOMO SAPIENS", 64)] },
  { els: [w('savanna', 4, { t0: 2 }), st("2017 · MOROCCO", 1, { px: 86, col: Y }), sub("JEBEL IRHOUD", 7, { px: 64, col: O })] },
  { els: [w('savanna', 2, { t0: 2 }), st("300,000 YEARS OLD", 3, { px: 82, col: Y }), sub("OLDEST OF OUR SPECIES", 9, { px: 64, col: G })] },
  { els: [w('cave', 1, { sap: 1 }), st("FACES LIKE OURS", 1, { px: 86, col: G }), sub("LONGER SKULLS", 13, { px: 64, col: O })] },
  { els: [w('globe', 0, { path: 'afr', lon: 12, lat: 2, R: 44, spin: 1 }), st("ONLY IN AFRICA", 8, { px: 86, col: Y })] },
  { els: [w('globe', 0, { path: 'out', lon: 48, lat: 18, spin: 5, pt: 9 }), st("60,000 YEARS AGO", 2, { px: 86, col: Y }), sub("INTO ASIA", 10, { px: 64, col: G })] },
  { els: [w('iceage', 11, { sap: 1 }), st("THEY SPREAD FAST", 2, { px: 86, col: Y })] },
  { els: [w('raft', 0, { wx: 'mist' }), st("AUSTRALIA", 10, { px: 86, col: Y }), sub("ACROSS OPEN SEA", 14, { px: 64, col: B })] },
  { els: [w('iceage', 12, { meet: 1 }), st("MET NEANDERTHALS", 7, { px: 86, col: Y }), sub("+ DENISOVANS", 16, { px: 64, col: O })] },
  { els: [w('raft', 0, { wx: 'wind', t0: 5 }), st("DENISOVAN DNA LIVES ON", 8, { px: 64, col: G })] },
  { els: [w('cave', 1, { sap: 1, k: 2 }), st("WHY SO SUCCESSFUL?", 5, { px: 78, col: O })] },
  { els: [w('cave', 0, { sap: 1, t0: 4 }), st("LANGUAGE + BIG NETWORKS", 4, { px: 61, col: Y }), sub("SHARE · TRADE · LEARN", 11, { px: 64, col: G })] },
  { els: [w('iceage', 11, { sap: 1, t0: 3, snow: 1 }), st("CLOTHES · NEEDLES · TOOLS", 3, { px: 56, col: Y })] },
  { els: [w('savanna', 5, { t0: 1 }), st("THE LAST HUMANS STANDING", 5, { px: 58, col: R })] },
  { els: [w('cave', 2, { wall: 'story' }), st("MAKING ART", 12, { px: 86, col: Y })] },
  { els: [w('cave', 5, { wall: 'lasc' }), st('EPISODE 14', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST ART", 100, 560)] }
];
export const CLK = ["TODAY", "THE STORY OF US", "AD 2017", "300,000 YEARS AGO", "300,000 YEARS AGO", "300,000 YEARS AGO", "60,000 YEARS AGO", "60,000 YEARS AGO", "50,000 YEARS AGO", "50,000 YEARS AGO", "TODAY", "THE BIG QUESTION", "OUR SUPERPOWER", "ICE AGE", "~40,000 YEARS AGO", "51,000 YEARS AGO", "COMING NEXT"];
