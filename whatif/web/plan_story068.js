const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('army', 0, { kind: 'persia' }), st("A COMPANY WITH AN ARMY", 2, { px: 60, col: Y })] },
  { els: [w('caribbean', 0), st('EPISODE 68', 0, { col: R }), ttl("THE EAST INDIA COMPANY", 68)] },
  { els: [w('castle', 0), st("31 DEC 1600", 0, { px: 86, col: Y }), sub("QUEEN ELIZABETH I", 9, { px: 64, col: O })] },
  { els: [w('taj', 3), st("THEY ASKED PERMISSION", 8, { px: 63, col: Y })] },
  { els: [w('silkroad', 2), st("COTTON · SILK · INDIGO", 3, { px: 60, col: Y }), sub("THEN TEA", 9, { px: 64, col: G })] },
  { els: [w('chola', 3), st("FORT ST GEORGE", 5, { px: 86, col: Y }), sub("NOW CHENNAI", 16, { px: 64, col: G })] },
  { els: [w('army', 1, { kind: 'persia' }), st("SOLDIERS", 7, { px: 86, col: O }), sub("THEN LAND", 15, { px: 64, col: R })] },
  { els: [w('army', 2, { kind: 'persia', wx: 'rain' }), st("PLASSEY · 1757", 3, { px: 86, col: Y }), sub("A SECRET DEAL", 13, { px: 64, col: R })] },
  { els: [w('india', 0), st("TAXES FROM MILLIONS", 4, { px: 70, col: O })] },
  { els: [w('india', 2), { t: 'shade', a: 0.4 }, st("BENGAL FAMINE · 1770", 3, { px: 66, col: R }), sub("MILLIONS DIED", 8, { px: 64, col: R })] },
  { els: [w('army', 0, { kind: 'persia', t0: 6 }), st("200,000+ MEN", 7, { px: 86, col: Y }), sub("MOST WERE INDIAN", 12, { px: 64, col: O })] },
  { els: [w('india', 1, { wx: 'wind' }), st("1857", 7, { px: 86, col: Y }), sub("A HUGE UPRISING", 10, { px: 64, col: R })] },
  { els: [w('taj', 1, { wx: 'storm' }), { t: 'shade', a: 0.25 }, st("CRUSHED", 2, { px: 86, col: R })] },
  { els: [w('castle', 1), st("1858", 1, { px: 86, col: Y }), sub("BRITAIN TAKES CONTROL", 5, { px: 63, col: R })] },
  { els: [w('taj', 0, { wx: 'mist' }), st("FREE IN 1947", 7, { px: 86, col: G })] },
  { els: [w('paris', 0), st("WHO GAVE KINGS THE RIGHT?", 9, { px: 53, col: Y })] },
  { els: [w('paris', 3), st('EPISODE 69', 0, { y: 380, px: 80, col: R }), ttl("THE ENLIGHTENMENT", 80, 560)] }
];
export const CLK = ["AD 1800", "THE STORY OF US", "31 DEC 1600", "AD 1608", "AD 1600s", "AD 1639", "AD 1740s", "23 JUNE 1757", "AD 1765", "AD 1770", "AD 1800", "AD 1857", "AD 1858", "AD 1858", "AD 1947", "AD 1700s", "COMING NEXT"];
