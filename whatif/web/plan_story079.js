const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('sky', 2), st("SHORTER THAN THIS PLANE", 4, { px: 61, col: Y }), sub("IS WIDE", 7, { px: 64, col: O })] },
  { els: [w('sky', 0), st('EPISODE 79', 0, { col: R }), ttl("THE FIRST FLIGHT", 88)] },
  { els: [w('sky', 3), st("1783 · PARIS", 7, { px: 86, col: Y }), sub("HOT AIR BALLOON", 16, { px: 64, col: O })] },
  { els: [w('islands', 3), st("OTTO LILIENTHAL", 4, { px: 86, col: Y }), sub("~2,000 GLIDER FLIGHTS", 8, { px: 64, col: G })] },
  { els: [w('city', 0), st("A BICYCLE SHOP", 8, { px: 86, col: Y })] },
  { els: [w('sky', 1), st("ORVILLE + WILBUR WRIGHT", 0, { px: 61, col: Y }), sub("THE PROBLEM: CONTROL", 16, { px: 64, col: R })] },
  { els: [w('lab', 0), st("A WIND TUNNEL IN A BOX", 3, { px: 64, col: Y }), sub("200 LITTLE WINGS", 14, { px: 64, col: G })] },
  { els: [w('sky', 1, { t0: 5 }), st("OWN ENGINE · OWN PROPELLERS", 5, { px: 52, col: Y })] },
  { els: [w('sky', 0, { t0: 1 }), st("17 DECEMBER 1903", 2, { px: 86, col: Y }), sub("ORVILLE TAKES OFF", 15, { px: 64, col: G })] },
  { els: [w('sky', 0, { t0: 2.5 }), st("12 SECONDS", 0, { px: 86, col: Y }), sub("36 METERS", 2, { px: 64, col: G })] },
  { els: [w('sky', 1, { t0: 9 }), st("59 SECONDS", 10, { px: 86, col: Y })] },
  { els: [w('city', 1), st("HARDLY NOTICED", 2, { px: 86, col: O })] },
  { els: [w('sky', 1, { t0: 3 }), st("LOUIS BLÉRIOT · 1909", 4, { px: 70, col: Y }), sub("ACROSS THE CHANNEL", 7, { px: 64, col: B })] },
  { els: [w('space', 2), st("66 YEARS LATER", 2, { px: 86, col: Y }), sub("THE MOON", 10, { px: 64, col: B })] },
  { els: [w('sky', 2, { t0: 6 }), st("MILLIONS IN THE AIR", 1, { px: 74, col: Y })] },
  { els: [w('front', 1), st("IT WAS WAR", 13, { px: 86, col: R })] },
  { els: [w('front', 0), st('EPISODE 80', 0, { y: 380, px: 80, col: R }), ttl("WORLD WAR ONE", 100, 560)] }
];
export const CLK = ["TODAY", "THE STORY OF US", "1783", "AD 1890s", "OHIO", "AD 1900", "1901", "1903", "17 DEC 1903", "17 DEC 1903", "17 DEC 1903", "DEC 1903", "1909", "1969", "TODAY", "1914", "COMING NEXT"];
