const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('caribbean', 0), st("MONTHS → MINUTES", 11, { px: 86, col: Y })] },
  { els: [w('things', 1), st('EPISODE 77', 0, { col: R }), ttl("THE TELEPHONE", 104)] },
  { els: [w('things', 3), st("1844", 5, { px: 86, col: Y }), sub("SAMUEL MORSE", 7, { px: 64, col: B })] },
  { els: [w('digital', 4), st("A CABLE UNDER THE ATLANTIC", 9, { px: 54, col: Y })] },
  { els: [w('space', 7, { lon: -40 }), st("10 DAYS → MINUTES", 5, { px: 82, col: Y })] },
  { els: [w('things', 1, { t0: 4 }), st("THE BIG LEAP", 3, { px: 86, col: Y })] },
  { els: [w('things', 1, { t0: 8 }), st("ALEXANDER GRAHAM BELL", 3, { px: 67, col: Y }), sub("TO THE NEXT ROOM", 15, { px: 64, col: G })] },
  { els: [w('lab', 2), st("ELISHA GRAY", 2, { px: 86, col: B }), sub("ANTONIO MEUCCI", 5, { px: 64, col: G })] },
  { els: [w('digital', 3), st("EVERY CALL BY HAND", 4, { px: 78, col: Y })] },
  { els: [w('things', 2), st("NO MORE WIRES", 3, { px: 86, col: Y })] },
  { els: [w('things', 2, { t0: 5 }), st("JAGADISH CHANDRA BOSE", 6, { px: 67, col: Y }), sub("THROUGH WALLS!", 12, { px: 64, col: G })] },
  { els: [w('strait', 0), st("MARCONI · 1901", 1, { px: 86, col: Y }), sub("ACROSS THE ATLANTIC", 10, { px: 64, col: B })] },
  { els: [w('strait', 1), st("CALLING FOR HELP", 5, { px: 86, col: R }), sub("HUNDREDS SAVED", 12, { px: 64, col: G })] },
  { els: [w('things', 2, { t0: 9 }), st("FAMILIES AROUND A RADIO", 4, { px: 61, col: Y })] },
  { els: [w('city', 0), st("SMALLER. AND LOUDER.", 4, { px: 70, col: Y })] },
  { els: [w('city', 1), st("SOMETHING STARTS TO ROAR", 8, { px: 58, col: O })] },
  { els: [w('city', 0, { t0: 4 }), st('EPISODE 78', 0, { y: 380, px: 80, col: R }), ttl("THE CAR", 100, 560)] }
];
export const CLK = ["AD 1800s", "THE STORY OF US", "1844", "1866", "1866", "AD 1870s", "1876", "AD 1870s", "AD 1880s", "AD 1890s", "AD 1890s", "1901", "1912", "AD 1920s", "AD 1920s", "AD 1900s", "COMING NEXT"];
