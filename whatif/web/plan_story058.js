const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('junks', 0), st("90 YEARS BEFORE COLUMBUS", 1, { px: 58, col: Y }), sub("HUNDREDS OF SHIPS", 7, { px: 64, col: R })] },
  { els: [w('junks', 2), st('EPISODE 58', 0, { col: R }), ttl("CHINA'S TREASURE FLEET", 64)] },
  { els: [w('china', 0), st("THE MING DYNASTY", 10, { px: 86, col: Y })] },
  { els: [w('fireworks', 0), st("THE YONGLE EMPEROR", 1, { px: 78, col: Y }), sub("SHOW CHINA'S POWER", 8, { px: 64, col: R })] },
  { els: [w('junks', 1), st("ADMIRAL ZHENG HE", 3, { px: 86, col: Y }), sub("FROM YUNNAN", 10, { px: 64, col: G })] },
  { els: [w('junks', 2, { t0: 8 }), st("1405", 6, { px: 86, col: Y }), sub("~27,000 MEN", 11, { px: 64, col: R })] },
  { els: [w('junks', 1, { t0: 7 }), st("TREASURE SHIPS", 5, { px: 86, col: Y }), sub("SIZE STILL DEBATED", 19, { px: 64, col: O })] },
  { els: [w('junks', 3), st("SILK · PORCELAIN · GOLD", 2, { px: 61, col: Y }), sub("GIFTS + TRADE", 8, { px: 64, col: G })] },
  { els: [w('junks', 0, { wx: 'wind', t0: 8 }), st("7 VOYAGES", 5, { px: 86, col: Y }), sub("ALL THE WAY TO AFRICA", 13, { px: 64, col: G })] },
  { els: [w('junks', 3, { t0: 7 }), st("CALICUT, INDIA", 1, { px: 86, col: Y }), sub("THE SPICE PORT", 9, { px: 64, col: O })] },
  { els: [w('junks', 4), st("A GIRAFFE IN CHINA!", 4, { px: 74, col: Y }), sub("“IT'S A QILIN!”", 16, { px: 64, col: G })] },
  { els: [w('junks', 2, { wx: 'storm', t0: 15 }), st("TRADE + PRESTIGE", 6, { px: 86, col: Y }), sub("BUT ALSO SOLDIERS", 12, { px: 64, col: R })] },
  { els: [w('junks', 1, { t0: 14 }), st("1433: THE LAST VOYAGE", 1, { px: 67, col: R })] },
  { els: [w('china', 1, { wx: 'mist' }), st("CHINA STOPPED", 2, { px: 86, col: R }), sub("COSTS + BORDER THREATS", 6, { px: 64, col: O })] },
  { els: [w('junks', 3, { wx: 'rain', t0: 14 }), st("LEFT TO ROT", 6, { px: 86, col: O }), sub("RECORDS LOST", 11, { px: 64, col: R })] },
  { els: [w('mali', 2), st("REAL WEALTH", 11, { px: 86, col: Y })] },
  { els: [w('mali', 0), st('EPISODE 59', 0, { y: 380, px: 80, col: R }), ttl("MANSA MUSA", 100, 560)] }
];
export const CLK = ["AD 1405", "THE STORY OF US", "AD 1400", "AD 1403", "AD 1405", "AD 1405", "AD 1405", "AD 1405", "AD 1405–1433", "AD 1406", "AD 1414", "AD 1400s", "AD 1433", "AD 1433", "AD 1450", "AD 1324", "COMING NEXT"];
