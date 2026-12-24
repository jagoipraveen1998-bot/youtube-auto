const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('farm', 4), st("NOBODY FARMED", 6, { px: 86, col: O }), sub("THEN, EVERYWHERE", 18, { px: 64, col: Y })] },
  { els: [w('farm', 0), st('EPISODE 18', 0, { col: R }), ttl("HOW FARMING BEGAN", 82)] },
  { els: [w('farm', 4, { wx: 'wind', t0: 5 }), st("THE ICE AGE IS OVER", 9, { px: 74, col: B }), sub("WARM + STABLE", 17, { px: 64, col: G })] },
  { els: [w('globe', 0, { lon: 40, lat: 35, R: 38 }), st("THE FERTILE CRESCENT", 9, { px: 70, col: Y }), sub("WILD WHEAT + BARLEY", 14, { px: 64, col: G })] },
  { els: [w('farm', 0, { sow: 1 }), st("REPLANT THE BEST", 7, { px: 86, col: G })] },
  { els: [w('farm', 5), st("SEEDS STAY ON", 6, { px: 86, col: Y }), sub("EASY TO HARVEST", 14, { px: 64, col: G })] },
  { els: [w('farm', 1), st("GOATS · SHEEP", 4, { px: 86, col: Y }), sub("PIGS · CATTLE", 6, { px: 64, col: O })] },
  { els: [w('globe', 0, { lon: 60, lat: 25, spin: 14 }), st("NOT JUST ONE PLACE", 5, { px: 78, col: Y })] },
  { els: [w('farm', 3), st("RICE + MILLET", 4, { px: 86, col: G }), sub("TEOSINTE > CORN", 14, { px: 64, col: Y })] },
  { els: [w('farm', 3, { t0: 5 }), st("POTATOES", 3, { px: 86, col: Y }), sub("BANANAS + TARO", 7, { px: 64, col: G })] },
  { els: [w('farm', 4, { wx: 'rain', t0: 2 }), st("ONE FIELD FEEDS MANY", 3, { px: 70, col: Y })] },
  { els: [w('farm', 2), st("POPULATIONS BOOM", 1, { px: 86, col: O }), sub("PEOPLE SETTLE", 3, { px: 64, col: G })] },
  { els: [w('farm', 0, { t0: 4 }), st("LONGER HOURS", 9, { px: 86, col: O }), sub("NEW DISEASES", 22, { px: 64, col: R })] },
  { els: [w('farm', 2, { t0: 4 }), st("NO GOING BACK", 3, { px: 86, col: R })] },
  { els: [w('farm', 5, { t0: 3 }), st("STORED FOOD = TIME", 2, { px: 78, col: Y })] },
  { els: [w('gobekli', 0, { night: 1 }), st("SO OLD · SO BIG", 2, { px: 86, col: Y })] },
  { els: [w('gobekli', 0), st('EPISODE 19', 0, { y: 380, px: 80, col: R }), ttl("GÖBEKLI TEPE", 100, 560)] }
];
export const CLK = ["12,000 YEARS AGO", "THE STORY OF US", "11,500 YEARS AGO", "11,500 YEARS AGO", "11,500 YEARS AGO", "10,500 YEARS AGO", "10,500 YEARS AGO", "AROUND THE WORLD", "CHINA + MEXICO", "ANDES + NEW GUINEA", "FARMING", "FARMING", "THE PRICE", "THE PRICE", "SOMETHING NEW", "SOMETHING NEW", "COMING NEXT"];
