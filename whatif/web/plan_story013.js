const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const SAV = { t: 'bg', k: 'dawn' }, GR = { t: 'sand', y: 1240, col: '#c8904a' };
export const V = [
  { els: [{ t: 'bg' }, { t: 'ocean', r: 280 }, { t: 'counter', v: 8, at: 5, y: 330, px: 130, suffix: ' BILLION', dur: 0.5, until: 13 }, st('ONE SPECIES', 9, { y: 1200, col: '#ffc43d' }), st('BORN IN AFRICA', 16, { y: 330 })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'sapiens', s: 1.2 }, st('EPISODE 13', 0, { col: '#ff3b3b' }), st('THE FIRST HOMO SAPIENS', 2, { y: 470, px: 56 })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 1.0, long: true }, st('2017 · JEBEL IRHOUD', 1, { px: 60 }), st('MOROCCO', 9, { y: 1230, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 1.0, long: true }, { t: 'counter', v: 300000, at: 2, y: 330, px: 110, suffix: ' YRS', dur: 0.8 }, st('OLDEST OF OUR SPECIES', 8, { y: 1230, px: 56, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'skull', s: 0.8, x: 330, long: true }, { t: 'skull', s: 0.8, x: 760, at: 7 }, st('FACES LIKE OURS', 1, { until: 7, col: '#3ddc84' }), st('LONGER SKULLS', 7, { col: '#ff9f43' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'sapiens', x: 300, s: 0.8 }, { t: 'hominin', kind: 'sapiens', x: 560, s: 0.7 }, { t: 'hominin', kind: 'sapiens', x: 800, s: 0.85 }, st('ONLY IN AFRICA', 7, { col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[380, 1000, 'AFRICA', 0], [620, 720, 'ASIA', 1.2]] }, st('60,000 YEARS AGO', 1, { px: 60, until: 11 }), st('MOST OF US DESCEND FROM THEM', 11, { px: 46, y: 1250, col: '#3ddc84' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'sand', y: 1240, col: '#c8a060' }, { t: 'hominin', kind: 'sapiens', x: 300, s: 0.8, walk: true }, { t: 'hominin', kind: 'sapiens', x: 560, s: 0.7, walk: true }, st('THEY SPREAD FAST', 1, { col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 1150 }, { t: 'boat', y: 1140, s: 1.2 }, st('AUSTRALIA', 9, { until: 11, px: 80 }), st('ACROSS OPEN SEA', 12, { col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'hominin', kind: 'neander', x: 280, s: 0.75 }, { t: 'hominin', kind: 'sapiens', x: 540, s: 0.8 }, { t: 'hominin', kind: 'erectus', x: 800, s: 0.75, flip: true }, st('NEANDERTHALS', 7, { x: 290, y: 450, px: 44 }), st('DENISOVANS', 16, { x: 790, y: 450, px: 44, col: '#b07ae0' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'dna', y: 380 }, st('DENISOVAN DNA TODAY', 7, { y: 1250, px: 58, col: '#b07ae0' })] },
  { els: [SAV, GR, { t: 'hominin', kind: 'sapiens', s: 1.2 }, st('WHY US?', 1, { px: 100 })] },
  { els: [{ t: 'bg', k: 'black' }, { t: 'stars' }, { t: 'campfire', y: 1240, s: 0.8 }, { t: 'hominin', kind: 'sapiens', x: 260, s: 0.65 }, { t: 'hominin', kind: 'sapiens', x: 820, s: 0.65, flip: true }, st('LANGUAGE', 4, { until: 6, col: '#ffc43d' }), st('BIG NETWORKS', 6, { col: '#62c2ff' })] },
  { els: [IC_(), { t: 'snow' }, { t: 'hominin', kind: 'sapiens', s: 1.1, hold: 'tool' }, st('CLOTHES · NEEDLES · TOOLS', 2, { px: 50 })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'hominin', kind: 'sapiens', s: 1.3 }, st('THE LAST HUMANS STANDING', 2, { px: 54, col: '#ffc43d' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'cavepaint', at: 11, items: [['pig', 540, 760, 1.1]] }, st('MAKING ART', 11, { col: '#ffc43d' })] },
  { els: [{ t: 'cave', lit: true }, { t: 'cavepaint', items: [['hand', 380, 700, 1.1], ['horse', 640, 950, 0.9]] }, st('EPISODE 14', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST ART', y: 1250, px: 72, col: '#ffc43d' }] },
];
function IC_() { return { t: 'bg', k: 'ice' }; }
export const CLK = ['NOW', 'THE STORY OF US', 'AD 2017', '300,000 YRS AGO', '300,000 YRS AGO', '300,000–60,000 YRS AGO', '60,000 YRS AGO', '60,000 YRS AGO', '50,000 YRS AGO', '50,000 YRS AGO', 'NOW', '50,000 YRS AGO', '50,000 YRS AGO', '40,000 YRS AGO', '30,000 YRS AGO', '51,000 YRS AGO', 'COMING NEXT'];
