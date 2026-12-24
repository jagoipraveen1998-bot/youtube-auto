const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('judea', 0), st('A SMALL GROUP', 3, { px: 66 }), st('LARGEST RELIGION TODAY', 13, { y: 450, px: 54, col: '#ffc43d' })] },
  { els: [w('judea', 1), st('EPISODE 42', 0, { col: '#ff3b3b' }), { t: 'text', s: 'HOW CHRISTIANITY SPREAD', y: 520, px: 58, col: '#ffc43d' }] },
  { els: [w('judea', 0, { t0: 6 }), st('JESUS OF NAZARETH', 0, { px: 62, col: '#ffc43d' }), st('JUDEA · ROMAN RULE', 9, { y: 450, px: 54 })] },
  { els: [w('judea', 2), st('LOVE · FORGIVENESS', 3, { px: 60, col: '#3ddc84' })] },
  { els: [w('judea', 1, { wx: 'mist', t0: 7 }), { t: 'shade', a: 0.3 }, st('~AD 30', 1, { px: 90 })] },
  { els: [w('judea', 2, { t0: 6 }), st('THE MESSAGE SPREADS', 10, { px: 60, col: '#ffc43d' })] },
  { els: [w('scriptorium', 0, { scroll: 1 }), st('PAUL', 4, { px: 100, col: '#ffc43d' }), st('LETTERS', 13, { y: 450, px: 70 })] },
  { els: [w('rome', 2), st('ROADS + GREEK', 2, { px: 66, col: '#3ddc84' })] },
  { els: [w('rome', 0), st('PERSECUTED AT TIMES', 3, { px: 58, col: '#ff9f43' })] },
  { els: [w('rome', 3, { wx: 'rain' }), st('STILL GROWING', 2, { px: 66, col: '#3ddc84' })] },
  { els: [w('rome', 1), st('AD 313', 2, { px: 90 }), st('CONSTANTINE', 4, { y: 450, px: 70, col: '#ffc43d' })] },
  { els: [w('rome', 1, { t0: 10 }), st('AD 380', 2, { px: 90 }), st('OFFICIAL RELIGION', 11, { y: 450, px: 60, col: '#ffc43d' })] },
  { els: [w('scriptorium', 0), st('AFRICA · ASIA · AMERICAS', 6, { px: 52, col: '#ffc43d' })] },
  { els: [w('india', 3), st('KERALA', 3, { px: 90, col: '#3ddc84' })] },
  { els: [w('stars', 0), st('~1 IN 3 PEOPLE', 1, { px: 70, col: '#ffc43d' })] },
  { els: [w('china', 1), st('THE SILK ROAD', 3, { px: 70, col: '#ffc43d' }), st('ROME ↔ CHINA', 7, { y: 450, px: 60 })] },
  { els: [w('china', 0), st('EPISODE 43', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE SILK ROAD', y: 560, px: 84, col: '#ffc43d' }] },
];
export const CLK = ['AD 30', 'THE STORY OF US', 'AD 27', 'AD 30', 'AD 30', 'AD 30s', 'AD 45–60', 'AD 60', 'AD 64–311', 'AD 250', 'AD 313', 'AD 380', 'LATER', 'INDIA', 'NOW', 'AD 100', 'COMING NEXT'];
