const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('digital', 3), st("COMPUTER = A JOB", 7, { px: 86, col: Y })] },
  { els: [w('things', 6), st('EPISODE 91', 0, { col: R }), ttl("THE COMPUTER", 104)] },
  { els: [w('mill', 1), st("CHARLES BABBAGE", 4, { px: 86, col: Y }), sub("NEVER FINISHED", 12, { px: 64, col: R })] },
  { els: [w('scriptorium', 0), st("ADA LOVELACE", 1, { px: 86, col: Y }), sub("FIRST PROGRAM", 12, { px: 64, col: G })] },
  { els: [w('digital', 2), st("ALAN TURING · 1936", 1, { px: 78, col: Y }), sub("ONE MACHINE, ANY PROBLEM", 6, { px: 58, col: B })] },
  { els: [w('things', 3), st("BREAKING SECRET CODES", 7, { px: 67, col: Y })] },
  { els: [w('digital', 3, { t0: 5 }), st("ENIAC", 7, { px: 86, col: Y }), sub("~30 TONS", 13, { px: 64, col: R })] },
  { els: [w('digital', 3, { t0: 9 }), st("6 WOMEN PROGRAMMED IT", 0, { px: 67, col: Y }), sub("NOBODY KNEW THEM", 7, { px: 64, col: O })] },
  { els: [w('things', 6, { t0: 1 }), st("GRACE HOPPER", 2, { px: 86, col: Y }), sub("CODE IN WORDS", 9, { px: 64, col: G })] },
  { els: [w('digital', 1), st("EVERYTHING SHRANK", 6, { px: 82, col: Y })] },
  { els: [w('things', 6, { t0: 5 }), st("GARAGES + BEDROOMS", 10, { px: 78, col: Y })] },
  { els: [w('city', 2, { dark: 1 }), st("ONE FOR EVERY DESK", 11, { px: 78, col: Y })] },
  { els: [w('digital', 5), st("WINDOWS · ICONS · MOUSE", 0, { px: 61, col: Y })] },
  { els: [w('city', 3), st("SCHOOLS · SHOPS · HOMES", 7, { px: 61, col: G })] },
  { els: [w('things', 6, { t0: 9 }), st("BUT ALONE", 9, { px: 86, col: B })] },
  { els: [w('digital', 0), st("WHAT IF THEY COULD TALK?", 7, { px: 58, col: Y })] },
  { els: [w('digital', 4), st('EPISODE 92', 0, { y: 380, px: 80, col: R }), ttl("THE INTERNET", 100, 560)] }
];
export const CLK = ["BEFORE 1940", "THE STORY OF US", "AD 1830s", "1843", "1936", "1939–1945", "1945", "1945", "AD 1950s", "AD 1960s", "AD 1970s", "AD 1980s", "AD 1980s", "AD 1990s", "AD 1990s", "AD 1990s", "COMING NEXT"];
