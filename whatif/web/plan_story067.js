const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('optics', 3), st("SAME QUESTION", 14, { px: 86, col: Y })] },
  { els: [w('optics', 3, { t0: 5 }), st('EPISODE 67', 0, { col: R }), ttl("ISAAC NEWTON", 92)] },
  { els: [w('medtown', 1, { dark: 1 }), st("PLAGUE", 3, { px: 86, col: R }), sub("CAMBRIDGE CLOSED", 8, { px: 64, col: O })] },
  { els: [w('optics', 3, { t0: 9 }), st("HOME TO THINK", 6, { px: 86, col: Y })] },
  { els: [w('optics', 3, { t0: 13 }), st("A FALLING APPLE", 6, { px: 86, col: Y }), sub("HIT HIS HEAD? A MYTH", 17, { px: 60, col: O })] },
  { els: [w('optics', 1), st("SAME FORCE", 6, { px: 86, col: G }), sub("APPLE + MOON", 9, { px: 64, col: Y })] },
  { els: [w('globe', 0, { lon: 40, lat: 10 }), st("FALLING SIDEWAYS", 7, { px: 83, col: Y }), sub("IT KEEPS MISSING", 12, { px: 64, col: G })] },
  { els: [w('stars', 0), st("AN ORBIT", 2, { px: 86, col: Y })] },
  { els: [w('scriptorium', 0), st("PRINCIPIA · 1687", 10, { px: 83, col: Y })] },
  { els: [w('scriptorium', 1), st("3 LAWS OF MOTION", 2, { px: 83, col: Y }), sub("STILL USED TODAY", 7, { px: 64, col: G })] },
  { els: [w('optics', 4), st("WHITE LIGHT", 9, { px: 86, col: Y }), sub("= MANY COLORS", 11, { px: 64, col: G })] },
  { els: [w('optics', 0), st("A MIRROR TELESCOPE", 7, { px: 73, col: Y })] },
  { els: [w('forge', 1), st("ALCHEMY", 11, { px: 86, col: O }), sub("IT DIDN'T WORK", 13, { px: 64, col: R })] },
  { els: [w('stars', 0, { t0: 8 }), st("SHOULDERS OF GIANTS", 10, { px: 70, col: Y })] },
  { els: [w('optics', 2), st("ONE SET OF RULES", 5, { px: 83, col: G }), sub("EARTH + SKY", 9, { px: 64, col: Y })] },
  { els: [w('junks', 3), st("A COMPANY OF TRADERS", 6, { px: 66, col: O })] },
  { els: [w('caribbean', 0), st('EPISODE 68', 0, { y: 380, px: 80, col: R }), ttl("THE COMPANY", 96, 560)] }
];
export const CLK = ["AD 1666", "THE STORY OF US", "AD 1665", "AD 1665", "AD 1666", "AD 1666", "AD 1666", "AD 1666", "AD 1687", "AD 1687", "AD 1666", "AD 1668", "AD 1670s", "AD 1675", "AD 1687", "AD 1700", "COMING NEXT"];
