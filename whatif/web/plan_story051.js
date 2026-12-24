const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('castle', 0), st("NOT JUST FOR SHOW", 6, { px: 82, col: Y }), sub("A MACHINE FOR DEFENSE", 14, { px: 64, col: R })] },
  { els: [w('castle', 1), st('EPISODE 51', 0, { col: R }), ttl("CASTLES & KNIGHTS", 82)] },
  { els: [w('rome', 1, { wx: 'mist' }), st("EUROPE BREAKS UP", 9, { px: 86, col: O })] },
  { els: [w('castle', 3), st("LOCAL LORDS", 0, { px: 86, col: Y }), sub("BUILD CASTLES", 11, { px: 64, col: G })] },
  { els: [w('castle', 1, { t0: 7 }), st("FIRST: WOOD + EARTH", 6, { px: 74, col: O }), sub("THEN: STONE", 18, { px: 64, col: Y })] },
  { els: [w('castle', 1, { t0: 14 }), st("THE MOAT", 5, { px: 86, col: B }), sub("STOPS TUNNELS", 10, { px: 64, col: Y })] },
  { els: [w('castle', 0, { t0: 12 }), st("ARROW SLITS", 0, { px: 86, col: Y }), sub("SHOOT OUT, STAY SAFE", 4, { px: 64, col: G })] },
  { els: [w('castle', 2), st("PAGE AT 7", 11, { px: 86, col: Y }), sub("SQUIRE → KNIGHT", 18, { px: 64, col: G })] },
  { els: [w('castle', 2, { wx: 'rain', t0: 4 }), st("~20 KG OF STEEL", 12, { px: 86, col: Y }), sub("COULD STILL RUN", 19, { px: 64, col: G })] },
  { els: [w('castle', 0, { t0: 6 }), st("LAND FOR LOYALTY", 1, { px: 86, col: Y })] },
  { els: [w('castle', 3, { t0: 6 }), st("MOST WERE PEASANTS", 8, { px: 78, col: O })] },
  { els: [w('castle', 3, { t0: 13 }), st("SERFS", 2, { px: 86, col: R }), sub("COULDN'T LEAVE", 4, { px: 64, col: O })] },
  { els: [w('medtown', 0), st("HEAVY PLOUGHS + WINDMILLS", 6, { px: 56, col: Y }), sub("TOWNS GROW", 11, { px: 64, col: G })] },
  { els: [w('medtown', 3), st("CATHEDRALS", 1, { px: 86, col: Y }), sub("FIRST UNIVERSITIES", 5, { px: 64, col: B })] },
  { els: [w('castle', 1, { t0: 20 }), st("GUNPOWDER", 1, { px: 86, col: R }), sub("WALLS CAN'T HOLD", 5, { px: 64, col: O })] },
  { els: [w('castle', 2, { t0: 8 }), st("KNIGHTS MARCH EAST", 8, { px: 78, col: Y })] },
  { els: [w('holycity', 0), st('EPISODE 52', 0, { y: 380, px: 80, col: R }), ttl("THE CRUSADES", 100, 560)] }
];
export const CLK = ["AD 1300", "THE STORY OF US", "AFTER AD 476", "AD 900s", "AD 1000–1200", "AD 1200", "AD 1200", "AD 1200", "AD 1400s", "AD 1200", "AD 1200", "AD 1200", "AD 1200", "AD 1088–1200s", "AD 1450", "AD 1096", "COMING NEXT"];
