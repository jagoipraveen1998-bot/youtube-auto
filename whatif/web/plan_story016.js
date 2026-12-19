const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const L = { t: 'bg', k: 'land' }, G = { t: 'sand', y: 1240, col: '#a8a070' };
export const V = [
  { els: [L, G, { t: 'dog', s: 1.1, x: 600 }, { t: 'hominin', kind: 'sapiens', x: 260, s: 0.8 }, st('BEFORE FARMING', 4, { col: '#ffc43d' })] },
  { els: [L, G, { t: 'dog', s: 1.2 }, st('EPISODE 16', 0, { col: '#ff3b3b' }), st('THE FIRST DOGS', 2, { y: 470, px: 70 })] },
  { els: [L, G, { t: 'dog', x: 300, s: 0.5 }, { t: 'dog', x: 760, s: 1.4, col: '#6a5a4a', at: 9 }, st('ALL FROM WOLVES', 11, { y: 470, col: '#3ddc84' })] },
  { els: [IC_(), { t: 'snow' }, { t: 'dog', s: 1.2, wolf: true }, st('WOLF → DOG?', 1, { px: 80 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', x: 380, y: 1240, s: 0.8 }, { t: 'dog', x: 820, s: 0.8, wolf: true, flip: true }, st('LESS AFRAID', 8, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', x: 360, y: 1240, s: 0.8 }, { t: 'hominin', kind: 'sapiens', x: 200, s: 0.7 }, { t: 'dog', x: 700, s: 0.8, wolf: true, flip: true }, st('SCRAPS', 5, { until: 11 }), st('GUARD + HUNTER', 11, { col: '#3ddc84' })] },
  { els: [L, G, { t: 'dog', x: 280, s: 0.7, wolf: true }, { t: 'dog', x: 540, s: 0.8, col: '#9a7a5a', at: 2 }, { t: 'dog', x: 800, s: 0.9, at: 4 }, st('SLOWLY CHANGING', 8, { col: '#ffc43d' })] },
  { els: [IC_(), { t: 'snow' }, { t: 'mapdots', pts: [[760, 480, 'SIBERIA', 0]] }, { t: 'dog', s: 0.9, wolf: true, at: 3 }, st('~23,000 YEARS AGO?', 10, { y: 1300, px: 56, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'dna', y: 380 }, st('OLDEST DOG DNA · TURKEY', 3, { y: 1150, px: 54, until: 13 }), st('15,800 YEARS', 13, { y: 1150, col: '#ffc43d' })] },
  { els: [L, { t: 'dog', s: 1.0, x: 300 }, { t: 'wheat', at: 13, n: 20 }, st('10,000 YEARS BEFORE CROPS', 6, { px: 54 })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1240, col: '#8a6a4a' }, { t: 'dog', s: 0.6, x: 540, y: 1150 }, st('GERMANY · 14,000 YEARS AGO', 1, { px: 50 }), st('BURIED WITH TWO PEOPLE', 11, { y: 470, px: 54, col: '#cfe6ff' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', y: 1240, s: 0.7, x: 760 }, { t: 'dog', s: 0.5, x: 360, y: 1240 }, st('A SICK PUPPY', 3, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', y: 1240, s: 0.7, x: 800 }, { t: 'dog', s: 0.5, x: 500, y: 1240 }, { t: 'hominin', kind: 'sapiens', x: 250, s: 0.75 }, st('PEOPLE LOOKED AFTER IT', 10, { px: 56, col: '#3ddc84' })] },
  { els: [L, G, { t: 'hominin', kind: 'sapiens', x: 360, s: 0.9 }, { t: 'dog', x: 720, s: 0.8, flip: true }, st('A FAMILY MEMBER', 6, { col: '#ffc43d' })] },
  { els: [L, G, { t: 'dog', x: 540, s: 0.9, run: true }, { t: 'hominin', kind: 'sapiens', x: 250, s: 0.8, walk: true }, st('HERD · HUNT · GUARD', 4, { px: 60 })] },
  { els: [IC_(), { t: 'snow' }, { t: 'dog', x: 640, s: 0.8, run: true }, { t: 'hominin', kind: 'sapiens', x: 300, s: 0.8, walk: true }, st('A NEW CONTINENT?', 2, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'footprints', n: 8 }, st('EPISODE 17', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'REACHING THE AMERICAS', y: 560, px: 60, col: '#ffc43d' }] },
];
function IC_() { return { t: 'bg', k: 'ice' }; }
export const CLK = ['15,000 YRS AGO', 'THE STORY OF US', 'NOW', 'ICE AGE', 'ICE AGE', 'ICE AGE', 'ICE AGE', '23,000 YRS AGO', 'AD 2026', '15,000 YRS AGO', '14,000 YRS AGO', '14,000 YRS AGO', '14,000 YRS AGO', '14,000 YRS AGO', 'STONE AGE', 'STONE AGE', 'COMING NEXT'];
