const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('blast', 3, { t0: -0.5 }), st("DESTROY A CITY?", 11, { px: 86, col: R }), sub("OR LIGHT ONE UP?", 15, { px: 64, col: Y })] },
  { els: [w('blast', 0, { t0: 2 }), st('EPISODE 84', 0, { col: R }), ttl("THE ATOMIC AGE", 100)] },
  { els: [w('blast', 3), st("1938", 1, { px: 86, col: Y }), sub("MEITNER + FRISCH EXPLAIN IT", 14, { px: 52, col: B })] },
  { els: [w('blast', 3, { t0: 1 }), st("A CHAIN REACTION", 12, { px: 86, col: Y })] },
  { els: [w('lab', 0), st("A HUGE SECRET PROJECT", 15, { px: 67, col: Y })] },
  { els: [w('blast', 0), st("THE FIRST TEST", 5, { px: 86, col: Y }), sub("NEW MEXICO", 13, { px: 64, col: O })] },
  { els: [w('blast', 1), st("HIROSHIMA", 11, { px: 86, col: R }), sub("NAGASAKI", 18, { px: 64, col: R })] },
  { els: [w('blast', 1, { t0: 6 }), st("150,000–240,000 DEAD", 7, { px: 70, col: R })] },
  { els: [w('front', 3), st("JAPAN SURRENDERS", 0, { px: 86, col: Y }), sub("STILL DEBATED", 8, { px: 64, col: O })] },
  { els: [w('blast', 1, { t0: 11 }), st("\"NEVER AGAIN\"", 11, { px: 86, col: Y })] },
  { els: [w('lab', 2), st("USED FOR PEACE?", 8, { px: 86, col: G })] },
  { els: [w('blast', 2), st("NUCLEAR POWER", 6, { px: 86, col: Y })] },
  { els: [w('lab', 3), st("FINDING + TREATING CANCER", 6, { px: 56, col: G })] },
  { els: [w('blast', 2, { t0: 6, wx: 'storm' }), st("CHERNOBYL · 1986", 2, { px: 86, col: R })] },
  { els: [w('space', 7), st("~12,000 NUCLEAR WEAPONS", 5, { px: 61, col: R })] },
  { els: [w('india', 3, { plain: 1 }), st("THE OLD EMPIRES WERE WEAK", 5, { px: 56, col: Y })] },
  { els: [w('india', 0), st('EPISODE 85', 0, { y: 380, px: 80, col: R }), ttl("INDIA'S FREEDOM", 93, 560)] }
];
export const CLK = ["THE ATOM", "THE STORY OF US", "1938", "1939", "1942", "16 JULY 1945", "6 + 9 AUG 1945", "1945", "AUGUST 1945", "HIBAKUSHA", "AD 1950s", "AD 1950s", "TODAY", "1986", "TODAY", "1945", "COMING NEXT"];
