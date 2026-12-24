const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('china', 1), st('221 BC', 1, { px: 90 }), st('FIRST EMPEROR', 14, { y: 450, px: 70, col: '#ffc43d' })] },
  { els: [w('china', 0), st('EPISODE 36', 0, { col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST EMPEROR', y: 520, px: 74, col: '#ffc43d' }] },
  { els: [w('army', 1, { wx: 'mist', kind: 'zhou' }), st('THE WARRING STATES', 5, { px: 62, col: '#ff9f43' })] },
  { els: [w('wheels', 2), st('KING OF QIN', 2, { px: 70 }), st('YING ZHENG', 8, { y: 450, px: 62, col: '#ffc43d' })] },
  { els: [w('terracotta', 1), st('QIN SHI HUANG', 3, { px: 70, col: '#ffc43d' }), st('QIN → CHINA?', 13, { y: 450, px: 60 })] },
  { els: [w('china', 0, { t0: 6 }), st('MAKE EVERYTHING THE SAME', 10, { px: 54, col: '#3ddc84' })] },
  { els: [w('shang', 4), st('ONE WRITING', 0, { y: 330, px: 64, until: 3 }), st('ONE COIN', 3, { y: 330, px: 70, until: 7 }), st('SAME WEIGHTS', 7, { px: 64, col: '#ffc43d' })] },
  { els: [w('wheels', 0), st('SAME AXLE WIDTH', 3, { px: 64, col: '#ffc43d' })] },
  { els: [w('china', 1, { wx: 'wind', t0: 14 }), st('JOINED THE WALLS', 3, { px: 64 }), st('VS STEPPE RAIDERS', 12, { y: 450, px: 56, col: '#ff9f43' })] },
  { els: [w('china', 2, { t0: 12 }), st('AN EARLY GREAT WALL', 1, { px: 58, col: '#ffc43d' }), st('TODAY’S WALL: MING', 12, { y: 450, px: 54 })] },
  { els: [w('china', 0, { wx: 'mist', t0: 14 }), st('100,000s OF WORKERS', 1, { px: 58, col: '#ff9f43' })] },
  { els: [w('shang', 2), st('BOOKS BURNED', 3, { px: 74, col: '#ff3b3b' })], red: 0.2 },
  { els: [w('stars', 0), st('LIVE FOREVER?', 5, { px: 74, col: '#b07ae0' })] },
  { els: [w('terracotta', 1, { t0: 6 }), st('DIED 210 BC', 2, { px: 70 }), st('DYNASTY FELL', 7, { y: 450, px: 64, col: '#ff3b3b' })] },
  { els: [w('terracotta', 0), st('1974', 2, { px: 100, col: '#ffc43d' })] },
  { els: [w('terracotta', 2), st('~8,000 CLAY SOLDIERS', 3, { px: 58, col: '#ffc43d' }), st('THE TERRACOTTA ARMY', 11, { y: 450, px: 56 })] },
  { els: [w('rome', 1), st('EPISODE 37', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE RISE OF ROME', y: 560, px: 74, col: '#ffc43d' }] },
];
export const CLK = ['221 BC', 'THE STORY OF US', '475–221 BC', '230 BC', '221 BC', '221 BC', '221 BC', '221 BC', '215 BC', '215 BC', '215 BC', '213 BC', '210 BC', '210–206 BC', 'AD 1974', 'AD 1974', 'COMING NEXT'];
