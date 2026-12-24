const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 6), st("INDIA → AMERICA ON FOOT", 4, { px: 61, col: Y })] },
  { els: [w('cosmos', 6, { t0: 4 }), st('EPISODE 19', 0, { col: R }), ttl("ONE GIANT CONTINENT", 74)] },
  { els: [w('globe', 0, { pan: 1, lon: -25, lat: 8, spin: 5 }), st("PANGAEA", 18, { px: 86, col: Y })] },
  { els: [w('trias', 0), st("IT BROKE APART", 2, { px: 86, col: R })] },
  { els: [w('fissure', 0), st("FINGERNAIL SPEED", 13, { px: 86, col: Y })] },
  { els: [w('space', 7, { lon: 95 }), st("HIMALAYAS STILL RISING", 14, { px: 64, col: Y })] },
  { els: [w('cosmos', 6, { t0: 2 }), st("LIKELY", 0, { px: 86, col: Y }), sub("TOGETHER AGAIN", 13, { px: 64, col: G })] },
  { els: [w('cosmos', 6, { t0: 7 }), st("PANGAEA ULTIMA", 9, { px: 86, col: Y })] },
  { els: [w('green', 2), st("TOO FAR FOR RAIN", 16, { px: 86, col: R })] },
  { els: [w('volcano', 0), st("VOLCANO GAS", 0, { px: 86, col: R }), sub("A BRIGHTER SUN", 14, { px: 64, col: O })] },
  { els: [w('green', 2, { t0: 4 }), st("50°C OR MORE", 5, { px: 86, col: R })] },
  { els: [w('cosmos', 6, { t0: 10 }), st("ONLY 8–16% OF THE LAND", 8, { px: 64, col: R })] },
  { els: [w('cret', 0), st("MAMMALS WON", 6, { px: 86, col: G })] },
  { els: [w('savanna', 0), st("A FEW MILLION YEARS", 12, { px: 74, col: O })] },
  { els: [w('space', 0), st("SEE IT COMING", 6, { px: 86, col: G }), sub("BUILD A SHIP", 14, { px: 64, col: Y })] },
  { els: [w('futcity', 1), st("TIME TO GET READY", 12, { px: 82, col: G })] },
  { els: [w('cosmos', 5, { t0: 1 }), st('EPISODE 20', 0, { y: 380, px: 80, col: R }), ttl("THE END OF THE SUN", 78, 560)] }
];
export const CLK = ["250 MILLION YEARS", "THE STORY OF TOMORROW", "REMEMBER?", "200 MILLION YEARS AGO", "EVERY YEAR", "RIGHT NOW", "250 MILLION YEARS", "THE NAME", "THE MIDDLE", "THE AIR", "SUMMER", "FOR MAMMALS", "REMEMBER?", "MOST ANIMALS", "BUT WE CAN", "250 MILLION YEARS", "COMING NEXT"];
