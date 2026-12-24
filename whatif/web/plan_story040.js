const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('stars', 0), st('WHY 2027?', 1, { px: 90, col: '#ffc43d' })] },
  { els: [w('scriptorium', 0), st('EPISODE 40', 0, { col: '#ff3b3b' }), { t: 'text', s: 'BC & AD', y: 520, px: 110, col: '#ffc43d' }] },
  { els: [w('sumer', 0), st('EVERYONE COUNTED DIFFERENTLY', 3, { px: 48 })] },
  { els: [w('rome', 1), st('FROM ROME’S FOUNDING', 4, { px: 56, col: '#ffc43d' })] },
  { els: [w('persepolis', 3), st('BY THE KING’S REIGN', 3, { px: 58 })] },
  { els: [w('scriptorium', 2), st('AD 525', 1, { px: 90 }), st('DIONYSIUS EXIGUUS', 6, { y: 450, px: 58, col: '#ffc43d' })] },
  { els: [w('scriptorium', 1), st('ANNO DOMINI', 14, { px: 74, col: '#ffc43d' }), st('“YEAR OF THE LORD”', 17, { y: 450, px: 54 })] },
  { els: [w('scriptorium', 0, { t0: 8 }), st('BEDE', 4, { px: 100 }), st('ACROSS EUROPE', 13, { y: 450, px: 60, col: '#3ddc84' })] },
  { els: [w('scriptorium', 2, { t0: 8 }), st('BC = BEFORE CHRIST', 6, { px: 60, col: '#ffc43d' })] },
  { els: [w('stars', 0, { t0: 8 }), st('NO YEAR ZERO', 6, { px: 74, col: '#ff3b3b' }), st('1 BC → AD 1', 12, { y: 450, px: 64 })] },
  { els: [w('judea', 0), st('~6–4 BC', 10, { px: 90, col: '#ffc43d' })] },
  { els: [w('scriptorium', 1, { t0: 8 }), st('BCE / CE', 5, { px: 90, col: '#62c2ff' }), st('SAME NUMBERS', 15, { y: 450, px: 60 })] },
  { els: [w('stars', 0, { t0: 14 }), st('NOT THE ONLY CALENDAR', 1, { px: 56, col: '#ffc43d' })] },
  { els: [w('stars', 0, { t0: 20 }), st('ISLAMIC: FROM AD 622', 1, { px: 54 }), st('HEBREW · CHINESE', 12, { y: 450, px: 56, col: '#ffc43d' })] },
  { els: [w('india', 3), st('VIKRAM SAMVAT', 5, { px: 64, col: '#ffc43d' }), st('SAKA CALENDAR', 9, { y: 450, px: 60 })] },
  { els: [w('sea', 2), st('ONE SHARED COUNT', 8, { px: 66, col: '#3ddc84' })] },
  { els: [w('rome', 1), st('EPISODE 41', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'AUGUSTUS', y: 560, px: 96, col: '#ffc43d' }] },
];
export const CLK = ['AD 2027', 'THE STORY OF US', 'ANCIENT TIMES', 'ANCIENT ROME', 'ANCIENT TIMES', 'AD 525', 'AD 525', 'AD 731', 'AD 731', 'NO YEAR 0', '6–4 BC', 'NOW', 'NOW', 'AD 622', 'INDIA', 'NOW', 'COMING NEXT'];
