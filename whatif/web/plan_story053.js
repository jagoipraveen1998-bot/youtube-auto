const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('steppe', 1), st("ABANDONED AS A BOY", 2, { px: 78, col: O }), sub("LARGEST LAND EMPIRE", 12, { px: 64, col: Y })] },
  { els: [w('steppe', 0), st('EPISODE 53', 0, { col: R }), ttl("GENGHIS KHAN", 104)] },
  { els: [w('steppe', 1, { t0: 8 }), st("BORN: TEMUJIN", 10, { px: 86, col: Y })] },
  { els: [w('steppe', 1, { t0: 14 }), { t: 'shade', a: 0.3 }, st("LEFT BEHIND", 13, { px: 86, col: R })] },
  { els: [w('steppe', 3, { wx: 'wind' }), st("UNITED THE TRIBES", 6, { px: 82, col: G })] },
  { els: [w('steppe', 0, { t0: 3 }), st("GENGHIS KHAN", 7, { px: 86, col: Y }), sub("RULER OF ALL THE MONGOLS", 9, { px: 58, col: O })] },
  { els: [w('steppe', 2), st("BUILT ON HORSES", 3, { px: 86, col: Y }), sub("ARCHERS AT FULL GALLOP", 13, { px: 64, col: R })] },
  { els: [w('steppe', 0, { t0: 1 }), st("SEVERAL HORSES EACH", 3, { px: 74, col: Y }), sub("HUGE DISTANCES", 10, { px: 64, col: G })] },
  { els: [w('silkroad', 3), st("CHINA · CENTRAL ASIA · PERSIA", 2, { px: 48, col: Y }), sub("RESIST = DESTROYED", 10, { px: 64, col: R })] },
  { els: [w('steppe', 1, { wx: 'rain', t0: 20 }), { t: 'shade', a: 0.45 }, st("MILLIONS DIED", 0, { px: 86, col: R })] },
  { els: [w('steppe', 3, { t0: 8 }), st("PROMOTED BY SKILL", 4, { px: 82, col: G }), sub("MANY RELIGIONS", 11, { px: 64, col: Y })] },
  { els: [w('steppe', 2, { t0: 1 }), st("THE RELAY SYSTEM", 4, { px: 86, col: Y }), sub("FRESH HORSES", 7, { px: 64, col: G })] },
  { els: [w('silkroad', 0), st("SILK ROAD BOOMS AGAIN", 6, { px: 67, col: G })] },
  { els: [w('steppe', 1, { wx: 'mist', t0: 26 }), st("GRAVE NEVER FOUND", 6, { px: 82, col: V2 })] },
  { els: [w('china', 1), st("KUBLAI KHAN", 2, { px: 86, col: Y }), sub("+ MARCO POLO", 13, { px: 64, col: B })] },
  { els: [w('silkroad', 2), { t: 'shade', a: 0.25 }, st("SOMETHING INVISIBLE…", 6, { px: 70, col: R })] },
  { els: [w('medtown', 1, { dark: true }), st('EPISODE 54', 0, { y: 380, px: 80, col: R }), ttl("THE BLACK DEATH", 93, 560)] }
];
export const CLK = ["AD 1170", "THE STORY OF US", "AD 1162", "AD 1171", "AD 1190s", "AD 1206", "AD 1210", "AD 1210", "AD 1211–1221", "AD 1220", "AD 1225", "AD 1234", "AD 1250", "AD 1227", "AD 1275", "AD 1340", "COMING NEXT"];
