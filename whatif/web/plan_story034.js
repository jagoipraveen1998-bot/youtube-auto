const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('persepolis', 1), st('GREECE → INDIA', 9, { px: 70, col: '#ffc43d' }), st('BY AGE 30', 1, { y: 450, px: 60 })] },
  { els: [w('persepolis', 0), st('EPISODE 34', 0, { col: '#ff3b3b' }), { t: 'text', s: 'ALEXANDER THE GREAT', y: 520, px: 66, col: '#ffc43d' }] },
  { els: [w('athens', 3), st('MACEDONIA · 356 BC', 2, { px: 58, col: '#ffc43d' })] },
  { els: [w('scriptorium', 0, { scroll: 1 }), st('TEACHER: ARISTOTLE', 4, { px: 58 })] },
  { els: [w('athens', 1, { t0: 6 }), st('KING AT 20', 6, { px: 80, col: '#ffc43d' })] },
  { els: [w('sea', 2, { wx: 'wind' }), st('INTO ASIA', 3, { px: 80 }), st('VS PERSIA', 10, { y: 450, px: 66, col: '#ff3b3b' })] },
  { els: [w('army', 1, { wx: 'wind', kind: 'greek' }), st('BATTLE AFTER BATTLE', 2, { px: 60, col: '#ff9f43' })] },
  { els: [w('nile', 3), st('ALEXANDRIA', 10, { px: 80, col: '#ffc43d' }), st('EGYPT', 2, { y: 450, px: 60 })] },
  { els: [w('persepolis', 3), st('DARIUS III DEFEATED', 3, { px: 58, until: 10 }), st('PERSEPOLIS BURNS', 10, { px: 60, col: '#ff3b3b' })], red: 0.25 },
  { els: [w('army', 2, { wx: 'mist', kind: 'greek' }), { t: 'mapdots', pts: [[180, 700, 'GREECE', 0], [420, 760, 'PERSIA', 0.6], [640, 680, 'AFGHANISTAN', 1.2], [880, 760, 'INDUS', 1.8]] }, st("DIDN'T STOP", 2, { px: 66 })] },
  { els: [w('india', 3, { wx: 'rain', t0: 6 }), st('326 BC · KING PORUS', 2, { px: 56, until: 9 }), st('WAR ELEPHANTS', 9, { px: 66, col: '#ff9f43' })] },
  { els: [w('army', 0, { wx: 'rain', kind: 'greek' }), st('"WE GO HOME"', 4, { px: 70, col: '#ff3b3b' }), st('8 YEARS AWAY', 13, { y: 450, px: 58 })] },
  { els: [w('sumer', 0), st('DIED IN BABYLON', 8, { px: 60 }), st('AGE 32', 15, { y: 450, px: 70, col: '#b07ae0' })] },
  { els: [w('wheels', 7), st('EMPIRE SPLIT', 3, { px: 74, col: '#ff9f43' })] },
  { els: [w('athens', 0), st('GREEK IDEAS SPREAD', 3, { px: 60, col: '#3ddc84' }), st('EGYPT → CENTRAL ASIA', 9, { y: 450, px: 52 })] },
  { els: [w('india', 2), st('CHANDRAGUPTA', 7, { px: 70, col: '#ffc43d' })] },
  { els: [w('india', 1), st('EPISODE 35', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE BUDDHA & ASHOKA', y: 560, px: 66, col: '#ffc43d' }] },
];
export const CLK = ['330 BC', 'THE STORY OF US', '356 BC', '343 BC', '336 BC', '334 BC', '334–331 BC', '331 BC', '330 BC', '329–326 BC', '326 BC', '326 BC', '323 BC', '323 BC', '300 BC', '321 BC', 'COMING NEXT'];
