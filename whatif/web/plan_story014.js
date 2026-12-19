const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const CV = { t: 'cave', lit: true };
export const V = [
  { els: [CV, { t: 'cavepaint', items: [['pig', 640, 760, 1.0], ['human', 340, 760, 1.2]] }, st('THE OLDEST STORY', 1, { px: 70 })] },
  { els: [CV, { t: 'cavepaint', items: [['pig', 640, 760, 1.0], ['human', 340, 760, 1.2], ['human', 230, 820, 1.0]] }, { t: 'counter', v: 51000, at: 3, y: 330, px: 110, suffix: '+ YRS', dur: 0.7 }] },
  { els: [CV, { t: 'cavepaint', items: [['hand', 540, 760, 1.4]] }, st('EPISODE 14', 0, { col: '#ff3b3b' }), st('THE FIRST ART', 2, { y: 1200, px: 72, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 1.0, rot: 0.2 }, { t: 'cavepaint', at: 9, items: [['lines', 540, 760, 0.7]] }, st('BLOMBOS CAVE', 4, { until: 18 }), st('73,000 YEARS AGO', 18, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 1.0, rot: 0.2 }, { t: 'cavepaint', items: [['lines', 540, 760, 0.7]] }, st('OLDEST KNOWN DRAWING', 1, { px: 62, col: '#3ddc84' })] },
  { els: [CV, { t: 'cavepaint', at: 11, items: [['human', 300, 760, 1.1], ['human', 430, 700, 1.0], ['human', 380, 900, 0.9], ['pig', 760, 780, 1.0]] }, st('SULAWESI · INDONESIA', 4, { px: 60 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'counter', v: 51200, at: 10, y: 760, px: 150, suffix: '', dur: 0.8 }, { t: 'text', s: 'YEARS OLD · AT LEAST', at: 12, y: 900, px: 52, col: '#ffc43d' }, st('2024 · NEW DATING', 1, { px: 60 })] },
  { els: [CV, { t: 'cavepaint', items: [['human', 300, 760, 1.1], ['human', 430, 700, 1.0], ['pig', 760, 780, 1.0]] }, st('A PICTURE', 3, { until: 5 }), st('A STORY', 8, { px: 90, col: '#ffc43d' })] },
  { els: [CV, { t: 'cavepaint', at: 6, items: [['horse', 380, 640, 0.9], ['bull', 700, 900, 0.8], ['pig', 360, 1060, 0.7]] }, st('CHAUVET · FRANCE', 1, { px: 62, until: 12 }), st('36,000 YEARS OLD', 12, { col: '#ffc43d' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'cavepaint', items: [['horse', 540, 760, 1.2]] }, { t: 'hominin', kind: 'sapiens', x: 860, y: 1300, s: 0.6, hold: 'torch', flip: true }, st('MOVING IN FIRELIGHT', 13, { px: 60 })] },
  { els: [CV, { t: 'cavepaint', at: 12, items: [['bull', 360, 620, 0.9], ['horse', 740, 800, 0.8], ['bull', 420, 1020, 0.7], ['horse', 760, 1120, 0.6]] }, st('LASCAUX', 1, { until: 6 }), st('17,000 YEARS AGO', 2, { y: 470, px: 56, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 0.6, rot: -0.9 }, st('IVORY FIGURES', 3, { until: 7 }), st('BONE FLUTES', 8, { col: '#62c2ff' })] },
  { els: [CV, { t: 'cavepaint', items: [['hand', 300, 700, 0.8], ['hand', 760, 860, 0.7]] }, st('WHY MAKE ART?', 0, { until: 9 }), st('STORIES · TEACHING · SACRED?', 9, { px: 48, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars', n: 220 }, { t: 'hominin', kind: 'sapiens', s: 1.1 }, st('IMAGINATION', 0, { px: 90, col: '#b07ae0' })] },
  { els: [{ t: 'bg', k: 'deep' }, st('CITIES', 9, { y: 520, px: 64 }), st('BOOKS', 11, { y: 720, px: 64, col: '#ffc43d' }), st('COMPUTERS', 14, { y: 920, px: 64, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow', n: 140 }, { t: 'hominin', kind: 'sapiens', s: 1.1, walk: true }, st('THE COLDEST PART OF THE ICE AGE', 4, { px: 46, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'icesheet', h: 380 }, { t: 'snow' }, { t: 'hominin', kind: 'sapiens', s: 1.1 }, st('EPISODE 15', 0, { y: 520, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'SURVIVING THE ICE AGE', y: 680, px: 60, col: '#1d4f8a', stroke: 0 }] },
];
export const CLK = ['51,000 YRS AGO', '51,000 YRS AGO', 'THE STORY OF US', '73,000 YRS AGO', '73,000 YRS AGO', '51,000 YRS AGO', 'AD 2024', '51,000 YRS AGO', '36,000 YRS AGO', '36,000 YRS AGO', '17,000 YRS AGO', '40,000 YRS AGO', 'STONE AGE', 'STONE AGE', 'FUTURE', '20,000 YRS AGO', 'COMING NEXT'];
