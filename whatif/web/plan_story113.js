const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 3), st("ALMOST SURE", 18, { px: 86, col: G })] },
  { els: [w('cosmos', 3, { t0: 3 }), st('EPISODE 13', 0, { col: R }), ttl("THE VISITOR OF 2061", 74)] },
  { els: [w('cosmos', 3, { t0: 6 }), st("ICE + DUST", 8, { px: 86, col: B }), sub("~15 KM LONG", 12, { px: 64, col: Y })] },
  { els: [w('stars', 0), st("ONCE IN ~76 YEARS", 7, { px: 82, col: Y })] },
  { els: [w('persepolis', 0), st("2,000+ YEARS OF NOTES", 8, { px: 67, col: Y })] },
  { els: [w('castle', 0), st("A SIGN FROM THE GODS?", 17, { px: 67, col: O })] },
  { els: [w('optics', 0), st("EDMOND HALLEY", 1, { px: 86, col: Y }), sub("\"IT'LL COME BACK\"", 9, { px: 64, col: G })] },
  { els: [w('stars', 0, { t0: 5 }), st("IT DID", 1, { px: 86, col: G }), sub("16 YEARS AFTER HE DIED", 2, { px: 64, col: O })] },
  { els: [w('city', 3), st("FAR AWAY + FAINT", 9, { px: 86, col: O })] },
  { els: [w('cosmos', 3, { t0: 2 }), st("MUCH BRIGHTER", 7, { px: 86, col: Y })] },
  { els: [w('things', 7), st("HOW OLD WILL YOU BE?", 1, { px: 70, col: Y })] },
  { els: [w('futcity', 1), st("LIKELY", 8, { px: 86, col: Y }), sub("~10 BILLION PEOPLE", 10, { px: 64, col: B })] },
  { els: [w('india', 0), st("INDIA'S PEAK: ~1.7 BILLION", 9, { px: 54, col: Y })] },
  { els: [w('colony', 2), st("A GUESS", 1, { px: 86, col: O }), sub("WATCHING FROM THE MOON", 10, { px: 64, col: B })] },
  { els: [w('cosmos', 3, { t0: 8 }), st("\"I SAW A VIDEO ABOUT THIS\"", 15, { px: 54, col: Y })] },
  { els: [w('cosmos', 3, { t0: 4 }), st("MAYBE THAT'S YOU", 5, { px: 86, col: G })] },
  { els: [w('city', 5), st('EPISODE 14', 0, { y: 380, px: 80, col: R }), ttl("THE MOST CROWDED DAY", 70, 560)] }
];
export const CLK = ["SUMMER 2061", "THE STORY OF TOMORROW", "HALLEY'S COMET", "EVERY ~76 YEARS", "240 BC →", "1066", "1705", "1758", "1986", "SUMMER 2061", "DO THE SUM", "2061", "AROUND 2061", "2061", "2061", "2061", "COMING NEXT"];
