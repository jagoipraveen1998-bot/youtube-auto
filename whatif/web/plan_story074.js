const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('islands', 0), st("SECRET FOR 20 YEARS", 11, { px: 74, col: Y })] },
  { els: [w('islands', 1), st('EPISODE 74', 0, { col: R }), ttl("CHARLES DARWIN", 100)] },
  { els: [w('caribbean', 0), st("1831", 1, { px: 86, col: Y }), sub("HMS BEAGLE", 14, { px: 64, col: B })] },
  { els: [w('globe', 0, { lon: -60, lat: -10, spin: 14 }), st("ALMOST 5 YEARS", 3, { px: 86, col: Y }), sub("FOSSILS · PLANTS · ANIMALS", 8, { px: 54, col: G })] },
  { els: [w('islands', 3), st("GALÁPAGOS ISLANDS", 2, { px: 82, col: Y }), sub("EVERY ISLAND: DIFFERENT", 10, { px: 61, col: G })] },
  { els: [w('islands', 2), st("DIFFERENT BEAKS", 5, { px: 86, col: Y }), sub("DIFFERENT SHELLS", 11, { px: 64, col: O })] },
  { els: [w('lab', 0), st("WHY?", 4, { px: 86, col: Y })] },
  { els: [w('islands', 2, { t0: 4 }), st("NATURAL SELECTION", 3, { px: 82, col: Y }), sub("EACH ONE A LITTLE DIFFERENT", 12, { px: 52, col: B })] },
  { els: [w('islands', 1, { t0: 4 }), st("BEST FIT SURVIVES", 5, { px: 82, col: Y }), sub("AND PASSES IT ON", 12, { px: 64, col: G })] },
  { els: [w('savanna', 0), st("SMALL CHANGES ADD UP", 5, { px: 70, col: Y }), sub("NEW SPECIES", 12, { px: 64, col: G })] },
  { els: [w('lab', 0, { t0: 5 }), st("HE WAITED", 9, { px: 86, col: O }), sub("COLLECTING EVIDENCE", 13, { px: 64, col: B })] },
  { els: [w('islands', 0, { t0: 7 }), st("ALFRED RUSSEL WALLACE", 7, { px: 67, col: Y }), sub("THE SAME IDEA!", 13, { px: 64, col: R })] },
  { els: [w('scriptorium', 0), st("ON THE ORIGIN OF SPECIES", 12, { px: 58, col: Y })] },
  { els: [w('jungle', 0), st("ONE ENORMOUS FAMILY", 8, { px: 74, col: G })] },
  { els: [w('trias', 0), st("ALL ON THE SAME TREE", 14, { px: 70, col: Y })] },
  { els: [w('lab', 1), st("KILLING MILLIONS", 12, { px: 86, col: R })] },
  { els: [w('lab', 5), st('EPISODE 75', 0, { y: 380, px: 80, col: R }), ttl("THE WAR ON GERMS", 88, 560)] }
];
export const CLK = ["AD 1835", "THE STORY OF US", "1831", "1831–1836", "1835", "1835", "AD 1837", "AD 1838", "HOW IT WORKS", "MILLIONS OF YEARS", "AD 1840s", "1858", "1859", "ONE TREE", "REMEMBER EP 1?", "TOO SMALL TO SEE", "COMING NEXT"];
