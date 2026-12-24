const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('sea', 0, { wx: 'wind' }), st("A TAMIL KING'S FLEET", 5, { px: 70, col: Y }), sub("TO SOUTHEAST ASIA", 14, { px: 64, col: B })] },
  { els: [w('chola', 0), st('EPISODE 55', 0, { col: R }), ttl("THE CHOLA EMPIRE", 88)] },
  { els: [w('india', 1), st("ONE OF THE OLDEST", 6, { px: 82, col: Y }), sub("ON ASHOKA'S EDICTS", 16, { px: 64, col: O })] },
  { els: [w('chola', 1), st("AD 985", 5, { px: 86, col: Y }), sub("RAJARAJA I", 9, { px: 64, col: O })] },
  { els: [w('chola', 0, { t0: 6 }), st("BRIHADISVARA TEMPLE", 5, { px: 74, col: Y }), sub("THANJAVUR · ~1010", 7, { px: 64, col: G })] },
  { els: [w('chola', 3), st("60+ METERS OF GRANITE", 6, { px: 67, col: Y })] },
  { els: [w('chola', 2), st("STILL ALIVE TODAY", 7, { px: 82, col: G }), sub("1,000+ YEARS", 10, { px: 64, col: Y })] },
  { els: [w('india', 3), st("RAJENDRA", 2, { px: 86, col: Y }), sub("TO THE GANGES", 10, { px: 64, col: B })] },
  { els: [w('chola', 1, { t0: 8 }), st("A NEW CAPITAL", 5, { px: 86, col: Y }), sub("GANGAIKONDA CHOLAPURAM", 7, { px: 64, col: O })] },
  { els: [w('sea', 2), st("SRI LANKA + THE MALDIVES", 12, { px: 58, col: Y })] },
  { els: [w('sea', 1, { wx: 'storm' }), st("1025: ACROSS THE OCEAN", 1, { px: 64, col: Y }), sub("SRIVIJAYA", 7, { px: 64, col: O })] },
  { els: [w('sea', 0, { t0: 8 }), st("CHINA · ARABIA · SE ASIA", 4, { px: 58, col: G })] },
  { els: [w('chola', 2, { t0: 6 }), st("VILLAGE ASSEMBLIES", 0, { px: 78, col: Y }), sub("NAMES DRAWN FROM A POT", 15, { px: 64, col: G })] },
  { els: [w('chola', 0, { t0: 14 }), st("BRONZE MASTERS", 4, { px: 86, col: O }), sub("NATARAJA", 7, { px: 64, col: Y })] },
  { els: [w('chola', 3, { t0: 5 }), st("THE DYNASTY ENDS: 1279", 1, { px: 64, col: O }), sub("THE TEMPLES STAND", 8, { px: 64, col: G })] },
  { els: [w('stars', 0), st("ACROSS ANOTHER OCEAN…", 2, { px: 67, col: B })] },
  { els: [w('lakecity', 0), st('EPISODE 56', 0, { y: 380, px: 80, col: R }), ttl("THE AZTECS & THE INCA", 67, 560)] }
];
export const CLK = ["AD 1025", "THE STORY OF US", "250 BC", "AD 985", "AD 1010", "AD 1010", "NOW", "AD 1023", "AD 1025", "AD 1017", "AD 1025", "AD 1050", "UTHIRAMERUR", "AD 1100", "AD 1279", "AD 1300", "COMING NEXT"];
