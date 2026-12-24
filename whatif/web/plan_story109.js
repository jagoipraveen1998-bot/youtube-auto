const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('colony', 2), st("IMAGINE WAKING UP HERE", 0, { px: 64, col: Y })] },
  { els: [w('space', 2), st('EPISODE 9', 0, { col: R }), ttl("A HOME ON THE MOON", 78)] },
  { els: [w('space', 0), st("AMERICA + CHINA", 0, { px: 86, col: Y })] },
  { els: [w('space', 0, { still: 1 }), st("INDIA ON THE MOON · 2040", 1, { px: 58, col: G })] },
  { els: [w('colony', 2, { t0: 4 }), st("LIKELY", 0, { px: 86, col: Y }), sub("TEAMS STAY FOR MONTHS", 5, { px: 64, col: B })] },
  { els: [w('space', 6), st("NO AIR · NO WEATHER", 7, { px: 74, col: R })] },
  { els: [w('optics', 1), st("2-WEEK DAYS", 4, { px: 86, col: Y }), sub("2-WEEK NIGHTS", 9, { px: 64, col: B })] },
  { els: [w('stars', 0), st("ROCKS LIKE BULLETS", 4, { px: 78, col: R })] },
  { els: [w('colony', 2, { t0: 7 }), st("UNDER MOON DUST", 7, { px: 86, col: Y })] },
  { els: [w('optics', 1, { t0: 4 }), st("SIGNS OF ICE", 21, { px: 86, col: B })] },
  { els: [w('colony', 1), st("WATER · AIR · FUEL", 2, { px: 78, col: G })] },
  { els: [w('space', 2, { t0: 4 }), st("1/6 OF YOUR WEIGHT", 5, { px: 78, col: Y })] },
  { els: [w('colony', 2, { t0: 2 }), st("A GUESS", 1, { px: 86, col: O }), sub("NO MOON BABIES YET", 4, { px: 64, col: R })] },
  { els: [w('space', 2, { wave: 1 }), st("NOBODY OWNS THE MOON", 5, { px: 70, col: Y })] },
  { els: [w('colony', 2, { t0: 5 }), st("REMEMBER IT", 4, { px: 86, col: O })] },
  { els: [w('space', 7, { lon: 78 }), st("NO BORDERS", 8, { px: 86, col: G })] },
  { els: [w('india', 5), st('EPISODE 10', 0, { y: 380, px: 80, col: R }), ttl("INDIA AT 100", 100, 560)] }
];
export const CLK = ["THE 2040s", "THE STORY OF TOMORROW", "AROUND 2030", "BY 2040", "THE 2040s", "THE MOON", "THE MOON", "THE MOON", "THE FIRST HOMES", "THE SOUTH POLE", "ICE IS LIFE", "THE MOON", "NOT THIS CENTURY", "1967 TREATY", "WHEN WE GET THERE", "FROM THE MOON", "COMING NEXT"];
