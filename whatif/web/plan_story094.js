const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('mill', 1), st("IT CAME WITH A BILL", 8, { px: 74, col: R })] },
  { els: [w('green', 1), st('EPISODE 94', 0, { col: R }), ttl("OUR CHANGING PLANET", 74)] },
  { els: [w('space', 7), st("GASES TRAP HEAT", 5, { px: 86, col: Y }), sub("LIKE A BLANKET", 9, { px: 64, col: B })] },
  { els: [w('lab', 2), st("EUNICE FOOTE · 1856", 1, { px: 74, col: Y }), sub("CO₂ GETS EXTRA WARM", 7, { px: 64, col: O })] },
  { els: [w('mill', 3), st("COAL · OIL · GAS", 2, { px: 86, col: R })] },
  { els: [w('icecamp', 0), st("MOST CO₂ IN 2 MILLION YEARS", 16, { px: 52, col: R })] },
  { els: [w('green', 2), st("11 WARMEST YEARS EVER", 10, { px: 67, col: R })] },
  { els: [w('globe', 0, { lon: 20, lat: 20, spin: 14 }), st("~1.4°C WARMER", 5, { px: 86, col: R })] },
  { els: [w('green', 1, { t0: 0.5 }), st("ICE MELTS · SEAS RISE", 0, { px: 67, col: B }), sub("HEAT · STORMS · FLOODS", 7, { px: 64, col: R })] },
  { els: [w('iceage', 0), st("VERY FAST", 17, { px: 86, col: R }), sub("WE ARE THE CAUSE", 25, { px: 64, col: O })] },
  { els: [w('stars', 0), st("WE FIXED ONE BEFORE", 3, { px: 74, col: G })] },
  { els: [w('space', 7, { t0: 6 }), st("THE OZONE LAYER", 8, { px: 86, col: Y }), sub("NOW IT'S HEALING", 19, { px: 64, col: G })] },
  { els: [w('green', 0), st("SOLAR: ~90% CHEAPER", 5, { px: 74, col: G })] },
  { els: [w('green', 3), st("THE CHEAPEST NEW POWER", 8, { px: 64, col: Y })] },
  { els: [w('green', 0, { t0: 6 }), st("IT'S NOT TOO LATE", 1, { px: 82, col: G })] },
  { els: [w('lab', 3), st("CHANGING LIFE ITSELF", 13, { px: 70, col: B })] },
  { els: [w('lab', 4), st('EPISODE 95', 0, { y: 380, px: 80, col: R }), ttl("REWRITING LIFE", 100, 560)] }
];
export const CLK = ["THE BILL", "THE STORY OF US", "THE BLANKET", "1856", "SINCE 1850", "TODAY", "2015–2025", "SINCE 1850", "NOW", "THIS TIME", "GOOD NEWS", "1987", "SINCE 2010", "TODAY", "TODAY", "NOW", "COMING NEXT"];
