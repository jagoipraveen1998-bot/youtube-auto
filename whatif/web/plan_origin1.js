const B = { t: 'bg' }, BK = { t: 'bg', k: 'black' };
const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
export const V = [
  { els: [B, { t: 'galaxy', until: 5 }, { t: 'shade', at: 5, a: 0.7 }, { t: 'star', at: 5, r: 14, col: 'rgba(255,255,255,0.8)' }, st('SMALLER THAN AN ATOM', 5)] },
  { els: [BK, { t: 'counter', v: 200000000, at: 7, y: 620, px: 96, suffix: '', dur: 1.2 }, { t: 'text', s: 'YEARS OF DARKNESS', at: 9, y: 730, px: 56, col: '#9fb0cc' }, { t: 'star', at: 15, y: 1050, r: 60 }] },
  { els: [B, { t: 'galaxy', r: 360 }, st('HOW GALAXIES WERE BORN', 0, { px: 66 })], cam: { z0: 1.12, z1: 1.0 } },
  { els: [B, st('13.8 BILLION YEARS', 2, { until: 9 }), st('= ONE YEAR', 9, { col: '#62c2ff' }), { t: 'calendar', m: 'DEC', d: 31, at: 13, until: 22 }, { t: 'calendar', m: 'JAN', d: 1, at: 22 }] },
  { els: [BK, { t: 'bang', at: 3 }, { t: 'expand', at: 7 }, st('THE BIG BANG', 4, { px: 90, col: '#fff' })], shake: [3, 0.8], noflash: true },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'thermo', at: 0, y: 820 }, { t: 'counter', v: 10000000000, at: 6, y: 330, px: 88, suffix: '°', col: '#ffc43d', dur: 1.0 }, st('TOO HOT', 10, { y: 1250, col: '#ff3b3b' })], red: 0.4 },
  { els: [B, st('5 MINUTES IN', 0), { t: 'atoms', at: 7, labels: ['H', 'He'] }, st('THAT’S ALL THERE IS', 12, { y: 1200, px: 56, col: '#62c2ff' })] },
  { els: [B, { t: 'fog', instant: true, until: 18 }, { t: 'fog', clear: true, at: 18 }, { t: 'counter', v: 380000, at: 5, y: 330, px: 96, suffix: ' YEARS', until: 18, dur: 1.0 }, st('LIGHT RUNS FREE', 21, { col: '#fff' })] },
  { els: [BK, { t: 'cloud', r: 420, at: 0 }, { t: 'shade', a: 0.6, instant: true }, { t: 'counter', v: 200000000, at: 9, y: 760, px: 90, col: '#9fb0cc', suffix: ' YRS', dur: 1.2 }, st('THE COSMIC DARK AGES', 17, { col: '#b07ae0' })], cam: { z0: 1.0, z1: 1.14 } },
  { els: [B, { t: 'clumps', at: 0, dur: 5 }, st('GRAVITY', 2, { col: '#b07ae0' })] },
  { els: [BK, { t: 'cloud', collapse: true, dur: 3, r: 420, until: 15 }, { t: 'star', at: 15, r: 90 }, st('THE FIRST STAR', 15, { col: '#fff' })], shake: [15, 0.5] },
  { els: [B, { t: 'star', until: 14, r: 80 }, { t: 'boom', at: 14, labels: ['C', 'O', 'Fe'] }, { t: 'shade', at: 22, a: 0.6 }, { t: 'human', at: 22, y: 1300, h: 520 }, st('IN YOU', 23, { y: 400 })], shake: [14, 0.5] },
  { els: [B, { t: 'galaxy', r: 200, x: 330, y: 620, h: 210 }, { t: 'galaxy', at: 2, r: 160, x: 760, y: 1000, h: 30 }, st('THE FIRST GALAXIES', 5)] },
  { els: [B, { t: 'telescope', until: 10, y: 760 }, { t: 'galaxy', at: 10, r: 120, h: 25, spin: 0.6, until: 33 }, st('MOST DISTANT GALAXY EVER SEEN', 11, { px: 54, until: 22 }), { t: 'counter', v: 280000000, at: 23, y: 330, px: 80, suffix: ' YRS', until: 33, dur: 1.2 }, { t: 'calendar', m: 'JAN', d: 8, at: 33 }] },
  { els: [B, { t: 'galaxy', r: 300, h: 25, spin: 0.5 }, st('BRIGHTER THAN EXPECTED', 2, { px: 64, until: 9 }), st('GREW UP FASTER', 9, { col: '#3ddc84' })], cam: { z0: 1.0, z1: 1.2 } },
  { els: [B, { t: 'galaxy', r: 360, until: 14 }, st('100–400 BILLION STARS', 7, { until: 14 }), { t: 'galaxies', at: 14, n: 70 }, st('ONE OF HUNDREDS OF BILLIONS', 18, { px: 58 })] },
  { els: [B, { t: 'galaxy', r: 300, until: 8 }, { t: 'star', r: 30, x: 640, y: 700, col: 'rgba(255,190,80,0.5)', core: '#ffd27a', until: 8 }, st('NOT BORN YET', 4, { until: 8 }), { t: 'calendar', m: 'SEP', d: 1, at: 8 }] },
  { els: [B, { t: 'sun', r: 170, y: 760 }, st('PART 2', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'HOW THE SUN WAS BORN', y: 1230, px: 64, col: '#ffc43d' }] },
];
export const CLK = ['DEC 31 · NOW', 'JAN 1 → JAN 6', 'JAN 1 → DEC 31', 'COSMIC CALENDAR', 'JAN 1 · 00:00:00', 'JAN 1 · 00:00:00', 'JAN 1 · 00:00:00', 'JAN 1 · 00:14', 'JAN 1 → JAN 6', 'JAN 6', 'JAN 6', 'JAN 6', 'JAN 7', 'JAN 8', 'JAN 8', 'DEC 31 · NOW', 'SEPT 1 ?', 'COMING NEXT'];
