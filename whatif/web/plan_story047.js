const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('stars', 0), { t: 'text', s: '0', at: 11, y: 780, px: 420, col: Y }, st('A NUMBER THAT MEANS NOTHING', 10, { px: 46 })] },
  { els: [w('india', 0), st('EPISODE 47', 0, { col: R }), ttl('INDIA & THE ZERO', 80)] },
  { els: [w('india', 3, { wx: 'mist' }), st('~AD 320', 2, { px: 90, col: Y }), sub('THE GUPTA DYNASTY', 5)] },
  { els: [w('india', 1), st('INDIA’S GOLDEN AGE', 3, { px: 60, col: Y }), sub('ART · SCIENCE · LEARNING', 9, { px: 48 })] },
  { els: [w('india', 2), st('KALIDASA', 2, { px: 86, col: Y }), sub('PLAYS + POEMS', 4)] },
  { els: [w('india', 2, { t0: 8 }), st('AJANTA MURALS', 7, { px: 70, col: O })] },
  { els: [w('library', 0), st('NALANDA', 5, { px: 90, col: Y }), sub('STUDENTS FROM ALL ASIA', 8, { px: 50 })] },
  { els: [w('stars', 0, { t0: 6 }), st('ARYABHATA', 2, { px: 80 }), { t: 'text', s: 'π ≈ 3.1416', at: 7, y: 760, px: 150, col: Y }] },
  { els: [w('stars', 0, { t0: 12 }), st('THE EARTH SPINS', 5, { px: 68, col: B })] },
  { els: [w('library', 3), { t: 'text', s: '1 2 3 4 5', at: 7, y: 640, px: 120, col: '#ffffff' }, { t: 'text', s: '6 7 8 9 0', at: 8, y: 800, px: 120, col: '#ffffff' }, st('PLACE CHANGES VALUE', 14, { px: 56, col: Y })] },
  { els: [w('stars', 0, { t0: 18 }), { t: 'text', s: '•', at: 4, until: 7, y: 780, px: 300, col: '#ffffff' }, { t: 'text', s: '0', at: 7, y: 780, px: 420, col: Y }, st('AN EMPTY PLACE', 10, { px: 66 })] },
  { els: [w('india', 1, { t0: 8 }), st('BRAHMAGUPTA · 628', 1, { px: 60, col: Y }), { t: 'text', s: '5 + 0 = 5', at: 14, until: 17, y: 700, px: 130, col: '#ffffff' }, { t: 'text', s: '5 × 0 = 0', at: 17, y: 700, px: 130, col: '#ffffff' }] },
  { els: [w('rome', 0), { t: 'text', s: 'MCMXCVIII', at: 4, y: 760, px: 130, col: O }, st('NO ZERO AT ALL', 7, { px: 66, col: R })] },
  { els: [w('baghdad', 0), st('INDIA → ARABIA → EUROPE', 0, { px: 50, col: Y })] },
  { els: [w('india', 0, { t0: 6 }), st('“ARABIC” NUMERALS', 5, { px: 60 }), sub('BORN IN INDIA', 9, { col: G, px: 64 })] },
  { els: [w('stars', 0, { t0: 24 }), { t: 'text', s: '1 0 1 1 0 0 1', at: 6, y: 760, px: 130, col: G }, st('JUST TWO DIGITS', 6, { px: 64 })] },
  { els: [w('baghdad', 1), st('EPISODE 48', 0, { y: 380, px: 80, col: R }), ttl('THE ISLAMIC GOLDEN AGE', 58, 560)] }
];
export const CLK = ["NOW", "THE STORY OF US", "AD 320", "AD 320–550", "AD 400s", "AD 460", "AD 427", "AD 499", "AD 499", "AD 500", "AD 600", "AD 628", "BEFORE ZERO", "AD 800", "AD 1200", "NOW", "COMING NEXT"];
