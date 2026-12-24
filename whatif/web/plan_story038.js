const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
export const V = [
  { els: [w('alps', 0), st('ELEPHANTS OVER SNOW?', 2, { px: 60, col: '#ffc43d' })] },
  { els: [w('alps', 1), st('EPISODE 38', 0, { col: '#ff3b3b' }), { t: 'text', s: 'HANNIBAL', y: 520, px: 96, col: '#ffc43d' }] },
  { els: [w('sea', 1), st('CARTHAGE', 0, { px: 80 }), st('TUNISIA', 9, { y: 450, px: 60, col: '#ffc43d' })] },
  { els: [w('sea', 2, { t0: 6 }), st('THE PUNIC WARS', 3, { px: 66, col: '#ff9f43' })] },
  { els: [w('alps', 2, { wx: 'wind' }), st('A DARING PLAN', 6, { px: 66, col: '#ffc43d' })] },
  { els: [w('alps', 1, { wx: 'wind', t0: 6 }), st('NOT BY SEA', 0, { px: 74, until: 7 }), st('SPAIN → OVER THE ALPS', 7, { px: 56, col: '#ffc43d' })] },
  { els: [w('alps', 0, { wx: 'snow', t0: 6 }), st('218 BC', 1, { px: 90 }), st('~37 ELEPHANTS', 12, { y: 450, px: 64, col: '#ffc43d' })] },
  { els: [w('alps', 2, { wx: 'snow', t0: 8 }), st('SNOW · COLD · CLIFFS', 0, { px: 58, col: '#62c2ff' })] },
  { els: [w('army', 1, { wx: 'wind' }), st('INTO ITALY', 3, { px: 74, col: '#ff9f43' })] },
  { els: [w('army', 0), st('CANNAE · 216 BC', 1, { px: 64, col: '#ff3b3b' }), st('SURROUNDED', 9, { y: 450, px: 66 })] },
  { els: [w('rome', 1, { t0: 18 }), st('STILL STUDIED TODAY', 10, { px: 58, col: '#ffc43d' })] },
  { els: [w('rome', 0), st('BUT NOT ROME ITSELF', 7, { px: 58, col: '#b07ae0' })] },
  { els: [w('army', 0, { wx: 'rain', t0: 6 }), st('SCIPIO', 7, { px: 90, col: '#ffc43d' }), st('ATTACKS CARTHAGE', 11, { y: 450, px: 58 })] },
  { els: [w('wheels', 7), st('ZAMA · 202 BC', 9, { px: 66, col: '#ff3b3b' })] },
  { els: [w('sea', 2, { wx: 'storm', t0: 12 }), { t: 'shade', a: 0.35 }, st('146 BC', 6, { px: 80 }), st('CARTHAGE DESTROYED', 9, { y: 450, px: 56, col: '#ff3b3b' })], red: 0.2 },
  { els: [w('army', 2), st('ROME RULES THE SEA', 2, { px: 60, col: '#ffc43d' }), st('GENERALS > SENATE', 9, { y: 450, px: 56, col: '#ff9f43' })] },
  { els: [w('rome', 3, { t0: 10 }), st('EPISODE 39', 0, { y: 380, px: 80, col: '#ff3b3b' }), { t: 'text', s: 'JULIUS CAESAR', y: 560, px: 82, col: '#ffc43d' }] },
];
export const CLK = ['218 BC', 'THE STORY OF US', '264 BC', '264–146 BC', '218 BC', '218 BC', '218 BC', '218 BC', '218 BC', '216 BC', '216 BC', '216–203 BC', '204 BC', '202 BC', '146 BC', '146 BC', 'COMING NEXT'];
