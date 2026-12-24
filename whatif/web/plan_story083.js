const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('front', 1), st("THE DEADLIEST WAR", 5, { px: 82, col: R })] },
  { els: [w('front', 3), st('EPISODE 83', 0, { col: R }), ttl("WORLD WAR TWO", 104)] },
  { els: [w('city', 4), st("THE NAZIS DESTROY DEMOCRACY", 6, { px: 52, col: R })] },
  { els: [w('front', 1, { t0: 5 }), st("1 SEPTEMBER 1939", 2, { px: 86, col: Y }), sub("POLAND INVADED", 9, { px: 64, col: R })] },
  { els: [w('globe', 0, { lon: 12, lat: 50, spin: 6 }), st("EUROPE OCCUPIED", 5, { px: 86, col: R })] },
  { els: [w('junks', 0), st("CHINA", 6, { px: 86, col: O }), sub("THE PACIFIC", 12, { px: 64, col: R })] },
  { els: [w('globe', 0, { lon: 60, lat: 40, spin: 40 }), st("1941", 1, { px: 86, col: Y }), sub("THE WHOLE WORLD AT WAR", 15, { px: 64, col: R })] },
  { els: [w('india', 2, { t0: 1 }), { t: 'shade', a: 0.45 }, st("NOT ON THE BATTLEFIELD", 5, { px: 64, col: R })] },
  { els: [w('blast', 1), st("6 MILLION JEWISH PEOPLE MURDERED", 3, { px: 44, col: R }), sub("THE HOLOCAUST", 11, { px: 64, col: Y })] },
  { els: [w('blast', 1, { t0: 6 }), st("AND MANY OTHERS", 11, { px: 86, col: O })] },
  { els: [w('india', 1), st("2 MILLION+ INDIANS SERVED", 3, { px: 56, col: Y })] },
  { els: [w('green', 2), st("BENGAL FAMINE · 1943", 1, { px: 70, col: R }), sub("~3 MILLION DIED", 9, { px: 64, col: O })] },
  { els: [w('strait', 1), st("D-DAY · JUNE 1944", 5, { px: 82, col: Y })] },
  { els: [w('front', 3, { t0: 5 }), st("MAY 1945", 1, { px: 86, col: Y }), sub("GERMANY SURRENDERS", 5, { px: 64, col: G })] },
  { els: [w('front', 2), st("60 MILLION+ DEAD", 0, { px: 86, col: R }), sub("MOST: CIVILIANS", 7, { px: 64, col: O })] },
  { els: [w('blast', 3), st("A NEW KIND OF WEAPON", 15, { px: 70, col: R })] },
  { els: [w('blast', 0), st('EPISODE 84', 0, { y: 380, px: 80, col: R }), ttl("THE ATOMIC AGE", 100, 560)] }
];
export const CLK = ["1939–1945", "THE STORY OF US", "1933–1939", "1 SEPT 1939", "1940", "1937–1941", "1941", "THE DARKEST PART", "1941–1945", "1941–1945", "1939–1945", "BENGAL · 1943", "JUNE 1944", "MAY 1945", "1945", "1945", "COMING NEXT"];
