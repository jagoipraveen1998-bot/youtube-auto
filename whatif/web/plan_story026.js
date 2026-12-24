const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('bronze', 0), st("SOFT + SOFT = HARD", 1, { px: 78, col: Y })] },
  { els: [w('bronze', 4), st('EPISODE 26', 0, { col: R }), ttl("THE BRONZE AGE", 100)] },
  { els: [w('savanna', 12, { t0: 1 }), st("TOOLS OF STONE", 10, { px: 86, col: O })] },
  { els: [w('bronze', 3), st("GREEN ROCK + FIRE", 6, { px: 82, col: G }), sub("= COPPER", 16, { px: 64, col: O })] },
  { els: [w('bronze', 1), st("SHINY", 2, { px: 86, col: O }), sub("BUT SOFT", 9, { px: 64, col: R })] },
  { els: [w('bronze', 1, { t0: 4 }), st("COPPER + A LITTLE TIN", 12, { px: 67, col: Y }), sub("= BRONZE", 16, { px: 64, col: O })] },
  { els: [w('bronze', 4, { t0: 3 }), st("HARDER", 3, { px: 86, col: Y }), sub("POURED INTO MOLDS", 12, { px: 64, col: O })] },
  { els: [w('bronze', 2), st("AXES · SWORDS · HELMETS", 5, { px: 61, col: Y }), sub("JEWELRY + STATUES", 11, { px: 64, col: G })] },
  { els: [w('bronze', 1, { t0: 7 }), st("TIN IS RARE", 6, { px: 86, col: R })] },
  { els: [w('globe', 0, { lon: 35, lat: 38, spin: 5 }), st("GREAT TRADE NETWORKS", 8, { px: 70, col: Y }), sub("MINES · PORTS · CITIES", 11, { px: 64, col: G })] },
  { els: [w('collapse', 2, { wx: 'wind', day: 1 }), st("COPPER · TIN · GLASS", 2, { px: 70, col: O }), sub("TIMBER · WINE", 6, { px: 64, col: G })] },
  { els: [w('tablet', 0), st("KINGS WROTE LETTERS", 2, { px: 74, col: Y }), sub("GIFTS + MARRIAGES", 7, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 28, lat: 34, R: 40 }), st("A CONNECTED WORLD", 5, { px: 82, col: Y })] },
  { els: [w('globe', 0, { lon: 32, lat: 34, R: 35 }), st("EGYPT · HITTITES · BABYLON", 0, { px: 54, col: Y }), sub("MYCENAE · CRETE", 7, { px: 64, col: B })] },
  { els: [w('collapse', 0), st("IT CAN FALL TOGETHER", 9, { px: 70, col: R })] },
  { els: [w('shang', 1), st('EPISODE 27', 0, { y: 380, px: 80, col: R }), ttl("EARLY CHINA", 100, 560)] }
];
export const CLK = ["3000 BC", "THE STORY OF US", "THE STONE AGE", "THE FIRST METAL", "COPPER", "3000 BC", "3000 BC", "THE BRONZE AGE", "ONE PROBLEM", "THE BRONZE AGE", "THE MEDITERRANEAN", "ROYAL MAIL", "THE BRONZE AGE", "1400 BC", "1200 BC", "COMING NEXT"];
