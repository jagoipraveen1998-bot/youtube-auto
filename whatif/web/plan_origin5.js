const B = { t: 'bg' }, D = { t: 'bg', k: 'deep' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [B, st('YOU', 5, { x: 280, y: 420, px: 60, col: '#ffc43d' }), st('A TREE', 7, { x: 790, y: 420, px: 60, col: '#3ddc84' }), st('A MUSHROOM', 9, { x: 290, y: 600, px: 54, col: '#ff9f43' }), st('A BACTERIUM', 11, { x: 790, y: 600, px: 54, col: '#62c2ff' }), { t: 'cell1', at: 14, y: 1020, s: 1.1 }, st('ONE ANCESTOR', 14, { y: 1260, px: 60, col: '#fff' })] },
  { els: [D, { t: 'cell1', s: 2.0 }, st('LUCA', 6, { px: 110, col: '#3ddc84' }), { t: 'text', s: 'LAST UNIVERSAL COMMON ANCESTOR', at: 6, y: 1200, px: 44, col: '#bff5d0' }] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'calendar', m: 'SEP', d: 15, until: 5 }, { t: 'sea', at: 5, y: 1060 }, { t: 'volcano', at: 8, y: 1080, s: 0.7 }, { t: 'spark', at: 9, x: 300 }, st('NO LIFE AT ALL', 11, { col: '#ff3b3b' })] },
  { els: [B, st('CHEMISTRY', 0, { y: 600, px: 80, col: '#62c2ff', until: 5 }), st('→ LIFE ?', 5, { y: 760, px: 90, col: '#3ddc84' })], cam: { z0: 1.0, z1: 1.18 } },
  { els: [{ t: 'bg', k: 'lab' }, st('1952', 1, { px: 110, y: 600 }), { t: 'human', at: 4, y: 1260, h: 420 }, st('STANLEY MILLER', 7, { y: 330, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'flask', spark: false, until: 17 }, { t: 'flask', at: 17 }, st('WATER + GASES', 4, { until: 17 }), st('+ LIGHTNING', 17, { col: '#fff9a8' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'flask', spark: false, sludge: true, at: 0 }, st('BROWN SLUDGE', 4, { until: 11 }), st('AMINO ACIDS!', 11, { col: '#3ddc84' }), { t: 'beads', at: 14, y: 1200, n: 10 }] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'beads', y: 760, n: 10, seed: 2 }, st('THEY MAKE THEMSELVES', 1, { col: '#3ddc84' })] },
  { els: [B, { t: 'beads', y: 760, n: 10, seed: 4 }, { t: 'xmark', at: 2, y: 760, s: 1.2, until: 6 }, st('NOT LIFE', 2, { until: 6, col: '#ff3b3b' }), st('IT MUST COPY ITSELF', 6, { col: '#ffc43d' })] },
  { els: [D, { t: 'rna', y: 760 }, st('RNA', 10, { px: 100, col: '#ffc43d' }), st('STORES INFO + COPIES', 13, { y: 1230, px: 58 })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sea', y: 1100, until: 8 }, st('WARM PONDS?', 4, { until: 8 }), { t: 'bg', k: 'deep', at: 8 }, { t: 'vent', at: 8, y: 1280 }, st('DEEP-SEA VENTS?', 10, { col: '#ff9f43' })] },
  { els: [D, { t: 'cells', max: 32, dur: 2 }, st('FAST', 5, { px: 120, y: 760, col: '#3ddc84' })] },
  { els: [D, { t: 'dna', y: 400 }, st('2024 · LUCA REBUILT', 3, { until: 20, y: 300 }), st('4.2 BILLION YEARS AGO', 21, { y: 1230, px: 64, col: '#3ddc84' })] },
  { els: [D, { t: 'cell1', s: 1.6 }, st('A FEW 100 MILLION YEARS', 0, { px: 56, until: 9 }), st('EATS H₂ + CO₂', 13, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sea', y: 1180 }, { t: 'stromatolite', y: 1200 }, st('STROMATOLITES', 7, { until: 16 }), st('3.5 BILLION YEARS AGO', 16, { col: '#ff9f43' })] },
  { els: [D, { t: 'cells', max: 8, dur: 1.5 }, st('A BILLION YEARS OF SMALL', 0, { px: 56, until: 13 }), { t: 'xmark', at: 13, x: 300, y: 1220, s: 0.5 }, { t: 'text', s: 'PLANTS', at: 13, x: 300, y: 1330, px: 40, col: '#ff7a8a' }, { t: 'xmark', at: 15, x: 780, y: 1220, s: 0.5 }, { t: 'text', s: 'ANIMALS', at: 15, x: 780, y: 1330, px: 40, col: '#ff7a8a' }] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sun', y: 260, r: 110 }, { t: 'cyano', at: 4 }, st('FOOD FROM SUNLIGHT', 14, { y: 1250, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'cyano' }, st('PART 6', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW PLANTS CHANGED THE WORLD', y: 1260, px: 54, col: '#3ddc84' }] },
];
export const CLK = ['DEC 31 · NOW', 'SEPT 11', 'SEPT 6–11', 'SEPT 6–11', 'DEC 31 · NOW', 'DEC 31 · NOW', 'DEC 31 · NOW', 'DEC 31 · NOW', 'SEPT 6–11', 'SEPT 6–11', 'SEPT 6–11', 'SEPT 11', 'SEPT 11', 'SEPT 11', 'SEPT 29', 'SEPT 29 → NOV', 'SEPT 29', 'COMING NEXT'];
