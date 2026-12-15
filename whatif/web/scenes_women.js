// Part 4: "What If Every Woman Disappeared Tonight?" — one scene per narration line.
import { W, H, COL, clamp, ease, out, back, lerp, rnd, rr, text, person, puff, plane, skyline, stamp, counter, ring, bar } from './kit.js';
import { g, after, pin, stars, moon, ground, crowd, cot, mouse, glitchText, xmark, tc } from './scenes_men.js';
import { baby } from './scenes_after.js';

function vial(x, y, s, col = '#ffc7d0', glow = 0) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); if (glow) { c.shadowColor = col; c.shadowBlur = 50 * glow; }
  c.fillStyle = col; rr(-25, -75, 50, 150, 22); c.fill(); c.fillStyle = '#e9eef7'; rr(-30, -95, 60, 28, 8); c.fill(); c.restore(); }
function hospital(c, S) { c.fillStyle = '#e9eef7'; rr(200, 560, 680, 660, 20); c.fill(); c.fillStyle = '#cfd8ea'; c.fillRect(200, 560, 680, 50);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { c.fillStyle = '#ffe08a'; c.fillRect(240 + k * 124, 650 + r * 120, 80, 70); }
  c.fillStyle = COL.red; c.fillRect(W / 2 - 40, 360, 80, 220); c.fillRect(W / 2 - 110, 430, 220, 80); }
function monitor(x, y, S, k) { const c = g(); c.fillStyle = '#0b1324'; rr(x - 70, y - 50, 140, 100, 12); c.fill(); c.strokeStyle = COL.green; c.lineWidth = 4; c.beginPath();
  for (let i = 0; i <= 40; i++) { const xx = x - 60 + i * 3, ph = (i + S.f * 2 + k * 9) % 40; c.lineTo(xx, y + (ph > 30 && ph < 33 ? -30 : ph >= 33 && ph < 35 ? 20 : 0)); } c.stroke();
  if (Math.floor(S.lt * 3 + k) % 2) { c.fillStyle = COL.red; c.beginPath(); c.arc(x + 55, y - 38, 8, 0, 7); c.fill(); } }
function clockFace(c, S) { c.save(); c.translate(W / 2, 780); c.fillStyle = '#e9eef7'; c.beginPath(); c.arc(0, 0, 330, 0, 7); c.fill(); c.fillStyle = '#0a0f1c'; c.beginPath(); c.arc(0, 0, 300, 0, 7); c.fill();
  for (let k = 0; k < 12; k++) { c.save(); c.rotate(k * Math.PI / 6); c.fillStyle = '#e9eef7'; c.fillRect(-6, -290, 12, 40); c.restore(); }
  c.strokeStyle = COL.red; c.lineWidth = 10; c.lineCap = 'round'; const a = Math.floor(S.lt * 4) * Math.PI / 15; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 260, -Math.cos(a) * 260); c.stroke();
  c.strokeStyle = '#e9eef7'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -170); c.stroke(); c.restore(); }
function lamb(x, y, s) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f4efe6';
  for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(-60 + (k % 5) * 30, -20 - Math.floor(k / 5) * 26, 30, 0, 7); c.fill(); }
  c.fillStyle = '#d9cbb8'; c.beginPath(); c.ellipse(90, -40, 30, 22, 0.3, 0, 7); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.arc(100, -46, 4, 0, 7); c.fill(); c.restore(); }
function card(c, x, y, w, h, col) { c.fillStyle = '#16213b'; rr(x - w / 2, y - h / 2, w, h, 34); c.fill(); c.strokeStyle = col; c.lineWidth = 8; rr(x - w / 2, y - h / 2, w, h, 34); c.stroke(); }

export const SCENES = [
  // 0 Rewind. Midnight again. But this time, every woman on Earth vanishes.
  Object.assign((c, S) => { stars(3); moon(860, 330, 70); skyline(900, 11, () => true, { scale: 0.8 }); ground(860); crowd(S, S.wt(10) - 0.15, 'woman');
    if (after(S, 1) < 0) { c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 0, W, H); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(0, ((S.lt * 3000 + k * 330) % H), W, 6); } text('⏪ REWIND', W / 2, 760, 110, COL.white, { stroke: 12 }); } },
    { cam: { z0: 1.0, z1: 1.12 }, noflash: true, shake: (S) => (after(S, 10, -0.1) > 0 && after(S, 10, -0.1) < 0.5 ? 0.7 : 0) }),
  // 1 Four billion people, gone in one second. And this time, there's no twist that saves us.
  Object.assign((c, S) => { c.save(); c.globalAlpha = 0.25; for (let k = 0; k < 120; k++) person(60 + (k % 12) * 88, 330 + Math.floor(k / 12) * 110, 80, COL.woman, true, { a: clamp(1 - after(S, 0, (k % 13) * 0.05) / 0.4) }); c.restore();
    counter(4000000000, W / 2, 640, 132, COL.white, S.lt, 0.05, S.wt(2) + 0.2); text('PEOPLE GONE', W / 2, 770, 64, COL.woman, { a: pin(S, 1), stroke: 8 });
    stamp('NO TWIST', W / 2, 1050, 110, COL.red, S.lt, S.wt(12)); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 2 Minute one. Planes keep flying. The lights stay on. Then you walk into a hospital.
  Object.assign((c, S) => {
    if (after(S, 9) < 0) { stars(21, 60); skyline(1250, 41, () => true, { scale: 1.1 }); ground(1250, '#050912'); plane(lerp(-200, 1100, ease(S.lt / (S.wt(9) + 0.2))), 480, 420, -0.04);
      if (after(S, 5) > 0) stamp('LIGHTS ON ✓', W / 2, 330, 70, COL.green, S.lt, S.wt(6)); return; }
    ground(1220); hospital(c, S); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 3 Two out of three health workers are women. Most nurses, gone. Operations stop halfway.
  Object.assign((c, S) => { c.fillStyle = '#dfe7f2'; c.fillRect(0, 300, W, 1000); c.fillStyle = '#c7d2e2'; c.fillRect(0, 1150, W, 200);
    if (after(S, 8) < 0) { ring(W / 2, 640, 220, ease(after(S, 0) / 0.8) * 2 / 3, COL.woman, 56); text('2 / 3', W / 2, 640, 130, '#1b2540'); text('HEALTH WORKERS', W / 2, 920, 56, '#1b2540', { a: pin(S, 4) }); return; }
    for (let k = 0; k < 5; k++) { const x = 160 + k * 190, keep = k === 2, gone = !keep && after(S, 10, k * 0.05) > 0;
      if (gone) { puff(x, 1000, clamp(after(S, 10, k * 0.05) / 0.5), COL.woman, k * 7, 16, 120); continue; } person(x, 1150, 340, keep ? COL.man : COL.woman, !keep); }
    stamp('OPERATIONS STOPPED', W / 2, 420, 70, COL.red, S.lt, S.wt(12)); }, { cam: { z0: 1.0, z1: 1.06 }, red: (S) => (after(S, 12) > 0 ? 0.3 : 0) }),
  // 4 Newborn units go silent. Nobody there knows the routine.
  Object.assign((c, S) => { c.fillStyle = '#121a2e'; c.fillRect(0, 300, W, 1000); ground(1200, '#0e1528');
    for (let k = 0; k < 4; k++) { const x = 160 + k * 255; cot(x, 1060, 1.1); baby(x, 990, 0.9, COL.man); monitor(x, 760, S, k); }
    stamp('NOBODY KNOWS THE ROUTINE', W / 2, 420, 44, COL.red, S.lt, S.wt(4)); }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 5 Day one. Ninety-four percent of preschool teachers were women. Millions of dads pack a school bag for the first time.
  Object.assign((c, S) => {
    if (after(S, 9) < 0) { for (let k = 0; k < 100; k++) { const isM = k === 7 || k === 31 || k === 48 || k === 66 || k === 83 || k === 95;
        person(108 + (k % 10) * 96, 600 + Math.floor(k / 10) * 74, 66 * back(pin(S, 2, 0.3, (k % 10) * 0.02)), isM ? COL.man : COL.woman, !isM); }
      counter(94, W / 2, 330, 190, COL.woman, S.lt, S.wt(2), S.wt(3) + 0.2, { suffix: '%' }); text('OF PRESCHOOL TEACHERS', W / 2, 470, 52, COL.white, { stroke: 8, a: pin(S, 5) }); return; }
    ground(1200, '#0e1528'); person(W / 2 - 60, 1200, 480, COL.man, false, { pose: 'arms' });
    c.save(); c.translate(W / 2 + 120, 640); c.rotate(Math.PI + Math.sin(S.lt * 5) * 0.2); c.fillStyle = COL.amber; rr(-70, -90, 140, 180, 24); c.fill(); c.fillStyle = '#b58a1e'; rr(-50, -40, 100, 60, 12); c.fill(); c.restore();
    for (let k = 0; k < 5; k++) { const t = ((S.lt * 1.2 + k / 5) % 1); c.fillStyle = ['#ff7a8a', '#62c2ff', '#3ddc84', '#ffc43d', '#cfd8ea'][k]; rr(W / 2 + 90 + k * 12, 760 + t * 440, 50, 34, 6); c.fill(); }
    stamp('FIRST TIME', W / 2, 360, 90, COL.amber, S.lt, S.wt(18)); }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 6 Schools can't open. Daycares close. Every parent on Earth is now a single father.
  Object.assign((c, S) => {
    if (after(S, 5) < 0) { ground(1200); c.fillStyle = '#8a4b3c'; c.fillRect(200, 620, 680, 580); c.fillStyle = '#6e3a2e'; c.beginPath(); c.moveTo(170, 620); c.lineTo(540, 460); c.lineTo(910, 620); c.fill();
      c.fillStyle = '#3a2a22'; c.fillRect(440, 940, 200, 260); c.strokeStyle = '#cfd8ea'; c.lineWidth = 14; c.beginPath(); c.arc(540, 1030, 40, Math.PI, 0); c.stroke(); c.fillStyle = '#cfd8ea'; rr(490, 1030, 100, 80, 10); c.fill();
      stamp('CLOSED', W / 2, 760, 120, COL.red, S.lt, S.wt(2)); return; }
    ground(1200, '#0e1528'); person(W / 2, 1200, 520, COL.man, false); for (let k = 0; k < 4; k++) person(220 + k * 210 + (k > 1 ? 120 : 0), 1200, 200 * back(pin(S, 6, 0.3, k * 0.08)), COL.man, false);
    stamp('SINGLE FATHERS', W / 2, 420, 96, COL.man, S.lt, S.wt(12)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 7 Week one. The economy loses four in ten workers. Bad, but less than in Part one.
  Object.assign((c, S) => { text('WORKERS LOST', W / 2, 360, 66, COL.white, { stroke: 8 });
    const a = ease(after(S, 5) / 0.8), b = ease(after(S, 12) / 0.8);
    c.fillStyle = 'rgba(255,255,255,0.1)'; c.fillRect(250, 500, 220, 640); c.fillRect(610, 500, 220, 640);
    c.fillStyle = COL.woman; c.fillRect(610, 1140 - 640 * 0.4 * a, 220, 640 * 0.4 * a); c.fillStyle = COL.man; c.fillRect(250, 1140 - 640 * 0.6 * b, 220, 640 * 0.6 * b);
    if (a > 0.5) text('40%', 720, 1080 - 640 * 0.4, 80, COL.white, { stroke: 8 }); if (b > 0.5) text('60%', 360, 1080 - 640 * 0.6, 80, COL.white, { stroke: 8 });
    text('NO MEN', 360, 1200, 48, COL.man, { a: pin(S, 12) }); text('NO WOMEN', 720, 1200, 48, COL.woman, { a: pin(S, 5) }); }, { cam: { z0: 1.0, z1: 1.04 } }),
  // 8 Men learn nursing, cooking and childcare, fast. And they manage.
  Object.assign((c, S) => { [[2, 'NURSING'], [3, 'COOKING'], [5, 'CHILDCARE']].forEach(([k, lab], j) => { const p = pin(S, k, 0.3); if (p <= 0) return; const y = 520 + j * 260;
      card(c, W / 2, y, 780, 200, COL.man); text(lab, 600, y, 76, COL.white, { stroke: 8 });
      c.save(); c.translate(250, y); c.scale(back(p), back(p));
      if (j === 0) { c.fillStyle = COL.red; c.fillRect(-18, -60, 36, 120); c.fillRect(-60, -18, 120, 36); }
      if (j === 1) { c.fillStyle = '#9aa6c4'; rr(-70, -20, 140, 70, 14); c.fill(); c.fillRect(70, -10, 50, 12); for (let s = 0; s < 3; s++) { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-30 + s * 30, -30); c.quadraticCurveTo(-15 + s * 30, -55 - 6 * Math.sin(S.lt * 8 + s), -30 + s * 30, -80); c.stroke(); } }
      if (j === 2) { baby(0, 30, 1.1, COL.man); }
      c.restore(); });
    stamp('THEY MANAGE', W / 2, 1290, 70, COL.green, S.lt, S.wt(9)); }, { cam: { z0: 1.0, z1: 1.04 } }),
  // 9 But one clock can't be stopped.
  Object.assign((c, S) => { clockFace(c, S); }, { cam: { z0: 1.0, z1: 1.12 } }),
  // 10 No new babies. Ever.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); for (let k = 0; k < 6; k++) cot(180 + (k % 3) * 360, 820 + Math.floor(k / 3) * 300, 1.4, 0.55);
    if (after(S, 3) > 0) glitchText('EVER.', W / 2, 460, 150, COL.red, S, 0.8); },
    { cam: { z0: 1.12, z1: 1.0 }, noflash: true, red: (S) => 0.3 + 0.3 * Math.sin(S.lt * 6) }),
  // 11 In Part two, sperm banks saved us. Here, clinics still hold frozen eggs and embryos.
  Object.assign((c, S) => {
    if (after(S, 7) < 0) { for (let k = 0; k < 6; k++) vial(250 + k * 116, 800, 1.0, '#bfe7ff', 0.4); stamp('PART 2: SAVED BY A FREEZER', W / 2, 420, 56, COL.man, S.lt, S.wt(5)); return; }
    c.fillStyle = '#0e1d33'; rr(160, 380, 760, 760, 40); c.fill(); c.strokeStyle = '#ffc7d0'; c.lineWidth = 8; rr(160, 380, 760, 760, 40); c.stroke();
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) vial(245 + k * 118, 500 + r * 170, 0.75 * back(pin(S, 8, 0.25, (r * 6 + k) * 0.015)), r % 2 ? '#ffc7d0' : '#ffe9b0', 0.3);
    text('EGGS + EMBRYOS', W / 2, 1230, 60, COL.woman, { stroke: 8, a: pin(S, 11) }); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 12 But there's nobody left to carry them.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H); for (let k = 0; k < 5; k++) vial(300 + k * 120, 400, 0.6, '#ffc7d0', 0.2);
    c.save(); c.setLineDash([16, 14]); c.strokeStyle = 'rgba(255,122,138,0.8)'; c.lineWidth = 6; c.translate(W / 2, 1280); c.scale(5.0, 5.0); c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, -90, 11, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-15, -78); c.lineTo(15, -78); c.lineTo(16, -32); c.lineTo(-16, -32); c.closePath(); c.stroke(); c.restore();
    stamp('NOBODY', W / 2, 640, 110, COL.red, S.lt, S.wt(2)); }, { cam: { z0: 1.0, z1: 1.1 }, red: (S) => 0.2 }),
  // 13 Science tries. In twenty twenty-three, scientists in Japan made mice with two fathers.
  Object.assign((c, S) => {
    for (let k = 0; k < 26; k++) { const y = 400 + k * 30, ph = S.lt * 3 + k * 0.45, x1 = W / 2 + Math.sin(ph) * 120, x2 = W / 2 - Math.sin(ph) * 120;
      c.fillStyle = 'rgba(120,220,255,0.6)'; c.beginPath(); c.arc(x1, y, 9, 0, 7); c.arc(x2, y, 9, 0, 7); c.fill(); }
    stamp('2023 · JAPAN', W / 2, 330, 72, COL.amber, S.lt, S.wt(4) - 0.1, -0.06);
    if (after(S, 8) > 0) { c.fillStyle = 'rgba(7,11,22,0.88)'; c.fillRect(0, 380, W, 900); mouse(260, 820, 0.8, '#9fc8ff'); mouse(760, 820, 0.8, '#9fc8ff');
      mouse(W / 2 - 30, 1060, 0.55 * back(pin(S, 11, 0.35)), '#cfd6e4'); text('TWO FATHERS', W / 2, 1230, 60, COL.man, { stroke: 8, a: pin(S, 12) }); } }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 14 But every one of those pups still grew inside a mother mouse.
  Object.assign((c, S) => { ground(1150, '#0d1529'); mouse(470, 900, 1.9, '#ffc7d0');
    if (after(S, 5) > 0) for (let k = 0; k < 3; k++) { const p = pin(S, 5, 0.3, k * 0.12); if (p > 0) { c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(400 + k * 60, 905, 26 * back(p), 0, 7); c.fill(); } }
    stamp('STILL NEEDED A MOTHER', W / 2, 460, 72, COL.woman, S.lt, S.wt(10)); }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 15 Artificial wombs? They've only kept premature lambs alive for a few weeks, not grown a baby from the start.
  Object.assign((c, S) => { c.fillStyle = '#0b1220'; c.fillRect(0, 300, W, 1000);
    c.fillStyle = 'rgba(150,200,255,0.18)'; c.strokeStyle = 'rgba(180,220,255,0.7)'; c.lineWidth = 8; c.beginPath(); c.ellipse(W / 2, 800, 330, 230, 0, 0, 7); c.fill(); c.stroke();
    lamb(W / 2 - 20, 860, 1.6 + 0.03 * Math.sin(S.lt * 3));
    if (after(S, 9) > 0) stamp('ONLY WEEKS', W / 2, 420, 100, COL.amber, S.lt, S.wt(11));
    xmark(W / 2, 1180, 0.8, pin(S, 13, 0.25)); }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 16 So the youngest boy alive tonight becomes, one day, the last human on Earth.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    const k = ease(clamp(after(S, 6) / 1.4)); if (k < 0.5) { cot(W / 2, 1050, 2.0, 1 - k * 2); baby(W / 2, 960, 1.4, COL.man); }
    if (k > 0) person(W / 2, 1200, 520, '#9fb6d8', false, { a: k, old: true });
    text('YEAR ' + Math.round(lerp(2026, 2100, k)), W / 2, 330, 96, COL.white, { stroke: 10 });
    stamp('THE LAST HUMAN', W / 2, 500, 66, COL.red, S.lt, S.wt(10)); }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 17 And it comes sooner. Men live about five years less than women.
  Object.assign((c, S) => { text('LIFE EXPECTANCY', W / 2, 360, 66, COL.white, { stroke: 8 });
    const p = ease(after(S, 4) / 0.8); bar(150, 560, 780, 80, (73.8 / 90) * p, COL.woman); text('WOMEN 73.8', 160, 690, 48, COL.woman, { align: 'left', a: p });
    bar(150, 800, 780, 80, (68.4 / 90) * p, COL.man); text('MEN 68.4', 160, 930, 48, COL.man, { align: 'left', a: p });
    stamp('-5 YEARS', W / 2, 1160, 120, COL.red, S.lt, S.wt(8)); }, { cam: { z0: 1.0, z1: 1.04 } }),
  // 18 Around the year twenty-one hundred, the last man switches off the lights.
  Object.assign((c, S) => { stars(31, 80); const sweep = (after(S, 8) / 1.6) * (W + 200) - 100;
    skyline(1250, 41, (b, cc, r, x) => x + cc * 30 > sweep, { scale: 1.15 }); ground(1250, '#050912'); person(160, 1250, 300, '#9fb6d8', false, { old: true });
    text('2100', W / 2, 400, 110, COL.white, { stroke: 10, a: pin(S, 3) }); }, { cam: { z0: 1.0, z1: 1.1 }, noflash: true }),
  // 19 A world with no men survives. A world with no women doesn't.
  Object.assign((c, S) => { c.fillStyle = '#10251a'; c.fillRect(0, 300, W / 2, 1000); c.fillStyle = '#2a1014'; c.fillRect(W / 2, 300, W / 2, 1000);
    text('NO MEN', W / 4, 420, 70, COL.white, { stroke: 8 }); text('NO WOMEN', W * 0.75, 420, 70, COL.white, { stroke: 8, a: pin(S, 6) });
    if (after(S, 5) > 0) { c.save(); c.translate(W / 4, 800); c.scale(back(pin(S, 5, 0.3)), back(pin(S, 5, 0.3))); c.strokeStyle = COL.green; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-20, 80); c.lineTo(110, -90); c.stroke(); c.restore(); text('SURVIVES', W / 4, 1050, 56, COL.green); }
    xmark(W * 0.75, 800, 1.3, pin(S, 11, 0.3)); if (after(S, 11) > 0) text('ENDS', W * 0.75, 1050, 56, COL.red);
    c.fillStyle = '#fff'; c.fillRect(W / 2 - 4, 300, 8, 1000); }, { cam: { z0: 1.0, z1: 1.04 } }),
  // 20 Because a freezer can store a life. Only a womb can grow one.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0e1d33'; rr(140, 520, 340, 440, 30); c.fill(); c.strokeStyle = '#9fd8ff'; c.lineWidth = 8; rr(140, 520, 340, 440, 30); c.stroke(); vial(310, 740, 1.2, '#bfe7ff', 0.5);
    text('STORE', 310, 1040, 60, '#9fd8ff', { a: pin(S, 3) });
    if (after(S, 7) > 0) { const p = back(pin(S, 7, 0.5)); const gl = c.createRadialGradient(780, 740, 20, 780, 740, 230 * p); gl.addColorStop(0, 'rgba(255,180,150,0.95)'); gl.addColorStop(1, 'rgba(255,120,138,0)'); c.fillStyle = gl; c.beginPath(); c.arc(780, 740, 230 * p, 0, 7); c.fill();
      baby(780, 760, 1.2 * p, '#ffd9c0'); text('GROW', 780, 1040, 60, COL.woman, { a: pin(S, 11) }); } }, { cam: { z0: 1.0, z1: 1.1 }, noflash: true }),
  // 21 Which world would you rather live in? Tell me in the comments, and follow for the next what if.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    card(c, 290, 700, 400, 460, COL.man); card(c, 790, 700, 400, 460, COL.woman);
    for (let k = 0; k < 6; k++) { person(200 + (k % 3) * 90, 820 + Math.floor(k / 3) * 0, 150, COL.woman, true); person(700 + (k % 3) * 90, 820, 150, COL.man, false); }
    text('NO MEN', 290, 560, 52, COL.white); text('NO WOMEN', 790, 560, 52, COL.white); text('?', W / 2, 700, 160, COL.amber, { stroke: 12, a: pin(S, 0, 0.3) });
    text('💬', W / 2, 1060, 90, '#fff', { a: pin(S, 7, 0.3) });
    if (after(S, 13) > 0) { const p = back(pin(S, 13, 0.3)); c.save(); c.translate(W / 2, 1210); c.scale(p * (1 + 0.05 * Math.sin(S.lt * 8)), p); c.fillStyle = COL.red; rr(-230, -60, 460, 120, 60); c.fill(); text('FOLLOW', 0, 4, 70, '#fff'); c.restore(); } },
    { cam: { z0: 1.0, z1: 1.05 }, noflash: true }),
];

export const CLOCK = [
  (S) => (S.lt < S.wt(1) ? '23:59:59' : S.lt < S.wt(10) ? '00:00:00' : '00:00:01'), (S) => tc(1 + S.lt), () => 'MINUTE 1', () => 'HOUR 1', () => 'HOUR 2',
  () => 'DAY 1', () => 'DAY 1', () => 'WEEK 1', () => 'MONTH 1', () => 'MONTH 6', () => 'YEAR 1', () => 'YEAR 1', () => 'YEAR 1',
  () => 'REAL LIFE', () => 'REAL LIFE', () => 'REAL LIFE', () => 'THE END', () => 'FACT', () => 'YEAR 2100', () => 'PART 1 vs 4', () => 'THE LESSON', () => 'YOUR CALL',
];
