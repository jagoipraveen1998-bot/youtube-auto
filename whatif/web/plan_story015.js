const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const IC = { t: 'bg', k: 'ice' };
export const V = [
  { els: [IC, { t: 'snow', n: 150 }, { t: 'hominin', kind: 'sapiens', s: 1.0, walk: true }, st('20,000 YEARS AGO', 0, { px: 60, until: 4 }), st('ENDLESS WINTER', 4, { col: '#1d4f8a' })] },
  { els: [IC, { t: 'snow' }, { t: 'bonehut', s: 0.8, x: 620 }, { t: 'hominin', kind: 'sapiens', x: 220, s: 0.8 }, st('NO BRICK WALLS', 5, { col: '#ff9f43' })] },
  { els: [IC, { t: 'icesheet', h: 380 }, { t: 'snow' }, { t: 'hominin', kind: 'sapiens', s: 1.1 }, st('EPISODE 15', 0, { y: 520, col: '#ff3b3b' }), st('SURVIVING THE ICE AGE', 2, { y: 650, px: 56, col: '#1d4f8a' })] },
  { els: [{ t: 'bg' }, { t: 'globeice', r: 280, f: 0.6 }, st('THE COLDEST POINT', 6, { col: '#62c2ff' })] },
  { els: [IC, { t: 'icesheet', h: 600, dur: 2 }, { t: 'snow' }, st('FROZEN GRASSLAND', 13, { y: 1150, col: '#1d4f8a', until: 16 }), st('FEW TREES', 16, { y: 1150, col: '#ff9f43' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[540, 420, 'ICE', 0], [300, 900, 'SPAIN', 0.8], [560, 960, 'ITALY', 1.3], [780, 880, 'BALKANS', 1.8]] }, st('RETREAT SOUTH', 2, { y: 1250, col: '#ffc43d' })] },
  { els: [IC, { t: 'snow' }, { t: 'hominin', kind: 'sapiens', s: 1.2, hold: 'torch' }, st('THEY GET CLEVER', 6, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 0.5, rot: -0.7 }, st('BONE NEEDLES', 1, { until: 7 }), st('FITTED CLOTHING', 9, { col: '#ffc43d' })] },
  { els: [IC, { t: 'snow', n: 100 }, { t: 'hominin', kind: 'sapiens', s: 1.25 }, st('LAYERS TRAP HEAT', 3, { col: '#ff9f43' })] },
  { els: [IC, { t: 'snow' }, { t: 'bonehut', s: 0.9, at: 4 }, st('NO WOOD?', 0, { until: 4 }), st('MAMMOTH BONES', 11, { col: '#ffc43d' })] },
  { els: [IC, { t: 'bonehut', s: 1.0 }, st('MEZHYRICH · UKRAINE', 1, { px: 60, until: 18 }), st('~18,000 YEARS AGO', 18, { col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#a8a070' }, { t: 'mammoth', x: 780, s: 0.5 }, { t: 'hominin', kind: 'sapiens', x: 280, s: 0.9, raise: true }, st('SPEAR-THROWERS', 7, { col: '#ff9f43' })] },
  { els: [IC, { t: 'campfire', y: 1240, s: 0.9 }, { t: 'bone', s: 0.3, x: 760, y: 1180, rot: 0.3 }, st('BONES AS FUEL', 1, { until: 5 }), st('FROZEN FRIDGE', 5, { col: '#62c2ff' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[200, 800, '', 0], [460, 620, '', 0.4], [700, 760, '', 0.8], [900, 560, '', 1.2]] }, st('NEVER ALONE', 9, { y: 1200, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'thermo', x: 540, y: 820 }, st('15,000 YEARS AGO', 1, { until: 6, px: 60 }), st('WARMING', 8, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'trees', n: 6, y: 1240, at: 4 }, { t: 'sea', at: 6, y: 1300 }, st('ICE MELTS', 1, { until: 4, col: '#62c2ff' }), st('FORESTS RETURN', 4, { col: '#3ddc84' })] },
  { els: [IC, { t: 'snow' }, { t: 'hominin', kind: 'sapiens', x: 360, s: 0.9 }, { t: 'dog', at: 9, x: 760, s: 0.9, wolf: true }, st('A NEW FRIEND', 10, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'dog', s: 1.2 }, st('EPISODE 16', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST DOGS', y: 560, px: 72, col: '#ffc43d' }] },
];
export const CLK = ['20,000 YRS AGO', '20,000 YRS AGO', 'THE STORY OF US', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', 'ICE AGE', 'ICE AGE', 'ICE AGE', '18,000 YRS AGO', 'ICE AGE', 'ICE AGE', 'ICE AGE', '15,000 YRS AGO', '15,000 YRS AGO', 'ICE AGE', 'COMING NEXT'];
