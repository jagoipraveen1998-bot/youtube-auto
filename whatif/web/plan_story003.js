const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SKY = { t: 'bg', k: 'land' };
export const V = [
  { els: [{ t: 'bg', k: 'sky' }, { t: 'bird', y: 820, s: 1.4, col: '#c8a070', flap: 2 }, st('A DINOSAUR', 5, { col: '#ff3b3b' })] },
  { els: [SKY, { t: 'theropod', s: 0.7, x: 330, feathers: true, col: '#6a5a3a', until: 6 }, { t: 'bird', at: 6, y: 760, s: 1.1, fly: true }, st('BIRDS ARE DINOSAURS', 4, { px: 64, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'bird', y: 720, s: 1.2, fly: true, tail: true, teeth: true, claws: true, col: '#7a5a3a' }, st('EPISODE 3', 0, { col: '#ff3b3b' }), st('TAKING TO THE SKY', 2, { y: 470, px: 62 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'sand', y: 1100, col: '#c8b080' }, st('1861 · GERMANY', 1, { px: 70 }), st('A LIMESTONE SLAB', 10, { y: 470, px: 56, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bird', y: 780, s: 1.0, tail: true, col: '#d8c8a0', flap: 1 }, st('MAGPIE-SIZED', 4, { until: 10 }), st('WINGS + FEATHERS', 10, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'bird', y: 780, s: 1.2, tail: true, teeth: true, claws: true, col: '#d8c8a0', flap: 1 }, st('TEETH', 4, { x: 280, px: 60, col: '#ff3b3b' }), st('CLAWS', 5, { x: 800, px: 60, col: '#ff3b3b' }), st('BONY TAIL', 11, { y: 1250, px: 60, col: '#ff9f43' })] },
  { els: [SKY, { t: 'conifers', n: 4 }, { t: 'bird', y: 650, s: 1.1, fly: true, tail: true, teeth: true, claws: true, col: '#5a4a3a' }, st('ARCHAEOPTERYX', 3, { px: 64 }), st('150 MILLION YEARS AGO', 6, { y: 540, px: 52, col: '#cfe8ff' })] },
  { els: [{ t: 'bg', k: 'lab' }, st('BIRD?', 3, { x: 300, y: 600, px: 80 }), st('DINOSAUR?', 5, { x: 760, y: 600, px: 80 }), st('BOTH', 13, { y: 900, px: 130, col: '#3ddc84' })] },
  { els: [SKY, { t: 'ferns', n: 6 }, { t: 'theropod', s: 0.6, x: 300, feathers: true, col: '#8a5a3a' }, { t: 'theropod', s: 0.5, x: 760, feathers: true, fcol: '#d86a3a', col: '#5a4a6a', at: 9 }, st('FEATHERED DINOSAURS', 9, { px: 60 })] },
  { els: [SKY, { t: 'theropod', s: 0.9, x: 540, feathers: true, col: '#8a6a3a', fcol: '#ff9f43' }, st('NO FLIGHT', 5, { until: 7, col: '#ff3b3b' }), st('WARMTH + SHOWING OFF', 11, { px: 58, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'bird', y: 720, s: 1.2, tail: true, col: '#2a3a5a', flap: 4 }, { t: 'bird', y: 820, s: 0.9, x: 520, col: '#2a3a5a', flap: 4 }, st('MICRORAPTOR', 0, { px: 64 }), st('FOUR WINGS', 3, { y: 470, px: 60, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'bird', fly: true, y: 700, s: 1.0, tail: true, col: '#6a5a3a', speed: 160 }, { t: 'bird', at: 11, fly: true, y: 500, s: 0.7, col: '#5a7aa0', speed: 220 }, st('LIGHT ENOUGH TO FLY', 8, { px: 60 })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'pterosaur', y: 520, s: 1.3 }, { t: 'pterosaur', y: 850, s: 0.8, flip: true }, st('PTEROSAURS', 7, { until: 13 }), st('NOT DINOSAURS', 13, { col: '#ff3b3b' })] },
  { els: [SKY, { t: 'flowers', at: 15, n: 20 }, st('130 MILLION YEARS AGO', 7, { px: 58, until: 15 }), st('THE FIRST FLOWERS', 15, { col: '#ff7a9a' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'flowers', n: 24 }, st('FLOWERS + INSECTS', 0, { px: 64 }), st('COLOUR SPREADS', 7, { y: 470, px: 60, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'bird', fly: true, y: 500, s: 0.8, speed: 180 }, { t: 'bird', fly: true, y: 760, s: 1.0, flip: true, col: '#c84a3a', speed: 140 }, { t: 'counter', v: 10000, at: 5, y: 330, px: 110, suffix: '+', dur: 0.8 }, st('LIVING DINOSAURS', 10, { y: 1250, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sauropod', s: 0.9, x: 540 }, st('TIME RUNNING OUT', 5, { col: '#ff3b3b' })], red: 0.3 },
  { els: [{ t: 'bg' }, { t: 'asteroid', r: 160, col: '#5a4a3a' }, st('EPISODE 4', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE DAY THE ASTEROID HIT', y: 1260, px: 56, col: '#ffc43d' }] },
];
export const CLK = ['NOW', 'NOW', 'THE STORY OF US', 'AD 1861', 'AD 1861', 'AD 1861', '150 MILLION YRS AGO', 'NOW', 'AD 1990s →', '125 MILLION YRS AGO', '125 MILLION YRS AGO', 'JURASSIC → CRETACEOUS', '150 MILLION YRS AGO', '130 MILLION YRS AGO', 'CRETACEOUS', 'NOW', '66 MILLION YRS AGO', 'COMING NEXT'];
