const B = { t: 'bg' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [{ t: 'bg', k: 'deep' }, { t: 'drop', s: 1.5, until: 8 }, { t: 'stars', at: 8 }, { t: 'cloud', at: 8, r: 420 }, st('OLDER THAN THE SUN', 9, { col: '#b07ae0' })] },
  { els: [B, { t: 'ocean', r: 270 }, st('HOW?', 0, { px: 100, until: 8 }), st('STILL DEBATED', 8, { col: '#ff9f43' })] },
  { els: [B, { t: 'calendar', m: 'SEP', d: 6, until: 6 }, { t: 'earthfire', at: 6, r: 270 }, st('TOO HOT FOR OCEANS', 9, { col: '#ff3b3b' })], red: 0.3 },
  { els: [B, { t: 'sun', x: 120, r: 230 }, { t: 'earthfire', x: 640, r: 120 }, { t: 'steam', at: 7 }, st('BOILED AWAY', 12, { x: 640 })] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'stars', n: 100 }, { t: 'sun', x: 90, r: 200 }, { t: 'snowline', at: 9, x: 620 }, st('ICE SURVIVES', 17, { y: 1240, x: 820, px: 54, col: '#cfeaff' })] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'stars' }, { t: 'comet', dur: 3.5, x0: 1200, y0: 380, x1: 380, y1: 960 }, st('SUSPECT #1: COMETS', 0, { col: '#62c2ff' })] },
  { els: [B, { t: 'drop', y: 700, s: 1.2 }, st('A FINGERPRINT', 6, { until: 11 }), st('HEAVY HYDROGEN', 11, { col: '#62c2ff' }), { t: 'atoms', at: 11, y: 1080, labels: ['H', 'D'], gap: 300 }] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'comet', x0: 560, x1: 560, y0: 760, y1: 760, dur: 0.01, r: 70, until: 14 }, st('ROSETTA · 2014', 3, { until: 14 }), { t: 'bar2', at: 14, title: 'HEAVY HYDROGEN', la: 'COMET 67P', a: 1, lb: 'EARTH’S OCEANS', b: 0.3, ca: '#62c2ff', cb: '#3ddc84' }, { t: 'text', s: '3× MORE', at: 16, y: 1000, px: 64, col: '#62c2ff' }, { t: 'xmark', at: 25, y: 1180, s: 0.7 }] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'stars' }, { t: 'comet', dur: 5, x0: 1150, y0: 300, x1: 500, y1: 900 }, st('CASE CLOSED?', 0, { until: 4 }), st('DUST SKEWED IT', 10, { until: 19, col: '#ff9f43' }), st('CASE REOPENED', 19, { col: '#3ddc84' })] },
  { els: [B, { t: 'asteroid', water: true, r: 180 }, st('SUSPECT #2: ASTEROIDS', 0, { px: 62 }), st('WATER IN THE ROCK', 6, { y: 1230, px: 56, col: '#62c2ff', until: 12 }), { t: 'check', at: 14, x: 840, y: 1080 }] },
  { els: [B, { t: 'ocean', y: 960, r: 270 }, { t: 'rain', n: 10, y: 620 }, { t: 'comet', at: 9, dur: 2.2, x0: 1150, y0: 260, x1: 620, y1: 640, r: 30 }, st('A RAIN OF ROCKS', 3)] },
  { els: [B, st('IDEA #3', 0), { t: 'rocks', dur: 4, until: 15 }, { t: 'asteroid', at: 15, water: true, r: 170, col: '#6a5a4a' }, st('WATER FROM DAY ONE', 15, { y: 1230, px: 58, col: '#62c2ff' })] },
  { els: [B, st('IT CAME EARLY', 3, { until: 7 }), { t: 'crystal', at: 7, s: 1.0 }, st('4.4 BILLION YEARS', 9), { t: 'drop', at: 16, x: 830, y: 1020, s: 0.6 }] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'steam' }, { t: 'sea', at: 3, y: 1000, until: 6 }, { t: 'bg', at: 6 }, { t: 'ocean', at: 6, r: 290 }, st('A BLUE WORLD', 8, { col: '#62c2ff' })] },
  { els: [B, { t: 'ocean', r: 220, y: 690 }, st('WATER', 9, { x: 280, y: 1060, px: 54, col: '#62c2ff' }), st('ROCK', 10, { x: 800, y: 1060, px: 54, col: '#ff9f43' }), st('ENERGY', 11, { x: 280, y: 1210, px: 54, col: '#ffc43d' }), st('CHEMISTRY', 13, { x: 790, y: 1210, px: 54, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'cells', at: 6, max: 16, dur: 3 }, st('COPYING ITSELF', 8, { col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'deep' }, { t: 'cell1', s: 1.6 }, st('PART 5', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW LIFE BEGAN', y: 1240, px: 64, col: '#3ddc84' }] },
];
export const CLK = ['DEC 31 · NOW', 'DEC 31 · NOW', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'DEC 31 · NOW', 'DEC 31 · NOW', 'DEC 31 · NOW', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'SEPT 6', 'COMING NEXT'];
