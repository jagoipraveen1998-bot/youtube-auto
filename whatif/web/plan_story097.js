const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('digital', 6), st("TALKING WITH A MACHINE", 5, { px: 64, col: Y })] },
  { els: [w('digital', 6, { t0: 5 }), st('EPISODE 97', 0, { col: R }), ttl("MACHINES THAT TALK", 78)] },
  { els: [w('library', 0), st("GUESS THE NEXT WORD", 16, { px: 74, col: Y })] },
  { els: [w('digital', 2), st("TRILLIONS OF TIMES", 5, { px: 78, col: Y })] },
  { els: [w('digital', 2, { t0: 5 }), st("GRAMMAR · FACTS · JOKES", 8, { px: 61, col: Y }), sub("+ SOME REASONING", 13, { px: 64, col: G })] },
  { els: [w('digital', 6, { t0: 2 }), st("CHATGPT · NOV 2022", 1, { px: 78, col: Y })] },
  { els: [w('space', 7), st("100 MILLION USERS", 10, { px: 82, col: Y }), sub("~2 MONTHS", 2, { px: 64, col: G })] },
  { els: [w('digital', 0), st("CLAUDE · GEMINI · LLAMA…", 2, { px: 58, col: Y })] },
  { els: [w('digital', 5), st("WRITE · DRAW · MUSIC · VIDEO · CODE", 3, { px: 40, col: Y })] },
  { els: [w('lab', 3), st("200 MILLION PROTEINS", 11, { px: 70, col: Y }), sub("NOBEL PRIZE · 2024", 19, { px: 64, col: G })] },
  { els: [w('digital', 6, { t0: 6 }), st("SOUND SURE, BE WRONG", 12, { px: 70, col: R })] },
  { els: [w('city', 3), st("IT COPIES OUR UNFAIRNESS", 4, { px: 58, col: R })] },
  { els: [w('digital', 5, { t0: 5 }), st("FAKE PICTURES · VOICES · VIDEOS", 1, { px: 45, col: R })] },
  { els: [w('things', 7), st("CHECK BEFORE YOU SHARE", 1, { px: 64, col: G })] },
  { els: [w('digital', 1), st("THIS VIDEO USED AI TOO", 8, { px: 64, col: Y }), sub("HUMAN IDEA + AI HELP", 11, { px: 64, col: G })] },
  { els: [w('city', 2, { dark: 1 }), st("WHAT DOES IT MEAN FOR US?", 5, { px: 56, col: B })] },
  { els: [w('city', 3), st('EPISODE 98', 0, { y: 380, px: 80, col: R }), ttl("LIVING WITH AI", 100, 560)] }
];
export const CLK = ["NOW", "THE STORY OF US", "THE TRICK", "THE TRICK", "WHAT IT LEARNS", "30 NOVEMBER 2022", "JANUARY 2023", "2023 →", "2023 →", "2024", "IMPORTANT", "IMPORTANT", "IMPORTANT", "YOUR JOB", "HONESTLY", "NOW", "COMING NEXT"];
