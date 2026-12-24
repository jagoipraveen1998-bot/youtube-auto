const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('optics', 2), st("FOUR TINY DOTS", 0, { px: 86, col: Y })] },
  { els: [w('optics', 0), st('EPISODE 66', 0, { col: R }), ttl("GALILEO", 108)] },
  { els: [w('globe', 0, { lon: 10, lat: 40 }), st("EARTH AT THE CENTER?", 10, { px: 66, col: O })] },
  { els: [w('stars', 0), st("COPERNICUS", 0, { px: 86, col: Y }), sub("EARTH GOES AROUND THE SUN", 6, { px: 53, col: G })] },
  { els: [w('sea', 1), st("1608", 1, { px: 86, col: Y }), sub("THE TELESCOPE", 4, { px: 64, col: G })] },
  { els: [w('optics', 0, { t0: 4 }), st("HE BUILT BETTER ONES", 10, { px: 66, col: Y })] },
  { els: [w('optics', 1), st("MOUNTAINS + CRATERS", 12, { px: 70, col: Y })] },
  { els: [w('optics', 2, { t0: 3 }), st("JANUARY 1610", 1, { px: 86, col: Y }), sub("THE LIGHTS MOVED", 11, { px: 64, col: O })] },
  { els: [w('optics', 2, { t0: 9 }), st("MOONS OF JUPITER", 3, { px: 83, col: Y }), sub("NOT EVERYTHING CIRCLES US", 8, { px: 53, col: G })] },
  { els: [w('optics', 5), st("VENUS HAS PHASES", 4, { px: 83, col: Y }), sub("LIKE OUR MOON", 7, { px: 64, col: B })] },
  { els: [w('constantinople', 2, { wx: 'mist' }), st("1616", 8, { px: 86, col: Y }), sub("THE CHURCH: FALSE", 10, { px: 64, col: R })] },
  { els: [w('rome', 2), st("1633", 8, { px: 86, col: Y }), sub("ON TRIAL", 14, { px: 64, col: R })] },
  { els: [w('optics', 0, { t0: 9 }), { t: 'shade', a: 0.25 }, st("HOUSE ARREST", 16, { px: 86, col: R })] },
  { els: [w('rome', 0), st("1992", 1, { px: 86, col: Y }), sub("A MISTAKE WAS MADE", 8, { px: 64, col: G })] },
  { els: [w('optics', 5, { t0: 5 }), st("LOOK · MEASURE · TEST", 10, { px: 63, col: G })] },
  { els: [w('optics', 0, { t0: 14 }), st("1642", 2, { px: 86, col: Y })] },
  { els: [w('optics', 3), st('EPISODE 67', 0, { y: 380, px: 80, col: R }), ttl("ISAAC NEWTON", 92, 560)] }
];
export const CLK = ["AD 1610", "THE STORY OF US", "BEFORE 1543", "AD 1543", "AD 1608", "AD 1609", "AD 1609", "JAN 1610", "AD 1610", "AD 1610", "AD 1616", "AD 1633", "1633–1642", "AD 1992", "TODAY", "AD 1642", "COMING NEXT"];
