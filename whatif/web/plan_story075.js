const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('lab', 2), st("JUST WASH YOUR HANDS", 8, { px: 70, col: Y })] },
  { els: [w('lab', 1), st('EPISODE 75', 0, { col: R }), ttl("THE WAR ON GERMS", 88)] },
  { els: [w('lab', 5), st("3 OUT OF 10 DIED", 3, { px: 86, col: R })] },
  { els: [w('india', 3, { plain: 1 }), st("A RISKY TRICK", 9, { px: 86, col: Y }), sub("GIVE A MILD CASE", 14, { px: 64, col: O })] },
  { els: [w('farm', 0), st("EDWARD JENNER", 6, { px: 86, col: Y }), sub("USED COWPOX", 12, { px: 64, col: G })] },
  { els: [w('things', 4), st("VACCINATION", 5, { px: 86, col: Y }), sub("VACCA = COW", 7, { px: 64, col: G })] },
  { els: [w('medtown', 0, { dark: 1 }), st("\"BAD SMELLS\"?", 12, { px: 86, col: O })] },
  { els: [w('lab', 0), st("IGNAZ SEMMELWEIS", 3, { px: 86, col: Y }), sub("DEATHS FELL SHARPLY", 13, { px: 64, col: G })] },
  { els: [w('city', 0, { dark: 1 }), st("JOHN SNOW", 3, { px: 86, col: Y }), sub("ONE WATER PUMP", 14, { px: 64, col: R })] },
  { els: [w('lab', 1, { t0: 5 }), st("PASTEUR + KOCH", 1, { px: 86, col: Y }), sub("GERMS CAUSE DISEASE", 11, { px: 64, col: R })] },
  { els: [w('lab', 0, { t0: 5 }), st("RABIES VACCINE", 6, { px: 86, col: Y }), sub("TB + CHOLERA GERMS FOUND", 10, { px: 58, col: B })] },
  { els: [w('city', 1), st("CLEAN WATER · SEWERS", 2, { px: 70, col: B }), sub("CLEAN TOOLS", 10, { px: 64, col: G })] },
  { els: [w('lab', 2, { t0: 4 }), st("MILLIONS SAVED", 4, { px: 86, col: G })] },
  { els: [w('things', 4, { t0: 5 }), st("1980", 1, { px: 86, col: Y }), sub("SMALLPOX: GONE", 7, { px: 64, col: G })] },
  { els: [w('lab', 5, { t0: 5 }), st("WE KNOW THE ENEMY", 8, { px: 82, col: Y })] },
  { els: [w('things', 0), st("ANOTHER INVISIBLE FORCE", 5, { px: 61, col: B })] },
  { els: [w('things', 0, { t0: 3 }), st('EPISODE 76', 0, { y: 380, px: 80, col: R }), ttl("ELECTRICITY", 100, 560)] }
];
export const CLK = ["AD 1800s", "THE STORY OF US", "SMALLPOX", "BEFORE 1700s", "1796", "1796", "AD 1800s", "1847", "1854", "AD 1860s–80s", "AD 1880s", "AD 1890s", "AD 1900", "1980", "TODAY", "AD 1800s", "COMING NEXT"];
