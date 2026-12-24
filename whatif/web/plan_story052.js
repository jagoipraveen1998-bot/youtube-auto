const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('holycity', 1), st("HOLY TO THREE RELIGIONS", 2, { px: 61, col: Y }), sub("~200 YEARS OF WAR", 11, { px: 64, col: R })] },
  { els: [w('holycity', 0), st('EPISODE 52', 0, { col: R }), ttl("THE CRUSADES", 104)] },
  { els: [w('holycity', 2), st("JERUSALEM", 0, { px: 86, col: Y }), sub("JEWS · CHRISTIANS · MUSLIMS", 4, { px: 52, col: B })] },
  { els: [w('constantinople', 0), st("1095: A CALL FOR HELP", 1, { px: 67, col: Y })] },
  { els: [w('medtown', 3, { wx: 'rain' }), st("POPE URBAN II", 0, { px: 86, col: Y }), sub("“MARCH EAST”", 8, { px: 64, col: O })] },
  { els: [w('castle', 2), st("TENS OF THOUSANDS", 0, { px: 82, col: Y }), sub("FAITH · LAND · ADVENTURE", 7, { px: 58, col: O })] },
  { els: [w('holycity', 1, { t0: 8 }), { t: 'shade', a: 0.4 }, st("1099", 1, { px: 86, col: R }), sub("MANY CIVILIANS KILLED", 7, { px: 64, col: R })] },
  { els: [w('castle', 1), st("CRUSADER STATES", 4, { px: 86, col: Y }), sub("HUGE CASTLES", 11, { px: 64, col: O })] },
  { els: [w('holycity', 0, { t0: 8 }), st("SALADIN", 4, { px: 86, col: G }), sub("RETAKES THE CITY", 11, { px: 64, col: Y })] },
  { els: [w('holycity', 3), st("RANSOM, THEN FREEDOM", 11, { px: 70, col: Y }), sub("RESPECTED BY ENEMIES", 14, { px: 64, col: G })] },
  { els: [w('castle', 0), st("RICHARD THE LIONHEART", 1, { px: 67, col: Y })] },
  { els: [w('holycity', 0, { t0: 16 }), st("A TRUCE", 4, { px: 86, col: G }), sub("PILGRIMS IN PEACE", 6, { px: 64, col: Y })] },
  { els: [w('constantinople', 1, { wx: 'storm' }), st("1204: IT GOES WRONG", 1, { px: 74, col: R }), sub("ATTACKING A CHRISTIAN CITY", 13, { px: 54, col: O })] },
  { els: [w('constantinople', 2), st("1291: ACRE FALLS", 8, { px: 86, col: R })] },
  { els: [w('silkroad', 0), st("SUFFERING ON EVERY SIDE", 1, { px: 61, col: O }), sub("BUT IDEAS TRAVELED", 12, { px: 64, col: G })] },
  { els: [w('steppe', 3), st("A NEW POWER", 9, { px: 86, col: Y })] },
  { els: [w('steppe', 0), st('EPISODE 53', 0, { y: 380, px: 80, col: R }), ttl("GENGHIS KHAN", 100, 560)] }
];
export const CLK = ["AD 1095–1291", "THE STORY OF US", "AD 1000s", "AD 1095", "AD 1095", "AD 1096", "AD 1099", "AD 1100s", "AD 1187", "AD 1187", "AD 1191", "AD 1192", "AD 1204", "AD 1291", "AD 1291", "AD 1200", "COMING NEXT"];
