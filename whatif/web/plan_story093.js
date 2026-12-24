const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('things', 8), st("OVER 1 KG", 7, { px: 86, col: Y }), sub("10 HOURS TO CHARGE", 10, { px: 64, col: R })] },
  { els: [w('things', 7), st('EPISODE 93', 0, { col: R }), ttl("THE SMARTPHONE", 100)] },
  { els: [w('city', 3), st("MARTIN COOPER · 1973", 1, { px: 70, col: Y }), sub("THE FIRST CALL", 13, { px: 64, col: G })] },
  { els: [w('city', 2), st("HE CALLED HIS RIVAL", 3, { px: 74, col: Y })] },
  { els: [w('things', 8, { t0: 5 }), st("ONLY FOR THE RICH", 8, { px: 82, col: O })] },
  { els: [w('things', 6), st("\"MERRY CHRISTMAS\"", 11, { px: 82, col: Y }), sub("THE FIRST TEXT", 6, { px: 64, col: G })] },
  { els: [w('things', 8, { t0: 3 }), st("IBM SIMON · 1994", 1, { px: 86, col: Y }), sub("TOUCHSCREEN", 9, { px: 64, col: G })] },
  { els: [w('things', 7, { t0: 1 }), st("THE IPHONE · 2007", 2, { px: 82, col: Y })] },
  { els: [w('things', 7, { t0: 5 }), st("ANDROID", 6, { px: 86, col: G }), sub("APP STORES", 10, { px: 64, col: Y })] },
  { els: [w('digital', 5), st("CAMERA · MAP · BANK · TV", 2, { px: 58, col: Y })] },
  { els: [w('india', 3, { plain: 1 }), st("STRAIGHT TO MOBILE", 12, { px: 78, col: Y })] },
  { els: [w('city', 3, { t0: 5 }), st("TEA + VEGETABLES BY PHONE", 9, { px: 56, col: Y })] },
  { els: [w('space', 7), st("MORE CONNECTIONS THAN PEOPLE", 3, { px: 50, col: Y })] },
  { els: [w('digital', 5, { t0: 6 }), st("IT STEALS OUR ATTENTION", 9, { px: 61, col: R })] },
  { els: [w('jungle', 0), st("LOOK UP FOR A MINUTE", 4, { px: 70, col: G })] },
  { els: [w('green', 0), st("GETTING WARMER", 10, { px: 86, col: R })] },
  { els: [w('green', 1), st('EPISODE 94', 0, { y: 380, px: 80, col: R }), ttl("OUR CHANGING PLANET", 74, 560)] }
];
export const CLK = ["1983", "THE STORY OF US", "3 APRIL 1973", "3 APRIL 1973", "AD 1980s", "3 DECEMBER 1992", "1994", "2007", "2008", "AD 2010s", "AD 2010s", "TODAY", "TODAY", "TODAY", "AFTER THIS VIDEO", "TODAY", "COMING NEXT"];
