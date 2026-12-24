const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('taj', 0), st("MADE FOR LOVE", 6, { px: 86, col: Y }), sub("ONE OF THE RICHEST EMPIRES", 14, { px: 51, col: O })] },
  { els: [w('taj', 1), st('EPISODE 65', 0, { col: R }), ttl("THE MUGHALS", 96)] },
  { els: [w('steppe', 0), st("PANIPAT · 1526", 10, { px: 86, col: Y }), sub("BABUR", 2, { px: 64, col: O })] },
  { els: [w('taj', 3), st("AKBAR", 2, { px: 86, col: Y }), sub("EMPEROR AT 13", 7, { px: 64, col: G })] },
  { els: [w('steppe', 0, { wx: 'wind', t0: 6 }), st("WAR + ALLIANCES", 6, { px: 86, col: O })] },
  { els: [w('taj', 4), st("ENDED A TAX", 1, { px: 86, col: G }), sub("ALL FAITHS DEBATE", 9, { px: 64, col: Y })] },
  { els: [w('india', 1), st("~100 MILLION PEOPLE", 7, { px: 70, col: Y })] },
  { els: [w('silkroad', 2), st("THE FINEST COTTON", 5, { px: 78, col: Y })] },
  { els: [w('chola', 3), st("~1/4 OF THE WORLD", 6, { px: 78, col: Y }), sub("EVERYTHING MADE", 10, { px: 64, col: O })] },
  { els: [w('taj', 2, { wx: 'mist' }), st("1631", 1, { px: 86, col: Y }), sub("MUMTAZ MAHAL", 8, { px: 64, col: V2 })] },
  { els: [w('taj', 0, { t0: 8 }), st("THE TAJ MAHAL", 5, { px: 86, col: Y }), sub("~20,000 WORKERS", 11, { px: 64, col: O })] },
  { els: [w('india', 0), st("HEAVY TAXES", 7, { px: 86, col: R }), sub("MANY STAYED POOR", 10, { px: 64, col: O })] },
  { els: [w('steppe', 0, { wx: 'wind', t0: 10 }), st("LARGEST SIZE", 6, { px: 86, col: Y }), sub("WARS + REVOLTS", 11, { px: 64, col: R })] },
  { els: [w('taj', 1, { wx: 'mist', t0: 8 }), st("1707", 4, { px: 86, col: Y }), sub("IT BROKE APART", 9, { px: 64, col: R })] },
  { els: [w('taj', 2, { t0: 6 }), st("FOOD · LANGUAGE · ART", 6, { px: 63, col: G })] },
  { els: [w('optics', 0), st("ITALY", 2, { px: 86, col: Y })] },
  { els: [w('optics', 1), st('EPISODE 66', 0, { y: 380, px: 80, col: R }), ttl("GALILEO", 104, 560)] }
];
export const CLK = ["TODAY", "THE STORY OF US", "AD 1526", "AD 1556", "1556–1605", "AD 1575", "AD 1600", "AD 1600s", "AD 1600s", "AD 1631", "1632–1653", "AD 1600s", "1658–1707", "AD 1707", "TODAY", "AD 1609", "COMING NEXT"];
