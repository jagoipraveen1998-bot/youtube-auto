const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('constantinople', 0), st('ROME’S LAST EMPIRE', 0, { px: 60, col: Y }), sub('IT SPOKE GREEK', 14, { col: B })] },
  { els: [w('constantinople', 1), st('EPISODE 46', 0, { col: R }), ttl('THE BYZANTINE EMPIRE', 66)] },
  { els: [w('constantinople', 2), st('AD 330', 2, { px: 90, col: Y }), sub('CAPITAL MOVES EAST', 6)] },
  { els: [w('constantinople', 3), st('CONSTANTINOPLE', 3, { px: 68, col: Y }), sub('TODAY: ISTANBUL', 4, { col: G })] },
  { els: [w('constantinople', 3, { t0: 6 }), st('EUROPE MEETS ASIA', 4, { px: 60, col: Y }), sub('BLACK SEA ↔ MEDITERRANEAN', 11, { px: 44 })] },
  { els: [w('constantinople', 0, { t0: 8 }), st('“WE ARE ROMANS”', 2, { px: 64, col: Y })] },
  { els: [w('rome', 1, { wx: 'mist' }), st('JUSTINIAN', 5, { px: 84, col: Y }), sub('ITALY + NORTH AFRICA BACK', 15, { px: 46, col: G })] },
  { els: [w('scriptorium', 0), st('ONE GREAT CODE OF LAW', 4, { px: 54, col: Y }), sub('STILL SHAPES LAW TODAY', 12, { px: 50, col: G })] },
  { els: [w('constantinople', 1, { t0: 4 }), st('HAGIA SOPHIA', 5, { px: 76, col: Y }), sub('AD 537', 9, { px: 70 })] },
  { els: [w('constantinople', 1, { t0: 10 }), st('FLOATS ON LIGHT', 5, { px: 66, col: B }), sub('LARGEST CATHEDRAL', 16)] },
  { els: [w('constantinople', 2, { t0: 5 }), st('TRIPLE WALLS', 5, { px: 74, col: Y }), sub('GREEK FIRE', 14, { px: 70, col: R })] },
  { els: [w('constantinople', 3, { t0: 12 }), st('RICHEST + BIGGEST', 8, { px: 62, col: G })] },
  { els: [w('library', 3), st('SAVED ANCIENT BOOKS', 2, { px: 58, col: Y })] },
  { els: [w('constantinople', 0, { wx: 'storm', t0: 14 }), st('THE EMPIRE SHRANK', 3, { px: 60, col: O })] },
  { els: [w('constantinople', 2, { t0: 10 }), { t: 'shade', a: 0.3 }, st('1453', 1, { px: 110, col: R }), sub('THE OTTOMANS TAKE THE CITY', 4, { px: 44 })], red: 0.12 },
  { els: [w('india', 3), st('SOMETHING TINY', 10, { px: 66 }), sub('BUT HUGE', 12, { px: 74, col: Y })] },
  { els: [w('india', 1), st('EPISODE 47', 0, { y: 380, px: 80, col: R }), ttl('INDIA & THE ZERO', 76, 560)] }
];
export const CLK = ["AD 1000", "THE STORY OF US", "AD 330", "AD 330", "AD 400", "AD 500", "AD 533–554", "AD 534", "AD 537", "AD 537–1453", "AD 672", "AD 1000", "AD 900", "AD 1200", "AD 1453", "AD 400", "COMING NEXT"];
