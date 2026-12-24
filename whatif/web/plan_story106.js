const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 3), st("HALF OF NEW CARS: ELECTRIC", 4, { px: 54, col: Y })] },
  { els: [w('futcity', 2), st('EPISODE 6', 0, { col: R }), ttl("THE ROAD OF 2035", 88)] },
  { els: [w('city', 5), st("LIKELY", 14, { px: 86, col: Y })] },
  { els: [w('city', 3, { t0: 4 }), st("1 IN 4 ALREADY", 8, { px: 86, col: G })] },
  { els: [w('futcity', 0), st("WHERE IS THE NOISE?", 12, { px: 74, col: Y })] },
  { els: [w('futcity', 0, { t0: 4 }), st("CLEANER AIR", 8, { px: 86, col: G })] },
  { els: [w('wheels', 5), st("PETROL CARS STILL HERE", 10, { px: 64, col: O })] },
  { els: [w('city', 3, { t0: 7 }), st("NO DRIVER", 11, { px: 86, col: R })] },
  { els: [w('city', 2, { dark: 1 }), st("ROBOT TAXIS", 0, { px: 86, col: Y }), sub("AMERICA + CHINA", 11, { px: 64, col: B })] },
  { els: [w('futcity', 0, { dark: 1 }), st("A GUESS", 1, { px: 86, col: O }), sub("NORMAL IN BIG CITIES", 8, { px: 64, col: Y })] },
  { els: [w('india', 3, { plain: 1 }), st("COWS · CARTS · SCOOTERS", 3, { px: 61, col: Y })] },
  { els: [w('city', 3, { t0: 2 }), st("1 MILLION+ ROAD DEATHS", 6, { px: 64, col: R })] },
  { els: [w('city', 1), st("MILLIONS OF DRIVERS?", 4, { px: 70, col: R })] },
  { els: [w('green', 0), st("METALS · POWER · RECYCLING", 4, { px: 54, col: O })] },
  { els: [w('futcity', 2, { t0: 3 }), st("A TRAIN. A SAFE PATH.", 15, { px: 67, col: G })] },
  { els: [w('cosmos', 7), st("A DIFFERENT FIRE", 13, { px: 86, col: O })] },
  { els: [w('cosmos', 7), st('EPISODE 7', 0, { y: 380, px: 80, col: R }), ttl("A STAR ON EARTH", 93, 560)] }
];
export const CLK = ["2035", "THE STORY OF TOMORROW", "2035", "2026", "2035", "2035", "2035", "TODAY", "TODAY", "2035", "THE HARDEST TEST", "EVERY YEAR", "THE QUESTION", "WE ALSO NEED", "THE BEST ANSWER", "2035", "COMING NEXT"];
