const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('caribbean', 0), st("LOOKING FOR ASIA", 4, { px: 86, col: Y }), sub("NOT ON EUROPE'S MAPS", 9, { px: 64, col: R })] },
  { els: [w('caribbean', 1), st('EPISODE 63', 0, { col: R }), ttl("COLUMBUS", 104)] },
  { els: [w('junks', 3), st("SPICES · SILK · GOLD", 6, { px: 70, col: Y })] },
  { els: [w('florence', 0), st("CHRISTOPHER COLUMBUS", 0, { px: 70, col: Y }), sub("EAST BY SAILING WEST", 11, { px: 64, col: B })] },
  { els: [w('stars', 1), st("THEY KNEW IT WAS ROUND", 7, { px: 64, col: G }), sub("HE THOUGHT IT WAS SMALLER", 14, { px: 56, col: O })] },
  { els: [w('castle', 0), st("SPAIN SAID YES", 5, { px: 86, col: Y })] },
  { els: [w('caribbean', 0, { wx: 'wind', t0: 6 }), st("3 SHIPS", 7, { px: 86, col: Y }), sub("~90 MEN", 11, { px: 64, col: O })] },
  { els: [w('caribbean', 1, { t0: 7 }), st("12 OCTOBER 1492", 11, { px: 86, col: Y }), sub("THE BAHAMAS", 23, { px: 64, col: G })] },
  { els: [w('caribbean', 2), st("NOT EMPTY", 4, { px: 86, col: R }), sub("HOME OF THE TAÍNO", 7, { px: 64, col: Y })] },
  { els: [w('caribbean', 2, { t0: 6 }), st("HE THOUGHT: INDIA", 5, { px: 82, col: O })] },
  { els: [w('caribbean', 0, { wx: 'storm', t0: 12 }), st("4 VOYAGES", 2, { px: 86, col: Y }), sub("NEVER ACCEPTED IT", 5, { px: 64, col: R })] },
  { els: [w('caribbean', 3), st("TOMATO · POTATO · MAIZE · CHILLI", 5, { px: 44, col: Y }), sub("TO THE WHOLE WORLD", 13, { px: 64, col: G })] },
  { els: [w('steppe', 0), st("HORSES · WHEAT · CATTLE", 0, { px: 61, col: Y }), sub("TO THE AMERICAS", 7, { px: 64, col: G })] },
  { els: [w('caribbean', 2, { t0: 12 }), { t: 'shade', a: 0.45 }, st("SMALLPOX", 5, { px: 86, col: R }), sub("MILLIONS DIED", 12, { px: 64, col: R })] },
  { els: [w('andes', 0), { t: 'shade', a: 0.35 }, st("ENSLAVED", 3, { px: 86, col: R }), sub("LAND LOST", 5, { px: 64, col: O })] },
  { els: [w('caribbean', 1, { wx: 'mist', t0: 14 }), st("TWO HALVES JOINED", 0, { px: 82, col: Y }), sub("FOR BETTER AND WORSE", 9, { px: 64, col: O })] },
  { els: [w('sea', 0), st('EPISODE 64', 0, { y: 380, px: 80, col: R }), ttl("AROUND THE WORLD", 88, 560)] }
];
export const CLK = ["AD 1492", "THE STORY OF US", "AD 1400s", "AD 1480s", "AD 1480s", "AD 1492", "AUG 1492", "12 OCT 1492", "AD 1492", "AD 1492", "AD 1492–1504", "AFTER 1492", "AFTER 1492", "AFTER 1492", "AFTER 1492", "AFTER 1492", "COMING NEXT"];
