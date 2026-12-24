const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('rome', 1), st('UNBEATABLE?', 4, { px: 80, col: Y }), sub('SLOWLY FELL APART', 10, { col: R })] },
  { els: [w('rome', 0), st('EPISODE 45', 0, { col: R }), ttl('THE FALL OF ROME', 80)] },
  { els: [w('rome', 1, { t0: 8 }), st('TOO BIG', 7, { px: 90, col: O })] },
  { els: [w('rome', 3), st('AD 395: SPLIT', 2, { px: 70 }), sub('WEST | EAST', 11, { px: 74, col: Y })] },
  { els: [w('rome', 2), st('MONEY LOSING VALUE', 5, { px: 58, until: 10, col: O }), st('HIGH TAXES', 10, { px: 70, until: 14, col: O }), st('ARMY STRETCHED THIN', 15, { px: 56, col: R })] },
  { els: [w('rome', 0, { t0: 6 }), st('RULER AFTER RULER', 0, { px: 60 }), sub('CIVIL WARS', 7, { col: R })] },
  { els: [w('china', 1, { t0: 10 }), st('THE HUNS', 2, { px: 90, col: O }), sub('PUSHING OTHERS WEST', 8, { px: 52 })] },
  { els: [w('alps', 1, { plain: true }), st('GOTHS · VANDALS', 3, { px: 64, col: Y }), sub('ALLIES + ENEMIES', 9)] },
  { els: [w('rome', 3, { t0: 8 }), { t: 'shade', a: 0.3 }, st('AD 410', 1, { px: 100, col: R }), sub('FIRST TIME IN 800 YEARS', 13, { px: 50 })], red: 0.2 },
  { els: [w('rome', 1, { wx: 'rain', t0: 16 }), { t: 'shade', a: 0.35 }, st('AD 455', 1, { px: 100, col: R }), sub('LOOTED AGAIN', 5)], red: 0.2 },
  { els: [w('alps', 0, { wx: 'snow', plain: true }), st('RELYING ON OUTSIDERS', 6, { px: 56, col: O })] },
  { els: [w('rome', 0, { t0: 12 }), st('AD 476', 2, { px: 100, col: Y }), sub('THE LAST WESTERN EMPEROR', 10, { px: 46, col: R })] },
  { els: [w('rome', 2, { t0: 8 }), st('NO REPLACEMENT', 3, { px: 64 })] },
  { els: [w('rome', 1, { wx: 'mist', t0: 22 }), { t: 'shade', a: 0.3 }, st('THE WEST ENDS', 7, { px: 70, col: R })] },
  { els: [w('constantinople', 0), st('THE EAST CARRIED ON', 6, { px: 58, col: G }), sub('CONSTANTINOPLE', 14, { col: Y })] },
  { els: [w('constantinople', 3), st('~1,000 MORE YEARS', 5, { px: 62, col: Y })] },
  { els: [w('constantinople', 1), st('EPISODE 46', 0, { y: 380, px: 80, col: R }), ttl('THE BYZANTINE EMPIRE', 64, 560)] }
];
export const CLK = ["AD 100", "THE STORY OF US", "AD 300s", "AD 395", "AD 400", "AD 400", "AD 375", "AD 400", "AD 410", "AD 455", "AD 460", "AD 476", "AD 476", "AD 476", "AD 476", "AD 476–1453", "COMING NEXT"];
