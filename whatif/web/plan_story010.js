const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('savanna', 11, { t0: 0.5 }), st("A BROKEN ROCK", 10, { px: 86, col: Y })] },
  { els: [w('savanna', 12), st("BEFORE HUMANS EXISTED", 5, { px: 67, col: O })] },
  { els: [w('savanna', 11, { pair: 1 }), st('EPISODE 10', 0, { col: R }), ttl("THE FIRST TOOLS", 93)] },
  { els: [w('savanna', 4, { tools: 1 }), st("2015 · KENYA", 5, { px: 86, col: Y }), sub("3.3 MILLION YEARS OLD", 10, { px: 64, col: R })] },
  { els: [w('savanna', 12, { t0: 4 }), st("OLDER THAN “HOMO”", 1, { px: 82, col: O })] },
  { els: [w('savanna', 11, { t0: 2, zoom: 0.25 }), st("STRIKE · STRIKE · STRIKE", 7, { px: 58, col: Y }), sub("SHARP FLAKES", 17, { px: 64, col: G })] },
  { els: [w('savanna', 0, { who: 'hab' }), st("A NEW TOOL KIT", 9, { px: 86, col: Y })] },
  { els: [w('savanna', 12, { t0: 2, zoom: 0.2 }), st("OLDOWAN", 3, { px: 86, col: Y }), sub("CHOPPERS + FLAKES", 5, { px: 64, col: G })] },
  { els: [w('savanna', 11, { pair: 1, t0: 3 }), st("CUT MEAT", 6, { px: 86, col: Y }), sub("SMASH BONES FOR MARROW", 17, { px: 64, col: O })] },
  { els: [w('savanna', 0, { who: 'hab', t0: 4 }), st("MORE ENERGY", 3, { px: 86, col: G })] },
  { els: [w('savanna', 3, { who: 'hab' }), st("HOMO HABILIS", 9, { px: 86, col: Y }), sub("“HANDY MAN”", 14, { px: 64, col: G })] },
  { els: [w('savanna', 3, { who: 'hab', zoom: 0.35, zy: 0.05 }), st("A BIGGER BRAIN", 3, { px: 86, col: Y })] },
  { els: [w('savanna', 11, { t0: 5 }), st("BETTER TOOLS > BETTER FOOD", 11, { px: 54, col: Y }), sub("BETTER FOOD > BIGGER BRAIN", 19, { px: 54, col: G })] },
  { els: [w('savanna', 11, { pair: 1, t0: 8 }), st("PLAN EACH STRIKE", 10, { px: 86, col: Y }), sub("LEARN BY WATCHING", 14, { px: 64, col: B })] },
  { els: [w('savanna', 14, { wx: 'mist', who: 'hab' }), st("EVERY TOOL = A LESSON", 6, { px: 67, col: Y })] },
  { els: [w('savanna', 11, { pair: 1, t0: 12 }), st("THE FIRST CULTURE", 5, { px: 82, col: G })] },
  { els: [w('savanna', 0, { who: 'ere', torch: 1 }), st("A REAL SPARK", 11, { px: 86, col: R })] },
  { els: [w('savanna', 13), st('EPISODE 11', 0, { y: 380, px: 80, col: R }), ttl("TAMING FIRE", 100, 560)] }
];
export const CLK = ["3.3 MILLION YEARS AGO", "3.3 MILLION YEARS AGO", "THE STORY OF US", "AD 2015", "3.3 MILLION YEARS AGO", "3.3 MILLION YEARS AGO", "2.6 MILLION YEARS AGO", "2.6 MILLION YEARS AGO", "2.6 MILLION YEARS AGO", "2.6 MILLION YEARS AGO", "2.4 MILLION YEARS AGO", "2.4 MILLION YEARS AGO", "THE LOOP", "NOT EASY", "GENERATIONS", "GENERATIONS", "2 MILLION YEARS AGO", "COMING NEXT"];
