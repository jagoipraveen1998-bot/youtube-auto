const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const DS = { t: 'bg', k: 'dusk' }, WS = { t: 'sand', y: 800, col: '#e8e0d0' };
export const V = [
  { els: [{ t: 'bg' }, { t: 'ocean', r: 270 }, st('ONLY 13,000 YEARS AGO?', 8, { px: 58 })] },
  { els: [DS, WS, { t: 'footprints', n: 8, col: 'rgba(90,80,70,0.7)' }, st('A SET OF FOOTPRINTS', 2, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow' }, { t: 'hominin', kind: 'sapiens', s: 1.1, walk: true }, st('EPISODE 17', 0, { col: '#ff3b3b' }), st('REACHING THE AMERICAS', 2, { y: 470, px: 56, col: '#1d4f8a' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[300, 700, 'SIBERIA', 0], [780, 700, 'ALASKA', 0.8]] }, st('JOINED BY LAND', 13, { y: 1150, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#b8b070' }, { t: 'mammoth', x: 300, s: 0.45 }, { t: 'mammoth', at: 11, x: 720, s: 0.35, col: '#5a4030' }, st('BERINGIA', 3, { px: 90 })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow' }, { t: 'hominin', kind: 'sapiens', x: 360, s: 0.9, walk: true }, { t: 'dog', x: 700, s: 0.6, run: true }, st('INTO NORTH AMERICA', 6, { px: 60 })] },
  { els: [DS, st('HOW?', 1, { x: 300, y: 700, px: 100 }), st('WHEN?', 2, { x: 760, y: 860, px: 100, col: '#ffc43d' })] },
  { els: [DS, WS, { t: 'footprints', n: 8, col: 'rgba(90,80,70,0.7)' }, st('WHITE SANDS · NEW MEXICO', 1, { px: 54 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'counter', v: 23000, at: 10, y: 760, px: 150, prefix: '21,000–', suffix: '', dur: 0.6 }, { t: 'text', s: 'YEARS AGO', at: 12, y: 900, px: 56, col: '#ffc43d' }, st('2021', 1, { px: 80 })] },
  { els: [{ t: 'bg', k: 'lab' }, st('DOUBTED', 1, { y: 520, px: 80, col: '#ff3b3b', until: 7 }), st('RE-DATED · 2023', 7, { y: 520, px: 70 }), st('SAME ANSWER', 17, { y: 900, px: 80, col: '#3ddc84' }), { t: 'check', at: 17, y: 1150 }] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'icesheet', h: 420 }, { t: 'hominin', kind: 'sapiens', s: 1.1 }, st('DURING THE ICE AGE PEAK', 7, { y: 600, px: 54, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 1150 }, { t: 'boat', y: 1140, s: 1.1 }, st('BY BOAT ALONG THE COAST?', 13, { px: 54, col: '#62c2ff' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[420, 380, '', 0], [520, 640, '', 0.6], [600, 880, '', 1.2], [640, 1120, '', 1.8], [600, 1320, 'SOUTH AMERICA', 2.4]] }, st('ALL THE WAY SOUTH', 4, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, st('TUNDRA', 3, { x: 300, y: 520, px: 56 }), st('DESERTS', 5, { x: 760, y: 660, px: 56, col: '#ff9f43' }), st('RAINFORESTS', 6, { x: 320, y: 820, px: 56, col: '#3ddc84' }), st('THE ANDES', 9, { x: 760, y: 980, px: 56, col: '#cfe6ff' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#a8a070' }, { t: 'mammoth', x: 760, s: 0.5 }, { t: 'hominin', kind: 'sapiens', at: 10, x: 300, s: 0.9 }, st('NOW IT HAD PEOPLE', 10, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'wheat', at: 15, n: 30, green: true }, st('PLANT SEEDS', 16, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'wheat', n: 36 }, st('EPISODE 18', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW FARMING BEGAN', y: 560, px: 66, col: '#ffc43d' }] },
];
export const CLK = ['NOW', 'AD 2021', 'THE STORY OF US', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '?', '23,000 YRS AGO', 'AD 2021', 'AD 2023', '23,000 YRS AGO', '20,000 YRS AGO', '15,000 → 12,000 YRS AGO', '12,000 YRS AGO', '12,000 YRS AGO', '12,000 YRS AGO', 'COMING NEXT'];
