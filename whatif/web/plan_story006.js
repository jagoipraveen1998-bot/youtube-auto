const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('iceage', 8), st("20,000 YEARS AGO", 0, { px: 86, col: Y }), sub("WALK TO AMERICA", 6, { px: 64, col: G })] },
  { els: [w('globe', 0, { ice: 0.75, shelf: 1, lon: -178, lat: 38, spin: 1, green: 0.5 }), st("SEA 120 M LOWER", 1, { px: 86, col: B })] },
  { els: [w('iceage', 7, { wx: 'snow' }), st('EPISODE 6', 0, { col: R }), ttl("THE ICE AGES", 104)] },
  { els: [w('paleo', 0), st("HOTHOUSE EARTH", 7, { px: 86, col: R }), sub("FORESTS IN THE NORTH", 10, { px: 64, col: G })] },
  { els: [w('globe', 0, { ice: 0.02, dice: 0.12, lon: -20, lat: 35 }), st("SLOWLY COOLING", 5, { px: 86, col: B })] },
  { els: [w('globe', 0, { ice: 0.2, dice: 0.03, lon: 0, lat: -58, spin: 8 }), st("34 MILLION YEARS AGO", 1, { px: 70, col: Y }), sub("ANTARCTICA CUT OFF", 7, { px: 64, col: B })] },
  { els: [w('iceage', 9), st("ICE COVERS ANTARCTICA", 0, { px: 67, col: B }), sub("NEVER FULLY MELTED", 7, { px: 64, col: Y })] },
  { els: [w('globe', 0, { ice: 0.35, dice: 0.06, lon: -60, lat: 48 }), st("ICE IN THE NORTH TOO", 5, { px: 70, col: B })] },
  { els: [w('iceage', 7, { wx: 'snow', t0: 4, snow: 1 }), st("LONG FREEZING ICE AGES", 9, { px: 64, col: B }), sub("SHORT WARM PERIODS", 14, { px: 64, col: O })] },
  { els: [w('globe', 0, { ice: 0.6, lon: 20, lat: 25, R: 62, dR: -1.2, spin: 14 }), st("TINY ORBIT WOBBLES", 6, { px: 78, col: Y })] },
  { els: [w('iceage', 7, { t0: 10, snow: 0.8 }), st("ICE 3 KM THICK", 16, { px: 86, col: R }), sub("OVER CANADA", 20, { px: 64, col: B })] },
  { els: [w('globe', 0, { ice: 0.75, shelf: 0.05, dshelf: 0.22, lon: 115, lat: 12, green: 0.6 }), st("OCEANS DROPPED", 11, { px: 86, col: B })] },
  { els: [w('globe', 0, { ice: 0.7, shelf: 1, lon: 128, lat: 28, spin: 8, green: 0.6 }), st("LAND BRIDGES", 14, { px: 86, col: Y }), sub("SIBERIA TO ALASKA", 17, { px: 64, col: G })] },
  { els: [w('iceage', 8, { wx: 'snow', t0: 6, snow: 1 }), st("6 DEGREES COLDER", 6, { px: 86, col: B })] },
  { els: [w('iceage', 0, { wx: 'wind', snow: 1 }), st("DRY · DUSTY · WINDY", 2, { px: 74, col: O }), sub("BUT GIANTS THRIVED", 7, { px: 64, col: G })] },
  { els: [w('iceage', 10), st("MAMMOTHS · RHINOS", 1, { px: 82, col: Y }), sub("CAVE BEARS", 4, { px: 64, col: O })] },
  { els: [w('iceage', 8, { t0: 2 }), st("A NEW KIND OF APE", 9, { px: 82, col: Y })] },
  { els: [w('iceage', 1), st('EPISODE 7', 0, { y: 380, px: 80, col: R }), ttl("GIANTS OF THE ICE AGE", 67, 560)] }
];
export const CLK = ["20,000 YEARS AGO", "20,000 YEARS AGO", "THE STORY OF US", "50 MILLION YEARS AGO", "COOLING", "34 MILLION YEARS AGO", "34 MILLION YEARS AGO", "3 MILLION YEARS AGO", "ICE AGES", "ORBIT", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "20,000 YEARS AGO", "COMING NEXT"];
