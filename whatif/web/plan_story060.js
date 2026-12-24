const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('fireworks', 2), st("SEARCHING FOR ETERNAL LIFE", 3, { px: 54, col: Y }), sub("FOUND SOMETHING DEADLY", 11, { px: 64, col: R })] },
  { els: [w('fireworks', 0), st('EPISODE 60', 0, { col: R }), ttl("GUNPOWDER", 104)] },
  { els: [w('fireworks', 2, { t0: 4 }), st("CHINESE ALCHEMISTS", 6, { px: 78, col: Y }), sub("LOOKING FOR MEDICINE", 13, { px: 64, col: G })] },
  { els: [w('fireworks', 2, { t0: 9.6 }), st("A BLACK POWDER", 4, { px: 86, col: Y }), sub("FLASH!", 10, { px: 64, col: R })] },
  { els: [w('fireworks', 3), st("HUO YAO", 3, { px: 86, col: Y }), sub("“FIRE MEDICINE”", 7, { px: 64, col: R })] },
  { els: [w('fireworks', 1), st("FIREWORKS", 6, { px: 86, col: Y }), sub("+ FIRE ARROWS", 9, { px: 64, col: O })] },
  { els: [w('siege', 1), st("IT COULD PUSH THINGS", 5, { px: 70, col: Y }), sub("ENORMOUS FORCE", 8, { px: 64, col: R })] },
  { els: [w('fireworks', 0, { t0: 9 }), st("BOMBS · ROCKETS · GUNS", 6, { px: 64, col: R })] },
  { els: [w('silkroad', 1), st("SPREADS WEST", 3, { px: 86, col: Y }), sub("TRADE + MONGOL WARS", 8, { px: 64, col: O })] },
  { els: [w('siege', 1, { t0: 6 }), st("CANNONS IN EUROPE", 4, { px: 82, col: R })] },
  { els: [w('siege', 0, { wx: 'mist' }), st("WALLS CAN BE BROKEN", 3, { px: 74, col: R }), sub("SAFE NO MORE", 10, { px: 64, col: O })] },
  { els: [w('castle', 2), st("GUNS REPLACE BOWS", 2, { px: 82, col: Y }), sub("ARMOR NOT ENOUGH", 9, { px: 64, col: O })] },
  { els: [w('siege', 2, { wx: 'rain' }), st("KINGS GROW STRONGER", 5, { px: 74, col: Y })] },
  { els: [w('siege', 0, { t0: 6 }), st("PANIPAT, 1526", 10, { px: 86, col: Y }), sub("BABUR'S CANNONS", 2, { px: 64, col: R })] },
  { els: [w('alps', 0, { wx: 'snow', plain: true }), st("TUNNELS · MINES · ROADS", 8, { px: 61, col: G })] },
  { els: [w('press', 0), st("FASTER THAN BULLETS", 13, { px: 74, col: Y })] },
  { els: [w('press', 1), st('EPISODE 61', 0, { y: 380, px: 80, col: R }), ttl("THE PRINTING PRESS", 78, 560)] }
];
export const CLK = ["AD 850", "THE STORY OF US", "AD 850", "AD 850", "AD 850", "AD 1000", "AD 1200", "AD 1200s", "AD 1250", "AD 1320s", "AD 1450", "AD 1500", "AD 1500", "AD 1526", "AD 1700", "AD 1450", "COMING NEXT"];
