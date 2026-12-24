const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('forge', 0), st('RARE TIN', 1, { until: 5, col: '#ff9f43' }), st('IRON: EVERYWHERE', 6, { px: 62, col: '#ffc43d' })] },
  { els: [w('forge', 2), st('EPISODE 30', 0, { col: '#ff3b3b' }), { t: 'text', s: 'THE IRON AGE', y: 520, px: 84, col: '#ffc43d' }] },
  { els: [w('sea', 2, { wx: 'mist' }), { t: 'xmark', at: 4, s: 0.9, y: 760 }, st('TIN TRADE BROKEN', 4, { px: 62 })] },
  { els: [w('stars', 0), st('IRON FROM SPACE', 9, { px: 64, col: '#ffc43d' })] },
  { els: [w('tablet', 6), st("TUTANKHAMUN'S DAGGER", 0, { px: 54, until: 7 }), st('METEORITE IRON', 7, { px: 62, col: '#62c2ff' })] },
  { els: [w('forge', 2, { t0: 4 }), st('~1,200 °C', 13, { px: 90, col: '#ff3b3b' })], red: 0.15 },
  { els: [w('forge', 1), st('NOT LIQUID', 3, { until: 8 }), st('A SPONGY "BLOOM"', 8, { px: 60, col: '#ffc43d' })] },
  { els: [w('forge', 1, { t0: 5 }), st('HAMMER · HAMMER · HAMMER', 2, { px: 54 })], shake: [3, 0.25] },
  { els: [w('forge', 0, { t0: 4 }), st('IRON + CARBON', 9, { px: 64, until: 15 }), st('= STEEL', 15, { px: 90, col: '#62c2ff' })] },
  { els: [w('forge', 1, { t0: 9 }), st('QUENCH IN WATER', 0, { px: 60, until: 6 }), st('HARDER', 6, { px: 90, col: '#3ddc84' })] },
  { els: [w('army', 1, { wx: 'mist', kind: 'persia' }), { t: 'mapdots', pts: [[540, 900, 'MIDDLE EAST', 0], [380, 600, 'EUROPE', 1.2], [500, 1100, 'AFRICA', 2], [820, 700, 'ASIA', 2.6]] }, st('~1200 BC', 1, { px: 64 })] },
  { els: [w('farm', 2), st('TOOLS FOR EVERYONE', 5, { px: 60, col: '#3ddc84' })] },
  { els: [w('farm', 0), st('PLOUGHS · AXES', 2, { px: 64, col: '#ffc43d' })] },
  { els: [w('army', 0, { wx: 'rain', kind: 'greek' }), st('BIGGER ARMIES', 1, { col: '#ff9f43' })] },
  { els: [w('india', 3), st('IRON PILLAR · DELHI', 3, { px: 60, until: 9 }), st('~1,600 YEARS · NO RUST', 9, { px: 54, col: '#3ddc84' })] },
  { els: [w('army', 2, { kind: 'persia' }), st('THE BIGGEST EMPIRE YET', 11, { px: 54, col: '#ffc43d' })] },
  { els: [w('persepolis', 1, { t0: 6 }), st('EPISODE 31', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE PERSIAN EMPIRE', y: 560, px: 70, col: '#ffc43d' }] },
];
export const CLK = ['1200 BC', 'THE STORY OF US', '1200 BC', 'ANCIENT TIMES', '1323 BC', 'IRON AGE', 'IRON AGE', 'IRON AGE', 'IRON AGE', 'IRON AGE', '1200 BC', 'IRON AGE', 'IRON AGE', 'IRON AGE', 'AD 400', '600 BC', 'COMING NEXT'];
