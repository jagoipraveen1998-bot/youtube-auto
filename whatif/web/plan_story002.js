const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SKY = { t: 'bg', k: 'land' };
export const V = [
  { els: [SKY, { t: 'conifers', n: 5 }, { t: 'sauropod', s: 0.95, x: 560 }, st('LONGER THAN 3 BUSES', 3, { px: 62 })] },
  { els: [SKY, { t: 'sauropod', s: 1.1, x: 500, high: true }, st('HOW?', 1, { px: 110, col: '#ffc43d' })], cam: { z0: 1.15, z1: 1.0 } },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'conifers', n: 6 }, { t: 'sauropod', s: 0.7, x: 540 }, st('EPISODE 2', 0, { col: '#ff3b3b' }), st('THE AGE OF GIANTS', 2, { y: 470, px: 64 })] },
  { els: [{ t: 'bg' }, { t: 'pangaea', r: 280, apart: 0.12 }, st('200 MILLION YEARS AGO', 0, { px: 60, until: 8 }), st('NEW SEAS OPEN', 13, { col: '#62c2ff' })] },
  { els: [SKY, { t: 'conifers', n: 7 }, { t: 'ferns', n: 8 }, st('WARMER · WETTER', 6, { until: 17 }), st('NO GRASS · NO FLOWERS', 17, { px: 58, col: '#ff9f43' })] },
  { els: [SKY, { t: 'conifers', n: 4 }, { t: 'sauropod', s: 0.6, x: 300, at: 3 }, { t: 'sauropod', s: 0.85, x: 720, at: 5, col: '#8a8a6a' }, st('THE SAUROPODS', 6, { col: '#3ddc84' })] },
  { els: [SKY, { t: 'sauropod', s: 0.9, x: 540 }, { t: 'counter', v: 27, at: 3, y: 330, px: 120, suffix: ' M', dur: 0.8 }, st('DIPLODOCUS', 0, { y: 470, px: 58 })] },
  { els: [SKY, { t: 'conifers', n: 4 }, { t: 'sauropod', s: 0.8, x: 460, high: true, col: '#6a8a6a' }, st('BRACHIOSAURUS', 0, { px: 64 }), st('LIKE A GIRAFFE', 5, { y: 470, px: 56, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 1.1 }, st('AIR-FILLED BONES', 7, { col: '#62c2ff', until: 17 }), st('LIGHT BUT STRONG', 17, { col: '#3ddc84' })] },
  { els: [SKY, { t: 'conifers', n: 5 }, { t: 'sauropod', s: 0.85, x: 520 }, st('NO CHEWING', 0, { until: 3, col: '#ff3b3b' }), st('SWALLOW WHOLE', 4, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sand', y: 1150, col: '#a8784a' }, { t: 'egg', s: 1.2, y: 900, wobble: true }, st('GRAPEFRUIT-SIZED EGGS', 3, { px: 58 }), st('THEN GREW FAST', 10, { y: 1260, px: 56, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'ferns', n: 6 }, { t: 'theropod', s: 1.1, x: 520, roar: true, col: '#5a4a3a' }, st('ALLOSAURUS', 4, { col: '#ff3b3b' })], shake: [8, 0.3] },
  { els: [SKY, { t: 'sauropod', s: 1.05, x: 540, col: '#8a7a5a' }, st('PATAGOTITAN', 8, { until: 13 }), { t: 'counter', v: 37, at: 13, y: 330, px: 110, suffix: ' M', dur: 0.8, until: 19 }, { t: 'counter', v: 57, at: 19, y: 330, px: 110, suffix: ' TONNES', dur: 0.8 }] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 1.0, x: 400, rot: -1.57, y: 820 }, { t: 'human', x: 780, y: 1060, h: 380 }, st('2.4 M THIGH BONE', 1, { px: 60 })] },
  { els: [SKY, { t: 'sauropod', s: 1.0, x: 540, col: '#7a6a5a' }, st('ARGENTINOSAURUS', 0, { px: 60, until: 6 }), st('STILL DEBATED', 6, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sauropod', s: 1.2, x: 540, col: '#5a5040' }, st('HEAVIEST ON LAND EVER', 0, { px: 58 })], cam: { z0: 1.0, z1: 1.2 } },
  { els: [SKY, { t: 'conifers', n: 5 }, { t: 'sauropod', s: 0.6, x: 300 }, { t: 'bird', at: 7, fly: true, y: 520, s: 0.8, tail: true, teeth: true, claws: true, col: '#6a5a3a' }, st('HEADING FOR THE SKY', 10, { col: '#62c2ff' })] },
  { els: [SKY, { t: 'bird', fly: true, y: 700, s: 1.2, tail: true, teeth: true, claws: true, col: '#6a5a3a' }, st('EPISODE 3', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW DINOSAURS LEARNED TO FLY', y: 540, px: 52, col: '#ffc43d' }] },
];
export const CLK = ['150 MILLION YRS AGO', 'JURASSIC', 'THE STORY OF US', '201 MILLION YRS AGO', 'JURASSIC', 'JURASSIC', '150 MILLION YRS AGO', '150 MILLION YRS AGO', 'JURASSIC', 'JURASSIC', 'JURASSIC', '150 MILLION YRS AGO', '100 MILLION YRS AGO', '100 MILLION YRS AGO', '95 MILLION YRS AGO', 'NOW', 'JURASSIC', 'COMING NEXT'];
