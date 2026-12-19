const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SK = { t: 'bg', k: 'sky' }, SD = { t: 'sand', y: 1240 };
export const V = [
  { els: [SK, SD, { t: 'pyramid', s: 1.1 }, st('TALLEST FOR 3,800 YEARS', 1, { px: 58, col: '#ffc43d' })] },
  { els: [SK, SD, { t: 'pyramid', s: 1.0 }, st('EPISODE 24', 0, { col: '#ff3b3b' }), st('EGYPT & THE PYRAMIDS', 2, { y: 470, px: 60 })] },
  { els: [SK, { t: 'sand', y: 800 }, { t: 'heat' }, { t: 'nile', at: 5, y: 1120 }, st('DESERT', 0, { until: 5, col: '#ff9f43' }), st('THE NILE', 9, { px: 80, col: '#62c2ff' })] },
  { els: [SK, { t: 'nile', y: 1000 }, { t: 'wheat', y: 1340, n: 30 }, st('RICH BLACK MUD', 8, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'mummy', s: 0.8, y: 860 }, st('UNITED · 3100 BC', 0, { px: 62, until: 16 }), st('PHARAOHS', 20, { px: 80, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars', n: 220 }, { t: 'mummy', s: 0.8, y: 860 }, st('LIFE AFTER DEATH', 13, { col: '#b07ae0' })] },
  { els: [SK, SD, { t: 'pyramid', at: 10, s: 1.15 }, st('THE GREAT PYRAMID', 12, { until: 20 }), st('KHUFU · 2560 BC', 20, { px: 62, col: '#ffc43d' })] },
  { els: [SK, SD, { t: 'pyramid', s: 1.25 }, { t: 'counter', v: 146, at: 3, y: 330, px: 130, suffix: ' M', dur: 0.8 }], cam: { z0: 1.0, z1: 1.15 } },
  { els: [SK, SD, { t: 'pyramid', s: 1.0 }, { t: 'counter', v: 2300000, at: 5, y: 330, px: 110, suffix: '', dur: 1.0 }, { t: 'text', s: 'STONE BLOCKS', at: 9, y: 450, px: 50, col: '#ffc43d' }] },
  { els: [SK, SD, { t: 'pyramid', s: 0.9 }, st('SLAVES?', 3, { px: 90, until: 4 }), { t: 'xmark', at: 3, y: 560, s: 0.8 }] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'mudtown', y: 1240 }, { t: 'campfire', x: 820, y: 1240, s: 0.5 }, st('WORKERS’ TOWN', 1, { until: 16 }), st('PAID + FED WORKERS', 16, { px: 58, col: '#3ddc84' })] },
  { els: [SK, SD, { t: 'pyramid', s: 0.9, x: 700 }, { t: 'hominin', kind: 'sapiens', x: 260, s: 0.7, walk: true }, st('SLEDGES · BOATS · RAMPS', 3, { px: 52, until: 11 }), st('STILL DEBATED', 11, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'mummy', s: 1.0 }, st('MUMMIES', 2, { px: 90, col: '#ffc43d' })] },
  { els: [{ t: 'hiero' }, st('365-DAY CALENDAR', 13, { px: 62, col: '#ff3b3b' })] },
  { els: [SK, SD, { t: 'pyramid', s: 0.8, x: 360 }, { t: 'pyramid', s: 0.6, x: 800 }, { t: 'counter', v: 3000, at: 3, y: 330, px: 130, suffix: ' YEARS', dur: 0.8 }] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[380, 760, 'EGYPT', 0], [820, 760, 'INDUS', 1.2]] }, st('PLANNED CITIES', 17, { y: 1150, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'gridcity', drains: true }, st('EPISODE 25', 0, { y: 250, px: 70, col: '#ff3b3b' }), { t: 'text', s: 'THE INDUS VALLEY', y: 1260, px: 66, col: '#ffc43d' }] },
];
export const CLK = ['2560 BC', 'THE STORY OF US', 'ANCIENT EGYPT', 'ANCIENT EGYPT', '3100 BC', 'ANCIENT EGYPT', '2560 BC', '2560 BC', '2560 BC', '2560 BC', '2560 BC', '2560 BC', 'ANCIENT EGYPT', 'ANCIENT EGYPT', '3100–30 BC', '2600 BC', 'COMING NEXT'];
