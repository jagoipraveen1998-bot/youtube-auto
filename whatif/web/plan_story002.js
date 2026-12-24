const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('jura', 0), st("LONGER THAN 3 BUSES", 3, { px: 74, col: Y })] },
  { els: [w('jura', 6), st("HOW SO BIG?", 6, { px: 86, col: O })] },
  { els: [w('jura', 5), st('EPISODE 2', 0, { col: R }), ttl("THE AGE OF GIANTS", 82)] },
  { els: [w('globe', 0, { pan: 0.8, dp: -0.03, lon: -25, lat: 18, green: 0.8 }), st("THE JURASSIC BEGINS", 6, { px: 74, col: Y }), sub("NEW SEAS OPEN", 13, { px: 64, col: B })] },
  { els: [w('jura', 5, { wx: 'rain', t0: 4 }), st("WARM + WET", 6, { px: 86, col: G }), sub("NO GRASS · NO FLOWERS", 18, { px: 64, col: O })] },
  { els: [w('jura', 0, { t0: 5 }), st("THE SAUROPODS", 7, { px: 86, col: Y }), sub("LONG-NECKED GIANTS", 4, { px: 64, col: G })] },
  { els: [w('jura', 0, { t0: 9 }), st("DIPLODOCUS", 0, { px: 86, col: Y }), sub("~27 METERS", 3, { px: 64, col: R })] },
  { els: [w('jura', 1, { t0: 2 }), st("BRACHIOSAURUS", 0, { px: 86, col: Y }), sub("REACHED THE TREETOPS", 11, { px: 64, col: G })] },
  { els: [w('jura', 4, { wx: 'mist' }), st("AIR POCKETS IN BONES", 11, { px: 70, col: B }), sub("LIGHT BUT STRONG", 17, { px: 64, col: G })] },
  { els: [w('jura', 1, { t0: 7 }), st("NO CHEWING", 2, { px: 86, col: O }), sub("SWALLOWED WHOLE", 4, { px: 64, col: Y })] },
  { els: [w('jura', 3), st("GRAPEFRUIT-SIZED EGGS", 3, { px: 67, col: Y }), sub("THEN: SUPER FAST GROWTH", 12, { px: 61, col: G })] },
  { els: [w('jura', 2, { wx: 'wind' }), st("ALLOSAURUS", 5, { px: 86, col: R }), sub("JAGGED TEETH", 11, { px: 64, col: O })] },
  { els: [w('jura', 6, { t0: 4 }), st("PATAGOTITAN", 8, { px: 86, col: Y }), sub("37 METERS · 57 TONNES", 13, { px: 64, col: R })] },
  { els: [w('jura', 4, { t0: 4 }), st("ONE THIGH BONE", 1, { px: 86, col: Y }), sub("TALLER THAN A MAN", 5, { px: 64, col: O })] },
  { els: [w('jura', 0, { t0: 14 }), st("ARGENTINOSAURUS", 0, { px: 86, col: Y }), sub("EVEN HEAVIER?", 5, { px: 64, col: O })] },
  { els: [w('jura', 5, { t0: 9 }), st("NOTHING HEAVIER ON LAND", 0, { px: 61, col: Y })] },
  { els: [w('feather', 8), st("SMALL + FEATHERED", 7, { px: 82, col: G }), sub("HEADING FOR THE SKY", 14, { px: 64, col: B })] },
  { els: [w('feather', 3), st('EPISODE 3', 0, { y: 380, px: 80, col: R }), ttl("HOW DINOSAURS LEARNED TO FLY", 50, 560)] }
];
export const CLK = ["150 MILLION YEARS AGO", "150 MILLION YEARS AGO", "THE STORY OF US", "200 MILLION YEARS AGO", "JURASSIC", "JURASSIC", "JURASSIC", "JURASSIC", "JURASSIC", "JURASSIC", "JURASSIC", "150 MILLION YEARS AGO", "100 MILLION YEARS AGO", "100 MILLION YEARS AGO", "95 MILLION YEARS AGO", "SINCE THEN", "150 MILLION YEARS AGO", "COMING NEXT"];
