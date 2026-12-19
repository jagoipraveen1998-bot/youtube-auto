const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SAV = { t: 'bg', k: 'dawn' }, GR = { t: 'sand', y: 1240, col: '#b8a050' };
export const V = [
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'stonetool', s: 1.2 }, st('A BROKEN ROCK', 9, { col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.1, hold: 'tool' }, st('BEFORE HUMANS', 5, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'stonetool', s: 1.0, chips: true }, st('EPISODE 10', 0, { col: '#ff3b3b' }), st('THE FIRST TOOLS', 2, { y: 1230, px: 64 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 0.9, at: 7 }, st('2015 · KENYA', 1, { until: 9 }), st('3.3 MILLION YEARS OLD', 9, { px: 60, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 0.8, x: 320 }, { t: 'skull', s: 0.55, x: 760, at: 4 }, st('OLDER THAN HOMO', 1, { col: '#ff9f43' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.0, x: 420, hold: 'tool' }, { t: 'stonetool', x: 760, y: 1120, s: 0.45, chips: true, at: 7 }, st('STRIKE · STRIKE · STRIKE', 7, { px: 56 })], shake: [7, 0.2] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#c8a060' }, { t: 'stonetool', s: 0.6, x: 300, y: 900 }, { t: 'stonetool', s: 0.5, x: 760, y: 980, flake: true, at: 9 }, st('2.6 MILLION YEARS AGO', 1, { px: 58 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 0.8, x: 330 }, { t: 'stonetool', s: 0.6, x: 760, flake: true, at: 5 }, st('OLDOWAN', 3, { px: 90, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 0.8, rot: -0.2 }, { t: 'stonetool', flake: true, s: 0.4, x: 740, y: 640 }, st('CUT MEAT', 6, { until: 11, col: '#ff9f43' }), st('SMASH FOR MARROW', 17, { col: '#ffc43d' })], shake: [17, 0.3] },
  { els: [SAV, GR, { t: 'ringv', f: 1, s: 'ENERGY', px: 80, col: '#3ddc84' }] },
  { els: [SAV, GR, { t: 'hominin', kind: 'habilis', s: 1.1, hold: 'tool' }, st('HOMO HABILIS', 9, { px: 64, until: 11 }), st('“HANDY MAN”', 14, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.6, x: 320, brow: true }, { t: 'skull', s: 0.8, x: 760, at: 3 }, st('BIGGER BRAIN', 3, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'stonetool', s: 0.4, x: 540, y: 520, at: 11 }, { t: 'bone', s: 0.35, x: 820, y: 860, at: 14 }, { t: 'skull', s: 0.4, x: 540, y: 1150, at: 20 }, { t: 'ringv', f: 1, r: 360, at: 23, col: '#ffc43d' }, st('THE LOOP', 5, { px: 80 })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'habilis', x: 330, s: 1.0, hold: 'tool' }, { t: 'hominin', kind: 'habilis', x: 760, s: 0.8, at: 14 }, st('PLAN EVERY STRIKE', 9, { px: 60, until: 14 }), st('LEARN BY WATCHING', 14, { px: 60, col: '#62c2ff' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'habilis', x: 300, s: 1.0, hold: 'tool' }, { t: 'hominin', kind: 'habilis', x: 560, s: 0.75 }, { t: 'hominin', kind: 'habilis', x: 800, s: 0.6 }, st('GENERATION TO GENERATION', 7, { px: 52 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'star', r: 30, col: 'rgba(255,170,60,0.5)', core: '#ffe0a0' }, st('THE FIRST SPARK OF CULTURE', 1, { px: 54, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', at: 9, y: 1230 }, st('A REAL SPARK', 9, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', y: 1230, s: 1.1 }, st('EPISODE 11', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'TAMING FIRE', y: 560, px: 80, col: '#ffc43d' }] },
];
export const CLK = ['3.3 MILLION YRS AGO', '3.3 MILLION YRS AGO', 'THE STORY OF US', 'AD 2015', '3.3 MILLION YRS AGO', '3.3 MILLION YRS AGO', '2.6 MILLION YRS AGO', '2.6 MILLION YRS AGO', '2.6 MILLION YRS AGO', '2.6 MILLION YRS AGO', '2.3 MILLION YRS AGO', '2.3 MILLION YRS AGO', '2.3 MILLION YRS AGO', '2 MILLION YRS AGO', '2 MILLION YRS AGO', '2 MILLION YRS AGO', '1.8 MILLION YRS AGO', 'COMING NEXT'];
