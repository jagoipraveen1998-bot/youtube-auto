const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const IC = { t: 'bg', k: 'ice' };
export const V = [
  { els: [{ t: 'bg', k: 'lab' }, { t: 'dna', y: 380 }, { t: 'counter', v: 2, at: 8, y: 1150, px: 140, prefix: '1–', suffix: '%', col: '#ffc43d', dur: 0.4 }, st('NEANDERTHAL DNA', 14, { y: 1300, px: 56 })] },
  { els: [IC, { t: 'snow' }, { t: 'hominin', kind: 'neander', s: 1.2 }, st('WHO WERE THEY?', 1, { px: 70, col: '#1d4f8a' })] },
  { els: [IC, { t: 'hominin', kind: 'neander', s: 1.1, walk: true }, st('EPISODE 12', 0, { col: '#ff3b3b' }), st('THE NEANDERTHALS', 2, { y: 470, px: 64, col: '#1d4f8a' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[340, 700, 'EUROPE', 0], [700, 760, 'WESTERN ASIA', 0.6]] }, st('100,000s OF YEARS', 7, { px: 60 })] },
  { els: [IC, { t: 'snow', n: 120 }, { t: 'hominin', kind: 'neander', s: 1.3 }, st('BUILT FOR THE COLD', 1, { px: 62, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.85, x: 330, brow: true, long: true }, { t: 'skull', s: 0.85, x: 760 }, st('BRAINS AS BIG AS OURS', 1, { px: 60, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#a8a070' }, { t: 'mammoth', x: 760, s: 0.55, col: '#5a4030' }, { t: 'hominin', kind: 'neander', x: 300, s: 0.85, hold: 'tool' }, st('BIG GAME HUNTERS', 1, { px: 62 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 0.8, x: 400 }, { t: 'stonetool', s: 0.6, x: 760, flake: true, at: 2 }, st('BIRCH-TAR GLUE', 8, { col: '#ffc43d' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'campfire', y: 1250, s: 0.6, x: 760 }, { t: 'hominin', kind: 'neander', x: 330, s: 0.8 }, { t: 'hominin', kind: 'neander', x: 520, s: 0.65, at: 7 }, st('THEY CARED', 1, { col: '#3ddc84', until: 7 }), st('INJURIES HEALED', 10, { col: '#ffc43d' })] },
  { els: [{ t: 'cave' }, { t: 'shade', a: 0.3, instant: true }, st('THEY BURIED THEIR DEAD', 2, { px: 56, col: '#cfe6ff' })] },
  { els: [IC, { t: 'snow' }, { t: 'hominin', kind: 'neander', x: 300, s: 0.9 }, { t: 'hominin', kind: 'sapiens', x: 780, s: 0.9, at: 1, flip: true }, st('OUR SPECIES ARRIVES', 1, { px: 60, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'hominin', kind: 'neander', x: 330, s: 0.9 }, { t: 'hominin', kind: 'sapiens', x: 760, s: 0.9, flip: true }, { t: 'dna', at: 12, y: 380 }, st('THEIR DNA LIVES ON', 14, { y: 1300, px: 58, col: '#3ddc84' })] },
  { els: [IC, { t: 'hominin', kind: 'neander', s: 1.0, until: 7 }, { t: 'shade', at: 7, a: 0.6 }, st('40,000 YEARS AGO', 1, { px: 60, until: 7 }), st('THEY DISAPPEAR', 7, { col: '#ff3b3b' })] },
  { els: [IC, { t: 'snow' }, st('SMALL GROUPS', 5, { y: 520, px: 56, until: 7 }), st('CHANGING CLIMATE', 7, { y: 700, px: 56, until: 11 }), st('COMPETITION', 11, { y: 880, px: 56, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'lab' }, st('NO SINGLE REASON', 1, { y: 760, px: 72, col: '#62c2ff' })] },
  { els: [IC, { t: 'snow' }, { t: 'hominin', kind: 'neander', s: 1.25, hold: 'torch' }, st('NOT DIM CAVEMEN', 1, { until: 5, col: '#ff3b3b' }), st('ANOTHER WAY OF BEING HUMAN', 5, { px: 50, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'hominin', kind: 'sapiens', s: 1.1, walk: true }, st('THE NEWCOMERS?', 1, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sand', y: 1240, col: '#c8904a' }, { t: 'hominin', kind: 'sapiens', s: 1.2 }, st('EPISODE 13', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST HOMO SAPIENS', y: 560, px: 60, col: '#ffc43d' }] },
];
export const CLK = ['NOW', '400,000–40,000 YRS AGO', 'THE STORY OF US', '400,000–40,000 YRS AGO', 'ICE AGE', 'ICE AGE', 'ICE AGE', 'ICE AGE', 'ICE AGE', 'ICE AGE', '50,000 YRS AGO', '50,000 YRS AGO', '40,000 YRS AGO', '40,000 YRS AGO', '40,000 YRS AGO', '40,000 YRS AGO', '300,000 YRS AGO', 'COMING NEXT'];
