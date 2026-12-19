const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const DW = { t: 'bg', k: 'dawn' }, SD = { t: 'sand', y: 1240, col: '#c8a060' };
const P2 = [{ t: 'tpillar', x: 320, s: 0.75 }, { t: 'tpillar', x: 760, s: 0.65, animal: true }];
export const V = [
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1240 }, { t: 'pyramid', x: 780, s: 0.6 }, { t: 'tpillar', x: 300, s: 0.75 }, st('7,000 YEARS OLDER', 3, { col: '#ffc43d' })] },
  { els: [DW, SD, ...P2, { t: 'hominin', kind: 'sapiens', x: 540, s: 0.7, at: 6 }, st('BEFORE FARMING?', 10, { col: '#ff9f43' })] },
  { els: [DW, SD, ...P2, st('EPISODE 19', 0, { col: '#ff3b3b' }), st('GÖBEKLI TEPE', 2, { y: 470, px: 80 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1000, col: '#c8a060' }, st('SOUTHEASTERN TURKEY', 3, { px: 60, until: 9 }), st('AN ORDINARY MOUND?', 9, { col: '#ffc43d' })] },
  { els: [DW, SD, { t: 'tpillar', x: 200, s: 0.55 }, { t: 'tpillar', x: 400, s: 0.7, at: 3 }, { t: 'tpillar', x: 640, s: 0.7, at: 5 }, { t: 'tpillar', x: 880, s: 0.55, at: 7 }, st('T-SHAPED PILLARS', 9, { col: '#ffc43d' })] },
  { els: [DW, SD, { t: 'tpillar', x: 460, s: 1.05 }, { t: 'hominin', kind: 'sapiens', x: 820, s: 0.6 }, st('5.5 M TALL', 4, { px: 90 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'counter', v: 11600, at: 4, y: 760, px: 160, suffix: '', dur: 0.8 }, { t: 'text', s: 'YEARS AGO', at: 6, y: 900, px: 60, col: '#ffc43d' }] },
  { els: [DW, SD, ...P2, st('NO WRITING', 2, { y: 420, px: 54, until: 3 }), st('NO METAL', 3, { y: 420, px: 54, until: 6 }), st('NO POTTERY', 7, { y: 420, px: 54, col: '#ff3b3b' })] },
  { els: [DW, SD, { t: 'tpillar', s: 1.1 }, st('STYLIZED PEOPLE', 7, { col: '#3ddc84' })], cam: { z0: 1.0, z1: 1.2 } },
  { els: [DW, SD, { t: 'tpillar', s: 1.0, arms: false, animal: true }, st('FOXES · SNAKES · BOARS', 5, { px: 56 }), st('VULTURES · SCORPIONS', 9, { y: 470, px: 54, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'wheat', n: 22 }, { t: 'pyramid', x: 760, s: 0.4, y: 1100 }, st('FARMING FIRST?', 11, { col: '#ff9f43' })] },
  { els: [DW, SD, ...P2, { t: 'hominin', kind: 'sapiens', x: 540, s: 0.75, hold: 'tool' }, st('BUILT BY HUNTERS', 5, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars', n: 200 }, { t: 'campfire', y: 1240, s: 0.9 }, ...P2, st('FEASTS + CEREMONIES', 6, { px: 60, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'wheat', n: 30, green: true }, st('FEEDING THE CROWDS', 14, { px: 60, col: '#3ddc84' })] },
  { els: [DW, SD, { t: 'tpillar', x: 200, s: 0.55 }, { t: 'tpillar', x: 420, s: 0.7 }, { t: 'tpillar', x: 660, s: 0.7 }, { t: 'tpillar', x: 880, s: 0.55 }, st('OLDEST MONUMENTAL ARCHITECTURE', 3, { px: 44 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1100, col: '#c8a060' }, { t: 'tpillar', x: 540, y: 1180, s: 0.5 }, st('STILL BEING DUG UP', 2, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'mudtown', y: 1240 }, st('REAL TOWNS', 6, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'mudtown', y: 1240 }, st('EPISODE 20', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST TOWNS', y: 560, px: 70, col: '#ffc43d' }] },
];
export const CLK = ['11,600 YRS AGO', '11,600 YRS AGO', 'THE STORY OF US', 'AD 1995 →', '11,600 YRS AGO', '11,600 YRS AGO', '11,600 YRS AGO', '11,600 YRS AGO', '11,600 YRS AGO', '11,600 YRS AGO', 'OLD THEORY', '11,600 YRS AGO', '11,600 YRS AGO', '11,600 YRS AGO', '11,600 YRS AGO', 'NOW', '9,000 YRS AGO', 'COMING NEXT'];
