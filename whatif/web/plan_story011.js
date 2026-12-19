const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const NIGHT = { t: 'bg', k: 'black' }, GR = { t: 'sand', y: 1240, col: '#5a4a3a' };
export const V = [
  { els: [NIGHT, { t: 'stars' }, GR, { t: 'campfire', y: 1240, s: 1.0 }, { t: 'hominin', kind: 'erectus', x: 260, s: 0.8 }, st('FIRE MADE US HUMAN', 1, { px: 62, col: '#ff9f43', until: 4 }), st('BEFORE THEY COULD START IT', 9, { px: 50 })] },
  { els: [NIGHT, { t: 'stars' }, { t: 'campfire', y: 1240, s: 1.2 }, st('EPISODE 11', 0, { col: '#ff3b3b' }), st('TAMING FIRE', 2, { y: 480, px: 80, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sand', y: 1240, col: '#b8a050' }, { t: 'hominin', kind: 'erectus', s: 1.2, at: 5 }, st('2 MILLION YEARS AGO', 0, { px: 60, until: 11 }), st('HOMO ERECTUS', 11, { px: 72 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#b8a050' }, { t: 'hominin', kind: 'erectus', s: 1.2, walk: true }, st('LONG LEGS', 0, { until: 2 }), st('BUILT TO GO FAR', 8, { col: '#3ddc84' })] },
  { els: [{ t: 'bg' }, { t: 'ocean', r: 280 }, st('FIRST TO LEAVE AFRICA', 5, { px: 60, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'conifers', n: 5 }, { t: 'hominin', kind: 'erectus', s: 0.9, walk: true }, st('1.8 MILLION YEARS AGO', 1, { px: 58, until: 10 }), st('GEORGIA', 11, { px: 80, col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[300, 900, 'AFRICA', 0], [520, 640, 'GEORGIA', 0.6], [800, 620, 'CHINA', 1.4], [860, 1050, 'INDONESIA', 2.2]] }, st('AS FAR AS CHINA', 6, { px: 60 })] },
  { els: [{ t: 'cave', lit: true }, { t: 'bone', s: 0.4, x: 620, y: 1240, at: 12 }, { t: 'snow', n: 30 }, st('WONDERWERK CAVE', 6, { px: 62, until: 14 }), st('1 MILLION YEARS', 14, { col: '#ff9f43' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'campfire', y: 1250, s: 0.7, at: 6 }, st('2026 STUDY', 1, { until: 15 }), st('~1.8 MILLION YEARS', 15, { px: 64, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'trees', n: 6, y: 1240 }, { t: 'fog', at: 0 }, { t: 'hominin', kind: 'erectus', at: 10, s: 0.9, hold: 'torch' }, st('DIDN’T LIGHT IT', 7, { until: 12, col: '#ff3b3b' }), st('CARRIED IT', 12, { col: '#ffc43d' })], red: 0.3 },
  { els: [NIGHT, { t: 'stars' }, GR, { t: 'stonetool', x: 420, y: 1150, s: 0.35, chips: true }, { t: 'campfire', at: 5, x: 680, y: 1240, s: 0.6 }, st('STARTING FIRE', 3, { until: 10 }), st('MUCH LATER', 10, { col: '#ff9f43' })] },
  { els: [NIGHT, { t: 'stars' }, { t: 'campfire', y: 1240, s: 1.0 }, st('WHAT DID FIRE GIVE US?', 1, { px: 58 })] },
  { els: [NIGHT, { t: 'stars' }, GR, { t: 'campfire', y: 1240, s: 0.9 }, { t: 'hominin', kind: 'erectus', x: 260, s: 0.8 }, { t: 'hominin', kind: 'erectus', x: 820, s: 0.7, flip: true }, st('WARMTH', 0, { x: 300, px: 56 }), st('LIGHT', 4, { x: 780, px: 56 }), st('PROTECTION', 7, { y: 460, px: 60, col: '#ff9f43' })] },
  { els: [NIGHT, GR, { t: 'campfire', y: 1240, s: 0.9 }, { t: 'bone', s: 0.4, x: 540, y: 1000, rot: 0.2 }, st('COOKING', 4, { px: 90, col: '#ffc43d' }), st('MORE ENERGY', 17, { y: 470, px: 60, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.6, x: 320, brow: true }, { t: 'skull', s: 0.85, x: 760, at: 6 }, st('BIGGER BRAINS', 6, { col: '#3ddc84', until: 11 }), st('SMALLER TEETH + GUTS', 11, { px: 56 })] },
  { els: [NIGHT, { t: 'stars', n: 200 }, GR, { t: 'campfire', y: 1240, s: 0.9 }, { t: 'hominin', kind: 'erectus', x: 230, s: 0.6 }, { t: 'hominin', kind: 'erectus', x: 380, s: 0.5 }, { t: 'hominin', kind: 'erectus', x: 840, s: 0.6, flip: true }, st('WHERE STORIES BEGAN?', 6, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow' }, { t: 'hominin', kind: 'neander', at: 8, s: 1.1 }, st('NOT ALONE', 3, { until: 8 }), st('A TOUGH NEW COUSIN', 8, { px: 60, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow' }, { t: 'hominin', kind: 'neander', s: 1.25 }, st('EPISODE 12', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE NEANDERTHALS', y: 560, px: 70, col: '#1d4f8a', stroke: 0 }] },
];
export const CLK = ['1.8 MILLION YRS AGO', 'THE STORY OF US', '2 MILLION YRS AGO', '2 MILLION YRS AGO', '1.9 MILLION YRS AGO', '1.8 MILLION YRS AGO', '1.8 – 1 MILLION YRS', '1 MILLION YRS AGO', 'AD 2026', '1.8 MILLION YRS AGO', '400,000 YRS AGO', 'STONE AGE', 'STONE AGE', 'STONE AGE', 'STONE AGE', 'STONE AGE', '400,000 YRS AGO', 'COMING NEXT'];
