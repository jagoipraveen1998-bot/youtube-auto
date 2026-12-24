const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('trias', 0), st("NOT GIANTS", 4, { px: 86, col: O }), sub("SOME: DOG-SIZED", 12, { px: 64, col: Y })] },
  { els: [w('trias', 1), st("NOT IN CHARGE", 9, { px: 86, col: R })] },
  { els: [w('globe', 0, { pan: 1, lat: 6 }), st('EPISODE 1', 0, { col: R }), ttl("THE DINOSAURS ARRIVE", 70)] },
  { els: [w('fissure', 0), st("250 MILLION YEARS AGO", 0, { px: 67, col: Y }), sub("THE GREAT DYING", 8, { px: 64, col: R })] },
  { els: [w('globe', 0, { pan: 1, lon: -25, lat: 8, spin: 5, green: 0.35 }), st("ONE SUPERCONTINENT", 8, { px: 78, col: Y }), sub("PANGAEA", 11, { px: 64, col: G })] },
  { els: [w('trias', 3, { wx: 'wind' }), st("SCORCHING DESERT", 4, { px: 86, col: O }), sub("TOO HOT · TOO DRY", 6, { px: 64, col: R })] },
  { els: [w('trias', 4), st("LEGS UNDER THE BODY", 13, { px: 74, col: G }), sub("NOT SPRAWLED OUT", 19, { px: 64, col: O })] },
  { els: [w('trias', 0, { t0: 2 }), st("RUN FAST", 4, { px: 86, col: Y }), sub("BREATHE WHILE RUNNING", 7, { px: 64, col: B })] },
  { els: [w('globe', 0, { pan: 0.92, lon: -14, lat: -30, R: 44, dR: -1, spin: 1 }), st("230 MILLION YEARS AGO", 1, { px: 67, col: Y }), sub("ARGENTINA", 12, { px: 64, col: G })] },
  { els: [w('trias', 0, { t0: 5 }), st("EORAPTOR", 0, { px: 86, col: Y }), sub("SMALL + FAST", 1, { px: 64, col: G })] },
  { els: [w('trias', 2), st("HERRERASAURUS", 1, { px: 86, col: Y }), sub("AS LONG AS A CAR", 6, { px: 64, col: O })] },
  { els: [w('trias', 1, { t0: 1 }), st("THE REAL RULERS", 3, { px: 86, col: Y }), sub("CROCODILE RELATIVES", 8, { px: 64, col: R })] },
  { els: [w('fissure', 1), st("201 MILLION YEARS AGO", 2, { px: 67, col: Y }), sub("THE GROUND SPLIT OPEN", 10, { px: 64, col: R })] },
  { els: [w('globe', 0, { pan: 0.97, dp: -0.05, lon: -20, lat: 6, hot: 1, green: 0.4 }), st("PANGAEA TEARS APART", 0, { px: 74, col: R }), sub("LAVA FOR AGES", 7, { px: 64, col: O })] },
  { els: [w('fissure', 0, { t0: 6 }), st("CO2 + HEAT", 4, { px: 86, col: O }), sub("3 IN 4 SPECIES GONE", 11, { px: 64, col: R })] },
  { els: [w('trias', 2, { t0: 5 }), st("RIVALS: GONE", 6, { px: 86, col: R }), sub("DINOSAURS SURVIVED", 9, { px: 64, col: G })] },
  { els: [w('trias', 5), st("THE WORLD WAS THEIRS", 6, { px: 70, col: Y })] },
  { els: [w('jura', 1), st('EPISODE 2', 0, { y: 380, px: 80, col: R }), ttl("THE AGE OF GIANTS", 82, 560)] }
];
export const CLK = ["230 MILLION YEARS AGO", "230 MILLION YEARS AGO", "THE STORY OF US", "252 MILLION YEARS AGO", "TRIASSIC", "TRIASSIC", "TRIASSIC", "TRIASSIC", "230 MILLION YEARS AGO", "230 MILLION YEARS AGO", "230 MILLION YEARS AGO", "TRIASSIC", "201 MILLION YEARS AGO", "201 MILLION YEARS AGO", "201 MILLION YEARS AGO", "200 MILLION YEARS AGO", "200 MILLION YEARS AGO", "COMING NEXT"];
