const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('savanna', 13), st("FIRE MADE US HUMAN", 0, { px: 78, col: O })] },
  { els: [w('savanna', 0, { who: 'ere', torch: 1 }), st('EPISODE 11', 0, { col: R }), ttl("TAMING FIRE", 104)] },
  { els: [w('savanna', 3, { who: 'ere' }), st("HOMO ERECTUS", 11, { px: 86, col: Y })] },
  { els: [w('savanna', 0, { who: 'ere', run: 1 }), st("LONG LEGS", 0, { px: 86, col: Y }), sub("BUILT TO RUN", 12, { px: 64, col: G })] },
  { els: [w('globe', 0, { path: 'er', lon: 45, lat: 22, spin: 3, pt: 6 }), st("FIRST TO LEAVE AFRICA", 5, { px: 67, col: Y })] },
  { els: [w('savanna', 14, { wx: 'wind', who: 'ere' }), st("REACHED GEORGIA", 11, { px: 86, col: Y })] },
  { els: [w('globe', 0, { path: 'er', lon: 92, lat: 16, spin: 2, t0: 5 }), st("CHINA + INDONESIA", 6, { px: 82, col: G })] },
  { els: [w('cave', 0, { sap: 1 }), st("WONDERWERK CAVE", 7, { px: 86, col: Y }), sub("ASH + BURNED BONES", 10, { px: 64, col: O })] },
  { els: [w('cave', 0, { sap: 1, t0: 5 }), st("2026: A NEW STUDY", 4, { px: 82, col: Y }), sub("UP TO ~1.8 MILLION YEARS", 16, { px: 58, col: R })] },
  { els: [w('savanna', 0, { who: 'ere', torch: 1, wild: 1 }), st("THEY DIDN'T LIGHT IT", 7, { px: 70, col: O }), sub("CARRIED FROM WILDFIRES", 12, { px: 64, col: Y })] },
  { els: [w('savanna', 13, { t0: 4 }), st("STARTING FIRE: MUCH LATER", 5, { px: 56, col: O })] },
  { els: [w('savanna', 13, { t0: 8 }), st("WHAT DID IT GIVE US?", 1, { px: 70, col: Y })] },
  { els: [w('savanna', 13, { t0: 11 }), st("WARMTH · LIGHT · SAFETY", 0, { px: 61, col: Y })] },
  { els: [w('savanna', 13, { t0: 15, zoom: 0.2 }), st("COOKING!", 4, { px: 86, col: O }), sub("MORE ENERGY FROM FOOD", 17, { px: 64, col: G })] },
  { els: [w('savanna', 3, { who: 'ere', zoom: 0.4, zy: 0.42 }), st("BIGGER BRAINS", 9, { px: 86, col: Y }), sub("SMALLER TEETH + GUTS", 12, { px: 64, col: O })] },
  { els: [w('savanna', 13, { t0: 22 }), st("THE FIRST STORIES?", 9, { px: 78, col: Y })] },
  { els: [w('iceage', 11), st("A TOUGH NEW COUSIN", 9, { px: 78, col: B })] },
  { els: [w('cave', 1), st('EPISODE 12', 0, { y: 380, px: 80, col: R }), ttl("THE NEANDERTHALS", 88, 560)] }
];
export const CLK = ["1 MILLION YEARS AGO", "THE STORY OF US", "2 MILLION YEARS AGO", "2 MILLION YEARS AGO", "1.9 MILLION YEARS AGO", "1.8 MILLION YEARS AGO", "1.5 MILLION YEARS AGO", "1 MILLION YEARS AGO", "NEW STUDY, 2026", "1.8 MILLION YEARS AGO", "MUCH LATER", "FIRE", "FIRE", "FIRE", "1 MILLION YEARS AGO", "AROUND THE FIRE", "400,000 YEARS AGO", "COMING NEXT"];
