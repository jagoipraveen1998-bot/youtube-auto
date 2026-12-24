const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('farm', 0), st("JUMP JUST AS FAR", 12, { px: 86, col: Y })] },
  { els: [w('cosmos', 3), st('EPISODE 17', 0, { col: R }), ttl("12,000 YEARS FROM NOW", 67)] },
  { els: [w('stars', 0), st("ALMOST SURE", 0, { px: 86, col: G }), sub("A NEW NORTH STAR", 3, { px: 64, col: Y })] },
  { els: [w('cosmos', 9), st("VEGA", 9, { px: 86, col: B })] },
  { els: [w('city', 3), st("ALMOST SURE", 0, { px: 86, col: G }), sub("NOBODY TALKS LIKE US", 2, { px: 64, col: Y })] },
  { els: [w('scriptorium', 1), st("1,000-YEAR-OLD ENGLISH", 1, { px: 64, col: Y })] },
  { els: [w('library', 0), st("PAPER → DUST", 5, { px: 86, col: O }), sub("PHONES: SILENT", 12, { px: 64, col: R })] },
  { els: [w('digital', 0), st("WE WRITE THE MOST", 4, { px: 82, col: Y }), sub("WE LEAVE THE LEAST?", 14, { px: 64, col: R })] },
  { els: [w('nile', 0), st("THE PYRAMIDS?", 6, { px: 86, col: Y })] },
  { els: [w('green', 2), st("BRICKS · GLASS · GOLD", 0, { px: 67, col: Y }), sub("PLASTIC · NUCLEAR WASTE", 10, { px: 61, col: R })] },
  { els: [w('blast', 2), st("BURIED FOR 100,000 YEARS", 4, { px: 58, col: Y })] },
  { els: [w('gobekli', 0), st("A WARNING WITHOUT WORDS", 4, { px: 61, col: R })] },
  { els: [w('gobekli', 0, { t0: 6 }), st("SCARY PICTURES?", 3, { px: 86, col: R }), sub("OR NO SIGN AT ALL?", 8, { px: 64, col: B })] },
  { els: [w('india', 3, { plain: 1 }), st("A GUESS", 1, { px: 86, col: O }), sub("STILL PEOPLE", 6, { px: 64, col: G })] },
  { els: [w('cave', 0, { t0: 5 }), st("STILL TELLING STORIES", 4, { px: 67, col: Y })] },
  { els: [w('space', 7), st("YOU ARE THE ANCIENT ONES", 4, { px: 58, col: Y })] },
  { els: [w('cosmos', 9), st('EPISODE 18', 0, { y: 380, px: 80, col: R }), ttl("100,000 YEARS", 100, 560)] }
];
export const CLK = ["10,000 BC → AD 14,000", "THE STORY OF TOMORROW", "AD 14,000", "AD 14,000", "AD 14,000", "AD 1000", "OUR BOOKS", "OUR DATA", "WHAT LASTS", "WHAT LASTS", "FINLAND", "THE PUZZLE", "TWO IDEAS", "AD 14,000", "AD 14,000", "TODAY", "COMING NEXT"];
