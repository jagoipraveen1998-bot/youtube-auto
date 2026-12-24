const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('lakecity', 1), st("A CAPITAL ON A LAKE", 4, { px: 74, col: B }), sub("CITIES IN THE CLOUDS", 11, { px: 64, col: Y })] },
  { els: [w('andes', 0), st('EPISODE 56', 0, { col: R }), ttl("THE AZTECS & THE INCA", 67)] },
  { els: [w('lakecity', 2), st("~1325", 0, { px: 86, col: Y }), sub("THE MEXICA (AZTECS)", 4, { px: 64, col: O })] },
  { els: [w('lakecity', 0), st("TENOCHTITLAN", 3, { px: 86, col: Y }), sub("TODAY: MEXICO CITY", 4, { px: 64, col: G })] },
  { els: [w('lakecity', 1, { t0: 7 }), st("~200,000 PEOPLE", 7, { px: 86, col: Y })] },
  { els: [w('lakecity', 0, { t0: 7 }), st("CAUSEWAYS", 1, { px: 86, col: Y }), sub("CANOES + CANALS", 8, { px: 64, col: B })] },
  { els: [w('lakecity', 2, { t0: 5 }), st("CHINAMPAS", 4, { px: 86, col: G }), sub("FARMS ON WATER", 5, { px: 64, col: Y })] },
  { els: [w('lakecity', 3), { t: 'shade', a: 0.3 }, st("TRIBUTE", 3, { px: 86, col: O }), sub("INCLUDING HUMAN SACRIFICE", 13, { px: 56, col: R })] },
  { els: [w('andes', 1, { wx: 'mist' }), st("THE ANDES", 6, { px: 86, col: B }), sub("AN EVEN BIGGER EMPIRE", 12, { px: 64, col: Y })] },
  { els: [w('andes', 3), st("CUSCO", 3, { px: 86, col: Y }), sub("~10 MILLION PEOPLE", 7, { px: 64, col: G })] },
  { els: [w('andes', 2), st("NO IRON · NO CARTS", 3, { px: 78, col: R }), sub("NO ALPHABET", 11, { px: 64, col: O })] },
  { els: [w('andes', 0, { t0: 7 }), st("40,000 KM OF ROADS", 4, { px: 78, col: Y }), sub("ROPE BRIDGES", 10, { px: 64, col: O })] },
  { els: [w('andes', 2, { wx: 'rain', t0: 6 }), st("QUIPU", 7, { px: 86, col: Y }), sub("RECORDS IN KNOTS", 2, { px: 64, col: G })] },
  { els: [w('andes', 3, { t0: 6 }), st("PERFECT STONEWORK", 3, { px: 82, col: Y }), sub("EARTHQUAKE-PROOF?", 13, { px: 64, col: O })] },
  { els: [w('andes', 1, { t0: 7 }), st("MACHU PICCHU", 5, { px: 86, col: Y })] },
  { els: [w('sea', 1), st("SHIPS WERE COMING", 4, { px: 82, col: R })] },
  { els: [w('constantinople', 1), st('EPISODE 57', 0, { y: 380, px: 80, col: R }), ttl("THE FALL OF CONSTANTINOPLE", 54, 560)] }
];
export const CLK = ["AD 1500", "THE STORY OF US", "AD 1325", "AD 1400", "AD 1500", "AD 1500", "AD 1500", "AD 1500", "AD 1450", "AD 1500", "AD 1500", "AD 1500", "AD 1500", "AD 1450", "AD 1450", "AD 1492", "COMING NEXT"];
