const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 5), st("MORE THAN EVER BEFORE", 9, { px: 67, col: Y })] },
  { els: [w('india', 0), st('EPISODE 14', 0, { col: R }), ttl("THE MOST CROWDED DAY", 70)] },
  { els: [w('egypt', 3), st("MORE EVERY YEAR", 12, { px: 86, col: Y })] },
  { els: [w('city', 1), st("1 BILLION → 8 BILLION", 1, { px: 67, col: Y })] },
  { els: [w('space', 7), st("PEAK: ~10.3 BILLION", 5, { px: 74, col: Y })] },
  { els: [w('futcity', 0), st("THEN IT GOES DOWN", 10, { px: 82, col: B })] },
  { els: [w('robot', 0), st("FEWER CHILDREN", 10, { px: 86, col: Y })] },
  { els: [w('india', 3, { plain: 1 }), st("SCHOOL + HEALTHY BABIES", 4, { px: 61, col: G })] },
  { els: [w('city', 3), st("60+ COUNTRIES: PAST THE PEAK", 3, { px: 50, col: Y }), sub("JAPAN · ITALY · CHINA", 12, { px: 64, col: B })] },
  { els: [w('robot', 0, { t0: 3 }), st("LIKELY", 0, { px: 86, col: Y }), sub("MORE 65+ THAN UNDER 18", 10, { px: 64, col: O })] },
  { els: [w('futcity', 0, { t0: 5 }), st("MORE WALKING STICKS", 2, { px: 74, col: Y })] },
  { els: [w('robot', 2), st("WHO WILL CARE?", 5, { px: 86, col: R })] },
  { els: [w('jungle', 0), st("SPACE FOR NATURE", 5, { px: 86, col: G }), sub("EMPTY VILLAGES", 14, { px: 64, col: O })] },
  { els: [w('stars', 0), st("PEAK: LIKELY", 7, { px: 86, col: Y }), sub("THE YEAR: A GUESS", 13, { px: 64, col: O })] },
  { els: [w('futcity', 1), st("SMALL CHANGE = EVERYTHING", 1, { px: 56, col: Y })] },
  { els: [w('robot', 0, { t0: 6 }), st("DECIDED AT HOME", 11, { px: 86, col: G })] },
  { els: [w('green', 2), st('EPISODE 15', 0, { y: 380, px: 80, col: R }), ttl("TWO EARTHS", 100, 560)] }
];
export const CLK = ["THE 2080s", "THE STORY OF TOMORROW", "ALL OF HISTORY", "1800 → 2022", "MID 2080s", "AFTER THE PEAK", "WHY?", "WHY?", "TODAY", "LATE 2070s", "LATE 2070s", "THE QUESTION", "TWO SIDES", "HOW SURE?", "IT DEPENDS", "IT DEPENDS", "COMING NEXT"];
