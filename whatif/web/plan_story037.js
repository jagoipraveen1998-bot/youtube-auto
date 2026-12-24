const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('rome', 3), st('A FEW VILLAGES', 3, { px: 64 }), st('7 HILLS', 7, { y: 450, px: 66, col: '#ffc43d' })] },
  { els: [w('rome', 1), st('EPISODE 37', 0, { col: '#ff3b3b' }), { t: 'text', s: 'THE RISE OF ROME', y: 520, px: 76, col: '#ffc43d' }] },
  { els: [w('rome', 3, { t0: 6 }), st('753 BC', 6, { px: 90, col: '#ffc43d' }), st('ROMULUS & REMUS', 12, { y: 450, px: 60 })] },
  { els: [w('rome', 0), { t: 'dog', s: 0.75, x: 540, y: 1150, wolf: true }, st('A SHE-WOLF', 5, { px: 70, col: '#ffc43d' }), st('A MYTH', 13, { y: 450, px: 62 })] },
  { els: [w('rome', 1, { t0: 6 }), st('KINGS', 4, { px: 90 })] },
  { els: [w('rome', 0, { t0: 6 }), st('509 BC', 1, { px: 90 }), st('NO MORE KINGS', 8, { y: 450, px: 64, col: '#ff3b3b' })] },
  { els: [w('rome', 0, { t0: 9 }), st('A REPUBLIC', 2, { px: 80, col: '#ffc43d' }), st('2 CONSULS · 1 YEAR', 9, { y: 450, px: 56 })] },
  { els: [w('rome', 0, { t0: 12 }), st('THE SENATE', 6, { px: 80, col: '#ffc43d' })] },
  { els: [w('rome', 3, { t0: 12 }), st('PLEBEIANS', 3, { px: 80, col: '#3ddc84' }), st('A BIGGER VOICE', 11, { y: 450, px: 60 })] },
  { els: [w('army', 0, { wx: 'wind' }), st('THE LEGIONS', 10, { px: 74, col: '#ff9f43' })] },
  { els: [w('rome', 2), st('THE APPIAN WAY', 4, { px: 66, col: '#ffc43d' }), st('312 BC', 7, { y: 450, px: 70 })] },
  { els: [w('army', 1, { wx: 'rain' }), st('ARMIES · TRADE · NEWS', 2, { px: 56, col: '#3ddc84' })] },
  { els: [w('army', 2), st('~270 BC: ALL ITALY', 1, { px: 60, col: '#ffc43d' })] },
  { els: [w('rome', 3, { t0: 20 }), st('ALLIES → CITIZENS', 5, { px: 60, col: '#3ddc84' })] },
  { els: [w('sea', 0), st('NORTH AFRICA', 5, { px: 70 })] },
  { els: [w('sea', 2), st('CARTHAGE', 0, { px: 90, col: '#ff3b3b' })] },
  { els: [w('alps', 0), st('EPISODE 38', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HANNIBAL', y: 560, px: 90, col: '#ffc43d' }] },
];
export const CLK = ['753 BC', 'THE STORY OF US', '753 BC', 'LEGEND', '753–509 BC', '509 BC', '509 BC', '509 BC', '494–287 BC', 'ROMAN REPUBLIC', '312 BC', '300 BC', '270 BC', '270 BC', '264 BC', '264 BC', 'COMING NEXT'];
