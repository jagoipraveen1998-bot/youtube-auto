const B = { t: 'bg' }, O = { t: 'bg', k: 'ocean' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [{ t: 'bg', k: 'sky' }, { t: 'o2', n: 20 }, { t: 'human', y: 1280, h: 460, until: 8 }, { t: 'cyano', at: 8 }, st('NEARLY WIPED OUT LIFE', 12, { px: 60, col: '#ff3b3b' })] },
  { els: [O, { t: 'cyano' }, st('HERE’S HOW', 0, { px: 90 })], cam: { z0: 1.15, z1: 1.0 } },
  { els: [O, { t: 'sun', y: 230, r: 100 }, { t: 'cyano', at: 0 }, st('SUN + WATER + CO₂', 4, { y: 1230, px: 60, until: 12 }), { t: 'o2', at: 14, n: 22 }, st('WASTE: OXYGEN', 14, { y: 1230, col: '#62c2ff' })] },
  { els: [O, { t: 'o2', n: 16 }, { t: 'asteroid', x: 540, y: 1100, r: 160, col: '#8a3a1a' }, st('SOAKED UP BY IRON', 9, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'o2', n: 40 }, st('2.4 BILLION YEARS AGO', 2, { until: 12 }), st('OXYGEN FLOODS THE AIR', 12, { px: 62, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'o2', n: 30, until: 7 }, st('THE GREAT OXIDATION EVENT', 4, { px: 54, until: 7 }), { t: 'calendar', m: 'OCT', d: 29, at: 7 }] },
  { els: [O, { t: 'cells', max: 24, dur: 0.1, col: 'rgba(180,120,120,0.5)' }, { t: 'shade', at: 5, a: 0.45 }, st('OXYGEN = POISON', 5, { col: '#ff3b3b' }), st('FIRST MASS EXTINCTION', 12, { y: 1240, px: 58, col: '#ff3b3b' })], red: 0.5 },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snowball', r: 300, at: 4 }, st('SNOWBALL EARTH', 16, { col: '#62c2ff' })] },
  { els: [B, { t: 'ozone', at: 0, y: 980 }, st('A SHIELD', 3, { until: 11 }), st('OZONE', 11, { col: '#62c2ff', px: 90 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sea', y: 1150 }, st('SAFE ON LAND', 2, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sprouts', y: 1180, until: 18 }, st('FIRST LAND PLANTS', 8, { until: 18 }), { t: 'calendar', m: 'DEC', d: 19, at: 18 }] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'trees', y: 1220, n: 5 }, st('ROCK → SOIL', 4, { until: 9, col: '#ff9f43' }), st('REACH FOR LIGHT', 9, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'trees', y: 1220, n: 7 }, st('THE FIRST FORESTS', 9), st('385 MILLION YEARS AGO', 5, { y: 230, px: 52, col: '#cfe8ff' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'ringv', f: 0.21, s: '21%', col: '#62c2ff' }, st('OXYGEN', 7, { y: 1150 }), st('MADE BY LIFE', 12, { y: 1300, px: 56, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'trees', y: 1220, n: 6 }, { t: 'o2', n: 26 }, st('EVERY SECOND', 7, { col: '#ffc43d' })] },
  { els: [O, { t: 'o2', n: 12 }, { t: 'creatures', at: 14, n: 8 }, st('ANIMALS', 16, { y: 1260, px: 80, col: '#ff9f43' })] },
  { els: [O, { t: 'fish', s: 1.8 }, st('PART 7', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW EVOLUTION MADE US', y: 1240, px: 60, col: '#ffc43d' }] },
];
export const CLK = ['DEC 31 · NOW', 'OCT 29', 'SEPT 29', 'SEPT 29 → OCT', 'OCT 29', 'OCT 29', 'OCT 29', 'OCT 29', 'OCT → DEC', 'DEC 19', 'DEC 19', 'DEC 20', 'DEC 21', 'DEC 31 · NOW', 'DEC 31 · NOW', 'DEC', 'COMING NEXT'];
