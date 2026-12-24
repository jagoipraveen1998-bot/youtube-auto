const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('rome', 0), st('A TEENAGE HEIR', 6, { px: 66, col: '#ffc43d' })] },
  { els: [w('rome', 1), st('EPISODE 41', 0, { col: '#ff3b3b' }), { t: 'text', s: 'AUGUSTUS', y: 520, px: 100, col: '#ffc43d' }] },
  { els: [w('rome', 3), st('OCTAVIAN', 3, { px: 90, col: '#ffc43d' })] },
  { els: [w('rome', 0, { t0: 8 }), st('AGE 18', 3, { px: 90 })] },
  { els: [w('sea', 2, { wx: 'wind' }), st('MARK ANTONY', 8, { px: 66, until: 15 }), st('+ CLEOPATRA', 15, { px: 66, col: '#ffc43d' })] },
  { els: [w('collapse', 2, { wx: 'storm', day: 1 }), st('ACTIUM · 31 BC', 4, { px: 64, col: '#ff9f43' }), st('EGYPT → ROME', 14, { y: 450, px: 60 })] },
  { els: [w('rome', 1, { t0: 8 }), st('27 BC', 1, { px: 90 }), st('“AUGUSTUS”', 9, { y: 450, px: 74, col: '#ffc43d' })] },
  { els: [w('army', 0), st('NEVER “KING”', 2, { px: 70 }), st('FIRST EMPEROR', 20, { y: 450, px: 66, col: '#ffc43d' })] },
  { els: [w('athens', 2), st('BRICK → MARBLE', 6, { px: 70, col: '#ffc43d' })] },
  { els: [w('rome', 2), st('PAX ROMANA', 3, { px: 86, col: '#3ddc84' }), st('~200 YEARS', 14, { y: 450, px: 66 })] },
  { els: [w('rome', 2, { t0: 8 }), st('BRITAIN → EGYPT', 8, { px: 62, col: '#ffc43d' })] },
  { els: [w('sea', 1), st('GRAIN · OIL · WINE', 3, { px: 60, col: '#ffc43d' })] },
  { els: [w('rome', 2, { t0: 16 }), st('TENS OF MILLIONS', 0, { px: 66, col: '#3ddc84' })] },
  { els: [w('scriptorium', 1, { scroll: 1 }), st('AUGUST = AUGUSTUS', 2, { px: 62, col: '#ffc43d' })] },
  { els: [w('rome', 0, { t0: 16 }), st('~40 YEARS', 3, { px: 80 }), st('DIED AD 14', 8, { y: 450, px: 66, col: '#b07ae0' })] },
  { els: [w('judea', 0, { t0: 4 }), st('JUDEA', 9, { px: 90, col: '#ffc43d' })] },
  { els: [w('judea', 1), st('EPISODE 42', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW CHRISTIANITY SPREAD', y: 560, px: 58, col: '#ffc43d' }] },
];
export const CLK = ['44 BC', 'THE STORY OF US', '63 BC', '44 BC', '32 BC', '31 BC', '27 BC', '27 BC', '27 BC–AD 14', '27 BC–AD 180', 'PAX ROMANA', 'PAX ROMANA', 'AD 14', 'NOW', 'AD 14', '6–4 BC', 'COMING NEXT'];
