const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const DW = { t: 'bg', k: 'dawn' }, TW = { t: 'mudtown', y: 1240 };
export const V = [
  { els: [DW, TW, st('NO STREETS', 8, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, TW, { t: 'hominin', kind: 'sapiens', x: 420, y: 1030, s: 0.4, walk: true }, st('WALK ON THE ROOFS', 1, { px: 62 })] },
  { els: [DW, TW, st('EPISODE 20', 0, { col: '#ff3b3b' }), st('THE FIRST TOWNS', 2, { y: 470, px: 70 })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[560, 640, 'ÇATALHÖYÜK', 0]] }, st('9,000 YEARS AGO', 1, { px: 64, until: 10 }), st('THOUSANDS OF PEOPLE', 10, { y: 1150, px: 58, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, TW, st('MUD BRICK', 5, { until: 13 }), st('LIKE A HONEYCOMB', 13, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, TW, st('NO DOORS', 2, { until: 7, col: '#ff3b3b' }), st('ENTER THROUGH THE ROOF', 7, { px: 56, col: '#3ddc84' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'cavepaint', at: 8, items: [['bull', 520, 720, 0.9], ['human', 300, 900, 0.9], ['human', 760, 920, 0.9]] }, st('PAINTED WALLS', 5, { col: '#ffc43d' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'shade', a: 0.3, instant: true }, st('FAMILY BENEATH THE FLOOR', 5, { px: 54, col: '#cfe6ff' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'wheat', n: 26 }, { t: 'deer', x: 760, y: 1240, s: 0.5, at: 5 }, st('FARM + HERD + HUNT', 1, { px: 60 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'stonetool', s: 0.9, flake: true }, st('OBSIDIAN', 4, { until: 9, col: '#b07ae0' }), st('TRADED FAR', 10, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, TW, st('CROWDING · RUBBISH', 5, { px: 58, until: 8 }), st('DISEASE', 8, { col: '#ff3b3b' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.9 }, st('MORE ILLNESS + INJURY', 10, { px: 56, col: '#ff9f43' })] },
  { els: [DW, TW, st('SPECIALISTS', 6, { y: 330, px: 54, until: 7 }), st('TRADE', 7, { y: 330, px: 60, until: 9 }), st('SHARED BELIEFS', 9, { y: 330, px: 58, col: '#ffc43d' })] },
  { els: [DW, TW, st('1,000+ YEARS', 4, { px: 80, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'mudtown', y: 1240 }, { t: 'citywall', at: 14, y: 1240, h: 220 }, st('MUCH BIGGER', 14, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ziggurat', s: 0.9 }, st('KINGS · TEMPLES · ARMIES', 1, { px: 52 })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ziggurat', s: 1.0 }, st('EPISODE 21', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST CITIES', y: 560, px: 70, col: '#ffc43d' }] },
];
export const CLK = ['9,000 YRS AGO', '9,000 YRS AGO', 'THE STORY OF US', '7100 BC', '7100 BC', '7100 BC', '7100 BC', '7100 BC', '7100 BC', '7100 BC', '7000 BC', '7000 BC', '7000 BC', '7100–6000 BC', '6000–4000 BC', '4000 BC', 'COMING NEXT'];
