const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('paris', 3), st("COFFEE HOUSES", 1, { px: 86, col: Y }), sub("QUESTIONS FOR KINGS", 7, { px: 64, col: R })] },
  { els: [w('paris', 4), st('EPISODE 69', 0, { col: R }), ttl("THE ENLIGHTENMENT", 82)] },
  { els: [w('stars', 0), st("NATURE FOLLOWS RULES", 9, { px: 66, col: G })] },
  { els: [w('paris', 3, { t0: 5 }), st("REASON", 3, { px: 86, col: Y }), sub("A FAIRER SOCIETY?", 8, { px: 64, col: G })] },
  { els: [w('scriptorium', 0), st("JOHN LOCKE", 2, { px: 86, col: Y }), sub("LIFE · LIBERTY · PROPERTY", 11, { px: 53, col: G })] },
  { els: [w('castle', 1), st("CONSENT OF THE PEOPLE", 5, { px: 63, col: Y }), sub("OR REPLACE IT", 15, { px: 64, col: R })] },
  { els: [w('paris', 4, { t0: 5 }), st("VOLTAIRE", 1, { px: 86, col: Y }), sub("FREE SPEECH", 5, { px: 64, col: G })] },
  { els: [w('constantinople', 2), st("MONTESQUIEU", 0, { px: 86, col: Y }), sub("SPLIT THE POWER", 3, { px: 64, col: G })] },
  { els: [w('press', 0), st("THE ENCYCLOPÉDIE", 12, { px: 83, col: Y })] },
  { els: [w('paris', 3, { t0: 10 }), st("READ · ARGUE · SHARE", 5, { px: 66, col: Y })] },
  { els: [w('junks', 3), st("ADAM SMITH", 0, { px: 86, col: Y }), sub("TRADE + MARKETS", 4, { px: 64, col: G })] },
  { els: [w('medtown', 2), st("LEFT OUT", 6, { px: 86, col: R }), sub("WOMEN · POOR · ENSLAVED", 8, { px: 57, col: O })] },
  { els: [w('scriptorium', 1), st("MARY WOLLSTONECRAFT", 0, { px: 70, col: Y }), sub("THE SAME EDUCATION", 9, { px: 64, col: G })] },
  { els: [w('caribbean', 0, { wx: 'storm' }), { t: 'shade', a: 0.3 }, st("STILL ENSLAVED", 6, { px: 86, col: R }), sub("MILLIONS OF AFRICANS", 3, { px: 64, col: O })] },
  { els: [w('press', 1), st("LIBERTY · RIGHTS · EQUALITY", 5, { px: 49, col: Y })] },
  { els: [w('paris', 0), st("START FIGHTING", 7, { px: 86, col: R })] },
  { els: [w('paris', 1), st('EPISODE 70', 0, { y: 380, px: 80, col: R }), ttl("REVOLUTIONS", 96, 560)] }
];
export const CLK = ["AD 1700s", "THE STORY OF US", "AD 1600–1700s", "AD 1700s", "AD 1689", "AD 1689", "AD 1730s", "AD 1748", "1751–1772", "AD 1700s", "AD 1776", "AD 1700s", "AD 1792", "AD 1700s", "AD 1700s", "AD 1770s", "COMING NEXT"];
