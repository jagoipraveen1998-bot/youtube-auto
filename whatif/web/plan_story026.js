const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const LB = { t: 'bg', k: 'lab' }, FR = { t: 'bg', k: 'fire' };
export const V = [
  { els: [LB, { t: 'ingot', x: 320, s: 0.6 }, { t: 'ingot', x: 760, s: 0.5, bronze: true, at: 4 }, st('CHANGE THE WORLD', 13, { col: '#ffc43d' })] },
  { els: [LB, { t: 'ingot', bronze: true, s: 1.0 }, st('EPISODE 26', 0, { col: '#ff3b3b' }), st('THE BRONZE AGE', 2, { y: 1200, px: 72 })] },
  { els: [{ t: 'bg', k: 'land' }, { t: 'stonetool', s: 1.0 }, st('STONE TOOLS', 1, { col: '#9fb0cc' })] },
  { els: [FR, { t: 'campfire', y: 1240, s: 1.2 }, { t: 'ingot', at: 15, y: 700, s: 0.5 }, st('GREEN ROCKS + FIRE', 4, { px: 58, until: 15 }), st('COPPER', 15, { px: 90, col: '#ff9f43' })], red: 0.2 },
  { els: [LB, { t: 'ingot', s: 0.8 }, st('SHINY', 2, { until: 7 }), st('BUT TOO SOFT', 7, { col: '#ff3b3b' })] },
  { els: [FR, { t: 'ingot', x: 300, s: 0.45 }, { t: 'ingot', x: 780, s: 0.3, bronze: false, at: 9 }, { t: 'ingot', at: 15, y: 1050, s: 0.6, bronze: true }, st('COPPER + TIN = BRONZE', 9, { px: 58, col: '#ffc43d' })] },
  { els: [FR, { t: 'campfire', y: 1240, s: 0.9 }, { t: 'ingot', bronze: true, s: 0.7, y: 700 }, st('HARD · CAN BE CAST', 2, { px: 60 })], red: 0.2 },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'hominin', kind: 'sapiens', s: 1.1, hold: 'tool' }, st('AXES · SAWS · SWORDS', 4, { px: 56, until: 9 }), st('JEWELRY · STATUES', 10, { px: 58, col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[300, 600, 'TIN', 0], [800, 900, '', 1.0]] }, st('TIN IS RARE', 4, { y: 1200, col: '#ff3b3b' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[180, 560, '', 0], [400, 760, '', 0.4], [620, 600, '', 0.8], [860, 820, '', 1.2], [700, 1050, '', 1.6]] }, st('THE FIRST TRADE NETWORKS', 4, { y: 1260, px: 52, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'ocean' }, { t: 'sea', y: 1150 }, { t: 'ship', sail: true, s: 1.0 }, st('ACROSS THE MEDITERRANEAN', 9, { px: 52, col: '#62c2ff' })] },
  { els: [{ t: 'bg', k: 'lab' }, { t: 'tablet', s: 0.8 }, st('LETTERS · GIFTS · MARRIAGES', 1, { px: 48, col: '#ffc43d' })] },
  { els: [{ t: 'bg' }, { t: 'ocean', r: 280 }, st('THE FIRST CONNECTED WORLD', 2, { px: 52, col: '#3ddc84' })] },
  { els: [{ t: 'bg' }, { t: 'mapdots', pts: [[540, 900, 'EGYPT', 0], [600, 520, 'HITTITES', 0.4], [820, 700, 'BABYLON', 0.8], [320, 600, 'MYCENAE', 1.2], [380, 760, 'CRETE', 1.6]] }, st('ALL TRADING', 14, { y: 1250, col: '#ffc43d' })] },
  { els: [{ t: 'bg', k: 'dusk' }, { t: 'palace', s: 0.9 }, st('CAN FALL TOGETHER', 7, { col: '#ff3b3b' })], red: 0.2 },
  { els: [{ t: 'bg', k: 'dawn' }, { t: 'ding', s: 1.0 }, st('EPISODE 27', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'EARLY CHINA', y: 560, px: 76, col: '#ffc43d' }] },
];
export const CLK = ['3000 BC', 'THE STORY OF US', 'STONE AGE', '5000 BC', '5000 BC', '3000 BC', '3000 BC', 'BRONZE AGE', 'BRONZE AGE', 'BRONZE AGE', '1400 BC', '1350 BC', '1400 BC', '1400 BC', '1200 BC', 'COMING NEXT'];
