const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('medtown', 1), st("ONE GUNSHOT", 1, { px: 86, col: R })] },
  { els: [w('front', 1), st('EPISODE 80', 0, { col: R }), ttl("WORLD WAR ONE", 104)] },
  { els: [w('globe', 0, { lon: 15, lat: 48, spin: 8 }), st("ALLIANCES", 10, { px: 86, col: Y }), sub("+ AN ARMS RACE", 12, { px: 64, col: R })] },
  { els: [w('paris', 1), st("SARAJEVO", 15, { px: 86, col: R })] },
  { els: [w('rail', 1), st("\"OVER BY CHRISTMAS\"", 15, { px: 74, col: Y })] },
  { els: [w('front', 0), st("THE TRENCHES", 11, { px: 86, col: Y }), sub("HUNDREDS OF KM", 15, { px: 64, col: O })] },
  { els: [w('front', 1, { t0: 5 }), st("NO MAN'S LAND", 12, { px: 86, col: R })] },
  { els: [w('front', 1, { t0: 10, wx: 'rain' }), { t: 'shade', a: 0.15 }, st("GUNS · TANKS · POISON GAS", 5, { px: 56, col: R })] },
  { els: [w('front', 2), st("THE SOMME", 5, { px: 86, col: Y }), sub("1 MILLION+ KILLED OR WOUNDED", 9, { px: 50, col: R })] },
  { els: [w('india', 1), st("1 MILLION+ FROM INDIA", 8, { px: 67, col: Y }), sub("70,000+ DIED", 15, { px: 64, col: R })] },
  { els: [w('mill', 0), st("MILLIONS OF WOMEN", 2, { px: 82, col: Y })] },
  { els: [w('fjord', 0, { wx: 'snow' }), st("RUSSIA: REVOLUTION", 3, { px: 78, col: R }), sub("AMERICA JOINS", 15, { px: 64, col: B })] },
  { els: [w('front', 2, { t0: 5 }), st("11 NOVEMBER 1918", 6, { px: 86, col: Y }), sub("SILENCE", 3, { px: 64, col: B })] },
  { els: [w('front', 2, { t0: 10 }), st("10 MILLION SOLDIERS DEAD", 1, { px: 58, col: R }), sub("+ MILLIONS OF CIVILIANS", 9, { px: 61, col: O })] },
  { els: [w('globe', 0, { lon: 25, lat: 45, spin: 8 }), st("4 EMPIRES COLLAPSED", 0, { px: 74, col: Y })] },
  { els: [w('lab', 5), st("SOMETHING DEADLIER", 7, { px: 78, col: R })] },
  { els: [w('lab', 5, { t0: 6 }), st('EPISODE 81', 0, { y: 380, px: 80, col: R }), ttl("THE 1918 FLU", 100, 560)] }
];
export const CLK = ["SUMMER 1914", "THE STORY OF US", "1914", "28 JUNE 1914", "AUGUST 1914", "1914–1918", "1914–1918", "1916", "1916", "1914–1918", "1914–1918", "1917", "11 NOV 1918", "1918", "1918", "1918", "COMING NEXT"];
