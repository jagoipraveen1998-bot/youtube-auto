const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 4), st("EVERYTHING ENDS", 1, { px: 86, col: O }), sub("NOT A SAD STORY", 8, { px: 64, col: G })] },
  { els: [w('cosmos', 5, { t0: 2 }), st('EPISODE 20', 0, { col: R }), ttl("THE END OF THE SUN", 78)] },
  { els: [w('space', 7), st("~4.5 BILLION YEARS OLD", 4, { px: 64, col: Y }), sub("MIDDLE-AGED", 14, { px: 64, col: B })] },
  { els: [w('green', 2), st("ALMOST SURE", 0, { px: 86, col: G }), sub("OCEANS GONE", 12, { px: 64, col: R })] },
  { els: [w('cosmos', 4, { t0: 6 }), st("HUGE + RED", 13, { px: 86, col: R })] },
  { els: [w('cosmos', 4, { t0: 9 }), st("MERCURY · VENUS · EARTH?", 2, { px: 58, col: R })] },
  { els: [w('cosmos', 9, { t0: 1 }), st("A SMALL WHITE STAR", 7, { px: 78, col: B })] },
  { els: [w('cosmos', 5), st("MEET ANDROMEDA", 11, { px: 86, col: Y })] },
  { els: [w('cosmos', 5, { t0: 5 }), st("50 / 50", 11, { px: 86, col: Y })] },
  { els: [w('futcity', 0), st("SO MUCH TIME LEFT", 15, { px: 82, col: G })] },
  { els: [w('green', 3), st("11 IN THE MORNING", 12, { px: 82, col: Y })] },
  { els: [w('savanna', 0), st("CLOSER TO THE BEGINNING", 13, { px: 61, col: G })] },
  { els: [w('digital', 2), st("SOME GUESSES ARE WRONG", 8, { px: 64, col: O })] },
  { els: [w('robot', 0), st("SOMETHING WE MAKE", 14, { px: 82, col: Y })] },
  { els: [w('trias', 0), st("A SMALL DINOSAUR", 8, { px: 86, col: Y })] },
  { els: [w('india', 0), st("ISN'T THAT WONDERFUL?", 13, { px: 67, col: G })] },
  { els: [w('cosmos', 3), st('THANK YOU', 0, { y: 380, px: 96, col: G }), ttl("THE STORY OF TOMORROW", 67, 560)] }
];
export const CLK = ["THE LAST EPISODE", "THE STORY OF TOMORROW", "TODAY", "1 BILLION YEARS", "5 BILLION YEARS", "5 BILLION YEARS", "AFTER THAT", "BILLIONS OF YEARS", "BILLIONS OF YEARS", "DON'T BE AFRAID", "THE SUN'S DAY", "OUR STORY", "20 EPISODES", "THE FUTURE", "120 EPISODES AGO", "TODAY", "20 OF 20"];
