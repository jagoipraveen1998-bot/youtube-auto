const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const DW = { t: 'bg', k: 'dawn' };
export const V = [
  { els: [DW, { t: 'river', y: 1130 }, { t: 'ziggurat', s: 0.6, y: 900 }, st('BETWEEN TWO RIVERS', 7, { col: '#ffc43d' })] },
  { els: [DW, { t: 'ziggurat', s: 1.0 }, st('EPISODE 21', 0, { col: '#ff3b3b' }), st('THE FIRST CITIES', 2, { y: 470, px: 70 })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[420, 600, 'TIGRIS', 0], [640, 900, 'EUPHRATES', 0.5]] }, st('MESOPOTAMIA', 10, { y: 1180, px: 76, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1100, col: '#d8b070' }, { t: 'heat' }, { t: 'river', at: 5, y: 1150 }, st('ALMOST NO RAIN', 0, { until: 5, col: '#ff9f43' }), st('YEARLY FLOODS', 6, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'river', y: 900, canals: true }, st('CANALS', 2, { until: 11 }), st('IRRIGATION', 11, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'mudtown', y: 1240 }, { t: 'citywall', at: 9, y: 1240, h: 200 }, st('VILLAGE → TOWN → CITY', 3, { px: 54 })] },
  { els: [DW, { t: 'mudtown', y: 1240 }, { t: 'ziggurat', s: 0.6, y: 1050 }, st('THE SUMERIANS', 7, { col: '#ffc43d' })] },
  { els: [DW, { t: 'citywall', y: 1240, h: 260 }, { t: 'ziggurat', s: 0.7, y: 980 }, st('URUK', 3, { px: 100, until: 7 }), st('TENS OF THOUSANDS', 7, { col: '#ffc43d' })] },
  { els: [DW, { t: 'ziggurat', s: 0.9 }, st('THE FIRST TRUE CITY', 1, { px: 64, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1240, col: '#d8b070' }, { t: 'ziggurat', s: 1.05 }, st('ZIGGURATS', 14, { px: 80, col: '#ffc43d' })] },
  { els: [DW, { t: 'mudtown', y: 1240 }, { t: 'hominin', kind: 'sapiens', x: 300, y: 1050, s: 0.45 }, { t: 'hominin', kind: 'sapiens', x: 760, y: 1050, s: 0.45, flip: true }, st('NOT EVERYONE FARMED', 0, { px: 58, until: 5 }), st('PRIESTS · POTTERS · MERCHANTS', 6, { px: 46, col: '#ffc43d' })] },
  { els: [DW, { t: 'ziggurat', s: 0.8 }, { t: 'wheat', y: 1340, n: 30 }, st('KINGS + OFFICIALS', 7, { px: 62, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'citywall', y: 1240, h: 300 }, st('THICK WALLS', 10, { col: '#ff9f43' })], shake: [1, 0.3] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'ringv', at: 15, f: 1, r: 240, col: '#62c2ff' }, st('60 MINUTES', 9, { y: 330, px: 72, until: 15 }), st('360°', 15, { y: 760, px: 120, col: '#ffc43d' })] },
  { els: [DW, { t: 'wheat', n: 30 }, st('KEEP TRACK OF EVERYTHING', 5, { px: 52 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 0.9, rot: 0 }, st('A HUGE INVENTION', 4, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ziggurat', s: 0.9 }, st('EPISODE 22', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE INVENTION OF WRITING', y: 560, px: 56, col: '#ffc43d' }] },
];
export const CLK = ['3500 BC', 'THE STORY OF US', '3500 BC', '3500 BC', '5000 BC', '4000 BC', '3500 BC', '3000 BC', '3000 BC', '3000 BC', '3000 BC', '3000 BC', '2800 BC', '2000 BC', '3200 BC', '3200 BC', 'COMING NEXT'];
