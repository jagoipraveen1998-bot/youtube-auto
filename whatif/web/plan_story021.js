const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('sumer', 0), st("BETWEEN TWO RIVERS", 8, { px: 78, col: B }), sub("TODAY'S IRAQ", 14, { px: 64, col: Y })] },
  { els: [w('sumer', 1), st('EPISODE 21', 0, { col: R }), ttl("THE FIRST CITIES", 88)] },
  { els: [w('globe', 0, { lon: 44, lat: 33, R: 36 }), st("TIGRIS + EUPHRATES", 4, { px: 78, col: B }), sub("MESOPOTAMIA", 10, { px: 64, col: Y })] },
  { els: [w('sumer', 2), st("HARDLY ANY RAIN", 1, { px: 86, col: O }), sub("BUT YEARLY FLOODS", 8, { px: 64, col: B })] },
  { els: [w('sumer', 4), st("CANALS", 3, { px: 86, col: B }), sub("DRY LAND TURNS GREEN", 16, { px: 64, col: G })] },
  { els: [w('sumer', 2, { wx: 'mist', t0: 5 }), st("VILLAGE > TOWN > CITY", 3, { px: 67, col: Y })] },
  { els: [w('sumer', 5), st("THE SUMERIANS", 8, { px: 86, col: Y })] },
  { els: [w('sumer', 0, { t0: 4 }), st("URUK", 3, { px: 86, col: Y }), sub("TENS OF THOUSANDS", 7, { px: 64, col: O })] },
  { els: [w('sumer', 1, { t0: 4 }), st("THE FIRST TRUE CITY", 4, { px: 74, col: Y })] },
  { els: [w('sumer', 3), st("RAISED TEMPLES", 4, { px: 86, col: O }), sub("LATER: ZIGGURATS", 15, { px: 64, col: Y })] },
  { els: [w('sumer', 5, { t0: 3 }), st("NEW JOBS", 0, { px: 86, col: Y }), sub("POTTERS · WEAVERS · PRIESTS", 6, { px: 52, col: G })] },
  { els: [w('sumer', 3, { t0: 5 }), st("KINGS + TEMPLES", 7, { px: 86, col: Y }), sub("GRAIN · PAY · ORDER", 12, { px: 64, col: G })] },
  { els: [w('sumer', 6, { wx: 'wind' }), st("CITY AGAINST CITY", 1, { px: 82, col: R }), sub("THICK WALLS", 11, { px: 64, col: O })] },
  { els: [w('sumer', 0, { t0: 8 }), st("60-MINUTE HOUR", 9, { px: 86, col: Y }), sub("360° CIRCLE", 16, { px: 64, col: G })] },
  { els: [w('sumer', 1, { t0: 7 }), st("SO MUCH TO TRACK", 6, { px: 86, col: O })] },
  { els: [w('sumer', 5, { t0: 6 }), st("A HUGE INVENTION", 8, { px: 86, col: Y })] },
  { els: [w('tablet', 0), st('EPISODE 22', 0, { y: 380, px: 80, col: R }), ttl("THE INVENTION OF WRITING", 58, 560)] }
];
export const CLK = ["4000 BC", "THE STORY OF US", "4000 BC", "4000 BC", "4000 BC", "4000 BC", "SUMER", "3000 BC", "3000 BC", "SUMER", "SUMER", "SUMER", "SUMER", "STILL USED TODAY", "SUMER", "SUMER", "COMING NEXT"];
