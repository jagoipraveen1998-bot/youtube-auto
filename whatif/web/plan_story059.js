const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('mali', 3), st("HE GAVE AWAY SO MUCH GOLD", 2, { px: 56, col: Y }), sub("PRICES CHANGED", 9, { px: 64, col: R })] },
  { els: [w('mali', 2), st('EPISODE 59', 0, { col: R }), ttl("MANSA MUSA", 104)] },
  { els: [w('mali', 1), st("THE MALI EMPIRE", 5, { px: 86, col: Y }), sub("WEST AFRICA", 16, { px: 64, col: G })] },
  { els: [w('mali', 3, { t0: 6 }), st("GOLD", 6, { px: 86, col: Y }), sub("+ SALT", 8, { px: 64, col: B })] },
  { els: [w('silkroad', 0, { wx: 'wind' }), st("ACROSS THE SAHARA", 4, { px: 82, col: Y })] },
  { els: [w('mali', 2, { t0: 5 }), st("~1312", 1, { px: 86, col: Y }), sub("MANSA = KING", 6, { px: 64, col: G })] },
  { els: [w('mali', 0), st("1324: THE HAJJ", 1, { px: 86, col: Y }), sub("MALI → MECCA", 13, { px: 64, col: G })] },
  { els: [w('silkroad', 1, { wx: 'wind' }), st("THOUSANDS OF PEOPLE", 5, { px: 74, col: Y }), sub("CAMELS LOADED WITH GOLD", 9, { px: 61, col: O })] },
  { els: [w('silkroad', 3), st("CAIRO, EGYPT", 6, { px: 86, col: Y })] },
  { els: [w('mali', 3, { t0: 12 }), st("GOLD LOST VALUE", 8, { px: 86, col: R }), sub("FOR YEARS", 15, { px: 64, col: O })] },
  { els: [w('silkroad', 2), st("SCHOLARS + BUILDERS", 7, { px: 74, col: Y })] },
  { els: [w('mali', 0, { t0: 7 }), st("DJINGUEREBER MOSQUE", 4, { px: 74, col: Y }), sub("BUILT OF EARTH", 11, { px: 64, col: G })] },
  { els: [w('library', 0), st("TIMBUKTU", 1, { px: 86, col: Y }), sub("THOUSANDS OF BOOKS", 9, { px: 64, col: B })] },
  { els: [w('library', 3, { t0: 5 }), st("ON EUROPE'S MAP", 4, { px: 86, col: Y }), sub("HOLDING GOLD", 15, { px: 64, col: O })] },
  { els: [w('mali', 1, { t0: 8 }), st("RICHEST PERSON EVER?", 5, { px: 70, col: Y }), sub("NOBODY CAN MEASURE IT", 10, { px: 64, col: O })] },
  { els: [w('fireworks', 0), st("SOMETHING LOUDER", 11, { px: 86, col: R })] },
  { els: [w('fireworks', 1), st('EPISODE 60', 0, { y: 380, px: 80, col: R }), ttl("GUNPOWDER", 100, 560)] }
];
export const CLK = ["AD 1324", "THE STORY OF US", "AD 1300s", "AD 1300s", "AD 1300s", "AD 1312", "AD 1324", "AD 1324", "AD 1324", "AD 1324", "AD 1325", "AD 1327", "AD 1400s", "AD 1375", "AD 1324", "AD 1300s", "COMING NEXT"];
