const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('digital', 2), st("A COIN FLIP", 18, { px: 86, col: Y })] },
  { els: [w('robot', 2), st('EPISODE 11', 0, { col: R }), ttl("SMARTER THAN US?", 88)] },
  { els: [w('digital', 5), st("2,700+ AI RESEARCHERS", 11, { px: 67, col: Y })] },
  { els: [w('digital', 2, { t0: 4 }), st("50% BY 2047", 4, { px: 86, col: Y })] },
  { els: [w('digital', 0), st("IT WAS 2060", 7, { px: 86, col: O }), sub("13 YEARS CLOSER", 12, { px: 64, col: R })] },
  { els: [w('stars', 0), st("EVEN THEY DISAGREE", 5, { px: 78, col: O })] },
  { els: [w('assembly', 0), st("NOT BEFORE THE 2100s", 14, { px: 70, col: B })] },
  { els: [w('digital', 6), st("A REAL GUESS", 4, { px: 86, col: O }), sub("THE AI DOESN'T KNOW", 16, { px: 64, col: B })] },
  { els: [w('lab', 3), st("MEDICINE · ENERGY · TEACHERS", 5, { px: 50, col: G })] },
  { els: [w('digital', 5, { t0: 5 }), st("LIES · POWER · WRONG GOALS", 4, { px: 54, col: R })] },
  { els: [w('futcity', 1), st("GOOD IS MORE LIKELY", 7, { px: 74, col: G })] },
  { els: [w('front', 1), st("A SMALL CHANCE OF TERRIBLE", 7, { px: 54, col: R })] },
  { els: [w('sky', 2), st("NOT SAFE BY LUCK", 9, { px: 86, col: Y })] },
  { els: [w('sky', 1), st("RULES + TESTS + LEARNING", 5, { px: 58, col: G })] },
  { els: [w('robot', 0), st("START BEFORE THE CRASH", 12, { px: 64, col: R })] },
  { els: [w('robot', 2, { t0: 4 }), st("HOW WISE ARE WE?", 12, { px: 86, col: Y })] },
  { els: [w('robot', 1), st('EPISODE 12', 0, { y: 380, px: 80, col: R }), ttl("DINNER IN 2050", 100, 560)] }
];
export const CLK = ["2047?", "THE STORY OF TOMORROW", "SURVEY · 2023", "2047", "ONE YEAR EARLIER", "THE EXPERTS", "EVERY JOB?", "HONESTLY", "WHAT COULD GO RIGHT", "WHAT COULD GO WRONG", "THE SURVEY", "THE SURVEY", "THINK OF PLANES", "HOW IT WAS DONE", "WHAT WE CAN DO", "THE REAL QUESTION", "COMING NEXT"];
