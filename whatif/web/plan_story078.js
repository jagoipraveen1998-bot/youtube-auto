const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 0), st("HORSES → CARS", 8, { px: 86, col: Y })] },
  { els: [w('city', 1), st('EPISODE 78', 0, { col: R }), ttl("THE CAR", 104)] },
  { els: [w('city', 0, { t0: 5 }), st("KARL BENZ · 1886", 1, { px: 86, col: Y }), sub("3 WHEELS + PETROL", 9, { px: 64, col: G })] },
  { els: [w('rail', 2), st("BERTHA BENZ", 5, { px: 86, col: Y }), sub("100 KM WITH HER SONS", 16, { px: 64, col: G })] },
  { els: [w('medtown', 1), st("FIXED IT HERSELF", 4, { px: 86, col: Y }), sub("FUEL FROM A PHARMACY", 12, { px: 64, col: O })] },
  { els: [w('city', 0, { t0: 9 }), st("TOYS FOR THE RICH", 3, { px: 82, col: Y }), sub("MANY WERE ELECTRIC!", 14, { px: 64, col: B })] },
  { els: [w('city', 1, { t0: 4 }), st("HENRY FORD · MODEL T", 10, { px: 70, col: Y })] },
  { els: [w('assembly', 0), st("MOVING ASSEMBLY LINE", 6, { px: 70, col: Y })] },
  { els: [w('assembly', 0, { t0: 6 }), st("12 HOURS → 90 MINUTES", 5, { px: 67, col: Y })] },
  { els: [w('city', 1, { t0: 8 }), st("PRICES FELL", 2, { px: 86, col: G })] },
  { els: [w('city', 3, { t0: 3 }), st("ROADS · SUBURBS · LIGHTS", 3, { px: 58, col: Y })] },
  { els: [w('mill', 3), st("OIL", 0, { px: 86, col: O })] },
  { els: [w('wheels', 5, { t0: 5 }), st("FREEDOM", 3, { px: 86, col: G }), sub("+ CRASHES + DIRTY AIR", 8, { px: 64, col: R })] },
  { els: [w('city', 3), st("1 MILLION+ DEATHS A YEAR", 3, { px: 58, col: R })] },
  { els: [w('city', 3, { t0: 6 }), st("ELECTRIC CARS ARE BACK", 1, { px: 64, col: G })] },
  { els: [w('sky', 1), st("THEY WANTED TO FLY", 10, { px: 78, col: Y })] },
  { els: [w('sky', 0), st('EPISODE 79', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST FLIGHT", 88, 560)] }
];
export const CLK = ["1900 → 1920", "THE STORY OF US", "1886", "1888", "1888", "1900", "1908", "1913", "1913", "AD 1920s", "AD 1950s", "AD 1950s", "FREEDOM…", "EVERY YEAR", "TODAY", "1903", "COMING NEXT"];
