const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('collapse', 0), st("KINGDOMS FALL", 9, { px: 86, col: R })] },
  { els: [w('collapse', 5), st('EPISODE 28', 0, { col: R }), ttl("WHEN CIVILIZATION COLLAPSED", 52)] },
  { els: [w('globe', 0, { lon: 32, lat: 34, R: 36 }), st("A CONNECTED WORLD", 6, { px: 82, col: Y }), sub("TRADE + LETTERS", 18, { px: 64, col: G })] },
  { els: [w('collapse', 4), st("EVERYTHING GOES WRONG", 4, { px: 67, col: R })] },
  { els: [w('collapse', 1), st("LONG DROUGHT", 2, { px: 86, col: O }), sub("BEGGING FOR GRAIN", 12, { px: 64, col: Y })] },
  { els: [w('collapse', 3, { quake: 1, day: 1 }), st("EARTHQUAKES", 0, { px: 86, col: O }), sub("REBELLIONS", 3, { px: 64, col: R })] },
  { els: [w('collapse', 2, { wx: 'storm' }), st("THE SEA PEOPLES", 12, { px: 86, col: B })] },
  { els: [w('collapse', 4, { t0: 4 }), st("UGARIT DESTROYED", 5, { px: 86, col: R }), sub("LAST LETTERS: ENEMY SHIPS", 14, { px: 56, col: Y })] },
  { els: [w('collapse', 3), st("HITTITE EMPIRE: GONE", 2, { px: 70, col: R }), sub("GREEK PALACES BURN", 6, { px: 64, col: O })] },
  { els: [w('nile', 0), st("EGYPT SURVIVES", 1, { px: 86, col: G }), sub("RAMESSES III", 5, { px: 64, col: Y })] },
  { els: [w('nile', 3), st("BADLY WEAKENED", 5, { px: 86, col: O })] },
  { els: [w('collapse', 2, { wx: 'storm', t0: 4 }), st("A PERFECT STORM", 17, { px: 86, col: Y })] },
  { els: [w('collapse', 0, { t0: 5 }), st("ALL AT ONCE", 7, { px: 86, col: R }), sub("LIKE DOMINOES", 18, { px: 64, col: Y })] },
  { els: [w('collapse', 3, { day: 1, t0: 3 }), st("EVEN WRITING FORGOTTEN", 3, { px: 64, col: O })] },
  { els: [w('tablet', 5), st("IRON · ALPHABET", 8, { px: 86, col: Y }), sub("NEW KINGDOMS", 6, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 20, lat: 30, spin: 8 }), st("STRONG, BUT FRAGILE", 12, { px: 74, col: Y })] },
  { els: [w('sea', 0), st('EPISODE 29', 0, { y: 380, px: 80, col: R }), ttl("THE ALPHABET", 100, 560)] }
];
export const CLK = ["1200 BC", "THE STORY OF US", "BEFORE 1200 BC", "1200 BC", "1200 BC", "1200 BC", "1200 BC", "UGARIT, SYRIA", "1200 BC", "1177 BC", "AFTER 1177 BC", "WHAT CAUSED IT?", "1200 BC", "GREECE", "OUT OF THE RUINS", "TODAY", "COMING NEXT"];
