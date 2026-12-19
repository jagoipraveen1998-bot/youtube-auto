const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const FR = { t: 'bg', k: 'fire' }, DS = { t: 'bg', k: 'dusk' };
export const V = [
  { els: [DS, { t: 'palace', s: 0.9, until: 12 }, { t: 'palace', s: 0.9, burn: true, at: 12 }, st('1200 BC', 1, { px: 80, until: 12 }), st('KINGDOMS FALL', 12, { col: '#ff3b3b' })], red: 0.2 },
  { els: [FR, { t: 'palace', s: 0.9, burn: true }, st('EPISODE 28', 0, { col: '#ff3b3b' }), st('WHEN CIVILIZATION COLLAPSED', 2, { y: 470, px: 52 })], red: 0.3 },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[540, 900, 'EGYPT', 0], [600, 520, 'HITTITES', 0.4], [820, 700, 'BABYLON', 0.8], [320, 600, 'GREECE', 1.2], [460, 740, 'CYPRUS', 1.6], [700, 820, 'CANAAN', 2.0]] }, st('A CONNECTED WORLD', 3, { y: 1260, col: '#ffc43d' })] },
  { els: [DS, { t: 'palace', s: 0.9 }, st('THEN…', 0, { px: 100, col: '#ff3b3b' })], red: 0.3 },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1100, col: '#c8a060' }, { t: 'heat' }, { t: 'sun', x: 820, y: 360, r: 110 }, st('DROUGHT', 2, { x: 380, until: 6 }), st('“SEND GRAIN”', 8, { x: 380, col: '#ff9f43' })], red: 0.2 },
  { els: [DS, { t: 'palace', s: 0.85 }, st('EARTHQUAKES', 0, { until: 3 }), st('REBELLIONS', 3, { col: '#ff9f43' })], shake: [0, 1.5] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 1150 }, { t: 'ship', sail: true, s: 0.8, sailcol: '#c8c0a8' }, { t: 'ship', sail: true, s: 0.6, y: 1100, flip: true, sailcol: '#c8c0a8' }, st('THE SEA PEOPLES', 11, { col: '#ff3b3b' })] },
  { els: [FR, { t: 'palace', s: 0.85, burn: true }, st('UGARIT DESTROYED', 5, { px: 64, until: 13 }), st('“ENEMY SHIPS”', 13, { col: '#ff9f43' })], red: 0.3 },
  { els: [FR, { t: 'palace', s: 0.9, burn: true }, st('HITTITES GONE', 2, { px: 64, until: 5 }), st('MYCENAE BURNS', 5, { px: 64, col: '#ff3b3b' })], red: 0.4 },
  { els: [{ t: 'bg', k: 'sky' }, { t: 'sand', y: 1240 }, { t: 'pyramid', s: 0.9 }, st('EGYPT SURVIVED', 0, { until: 4, col: '#3ddc84' }), st('RAMESSES III · 1177 BC', 4, { px: 54 })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'sand', y: 1240 }, { t: 'pyramid', s: 0.9 }, { t: 'shade', a: 0.4, at: 2 }, st('BADLY WEAKENED', 2, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'palace', s: 0.8 }, st('WHY?', 0, { px: 100, until: 4 }), st('HISTORIAN ERIC CLINE', 4, { px: 56, until: 16 }), st('A PERFECT STORM', 16, { col: '#ff3b3b' })], red: 0.2 },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[200, 600, '', 0], [400, 700, '', 0.3], [600, 580, '', 0.6], [800, 760, '', 0.9], [700, 1000, '', 1.2]] }, st('LIKE DOMINOES', 16, { y: 1250, col: '#ff3b3b' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'tablet', s: 0.7 }, { t: 'xmark', at: 3, s: 1.2 }, st('WRITING FORGOTTEN', 2, { col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ingot', s: 0.6, x: 300, y: 900 }, { t: 'tablet', s: 0.4, x: 760, y: 900 }, st('IRON', 8, { y: 330, px: 70, until: 9 }), st('THE ALPHABET', 10, { y: 330, px: 64, col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'ocean', r: 270 }, st('STRONG BUT FRAGILE', 7, { px: 60, col: '#ff9f43' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'tablet', s: 0.9, pics: true }, st('EPISODE 29', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE ALPHABET', y: 1250, px: 72, col: '#ffc43d' }] },
];
export const CLK = ['1200 BC', 'THE STORY OF US', '1300 BC', '1200 BC', '1200 BC', '1200 BC', '1190 BC', '1185 BC', '1180 BC', '1177 BC', '1150 BC', 'NOW', '1200–1150 BC', '1100–800 BC', '1000 BC', 'NOW', 'COMING NEXT'];
