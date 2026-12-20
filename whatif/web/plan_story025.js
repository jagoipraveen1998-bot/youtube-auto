const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const DW = { t: 'bg', k: 'dawn' }, LB = { t: 'bg', k: 'lab' };
export const V = [
  { els: [DW, { t: 'gridcity', drains: true }, st('DRAINS + TOILETS', 13, { y: 330, px: 60, col: '#62c2ff' })] },
  { els: [DW, { t: 'gridcity' }, st('EPISODE 25', 0, { y: 330, col: '#ff3b3b' }), st('THE INDUS VALLEY', 2, { y: 1250, px: 66, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'river', y: 1050, ph: 2 }, st('THE INDUS RIVER', 1, { until: 8 }), st('PAKISTAN + NW INDIA', 8, { px: 58, col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[420, 820, 'MOHENJO-DARO', 0], [600, 520, 'HARAPPA', 0.8]] }, st('TENS OF THOUSANDS EACH', 11, { y: 1200, px: 54, col: '#ffc43d' })] },
  { els: [DW, { t: 'gridcity' }, st('A GRID PLAN', 9, { y: 330, col: '#3ddc84' })] },
  { els: [LB, { t: 'mudtown', y: 1240 }, st('STANDARD BRICKS', 4, { until: 9 }), st('ACROSS 100s OF KM', 9, { px: 60, col: '#ffc43d' })] },
  { els: [DW, { t: 'gridcity', drains: true }, st('WELLS · BATHROOMS', 4, { y: 330, px: 56, until: 9 }), st('COVERED DRAINS', 11, { y: 330, px: 60, col: '#62c2ff' })] },
  { els: [DW, { t: 'gridcity', bath: true }, st('THE GREAT BATH', 6, { y: 330, col: '#62c2ff' })], cam: { z0: 1.0, z1: 1.15 } },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 1150 }, { t: 'ship', sail: true, s: 0.9 }, st('TRADE TO MESOPOTAMIA', 12, { px: 56, col: '#ffc43d' })] },
  { els: [LB, { t: 'seal', s: 1.1 }, st('STONE SEALS', 2, { col: '#ffc43d' })] },
  { els: [LB, { t: 'seal', s: 1.0 }, st('A SCRIPT', 3, { until: 6 }), st('STILL UNREAD', 6, { col: '#ff3b3b' })] },
  { els: [DW, { t: 'gridcity' }, st('NO PALACES?', 4, { y: 330, px: 64, until: 11 }), st('WHO WAS IN CHARGE?', 11, { y: 330, px: 58, col: '#b07ae0' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'mudtown', y: 1240 }, { t: 'shade', at: 6, a: 0.5 }, st('AFTER 1900 BC', 1, { px: 64, until: 6 }), st('CITIES EMPTY', 6, { col: '#ff3b3b' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1100, col: '#c8a060' }, { t: 'heat' }, st('DRIER', 4, { y: 330, px: 64, until: 7 }), st('WEAKER MONSOON', 7, { y: 330, px: 60, until: 11 }), st('RIVERS MOVE', 11, { y: 330, px: 64, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'wheat', n: 22 }, st('SMALLER VILLAGES', 5, { until: 8 }), st('FORGOTTEN', 8, { col: '#9fb0cc' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1000, col: '#c8a060' }, { t: 'hominin', kind: 'sapiens', x: 540, y: 1100, s: 0.6 }, st('REDISCOVERED · 1920s', 1, { px: 60, col: '#ffc43d' })] },
  { els: [LB, { t: 'ingot', bronze: true, s: 1.1 }, st('EPISODE 26', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE BRONZE AGE', y: 1180, px: 72, col: '#ffc43d' }] },
];
export const CLK = ['2500 BC', 'THE STORY OF US', '2600 BC', '2600 BC', '2600 BC', '2600 BC', '2500 BC', '2500 BC', '2300 BC', '2500 BC', 'NOW', '2500 BC', '1900 BC', '1900 BC', '1700 BC', 'AD 1920s', 'COMING NEXT'];
