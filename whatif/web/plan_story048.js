const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('baghdad', 0), st('1,200 YEARS AGO', 0, { px: 64 }), sub('BAGHDAD', 14, { px: 80, col: Y })] },
  { els: [w('library', 0), st('EPISODE 48', 0, { col: R }), ttl('THE ISLAMIC GOLDEN AGE', 60)] },
  { els: [w('baghdad', 1), st('AD 762', 1, { px: 90 }), sub('THE ROUND CITY', 9, { px: 64, col: Y })] },
  { els: [w('baghdad', 1, { t0: 8 }), st('ONE OF THE BIGGEST ON EARTH', 3, { px: 46, col: G })] },
  { els: [w('library', 2), st('GREECE · PERSIA · INDIA', 5, { px: 52, col: Y }), sub('TRANSLATED INTO ARABIC', 13, { px: 48 })] },
  { els: [w('library', 0, { t0: 6 }), st('THE HOUSE OF WISDOM', 9, { px: 58, col: Y })] },
  { els: [w('library', 3), st('PAPER = CHEAP BOOKS', 0, { px: 58, col: G })] },
  { els: [w('library', 3, { t0: 6 }), st('AL-KHWARIZMI', 2, { px: 72, col: Y }), { t: 'text', s: 'x² + 10x = 39', at: 7, y: 720, px: 110, col: '#ffffff' }, sub('“ALGEBRA”', 11, { px: 66, col: G })] },
  { els: [w('library', 2, { t0: 5 }), st('“ALGORITHM”', 3, { px: 78, col: Y })] },
  { els: [w('library', 0, { t0: 12 }), st('IBN AL-HAYTHAM', 0, { px: 66, col: Y }), sub('LIGHT ENTERS OUR EYES', 12, { px: 50, col: B })] },
  { els: [w('library', 1), st('TEST IT!', 1, { px: 90, col: G }), sub('SCIENTIFIC METHOD', 11)] },
  { els: [w('baghdad', 2), st('HOSPITALS', 2, { px: 78, col: G }), sub('IBN SINA’S CANON', 4, { col: Y })] },
  { els: [w('library', 1, { t0: 5 }), st('THE ASTROLABE', 7, { px: 70, col: Y })] },
  { els: [w('baghdad', 3), st('SIDE BY SIDE', 7, { px: 76, col: G })] },
  { els: [w('baghdad', 1, { wx: 'wind', t0: 14 }), { t: 'shade', a: 0.35 }, st('1258', 1, { px: 110, col: R }), sub('BUT THE KNOWLEDGE SPREAD', 7, { px: 48, col: G })], red: 0.12 },
  { els: [w('stars', 0), st('ACROSS THE OCEAN…', 1, { px: 60, col: B })] },
  { els: [w('maya', 0), st('EPISODE 49', 0, { y: 380, px: 80, col: R }), ttl('THE MAYA', 100, 560)] }
];
export const CLK = ["AD 800", "THE STORY OF US", "AD 762", "AD 800", "AD 800", "AD 830", "AD 790s", "AD 820", "AD 820", "AD 1020", "AD 1020", "AD 1025", "AD 900", "AD 900", "AD 1258", "AD 800", "COMING NEXT"];
