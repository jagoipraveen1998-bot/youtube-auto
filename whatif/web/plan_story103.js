const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 1), st("ALMOST SURE", 19, { px: 86, col: G })] },
  { els: [w('cosmos', 1, { t0: 4 }), st('EPISODE 3', 0, { col: R }), ttl("THE ASTEROID", 104)] },
  { els: [w('cosmos', 1, { t0: 1 }), st("APOPHIS", 3, { px: 86, col: Y }), sub("~375 METERS WIDE", 6, { px: 64, col: O })] },
  { els: [w('optics', 0), st("FOUND IN 2004", 5, { px: 86, col: Y })] },
  { els: [w('space', 7), st("A SMALL CHANCE OF A HIT?", 12, { px: 58, col: R })] },
  { els: [w('optics', 0, { t0: 5 }), st("20 YEARS OF MEASURING", 6, { px: 67, col: B })] },
  { els: [w('stars', 0), st("IT WILL MISS", 10, { px: 86, col: G })] },
  { els: [w('cosmos', 1, { t0: 3 }), st("32,000 KM AWAY", 7, { px: 86, col: Y })] },
  { els: [w('space', 1), st("CLOSER THAN SOME SATELLITES", 1, { px: 52, col: Y })] },
  { els: [w('india', 3, { plain: 1 }), st("2 BILLION PEOPLE CAN SEE IT", 6, { px: 52, col: Y })] },
  { els: [w('cosmos', 3), st("LIKE A SLOW STAR", 11, { px: 86, col: B })] },
  { els: [w('space', 4), st("SPACECRAFT WILL BE THERE", 0, { px: 58, col: Y })] },
  { els: [w('cosmos', 1, { t0: 5 }), st("EARTH PULLS ON IT", 3, { px: 82, col: O })] },
  { els: [w('stars', 0, { t0: 5 }), st("ANOTHER MIGHT NOT MISS", 7, { px: 64, col: R })] },
  { els: [w('cret', 0), st("THEY HAD NO WARNING", 3, { px: 74, col: R }), sub("WE DO", 10, { px: 64, col: G })] },
  { els: [w('cosmos', 3, { t0: 3 }), st("LOOK UP + WAVE", 12, { px: 86, col: Y })] },
  { els: [w('city', 3), st('EPISODE 4', 0, { y: 380, px: 80, col: R }), ttl("YOUR JOB IN 2030", 88, 560)] }
];
export const CLK = ["13 APRIL 2029", "THE STORY OF TOMORROW", "13 APRIL 2029", "2004", "2004", "2004–2024", "13 APRIL 2029", "13 APRIL 2029", "13 APRIL 2029", "13 APRIL 2029", "13 APRIL 2029", "2029", "13 APRIL 2029", "ONE DAY", "66 MILLION YEARS AGO", "13 APRIL 2029", "COMING NEXT"];
