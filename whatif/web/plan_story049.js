const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('maya', 1), st('DEEP IN THE RAINFOREST', 0, { px: 54, col: G }), sub('PYRAMIDS + PLANETS', 10, { col: Y })] },
  { els: [w('maya', 0, { wx: 'mist' }), st('EPISODE 49', 0, { col: R }), ttl('THE MAYA', 110)] },
  { els: [w('maya', 3), st('MEXICO · GUATEMALA · BELIZE', 8, { px: 44, col: Y })] },
  { els: [w('maya', 1, { t0: 8 }), st('CLASSIC PERIOD', 4, { px: 68 }), sub('AD 250–900', 9, { px: 70, col: Y })] },
  { els: [w('maya', 0, { t0: 6 }), st('TIKAL · PALENQUE', 2, { px: 64, col: Y })] },
  { els: [w('maya', 1, { wx: 'rain', t0: 14 }), st('THE BALL GAME', 3, { px: 70, col: O }), sub('HIPS ONLY!', 15, { px: 66 })] },
  { els: [w('maya', 2), st('FULL WRITING SYSTEM', 4, { px: 58, col: Y }), sub('100s OF SIGNS', 8)] },
  { els: [w('maya', 2, { t0: 5 }), st('STONE + BARK BOOKS', 4, { px: 60, col: Y })] },
  { els: [w('stars', 0), st('THEIR OWN ZERO', 4, { px: 68, col: Y }), sub('DRAWN AS A SHELL', 7), { t: 'text', s: '0', at: 6, y: 780, px: 420, col: '#ffffff' }] },
  { els: [w('stars', 0, { t0: 6 }), st('SUN · MOON · VENUS', 4, { px: 62, col: B })] },
  { els: [w('maya', 3, { t0: 8 }), st('THE LONG COUNT', 7, { px: 68, col: Y })] },
  { els: [w('maya', 0, { wx: 'mist', t0: 12 }), st('KINGS + RIVAL CITIES', 4, { px: 56, col: O })] },
  { els: [w('maya', 1, { t0: 20 }), { t: 'shade', a: 0.3 }, st('AD 800–900', 1, { px: 74 }), sub('CITIES ABANDONED', 9, { col: R })] },
  { els: [w('jungle', 0), st('DROUGHT', 3, { px: 70, until: 4, col: O }), st('WARS', 4, { px: 80, until: 6, col: R }), st('OVERUSED LAND', 6, { px: 66, col: O })] },
  { els: [w('maya', 3, { t0: 16 }), st('THEY DIDN’T DISAPPEAR', 3, { px: 54, col: G }), sub('CHICHEN ITZA', 8, { col: Y })] },
  { els: [w('maya', 0, { t0: 18 }), st('MILLIONS TODAY', 2, { px: 68, col: G }), sub('SPEAKING MAYAN', 11)] },
  { els: [w('sea', 1), st('EPISODE 50', 0, { y: 380, px: 80, col: R }), ttl('THE VIKINGS', 92, 560)] }
];
export const CLK = ["AD 700", "THE STORY OF US", "AD 250", "AD 250–900", "AD 700", "AD 700", "AD 700", "AD 700", "AD 350", "AD 800", "AD 800", "AD 700", "AD 800–900", "AD 900", "AD 1000", "NOW", "COMING NEXT"];
