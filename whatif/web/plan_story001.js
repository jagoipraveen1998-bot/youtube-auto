const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const DS = { t: 'bg', k: 'dusk' }, SKY = { t: 'bg', k: 'land' };
export const V = [
  { els: [SKY, { t: 'sand', y: 1230 }, { t: 'theropod', s: 0.55, x: 420, col: '#8a6a3a', run: true }, { t: 'deer', at: 10, x: 800, y: 1235, s: 0.5 }, st('NOT GIANTS', 3, { col: '#ff9f43' }), st('DOG-SIZED', 9, { y: 470, px: 60 })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1230, col: '#a8784a' }, { t: 'theropod', s: 1.1, x: 560, col: '#4a5a3a', roar: true }, st('NOT IN CHARGE', 5, { col: '#ff3b3b' })] },
  { els: [{ t: 'bg' }, { t: 'pangaea', r: 260 }, st('THE STORY OF US', 0, { px: 70 }), st('EPISODE 1', 6, { y: 1200, col: '#ffc43d' })], cam: { z0: 1.12, z1: 1.0 } },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'volcano', y: 1250 }, st('250 MILLION YEARS AGO', 0, { px: 60, until: 7 }), st('AFTER THE GREAT DYING', 7, { px: 58, col: '#ff3b3b' })], red: 0.3 },
  { els: [{ t: 'bg' }, { t: 'pangaea', r: 300, label: 'PANGAEA' }, st('ONE SUPERCONTINENT', 6)] },
  { els: [SKY, { t: 'sand', y: 1100 }, { t: 'heat' }, { t: 'sun', x: 860, y: 330, r: 110 }, st('SCORCHING DESERT', 3, { x: 460 })], red: 0.2 },
  { els: [SKY, { t: 'ferns', y: 1240, n: 7 }, { t: 'theropod', s: 0.9, x: 500, col: '#7a6a3a' }, st('LEGS UNDERNEATH', 12, { col: '#3ddc84' })] },
  { els: [SKY, { t: 'sand', y: 1230 }, { t: 'theropod', s: 0.8, x: 520, run: true, col: '#7a6a3a' }, st('RUN FAST', 4, { until: 6 }), st('BREATHE WHILE RUNNING', 7, { px: 58, col: '#62c2ff' })] },
  { els: [{ t: 'bg' }, { t: 'pangaea', r: 260, y: 700 }, st('230 MILLION YEARS AGO', 1, { until: 12, px: 60 }), st('ARGENTINA', 12, { y: 1150, col: '#ffc43d' })] },
  { els: [SKY, { t: 'ferns', n: 6 }, { t: 'theropod', s: 0.6, x: 520, run: true, col: '#9a7a4a' }, st('EORAPTOR', 0, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1230, col: '#a8784a' }, { t: 'theropod', s: 1.0, x: 540, col: '#6a4a3a', roar: true }, st('HERRERASAURUS', 1, { px: 64 }), st('AS LONG AS A CAR', 4, { y: 460, px: 54, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1230, col: '#8a6a3a' }, { t: 'croc', at: 8, s: 1.1 }, st('CROCODILE RELATIVES RULED', 6, { px: 54 })] },
  { els: [{ t: 'bg' }, { t: 'pangaea', r: 280, split: true, dur: 4, at: 10 }, st('201 MILLION YEARS AGO', 1, { px: 60 })], shake: [10, 0.6] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'volcano', y: 1250 }, { t: 'volcano', y: 1250, x: 180, s: 0.6 }, { t: 'volcano', y: 1250, x: 900, s: 0.6 }, st('600,000 YEARS OF LAVA', 5, { px: 58 })], red: 0.4 },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'heat' }, { t: 'counter', v: 75, at: 11, y: 600, px: 160, suffix: '%', col: '#ff3b3b', dur: 0.8 }, { t: 'text', s: 'OF SPECIES GONE', at: 12, y: 750, px: 56, col: '#ffd0d0' }, st('CO₂ · HEAT', 0, { until: 10 })], red: 0.5 },
  { els: [SKY, { t: 'ferns', n: 7 }, { t: 'theropod', at: 7, s: 0.9, x: 540, col: '#6a7a3a' }, { t: 'check', at: 9, x: 860, y: 520 }, st('DINOSAURS SURVIVED', 7, { col: '#3ddc84' })] },
  { els: [SKY, { t: 'conifers', n: 6 }, { t: 'sauropod', at: 2, s: 0.7, x: 520 }, st('THE WORLD WAS THEIRS', 5, { col: '#ffc43d' })], cam: { z0: 1.0, z1: 1.15 } },
  { els: [SKY, { t: 'conifers', n: 5 }, { t: 'sauropod', s: 0.8, x: 560, high: true }, st('EPISODE 2', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE AGE OF GIANTS', y: 540, px: 60, col: '#ffc43d' }] },
];
export const CLK = ['230 MILLION YRS AGO', '230 MILLION YRS AGO', 'THE STORY OF US', '252 MILLION YRS AGO', 'TRIASSIC', 'TRIASSIC', 'TRIASSIC', 'TRIASSIC', '230 MILLION YRS AGO', '230 MILLION YRS AGO', '230 MILLION YRS AGO', 'TRIASSIC', '201 MILLION YRS AGO', '201 MILLION YRS AGO', '201 MILLION YRS AGO', 'JURASSIC BEGINS', 'JURASSIC BEGINS', 'COMING NEXT'];
