const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('siege', 0), st("1,000 YEARS UNBROKEN", 2, { px: 70, col: Y }), sub("THEN: GIANT CANNONS", 13, { px: 64, col: R })] },
  { els: [w('siege', 2), st('EPISODE 57', 0, { col: R }), ttl("THE FALL OF CONSTANTINOPLE", 54)] },
  { els: [w('constantinople', 1), st("1453", 1, { px: 86, col: Y }), sub("LITTLE MORE THAN A CITY", 7, { px: 61, col: O })] },
  { els: [w('constantinople', 3), st("THE OTTOMAN TURKS", 8, { px: 82, col: R })] },
  { els: [w('siege', 1), st("MEHMED II", 2, { px: 86, col: Y }), sub("ONLY 21 YEARS OLD", 6, { px: 64, col: G })] },
  { els: [w('siege', 1, { t0: 5 }), st("ORBAN'S GIANT CANNON", 3, { px: 70, col: Y }), sub("HUNDREDS OF KILOS", 16, { px: 64, col: R })] },
  { els: [w('siege', 2, { wx: 'mist', t0: 7 }), st("~7–8,000 DEFENDERS", 4, { px: 78, col: B }), sub("AGAINST A HUGE ARMY", 11, { px: 64, col: R })] },
  { els: [w('constantinople', 2), st("AN IRON CHAIN", 5, { px: 86, col: Y }), sub("ACROSS THE HARBOR", 7, { px: 64, col: B })] },
  { els: [w('siege', 3), st("SHIPS OVER A HILL", 7, { px: 82, col: Y }), sub("ON GREASED LOGS", 13, { px: 64, col: G })] },
  { els: [w('siege', 0, { wx: 'rain', t0: 6 }), st("53 DAYS", 3, { px: 86, col: R })] },
  { els: [w('siege', 0, { wx: 'storm', t0: 10 }), { t: 'shade', a: 0.2 }, st("29 MAY 1453", 2, { px: 86, col: R }), sub("THE LAST EMPEROR FALLS", 10, { px: 64, col: Y })] },
  { els: [w('constantinople', 1, { t0: 8 }), st("THE NEW CAPITAL", 9, { px: 86, col: Y }), sub("REBUILDING BEGINS", 13, { px: 64, col: G })] },
  { els: [w('constantinople', 0), st("HAGIA SOPHIA", 1, { px: 86, col: Y }), sub("BECOMES A MOSQUE", 5, { px: 64, col: B })] },
  { els: [w('library', 3), st("SCHOLARS TO ITALY", 2, { px: 82, col: Y }), sub("WITH ANCIENT BOOKS", 7, { px: 64, col: G })] },
  { els: [w('caribbean', 0), st("TRADE ROUTES SHIFT", 2, { px: 78, col: Y }), sub("A NEW WAY TO ASIA?", 12, { px: 64, col: B })] },
  { els: [w('junks', 0), st("CHINA WAS FIRST", 1, { px: 86, col: R }), sub("FAR BIGGER SHIPS", 7, { px: 64, col: Y })] },
  { els: [w('junks', 2), st('EPISODE 58', 0, { y: 380, px: 80, col: R }), ttl("CHINA'S TREASURE FLEET", 64, 560)] }
];
export const CLK = ["AD 1453", "THE STORY OF US", "AD 1453", "AD 1453", "AD 1453", "AD 1453", "AD 1453", "AD 1453", "AD 1453", "AD 1453", "29 MAY 1453", "AD 1453", "AD 1453", "AD 1453", "AD 1490s", "AD 1405", "COMING NEXT"];
