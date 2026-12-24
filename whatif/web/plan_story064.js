const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('caribbean', 0, { wx: 'wind' }), st("5 SHIPS LEFT", 1, { px: 86, col: Y }), sub("1 CAME HOME", 7, { px: 64, col: R })] },
  { els: [w('strait', 1), st('EPISODE 64', 0, { col: R }), ttl("AROUND THE WORLD", 88)] },
  { els: [w('junks', 3), st("SPICES = A FORTUNE", 3, { px: 73, col: Y })] },
  { els: [w('castle', 0), st("MAGELLAN", 3, { px: 86, col: Y }), sub("WEST TO THE SPICE ISLANDS", 15, { px: 53, col: B })] },
  { els: [w('caribbean', 0, { t0: 5 }), st("5 SHIPS", 4, { px: 86, col: Y }), sub("~240 MEN", 9, { px: 64, col: O })] },
  { els: [w('strait', 0, { wx: 'snow' }), st("1 WRECKED", 9, { px: 86, col: R }), sub("1 TURNED BACK", 12, { px: 64, col: O })] },
  { els: [w('strait', 1, { t0: 6 }), st("STRAIT OF MAGELLAN", 10, { px: 73, col: Y })] },
  { els: [w('caribbean', 0, { t0: 10 }), st("THE PACIFIC", 9, { px: 86, col: B }), sub("= PEACEFUL", 12, { px: 64, col: G })] },
  { els: [w('sea', 0), st("3 MONTHS", 8, { px: 86, col: R }), sub("ALMOST NO FRESH FOOD", 12, { px: 64, col: O })] },
  { els: [w('sea', 2, { wx: 'mist' }), { t: 'shade', a: 0.25 }, st("SCURVY", 11, { px: 86, col: R })] },
  { els: [w('caribbean', 1, { wx: 'mist' }), st("PHILIPPINES · 1521", 2, { px: 73, col: Y }), sub("MAGELLAN KILLED", 9, { px: 64, col: R })] },
  { els: [w('caribbean', 0, { wx: 'storm', t0: 14 }), st("THE VOYAGE WENT ON", 3, { px: 73, col: G })] },
  { els: [w('strait', 2, { one: 1 }), st("ELCANO", 1, { px: 86, col: Y }), sub("THE VICTORIA", 7, { px: 64, col: O })] },
  { els: [w('globe', 0, { lon: -20, lat: 14, spin: 26 }), st("SEPTEMBER 1522", 0, { px: 86, col: Y }), sub("ALL THE WAY AROUND", 8, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: -150, lat: 0, spin: 14 }), st("ONE CONNECTED OCEAN", 8, { px: 70, col: B })] },
  { els: [w('taj', 1), st("INDIA", 9, { px: 86, col: Y })] },
  { els: [w('taj', 0), st('EPISODE 65', 0, { y: 380, px: 80, col: R }), ttl("THE MUGHALS", 96, 560)] }
];
export const CLK = ["1519–1522", "THE STORY OF US", "AD 1519", "AD 1519", "SEPT 1519", "AD 1520", "OCT 1520", "NOV 1520", "1520–1521", "1520–1521", "AD 1521", "AD 1521", "AD 1522", "SEPT 1522", "AD 1522", "AD 1526", "COMING NEXT"];
