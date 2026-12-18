const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow' }, { t: 'human', at: 4, x: 540, y: 1280, h: 420, col: '#8a6a4a' }, st('ASIA → AMERICA', 6, { col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 760, until: 8 }, { t: 'sea', at: 8, y: 1160 }, { t: 'counter', v: 120, at: 4, y: 330, px: 130, suffix: ' M LOWER', dur: 0.8 }] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'globeice', r: 270, f: 0.5 }, st('EPISODE 6', 0, { col: '#ff3b3b' }), st('THE ICE AGES', 2, { y: 1200, col: '#1d4f8a' })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'trees', n: 7, y: 1240 }, { t: 'heat' }, st('A HOTHOUSE', 4, { until: 8, col: '#ff9f43' }), st('FORESTS AT THE POLE', 8, { px: 60, col: '#3ddc84' })], red: 0.15 },
  { els: [{ t: 'bg' }, { t: 'ocean', r: 280 }, { t: 'thermo', at: 4, x: 900, y: 760 }, st('COOLING', 4, { col: '#62c2ff' })] },
  { els: [{ t: 'bg' }, { t: 'globeice', r: 280, f: 0.05 }, { t: 'ringv', at: 10, f: 1, r: 330, col: '#62c2ff' }, st('34 MILLION YEARS AGO', 0, { px: 60, until: 5 }), st('ANTARCTICA CUT OFF', 5, { px: 60, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'icesheet', h: 700, dur: 3 }, { t: 'snow' }, st('NEVER FULLY MELTED', 5, { y: 1150, col: '#1d4f8a' })] },
  { els: [{ t: 'bg' }, { t: 'globeice', r: 280, f: 0.4 }, st('3 MILLION YEARS AGO', 0, { px: 60, until: 5 }), st('THE NORTH FREEZES', 5, { col: '#62c2ff' })] },
  { els: [{ t: 'bg' }, { t: 'globeice', r: 260, f: 0.55, until: 13 }, { t: 'ocean', at: 13, r: 260 }, st('ICE AGE', 9, { x: 300, y: 1150, px: 60, col: '#62c2ff' }), st('WARM', 15, { x: 780, y: 1150, px: 60, col: '#ff9f43' })] },
  { els: [{ t: 'bg' }, { t: 'sun', x: 540, y: 760, r: 90 }, { t: 'ringv', f: 1, r: 330, col: '#cfe6ff' }, { t: 'planet', x: 870, y: 760, r: 40, col: '#2f6fd0', hi: '#cfe8ff' }, st('ORBIT WOBBLES', 5, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'icesheet', h: 900, dur: 3 }, { t: 'counter', v: 3, at: 16, y: 1150, px: 150, suffix: ' KM THICK', col: '#1d4f8a', dur: 0.6 }, st('20,000 YEARS AGO', 8, { y: 330 })] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 760, until: 9 }, { t: 'sea', at: 9, y: 1160 }, st('OCEANS DROP', 9, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'sea', y: 1180 }, st('BRITAIN + EUROPE', 0, { y: 400, px: 58, until: 5 }), st('INDONESIA + ASIA', 5, { y: 400, px: 58, until: 12 }), st('SIBERIA + ALASKA', 12, { y: 400, px: 58, col: '#1d4f8a' }), { t: 'human', at: 13, x: 540, y: 1250, h: 360, col: '#8a6a4a' }] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'thermo', x: 540, y: 820 }, { t: 'counter', v: 6, at: 5, y: 330, px: 130, prefix: '−', suffix: '°C', col: '#1d4f8a', dur: 0.5 }] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow', n: 120 }, { t: 'mammoth', at: 6, s: 0.8, walk: true }, st('DRY · DUSTY · WINDY', 0, { px: 58, col: '#1d4f8a', until: 6 }), st('GIANTS THRIVE', 8, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'mammoth', x: 300, s: 0.6 }, { t: 'mammoth', at: 2, x: 780, s: 0.45, col: '#5a4a3a' }, st('MAMMOTHS · RHINOS', 0, { px: 58, until: 4 }), st('CAVE BEARS', 4, { px: 70 })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'snow' }, { t: 'mammoth', x: 760, s: 0.5 }, { t: 'human', at: 4, x: 300, y: 1260, h: 460, col: '#8a6a4a' }, st('A NEW KIND OF APE', 5, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'ice' }, { t: 'mammoth', s: 0.9, walk: true }, { t: 'snow' }, st('EPISODE 7', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'GIANTS OF THE ICE AGE', y: 540, px: 56, col: '#1d4f8a', stroke: 0 }] },
];
export const CLK = ['20,000 YRS AGO', '20,000 YRS AGO', 'THE STORY OF US', '50 MILLION YRS AGO', '50 → 34 MILLION YRS', '34 MILLION YRS AGO', '34 MILLION YRS AGO', '3 MILLION YRS AGO', 'LAST 2.6 MILLION YRS', 'LAST 2.6 MILLION YRS', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', '20,000 YRS AGO', 'ICE AGE', 'ICE AGE', 'ICE AGE', 'COMING NEXT'];
