const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('medtown', 0, { dark: true }), st("ABOUT 5 YEARS", 2, { px: 86, col: Y }), sub("1 IN 3 PEOPLE OR MORE", 10, { px: 64, col: R })] },
  { els: [w('medtown', 1, { dark: true }), st('EPISODE 54', 0, { col: R }), ttl("THE BLACK DEATH", 93)] },
  { els: [w('medtown', 2, { dark: true }), st("A TINY BACTERIUM", 5, { px: 86, col: Y }), sub("CARRIED BY FLEAS", 12, { px: 64, col: O })] },
  { els: [w('steppe', 1), st("CENTRAL ASIA", 10, { px: 86, col: Y }), sub("LATE 1330s", 14, { px: 64, col: O })] },
  { els: [w('sea', 0, { wx: 'mist' }), st("OCTOBER 1347", 7, { px: 86, col: R }), sub("SHIPS REACH SICILY", 10, { px: 64, col: Y })] },
  { els: [w('constantinople', 3), { t: 'shade', a: 0.3 }, st("EUROPE · MIDDLE EAST · AFRICA", 5, { px: 48, col: R })] },
  { els: [w('medtown', 1, { wx: 'rain', dark: true, t0: 6 }), st("EMPTY VILLAGES", 4, { px: 86, col: V2 })] },
  { els: [w('stars', 0), st("NOBODY KNEW ABOUT GERMS", 1, { px: 61, col: Y }), sub("BAD AIR? THE STARS?", 7, { px: 64, col: B })] },
  { els: [w('medtown', 3, { dark: true }), st("JEWISH PEOPLE BLAMED", 6, { px: 70, col: O }), sub("THEY WERE INNOCENT", 13, { px: 64, col: Y })] },
  { els: [w('medtown', 2, { wx: 'mist' }), st("SOMETHING THAT HELPED", 4, { px: 67, col: G })] },
  { els: [w('constantinople', 0), st("WAIT 30 DAYS", 12, { px: 86, col: Y })] },
  { els: [w('sea', 2), st("40 DAYS = QUARANTA", 3, { px: 78, col: Y }), sub("“QUARANTINE”", 13, { px: 64, col: G })] },
  { els: [w('medtown', 0), st("FEWER WORKERS", 6, { px: 86, col: O }), sub("BETTER PAY", 16, { px: 64, col: G })] },
  { els: [w('castle', 3), st("SERFDOM BREAKS DOWN", 7, { px: 74, col: G })] },
  { els: [w('medtown', 2, { t0: 6 }), st("ANTIBIOTICS TREAT IT", 9, { px: 70, col: G })] },
  { els: [w('chola', 2), st("SOUTHERN INDIA", 2, { px: 86, col: Y })] },
  { els: [w('chola', 0), st('EPISODE 55', 0, { y: 380, px: 80, col: R }), ttl("THE CHOLA EMPIRE", 88, 560)] }
];
export const CLK = ["AD 1347–1352", "THE STORY OF US", "YERSINIA PESTIS", "AD 1338", "OCT 1347", "AD 1348", "AD 1349", "AD 1349", "AD 1349", "AD 1370s", "AD 1377", "AD 1400s", "AD 1351", "AD 1400s", "NOW", "AD 1025", "COMING NEXT"];
