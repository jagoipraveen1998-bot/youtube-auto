const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('icecamp', 6), st("OUR OLDEST FRIENDS", 3, { px: 78, col: Y })] },
  { els: [w('icecamp', 4, { dog: 1 }), st('EPISODE 16', 0, { col: R }), ttl("THE FIRST DOGS", 100)] },
  { els: [w('icecamp', 5), st("CHIHUAHUA", 6, { px: 86, col: Y }), sub("GREAT DANE", 9, { px: 64, col: O })] },
  { els: [w('icecamp', 4), st("WILD WOLF > DOG?", 5, { px: 86, col: Y })] },
  { els: [w('icecamp', 3, { one: 1 }), st("THE LESS FEARFUL WOLVES", 9, { px: 61, col: Y })] },
  { els: [w('icecamp', 3, { t0: 5 }), st("SCRAPS TO EAT", 6, { px: 86, col: O }), sub("ALARM + HUNTING PARTNER", 13, { px: 61, col: G })] },
  { els: [w('icecamp', 4, { dog: 1, t0: 3 }), st("THE FRIENDLIEST STAYED", 4, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 100, lat: 60, ice: 1, R: 42 }), st("SIBERIA?", 9, { px: 86, col: Y }), sub("~23,000 YEARS AGO", 11, { px: 64, col: B })] },
  { els: [w('globe', 0, { lon: 34, lat: 39, R: 38 }), st("OLDEST DOG DNA", 6, { px: 86, col: Y }), sub("TURKEY · ~15,800 YEARS", 12, { px: 64, col: G })] },
  { els: [w('icecamp', 6, { t0: 5 }), st("BEFORE ANY OTHER ANIMAL", 12, { px: 61, col: O })] },
  { els: [w('globe', 0, { lon: 10, lat: 50, R: 36 }), st("GERMANY", 1, { px: 86, col: Y }), sub("BURIED WITH TWO PEOPLE", 10, { px: 64, col: O })] },
  { els: [w('icecamp', 4, { dog: 1, pup: 1 }), st("A SICK PUPPY", 3, { px: 86, col: Y })] },
  { els: [w('icecamp', 6, { wx: 'snow', t0: 2, kid: 1 }), st("PEOPLE CARED FOR IT", 12, { px: 74, col: G })] },
  { els: [w('icecamp', 6, { t0: 7, kid: 1 }), st("A FAMILY MEMBER", 8, { px: 86, col: Y })] },
  { els: [w('icecamp', 6, { walk: 1 }), st("HERD · HUNT · GUARD", 4, { px: 74, col: Y })] },
  { els: [w('globe', 0, { lon: -160, lat: 62, ice: 1, shelf: 1, R: 40 }), st("A NEW CONTINENT", 6, { px: 86, col: B })] },
  { els: [w('globe', 0, { lon: -165, lat: 60, ice: 1, shelf: 1, path: 'am', R: 42 }), st('EPISODE 17', 0, { y: 380, px: 80, col: R }), ttl("REACHING THE AMERICAS", 67, 560)] }
];
export const CLK = ["BEFORE FARMING", "THE STORY OF US", "TODAY", "THE ICE AGE", "THE ICE AGE", "THE ICE AGE", "GENERATIONS", "23,000 YEARS AGO", "AD 2026", "15,800 YEARS AGO", "14,000 YEARS AGO", "14,000 YEARS AGO", "14,000 YEARS AGO", "14,000 YEARS AGO", "AFTER THE ICE AGE", "THE ICE AGE", "COMING NEXT"];
