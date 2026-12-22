const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('volcano', 0), st('AD 79', 2, { px: 100, col: Y }), sub('GONE IN UNDER 2 DAYS', 12, { px: 54, col: R })] },
  { els: [w('volcano', 0, EA), st('EPISODE 44', 0, { col: R }), ttl('POMPEII', 110)] },
  { els: [w('volcano', 1), st('NEAR NAPLES, ITALY', 5, { px: 60 }), sub('10,000+ PEOPLE', 12, { col: Y })] },
  { els: [w('volcano', 2), st('SHOPS · BAKERIES · BATHS', 2, { px: 50, col: Y }), sub('THEATER · GAMES', 6)] },
  { els: [w('volcano', 3), st('MOUNT VESUVIUS', 3, { px: 66, col: Y }), sub('NOBODY KNEW', 5, { col: R })] },
  { els: [w('volcano', 0, { erupt: 'start' }), st('IT ERUPTED', 1, { px: 80, col: R }), sub('30+ KM HIGH', 11, { px: 66, col: Y })], shake: [2, 1.2], red: 0.15 },
  { els: [w('sea', 2), st('PLINY WATCHED', 3, { px: 68, col: Y }), sub('ACROSS THE BAY', 6)] },
  { els: [w('volcano', 3, ER), st('LIKE A PINE TREE', 5, { px: 66, col: G })] },
  { els: [w('volcano', 2, EA), st('ASH + PUMICE', 0, { px: 74, col: O }), sub('METERS DEEP', 9, { col: R })] },
  { els: [w('volcano', 1, { ...EA, t0: 6 }), st('MANY FLED', 0, { px: 74, until: 4 }), st('DEADLY VOLCANIC FLOWS', 11, { px: 54, col: R })], red: 0.2 },
  { els: [w('volcano', 0, { ...EA, t0: 10 }), { t: 'shade', a: 0.4 }, st('BURIED + FORGOTTEN', 7, { px: 60, col: V2 }), sub('HERCULANEUM TOO', 4)] },
  { els: [w('volcano', 2, { t0: 4 }), st('1748', 1, { px: 100, col: Y }), sub('A TOWN STILL THERE', 7, { col: G })] },
  { els: [w('volcano', 2, { t0: 9 }), st('BREAD IN THE OVEN', 0, { px: 60, until: 7 }), st('WALL PAINTINGS', 7, { px: 62, until: 11, col: Y }), st('FAST-FOOD COUNTERS', 11, { px: 56, col: G })] },
  { els: [w('volcano', 0, { t0: 6 }), st('GRAFFITI', 1, { px: 84, col: Y }), sub('JOKES · ADVERTS · VOTES', 2, { px: 50 })] },
  { els: [w('volcano', 1, { t0: 8 }), st('EVERYDAY LIFE, FROZEN', 3, { px: 54, col: B })] },
  { els: [w('volcano', 3, { t0: 5 }), st('STILL ACTIVE', 2, { px: 76, col: R }), sub('3 MILLION LIVE NEARBY', 5, { px: 50 })] },
  { els: [w('rome', 1), st('EPISODE 45', 0, { y: 380, px: 80, col: R }), ttl('THE FALL OF ROME', 76, 560)] }
];
export const CLK = ["AD 79", "THE STORY OF US", "AD 79", "AD 79", "AD 79", "AD 79", "AD 79", "AD 79", "AD 79", "AD 79", "AD 79–1700s", "AD 1748", "AD 79", "AD 79", "AD 79", "NOW", "COMING NEXT"];
