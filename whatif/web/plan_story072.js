const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('mill', 3), st("THE MACHINES CALLED THEM", 14, { px: 58, col: Y })] },
  { els: [w('mill', 0), st('EPISODE 72', 0, { col: R }), ttl("THE FACTORY AGE", 93)] },
  { els: [w('medtown', 0), st("SPINNING AT HOME", 2, { px: 86, col: Y }), sub("ALL BY HAND", 11, { px: 64, col: O })] },
  { els: [w('mill', 4), st("MANY THREADS AT ONCE", 8, { px: 70, col: Y })] },
  { els: [w('mill', 0, { t0: 6 }), st("PEOPLE WENT TO THE MACHINES", 8, { px: 52, col: Y }), sub("\"MILLS\"", 16, { px: 64, col: O })] },
  { els: [w('mill', 2), st("MANCHESTER", 0, { px: 86, col: Y }), sub("\"COTTONOPOLIS\"", 8, { px: 64, col: G })] },
  { els: [w('mill', 4, { t0: 5 }), st("CLOTH BECAME CHEAP", 2, { px: 78, col: G })] },
  { els: [w('mill', 2, { t0: 6 }), st("12-HOUR SHIFTS", 10, { px: 86, col: R })] },
  { els: [w('mill', 0, { t0: 12 }), { t: 'shade', a: 0.15 }, st("CHILDREN WORKED TOO", 0, { px: 74, col: R })] },
  { els: [w('mill', 3, { t0: 5 }), st("SMOKE + DIRTY WATER", 8, { px: 74, col: R })] },
  { els: [w('jungle', 0), { t: 'shade', a: 0.2 }, st("COTTON PICKED BY ENSLAVED PEOPLE", 4, { px: 44, col: R })] },
  { els: [w('mill', 2, { t0: 12 }), st("\"WE NEED CHANGE\"", 7, { px: 86, col: Y })] },
  { els: [w('mill', 2, { t0: 16 }), st("1833", 1, { px: 86, col: Y }), sub("NO FACTORY WORK UNDER 9", 10, { px: 61, col: G })] },
  { els: [w('medtown', 1), st("SHORTER HOURS", 6, { px: 86, col: G }), sub("HIGHER WAGES", 8, { px: 64, col: Y })] },
  { els: [w('mill', 3, { t0: 10 }), st("HALF OF BRITAIN IN TOWNS", 7, { px: 58, col: Y })] },
  { els: [w('rail', 2), st("DOWN THE TRACKS…", 11, { px: 86, col: O })] },
  { els: [w('rail', 0), st('EPISODE 73', 0, { y: 380, px: 80, col: R }), ttl("THE RAILWAYS", 100, 560)] }
];
export const CLK = ["AD 1770s", "THE STORY OF US", "AD 1700", "AD 1760s", "AD 1770s", "AD 1800s", "AD 1800s", "AD 1800s", "AD 1800s", "AD 1800s", "AD 1800s", "AD 1820s", "1833", "AD 1850s", "1851", "AD 1820s", "COMING NEXT"];
