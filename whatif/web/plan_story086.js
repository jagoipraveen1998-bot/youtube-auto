const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('lab', 3), st("2 METERS OF CODE", 10, { px: 86, col: Y }), sub("IN ALMOST EVERY CELL", 1, { px: 64, col: B })] },
  { els: [w('lab', 3, { t0: 5 }), st('EPISODE 86', 0, { col: R }), ttl("DNA", 104)] },
  { els: [w('medtown', 0), st("WHY DO KIDS LOOK LIKE PARENTS?", 4, { px: 46, col: Y })] },
  { els: [w('farm', 0), st("GREGOR MENDEL", 9, { px: 86, col: Y }), sub("THOUSANDS OF PEA PLANTS", 14, { px: 61, col: G })] },
  { els: [w('scriptorium', 1), st("IGNORED FOR 30+ YEARS", 2, { px: 67, col: R })] },
  { els: [w('lab', 1), st("THE MESSAGE IS IN DNA", 16, { px: 67, col: Y })] },
  { els: [w('lab', 2), st("WHAT DOES IT LOOK LIKE?", 1, { px: 61, col: B })] },
  { els: [w('lab', 0, { empty: 1 }), st("ROSALIND FRANKLIN", 2, { px: 82, col: Y }), sub("X-RAY PICTURES", 5, { px: 64, col: B })] },
  { els: [w('lab', 2, { t0: 5 }), st("WATSON + CRICK", 2, { px: 86, col: Y }), sub("METAL + CARDBOARD", 12, { px: 64, col: O })] },
  { els: [w('lab', 0, { t0: 6, empty: 1 }), st("WITHOUT HER KNOWING", 8, { px: 74, col: R }), sub("A VITAL CLUE", 14, { px: 64, col: Y })] },
  { els: [w('lab', 3, { t0: 9 }), st("THE DOUBLE HELIX", 7, { px: 86, col: Y })] },
  { els: [w('lab', 3, { t0: 13 }), st("A · T · G · C", 8, { px: 86, col: Y })] },
  { els: [w('jungle', 0), st("MUSHROOM · TIGER · YOU", 7, { px: 64, col: G })] },
  { els: [w('lab', 0, { t0: 8, empty: 1 }), st("FRANKLIN DIED IN 1958", 0, { px: 67, col: O }), sub("NOBEL PRIZE · 1962", 12, { px: 64, col: Y })] },
  { els: [w('jungle', 1), st("~HALF YOUR GENES = BANANA", 3, { px: 56, col: Y })] },
  { els: [w('stars', 0), st("OTHERS LOOKED UP", 10, { px: 86, col: B })] },
  { els: [w('space', 1), st('EPISODE 87', 0, { y: 380, px: 80, col: R }), ttl("THE SPACE RACE", 100, 560)] }
];
export const CLK = ["INSIDE YOU", "THE STORY OF US", "AD 1800s", "AD 1860s", "1866–1900", "1944", "1950", "1952", "1952", "JANUARY 1953", "1953", "THE CODE", "THE RECIPE", "1962", "ONE CODE", "AD 1950s", "COMING NEXT"];
