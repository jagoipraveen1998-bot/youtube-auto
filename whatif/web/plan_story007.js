const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('iceage', 1), st("MAMMOTHS STILL ALIVE", 2, { px: 70, col: Y }), sub("AFTER THE GREAT PYRAMID", 8, { px: 61, col: O })] },
  { els: [w('iceage', 0, { wx: 'snow' }), st("THE ICE AGE WORLD", 3, { px: 82, col: B })] },
  { els: [w('iceage', 8), st('EPISODE 7', 0, { col: R }), ttl("GIANTS OF THE ICE AGE", 67)] },
  { els: [w('iceage', 0, { wx: 'wind', t0: 4 }), st("THE MAMMOTH STEPPE", 17, { px: 78, col: Y }), sub("EUROPE TO AMERICA", 7, { px: 64, col: G })] },
  { els: [w('iceage', 1, { t0: 3 }), st("ELEPHANT-SIZED", 10, { px: 86, col: Y }), sub("THICK HAIR + FAT", 13, { px: 64, col: O })] },
  { els: [w('iceage', 1, { t0: 9 }), st("TUSKS OVER 4 METERS", 6, { px: 74, col: R })] },
  { els: [w('iceage', 2), st("WOOLLY RHINO", 1, { px: 86, col: Y }), sub("HORN LONGER THAN AN ARM", 7, { px: 61, col: R })] },
  { els: [w('iceage', 3), st("MEGATHERIUM", 7, { px: 86, col: Y }), sub("ELEPHANT-SIZED SLOTH", 13, { px: 64, col: O })] },
  { els: [w('iceage', 4), st("GLYPTODON", 0, { px: 86, col: Y }), sub("A CAR-SIZED ARMADILLO", 3, { px: 64, col: O })] },
  { els: [w('iceage', 5), st("SMILODON", 3, { px: 86, col: R }), sub("FANGS ~30 CM", 8, { px: 64, col: Y })] },
  { els: [w('iceage', 6), st("IRISH ELK", 1, { px: 86, col: Y }), sub("ANTLERS 3.5+ METERS WIDE", 10, { px: 58, col: O })] },
  { els: [w('iceage', 0, { wx: 'mist', t0: 9, snow: 0.2 }), st("MOST DISAPPEARED", 10, { px: 86, col: R })] },
  { els: [w('globe', 0, { ice: 0.75, dice: -0.09, lon: 30, lat: 45 }), st("WARMING CLIMATE", 5, { px: 86, col: R }), sub("GRASSLANDS SHRANK", 7, { px: 64, col: O })] },
  { els: [w('iceage', 8, { t0: 3 }), st("A NEW HUNTER", 2, { px: 86, col: R }), sub("HUMANS", 9, { px: 64, col: Y })] },
  { els: [w('iceage', 0, { t0: 2, men: 1 }), st("PROBABLY BOTH", 8, { px: 86, col: Y })] },
  { els: [w('iceage', 1, { t0: 1, lone: 1, snow: 0.8 }), st("THE LAST MAMMOTHS", 2, { px: 82, col: Y }), sub("A REMOTE ARCTIC ISLAND", 7, { px: 64, col: B })] },
  { els: [w('globe', 0, { ice: 0.3, lon: 20, lat: 5, R: 46 }), st("BACK TO AFRICA", 17, { px: 86, col: Y })] },
  { els: [w('jungle', 0), st('EPISODE 8', 0, { y: 380, px: 80, col: R }), ttl("OUR APE ANCESTORS", 82, 560)] }
];
export const CLK = ["2,500 BC", "20,000 YEARS AGO", "THE STORY OF US", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "SOUTH AMERICA", "SOUTH AMERICA", "THE AMERICAS", "EURASIA", "~12,000 YEARS AGO", "WARMING", "HUMANS SPREAD", "MOST LIKELY", "4,000 YEARS AGO", "AFRICA", "COMING NEXT"];
