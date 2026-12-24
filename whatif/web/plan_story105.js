const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cosmos', 2), st("PEOPLE LIVE UP THERE", 4, { px: 70, col: Y })] },
  { els: [w('cosmos', 8), st('EPISODE 5', 0, { col: R }), ttl("THE FALLING STATION", 74)] },
  { els: [w('cosmos', 2, { t0: 4 }), st("A FOOTBALL FIELD", 9, { px: 86, col: Y }), sub("400+ TONS", 15, { px: 64, col: O })] },
  { els: [w('cosmos', 2, { t0: 8 }), st("NEVER EMPTY", 6, { px: 86, col: G })] },
  { els: [w('space', 7), st("20+ COUNTRIES", 4, { px: 86, col: Y })] },
  { els: [w('cosmos', 2, { t0: 2 }), st("EVERYTHING GETS OLD", 3, { px: 74, col: O })] },
  { els: [w('stars', 0), st("THE PLAN: BRING IT DOWN", 7, { px: 61, col: R })] },
  { els: [w('space', 5), st("PUSHED LOWER + LOWER", 12, { px: 70, col: Y })] },
  { els: [w('cosmos', 8), st("MOST OF IT BURNS", 14, { px: 86, col: R })] },
  { els: [w('ship', 0), st("POINT NEMO", 7, { px: 86, col: Y }), sub("THE LONELIEST PLACE", 14, { px: 64, col: B })] },
  { els: [w('cosmos', 8, { t0: 4 }), st("LIKELY", 4, { px: 86, col: Y })] },
  { els: [w('cosmos', 2, { t0: 6 }), st("CHINA HAS ITS OWN", 3, { px: 82, col: Y })] },
  { els: [w('space', 0), st("INDIA'S OWN STATION · 2035", 8, { px: 54, col: G })] },
  { els: [w('cosmos', 2), st("A GUESS", 1, { px: 86, col: O }), sub("BUY A TICKET?", 10, { px: 64, col: Y })] },
  { els: [w('wall', 0), st("THEY DIDN'T ALWAYS AGREE", 8, { px: 58, col: R })] },
  { els: [w('space', 7, { t0: 5 }), st("TOGETHER", 12, { px: 86, col: G })] },
  { els: [w('futcity', 2), st('EPISODE 6', 0, { y: 380, px: 80, col: R }), ttl("THE ROAD OF 2035", 88, 560)] }
];
export const CLK = ["RIGHT NOW", "THE STORY OF TOMORROW", "THE ISS", "SINCE NOV 2000", "SINCE 2000", "GETTING OLD", "2030–2031", "2030–2031", "2031", "2031", "2031", "TODAY", "BY 2035", "ONE DAY", "ON THE GROUND", "UP THERE", "COMING NEXT"];
