const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('lab', 4), st("EDIT YOUR OWN CODE", 12, { px: 78, col: Y })] },
  { els: [w('lab', 3), st('EPISODE 95', 0, { col: R }), ttl("REWRITING LIFE", 100)] },
  { els: [w('digital', 0), st("3 BILLION LETTERS", 14, { px: 82, col: Y })] },
  { els: [w('digital', 5), st("13 YEARS", 2, { px: 86, col: Y }), sub("~$3 BILLION", 6, { px: 64, col: O })] },
  { els: [w('lab', 3, { t0: 5 }), st("THE LAST PIECES · 2022", 1, { px: 64, col: Y })] },
  { els: [w('lab', 2), st("ABOUT A DAY", 8, { px: 86, col: G }), sub("A FEW HUNDRED DOLLARS", 14, { px: 64, col: Y })] },
  { els: [w('lab', 3, { t0: 9 }), st("WHAT ABOUT WRITING?", 7, { px: 74, col: B })] },
  { els: [w('lab', 1), st("CRISPR", 12, { px: 86, col: Y })] },
  { els: [w('lab', 0, { empty: 1 }), st("CHARPENTIER + DOUDNA", 3, { px: 70, col: Y }), sub("2012", 1, { px: 64, col: G })] },
  { els: [w('lab', 4, { t0: 1 }), st("SCISSORS WITH A GUIDE", 3, { px: 67, col: Y }), sub("CUTS ONE EXACT PLACE", 16, { px: 64, col: R })] },
  { els: [w('lab', 0, { t0: 5, empty: 1 }), st("NOBEL PRIZE · 2020", 1, { px: 78, col: Y })] },
  { els: [w('things', 4, { plain: 1 }), st("FIRST CRISPR MEDICINE", 4, { px: 67, col: Y }), sub("SICKLE CELL DISEASE", 10, { px: 64, col: B })] },
  { els: [w('india', 3, { plain: 1 }), st("LIFE WITHOUT THE PAIN", 9, { px: 67, col: G })] },
  { els: [w('farm', 0), st("OTHER DISEASES", 5, { px: 86, col: Y }), sub("STRONGER CROPS", 11, { px: 64, col: G })] },
  { els: [w('lab', 4, { t0: 4 }), st("HEALING…", 8, { px: 86, col: G }), sub("OR TOO FAR?", 14, { px: 64, col: R })] },
  { els: [w('digital', 2), st("IT LEARNS BY ITSELF", 7, { px: 74, col: B })] },
  { els: [w('digital', 2, { t0: 5 }), st('EPISODE 96', 0, { y: 380, px: 80, col: R }), ttl("MACHINES THAT LEARN", 74, 560)] }
];
export const CLK = ["4 BILLION YEARS", "THE STORY OF US", "1990", "1990–2003", "2022", "TODAY", "READ → WRITE", "IN BACTERIA", "2012", "HOW IT WORKS", "2020", "2023", "2023", "NOW", "HARD QUESTIONS", "MEANWHILE", "COMING NEXT"];
