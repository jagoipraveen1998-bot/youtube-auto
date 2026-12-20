const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('athens', 3), st('EVERYONE VOTES?', 3, { px: 66, col: '#ffc43d' })] },
  { els: [w('athens', 0), st('EPISODE 32', 0, { col: '#ff3b3b' }), { t: 'text', s: 'GREEK DEMOCRACY', y: 520, px: 76, col: '#ffc43d' }] },
  { els: [w('athens', 1), st('HUNDREDS OF CITY-STATES', 8, { px: 54, col: '#ffc43d' })] },
  { els: [w('athens', 2), st('ATHENS · 508 BC', 1, { px: 62 }), st('CLEISTHENES', 9, { y: 450, px: 62, col: '#ffc43d' })] },
  { els: [w('athens', 0, { t0: 6 }), st('DEMOS + KRATOS', 7, { px: 64, until: 11 }), st('PEOPLE POWER', 11, { px: 70, col: '#3ddc84' })] },
  { els: [w('athens', 3, { t0: 5 }), st('THE ASSEMBLY', 1, { col: '#ffc43d' }), st('THE PNYX', 7, { y: 450, px: 60 })] },
  { els: [w('athens', 2, { t0: 5 }), st('CHOSEN BY LOT', 5, { px: 66, col: '#ffc43d' })] },
  { els: [w('athens', 1, { t0: 6 }), st('HUGE JURIES', 1, { px: 70 }), st('HARD TO BRIBE', 11, { y: 450, px: 60, col: '#3ddc84' })] },
  { els: [w('athens', 0, { t0: 12 }), st('SENT AWAY · 10 YEARS', 7, { px: 58, col: '#ff9f43' })] },
  { els: [w('athens', 3, { t0: 10 }), { t: 'ostrakon', s: 0.95 }, st('OSTRAKON', 11, { col: '#ffc43d' })] },
  { els: [w('athens', 2, { t0: 10 }), st('NOT FOR EVERYONE', 3, { px: 66, col: '#ff3b3b' })] },
  { els: [w('athens', 1, { t0: 12 }), { t: 'xmark', at: 0, x: 300, y: 820, s: 0.6 }, { t: 'xmark', at: 4, x: 540, y: 820, s: 0.6 }, { t: 'xmark', at: 9, x: 780, y: 820, s: 0.6 }, st('WOMEN · ENSLAVED · FOREIGNERS', 0, { px: 46 })] },
  { els: [w('athens', 3, { t0: 15 }), st('ADULT MALE CITIZENS ONLY', 0, { px: 52, col: '#ff9f43' })] },
  { els: [w('athens', 0, { t0: 18 }), st('MARATHON · 490 BC', 3, { px: 62, col: '#ffc43d' })] },
  { els: [w('athens', 2, { t0: 16 }), st('THE IDEA SURVIVED', 3, { px: 64, col: '#3ddc84' })] },
  { els: [w('stars', 0), st('HOW DOES NATURE WORK?', 9, { px: 56, col: '#62c2ff' })] },
  { els: [w('egypt', 1), st('EPISODE 33', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'GREEK SCIENCE', y: 560, px: 80, col: '#ffc43d' }] },
];
export const CLK = ['508 BC', 'THE STORY OF US', 'ANCIENT GREECE', '508 BC', '508 BC', '450 BC', '450 BC', '450 BC', '480 BC', '480 BC', '450 BC', '450 BC', '450 BC', '490 BC', 'NOW', '500 BC', 'COMING NEXT'];
