const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('tablet', 0, { pict: 1 }), st('LETTERS WERE PICTURES', 4, { px: 60, col: '#ffc43d' })] },
  { els: [w('sea', 2), st('EPISODE 29', 0, { col: '#ff3b3b' }), { t: 'text', s: 'THE ALPHABET', y: 520, px: 84, col: '#ffc43d' }] },
  { els: [w('tablet', 4), { t: 'tablet', s: 0.55, x: 330, y: 780 }, { t: 'tablet', s: 0.5, x: 760, y: 820, pics: true }, st('HUNDREDS OF SIGNS', 9, { px: 60 })] },
  { els: [w('tablet', 2), st('ONLY SCRIBES', 6, { col: '#ff9f43' })] },
  { els: [w('nile', 1), st('EGYPT + SINAI', 7, { px: 66, col: '#ffc43d' }), st('~1850 BC', 1, { y: 450, px: 52 })] },
  { els: [w('nile', 3), { t: 'oxa', s: 1.15 }, st('1 PICTURE = 1 SOUND', 3, { px: 60, col: '#3ddc84' })] },
  { els: [w('farm', 1), { t: 'oxa', s: 1.15 }, st('ALEPH = OX', 6, { col: '#ffc43d' })] },
  { els: [w('tablet', 1), st('HUNDREDS → ABOUT 22', 3, { px: 60, col: '#3ddc84' })] },
  { els: [w('sea', 0, { wx: 'wind' }), st('THE PHOENICIANS', 5, { col: '#ffc43d' }), st('22 LETTERS', 15, { y: 450, px: 56 })] },
  { els: [w('scriptorium', 1, { scroll: 1 }), st('NO VOWELS', 3, { px: 80, col: '#ff3b3b' })] },
  { els: [w('athens', 0), { t: 'abc', rows: [['Α', 'Ε', 'Ι', 'Ο']], labs: ['VOWELS ADDED'] }, st('GREECE · 800 BC', 0, { px: 60 })] },
  { els: [w('rome', 0), { t: 'abc' }] },
  { els: [w('persepolis', 3), st('ARAMAIC', 7, { y: 330, px: 64, until: 11 }), st('HEBREW · ARABIC', 11, { px: 60, col: '#ffc43d' })] },
  { els: [w('tablet', 5, { pict: 1 }), { t: 'oxa', s: 1.2, turn: true }] },
  { els: [w('athens', 2), st('ANYONE CAN LEARN', 2, { px: 64, col: '#3ddc84' })] },
  { els: [w('scriptorium', 2, { scroll: 1 }), st('MERCHANTS · SOLDIERS', 0, { px: 56, until: 5 }), st('EVERYONE', 5, { px: 80, col: '#ffc43d' })] },
  { els: [w('forge', 2), st('EPISODE 30', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE IRON AGE', y: 560, px: 80, col: '#ffc43d' }] },
];
export const CLK = ['NOW', 'THE STORY OF US', '3000 BC', '3000 BC', '1850 BC', '1850 BC', '1850 BC', '1850 BC', '1050 BC', '1050 BC', '800 BC', '700 BC → NOW', '800 BC → NOW', 'NOW', '800 BC', 'IRON AGE', 'COMING NEXT'];
