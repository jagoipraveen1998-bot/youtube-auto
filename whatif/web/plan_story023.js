const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const LD = { t: 'bg', k: 'land' }, G = { t: 'sand', y: 1240, col: '#b8a070' };
export const V = [
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'wheel', s: 1 }, st('NOT FOR CARTS', 12, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'wheel', spoked: true }, st('EPISODE 23', 0, { col: '#ff3b3b' }), st('THE WHEEL', 2, { y: 1230, px: 80 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'potwheel' }, st("POTTER'S WHEEL", 4, { col: '#ffc43d' })] },
  { els: [LD, G, { t: 'cart', s: 0.9 }, st('HARDER THAN IT SOUNDS', 6, { px: 58 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'wheel', r: 220, spin: 0.2 }, st('ROUND WHEEL', 3, { y: 330, px: 56, until: 6 }), st('SMOOTH AXLE', 6, { y: 330, px: 56, until: 10 }), st('PERFECT FIT', 10, { y: 330, px: 60, col: '#3ddc84' })], shake: [21, 0.3] },
  { els: [LD, G, { t: 'cart', s: 0.9, move: true }, st('5,500 YEARS AGO', 3, { px: 62 })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'sea', y: 1180 }, st('SLOVENIA', 11, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'wheel', r: 260, spin: 0.15 }, st('5,100+ YEARS OLD', 1, { col: '#ffc43d' }), st('STILL ON ITS AXLE', 10, { y: 1250, px: 56, col: '#3ddc84' })] },
  { els: [LD, G, { t: 'cart', s: 0.85, move: true }, st('SOLID · HEAVY · SLOW', 4, { px: 58 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'wheel', spoked: true, r: 260, spin: 1.4 }, st('SPOKES', 5, { px: 100, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1240, col: '#a8904a' }, { t: 'cart', chariot: true, s: 0.85, move: true }, st('CHARIOTS', 7, { px: 90, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'cart', chariot: true, s: 0.9, move: true }, st('FAST AND FAR', 8, { col: '#ffc43d' })], red: 0.2 },
  { els: [LD, G, { t: 'cart', s: 0.8, move: true }, st('ROADS FOLLOWED', 9, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1240, col: '#8a8a6a' }, { t: 'deer', x: 540, y: 1240, s: 0.8 }, st('THE INCA', 5, { until: 9 }), st('LLAMAS + FEET', 15, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'wheel', spoked: true, r: 220, spin: 2 }, st('CARS · CLOCKS · TURBINES', 4, { px: 52 })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'wheel', r: 220 }, st('A ROUND PIECE OF WOOD', 3, { px: 56, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1240 }, { t: 'pyramid', s: 1.0 }, st('EPISODE 24', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'EGYPT & THE PYRAMIDS', y: 560, px: 62, col: '#ffc43d' }] },
];
export const CLK = ['3500 BC', 'THE STORY OF US', '4000 BC', '3500 BC', '3500 BC', '3500 BC', '3150 BC', '3150 BC', '3000 BC', '2000 BC', '2000 BC', '1500 BC', 'BRONZE AGE', 'AD 1400s', 'NOW', 'NOW', 'COMING NEXT'];
