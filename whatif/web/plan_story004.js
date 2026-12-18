const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SKY = { t: 'bg', k: 'land' };
export const V = [
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'flowers', n: 14 }, { t: 'theropod', s: 1.0, x: 520, col: '#5a4a3a' }, st('66 MILLION YEARS AGO', 0, { px: 60, until: 4 }), st('ONE ORDINARY DAY', 4, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'impact', at: 0, hitAt: 8 }, st('A FEW HOURS', 7, { col: '#ff3b3b' })], shake: [8, 0.6] },
  { els: [{ t: 'bg' }, { t: 'asteroid', r: 170, col: '#5a4a3a' }, st('EPISODE 4', 0, { col: '#ff3b3b' }), st('THE DAY THE ASTEROID HIT', 2, { y: 1220, px: 56 })] },
  { els: [SKY, { t: 'flowers', n: 12 }, { t: 'theropod', s: 0.9, x: 330, col: '#5a4a3a', roar: true }, { t: 'triceratops', at: 9, s: 0.55, x: 800, flip: true }, st('T. REX', 6, { x: 300, px: 60 }), st('TRICERATOPS', 9, { x: 780, px: 56 })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'flowers', n: 22 }, { t: 'mammal', at: 3, x: 540, y: 1240, s: 0.8 }, st('FLOWERS EVERYWHERE', 0, { until: 3 }), st('MAMMALS HIDE', 3, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'asteroid', at: 2, x: 800, y: 380, r: 60, col: '#5a4a3a' }, { t: 'counter', v: 12, at: 5, y: 760, px: 160, suffix: ' KM', dur: 0.6 }, st('WIDE', 7, { y: 900, px: 70 })] },
  { els: [{ t: 'bg' }, { t: 'comet', dur: 2.0, x0: 1200, y0: 300, x1: 360, y1: 900, r: 60 }, st('20× A RIFLE BULLET', 2, { px: 62, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sea', y: 1150 }, { t: 'impact', at: 0, hitAt: 1 }, st('MEXICO', 8, { col: '#ffc43d' })], shake: [1, 0.9], red: 0.3 },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'boom', at: 0, x: 540, y: 900 }, { t: 'counter', v: 30, at: 7, y: 330, px: 140, suffix: ' KM DEEP', dur: 0.6 }], shake: [0, 0.6], red: 0.5 },
  { els: [{ t: 'bg' }, { t: 'ocean', r: 280 }, { t: 'ringv', at: 5, f: 1, r: 120, x: 470, y: 700, col: '#ff3b3b' }, { t: 'counter', v: 180, at: 6, y: 330, px: 130, suffix: ' KM WIDE', dur: 0.8, until: 12 }, st('CHICXULUB', 12, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'ocean', r: 250, y: 800 }, { t: 'rain', n: 16, y: 700 }, st('THE SKY HEATS UP', 12, { col: '#ff3b3b' })], red: 0.5 },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'trees', y: 1240, n: 6 }, { t: 'fog', at: 0 }, st('WILDFIRES', 0, { until: 6, col: '#ff3b3b' }), st('A GIANT TSUNAMI', 7, { col: '#62c2ff' })], red: 0.5 },
  { els: [{ t: 'bg', k: 'black' }, { t: 'shade', a: 0.6, instant: true }, { t: 'snow', n: 60 }, st('NO SUN FOR YEARS', 4, { col: '#9fb0cc' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'shade', a: 0.5, instant: true }, { t: 'sauropod', s: 0.8, x: 540, col: '#4a4a40' }, st('PLANTS DIE', 0, { until: 3 }), st('THEN THE ANIMALS', 3, { col: '#ff3b3b' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'counter', v: 75, at: 0, y: 650, px: 180, suffix: '%', col: '#ff3b3b', dur: 1.0 }, { t: 'text', s: 'OF SPECIES GONE', at: 3, y: 800, px: 56, col: '#ffd0d0' }, st('EVERY NON-FLYING DINOSAUR', 7, { y: 1150, px: 50 })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'bird', at: 5, y: 500, s: 0.8, fly: true }, { t: 'croc', at: 7, s: 0.6, x: 300 }, { t: 'mammal', at: 9, x: 800, y: 1230, s: 0.9 }, st('SURVIVORS', 0, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ferns', n: 7 }, { t: 'mammal', x: 540, y: 1240, s: 1.2 }, st('AGE OF REPTILES: OVER', 0, { px: 56, until: 6 }), st('AGE OF MAMMALS', 6, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'mammal', x: 540, y: 1240, s: 1.4 }, st('EPISODE 5', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW MAMMALS TOOK OVER', y: 540, px: 56, col: '#ffc43d' }] },
];
export const CLK = ['66 MILLION YRS AGO', 'IMPACT DAY', 'THE STORY OF US', '66 MILLION YRS AGO', '66 MILLION YRS AGO', 'IMPACT DAY', 'IMPACT DAY', 'IMPACT · 0:00', 'IMPACT · 0:01', 'IMPACT · MINUTES', 'IMPACT · HOURS', 'IMPACT · HOURS', 'YEARS AFTER', 'YEARS AFTER', 'K–PG EXTINCTION', 'THE SURVIVORS', 'PALEOGENE BEGINS', 'COMING NEXT'];
