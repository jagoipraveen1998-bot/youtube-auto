const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 4), st("1 IN 4: NO JOB", 4, { px: 86, col: R })] },
  { els: [w('things', 9), st('EPISODE 82', 0, { col: R }), ttl("THE GREAT DEPRESSION", 70)] },
  { els: [w('city', 0, { dark: 1 }), st("JAZZ · CINEMA · CARS", 7, { px: 70, col: Y })] },
  { els: [w('city', 1), st("SHARES GO UP AND UP", 5, { px: 74, col: G }), sub("WITH BORROWED MONEY", 13, { px: 64, col: R })] },
  { els: [w('things', 9, { t0: -3 }), st("ONLY ON PAPER", 9, { px: 86, col: O })] },
  { els: [w('things', 9, { t0: 1 }), st("OCTOBER 1929", 1, { px: 86, col: R }), sub("FORTUNES VANISHED", 11, { px: 64, col: O })] },
  { els: [w('city', 4, { t0: 4 }), st("GET OUR MONEY OUT!", 3, { px: 78, col: Y }), sub("THOUSANDS OF BANKS FAILED", 10, { px: 56, col: R })] },
  { els: [w('mill', 2), st("FACTORIES STOP", 1, { px: 86, col: R })] },
  { els: [w('globe', 0, { lon: -40, lat: 20, spin: 24 }), st("IT SPREAD EVERYWHERE", 11, { px: 70, col: R })] },
  { els: [w('farm', 0), st("CROPS WORTH NOTHING", 10, { px: 74, col: O })] },
  { els: [w('green', 2, { wx: 'wind' }), st("THE DUST BOWL", 6, { px: 86, col: O })] },
  { els: [w('wheels', 5), st("THE NEW DEAL", 10, { px: 86, col: Y }), sub("JOBS · ROADS · DAMS", 12, { px: 64, col: G })] },
  { els: [w('city', 1, { t0: 5 }), st("PROTECT SAVINGS", 4, { px: 86, col: Y }), sub("HELP PEOPLE", 7, { px: 64, col: G })] },
  { els: [w('front', 3), st("FEAR GREW FASTER", 4, { px: 86, col: R })] },
  { els: [w('city', 4, { t0: 9 }), st("SOMEONE TO BLAME", 5, { px: 86, col: R }), sub("\"SIMPLE ANSWERS\"", 10, { px: 64, col: O })] },
  { els: [w('front', 1, { wx: 'storm' }), st("GERMANY · 1933", 1, { px: 86, col: R })] },
  { els: [w('front', 3), st('EPISODE 83', 0, { y: 380, px: 80, col: R }), ttl("WORLD WAR TWO", 100, 560)] }
];
export const CLK = ["1933", "THE STORY OF US", "AD 1920s", "AD 1920s", "1929", "OCTOBER 1929", "1930", "1931", "1931", "AD 1930s", "AD 1930s", "1933", "THE LESSON", "AD 1930s", "AD 1930s", "1933", "COMING NEXT"];
