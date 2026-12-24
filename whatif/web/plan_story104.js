const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('city', 3), st("92 MILLION JOBS GONE?", 3, { px: 67, col: R })] },
  { els: [w('robot', 0), st('EPISODE 4', 0, { col: R }), ttl("YOUR JOB IN 2030", 88)] },
  { els: [w('city', 2), st("1,000+ BIG COMPANIES ASKED", 8, { px: 54, col: Y })] },
  { els: [w('digital', 3), st("SHRINKING FAST", 5, { px: 86, col: R })] },
  { els: [w('futcity', 0), st("170 MILLION NEW JOBS", 6, { px: 70, col: G })] },
  { els: [w('city', 5), st("+78 MILLION", 5, { px: 86, col: G })] },
  { els: [w('farm', 0), st("NURSES · TEACHERS · FARMERS", 2, { px: 52, col: Y }), sub("BUILDERS · DRIVERS", 8, { px: 64, col: G })] },
  { els: [w('green', 0), st("DATA · CLEAN ENERGY · AI", 5, { px: 58, col: Y })] },
  { els: [w('assembly', 0), st("LIKELY", 0, { px: 86, col: Y }), sub("4 IN 10 SKILLS CHANGE", 1, { px: 64, col: O })] },
  { els: [w('robot', 2), st("NOT ONLY THE MACHINE", 7, { px: 70, col: R })] },
  { els: [w('digital', 5), st("SOMEONE WHO USES IT", 2, { px: 74, col: Y })] },
  { els: [w('mill', 0), st("ONLY A FORECAST", 5, { px: 86, col: O })] },
  { els: [w('rail', 1), st("NOT THE SAME CITY", 10, { px: 82, col: R }), sub("NOT THE SAME PEOPLE", 15, { px: 64, col: R })] },
  { els: [w('robot', 1), st("HANDS · PEOPLE · AI", 8, { px: 74, col: G })] },
  { els: [w('india', 3, { plain: 1 }), st("A GUESS", 1, { px: 86, col: O }), sub("KIND · CLEAR · ON TIME", 6, { px: 64, col: Y })] },
  { els: [w('robot', 0, { t0: 4 }), st("PEOPLE CARE BETTER", 11, { px: 78, col: G })] },
  { els: [w('cosmos', 2), st('EPISODE 5', 0, { y: 380, px: 80, col: R }), ttl("THE FALLING STATION", 74, 560)] }
];
export const CLK = ["2030", "THE STORY OF TOMORROW", "SURVEY · 2025", "2030", "2030", "2030", "2030", "2030", "2030", "2030", "2030", "BE CAREFUL", "THE HARD PART", "WHAT TO LEARN", "2030", "2030", "COMING NEXT"];
