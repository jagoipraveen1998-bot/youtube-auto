const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('icecamp', 4, { wx: 'snow', pack: 1 }), st("20,000 YEARS AGO", 0, { px: 86, col: Y }), sub("ENDLESS WINTER", 4, { px: 64, col: B })] },
  { els: [w('icecamp', 0), st("NO BRICK WALLS", 5, { px: 86, col: O })] },
  { els: [w('icecamp', 6, { wx: 'snow', walk: 1, nodog: 1 }), st('EPISODE 15', 0, { col: R }), ttl("SURVIVING THE ICE AGE", 67)] },
  { els: [w('globe', 0, { lon: 10, lat: 55, ice: 1, R: 44 }), st("LAST GLACIAL MAXIMUM", 3, { px: 70, col: B }), sub("THE COLDEST POINT", 7, { px: 64, col: Y })] },
  { els: [w('globe', 0, { lon: -50, lat: 62, ice: 1, spin: 6 }), st("HUGE ICE SHEETS", 0, { px: 86, col: B }), sub("FROZEN GRASSLAND", 14, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 12, lat: 44, ice: 1, R: 38 }), st("RETREAT SOUTH", 2, { px: 86, col: Y }), sub("SPAIN · ITALY · BALKANS", 8, { px: 61, col: G })] },
  { els: [w('icecamp', 0, { t0: 4 }), st("SOME STAY", 2, { px: 86, col: B }), sub("THEY GET CLEVER", 9, { px: 64, col: Y })] },
  { els: [w('icecamp', 1), st("BONE NEEDLES", 1, { px: 86, col: Y }), sub("FITTED FUR CLOTHES", 9, { px: 64, col: O })] },
  { els: [w('icecamp', 6, { wx: 'snow', walk: 1, nodog: 1, t0: 3 }), st("WARM LAYERS", 0, { px: 86, col: O })] },
  { els: [w('icecamp', 0, { t0: 1 }), st("HOUSES OF BONE", 11, { px: 86, col: Y })] },
  { els: [w('icecamp', 0, { t0: 7 }), st("MEZHYRICH, UKRAINE", 1, { px: 78, col: Y }), sub("~18,000 YEARS OLD", 19, { px: 64, col: G })] },
  { els: [w('icecamp', 2, { wx: 'wind' }), st("SPEAR-THROWERS", 7, { px: 86, col: Y }), sub("FASTER + FURTHER", 12, { px: 64, col: O })] },
  { els: [w('icecamp', 3, { empty: 1, one: 1 }), st("BONES AS FUEL", 1, { px: 86, col: O }), sub("FROZEN FOOD STORES", 10, { px: 64, col: B })] },
  { els: [w('icecamp', 6, { wx: 'snow', walk: 1, nodog: 1, t0: 6 }), st("LONG-DISTANCE TRADE", 4, { px: 74, col: Y }), sub("NEVER ALONE", 13, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 10, lat: 55, R: 44 }), st("THE WORLD WARMS", 9, { px: 86, col: O })] },
  { els: [w('globe', 0, { lon: -20, lat: 50, spin: 6 }), st("ICE MELTS", 3, { px: 86, col: B }), sub("SEAS RISE", 6, { px: 64, col: Y })] },
  { els: [w('icecamp', 3), st("A NEW FRIEND", 11, { px: 86, col: Y })] },
  { els: [w('icecamp', 4, { dog: 1 }), st('EPISODE 16', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST DOGS", 100, 560)] }
];
export const CLK = ["20,000 YEARS AGO", "20,000 YEARS AGO", "THE STORY OF US", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "18,000 YEARS AGO", "18,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "15,000 YEARS AGO", "12,000 YEARS AGO", "THE ICE AGE", "COMING NEXT"];
