const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('rome', 2), st('ONE SMALL RIVER', 2, { px: 66, col: '#ffc43d' })] },
  { els: [w('rome', 1), st('EPISODE 39', 0, { col: '#ff3b3b' }), { t: 'text', s: 'JULIUS CAESAR', y: 520, px: 84, col: '#ffc43d' }] },
  { els: [w('rome', 0), st('BORN ~100 BC', 8, { px: 66 })] },
  { els: [w('rome', 3), st('CLEVER · AMBITIOUS', 1, { px: 60, col: '#ffc43d' })] },
  { els: [w('army', 0, { wx: 'rain' }), st('GAUL · 58 BC', 1, { px: 66, col: '#ff9f43' }), st('FRANCE & BELGIUM', 9, { y: 450, px: 56 })] },
  { els: [w('army', 1), st('LOYAL TO CAESAR', 6, { px: 62, col: '#ffc43d' })] },
  { els: [w('rome', 0, { t0: 8 }), st('THE SENATE', 1, { px: 74 }), st('GIVE UP YOUR ARMY', 9, { y: 450, px: 56, col: '#ff3b3b' })] },
  { els: [w('india', 3, { wx: 'mist' }), st('49 BC', 1, { px: 90 }), st('THE RUBICON', 8, { y: 450, px: 70, col: '#ffc43d' })] },
  { els: [w('india', 3, { t0: 6 }), st('AGAINST THE LAW', 4, { px: 64, col: '#ff3b3b' })] },
  { els: [w('rome', 2, { t0: 8 }), st('NO GOING BACK', 2, { px: 70, col: '#b07ae0' })] },
  { els: [w('army', 2), st('CIVIL WAR', 4, { px: 80, col: '#ff3b3b' }), st('DICTATOR', 9, { y: 450, px: 74, col: '#ffc43d' })] },
  { els: [w('scriptorium', 0, { scroll: 1 }), st('365 DAYS + LEAP YEAR', 3, { px: 58, col: '#3ddc84' })] },
  { els: [w('scriptorium', 1, { scroll: 1 }), st('JULY = JULIUS', 1, { px: 74, col: '#ffc43d' })] },
  { els: [w('rome', 0, { t0: 16 }), st('KING?', 4, { px: 100, col: '#ff9f43' })] },
  { els: [w('rome', 3, { t0: 16 }), st('IDES OF MARCH', 1, { px: 70, col: '#ff3b3b' }), st('44 BC', 10, { y: 450, px: 74 })], red: 0.2 },
  { els: [w('rome', 1, { wx: 'rain', t0: 20 }), st('MORE CIVIL WARS', 6, { px: 64, col: '#ff9f43' })] },
  { els: [w('scriptorium', 2), st('EPISODE 40', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'BC & AD', y: 560, px: 100, col: '#ffc43d' }] },
];
export const CLK = ['49 BC', 'THE STORY OF US', '100 BC', '70 BC', '58–50 BC', '50 BC', '50 BC', '49 BC', '49 BC', 'NOW', '49–45 BC', '46 BC', '44 BC', '44 BC', '44 BC', '44–31 BC', 'COMING NEXT'];
