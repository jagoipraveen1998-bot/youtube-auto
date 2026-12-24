const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('colony', 1), st("\"THAT SMALL BLUE STAR\"", 16, { px: 64, col: B })] },
  { els: [w('colony', 0), st('EPISODE 16', 0, { col: R }), ttl("BORN ON MARS", 104)] },
  { els: [w('space', 3), st("A GUESS", 11, { px: 86, col: O })] },
  { els: [w('space', 0), st("FIRST PEOPLE ON MARS?", 1, { px: 67, col: Y })] },
  { els: [w('stars', 0), st("7 MONTHS · ONE WAY", 4, { px: 78, col: Y })] },
  { els: [w('colony', 0, { t0: 4 }), st("NO AIR TO BREATHE", 9, { px: 82, col: R })] },
  { els: [w('space', 3, { t0: 4 }), st("COLDER THAN ANTARCTICA", 2, { px: 64, col: B }), sub("RADIATION", 8, { px: 64, col: R })] },
  { els: [w('space', 4), st("WAIT 6–44 MINUTES", 9, { px: 82, col: Y })] },
  { els: [w('colony', 1, { t0: 3 }), st("DOMES · TUNNELS · PINK FARMS", 10, { px: 50, col: Y })] },
  { els: [w('colony', 1, { t0: 6 }), st("1/3 OF YOUR WEIGHT", 9, { px: 78, col: Y })] },
  { els: [w('lab', 3), st("NEVER BEEN TRIED", 13, { px: 86, col: R })] },
  { els: [w('colony', 1, { t0: 1 }), st("TALL + THIN?", 3, { px: 86, col: O }), sub("TOO WEAK FOR EARTH?", 9, { px: 64, col: R })] },
  { els: [w('colony', 0, { t0: 8 }), st("\"MARTIANS\"?", 13, { px: 86, col: Y })] },
  { els: [w('cosmos', 1), st("IN CASE SOMETHING HAPPENS", 7, { px: 56, col: O })] },
  { els: [w('jungle', 0), st("EARTH IS KINDER", 8, { px: 86, col: G })] },
  { els: [w('colony', 0, { t0: 2 }), st("NOT PLAN B", 4, { px: 86, col: R }), sub("THE NEXT ADVENTURE", 12, { px: 64, col: G })] },
  { els: [w('nile', 0), st('EPISODE 17', 0, { y: 380, px: 80, col: R }), ttl("12,000 YEARS FROM NOW", 67, 560)] }
];
export const CLK = ["2200?", "THE STORY OF TOMORROW", "FROM HERE ON", "THE 2040s?", "THE JOURNEY", "MARS", "MARS", "SAY HELLO", "2200", "2200", "NOBODY KNOWS", "2200", "2200", "THE REASON", "BUT", "2200", "COMING NEXT"];
