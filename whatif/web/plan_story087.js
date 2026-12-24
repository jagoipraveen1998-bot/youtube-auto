const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('space', 1), st("SIZE OF A BEACH BALL", 10, { px: 70, col: Y })] },
  { els: [w('space', 0, { t0: 2 }), st('EPISODE 87', 0, { col: R }), ttl("THE SPACE RACE", 100)] },
  { els: [w('globe', 0, { lon: 100, lat: 55, spin: 30 }), st("USA", 12, { px: 86, col: B }), sub("SOVIET UNION", 16, { px: 64, col: R })] },
  { els: [w('wall', 0), st("THE COLD WAR", 10, { px: 86, col: Y })] },
  { els: [w('space', 0, { still: 1 }), st("SAME ROCKETS…", 3, { px: 86, col: Y }), sub("REACH SPACE", 12, { px: 64, col: B })] },
  { els: [w('space', 0), st("SPUTNIK", 11, { px: 86, col: Y }), sub("4 OCTOBER 1957", 2, { px: 64, col: R })] },
  { els: [w('things', 2), st("BEEP. BEEP. BEEP.", 7, { px: 82, col: G })] },
  { els: [w('space', 1, { t0: 6 }), st("LAIKA", 6, { px: 86, col: Y }), sub("SHE DID NOT SURVIVE", 17, { px: 64, col: R })] },
  { els: [w('space', 0, { t0: 1 }), st("NASA IS BORN", 10, { px: 86, col: B })] },
  { els: [w('space', 0, { t0: 2.5 }), st("YURI GAGARIN", 13, { px: 86, col: Y }), sub("FIRST HUMAN IN SPACE", 17, { px: 64, col: G })] },
  { els: [w('space', 5), st("108 MINUTES", 7, { px: 86, col: Y })] },
  { els: [w('space', 5, { t0: 6 }), st("VALENTINA TERESHKOVA", 3, { px: 70, col: Y }), sub("FIRST WOMAN IN SPACE", 7, { px: 64, col: G })] },
  { els: [w('digital', 3), st("KATHERINE JOHNSON", 5, { px: 82, col: Y }), sub("PATHS BY HAND", 10, { px: 64, col: B })] },
  { els: [w('optics', 1), st("MAN ON THE MOON", 13, { px: 86, col: Y }), sub("THIS DECADE!", 16, { px: 64, col: R })] },
  { els: [w('space', 7), st("15 MINUTES IN SPACE", 2, { px: 74, col: O })] },
  { els: [w('space', 0, { still: 1, t0: 5 }), st("8 YEARS LEFT", 2, { px: 86, col: R })] },
  { els: [w('space', 2), st('EPISODE 88', 0, { y: 380, px: 80, col: R }), ttl("THE MOON LANDING", 88, 560)] }
];
export const CLK = ["OCTOBER 1957", "THE STORY OF US", "AFTER 1945", "THE COLD WAR", "AD 1950s", "4 OCTOBER 1957", "OCTOBER 1957", "3 NOVEMBER 1957", "1958", "12 APRIL 1961", "12 APRIL 1961", "16 JUNE 1963", "AD 1960s", "MAY 1961", "MAY 1961", "MAY 1961", "COMING NEXT"];
