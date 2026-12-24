const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('cret', 2, { t0: 1 }), st("RAT-SIZED", 14, { px: 86, col: Y })] },
  { els: [w('paleo', 2), st("700,000 YEARS LATER", 0, { px: 74, col: Y }), sub("WOLF-SIZED", 11, { px: 64, col: G })] },
  { els: [w('paleo', 5), st('EPISODE 5', 0, { col: R }), ttl("HOW MAMMALS TOOK OVER", 67)] },
  { els: [w('cret', 2, { mode: 'night' }), st("150 MILLION YEARS", 10, { px: 82, col: Y }), sub("SMALL + ACTIVE AT NIGHT", 15, { px: 61, col: B })] },
  { els: [w('cret', 6, { t0: 2 }), st("SMALL = SAFE", 5, { px: 86, col: G }), sub("HIDE + EAT ANYTHING", 9, { px: 64, col: Y })] },
  { els: [w('paleo', 0, { wx: 'mist' }), st("A WORLD OF FERNS", 12, { px: 86, col: G })] },
  { els: [w('paleo', 4), st("COLORADO FOSSILS", 1, { px: 86, col: Y })] },
  { els: [w('paleo', 3), st("300,000 YEARS", 2, { px: 86, col: Y }), sub("3x HEAVIER", 13, { px: 64, col: G })] },
  { els: [w('paleo', 3, { t0: 5 }), st("700,000 YEARS", 1, { px: 86, col: Y }), sub("100x HEAVIER", 10, { px: 64, col: R })] },
  { els: [w('paleo', 5, { wx: 'rain', t0: 3 }), st("EVERY EMPTY SPACE", 10, { px: 82, col: Y })] },
  { els: [w('deepsea', 0), st("BACK TO THE SEA", 2, { px: 86, col: B }), sub("WHALES", 16, { px: 64, col: Y })] },
  { els: [w('paleo', 6), st("BATS", 6, { px: 86, col: Y })] },
  { els: [w('paleo', 5, { t0: 6 }), st("HORSES · ELEPHANTS", 3, { px: 78, col: Y }), sub("CATS · DOGS", 5, { px: 64, col: G })] },
  { els: [w('paleo', 7), st("THE PRIMATES", 15, { px: 86, col: G }), sub("GRASPING HANDS", 8, { px: 64, col: Y })] },
  { els: [w('paleo', 7, { t0: 6 }), st("JUDGING DISTANCE", 4, { px: 86, col: B })] },
  { els: [w('paleo', 7, { t0: 10 }), st("OUR FAMILY", 4, { px: 86, col: Y })] },
  { els: [w('iceage', 7, { wx: 'snow' }), st("MUCH COLDER", 8, { px: 86, col: B })] },
  { els: [w('iceage', 0), st('EPISODE 6', 0, { y: 380, px: 80, col: R }), ttl("THE ICE AGES", 100, 560)] }
];
export const CLK = ["66 MILLION YEARS AGO", "65.3 MILLION YEARS AGO", "THE STORY OF US", "DINOSAUR AGE", "IMPACT", "YEARS AFTER", "AD 2019", "65.7 MILLION YEARS AGO", "65.3 MILLION YEARS AGO", "PALEOGENE", "50 MILLION YEARS AGO", "50 MILLION YEARS AGO", "PALEOGENE", "55 MILLION YEARS AGO", "55 MILLION YEARS AGO", "55 MILLION YEARS AGO", "COMING", "COMING NEXT"];
