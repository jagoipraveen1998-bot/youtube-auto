// Part 3: "The First Boy Born After Every Man Vanished" — one scene per narration line.
import { W, H, COL, clamp, ease, out, back, lerp, rnd, rr, text, person, puff, stamp, counter, ring, bar } from './kit.js';
import { g, after, pin, stars, ground, crowd, cot, glitchText, xmark, BASE } from './scenes_men.js';
import { baby, chromo, coins } from './scenes_after.js';

function spot(c, x0, x1, y1, a = 0.35) { const gl = c.createLinearGradient(x0, 0, x1, y1); gl.addColorStop(0, `rgba(255,240,200,${a})`); gl.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = gl;
  c.beginPath(); c.moveTo(x0 - 40, 0); c.lineTo(x0 + 40, 0); c.lineTo(x1 + 200, y1); c.lineTo(x1 - 200, y1); c.fill(); }
function vial(x, y, s, col = '#bfe7ff', glow = 0) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); if (glow) { c.shadowColor = col; c.shadowBlur = 50 * glow; }
  c.fillStyle = col; rr(-25, -75, 50, 150, 22); c.fill(); c.fillStyle = '#e9eef7'; rr(-30, -95, 60, 28, 8); c.fill(); c.restore(); }
function cheetah(x, y, s, flip = 1, col = '#e0a64a', a = 1) { const c = g(); c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s * flip, s);
  c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -110, 120, 42, 0, 0, 7); c.fill(); c.beginPath(); c.arc(130, -150, 34, 0, 7); c.fill();
  c.beginPath(); c.moveTo(150, -180); c.lineTo(140, -200); c.lineTo(128, -180); c.fill();
  c.lineWidth = 16; [[-80, -4], [-50, 6], [60, -4], [90, 6]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -90); c.lineTo(lx + d, 0); c.stroke(); });
  c.lineWidth = 12; c.beginPath(); c.moveTo(-115, -120); c.quadraticCurveTo(-200, -110, -210, -40); c.stroke();
  c.fillStyle = '#3a2a1a'; for (let k = 0; k < 18; k++) { c.beginPath(); c.arc(-90 + rnd(k * 3) * 180, -135 + rnd(k * 7) * 50, 7, 0, 7); c.fill(); }
  c.beginPath(); c.arc(142, -156, 5, 0, 7); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(140, -150); c.lineTo(132, -128); c.stroke(); c.restore(); }
function tree(c, roots, leaves, p, col = COL.man) {   // lines from a few roots to many leaves
  roots.forEach(([rx, ry], i) => { c.fillStyle = col; c.beginPath(); c.arc(rx, ry, 22, 0, 7); c.fill(); });
  const n = Math.floor(leaves.length * clamp(p)); for (let k = 0; k < n; k++) { const [lx, ly, lc] = leaves[k], [rx, ry] = roots[k % roots.length];
    c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2; c.beginPath(); c.moveTo(rx, ry); c.lineTo(lx, ly); c.stroke(); c.fillStyle = lc; c.beginPath(); c.arc(lx, ly, 7, 0, 7); c.fill(); } }
const LEAVES = []; for (let k = 0; k < 420; k++) LEAVES.push([80 + rnd(k * 1.7) * 920, 700 + rnd(k * 2.3) * 560, rnd(k * 5.1) < 0.5 ? COL.man : COL.woman]);
function phone(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#1a2236'; rr(-220, -380, 440, 760, 50); c.fill(); c.fillStyle = '#0b1020'; rr(-195, -340, 390, 680, 26); c.fill(); c.restore(); }

export const SCENES = [
  // 0 Nine months after every man vanished, a baby boy is born. This is his story, and it's stranger than you think.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H); spot(c, 300, W / 2, 1050); spot(c, 780, W / 2, 1050);
    cot(W / 2, 1060, 2.4); if (after(S, 10) > -0.2) baby(W / 2, 960, 1.7 * back(pin(S, 10, 0.4, -0.2)), COL.man);
    stamp('THE FIRST BOY', W / 2, 480, 100, COL.man, S.lt, S.wt(8)); }, { cam: { z0: 1.0, z1: 1.12 }, noflash: true }),
  // 1 And the biggest danger isn't the one you'd expect.
  Object.assign((c, S) => { const p = back(clamp(S.lt / 0.5)); c.save(); c.translate(W / 2, 700); c.scale(p, p);
    c.fillStyle = '#1b2540'; rr(-240, -230, 480, 460, 40); c.fill(); c.strokeStyle = COL.red; c.lineWidth = 10; rr(-240, -230, 480, 460, 40); c.stroke(); c.restore();
    glitchText('!', W / 2, 710, 320, COL.red, S, after(S, 3) > 0 ? 1.4 : 0.4); stamp('HIDDEN DANGER', W / 2, 1010, 80, COL.red, S.lt, S.wt(3)); }, { cam: { z0: 1.05, z1: 1.15 } }),
  // 2 Day one. He's the most famous baby in history. Billions of people watch him sleep.
  Object.assign((c, S) => { phone(c, W / 2, 800, 1.2); cot(W / 2, 950, 1.6); baby(W / 2, 880, 1.2, COL.man);
    c.fillStyle = COL.red; rr(W / 2 - 220, 430, 150, 60, 14); c.fill(); text('LIVE', W / 2 - 145, 462, 40, '#fff');
    text('👁', W / 2 + 40, 462, 40, '#fff'); counter(4000000000, W / 2 + 120, 462, 40, '#fff', S.lt, S.wt(9) - 0.3, S.wt(14) + 0.3);
    for (let k = 0; k < 8; k++) { const t = ((S.lt * 0.8 + k / 8) % 1); c.globalAlpha = 1 - t; text('♥', W / 2 + 150 + Math.sin(k * 2 + t * 6) * 30, 1200 - t * 500, 60, COL.woman); c.globalAlpha = 1; }
    stamp('MOST FAMOUS BABY EVER', W / 2, 1300, 60, COL.amber, S.lt, S.wt(5)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 3 His hospital has more guards than a president.
  Object.assign((c, S) => { ground(1150, '#0e1528'); cot(W / 2, 1000, 1.8); baby(W / 2, 920, 1.3, COL.man);
    for (let k = 0; k < 8; k++) { const p = pin(S, 3, 0.25, k * 0.05); if (p <= 0) continue; const a = Math.PI + Math.PI * (k / 7), x = W / 2 + Math.cos(a) * 420, y = 1150 + Math.sin(a) * 90 + (k % 2 ? 60 : 0);
      person(x, y + 120, 260 * back(p), '#2a3b6a', true, { hair: '#111' }); }
    stamp('MORE GUARDS THAN A PRESIDENT', W / 2, 460, 54, COL.white, S.lt, S.wt(6)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 4 Then the fights start. Frozen sperm is now the most valuable thing on Earth.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a3754'; rr(W / 2 - 160, 1000, 320, 60, 10); c.fill(); rr(W / 2 - 100, 1060, 200, 200, 10); c.fill();
    vial(W / 2, 880, 1.6 * back(pin(S, 4, 0.4)), '#ffd56b', 1);
    for (let k = 0; k < 10; k++) { const a = S.lt * 2 + k * 0.63, r = 220 + 30 * Math.sin(S.lt * 3 + k); c.fillStyle = `rgba(255,230,150,${0.5 + 0.5 * Math.sin(S.lt * 6 + k)})`; c.beginPath(); c.arc(W / 2 + Math.cos(a) * r, 860 + Math.sin(a) * r, 8, 0, 7); c.fill(); }
    stamp('MOST VALUABLE THING ON EARTH', W / 2, 460, 54, COL.amber, S.lt, S.wt(10)); }, { cam: { z0: 1.0, z1: 1.1 } }),
  // 5 Countries ration it. Some hold lotteries. Others hide their stockpiles.
  Object.assign((c, S) => { [[1, 'RATIONED'], [5, 'LOTTERY'], [7, 'HIDDEN']].forEach(([k, lab], j) => { const p = pin(S, k, 0.3); if (p <= 0) return; const y = 520 + j * 300;
      c.fillStyle = '#16213b'; rr(120, y - 120, 840, 240, 34); c.fill(); text(lab, 640, y, 80, COL.white, { stroke: 8 });
      c.save(); c.translate(270, y); c.scale(back(p), back(p));
      if (j === 0) { vial(0, 0, 0.9); text('1', 50, -60, 50, COL.amber); }
      if (j === 1) { c.rotate(S.lt * 3); c.strokeStyle = COL.amber; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.stroke(); for (let b = 0; b < 5; b++) { c.fillStyle = [COL.red, COL.amber, COL.green, COL.man, COL.woman][b]; c.beginPath(); c.arc(Math.cos(b * 1.26) * 45, Math.sin(b * 1.26) * 45, 18, 0, 7); c.fill(); } }
      if (j === 2) { c.fillStyle = '#7d8aa6'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.fillStyle = '#3a4660'; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); c.strokeStyle = '#cfd8ea'; c.lineWidth = 10; c.rotate(S.lt * 4); c.beginPath(); c.moveTo(-50, 0); c.lineTo(50, 0); c.moveTo(0, -50); c.lineTo(0, 50); c.stroke(); }
      c.restore(); }); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 6 But there's a hidden problem.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 26; k++) { const y = 400 + k * 30, ph = S.lt * 2 + k * 0.45, x1 = W / 2 + Math.sin(ph) * 120, x2 = W / 2 - Math.sin(ph) * 120, cr = k === 14;
      c.fillStyle = cr ? COL.red : 'rgba(120,220,255,0.35)'; c.beginPath(); c.arc(x1, y, cr ? 14 : 8, 0, 7); c.arc(x2, y, cr ? 14 : 8, 0, 7); c.fill(); } },
    { cam: { z0: 1.0, z1: 1.15 }, noflash: true, red: (S) => 0.35 + 0.3 * Math.sin(S.lt * 7) }),
  // 7 In real life, one Dutch sperm donor fathered more than five hundred children. A court had to stop him.
  Object.assign((c, S) => {
    c.fillStyle = '#ae1c28'; c.fillRect(380, 330, 320, 40); c.fillStyle = '#fff'; c.fillRect(380, 370, 320, 40); c.fillStyle = '#21468b'; c.fillRect(380, 410, 320, 40);
    text('REAL LIFE · 2023', W / 2, 510, 50, COL.dim);
    tree(c, [[W / 2, 640]], LEAVES, clamp(after(S, 7) / 1.2));
    if (after(S, 10) > 0) counter(550, W / 2, 1360, 110, COL.amber, S.lt, S.wt(10), S.wt(12) + 0.2, { suffix: '+ KIDS' });
    stamp('BANNED', W / 2, 980, 140, COL.red, S.lt, S.wt(17)); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 8 His children grow up afraid of falling for a half-sibling without knowing it.
  Object.assign((c, S) => { ground(1200, '#0e1528'); person(330, 1200, 420, COL.woman, true); person(750, 1200, 440, COL.man, false);
    if (after(S, 6) > 0) { const p = back(pin(S, 6, 0.3)); c.save(); c.translate(W / 2, 760); c.scale(p, p); text('♥', 0, 0, 150, COL.woman, { stroke: 10 }); c.restore(); }
    if (after(S, 9) > 0) { c.strokeStyle = COL.red; c.lineWidth = 10; c.setLineDash([24, 16]); c.beginPath(); c.moveTo(330, 640); c.quadraticCurveTo(W / 2, 420, 750, 640); c.stroke(); c.setLineDash([]);
      stamp('SAME DONOR', W / 2, 420, 90, COL.red, S.lt, S.wt(9)); } }, { cam: { z0: 1.0, z1: 1.07 } }),
  // 9 Now imagine a whole generation coming from just a few thousand donors. Millions of half-siblings.
  Object.assign((c, S) => { const roots = []; for (let k = 0; k < 6; k++) roots.push([140 + k * 160, 520]);
    tree(c, roots, LEAVES, clamp(after(S, 4) / 1.6));
    text('A FEW THOUSAND DONORS', W / 2, 400, 54, COL.man, { stroke: 8, a: pin(S, 9) });
    stamp('MILLIONS OF HALF-SIBLINGS', W / 2, 1000, 64, COL.amber, S.lt, S.wt(12)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 10 Every couple would need a DNA test before they marry.
  Object.assign((c, S) => { c.strokeStyle = COL.amber; c.lineWidth = 22; c.beginPath(); c.arc(430, 700, 120, 0, 7); c.stroke(); c.beginPath(); c.arc(650, 700, 120, 0, 7); c.stroke();
    if (after(S, 5) > 0) { const y = 560 + ((S.lt * 500) % 300); c.fillStyle = 'rgba(80,220,255,0.5)'; c.fillRect(260, y, 560, 10);
      for (let k = 0; k < 18; k++) { c.fillStyle = 'rgba(120,220,255,0.7)'; c.fillRect(300 + k * 28, 960, 16, 40 + rnd(k) * 120); } }
    stamp('DNA TEST REQUIRED', W / 2, 1250, 80, COL.amber, S.lt, S.wt(5)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 11 Nature has a warning. Cheetahs went through a bottleneck like this thousands of years ago.
  Object.assign((c, S) => { const sky = c.createLinearGradient(0, 200, 0, 1200); sky.addColorStop(0, '#f0a050'); sky.addColorStop(1, '#ffd38a'); c.fillStyle = sky; c.fillRect(0, 0, W, 1200); ground(1200, '#8a6a2a');
    if (after(S, 8) < 0) { cheetah(lerp(-200, 540, ease(pin(S, 4, 1.2))), 1200, 2.2); return; }
    c.fillStyle = 'rgba(7,11,22,0.8)'; c.fillRect(0, 0, W, H); c.strokeStyle = '#cfd8ea'; c.lineWidth = 12; c.beginPath(); c.moveTo(200, 400); c.lineTo(480, 800); c.lineTo(480, 1000); c.moveTo(880, 400); c.lineTo(600, 800); c.lineTo(600, 1000); c.stroke();
    const t = after(S, 8); for (let k = 0; k < 80; k++) { const ph = (t * 0.6 + rnd(k)) % 1, through = k % 12 === 0; if (!through && ph > 0.45) continue;
      const x = lerp(240 + rnd(k * 3) * 600, 540, clamp(ph / 0.45)), y = lerp(420, 800, clamp(ph / 0.45)) + (through ? Math.max(0, ph - 0.45) * 900 : 0);
      c.fillStyle = '#e0a64a'; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill(); }
    text('BOTTLENECK', W / 2, 1150, 80, COL.amber, { stroke: 8 }); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 12 They're so alike that their bodies accept skin grafts from other cheetahs, like identical twins.
  Object.assign((c, S) => { const sky = c.createLinearGradient(0, 200, 0, 1200); sky.addColorStop(0, '#f0a050'); sky.addColorStop(1, '#ffd38a'); c.fillStyle = sky; c.fillRect(0, 0, W, 1200); ground(1200, '#8a6a2a');
    cheetah(300, 1200, 1.4); cheetah(780, 1200, 1.4, -1);
    if (after(S, 6) > 0) text('=', W / 2, 950, 200, '#3a2a10');
    stamp('IDENTICAL TWINS', W / 2, 520, 90, '#3a2a10', S.lt, S.wt(13)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 13 Less variety means one new disease could hit everyone at once.
  Object.assign((c, S) => { const hit = after(S, 7);
    for (let k = 0; k < 24; k++) { const x = 150 + (k % 6) * 156, y = 620 + Math.floor(k / 6) * 170, sick = hit > (k % 6) * 0.06 + Math.floor(k / 6) * 0.05;
      person(x, y + 70, 140, sick ? COL.red : '#9aa6c4', k % 2 === 0); }
    if (after(S, 4) > 0) { const p = back(pin(S, 4, 0.3)); c.save(); c.translate(W / 2, 400); c.scale(p, p); c.fillStyle = COL.red; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill();
      for (let k = 0; k < 10; k++) { c.rotate(0.628); c.fillRect(-6, -95, 12, 40); c.beginPath(); c.arc(0, -98, 12, 0, 7); c.fill(); } c.restore(); }
    stamp('EVERYONE AT ONCE', W / 2, 1360, 80, COL.red, S.lt, S.wt(8)); }, { cam: { z0: 1.0, z1: 1.06 }, red: (S) => (after(S, 7) > 0 ? 0.35 : 0) }),
  // 14 Year eighteen. The first boys grow up. A few thousand young men, in a world of four billion women.
  Object.assign((c, S) => { const cols = 24, rows = 30;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const blue = rnd(r * 99 + k * 7.7) < 0.02 && after(S, 4) > 0;
      c.fillStyle = blue ? COL.man : 'rgba(255,122,138,0.55)'; c.beginPath(); c.arc(60 + k * 40.5, 380 + r * 32, blue ? 14 : 9, 0, 7); c.fill(); }
    text('4,000,000,000 WOMEN', W / 2, 300, 56, COL.woman, { stroke: 8, a: pin(S, 16) }); stamp('A FEW THOUSAND MEN', W / 2, 860, 80, COL.man, S.lt, S.wt(9)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 15 They were raised by women, taught by women, in a world rebuilt by women.
  Object.assign((c, S) => { ground(1200, '#0e1528'); person(W / 2, 1200, 480, COL.man, false);
    [[4, 'MOTHERS', 180], [7, 'TEACHERS', 900], [13, 'BUILDERS', 540]].forEach(([k, lab, x], j) => { const p = pin(S, k, 0.3); if (p <= 0) return;
      const y = j === 2 ? 600 : 1200; if (j < 2) person(x, y, 330 * back(p), COL.woman, true, { pose: j ? 'arms' : 'stand' });
      text(lab, x, j === 2 ? 450 : 1270, 50, COL.woman, { stroke: 6, a: p }); });
    if (after(S, 11) > 0) { for (let k = 0; k < 5; k++) { const h = 150 + rnd(k) * 260; c.fillStyle = 'rgba(255,122,138,0.35)'; c.fillRect(140 + k * 170, 600 - h * pin(S, 11, 0.8), 120, h * pin(S, 11, 0.8)); } } },
    { cam: { z0: 1.0, z1: 1.05 } }),
  // 16 Nobody knows what kind of men they'll become. That's the real experiment.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H); spot(c, W / 2, W / 2, 1200, 0.3); person(W / 2, 1200, 520, COL.man, false);
    const p = back(pin(S, 0, 0.4)); c.save(); c.translate(W / 2, 520 + Math.sin(S.lt * 3) * 12); c.scale(p, p); text('?', 0, 0, 260, COL.amber, { stroke: 16 }); c.restore();
    stamp('THE REAL EXPERIMENT', W / 2, 1350, 70, COL.amber, S.lt, S.wt(10)); }, { cam: { z0: 1.0, z1: 1.1 } }),
  // 17 And here's the strangest part. It has happened before.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); if (after(S, 5) > 0) glitchText('IT HAPPENED BEFORE', W / 2, 760, 84, COL.amber, S, 0.8); },
    { cam: { z0: 1.0, z1: 1.15 }, noflash: true, red: (S) => 0.25 + 0.25 * Math.sin(S.lt * 7) }),
  // 18 Scientists found that about sixteen million men alive today may share one Y chromosome, likely from Genghis Khan.
  Object.assign((c, S) => { c.fillStyle = '#1c1812'; c.fillRect(0, 300, W, 1000);
    stamp('1200s · ASIA', W / 2, 360, 66, COL.amber, S.lt, 0.1, -0.04); chromo(W / 2, 540, 0.9, 'Y', COL.man, 1);
    tree(c, [[W / 2, 600]], LEAVES.map(([x, y]) => [x, y, COL.man]), clamp(after(S, 4) / 1.5));
    if (after(S, 4) > 0) counter(16000000, W / 2, 1360, 100, COL.man, S.lt, S.wt(4), S.wt(6) + 0.3);
    text('GENGHIS KHAN?', W / 2, 460, 52, COL.white, { stroke: 8, a: pin(S, 16) }); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 19 A handful of men, millions of descendants. History could repeat.
  Object.assign((c, S) => { const roots = []; for (let k = 0; k < 4; k++) roots.push([270 + k * 180, 480]);
    tree(c, roots, LEAVES, clamp(after(S, 3) / 1.0)); stamp('HISTORY REPEATS?', W / 2, 1000, 90, COL.amber, S.lt, S.wt(8)); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 20 After World War Two, the Soviet Union had eighteen million more women than men. It took decades to even out.
  Object.assign((c, S) => { text('USSR', W / 2, 360, 80, COL.white, { stroke: 8 });
    const even = ease(after(S, 14) / 1.4); const wh = 600, mh = lerp(600 * 0.64, 600 * 0.95, even);
    c.fillStyle = COL.woman; c.fillRect(270, 1150 - wh, 220, wh); c.fillStyle = COL.man; c.fillRect(590, 1150 - mh, 220, mh);
    text('WOMEN', 380, 1200, 46, COL.woman); text('MEN', 700, 1200, 46, COL.man);
    text(even > 0.05 ? (even > 0.9 ? '1979 →' : '…') : '1959', W / 2, 470, 56, COL.dim);
    if (after(S, 8) > 0 && after(S, 14) < 0) counter(18000000, W / 2, 1320, 84, COL.woman, S.lt, S.wt(8), S.wt(11) + 0.2, { prefix: '+' }); }, { cam: { z0: 1.0, z1: 1.04 } }),
  // 21 Here, it takes about three generations. Then boys and girls are born one to one again.
  Object.assign((c, S) => { [0.01, 0.2, 0.5].forEach((frac, j) => { const p = pin(S, 4, 0.3, j * 0.25); if (p <= 0) return; const y = 520 + j * 240;
      text(`GEN ${j + 1}`, 150, y, 46, COL.dim, { align: 'left' });
      for (let k = 0; k < 14; k++) { c.fillStyle = (k + 0.5) / 14 < frac ? COL.man : COL.woman; c.beginPath(); c.arc(330 + k * 48, y, 18 * back(p), 0, 7); c.fill(); } });
    stamp('1 : 1', W / 2, 1300, 140, COL.green, S.lt, S.wt(12)); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 22 So humanity survives. But every person alive a hundred years from now comes from a few thousand men in a freezer.
  Object.assign((c, S) => { c.fillStyle = '#0e1d33'; rr(320, 380, 440, 360, 30); c.fill(); c.strokeStyle = '#9fd8ff'; c.lineWidth = 8; rr(320, 380, 440, 360, 30); c.stroke();
    for (let k = 0; k < 6; k++) vial(380 + k * 64, 560, 0.75, '#bfe7ff', after(S, 17) > 0 ? 0.6 : 0);
    const roots = []; for (let k = 0; k < 6; k++) roots.push([380 + k * 64, 680]); tree(c, roots, LEAVES, clamp(after(S, 4) / 2.0));
    stamp('A FEW THOUSAND MEN IN A FREEZER', W / 2, 1360, 54, '#9fd8ff', S.lt, S.wt(18)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 23 Part four: what if every woman vanished instead? Follow, so you don't miss it.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.5; crowd(S, after(S, 6) > 0 ? S.wt(6) - 0.1 : null, 'woman'); c.restore();
    text('PART 4', W / 2, 440, 140, COL.amber, { stroke: 12, a: pin(S, 0, 0.3) }); text('NO WOMEN?', W / 2, 580, 76, COL.white, { stroke: 8, a: pin(S, 2, 0.3) });
    if (after(S, 8) > 0) { const p = back(pin(S, 8, 0.3)); c.save(); c.translate(W / 2, 1210); c.scale(p * (1 + 0.05 * Math.sin(S.lt * 8)), p); c.fillStyle = COL.red; rr(-230, -60, 460, 120, 60); c.fill(); text('FOLLOW', 0, 4, 70, '#fff'); c.restore(); } },
    { cam: { z0: 1.0, z1: 1.05 }, noflash: true }),
];

export const CLOCK = [
  () => 'MONTH 9', () => 'MONTH 9', () => 'BOY · DAY 1', () => 'BOY · DAY 1', () => 'YEAR 1', () => 'YEAR 1', () => 'YEAR 2',
  () => 'REAL LIFE', () => 'REAL LIFE', () => 'YEAR 5', () => 'YEAR 20', () => 'NATURE', () => 'NATURE', () => 'THE RISK',
  () => 'YEAR 18', () => 'YEAR 18', () => 'YEAR 18', () => '???', () => '1200s', () => 'HISTORY', () => '1959', () => 'YEAR 75', () => 'YEAR 100', () => 'PART 4',
];
