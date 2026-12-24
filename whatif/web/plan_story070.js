const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });
const w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });
const Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';
const sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });
const ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });
export const V = [
  { els: [w('paris', 0), st("3 REVOLUTIONS", 5, { px: 86, col: Y }), sub("ONE LED BY ENSLAVED PEOPLE", 9, { px: 51, col: R })] },
  { els: [w('paris', 1), st('EPISODE 70', 0, { col: R }), ttl("REVOLUTIONS", 100)] },
  { els: [w('caribbean', 1), st("13 COLONIES", 5, { px: 86, col: Y }), sub("RULED BY BRITAIN", 4, { px: 64, col: O })] },
  { els: [w('medtown', 0), st("TAXES", 6, { px: 86, col: O }), sub("BUT NO VOTE", 9, { px: 64, col: R })] },
  { els: [w('scriptorium', 0), st("4 JULY 1776", 1, { px: 86, col: Y }), sub("INDEPENDENCE", 8, { px: 64, col: G })] },
  { els: [w('jungle', 0), { t: 'shade', a: 0.2 }, st("ALL MEN CREATED EQUAL", 3, { px: 63, col: Y }), sub("BUT STILL ENSLAVED", 10, { px: 64, col: R })] },
  { els: [w('paris', 2, { empty: 1 }), st("DEEP IN DEBT", 8, { px: 86, col: R }), sub("PEOPLE WERE HUNGRY", 14, { px: 64, col: O })] },
  { els: [w('paris', 0, { t0: 6 }), st("14 JULY 1789", 1, { px: 86, col: Y }), sub("THE BASTILLE", 13, { px: 64, col: R })] },
  { els: [w('paris', 1, { t0: 6 }), st("THE RIGHTS OF MAN", 2, { px: 78, col: G })] },
  { els: [w('paris', 2, { empty: 1, wx: 'storm', t0: 4 }), { t: 'shade', a: 0.25 }, st("REIGN OF TERROR", 7, { px: 86, col: R }), sub("THOUSANDS EXECUTED", 10, { px: 64, col: R })] },
  { els: [w('constantinople', 2), st("NAPOLEON", 5, { px: 86, col: Y }), sub("CROWNED HIMSELF", 9, { px: 64, col: O })] },
  { els: [w('caribbean', 2), st("1791", 11, { px: 86, col: Y }), sub("THE ENSLAVED ROSE UP", 3, { px: 64, col: R })] },
  { els: [w('caribbean', 0, { wx: 'wind' }), st("TOUSSAINT LOUVERTURE", 2, { px: 66, col: Y }), sub("NAPOLEON'S ARMY BEATEN", 12, { px: 60, col: G })] },
  { els: [w('caribbean', 2, { t0: 8 }), st("HAITI · 1804", 3, { px: 86, col: Y }), sub("SLAVERY ENDED FOR GOOD", 10, { px: 60, col: G })] },
  { els: [w('globe', 0, { lon: -60, lat: 20, spin: 12 }), st("THE PEOPLE CHOOSE", 4, { px: 78, col: Y })] },
  { els: [w('forge', 0), st("NOT GUNS · STEAM", 9, { px: 83, col: O })] },
  { els: [w('forge', 1), st('EPISODE 71', 0, { y: 380, px: 80, col: R }), ttl("THE STEAM ENGINE", 84, 560)] }
];
export const CLK = ["1775–1804", "THE STORY OF US", "AD 1770s", "AD 1773", "4 JULY 1776", "AD 1776", "AD 1780s", "14 JULY 1789", "AUG 1789", "1793–1794", "AD 1804", "AD 1791", "1791–1803", "1 JAN 1804", "AFTER 1804", "AD 1780s", "COMING NEXT"];
