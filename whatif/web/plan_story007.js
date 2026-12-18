const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const IC = { t: 'bg', k: 'ice' };
export const V = [
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1240 }, { t: 'pyramid', at: 7, x: 360, s: 0.9 }, { t: 'mammoth', x: 820, s: 0.45 }, st('BOTH AT ONCE', 13, { col: '#ffc43d' })] },
  { els: [IC, { t: 'snow' }, { t: 'mammoth', s: 0.85, walk: true }, st('THE ICE AGE WORLD', 1, { col: '#1d4f8a' })] },
  { els: [IC, { t: 'mammoth', s: 0.7 }, st('EPISODE 7', 0, { col: '#ff3b3b' }), st('GIANTS OF THE ICE AGE', 2, { y: 470, px: 58, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1180, col: '#b8b070' }, { t: 'mammoth', at: 13, x: 760, s: 0.45 }, { t: 'deer', at: 6, x: 300, y: 1240, s: 0.6 }, st('THE MAMMOTH STEPPE', 13, { col: '#1d4f8a' })] },
  { els: [IC, { t: 'mammoth', s: 1.05 }, st('ELEPHANT-SIZED', 4, { until: 11 }), st('THICK HAIR + FAT', 11, { col: '#1d4f8a' })] },
  { els: [IC, { t: 'mammoth', s: 1.25, x: 420 }, { t: 'counter', v: 4, at: 6, y: 420, px: 110, suffix: '+ M TUSKS', dur: 0.5 }], cam: { z0: 1.0, z1: 1.2 } },
  { els: [IC, { t: 'mammoth', s: 0.8, col: '#5a4a3a' }, st('WOOLLY RHINO', 1, { until: 5 }), st('HORN > YOUR ARM', 5, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'sloth', s: 0.95 }, st('MEGATHERIUM', 7, { until: 9 }), st('ELEPHANT-SIZED SLOTH', 9, { px: 60, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1230 }, { t: 'glyptodon', s: 1.0 }, st('GLYPTODON', 0), st('CAR-SIZED ARMADILLO', 3, { y: 470, px: 58, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'mammal', x: 540, y: 1240, s: 2.4, col: '#c8904a' }, st('SMILODON', 3, { until: 8 }), { t: 'counter', v: 28, at: 9, y: 330, px: 120, suffix: ' CM FANGS', col: '#ff3b3b', dur: 0.6 }] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'deer', x: 540, y: 1240, s: 1.3 }, st('IRISH ELK', 1, { until: 6 }), st('3.5 M ANTLERS', 7, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'mammoth', s: 0.7, until: 10 }, { t: 'shade', at: 10, a: 0.6 }, st('THE ICE AGE ENDS', 2, { until: 10 }), st('THE GIANTS VANISH', 10, { col: '#ff3b3b' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'trees', n: 6, y: 1240 }, st('WHY?', 0, { px: 110, until: 4 }), st('WARMING CLIMATE', 4, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'human', x: 540, y: 1290, h: 560, col: '#8a6a4a' }, st('HUMANS', 9, { px: 110, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'mammoth', x: 760, s: 0.5 }, { t: 'human', x: 300, y: 1270, h: 420, col: '#8a6a4a' }, st('A MIX OF BOTH', 5, { col: '#3ddc84' })] },
  { els: [IC, { t: 'sea', y: 1100 }, { t: 'mammoth', s: 0.5, y: 1110 }, st('WRANGEL ISLAND', 5, { until: 11, px: 60 }), st('4,000 YEARS AGO', 11, { col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sand', y: 1230, col: '#c8904a' }, { t: 'human', x: 540, y: 1270, h: 480, col: '#8a6a4a' }, st('WHO WERE THEY?', 1, { until: 5 }), st('BACK TO AFRICA', 16, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'primate', s: 1.6 }, st('EPISODE 8', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'OUR APE ANCESTORS', y: 540, px: 62, col: '#ffc43d' }] },
];
export const CLK = ['4,500 YRS AGO', 'ICE AGE', 'THE STORY OF US', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '12,000 YRS AGO', '12,000 YRS AGO', '12,000 YRS AGO', '12,000 YRS AGO', '4,000 YRS AGO', '7 MILLION YRS AGO', 'COMING NEXT'];
