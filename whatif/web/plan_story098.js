const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 3), st("WHAT WILL HAPPEN TO US?", 9, { px: 61, col: Y })] },
  { els: [w('digital', 0), st('EPISODE 98', 0, { col: R }), ttl("LIVING WITH AI", 100)] },
  { els: [w('mill', 0), st("THEY SMASHED THE MACHINES", 12, { px: 56, col: R })] },
  { els: [w('city', 0), st("OLD JOBS GONE", 3, { px: 86, col: R }), sub("NEW JOBS CAME", 5, { px: 64, col: G })] },
  { els: [w('digital', 2), st("NOT JUST MUSCLES", 8, { px: 86, col: Y }), sub("THINKING TOO", 13, { px: 64, col: B })] },
  { els: [w('city', 2), st("BIG CHANGES?", 3, { px: 86, col: R }), sub("OR JUST DIFFERENT?", 4, { px: 64, col: G })] },
  { els: [w('stars', 0), st("NOBODY KNOWS FOR SURE", 1, { px: 67, col: Y })] },
  { els: [w('green', 3), st("DOCTORS · FARMERS · BLIND PEOPLE", 4, { px: 44, col: G })] },
  { els: [w('digital', 0, { t0: 5 }), st("ELECTRICITY · WATER · CHIPS", 6, { px: 52, col: Y }), sub("A FEW COMPANIES CONTROL IT", 12, { px: 54, col: O })] },
  { els: [w('space', 7, { lon: 10 }), st("EU AI ACT · 2024", 16, { px: 86, col: Y })] },
  { els: [w('city', 3, { t0: 6 }), st("HOW FAST? HOW SAFE?", 4, { px: 74, col: Y })] },
  { els: [w('digital', 2, { t0: 6 }), st("SOME WORRY", 2, { px: 86, col: R }), sub("OTHERS DISAGREE", 6, { px: 64, col: B })] },
  { els: [w('digital', 6), st("LEARN HOW IT WORKS", 4, { px: 78, col: Y }), sub("KEEP THINKING FOR YOURSELF", 11, { px: 54, col: G })] },
  { els: [w('india', 3, { plain: 1 }), st("BE CURIOUS. BE KIND.", 1, { px: 70, col: Y })] },
  { els: [w('cave', 0), st("FIRE · WRITING · PRINTING", 0, { px: 56, col: O }), sub("TIME + CARE", 18, { px: 64, col: G })] },
  { els: [w('space', 7), st("WHERE MIGHT WE GO?", 9, { px: 78, col: B })] },
  { els: [w('space', 3), st('EPISODE 99', 0, { y: 380, px: 80, col: R }), ttl("THE NEXT STEP", 100, 560)] }
];
export const CLK = ["NOW", "THE STORY OF US", "AD 1811", "AD 1900s", "THIS TIME", "NOW", "HONESTLY", "NOW", "NOW", "2024", "NOW", "NOW", "WHAT CAN YOU DO?", "WHAT CAN YOU DO?", "IT TOOK TIME", "AHEAD", "COMING NEXT"];
