const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('india', 3), st('HE WON', 2, { px: 80, until: 12 }), st('THEN REGRETTED IT', 12, { px: 64, col: '#b07ae0' })] },
  { els: [w('india', 0), st('EPISODE 35', 0, { col: '#ff3b3b' }), { t: 'text', s: 'THE BUDDHA & ASHOKA', y: 520, px: 66, col: '#ffc43d' }] },
  { els: [w('india', 3, { t0: 6 }), st('SIDDHARTHA GAUTAMA', 10, { px: 56, col: '#ffc43d' }), st('LUMBINI · NEPAL', 15, { y: 450, px: 54 })] },
  { els: [w('india', 0, { t0: 3 }), st('A PRINCE', 2, { px: 74 }), st('WHY DO WE SUFFER?', 13, { y: 450, px: 58, col: '#b07ae0' })] },
  { els: [w('india', 3, { wx: 'mist', t0: 12 }), st('HE LEFT THE PALACE', 1, { px: 60 })] },
  { els: [w('india', 2), st('BODH GAYA', 4, { px: 74 }), st('THE BUDDHA', 15, { y: 450, px: 74, col: '#ffc43d' })] },
  { els: [w('india', 2, { t0: 8 }), st('THE MIDDLE WAY', 3, { px: 70, col: '#3ddc84' })] },
  { els: [w('wheels', 2), st('MAURYA EMPIRE', 2, { px: 70, col: '#ffc43d' }), st('CHANDRAGUPTA', 0, { y: 450, px: 56 })] },
  { els: [w('india', 1, { t0: 4 }), st('ASHOKA', 1, { px: 100, col: '#ffc43d' })] },
  { els: [w('sea', 2, { wx: 'wind' }), st('KALINGA · 261 BC', 3, { px: 64, col: '#ff3b3b' })], red: 0.2 },
  { els: [w('india', 3, { t0: 18 }), { t: 'shade', a: 0.35 }, st('100,000 KILLED', 4, { px: 70, col: '#ff3b3b' }), st('HIS OWN WORDS', 0, { y: 450, px: 54 })] },
  { els: [w('india', 2, { t0: 14 }), st('DEEP SORROW', 3, { px: 74, col: '#b07ae0' })] },
  { els: [w('india', 1), st('DHAMMA', 12, { px: 90, col: '#ffc43d' }), st('KINDNESS · HONESTY · RESPECT', 15, { y: 450, px: 46, col: '#3ddc84' })] },
  { els: [w('india', 0, { t0: 6 }), st('EDICTS ON PILLARS', 3, { px: 62, col: '#ffc43d' })] },
  { els: [w('sea', 1), st('TO SRI LANKA', 6, { px: 70, col: '#3ddc84' })] },
  { els: [w('india', 1, { t0: 10 }), st("INDIA'S NATIONAL EMBLEM", 5, { px: 54, col: '#ffc43d' }), st('+ THE WHEEL ON THE FLAG', 11, { y: 450, px: 52 })] },
  { els: [w('stars', 0), st('EPISODE 36', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'THE FIRST EMPEROR OF CHINA', y: 560, px: 56, col: '#ffc43d' }] },
];
export const CLK = ['261 BC', 'THE STORY OF US', '500 BC', '500 BC', '500 BC', '500 BC', '500 BC', '321 BC', '268 BC', '261 BC', '261 BC', '260 BC', '260 BC', '250 BC', '250 BC', 'NOW', 'COMING NEXT'];
