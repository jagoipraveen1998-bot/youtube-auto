const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('steppe', 0), st("FASTEST THING ON LAND", 8, { px: 67, col: Y }), sub("A HORSE", 12, { px: 64, col: O })] },
  { els: [w('rail', 0), st('EPISODE 73', 0, { col: R }), ttl("THE RAILWAYS", 104)] },
  { els: [w('rail', 3), st("1804 · WALES", 1, { px: 86, col: Y }), sub("10 TONS OF IRON", 17, { px: 64, col: O })] },
  { els: [w('rail', 0, { t0: 5 }), st("THE GREAT RACE", 5, { px: 86, col: Y }), sub("WINNER: THE ROCKET", 14, { px: 64, col: G })] },
  { els: [w('rail', 1), st("LIVERPOOL → MANCHESTER", 6, { px: 64, col: Y }), sub("WITH A TIMETABLE", 15, { px: 64, col: B })] },
  { els: [w('rail', 2), st("RAILWAY MAD", 5, { px: 86, col: Y })] },
  { els: [w('rail', 0, { t0: 9 }), st("BOMBAY → THANE", 6, { px: 86, col: Y }), sub("INDIA'S FIRST PASSENGER TRAIN", 11, { px: 48, col: G })] },
  { els: [w('rail', 2, { t0: 6 }), st("MILK · FISH · NEWSPAPERS", 0, { px: 58, col: Y }), sub("IN ONE DAY", 13, { px: 64, col: G })] },
  { els: [w('rail', 4), st("EVERY TOWN HAD ITS OWN TIME", 5, { px: 52, col: Y })] },
  { els: [w('space', 7), st("TIME ZONES", 11, { px: 86, col: Y })] },
  { els: [w('rail', 3, { t0: 6 }), st("A DARK SIDE", 5, { px: 86, col: R })] },
  { els: [w('rail', 2, { t0: 11 }), st("RAW MATERIALS OUT", 10, { px: 82, col: O }), sub("SOLDIERS IN", 15, { px: 64, col: R })] },
  { els: [w('rail', 2, { t0: 1 }), st("THROUGH NATIVE LANDS", 5, { px: 70, col: R })] },
  { els: [w('rail', 3, { t0: 11 }), st("THOUSANDS DIED BUILDING THEM", 6, { px: 50, col: R })] },
  { els: [w('rail', 1, { t0: 5 }), st("ORDINARY PEOPLE TRAVEL", 5, { px: 64, col: G })] },
  { els: [w('islands', 0), st("A DANGEROUS IDEA", 17, { px: 86, col: Y })] },
  { els: [w('islands', 1), st('EPISODE 74', 0, { y: 380, px: 80, col: R }), ttl("CHARLES DARWIN", 100, 560)] }
];
export const CLK = ["BEFORE TRAINS", "THE STORY OF US", "1804", "1829", "1830", "AD 1840s", "16 APRIL 1853", "AD 1850s", "LOCAL TIME", "1884", "THE DARK SIDE", "AD 1800s", "AD 1860s", "AD 1800s", "AD 1850s", "AD 1835", "COMING NEXT"];
