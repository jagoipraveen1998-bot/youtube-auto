const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('india', 2), st("1 IN 6 PEOPLE ON EARTH", 3, { px: 64, col: Y }), sub("FREE", 11, { px: 64, col: G })] },
  { els: [w('india', 0), st('EPISODE 85', 0, { col: R }), ttl("INDIA'S FREEDOM", 93)] },
  { els: [w('taj', 0), st("~90 YEARS OF CROWN RULE", 2, { px: 61, col: Y })] },
  { els: [w('india', 3), st("INDIAN NATIONAL CONGRESS", 4, { px: 58, col: Y }), sub("SELF-RULE!", 17, { px: 64, col: G })] },
  { els: [w('blast', 1), { t: 'shade', a: 0.2 }, st("JALLIANWALA BAGH", 12, { px: 86, col: R }), sub("HUNDREDS KILLED", 14, { px: 64, col: O })] },
  { els: [w('india', 1), st("MAHATMA GANDHI", 0, { px: 86, col: Y }), sub("WITHOUT VIOLENCE", 6, { px: 64, col: G })] },
  { els: [w('india', 4), st("THE SALT MARCH", 4, { px: 86, col: Y }), sub("24 DAYS TO THE SEA", 6, { px: 64, col: B })] },
  { els: [w('india', 0, { t0: 5 }), st("MANY PATHS TO FREEDOM", 2, { px: 67, col: Y }), sub("+ COUNTLESS OTHERS", 17, { px: 64, col: G })] },
  { els: [w('india', 1, { t0: 7 }), st("BRITAIN WAS EXHAUSTED", 7, { px: 67, col: Y })] },
  { els: [w('globe', 0, { lon: 76, lat: 26, spin: 3 }), st("INDIA + PAKISTAN", 14, { px: 86, col: Y }), sub("A TERRIBLE PRICE", 5, { px: 64, col: R })] },
  { els: [w('rail', 1), { t: 'shade', a: 0.15 }, st("15 MILLION LOST THEIR HOMES", 1, { px: 52, col: R }), sub("PERHAPS 1 MILLION+ KILLED", 12, { px: 56, col: R })] },
  { els: [w('india', 5), st("15 AUGUST 1947", 2, { px: 86, col: Y }), sub("INDEPENDENT", 9, { px: 64, col: G })] },
  { els: [w('india', 0, { t0: 9 }), st("A REPUBLIC", 6, { px: 86, col: Y }), sub("1950", 1, { px: 64, col: G })] },
  { els: [w('india', 3, { t0: 5 }), st("EVERY ADULT COULD VOTE", 3, { px: 64, col: Y }), sub("LARGEST DEMOCRACY", 10, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 30, lat: 5, spin: 16 }), st("DOZENS MORE BECAME FREE", 5, { px: 61, col: G })] },
  { els: [w('lab', 0), st("THE SECRET OF LIFE", 11, { px: 78, col: B })] },
  { els: [w('lab', 3), st('EPISODE 86', 0, { y: 380, px: 80, col: R }), ttl("DNA", 100, 560)] }
];
export const CLK = ["14–15 AUGUST 1947", "THE STORY OF US", "1858–1947", "1885", "1919", "AD 1920s", "1930", "MANY PATHS", "1945", "1947", "1947", "15 AUGUST 1947", "26 JAN 1950", "1951–52", "1947–1977", "1953", "COMING NEXT"];
