const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('things', 6), st("2 LETTERS. THEN CRASH.", 10, { px: 64, col: Y })] },
  { els: [w('digital', 0), st('EPISODE 92', 0, { col: R }), ttl("THE INTERNET", 104)] },
  { els: [w('things', 6, { t0: 2 }), st("L-O-G-I-N", 13, { px: 86, col: Y })] },
  { els: [w('digital', 0, { t0: 5 }), st("\"L\" \"O\"…", 2, { px: 86, col: Y }), sub("SYSTEM DOWN", 9, { px: 64, col: R })] },
  { els: [w('space', 7, { lon: -110 }), st("ARPANET", 4, { px: 86, col: Y }), sub("4 COMPUTERS", 10, { px: 64, col: B })] },
  { els: [w('digital', 2), st("CERF + KAHN", 4, { px: 86, col: Y }), sub("ONE COMMON LANGUAGE", 11, { px: 64, col: G })] },
  { els: [w('things', 6, { t0: 8 }), st("STILL HARD TO USE", 5, { px: 82, col: R })] },
  { els: [w('digital', 0, { t0: 3 }), st("TIM BERNERS-LEE", 3, { px: 86, col: Y }), sub("PAGES + LINKS", 13, { px: 64, col: G })] },
  { els: [w('digital', 5), st("WORLD WIDE WEB", 4, { px: 86, col: Y }), sub("GIVEN AWAY FREE", 15, { px: 64, col: G })] },
  { els: [w('digital', 5, { t0: 5 }), st("EMAIL · SEARCH · SHOPS · VIDEO", 3, { px: 46, col: Y })] },
  { els: [w('digital', 4), st("CABLES UNDER THE SEA", 10, { px: 70, col: B })] },
  { els: [w('space', 7), st("6 BILLION+ ONLINE", 3, { px: 82, col: Y }), sub("3 IN 4 PEOPLE", 10, { px: 64, col: G })] },
  { els: [w('india', 3, { plain: 1 }), st("2 BILLION STILL OFFLINE", 1, { px: 61, col: R })] },
  { els: [w('digital', 5, { t0: 9 }), st("KNOWLEDGE + FRIENDS", 4, { px: 74, col: G }), sub("SCAMS + LIES", 10, { px: 64, col: R })] },
  { els: [w('city', 3), st("ONE PERSON → THE WHOLE WORLD", 3, { px: 50, col: Y })] },
  { els: [w('things', 7), st("IN YOUR POCKET", 7, { px: 86, col: Y })] },
  { els: [w('things', 8), st('EPISODE 93', 0, { y: 380, px: 80, col: R }), ttl("THE SMARTPHONE", 100, 560)] }
];
export const CLK = ["OCTOBER 1969", "THE STORY OF US", "29 OCTOBER 1969", "29 OCTOBER 1969", "1969", "AD 1970s", "AD 1980s", "1989", "1993", "AD 2000s", "TODAY", "2026", "2026", "GOOD + BAD", "TODAY", "AD 2007", "COMING NEXT"];
