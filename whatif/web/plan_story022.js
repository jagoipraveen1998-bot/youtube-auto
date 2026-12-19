const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const LB = { t: 'bg', k: 'lab' }, DW = { t: 'bg', k: 'dawn' };
export const V = [
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#b8a070' }, { t: 'dog', s: 0.6, x: 760, col: '#e8e0d0' }, { t: 'tablet', at: 6, x: 330, y: 820, s: 0.6 }, st('TO COUNT SHEEP', 9, { col: '#ffc43d' })] },
  { els: [LB, { t: 'tablet', s: 1.0, write: true }, st('EPISODE 22', 0, { col: '#ff3b3b' }), st('THE INVENTION OF WRITING', 2, { y: 1250, px: 52 })] },
  { els: [DW, { t: 'ziggurat', s: 0.8 }, st('URUK · 3200 BC', 0, { px: 64, until: 8 }), st('GRAIN · BEER · SHEEP · CLOTH', 11, { px: 46, col: '#ffc43d' })] },
  { els: [DW, { t: 'wheat', n: 30 }, st('TOO MUCH TO REMEMBER', 0, { px: 58, col: '#ff9f43' })] },
  { els: [LB, { t: 'tokens', at: 6 }, st('CLAY TOKENS', 6, { until: 13 }), st('1 TOKEN = 1 SHEEP', 13, { col: '#ffc43d' })] },
  { els: [LB, { t: 'tablet', s: 1.0, write: true, pics: true }, st('MARKS IN CLAY', 3, { col: '#ffc43d' })] },
  { els: [LB, { t: 'tablet', s: 1.1 }, st('CUNEIFORM', 13, { px: 90, until: 16 }), st('“WEDGE-SHAPED”', 16, { col: '#3ddc84' })] },
  { els: [LB, { t: 'tablet', s: 0.9 }, st('LISTS', 4, { px: 90, until: 6 }), st('WHO OWES WHAT', 6, { col: '#ff9f43' })] },
  { els: [LB, { t: 'tablet', s: 0.9, pics: true }, st('SIGNS = SOUNDS', 6, { until: 12, col: '#62c2ff' }), st('NAMES · LAWS · STORIES', 15, { px: 56, col: '#ffc43d' })] },
  { els: [DW, { t: 'mudtown', y: 1240 }, { t: 'hominin', kind: 'sapiens', x: 360, y: 1050, s: 0.5 }, { t: 'tablet', x: 760, y: 700, s: 0.45 }, st('SCRIBE SCHOOLS', 4, { col: '#ffc43d' })] },
  { els: [{ t: 'hiero' }, st('EGYPT: HIEROGLYPHS', 4, { px: 60, col: '#ff9f43' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[540, 560, 'MESOPOTAMIA', 0], [480, 760, 'EGYPT', 0.4], [880, 600, 'CHINA', 1.6], [200, 800, 'MESOAMERICA', 2.2]] }, st('INVENTED AGAIN', 2, { y: 1200, col: '#ffc43d' })] },
  { els: [LB, { t: 'tablet', s: 0.8 }, st('MESSAGES', 3, { y: 330, px: 56, until: 7 }), st('LAWS', 7, { y: 330, px: 64, until: 12 }), st('MEMORY', 12, { y: 330, px: 64, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'tablet', s: 0.9 }, st('THE EPIC OF GILGAMESH', 10, { px: 56, col: '#ffc43d', until: 17 }), st('LIVE FOREVER?', 19, { col: '#b07ae0' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'tablet', s: 0.8 }, st('THE DEAD SPEAK', 4, { col: '#cfe6ff' })] },
  { els: [DW, { t: 'tablet', s: 0.9 }, st('HISTORY BEGINS', 2, { px: 80, col: '#ffc43d' })] },
  { els: [DW, { t: 'wheel', s: 1 }, st('EPISODE 23', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE WHEEL', y: 1180, px: 80, col: '#ffc43d' }] },
];
export const CLK = ['3200 BC', 'THE STORY OF US', '3200 BC', '3200 BC', '8000–3500 BC', '3200 BC', '3000 BC', '3000 BC', '2600 BC', '2500 BC', '3200 BC', '1200 BC → 300 BC', 'BRONZE AGE', '2100 BC', 'NOW', 'NOW', 'COMING NEXT'];
