const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const LB = { t: 'bg', k: 'lab' }, DW = { t: 'bg', k: 'dawn' };
export const V = [
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'oracle', s: 0.9, crack: true, at: 11 }, st('CRACKING BONES', 11, { col: '#ff9f43' })] },
  { els: [DW, { t: 'ding', s: 1.0 }, st('EPISODE 27', 0, { col: '#ff3b3b' }), st('EARLY CHINA', 2, { y: 470, px: 76 })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[540, 560, 'YELLOW RIVER', 0], [600, 900, 'YANGTZE', 1.0]] }, st('TWO GREAT RIVERS', 4, { y: 1250, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'wheat', n: 30, green: true }, st('MILLET', 3, { x: 300, px: 64, until: 8 }), st('RICE', 8, { x: 780, px: 64, col: '#3ddc84' })] },
  { els: [DW, { t: 'ziggurat', s: 0.6 }, st('THE SHANG', 9, { px: 90, col: '#ffc43d' }), st('~1600 BC', 1, { y: 470, px: 56 })] },
  { els: [DW, { t: 'hominin', kind: 'sapiens', s: 1.2 }, st('KINGS · GENERALS · PRIESTS', 3, { px: 50 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'oracle', s: 0.8 }, st('GOOD HARVEST?', 8, { y: 330, px: 60, until: 13 }), st('WIN THE BATTLE?', 13, { y: 330, px: 60, col: '#ff9f43' })] },
  { els: [FR_(), { t: 'oracle', s: 0.95, crack: true, at: 10 }, st('TURTLE SHELLS + BONES', 4, { px: 54, until: 10 }), st('HOT METAL', 13, { col: '#ff9f43' })] },
  { els: [LB, { t: 'oracle', s: 1.0, crack: true }, st('ORACLE BONES', 9, { px: 80, col: '#ffc43d' })] },
  { els: [LB, { t: 'oracle', s: 0.95 }, st('OLDEST CHINESE WRITING', 3, { px: 56, until: 10 }), st('STILL USED TODAY', 15, { px: 60, col: '#3ddc84' })] },
  { els: [LB, { t: 'oracle', s: 0.8, x: 330 }, st('3,000+ YEARS', 3, { x: 760, y: 700, px: 62, col: '#ffc43d' })] },
  { els: [DW, { t: 'ding', s: 1.1 }, st('MASTER BRONZE CASTERS', 3, { px: 56 })] },
  { els: [{ t: 'bg', k: 'green' }, { t: 'egg', s: 0.6, x: 360, y: 900 }, { t: 'egg', s: 0.5, x: 700, y: 950 }, st('SILK', 3, { px: 100, until: 9 }), st('A GUARDED SECRET', 18, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'palace', s: 0.8, burn: true, at: 5 }, st('THE ZHOU TAKE OVER', 8, { px: 60 })], red: 0.3 },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'sun', y: 400, r: 120 }, { t: 'hominin', kind: 'sapiens', s: 1.1 }, st('MANDATE OF HEAVEN', 3, { px: 62, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'palace', s: 0.9 }, st('ABOUT TO COLLAPSE', 11, { col: '#ff3b3b' })], red: 0.2 },
  { els: [{ t: 'bg', k: 'fire' }, { t: 'palace', s: 0.9, burn: true }, st('EPISODE 28', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'WHEN CIVILIZATION COLLAPSED', y: 560, px: 52, col: '#ffc43d' }], red: 0.3 },
];
function FR_() { return { t: 'bg', k: 'fire' }; }
export const CLK = ['1200 BC', 'THE STORY OF US', 'ANCIENT CHINA', '7000 BC', '1600 BC', '1600–1046 BC', '1250 BC', '1250 BC', '1250 BC', '1250 BC', '1250 BC → NOW', '1300 BC', 'ANCIENT CHINA', '1046 BC', '1046 BC', '1200 BC', 'COMING NEXT'];
