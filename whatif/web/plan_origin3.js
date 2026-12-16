const B = { t: 'bg' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const E = (o = {}) => ({ t: 'earthfire', r: 260, ...o });
export const V = [
  { els: [B, E({ x: 470, y: 820 }), { t: 'theia', at: 5, hitAt: 9, x: 470, y: 820 }, st('BORN IN FIRE', 0, { until: 5, col: '#ff9f43' })], shake: [9, 0.7] },
  { els: [B, E({ r: 220 }), { t: 'debris', r: 380, dur: 2.5 }, st('THE MOON', 4)] },
  { els: [B, { t: 'calendar', m: 'SEP', d: 2 }, st('4.54 BILLION YEARS AGO', 4, { y: 1230 })] },
  { els: [B, { t: 'sun', x: 120, y: 300, r: 80 }, { t: 'rocks', dur: 5 }, st('SMASH. GROW. SMASH.', 6, { y: 1230, col: '#ff9f43' })] },
  { els: [B, { t: 'rocks', dur: 2.5, until: 10 }, E({ at: 10 }), st('EARTH', 12, { px: 90 })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'volcano', y: 1250 }, st('MAGMA OCEAN', 6, { until: 13 }), st('POISON AIR', 13, { col: '#3ddc84' }), { t: 'xmark', at: 16, y: 650, s: 0.8 }], red: 0.4 },
  { els: [B, { t: 'core', r: 300, at: 0 }, st('IRON SINKS', 1, { until: 9 }), st('ROCK FLOATS', 9, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, st('DISASTER', 1, { px: 120, y: 760, col: '#ff3b3b' })], red: 0.7, shake: [1, 0.5] },
  { els: [B, E({ x: 470, y: 820 }), { t: 'theia', at: 0, hitAt: 9, x: 470, y: 820 }, st('THEIA · SIZE OF MARS', 7, { px: 60, y: 1240 })], shake: [9, 0.8] },
  { els: [B, E({ y: 820 }), { t: 'boom', x: 680, y: 660 }, { t: 'debris', at: 5, r: 430, dur: 30, y: 820 }, st('BLASTED INTO SPACE', 9, { col: '#ff9f43' })], shake: [0, 0.4] },
  { els: [B, E({ r: 200 }), { t: 'debris', r: 400, dur: 3.2 }, st('IN JUST HOURS?', 17, { y: 1240 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'moon', r: 220, y: 700, until: 15 }, { t: 'asteroid', at: 4, x: 830, y: 1080, r: 80, col: '#8a8f99', until: 15 }, st('MOON ROCKS', 3, { until: 15 }), E({ at: 15, r: 220, y: 700 }), st('ONCE A MAGMA OCEAN', 15, { col: '#ff9f43' })] },
  { els: [B, E({ y: 920, r: 300 }), { t: 'rain', n: 14, y: 700 }, st('BOMBARDED', 0, { col: '#ff3b3b' })], shake: [3, 0.3] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'volcano', y: 1250 }, { t: 'steam', at: 8 }, st('A CRUST FORMS', 4, { until: 11 }), st('STEAM FILLS THE SKY', 11, { col: '#cfe6ff' })] },
  { els: [B, { t: 'crystal', s: 1.1 }, { t: 'text', s: 'ZIRCON · AUSTRALIA', at: 11, y: 1120, px: 50, col: '#d9b8ff' }, st('4.4 BILLION YEARS OLD', 14)] },
  { els: [B, { t: 'crystal', x: 340, s: 0.8 }, { t: 'drop', at: 11, x: 760, s: 1.0 }, st('LIQUID WATER', 11, { col: '#62c2ff' })] },
  { els: [B, { t: 'ocean', r: 280 }, st('WHERE FROM?', 2, { px: 90 })], cam: { z0: 1.0, z1: 1.2 } },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'drop', s: 1.6 }, st('PART 4', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'WHERE EARTH’S WATER CAME FROM', y: 1240, px: 52, col: '#62c2ff' }] },
];
export const CLK = ['SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'SEPT 2', 'DEC 31 · NOW', 'SEPT 2–5', 'SEPT 2–5', 'SEPT 5', 'SEPT 5', 'SEPT 5', 'COMING NEXT'];
