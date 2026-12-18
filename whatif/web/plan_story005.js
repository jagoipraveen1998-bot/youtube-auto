const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SKY = { t: 'bg', k: 'land' };
export const V = [
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ferns', n: 7 }, { t: 'mammal', x: 540, y: 1240, s: 0.7 }, st('RAT-SIZED', 11, { col: '#ffc43d' })] },
  { els: [SKY, { t: 'mammal', x: 540, y: 1240, s: 2.0, col: '#6a5a4a' }, st('700,000 YEARS LATER', 0, { px: 60, until: 5 }), st('WOLF-SIZED', 7, { col: '#3ddc84' })], cam: { z0: 1.15, z1: 1.0 } },
  { els: [SKY, { t: 'mammal', x: 540, y: 1240, s: 1.3 }, st('EPISODE 5', 0, { col: '#ff3b3b' }), st('HOW MAMMALS TOOK OVER', 2, { y: 470, px: 58 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars', n: 160 }, { t: 'moon', x: 820, y: 330, r: 70 }, { t: 'theropod', s: 0.9, x: 380, col: '#2a2a30' }, { t: 'mammal', at: 15, x: 820, y: 1240, s: 0.7 }, st('150 MILLION YEARS', 9, { y: 520, px: 60, until: 15 }), st('ACTIVE AT NIGHT', 18, { y: 520, px: 58, col: '#9fb0cc' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1150, col: '#6a4a3a' }, { t: 'mammal', x: 540, y: 1240, s: 0.8 }, st('SMALL = SAFE', 4, { until: 9, col: '#3ddc84' }), st('HIDE + EAT ANYTHING', 9, { px: 60 })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ferns', n: 11 }, st('A WORLD OF FERNS', 9, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bone', s: 0.7, y: 760 }, st('COLORADO FOSSILS', 1, { col: '#ffc43d' })] },
  { els: [SKY, { t: 'mammal', x: 300, y: 1240, s: 0.7 }, { t: 'mammal', at: 11, x: 720, y: 1240, s: 1.2 }, st('300,000 YEARS', 1, { until: 11 }), st('3× HEAVIER', 11, { col: '#3ddc84', px: 90 })] },
  { els: [SKY, { t: 'mammal', x: 260, y: 1240, s: 0.5 }, { t: 'mammal', at: 7, x: 680, y: 1240, s: 2.2, col: '#6a5a4a' }, st('700,000 YEARS', 1, { until: 7 }), st('100× HEAVIER', 7, { col: '#3ddc84', px: 90 })] },
  { els: [SKY, { t: 'conifers', n: 5 }, { t: 'mammal', x: 300, y: 1240, s: 1.0 }, { t: 'deer', at: 8, x: 760, y: 1240, s: 0.8 }, st('EVERY EMPTY SPACE', 8, { px: 62 })] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'whale', at: 6, y: 820, s: 1.1 }, st('BACK TO THE SEA', 0, { until: 15 }), st('WHALES', 15, { px: 100, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'moon', x: 800, y: 380, r: 90 }, { t: 'bat', n: 9 }, st('BATS', 6, { px: 100 })] },
  { els: [SKY, { t: 'deer', x: 300, y: 1240, s: 0.8 }, { t: 'mammoth', at: 4, x: 780, y: 1240, s: 0.55, col: '#8a8a8a' }, st('HORSES · ELEPHANTS', 3, { px: 58, until: 5 }), st('CATS · DOGS', 5, { px: 64, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'primate', s: 1.6 }, st('THE PRIMATES', 14, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'primate', s: 1.6 }, st('JUDGE DISTANCE', 3, { col: '#62c2ff' })], cam: { z0: 1.0, z1: 1.2 } },
  { els: [{ t: 'bg', k: 'green' }, { t: 'primate', s: 1.4 }, { t: 'human', at: 2, x: 820, y: 1290, h: 360 }, st('OUR FAMILY', 2, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow', n: 90 }, st('MUCH COLDER', 6, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'icesheet', h: 420 }, { t: 'snow' }, st('EPISODE 6', 0, { y: 600, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE ICE AGES', y: 1120, px: 70, col: '#1d4f8a', stroke: 0 }] },
];
export const CLK = ['66 MILLION YRS AGO', '65.3 MILLION YRS AGO', 'THE STORY OF US', 'DINOSAUR AGE', 'IMPACT', 'YEARS AFTER', 'AD 2019', '65.7 MILLION YRS AGO', '65.3 MILLION YRS AGO', 'PALEOGENE', '50 MILLION YRS AGO', '50 MILLION YRS AGO', 'PALEOGENE', '55 MILLION YRS AGO', '55 MILLION YRS AGO', 'NOW', '34 MILLION YRS AGO', 'COMING NEXT'];
