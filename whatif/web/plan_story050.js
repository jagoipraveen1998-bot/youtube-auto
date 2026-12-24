const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('fjord', 0, { wx: 'mist' }), st("500 YEARS BEFORE COLUMBUS", 1, { px: 56, col: Y }), sub("IN NORTH AMERICA", 8, { px: 64, col: B })] },
  { els: [w('fjord', 2), st('EPISODE 50', 0, { col: R }), ttl("THE VIKINGS", 104)] },
  { els: [w('fjord', 1), st("SCANDINAVIA", 3, { px: 86, col: Y }), sub("NORWAY · SWEDEN · DENMARK", 7, { px: 56, col: B })] },
  { els: [w('sea', 1, { wx: 'storm' }), st("AD 793", 1, { px: 86, col: R }), sub("LINDISFARNE", 11, { px: 64, col: Y })] },
  { els: [w('fjord', 2, { t0: 7 }), st("THREE CENTURIES", 3, { px: 86, col: Y })] },
  { els: [w('fjord', 0, { wx: 'wind', t0: 4 }), st("THE LONGSHIP", 4, { px: 86, col: Y }), sub("FAST · LIGHT · SHALLOW", 7, { px: 64, col: G })] },
  { els: [w('fjord', 3), st("NOT ONLY RAIDERS", 3, { px: 86, col: G }), sub("FARMERS · CRAFTSMEN · TRADERS", 8, { px: 48, col: Y })] },
  { els: [w('constantinople', 2), st("FURS + AMBER → SILVER", 2, { px: 67, col: Y }), sub("ALL THE WAY TO BAGHDAD", 8, { px: 64, col: B })] },
  { els: [w('castle', 3), st("NORMANDY", 10, { px: 86, col: Y }), sub("“LAND OF THE NORTHMEN”", 12, { px: 64, col: G })] },
  { els: [w('fjord', 1, { wx: 'mist', t0: 5 }), st("ICELAND", 7, { px: 86, col: B }), sub("GREENLAND: ERIK THE RED", 9, { px: 61, col: R })] },
  { els: [w('sea', 0, { wx: 'storm' }), st("LEIF ERIKSON", 2, { px: 86, col: Y }), sub("VINLAND", 13, { px: 64, col: G })] },
  { els: [w('fjord', 3, { t0: 8 }), st("REAL NORSE HOUSES", 6, { px: 82, col: Y })] },
  { els: [w('jungle', 0), st("TREE RINGS", 2, { px: 86, col: G }), sub("CUT IN 1021", 13, { px: 64, col: Y })] },
  { els: [w('fjord', 0, { t0: 11 }), st("HORNED HELMETS?", 3, { px: 86, col: O }), sub("A 1800s MYTH", 14, { px: 64, col: R })] },
  { els: [w('medtown', 3), st("PART OF CHRISTIAN EUROPE", 3, { px: 58, col: Y })] },
  { els: [w('castle', 0), st("STONE CASTLES", 8, { px: 86, col: Y })] },
  { els: [w('castle', 1), st('EPISODE 51', 0, { y: 380, px: 80, col: R }), ttl("CASTLES & KNIGHTS", 82, 560)] }
];
export const CLK = ["AD 1021", "THE STORY OF US", "AD 790", "AD 793", "AD 793–1066", "AD 800", "AD 850", "AD 900", "AD 911", "AD 874–985", "AD 1000", "NEWFOUNDLAND", "AD 1021", "MYTH", "AD 1050", "AD 1066", "COMING NEXT"];
