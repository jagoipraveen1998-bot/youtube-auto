const B = { t: 'bg' }, O = { t: 'bg', k: 'ocean' }, L = { t: 'bg', k: 'land' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [B, { t: 'calendar', m: 'DEC', d: 31, until: 10 }, { t: 'human', at: 10, h: 520, y: 1250 }, st('11 MINUTES TO MIDNIGHT', 13, { px: 60 })] },
  { els: [B, { t: 'timeline', y: 1100, marks: [[0, 'JAN 1'], [0.67, 'SEPT'], [1, 'DEC 31']] }, st('HOW WE GOT HERE', 1)] },
  { els: [O, { t: 'cells', max: 8, dur: 1, until: 16 }, st('539 MILLION YEARS AGO', 9, { until: 16 }), { t: 'creatures', at: 16, n: 12 }, st('IT EXPLODES', 16, { col: '#ff9f43' })], shake: [16, 0.4] },
  { els: [O, { t: 'creatures', n: 12 }, st('THE CAMBRIAN EXPLOSION', 0, { px: 58, until: 14 }), st('EYES · SHELLS · LEGS · TEETH', 8, { y: 1260, px: 46, col: '#ffc43d' }), st('MOST ANIMAL GROUPS', 14, { px: 62 })] },
  { els: [B, { t: 'calendar', m: 'DEC', d: 17 }] },
  { els: [O, { t: 'fish', s: 1.6, until: 11 }, st('BACKBONES', 0, { until: 11 }), { t: 'fish', at: 11, s: 1.7, legs: true, col: '#8aa06a' }, st('TIKTAALIK', 14, { col: '#3ddc84' }), st('375 MILLION YEARS AGO', 4, { y: 1250, px: 52, col: '#cfe8ff', until: 14 })] },
  { els: [L, { t: 'sea', y: 1150 }, { t: 'fish', y: 900, s: 1.4, legs: true, col: '#8aa06a' }, st('AMPHIBIANS', 6, { x: 300, y: 330, px: 50 }), st('REPTILES', 7, { x: 780, y: 330, px: 50, col: '#3ddc84' }), st('INSECTS', 8, { y: 470, px: 50, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'volcano', y: 1250 }, { t: 'volcano', y: 1250, x: 160, s: 0.6 }, { t: 'volcano', y: 1250, x: 920, s: 0.6 }, st('THE GREAT DYING', 15, { until: 19 }), { t: 'counter', v: 96, at: 19, y: 330, px: 120, suffix: '%', col: '#ff3b3b', dur: 0.8 }, { t: 'text', s: 'OF SPECIES GONE', at: 20, y: 450, px: 50, col: '#ffd0d0' }], red: 0.6 },
  { els: [L, { t: 'dino', y: 1230, walk: true }, st('THE DINOSAURS', 5, { until: 8 }), st('150+ MILLION YEARS', 8, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'dino', y: 1230, s: 1.2, until: 7 }, { t: 'impact', at: 0, hitAt: 7 }, { t: 'counter', v: 76, at: 8, y: 330, px: 120, suffix: '%', col: '#ff3b3b', dur: 0.8, until: 19 }, { t: 'calendar', m: 'DEC', d: 30, at: 19 }], shake: [7, 0.8] },
  { els: [L, { t: 'mammal', y: 1230, x: 420 }, { t: 'mammal', at: 4, y: 1230, x: 760, s: 1.0, col: '#7a5a3a' }, st('SMALL. FURRY. ALIVE.', 0, { px: 60, until: 4 }), st('THEY TAKE OVER', 8, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'march', at: 8, y: 1280 }, st('PRIMATES', 1, { until: 8 }), st('WALKING UPRIGHT', 12, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'human', h: 460, y: 1280, x: 360 }, { t: 'boom', at: 5, x: 780, y: 1000, labels: [] }, st('BIGGER BRAINS', 0, { x: 540, until: 2 }), st('TOOLS', 2, { until: 5 }), st('FIRE', 5, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'human', h: 600, y: 1300 }, st('300,000 YEARS AGO', 1, { until: 14 }), st('US', 14, { px: 130, col: '#ffc43d' })] },
  { els: [B, { t: 'text', s: '23:49', y: 700, px: 240, col: '#fff', until: 12 }, { t: 'text', s: 'DEC 31', y: 900, px: 80, col: '#ff3b3b', until: 12 }, { t: 'text', s: '23:59:48', at: 12, y: 700, px: 200, col: '#ffc43d' }, st('ALL OF WRITTEN HISTORY', 14, { px: 56, y: 950 })] },
  { els: [B, { t: 'star', r: 12, until: 8 }, { t: 'star', at: 8, r: 60, x: 300, y: 560, until: 11 }, { t: 'earthfire', at: 11, r: 160, x: 760, y: 560, until: 13 }, { t: 'ocean', at: 13, r: 160, x: 300, y: 1000, until: 15 }, { t: 'cell1', at: 15, x: 760, y: 1000, s: 0.9, until: 18 }, { t: 'shade', at: 18, a: 0.75 }, { t: 'human', at: 18, h: 560, y: 1290 }, st('YOU', 18, { px: 110, col: '#ffc43d' })] },
  { els: [B, { t: 'human', h: 560, y: 1290 }, { t: 'boom', at: 3, y: 520, x: 540, labels: [] }, { t: 'dna', at: 7, y: 380 }, st('ATOMS FROM STARS', 3, { until: 7 }), st('GENES 4 BILLION YEARS OLD', 9, { px: 56, col: '#3ddc84' })] },
  { els: [B, { t: 'galaxy', r: 420, h: 220 }, { t: 'human', h: 380, y: 1260 }, st('THE UNIVERSE KNOWS ITS STORY', 7, { px: 52, col: '#fff' })], cam: { z0: 1.2, z1: 1.0 } },
  { els: [B, { t: 'galaxy', r: 340 }, st('FOLLOW FOR MORE', 0, { px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW EVERYTHING BEGAN', y: 1240, px: 60, col: '#ffc43d' }] },
];
export const CLK = ['DEC 31 · 23:49', 'JAN 1 → DEC 31', 'DEC 17', 'DEC 17', 'DEC 17', 'DEC 21', 'DEC 21', 'DEC 25', 'DEC 25 → 30', 'DEC 30', 'DEC 30', 'DEC 31 · 20:10', 'DEC 31 · 22:20', 'DEC 31 · 23:49', 'DEC 31 · 23:59:48', 'JAN 1 → NOW', 'NOW', 'NOW', 'HOW EVERYTHING BEGAN'];
