const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('persepolis', 1), st('EGYPT → INDIA', 9, { px: 70, col: '#ffc43d' })] },
  { els: [w('persepolis', 0), st('EPISODE 31', 0, { col: '#ff3b3b' }), { t: 'text', s: 'THE PERSIAN EMPIRE', y: 520, px: 70, col: '#ffc43d' }] },
  { els: [w('persepolis', 2), st('CYRUS THE GREAT', 4, { px: 64, col: '#ffc43d' }), st('IRAN', 10, { y: 450, px: 56 })] },
  { els: [w('army', 0, { wx: 'wind', kind: 'persia' }), st('MEDES', 7, { y: 330, px: 64, until: 11 }), st('LYDIA', 11, { y: 330, px: 64, until: 14 }), st('BABYLON · 539 BC', 14, { px: 58, col: '#ffc43d' })] },
  { els: [w('persepolis', 3), st('HOW HE RULED', 3, { col: '#3ddc84' })] },
  { els: [w('persepolis', 2, { t0: 5 }), st('KEEP YOUR GODS', 2, { px: 64, until: 10 }), st('EXILES RETURN HOME', 10, { px: 58, col: '#3ddc84' })] },
  { els: [w('persepolis', 1, { t0: 12 }), st('DARIUS I', 2, { px: 90, col: '#ffc43d' })] },
  { els: [w('persepolis', 3, { t0: 6 }), st('SATRAPIES', 5, { px: 80, col: '#ffc43d' }), st('PROVINCE + GOVERNOR', 7, { y: 450, px: 50 })] },
  { els: [w('wheels', 7, { wx: 'wind' }), { t: 'mapdots', pts: [[200, 700, 'SARDIS', 0], [480, 760, '', 0.6], [700, 820, '', 1.2], [900, 880, 'SUSA', 1.8]] }, st('THE ROYAL ROAD', 1, { col: '#ffc43d' }), st('2,500+ KM', 10, { y: 450, px: 60 })] },
  { els: [w('wheels', 7, { wx: 'rain', t0: 5 }), st('RELAY RIDERS', 1, { col: '#ff9f43' })] },
  { els: [w('wheels', 7, { wx: 'snow', t0: 11 }), st('"NOTHING FASTER"', 6, { px: 64, col: '#ffc43d' }), st('HERODOTUS', 1, { y: 450, px: 50 })] },
  { els: [w('sumer', 5), { t: 'coin', r: 170 }, st('GOLD DARICS', 6, { col: '#ffc43d' })] },
  { els: [w('persepolis', 0, { t0: 6 }), st('PERSEPOLIS', 6, { px: 90, col: '#ffc43d' })] },
  { els: [w('army', 2, { kind: 'persia' }), st('MORE PEOPLE THAN ANY EMPIRE BEFORE', 4, { px: 44, col: '#3ddc84' })] },
  { els: [w('athens', 0), st('SMALL GREEK CITIES', 4, { px: 60 }), st('REFUSED', 10, { y: 450, px: 70, col: '#ff3b3b' })] },
  { els: [w('athens', 4), st('RULE BY THE PEOPLE', 7, { px: 60, col: '#ffc43d' })] },
  { els: [w('athens', 1), st('EPISODE 32', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'GREEK DEMOCRACY', y: 560, px: 74, col: '#ffc43d' }] },
];
export const CLK = ['500 BC', 'THE STORY OF US', '559 BC', '550–539 BC', '539 BC', '538 BC', '522 BC', '500 BC', '500 BC', '500 BC', '440 BC', '500 BC', '518 BC', '480 BC', '500 BC', '508 BC', 'COMING NEXT'];
