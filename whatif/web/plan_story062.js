const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('florence', 0), st("ARTISTS · THINKERS · BANKERS", 5, { px: 50, col: Y }), sub("CHANGED HOW WE SEE", 9, { px: 64, col: G })] },
  { els: [w('florence', 1), st('EPISODE 62', 0, { col: R }), ttl("THE RENAISSANCE", 93)] },
  { els: [w('florence', 2), st("RENAISSANCE = REBIRTH", 2, { px: 67, col: Y }), sub("IT BEGAN IN ITALY", 6, { px: 64, col: G })] },
  { els: [w('florence', 0, { t0: 8 }), st("FLORENCE + VENICE", 2, { px: 82, col: Y }), sub("TRADE + BANKING", 9, { px: 64, col: O })] },
  { els: [w('florence', 2, { wx: 'mist', t0: 7 }), st("THE MEDICI", 4, { px: 86, col: Y }), sub("PAID THE ARTISTS", 5, { px: 64, col: G })] },
  { els: [w('athens', 0), st("GREECE + ROME", 8, { px: 86, col: Y }), sub("REDISCOVERED", 1, { px: 64, col: G })] },
  { els: [w('florence', 1, { t0: 7 }), st("BRUNELLESCHI'S DOME", 2, { px: 74, col: Y }), sub("NO NORMAL WOODEN FRAME", 10, { px: 64, col: O })] },
  { els: [w('florence', 3), st("PERSPECTIVE", 2, { px: 86, col: Y }), sub("FLAT LOOKS DEEP", 10, { px: 64, col: B })] },
  { els: [w('florence', 3, { t0: 7 }), st("LEONARDO DA VINCI", 0, { px: 82, col: Y }), sub("ART · BODIES · FLYING", 9, { px: 64, col: G })] },
  { els: [w('florence', 2, { t0: 14 }), st("MICHELANGELO", 0, { px: 86, col: Y }), sub("4 YEARS, ONE CEILING", 3, { px: 64, col: O })] },
  { els: [w('library', 3), st("ASKING QUESTIONS", 10, { px: 86, col: Y }), sub("LOOKING CLOSELY", 13, { px: 64, col: G })] },
  { els: [w('stars', 0), st("COPERNICUS, 1543", 3, { px: 86, col: Y }), sub("EARTH GOES AROUND THE SUN", 9, { px: 56, col: B })] },
  { els: [w('library', 1), st("VESALIUS, 1543", 3, { px: 86, col: Y }), sub("MAPPING THE BODY", 9, { px: 64, col: G })] },
  { els: [w('press', 0), st("IDEAS SPREAD NORTH", 3, { px: 78, col: Y }), sub("THANKS TO PRINTING", 9, { px: 64, col: G })] },
  { els: [w('castle', 3, { wx: 'rain' }), st("MOST WERE STILL FARMERS", 2, { px: 61, col: O })] },
  { els: [w('caribbean', 0), st("BOLDER SAILORS", 4, { px: 86, col: B }), sub("A FAMOUS MISTAKE", 16, { px: 64, col: R })] },
  { els: [w('caribbean', 1), st('EPISODE 63', 0, { y: 380, px: 80, col: R }), ttl("COLUMBUS", 100, 560)] }
];
export const CLK = ["AD 1450", "THE STORY OF US", "AD 1300s–1400s", "AD 1400s", "AD 1450", "AD 1450", "AD 1436", "AD 1425", "AD 1503", "AD 1508–1512", "AD 1500s", "AD 1543", "AD 1543", "AD 1500s", "AD 1500s", "AD 1492", "COMING NEXT"];
