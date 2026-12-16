const B = { t: 'bg' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [B, { t: 'ringv', f: 0.998, s: '99.8%', until: 11, col: '#ffc43d' }, { t: 'sun', at: 11, r: 200 }, st('ONE OBJECT', 11)] },
  { els: [B, { t: 'sun', r: 200, until: 3 }, { t: 'cloud', at: 3, collapse: true, dur: 5 }, st('A COLLAPSING CLOUD', 6, { col: '#b07ae0' })] },
  { els: [B, { t: 'calendar', m: 'SEP', d: 1, until: 9 }, { t: 'galaxy', at: 9, r: 320 }, st('9+ BILLION YEARS OLD', 11)] },
  { els: [B, { t: 'galaxy', r: 340, until: 5 }, { t: 'cloud', at: 5, r: 400 }, st('COLD. WISPY.', 9, { col: '#b07ae0' })], cam: { z0: 1.0, z1: 1.2 } },
  { els: [B, { t: 'cloud', r: 420 }, { t: 'atoms', at: 1, until: 8, labels: ['H', 'He'] }, st('+ A LITTLE STARDUST', 7, { until: 12 }), { t: 'boom', at: 12 }, st('FROM OLDER STARS', 13, { col: '#ff9f43' })] },
  { els: [B, { t: 'cloud', r: 400 }, { t: 'boom', at: 11, x: 900, y: 420 }, st('A SHOCKWAVE?', 12, { y: 1220, col: '#ff3b3b' })], shake: [11, 0.6] },
  { els: [B, st('GRAVITY', 0, { col: '#b07ae0' }), { t: 'cloud', at: 3, collapse: true, dur: 4, r: 460 }, st('SPINS FASTER', 13, { y: 1220, col: '#62c2ff' })] },
  { els: [B, { t: 'disk', r: 440 }, st('A SPINNING DISK', 4, { until: 12 }), st('CENTER TAKES 99.8%', 12, { col: '#ffc43d' })] },
  { els: [B, { t: 'disk', r: 420, until: 15 }, { t: 'sun', at: 15, r: 170 }, st('4.6 BILLION YEARS AGO', 17)], shake: [15, 0.6] },
  { els: [B, { t: 'disk', r: 460 }, { t: 'sun', r: 110 }, st('THE LEFTOVERS', 3)] },
  { els: [B, { t: 'rocks', dur: 5 }, st('DUST → PEBBLES', 0, { px: 60, until: 7 }), st('→ MOUNTAINS', 7, { px: 66, col: '#ff9f43' })] },
  { els: [B, { t: 'sun', x: 60, r: 220 }, st('TOO HOT FOR ICE', 4, { until: 15, x: 600 }), st('ROCK + METAL', 15, { x: 600, col: '#ff9f43' }), { t: 'planets', at: 22, list: [{ x: 380, y: 760, r: 48, col: '#9a8a7a', hi: '#e0d6c8', label: 'MERCURY', lpx: 34 }, { x: 545, y: 760, r: 70, col: '#c99a4a', hi: '#f3dca0', label: 'VENUS', lpx: 34 }, { x: 730, y: 760, r: 74, col: '#2f6fd0', hi: '#cfe8ff', label: 'EARTH', lpx: 34 }, { x: 920, y: 760, r: 58, col: '#b5400e', hi: '#f0a070', label: 'MARS', lpx: 34 }] }] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'stars', n: 120 }, st('COLD ENOUGH FOR ICE', 3, { until: 12, col: '#62c2ff' }), st('THE GIANTS', 12), { t: 'planets', at: 16, list: [{ x: 280, y: 640, r: 140, col: '#b07a4a', hi: '#f3dcc0', label: 'JUPITER', lpx: 38 }, { x: 760, y: 640, r: 100, col: '#c9a86a', hi: '#f8ecc8', ring: true, label: 'SATURN', lpx: 38 }, { x: 330, y: 1060, r: 78, col: '#5fb8c8', hi: '#d8f6fa', label: 'URANUS', lpx: 38 }, { x: 760, y: 1060, r: 76, col: '#2f4fc0', hi: '#a8c0ff', label: 'NEPTUNE', lpx: 38 }] }] },
  { els: [B, { t: 'fog', instant: true, until: 4 }, { t: 'fog', clear: true, at: 4 }, { t: 'sun', r: 140 }, st('WHAT FORMED, STAYED', 12, { y: 1220 })] },
  { els: [B, { t: 'sun', r: 90 }, { t: 'belt', r: 380 }, { t: 'asteroid', at: 3, x: 830, y: 420, r: 90 }, st('LEFTOVER BUILDING MATERIAL', 9, { px: 56, y: 1240 })] },
  { els: [B, { t: 'sun', r: 170 }, { t: 'ringv', at: 5, f: 0.5, r: 290, col: '#ffc43d' }, st('HALFWAY', 5, { y: 250 }), st('BILLIONS MORE YEARS', 12, { y: 1220, col: '#3ddc84' })] },
  { els: [B, { t: 'rocks', dur: 4 }, st('SOMETHING SPECIAL', 7, { col: '#3ddc84' })], cam: { z0: 1.0, z1: 1.25 } },
  { els: [B, { t: 'earthfire', r: 250 }, st('PART 3', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW EARTH WAS MADE', y: 1240, px: 64, col: '#ffc43d' }] },
];
export const CLK = ['DEC 31 · NOW', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1', 'SEPT 1–2', 'SEPT 1–2', 'SEPT 1–2', 'SEPT 2', 'DEC 31 · NOW', 'DEC 31 · NOW', 'SEPT 2', 'COMING NEXT'];
