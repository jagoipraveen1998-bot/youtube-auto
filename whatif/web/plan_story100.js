const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('trias', 0), st("THIS IS HOW IT ENDS", 15, { px: 74, col: Y })] },
  { els: [w('space', 7), st('EPISODE 100', 0, { col: R }), ttl("THE STORY OF US", 93)] },
  { els: [w('cret', 0), st("A ROCK FROM THE SKY", 1, { px: 74, col: R })] },
  { els: [w('savanna', 0), st("SOME STOOD UP", 7, { px: 86, col: Y })] },
  { els: [w('cave', 0), st("FIRE", 2, { px: 86, col: O }), sub("STORIES + PAINTINGS", 5, { px: 64, col: Y })] },
  { els: [w('raft', 0), st("EVERY CORNER OF EARTH", 3, { px: 67, col: B })] },
  { els: [w('farm', 0), st("SEEDS → VILLAGES → CITIES", 2, { px: 56, col: G })] },
  { els: [w('nile', 0), st("WHEEL · WRITING · ZERO", 3, { px: 64, col: Y })] },
  { els: [w('rome', 0), st("EMPIRES ROSE", 1, { px: 86, col: Y }), sub("EMPIRES FELL", 4, { px: 64, col: R })] },
  { els: [w('caribbean', 0), st("GOODS + IDEAS", 5, { px: 86, col: G }), sub("CHAINS + GUNS", 10, { px: 64, col: R })] },
  { els: [w('optics', 2), st("MOONS + GERMS", 6, { px: 86, col: B })] },
  { els: [w('front', 2), st("STEAM · LIGHT · WINGS", 2, { px: 67, col: Y }), sub("WEAPONS… AND PEACE", 7, { px: 64, col: R })] },
  { els: [w('space', 6), st("FOOTPRINTS ON THE MOON", 2, { px: 64, col: Y }), sub("SAND THAT THINKS", 9, { px: 64, col: B })] },
  { els: [w('space', 7, { t0: 5 }), st("THE LAST FEW SECONDS", 16, { px: 70, col: Y })] },
  { els: [w('india', 0), st("EVERY ANCESTOR SURVIVED", 1, { px: 61, col: Y }), sub("~4 BILLION YEARS", 8, { px: 64, col: G })] },
  { els: [w('stars', 0), st("YOU ARE THE NEXT PART", 0, { px: 67, col: Y })] },
  { els: [w('futcity', 0), st('COMING NEXT', 6, { y: 380, px: 86, col: G }), ttl("THE STORY OF TOMORROW", 66, 560)] }
];
export const CLK = ["EPISODE 1 → 100", "THE FINAL EPISODE", "66 MILLION YEARS AGO", "MILLIONS OF YEARS LATER", "THE FIRST STORIES", "OUT INTO THE WORLD", "10,000 BC", "3000 BC →", "EMPIRES", "AD 1492 →", "AD 1610 →", "AD 1712 →", "1969 → NOW", "EARTH IN ONE DAY", "YOUR FAMILY", "NOW", "100 OF 100"];
