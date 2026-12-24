const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const ER = { erupt: true }, EA = { erupt: true, ash: true };
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('silkroad', 0), st('CHINESE SILK IN ROME', 4, { px: 58, col: Y }), sub('NOBODY HAD SEEN CHINA', 10, { px: 50 })] },
  { els: [w('silkroad', 1), st('EPISODE 43', 0, { col: R }), ttl('THE SILK ROAD', 84)] },
  { els: [w('silkroad', 1, { t0: 6 }), st('NOT ONE ROAD', 1, { until: 8 }), st('A WEB OF ROUTES', 8, { px: 64, col: Y }), { t: 'mapdots', at: 12, pts: [[180, 640, 'ROME', 0], [400, 720, '', 0.3], [560, 660, 'SAMARKAND', 0.6], [720, 740, 'KASHGAR', 0.9], [900, 680, 'XI’AN', 1.2]] }] },
  { els: [w('silkroad', 3), st('NAMED IN 1877', 5, { px: 70, col: Y })] },
  { els: [w('china', 1, { wx: 'mist' }), st('138 BC', 1, { px: 90 }), sub('ZHANG QIAN GOES WEST', 11, { px: 52, col: Y })] },
  { els: [w('silkroad', 2), st('“AMAZING HORSES”', 9, { px: 60, col: Y }), sub('TRADE GROWS', 11, { col: G })] },
  { els: [w('silkroad', 0, { t0: 8 }), st('TAKLAMAKAN DESERT', 4, { px: 60, col: O }), sub('KASHGAR · SAMARKAND', 11, { px: 52 })] },
  { els: [w('silkroad', 2, { wx: 'wind', t0: 8 }), st('TRADER TO TRADER', 9, { px: 60 }), sub('PRICE UP EVERY STEP', 12, { px: 54, col: G })] },
  { els: [w('rome', 0), st('ROME TRIED TO BAN SILK', 6, { px: 54, col: R })] },
  { els: [w('silkroad', 3, { t0: 6 }), st('GLASS · GOLD · WOOL · HORSES', 4, { px: 46, col: Y })] },
  { els: [w('silkroad', 1, { t0: 12 }), st('NOT THE BIGGEST THING', 2, { px: 56, col: V2 })] },
  { els: [w('india', 1), st('IDEAS', 0, { px: 100, col: Y }), sub('BUDDHISM: INDIA → CHINA', 2, { px: 50 })] },
  { els: [w('library', 3), st('THE SECRET OF PAPER', 2, { px: 58, col: Y })] },
  { els: [w('sea', 0, { wx: 'wind' }), st('SEA ROUTES', 2, { px: 74, col: B }), sub('ROMAN COINS IN INDIA', 5, { px: 52, col: Y })] },
  { els: [w('silkroad', 0, { t0: 14 }), { t: 'shade', a: 0.3 }, st('DISEASES TOO', 1, { px: 70, col: R })] },
  { els: [w('silkroad', 3, { t0: 12 }), st('1,000+ YEARS', 1, { px: 80, col: Y }), sub('ONE CONNECTED WORLD', 8, { px: 54, col: G })] },
  { els: [w('volcano', 0), st('EPISODE 44', 0, { y: 380, px: 80, col: R }), ttl('POMPEII', 96, 560)] }
];
export const CLK = ["AD 1", "THE STORY OF US", "130 BC–AD 1450", "AD 1877", "138 BC", "126 BC", "AD 100", "AD 100", "AD 14", "AD 100", "AD 100", "AD 100", "AD 750", "AD 100", "AD 160", "130 BC–AD 1450", "COMING NEXT"];
