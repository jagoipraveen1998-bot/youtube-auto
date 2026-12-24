const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('digital', 2), st("CAN MACHINES THINK?", 10, { px: 74, col: Y })] },
  { els: [w('digital', 0), st('EPISODE 96', 0, { col: R }), ttl("MACHINES THAT LEARN", 74)] },
  { els: [w('lab', 0), st("DARTMOUTH · 1956", 1, { px: 86, col: Y }), sub("ARTIFICIAL INTELLIGENCE", 18, { px: 61, col: B })] },
  { els: [w('islands', 0), st("\"ONE SUMMER\"", 7, { px: 86, col: Y })] },
  { els: [w('digital', 3), st("WRONG BY 50+ YEARS", 3, { px: 78, col: R })] },
  { els: [w('things', 6), st("RULES FOR EVERYTHING", 6, { px: 70, col: Y }), sub("TOO MESSY", 14, { px: 64, col: R })] },
  { els: [w('digital', 2, { t0: 3 }), st("COPY THE BRAIN", 4, { px: 86, col: Y }), sub("LAYERS", 10, { px: 64, col: B })] },
  { els: [w('digital', 2, { t0: 7 }), st("EXAMPLES, NOT RULES", 8, { px: 74, col: G })] },
  { els: [w('fjord', 0, { wx: 'snow' }), st("THE AI WINTER", 13, { px: 86, col: B })] },
  { els: [w('castle', 0), st("1997 · CHESS CHAMPION BEATEN", 1, { px: 50, col: Y }), sub("ONLY CHESS", 13, { px: 64, col: O })] },
  { els: [w('digital', 1), st("IDEAS + DATA + CHIPS", 6, { px: 70, col: Y })] },
  { els: [w('digital', 5), st("2012", 1, { px: 86, col: Y }), sub("IT SEES PICTURES", 14, { px: 64, col: G })] },
  { els: [w('digital', 2, { t0: 11 }), st("ALPHAGO · 2016", 1, { px: 86, col: Y }), sub("BEATS A TOP PLAYER", 11, { px: 64, col: G })] },
  { els: [w('stars', 0), st("A MOVE NOBODY EXPECTED", 3, { px: 64, col: Y }), sub("\"BEAUTIFUL\"", 11, { px: 64, col: B })] },
  { els: [w('digital', 0, { t0: 5 }), st("SEE · LISTEN · PLAY", 3, { px: 74, col: G }), sub("BUT NOT TALK", 12, { px: 64, col: R })] },
  { els: [w('digital', 2, { t0: 1 }), st("THE TRANSFORMER · 2017", 2, { px: 64, col: Y })] },
  { els: [w('digital', 6), st('EPISODE 97', 0, { y: 380, px: 80, col: R }), ttl("MACHINES THAT TALK", 78, 560)] }
];
export const CLK = ["1950", "THE STORY OF US", "1956", "1956", "1956 → 2012", "AD 1960s", "NEURAL NETWORKS", "HOW IT LEARNS", "AI WINTER", "1997", "AD 2010s", "2012", "2016", "2016", "2016", "2017", "COMING NEXT"];
