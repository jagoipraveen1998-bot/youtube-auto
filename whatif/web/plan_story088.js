const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('space', 2), st("ONLY 12 PEOPLE", 5, { px: 86, col: Y })] },
  { els: [w('space', 6), st('EPISODE 88', 0, { col: R }), ttl("THE MOON LANDING", 88)] },
  { els: [w('digital', 3), st("400,000 PEOPLE", 1, { px: 86, col: Y })] },
  { els: [w('space', 0, { still: 1 }), st("3 ASTRONAUTS DIED", 6, { px: 82, col: R })] },
  { els: [w('space', 0), st("16 JULY 1969", 2, { px: 86, col: Y }), sub("36 FLOORS TALL", 13, { px: 64, col: O })] },
  { els: [w('space', 5), st("ARMSTRONG · ALDRIN · COLLINS", 3, { px: 50, col: Y })] },
  { els: [w('optics', 1), st("DOWN TO THE SURFACE", 9, { px: 74, col: Y })] },
  { els: [w('space', 6, { t0: 1 }), st("ALARMS!", 5, { px: 86, col: R }), sub("BOULDERS!", 15, { px: 64, col: O })] },
  { els: [w('optics', 1, { t0: 5 }), st("LESS THAN 1 MINUTE OF FUEL", 14, { px: 54, col: R })] },
  { els: [w('space', 2, { t0: 3 }), st("600 MILLION WATCHED", 1, { px: 74, col: Y })] },
  { els: [w('space', 2, { wave: 1 }), st("2½ HOURS OUTSIDE", 5, { px: 86, col: Y }), sub("20+ KG OF ROCK", 14, { px: 64, col: G })] },
  { els: [w('things', 7), st("YOUR PHONE IS FAR STRONGER", 4, { px: 54, col: Y })] },
  { els: [w('space', 6, { t0: 5 }), st("5 MORE LANDINGS", 0, { px: 86, col: Y }), sub("LAST: DEC 1972", 5, { px: 64, col: O })] },
  { els: [w('optics', 1, { t0: 9 }), st("NOBODY WENT BACK", 6, { px: 86, col: R })] },
  { els: [w('space', 7, { lon: 80 }), st("ARTEMIS II · 2026", 13, { px: 82, col: Y }), sub("4 ASTRONAUTS", 4, { px: 64, col: G })] },
  { els: [w('wall', 0), st("A CITY CUT IN TWO", 7, { px: 82, col: R })] },
  { els: [w('wall', 1), st('EPISODE 89', 0, { y: 380, px: 80, col: R }), ttl("THE BERLIN WALL", 93, 560)] }
];
export const CLK = ["1969–1972", "THE STORY OF US", "AD 1960s", "1967", "16 JULY 1969", "JULY 1969", "20 JULY 1969", "20 JULY 1969", "20 JULY 1969", "20 JULY 1969", "JULY 1969", "TODAY", "1969–1972", "50+ YEARS", "APRIL 2026", "1961–1989", "COMING NEXT"];
