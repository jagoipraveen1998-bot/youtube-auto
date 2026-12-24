const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('egypt', 1), st('MEASURED WITH SHADOWS', 12, { px: 58, col: '#ffc43d' })] },
  { els: [w('athens', 1), st('EPISODE 33', 0, { col: '#ff3b3b' }), { t: 'text', s: 'GREEK SCIENCE', y: 520, px: 84, col: '#ffc43d' }] },
  { els: [w('collapse', 2, { wx: 'storm', day: 1 }), st('STORMS · SICKNESS · ECLIPSES', 4, { px: 48 }), st('GODS?', 11, { y: 450, px: 80, col: '#b07ae0' })] },
  { els: [w('athens', 0), st('NATURE HAS RULES', 8, { px: 64, col: '#3ddc84' })] },
  { els: [w('sea', 2), st('THALES: WATER', 0, { px: 64, until: 9 }), st('NATURAL CAUSES', 9, { px: 64, col: '#3ddc84' })] },
  { els: [w('scriptorium', 2, { scroll: 1 }), st('PYTHAGORAS', 0, { px: 74 }), { t: 'text', s: 'a² + b² = c²', y: 760, px: 120, col: '#f4e2b8' }] },
  { els: [w('athens', 2), st('HIPPOCRATES', 0, { px: 74 }), st('NO CURSES', 9, { y: 450, px: 62, col: '#3ddc84' })] },
  { els: [w('stars', 0, { t0: 8 }), st('ARISTOTLE', 0, { px: 74, until: 9 }), st('EARTH IS A SPHERE', 9, { px: 62, col: '#62c2ff' })] },
  { els: [w('scriptorium', 0, { scroll: 1 }), st('ERATOSTHENES', 2, { px: 70, col: '#ffc43d' }), st('ALEXANDRIA', 7, { y: 450, px: 58 })] },
  { els: [w('egypt', 2), st('SYENE · NOON', 5, { px: 64 }), st('NO SHADOW', 13, { y: 450, px: 64, col: '#ffc43d' })] },
  { els: [w('egypt', 1, { t0: 4 }), st('ALEXANDRIA', 1, { px: 66 }), st('A SHADOW', 11, { y: 450, px: 66, col: '#ffc43d' })] },
  { els: [w('egypt', 1, { t0: 10 }), st('7.2° = 1/50 OF A CIRCLE', 1, { px: 52, col: '#3ddc84' }), st('EARTH = 50 × DISTANCE', 13, { y: 450, px: 52 })] },
  { els: [w('stars', 0, { t0: 16 }), st('~40,000 KM AROUND', 7, { px: 60, col: '#3ddc84' })] },
  { els: [w('sea', 1, { wx: 'wind' }), st('ARCHIMEDES', 0, { px: 70, until: 10 }), st('ARISTARCHUS: SUN AT CENTRE', 10, { px: 48, col: '#ffc43d' })] },
  { els: [w('athens', 0, { t0: 8 }), st('ASK HOW · CHECK WITH REASON', 8, { px: 48, col: '#3ddc84' })] },
  { els: [w('army', 0, { kind: 'greek' }), st("ARISTOTLE'S STUDENT", 3, { px: 58, col: '#ffc43d' })] },
  { els: [w('persepolis', 2), st('EPISODE 34', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'ALEXANDER THE GREAT', y: 560, px: 66, col: '#ffc43d' }] },
];
export const CLK = ['240 BC', 'THE STORY OF US', 'ANCIENT TIMES', '600 BC', '585 BC', '530 BC', '400 BC', '350 BC', '240 BC', '240 BC', '240 BC', '240 BC', '240 BC', '250 BC', '600–200 BC', '340 BC', 'COMING NEXT'];
