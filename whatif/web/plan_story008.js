const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SAV = { t: 'bg', k: 'dawn' }, GR = { t: 'sand', y: 1240, col: '#b8a050' };
export const V = [
  { els: [{ t: 'bg', k: 'green' }, { t: 'primate', s: 1.5, until: 7 }, { t: 'shade', at: 7, a: 0.5 }, st('7 MILLION YEARS AGO', 0, { px: 60, until: 7 }), st('THE FAMILY SPLITS', 7, { col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'ape', x: 300, s: 0.9 }, { t: 'hominin', kind: 'sapiens', x: 780, s: 0.9, at: 5 }, st('CHIMPANZEES', 4, { x: 300, y: 450, px: 54 }), st('YOU', 9, { x: 780, y: 450, px: 70, col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'ape', s: 1.0, walk: true }, st('EPISODE 8', 0, { col: '#ff3b3b' }), st('OUR APE ANCESTORS', 2, { y: 470, px: 60 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#c8b060' }, { t: 'trees', n: 3, y: 1245, at: 0 }, st('AFRICA', 0, { until: 6 }), st('DRIER · FORESTS SHRINK', 6, { px: 58, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'primate', s: 1.6 }, st('LIFE IN THE TREES', 0, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sand', y: 1100, col: '#d8b070' }, { t: 'skull', at: 12, y: 900, s: 1.0 }, st('2001 · CHAD', 1, { px: 70 }), st('7 MILLION YEARS OLD', 15, { y: 1250, px: 56, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 1.1, brow: true }, st('TOUMAÏ', 3, { px: 100, col: '#ffc43d' }), st('“HOPE OF LIFE”', 10, { y: 1230, px: 60, col: '#3ddc84' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'ape', x: 300, s: 0.8, flip: true }, { t: 'hominin', kind: 'ape', x: 780, s: 0.8 }, st('SEPARATE WAYS', 13, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 1.0, brow: true }, { t: 'xmark', at: 10, x: 320, y: 1150, s: 0.5 }, { t: 'check', at: 8, x: 760, y: 1150 }, st('WALKED UPRIGHT?', 17, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'trees', n: 4, y: 1245 }, { t: 'hominin', kind: 'ape', at: 9, s: 0.85, x: 540 }, st('4.4 MILLION YEARS AGO', 1, { px: 58, until: 9 }), st('ARDI', 13, { px: 110, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'trees', n: 4, y: 1245 }, { t: 'hominin', kind: 'ape', s: 0.9, walk: true }, st('CLIMB', 2, { x: 300, px: 70 }), st('+ WALK', 9, { x: 760, px: 70, col: '#3ddc84' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.1 }, st('WHY STAND UP?', 1, { px: 80 })], cam: { z0: 1.1, z1: 1.0 } },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.0, walk: true, hold: 'tool' }, st('LESS ENERGY', 2, { until: 8, col: '#3ddc84' }), st('FREE HANDS', 9, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#c8b060' }, { t: 'hominin', kind: 'lucy', s: 1.1, x: 420 }, { t: 'deer', x: 860, y: 1240, s: 0.4, at: 5 }, st('SEE FURTHER', 5, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.8, x: 540, y: 700 }, st('SMALL BRAINS', 4, { until: 7 }), st('WALKING FIRST', 7, { y: 1150, col: '#3ddc84' }), st('BRAINS LATER', 10, { y: 1290, px: 56, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'hominin', kind: 'ape', x: 320, s: 0.9 }, { t: 'hominin', kind: 'sapiens', x: 760, s: 0.9 }, { t: 'dna', at: 7, y: 380 }, st('OUR CLOSEST RELATIVES', 3, { y: 1300, px: 54, col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'footprints', at: 2, n: 7 }, st('THE MOST FAMOUS FOSSIL', 14, { px: 58, col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.2 }, st('EPISODE 9', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'LUCY', y: 560, px: 110, col: '#ffc43d' }] },
];
export const CLK = ['7 MILLION YRS AGO', '7 MILLION YRS AGO', 'THE STORY OF US', '7 MILLION YRS AGO', '7 MILLION YRS AGO', 'AD 2001', '7 MILLION YRS AGO', '7 MILLION YRS AGO', '7 MILLION YRS AGO', '4.4 MILLION YRS AGO', '4.4 MILLION YRS AGO', '4 MILLION YRS AGO', '4 MILLION YRS AGO', '4 MILLION YRS AGO', '4 MILLION YRS AGO', 'NOW', '3.2 MILLION YRS AGO', 'COMING NEXT'];
