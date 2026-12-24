const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('catal', 0), st("NO STREETS", 9, { px: 86, col: R })] },
  { els: [w('catal', 1), st("WALK ON THE ROOFS", 4, { px: 82, col: Y }), sub("CLIMB DOWN LADDERS", 8, { px: 64, col: O })] },
  { els: [w('catal', 3), st('EPISODE 20', 0, { col: R }), ttl("THE FIRST TOWNS", 93)] },
  { els: [w('catal', 0, { t0: 4 }), st("ÇATALHÖYÜK, TURKEY", 9, { px: 78, col: Y }), sub("THOUSANDS OF PEOPLE", 10, { px: 64, col: G })] },
  { els: [w('catal', 3, { t0: 3 }), st("MUD BRICK", 5, { px: 86, col: O }), sub("LIKE A HONEYCOMB", 17, { px: 64, col: Y })] },
  { els: [w('catal', 5), st("THE DOOR IS IN THE ROOF", 11, { px: 61, col: Y })] },
  { els: [w('catal', 4, { paint: 1 }), st("PAINTED WALLS", 6, { px: 86, col: Y })] },
  { els: [w('catal', 2), st("BURIED UNDER THE FLOOR", 1, { px: 64, col: O })] },
  { els: [w('farm', 1), st("WHEAT + BARLEY", 2, { px: 86, col: Y }), sub("SHEEP + GOATS", 6, { px: 64, col: G })] },
  { els: [w('savanna', 12, { t0: 1 }), st("OBSIDIAN", 4, { px: 86, col: Y }), sub("VOLCANIC GLASS", 7, { px: 64, col: O })] },
  { els: [w('catal', 1, { wx: 'rain', t0: 3 }), st("CROWDING · RUBBISH", 5, { px: 78, col: O }), sub("DISEASE", 8, { px: 64, col: R })] },
  { els: [w('catal', 0, { t0: 7 }), st("BIGGER TOWN, MORE ILLNESS", 11, { px: 56, col: R })] },
  { els: [w('catal', 1, { t0: 6 }), st("SPECIALISTS · TRADE", 6, { px: 74, col: Y }), sub("SHARED BELIEFS", 9, { px: 64, col: G })] },
  { els: [w('catal', 3, { t0: 6 }), st("OVER 1,000 YEARS", 7, { px: 86, col: Y })] },
  { els: [w('farm', 2), st("VILLAGES > TOWNS", 3, { px: 86, col: G }), sub("SOMETHING BIGGER…", 16, { px: 64, col: Y })] },
  { els: [w('sumer', 1), st("KINGS · TEMPLES · ARMIES", 2, { px: 58, col: Y })] },
  { els: [w('sumer', 0), st('EPISODE 21', 0, { y: 380, px: 80, col: R }), ttl("THE FIRST CITIES", 88, 560)] }
];
export const CLK = ["7000 BC", "7000 BC", "THE STORY OF US", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 BC", "7000 - 6000 BC", "AROUND THE WORLD", "4000 BC", "COMING NEXT"];
