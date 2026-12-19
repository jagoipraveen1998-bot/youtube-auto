const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SAV = { t: 'bg', k: 'dawn' }, GR = { t: 'sand', y: 1240, col: '#b8a050' };
export const V = [
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1000, col: '#c8a060' }, { t: 'bone', at: 6, y: 1100, s: 0.5 }, st('1974 · ETHIOPIA', 1, { px: 70 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 0.6, x: 360, y: 700, rot: -0.3 }, { t: 'bone', s: 0.5, x: 720, y: 860, rot: 0.6 }, { t: 'skull', s: 0.45, x: 560, y: 1080 }, st('MOST FAMOUS SKELETON', 6, { px: 58, col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.2 }, st('EPISODE 9', 0, { col: '#ff3b3b' }), st('LUCY', 2, { y: 480, px: 110, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1100, col: '#c8a060' }, { t: 'hominin', kind: 'sapiens', x: 400, y: 1180, s: 0.6 }, { t: 'hominin', kind: 'sapiens', x: 700, y: 1180, s: 0.6, at: 9 }, st('DONALD JOHANSON', 3, { px: 60, until: 9 }), st('HUNDREDS OF PIECES', 12, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'ringv', f: 0.4, s: '40%', col: '#ffc43d' }, st('3.2 MILLION YEARS OLD', 12, { y: 1230, px: 56 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars', n: 200 }, { t: 'campfire', y: 1240, s: 0.8 }, st('A BEATLES SONG', 8, { col: '#62c2ff', until: 14 }), st('LUCY IN THE SKY…', 14, { px: 64, col: '#ffc43d' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.2 }, st('DINKINESH', 9, { px: 80 }), st('“YOU ARE MARVELOUS”', 11, { y: 470, px: 56, col: '#3ddc84' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.0, x: 380 }, { t: 'hominin', kind: 'sapiens', s: 1.3, x: 760 }, { t: 'counter', v: 110, at: 4, y: 330, px: 120, suffix: ' CM', dur: 0.6 }] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.8, x: 360, brow: true }, { t: 'skull', s: 0.8, x: 760, at: 7 }, st('CHIMP-SIZED BRAIN', 1, { px: 60 })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.2, walk: true }, st('HIPS + KNEES', 2, { until: 7 }), st('BUILT FOR WALKING', 7, { col: '#3ddc84' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', x: 300, s: 0.8 }, { t: 'hominin', kind: 'lucy', x: 560, s: 0.7, at: 3 }, { t: 'hominin', kind: 'lucy', x: 820, s: 0.9, at: 5 }, st('AUSTRALOPITHECUS', 2, { px: 60, until: 8 }), st('~1 MILLION YEARS', 9, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 900, col: '#8a8070' }, { t: 'footprints', y0: 1300, n: 4, col: 'rgba(40,35,30,0.8)' }, st('FOOTPRINTS', 3, { px: 90 })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'volcano', y: 1250 }, { t: 'snow', n: 60 }, st('LAETOLI · TANZANIA', 1, { px: 60, until: 11 }), st('WET VOLCANIC ASH', 11, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 800, col: '#8a8070' }, { t: 'footprints', n: 8, y0: 1320, col: 'rgba(40,35,30,0.85)' }, st('FROZEN IN STONE', 12, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 800, col: '#8a8070' }, { t: 'footprints', n: 3, y0: 1150, col: 'rgba(40,35,30,0.85)' }, st('ALMOST LIKE OURS', 2, { until: 7 }), st('HEEL + BIG TOE', 7, { col: '#3ddc84' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'lucy', s: 1.1, walk: true }, st('WALK LIKE US', 2, { until: 6, col: '#3ddc84' }), st('NOT THINK LIKE US', 6, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'stonetool', at: 6, s: 1.0 }, st('A SIMPLE ROCK', 6, { y: 1250, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'stonetool', s: 1.1, chips: true }, st('EPISODE 10', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST TOOLS', y: 1180, px: 70, col: '#ffc43d' }] },
];
export const CLK = ['AD 1974', 'AD 1974', 'THE STORY OF US', 'AD 1974', '3.2 MILLION YRS AGO', 'AD 1974', '3.2 MILLION YRS AGO', '3.2 MILLION YRS AGO', '3.2 MILLION YRS AGO', '3.2 MILLION YRS AGO', '3.9–2.9 MILLION YRS', '3.6 MILLION YRS AGO', '3.6 MILLION YRS AGO', '3.6 MILLION YRS AGO', '3.6 MILLION YRS AGO', '3.2 MILLION YRS AGO', '3.3 MILLION YRS AGO', 'COMING NEXT'];
