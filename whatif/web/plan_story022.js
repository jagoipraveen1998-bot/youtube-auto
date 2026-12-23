const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('tablet', 1), st("NOT FOR STORIES", 5, { px: 86, col: O }), sub("TO COUNT SHEEP", 11, { px: 64, col: Y })] },
  { els: [w('tablet', 0), st('EPISODE 22', 0, { col: R }), ttl("THE INVENTION OF WRITING", 58)] },
  { els: [w('sumer', 0), st("URUK", 0, { px: 86, col: Y }), sub("GRAIN · BEER · SHEEP · CLOTH", 12, { px: 50, col: G })] },
  { els: [w('tablet', 2), st("TOO MUCH TO REMEMBER", 0, { px: 70, col: O })] },
  { els: [w('tablet', 1, { t0: 3 }), st("CLAY TOKENS", 7, { px: 86, col: Y }), sub("1 TOKEN = 1 SHEEP", 13, { px: 64, col: G })] },
  { els: [w('tablet', 0, { pict: 1 }), st("PICTURES = THINGS", 9, { px: 82, col: Y }), sub("MARKS = NUMBERS", 4, { px: 64, col: O })] },
  { els: [w('tablet', 5), st("CUT REED", 5, { px: 86, col: G }), sub("CUNEIFORM = WEDGE-SHAPED", 14, { px: 58, col: Y })] },
  { els: [w('tablet', 5, { pict: 1, t0: 2 }), st("MOSTLY LISTS", 5, { px: 86, col: Y }), sub("WHO OWES WHAT", 7, { px: 64, col: O })] },
  { els: [w('tablet', 0, { t0: 4 }), st("SIGNS BECOME SOUNDS", 8, { px: 74, col: Y }), sub("LAWS + STORIES", 18, { px: 64, col: G })] },
  { els: [w('tablet', 2, { t0: 4 }), st("SCRIBE SCHOOL", 8, { px: 86, col: Y }), sub("YEARS OF COPYING", 11, { px: 64, col: O })] },
  { els: [w('tablet', 4), st("HIEROGLYPHS", 9, { px: 86, col: Y })] },
  { els: [w('globe', 0, { lon: 110, lat: 32, spin: 10 }), st("CHINA", 7, { px: 86, col: Y }), sub("MESOAMERICA", 10, { px: 64, col: G })] },
  { els: [w('tablet', 3), st("MESSAGES · LAWS", 4, { px: 86, col: Y }), sub("MEMORY", 13, { px: 64, col: G })] },
  { els: [w('tablet', 0, { t0: 7 }), st("EPIC OF GILGAMESH", 11, { px: 82, col: Y }), sub("LIVE FOREVER?", 22, { px: 64, col: O })] },
  { els: [w('tablet', 3, { t0: 5 }), st("THE DEAD CAN SPEAK", 7, { px: 78, col: Y })] },
  { els: [w('tablet', 2, { t0: 7 }), st("HISTORY BEGINS", 2, { px: 86, col: Y })] },
  { els: [w('wheels', 3), st('EPISODE 23', 0, { y: 380, px: 80, col: R }), ttl("THE WHEEL", 100, 560)] }
];
export const CLK = ["3200 BC", "THE STORY OF US", "URUK · 3200 BC", "URUK · 3200 BC", "BEFORE WRITING", "URUK · 3200 BC", "SUMER", "SUMER", "SUMER", "SUMER", "EGYPT", "LATER", "WHY IT MATTERS", "MESOPOTAMIA", "3200 BC > TODAY", "3200 BC", "COMING NEXT"];
