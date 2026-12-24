const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('feather', 0), st("YOUR CHICKEN", 1, { px: 86, col: O }), sub("IS A DINOSAUR", 7, { px: 64, col: Y })] },
  { els: [w('feather', 7), st("BIRDS ARE DINOSAURS", 6, { px: 74, col: Y })] },
  { els: [w('feather', 3), st('EPISODE 3', 0, { col: R }), ttl("DINOSAURS TAKE TO THE SKY", 56)] },
  { els: [w('feather', 1), st("1861 · GERMANY", 1, { px: 86, col: Y }), sub("A SLAB OF LIMESTONE", 11, { px: 64, col: O })] },
  { els: [w('feather', 1, { wx: 'mist', t0: 5 }), st("SIZE OF A MAGPIE", 9, { px: 86, col: Y }), sub("WINGS + FEATHERS", 11, { px: 64, col: G })] },
  { els: [w('feather', 2), st("TEETH + CLAWS", 4, { px: 86, col: R }), sub("LONG BONY TAIL", 11, { px: 64, col: O })] },
  { els: [w('feather', 2, { t0: 4 }), st("ARCHAEOPTERYX", 3, { px: 86, col: Y }), sub("150 MILLION YEARS AGO", 6, { px: 64, col: G })] },
  { els: [w('feather', 3, { t0: 3 }), st("BIRD OR DINOSAUR?", 3, { px: 82, col: O }), sub("BOTH!", 13, { px: 64, col: G })] },
  { els: [w('feather', 8), st("FOSSILS FROM CHINA", 4, { px: 78, col: Y }), sub("DOZENS WITH FEATHERS", 9, { px: 64, col: G })] },
  { els: [w('feather', 8, { wx: 'wind', t0: 3 }), st("FEATHERS CAME FIRST", 10, { px: 74, col: Y }), sub("WARMTH + SHOWING OFF", 13, { px: 64, col: O })] },
  { els: [w('feather', 4), st("MICRORAPTOR", 0, { px: 86, col: Y }), sub("FOUR WINGS", 3, { px: 64, col: B })] },
  { els: [w('feather', 3, { t0: 6 }), st("LIGHT ENOUGH", 8, { px: 86, col: G }), sub("WINGS BIG ENOUGH", 11, { px: 64, col: Y })] },
  { els: [w('feather', 5), st("PTEROSAURS", 7, { px: 86, col: Y }), sub("NOT DINOSAURS", 15, { px: 64, col: R })] },
  { els: [w('feather', 6), st("THE FIRST FLOWERS", 16, { px: 82, col: Y })] },
  { els: [w('feather', 6, { t0: 5 }), st("FLOWERS + INSECTS", 0, { px: 82, col: Y }), sub("COLOR SPREADS", 7, { px: 64, col: G })] },
  { els: [w('feather', 7, { t0: 3 }), st("10,000+ BIRD SPECIES", 5, { px: 70, col: Y }), sub("ALL LIVING DINOSAURS", 14, { px: 64, col: G })] },
  { els: [w('cret', 3, { bol: 1 }), st("TIME RUNNING OUT", 5, { px: 86, col: R })] },
  { els: [w('cret', 3, { bol: 1, t0: 3 }), st('EPISODE 4', 0, { y: 380, px: 80, col: R }), ttl("THE DAY THE ASTEROID HIT", 58, 560)] }
];
export const CLK = ["TODAY", "TODAY", "THE STORY OF US", "AD 1861", "AD 1861", "150 MILLION YEARS AGO", "150 MILLION YEARS AGO", "150 MILLION YEARS AGO", "SINCE THE 1990s", "125 MILLION YEARS AGO", "120 MILLION YEARS AGO", "CRETACEOUS", "CRETACEOUS", "130 MILLION YEARS AGO", "CRETACEOUS", "TODAY", "66 MILLION YEARS AGO", "COMING NEXT"];
