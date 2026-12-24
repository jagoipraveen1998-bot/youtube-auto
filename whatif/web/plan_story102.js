const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('space', 6), st("A NEW FOOTPRINT?", 10, { px: 86, col: Y })] },
  { els: [w('space', 2), st('EPISODE 2', 0, { col: R }), ttl("2028", 104)] },
  { els: [w('space', 2, { t0: 5 }), st("THE LAST ONE LEFT IN 1972", 1, { px: 56, col: O })] },
  { els: [w('space', 0), st("NASA'S PLAN: 2028", 2, { px: 82, col: Y })] },
  { els: [w('space', 0, { still: 1 }), st("MAYBE", 15, { px: 86, col: O })] },
  { els: [w('city', 5), st("LOS ANGELES OLYMPICS", 9, { px: 70, col: Y })] },
  { els: [w('india', 0), st("CRICKET IS BACK!", 1, { px: 86, col: G }), sub("FIRST TIME SINCE 1900", 10, { px: 64, col: Y })] },
  { els: [w('india', 2), st("ALMOST SURE", 0, { px: 86, col: G }), sub("INDIA WILL BE WATCHING", 8, { px: 64, col: Y })] },
  { els: [w('things', 7), st("THE QUIET CHANGE", 6, { px: 86, col: Y })] },
  { els: [w('digital', 6), st("YOU ASK. IT ANSWERS.", 2, { px: 70, col: B })] },
  { els: [w('robot', 2), st("LIKELY", 0, { px: 86, col: Y }), sub("AI DOES A WHOLE JOB", 10, { px: 64, col: G })] },
  { els: [w('digital', 5), st("YOU CHECK THE WORK", 2, { px: 78, col: Y })] },
  { els: [w('digital', 2), st("SAVES HOURS", 3, { px: 86, col: G }), sub("MAKES MISTAKES", 8, { px: 64, col: R })] },
  { els: [w('things', 7, { t0: 4 }), st("NEVER SHARE PASSWORDS", 5, { px: 67, col: R })] },
  { els: [w('things', 1), st("A GUESS", 1, { px: 86, col: O }), sub("A FAMILY SECRET WORD", 7, { px: 64, col: Y })] },
  { els: [w('robot', 0), st("PROTECT YOUR FAMILY", 6, { px: 74, col: G })] },
  { els: [w('cosmos', 1), st('EPISODE 3', 0, { y: 380, px: 80, col: R }), ttl("THE ASTEROID", 100, 560)] }
];
export const CLK = ["2028?", "THE STORY OF TOMORROW", "1972", "2028", "2028", "JULY 2028", "JULY 2028", "JULY 2028", "2028", "TODAY", "2028", "2028", "2028", "BE CAREFUL", "2028", "START TODAY", "COMING NEXT"];
