const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SK = { t: 'bg', k: 'sky' };
export const V = [
  { els: [SK, { t: 'hominin', kind: 'sapiens', x: 300, s: 0.9, hold: 'tool', until: 8 }, { t: 'wheat', at: 8, n: 30 }, st('NOBODY FARMED', 6, { until: 8, col: '#ff9f43' }), st('THEN, ON MANY CONTINENTS', 15, { px: 54, col: '#3ddc84' })] },
  { els: [SK, { t: 'wheat', n: 36 }, st('EPISODE 18', 0, { col: '#ff3b3b' }), st('HOW FARMING BEGAN', 2, { y: 470, px: 64 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sun', x: 820, y: 330, r: 90 }, { t: 'trees', n: 5, y: 1240 }, st('11,500 YEARS AGO', 1, { px: 60, until: 8 }), st('WARMER · STABLE', 14, { col: '#ff9f43' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[420, 640, '', 0], [560, 560, 'FERTILE CRESCENT', 0.4], [700, 700, '', 0.8]] }, st('WILD WHEAT + BARLEY', 12, { y: 1150, px: 58, col: '#ffc43d' })] },
  { els: [SK, { t: 'wheat', n: 18, green: true }, { t: 'hominin', kind: 'sapiens', x: 540, s: 0.9 }, st('REPLANT THE BEST', 2, { col: '#3ddc84' })] },
  { els: [SK, { t: 'wheat', n: 36 }, st('SEEDS STAY ON', 5, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#a8a070' }, { t: 'deer', x: 300, y: 1240, s: 0.5 }, { t: 'dog', x: 560, s: 0.6, col: '#e8e0d0' }, { t: 'mammoth', x: 820, s: 0.3, col: '#6a4a3a' }, st('GOATS · SHEEP · PIGS · CATTLE', 3, { px: 48 })] },
  { els: [{ t: 'bg' }, { t: 'ocean', r: 270 }, st('NOT JUST ONE PLACE', 1, { col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[760, 640, 'CHINA · RICE', 0], [260, 760, 'MEXICO · CORN', 1.6]] }, st('TEOSINTE → CORN', 14, { y: 1150, px: 58, col: '#3ddc84' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[300, 1000, 'ANDES · POTATOES', 0], [820, 1000, 'NEW GUINEA', 0.8]] }, st('INDEPENDENT INVENTIONS', 1, { px: 56 })] },
  { els: [SK, { t: 'wheat', n: 40 }, st('FEED FAR MORE PEOPLE', 3, { px: 60, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'mudtown', y: 1240 }, st('POPULATIONS BOOM', 0, { until: 2 }), st('SETTLING DOWN', 2, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'wheat', n: 26 }, { t: 'hominin', kind: 'sapiens', x: 540, s: 0.9, hold: 'tool' }, st('LONGER HOURS', 7, { until: 11, col: '#ff9f43' }), st('LESS VARIED FOOD', 11, { until: 15, col: '#ff9f43' }), st('NEW DISEASES', 16, { col: '#ff3b3b' })] },
  { els: [SK, { t: 'wheat', n: 40 }, st('NO GOING BACK', 1, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'egg', s: 0.8, x: 360, y: 1050 }, { t: 'egg', s: 0.7, x: 640, y: 1080 }, st('STORED FOOD', 1, { until: 6 }), st('TIME TO BUILD', 8, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'tpillar', s: 0.9, at: 0 }, st('IT REWROTE HISTORY', 8, { px: 60, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sand', y: 1240, col: '#c8a060' }, { t: 'tpillar', x: 340, s: 0.8 }, { t: 'tpillar', x: 760, s: 0.65, animal: true }, st('EPISODE 19', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'GÖBEKLI TEPE', y: 560, px: 70, col: '#ffc43d' }] },
];
export const CLK = ['11,500 YRS AGO', 'THE STORY OF US', '11,500 YRS AGO', '11,500 YRS AGO', '11,000 YRS AGO', '10,500 YRS AGO', '10,500 YRS AGO', '10,000 YRS AGO', '9,000 YRS AGO', '8,000 YRS AGO', 'NEOLITHIC', 'NEOLITHIC', 'NEOLITHIC', 'NEOLITHIC', 'NEOLITHIC', '11,600 YRS AGO', 'COMING NEXT'];
