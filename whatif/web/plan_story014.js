const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cave', 2, { wall: 'story' }), st("THE OLDEST STORY", 1, { px: 86, col: Y })] },
  { els: [w('cave', 2, { wall: 'story', paint: 0, t0: 3 }), st("51,000+ YEARS OLD", 3, { px: 82, col: R })] },
  { els: [w('cave', 5, { wall: 'lasc', watch: 1 }), st('EPISODE 14', 0, { col: R }), ttl("THE FIRST ART", 104)] },
  { els: [w('cave', 3), st("BLOMBOS CAVE", 4, { px: 86, col: Y }), sub("RED OCHRE ON STONE", 12, { px: 64, col: R })] },
  { els: [w('cave', 3, { t0: 5 }), st("OLDEST KNOWN DRAWING", 2, { px: 70, col: Y })] },
  { els: [w('cave', 2, { wall: 'story', paint: 0 }), st("SULAWESI, INDONESIA", 5, { px: 74, col: Y }), sub("3 FIGURES + A WILD PIG", 13, { px: 64, col: O })] },
  { els: [w('cave', 5, { wall: 'story', paint: 0 }), st("2024: NEW DATING", 4, { px: 86, col: Y }), sub("51,200+ YEARS OLD", 12, { px: 64, col: R })] },
  { els: [w('cave', 2, { wall: 'story', k: 1, t0: 2 }), st("NOT JUST A PICTURE", 1, { px: 78, col: O }), sub("A STORY", 9, { px: 64, col: Y })] },
  { els: [w('cave', 2, { wall: 'chau', paint: 0 }), st("CHAUVET, FRANCE", 3, { px: 86, col: Y }), sub("LIONS · HORSES · RHINOS", 8, { px: 61, col: O })] },
  { els: [w('cave', 5, { wall: 'chau', k: 2 }), st("BUMPS IN THE ROCK", 4, { px: 82, col: Y }), sub("THEY SEEM TO MOVE", 16, { px: 64, col: O })] },
  { els: [w('cave', 5, { wall: 'lasc', watch: 1 }), st("LASCAUX", 1, { px: 86, col: Y }), sub("WHOLE WALLS", 9, { px: 64, col: O })] },
  { els: [w('cave', 3, { fig: 1 }), st("IVORY FIGURES", 5, { px: 86, col: Y }), sub("BONE FLUTES", 8, { px: 64, col: G })] },
  { els: [w('cave', 0, { sap: 1 }), st("WHY MAKE ART?", 0, { px: 86, col: O }), sub("STORIES · TEACHING · SACRED", 12, { px: 52, col: Y })] },
  { els: [w('cave', 2, { wall: 'lasc', k: 1 }), st("THINKING BEYOND NOW", 2, { px: 74, col: B })] },
  { els: [w('cave', 2, { wall: 'lasc', paint: 0, t0: 4 }), st("IMAGINATION", 0, { px: 86, col: Y }), sub("CITIES · BOOKS · COMPUTERS", 9, { px: 54, col: G })] },
  { els: [w('iceage', 11, { wx: 'snow', sap: 1, snow: 1 }), st("THE COLDEST PART", 7, { px: 86, col: B })] },
  { els: [w('iceage', 8, { snow: 1 }), st('EPISODE 15', 0, { y: 380, px: 80, col: R }), ttl("SURVIVING THE ICE AGE", 67, 560)] }
];
export const CLK = ["INDONESIA", "INDONESIA", "THE STORY OF US", "73,000 YEARS AGO", "73,000 YEARS AGO", "SULAWESI", "NEW DATING, 2024", "51,200 YEARS AGO", "36,000 YEARS AGO", "36,000 YEARS AGO", "17,000 YEARS AGO", "40,000 YEARS AGO", "WHY?", "IMAGINATION", "IMAGINATION", "20,000 YEARS AGO", "COMING NEXT"];
