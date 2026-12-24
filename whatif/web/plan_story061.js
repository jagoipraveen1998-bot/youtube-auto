const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('press', 0), st("MONTHS TO COPY ONE BOOK", 6, { px: 61, col: O }), sub("THEN ONE MACHINE", 12, { px: 64, col: Y })] },
  { els: [w('press', 1), st('EPISODE 61', 0, { col: R }), ttl("THE PRINTING PRESS", 78)] },
  { els: [w('scriptorium', 0), st("RARE + EXPENSIVE", 6, { px: 86, col: O })] },
  { els: [w('china', 2), st("CARVED WOODEN BLOCKS", 7, { px: 70, col: Y }), sub("CHINA, 1,000+ YEARS AGO", 13, { px: 61, col: R })] },
  { els: [w('press', 3), st("BI SHENG, ~1040", 7, { px: 86, col: Y }), sub("MOVABLE TYPE", 10, { px: 64, col: G })] },
  { els: [w('press', 2), st("JIKJI, 1377", 7, { px: 86, col: Y }), sub("KOREAN METAL TYPE", 13, { px: 64, col: B })] },
  { els: [w('medtown', 0, { wx: 'rain' }), st("MAINZ, GERMANY", 5, { px: 86, col: Y }), sub("GUTENBERG, ~1450", 7, { px: 64, col: O })] },
  { els: [w('press', 3, { t0: 6 }), st("METAL LETTERS", 2, { px: 86, col: Y }), sub("OILY INK + A PRESS", 6, { px: 64, col: G })] },
  { els: [w('press', 1, { t0: 5 }), st("THE GUTENBERG BIBLE", 2, { px: 74, col: Y }), sub("~180 COPIES", 9, { px: 64, col: G })] },
  { els: [w('press', 0, { t0: 5 }), st("HUNDREDS A DAY", 1, { px: 86, col: Y })] },
  { els: [w('press', 2, { t0: 5 }), st("MILLIONS OF BOOKS", 6, { px: 82, col: Y })] },
  { els: [w('medtown', 1), st("PRICES FELL", 0, { px: 86, col: G }), sub("MORE PEOPLE READ", 2, { px: 64, col: Y })] },
  { els: [w('medtown', 3, { wx: 'mist' }), st("MARTIN LUTHER, 1517", 3, { px: 74, col: Y }), sub("ACROSS GERMANY IN WEEKS", 16, { px: 61, col: R })] },
  { els: [w('library', 1), st("SAME DRAWINGS + NUMBERS", 5, { px: 61, col: B }), sub("SCIENCE SPEEDS UP", 10, { px: 64, col: G })] },
  { els: [w('press', 0, { t0: 12 }), st("FALSE STORIES SPREAD TOO", 1, { px: 58, col: R }), sub("SOUND FAMILIAR?", 8, { px: 64, col: O })] },
  { els: [w('florence', 2), st("AN EXPLOSION OF ART", 10, { px: 74, col: Y })] },
  { els: [w('florence', 0), st('EPISODE 62', 0, { y: 380, px: 80, col: R }), ttl("THE RENAISSANCE", 93, 560)] }
];
export const CLK = ["AD 1450", "THE STORY OF US", "BEFORE 1450", "AD 850", "AD 1040", "AD 1377", "AD 1450", "AD 1450", "AD 1455", "AD 1455", "AD 1500", "AD 1500", "AD 1517", "AD 1540", "AD 1500s", "AD 1450", "COMING NEXT"];
