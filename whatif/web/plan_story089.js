const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('wall', 1), st("A MISTAKE", 1, { px: 86, col: Y })] },
  { els: [w('wall', 0), st('EPISODE 89', 0, { col: R }), ttl("THE BERLIN WALL", 93)] },
  { els: [w('globe', 0, { lon: 11, lat: 51, spin: 2 }), st("EAST · WEST", 7, { px: 86, col: Y })] },
  { els: [w('wall', 0, { t0: 5 }), st("BERLIN: DIVIDED TOO", 2, { px: 74, col: Y })] },
  { els: [w('rail', 1), st("MILLIONS LEFT THE EAST", 0, { px: 64, col: Y })] },
  { els: [w('wall', 2), st("13 AUGUST 1961", 5, { px: 86, col: R }), sub("BARBED WIRE", 13, { px: 64, col: O })] },
  { els: [w('wall', 2, { t0: 5 }), st("OVERNIGHT", 10, { px: 86, col: R })] },
  { els: [w('wall', 0, { t0: 9 }), st("155 KILOMETERS", 10, { px: 86, col: Y })] },
  { els: [w('wall', 2, { t0: 9 }), st("~5,000 ESCAPED", 1, { px: 86, col: G }), sub("140+ DIED", 12, { px: 64, col: R })] },
  { els: [w('city', 1), st("MARCHING PEACEFULLY", 14, { px: 74, col: Y })] },
  { els: [w('digital', 5), st("\"IMMEDIATELY\"", 22, { px: 86, col: R })] },
  { els: [w('wall', 1, { t0: 3 }), st("THOUSANDS RUSHED", 8, { px: 86, col: Y })] },
  { els: [w('wall', 1, { t0: 7 }), st("THE GATES OPEN", 9, { px: 86, col: G })] },
  { els: [w('wall', 3), st("STRANGERS HUGGED", 0, { px: 86, col: Y }), sub("DANCING ON THE WALL", 3, { px: 64, col: G })] },
  { els: [w('wall', 3, { t0: 6 }), st("ONE GERMANY", 5, { px: 86, col: Y }), sub("USSR ENDS · 1991", 9, { px: 64, col: R })] },
  { els: [w('digital', 1), st("A QUIET REVOLUTION", 7, { px: 78, col: B })] },
  { els: [w('things', 5), st('EPISODE 90', 0, { y: 380, px: 80, col: R }), ttl("THE TRANSISTOR", 100, 560)] }
];
export const CLK = ["9 NOV 1989", "THE STORY OF US", "1949", "1949", "AD 1950s", "13 AUGUST 1961", "AUGUST 1961", "1961–1989", "1961–1989", "1989", "9 NOVEMBER 1989", "9 NOVEMBER 1989", "9 NOVEMBER 1989", "9 NOVEMBER 1989", "1990–1991", "MEANWHILE…", "COMING NEXT"];
