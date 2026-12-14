// Part 2: "The Day After Every Man Disappeared" — one scene per narration line. S = {lt, dur, wt(k), p, f, words}.
import { W, H, COL, clamp, ease, out, back, lerp, rnd, rr, text, person, puff, plane, skyline, stamp, counter, ring, bar, shade } from './kit.js';
import { g, after, pin, stars, ground, crowd, cot, mouse, bolt, glitchText, xmark, truck, helmet, tc, BASE } from './scenes_men.js';

export function flames(x, y, s, f) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s);
  for (let k = 0; k < 3; k++) { const h = 90 + 40 * Math.sin(f * 0.5 + k * 2), col = ['#ff3b1f', '#ff8a1f', '#ffd23f'][k], w = 60 - k * 16;
    c.fillStyle = col; c.beginPath(); c.moveTo(-w, 0); c.quadraticCurveTo(-w * 0.8, -h * 0.6, 0, -h * (1 - k * 0.2)); c.quadraticCurveTo(w * 0.8, -h * 0.6, w, 0); c.closePath(); c.fill(); }
  c.restore(); }
export function smoke(x, y, f, a = 0.5) { const c = g(); for (let k = 0; k < 8; k++) { const t = ((f * 0.01 + k / 8) % 1); c.fillStyle = `rgba(60,60,70,${a * (1 - t)})`; c.beginPath(); c.arc(x + Math.sin(k * 3 + t * 4) * 40, y - t * 520, 40 + t * 110, 0, 7); c.fill(); } }
export function coins(x, y, s, n = 5) { const c = g(); for (let k = 0; k < n; k++) { c.fillStyle = '#e8b42a'; c.beginPath(); c.ellipse(x, y - k * 18 * s, 60 * s, 18 * s, 0, 0, 7); c.fill(); c.strokeStyle = '#a07416'; c.lineWidth = 4; c.stroke(); } }
export function house(x, y, s, col = '#cfd8ea') { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-70, -110, 140, 110);
  c.fillStyle = '#c0504d'; c.beginPath(); c.moveTo(-90, -110); c.lineTo(0, -190); c.lineTo(90, -110); c.fill(); c.fillStyle = '#3a4660'; c.fillRect(-20, -60, 40, 60); c.restore(); }
export function tower(x, y, s) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8aa0c8'; c.fillRect(-60, -260, 120, 260);
  c.fillStyle = '#ffe08a'; for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) c.fillRect(-45 + k * 34, -240 + r * 34, 22, 20); c.restore(); }
export function barn(x, y, s) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#b0413e'; c.fillRect(-80, -120, 160, 120);
  c.fillStyle = '#7a2a28'; c.beginPath(); c.moveTo(-95, -120); c.lineTo(0, -190); c.lineTo(95, -120); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(-30, -70, 60, 70); c.beginPath(); c.moveTo(-30, -70); c.lineTo(30, 0); c.moveTo(30, -70); c.lineTo(-30, 0); c.stroke(); c.restore(); }
export function missile(x, y, s) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#cfd6e4'; rr(-40, -420, 80, 380, 30); c.fill();
  c.beginPath(); c.moveTo(-40, -380); c.quadraticCurveTo(0, -500, 40, -380); c.fill(); c.fillStyle = '#7d8aa6'; c.beginPath(); c.moveTo(-40, -80); c.lineTo(-90, -20); c.lineTo(-40, -40); c.moveTo(40, -80); c.lineTo(90, -20); c.lineTo(40, -40); c.fill();
  c.fillStyle = '#ffc43d'; c.beginPath(); c.arc(0, -250, 38, 0, 7); c.fill(); c.fillStyle = '#111';
  for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(0, -250); c.arc(0, -250, 34, -Math.PI / 2 + k * 2.094 - 0.5, -Math.PI / 2 + k * 2.094 + 0.5); c.fill(); }
  c.fillStyle = '#ffc43d'; c.beginPath(); c.arc(0, -250, 9, 0, 7); c.fill(); c.restore(); }
export function chromo(x, y, s, kind, col, glow = 0) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s);
  if (glow) { c.shadowColor = col; c.shadowBlur = 40 * glow; }
  c.strokeStyle = col; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath();
  if (kind === 'X') { c.moveTo(-50, -90); c.lineTo(50, 90); c.moveTo(50, -90); c.lineTo(-50, 90); } else { c.moveTo(-50, -90); c.lineTo(0, 0); c.moveTo(50, -90); c.lineTo(0, 0); c.lineTo(0, 90); }
  c.stroke(); c.restore(); }
export function baby(x, y, s, col) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f1d3b8'; c.beginPath(); c.arc(0, -40, 30, 0, 7); c.fill();
  c.fillStyle = col; rr(-42, -14, 84, 64, 30); c.fill(); c.restore(); }
export function dawn(c) { const sky = c.createLinearGradient(0, 200, 0, 1250); sky.addColorStop(0, '#22305a'); sky.addColorStop(1, '#e08a6a'); c.fillStyle = sky; c.fillRect(0, 0, W, 1250); }

export const SCENES = [
  // 0 Yesterday, every man on Earth vanished. This is what really happens next.
  Object.assign((c, S) => { dawn(c); skyline(900, 11, () => false, { scale: 0.8 }); ground(860, '#1a1626'); crowd(S, -100);
    if (after(S, 6) > 0) text('WHAT REALLY HAPPENS NEXT', W / 2, 420, 62, COL.white, { stroke: 10, a: pin(S, 6) }); },
    { cam: { z0: 1.0, z1: 1.1 }, noflash: true }),
  // 1 And one twist at the end changes everything.
  Object.assign((c, S) => { const p = back(clamp(S.lt / 0.5)); c.save(); c.translate(W / 2, 700); c.scale(p, p);
    c.fillStyle = '#1b2540'; rr(-240, -230, 480, 460, 40); c.fill(); c.strokeStyle = COL.amber; c.lineWidth = 10; rr(-240, -230, 480, 460, 40); c.stroke(); c.restore();
    glitchText('?', W / 2, 710, 300, COL.amber, S, after(S, 6) > 0 ? 1.4 : 0.4); stamp('THE TWIST', W / 2, 1010, 80, COL.amber, S.lt, S.wt(6)); },
    { cam: { z0: 1.05, z1: 1.15 } }),
  // 2 Week one. The disaster keeps going. Crashes, fires and breakdowns, with most firefighters gone.
  Object.assign((c, S) => {
    stars(4, 40); skyline(1250, 23, (b, cc, r) => rnd(b * 7 + cc + r) < 0.25, { scale: 1.1 }); ground(1250, '#07090f');
    if (after(S, 7) > 0) [[260, 1250], [700, 1250], [900, 1250]].forEach(([x, y], k) => { if (after(S, 7, k * 0.2) > 0) { smoke(x, y - 200, S.f + k * 40, 0.45); flames(x, y - 20, 1.6, S.f + k * 7); } });
    if (after(S, 6) > 0 && after(S, 9) < 0) { truck(540, 1240, 1.4, 1, COL.red); }
    if (after(S, 11) > 0) { c.fillStyle = 'rgba(7,11,22,0.75)'; c.fillRect(0, 300, W, 620);
      for (let k = 0; k < 10; k++) { const keep = k === 4; helmet(150 + (k % 5) * 195, 520 + Math.floor(k / 5) * 200, 1.1, keep ? COL.woman : COL.red);
        if (!keep && after(S, 12, k * 0.04) > 0) { c.fillStyle = 'rgba(7,11,22,0.8)'; c.beginPath(); c.arc(150 + (k % 5) * 195, 520 + Math.floor(k / 5) * 200, 60, 0, 7); c.fill(); } }
      text('FIREFIGHTERS', W / 2, 360, 70, COL.white, { stroke: 8 }); }
  }, { cam: { z0: 1.0, z1: 1.07 }, shake: (S) => (after(S, 6) > 0 && after(S, 6) < 0.4 ? 0.7 : 0.08), red: (S) => (after(S, 7) > 0 ? 0.25 : 0) }),
  // 3 Month one. Six out of ten paid workers were men. The world economy shrinks faster than in any depression in history.
  Object.assign((c, S) => {
    if (after(S, 10) < 0) { for (let k = 0; k < 10; k++) { const isM = k % 5 < 3, x = 150 + (k % 5) * 195, y = 820 + Math.floor(k / 5) * 330;
        if (isM && after(S, 9, (k % 5) * 0.08) > 0) { puff(x, y - 120, clamp(after(S, 9, (k % 5) * 0.08) / 0.5), COL.man, k * 5, 14, 90); continue; }
        person(x, y, 260 * back(pin(S, 2, 0.3, k * 0.03)), isM ? COL.man : COL.woman, !isM); }
      text('6 / 10 WORKERS', W / 2, 360, 92, COL.white, { stroke: 10, a: pin(S, 2) }); return; }
    c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(120, 420 + k * 150); c.lineTo(980, 420 + k * 150); c.stroke(); }
    text('WORLD ECONOMY', 140, 340, 60, COL.white, { align: 'left', stroke: 8 });
    const shown = clamp(after(S, 10) / 1.2); c.strokeStyle = COL.red; c.lineWidth = 14; c.lineJoin = 'round'; c.beginPath();
    for (let k = 0; k <= 40 * shown; k++) { const x = 120 + k * 21.5, y = k < 14 ? 620 - k * 8 + rnd(k) * 20 : 508 + (k - 14) * 26 + rnd(k) * 20; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    stamp('WORST CRASH EVER', W / 2, 1180, 76, COL.red, S.lt, S.wt(18));
  }, { cam: { z0: 1.0, z1: 1.05 }, shake: (S) => (after(S, 13) > 0 && after(S, 13) < 0.4 ? 0.5 : 0) }),
  // 4 But the money doesn't vanish. Eighty-six percent of billionaires were men. Overnight, their fortunes pass to wives, daughters and mothers.
  Object.assign((c, S) => {
    if (after(S, 11) < 0) { for (let k = 0; k < 5; k++) coins(200 + k * 170, 1150, 1.2, 4 + (k * 3) % 5);
      counter(86, W / 2, 520, 220, COL.man, S.lt, S.wt(5), S.wt(6) + 0.2, { suffix: '%' }); text('OF BILLIONAIRES WERE MEN', W / 2, 680, 54, COL.white, { stroke: 8, a: pin(S, 8) }); return; }
    coins(W / 2, 640, 1.8, 6);
    [[16, 'WIFE', 200], [17, 'DAUGHTER', 540], [19, 'MOTHER', 880]].forEach(([k, lab, x]) => { const p = pin(S, k, 0.3); if (p <= 0) return;
      c.strokeStyle = COL.amber; c.lineWidth = 10; c.setLineDash([20, 14]); c.beginPath(); c.moveTo(W / 2, 700); c.lineTo(lerp(W / 2, x, p), lerp(700, 960, p)); c.stroke(); c.setLineDash([]);
      person(x, 1260, 280 * back(p), COL.woman, true); text(lab, x, 1300, 44, COL.woman, { stroke: 6, a: p }); });
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 5 It's the biggest inheritance in history. Homes, farms, companies, all changing hands in one night.
  Object.assign((c, S) => { ground(1150, '#0e1528');
    if (after(S, 6) < 0) { coins(W / 2, 1000, 2.2 * (1 + 0.04 * Math.sin(S.lt * 9)), 7); for (let k = 0; k < 10; k++) { const t = (S.lt * 1.5 + k / 10) % 1; coins(120 + k * 95, 300 + t * 900, 0.5, 1); } }
    stamp('BIGGEST INHERITANCE IN HISTORY', W / 2, 420, 52, COL.amber, S.lt, S.wt(2), -0.04);
    const items = [[6, (x) => house(x, 1150, 1.6)], [7, (x) => barn(x, 1150, 1.4)], [8, (x) => tower(x, 1150, 1.6)]];
    items.forEach(([k, draw], j) => { const p = pin(S, k, 0.3); if (p <= 0) return; const x = 200 + j * 340; c.save(); c.translate(x, 1150); c.scale(back(p), back(p)); c.translate(-x, -1150); draw(x); c.restore();
      if (after(S, 10) > 0) { c.save(); c.translate(x, 760); c.fillStyle = COL.woman; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); text('♀', 0, 4, 54, '#fff'); c.restore(); } });
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 6 Then something nobody expected. About ninety-five percent of murderers are men.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 20; k++) { const isW = k === 11; person(150 + (k % 5) * 195, 900 + Math.floor(k / 5) * 140, 120 * back(pin(S, 4, 0.25, k * 0.02)), isW ? COL.woman : '#5b6b8e', isW, { a: 0.9 }); }
    counter(95, W / 2, 470, 220, COL.red, S.lt, S.wt(5), S.wt(6) + 0.2, { suffix: '%' }); text('OF MURDERERS ARE MEN', W / 2, 630, 56, COL.white, { stroke: 8, a: pin(S, 8) });
  }, { cam: { z0: 1.06, z1: 1.0 }, red: (S) => 0.25 }),
  // 7 Murders could fall by around ninety percent. Streets become the safest they've ever been.
  Object.assign((c, S) => {
    if (after(S, 7) < 0) { const h = 620 * (1 - 0.9 * ease(after(S, 2) / 0.8)); c.fillStyle = 'rgba(255,255,255,0.1)'; c.fillRect(380, 500, 320, 620);
      c.fillStyle = after(S, 5) > 0 ? COL.green : COL.red; c.fillRect(380, 1120 - h, 320, h); text('MURDERS', W / 2, 420, 66, COL.white, { stroke: 8 });
      counter(90, W / 2, 1250, 120, COL.green, S.lt, S.wt(5), S.wt(6) + 0.1, { prefix: '-', suffix: '%' }); return; }
    stars(17, 60); skyline(1150, 33, () => true, { scale: 0.9 }); ground(1150, '#0b1222');
    for (let k = 0; k < 4; k++) { const x = 140 + k * 260; c.fillStyle = '#3a4660'; c.fillRect(x - 6, 820, 12, 330); const gl = c.createRadialGradient(x, 820, 10, x, 820, 220); gl.addColorStop(0, 'rgba(255,220,140,0.55)'); gl.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = gl; c.fillRect(x - 220, 600, 440, 560); }
    for (let k = 0; k < 3; k++) person(lerp(-100 + k * 200, 300 + k * 260, ease(S.p)), 1150, 240, COL.woman, true);
    stamp('SAFEST EVER', W / 2, 480, 100, COL.green, S.lt, S.wt(10));
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 8 Most armies are gone too. Many wars simply stop.
  Object.assign((c, S) => { ground(1150, '#1a1f14');
    for (let k = 0; k < 15; k++) { const x = 130 + (k % 5) * 205, y = 600 + Math.floor(k / 5) * 200, gone = after(S, 1, (k % 5) * 0.05) > 0;
      if (gone) { puff(x, y, clamp(after(S, 1, (k % 5) * 0.05) / 0.5), '#6b7a4a', k * 3, 12, 70); continue; } helmet(x, y, 1.0, '#6b7a4a'); }
    if (after(S, 5) > 0) { const p = back(pin(S, 5, 0.4)); c.save(); c.translate(W / 2, 760); c.scale(p, p); c.fillStyle = '#5b4a3a'; c.fillRect(-8, -200, 16, 420); c.fillStyle = '#f4f6fb'; c.beginPath(); c.moveTo(8, -200); c.quadraticCurveTo(120, -230 + Math.sin(S.lt * 6) * 20, 230, -190); c.lineTo(230, -60); c.quadraticCurveTo(120, -90 + Math.sin(S.lt * 6 + 1) * 20, 8, -60); c.fill(); c.restore(); }
    stamp('CEASEFIRE', W / 2, 1100, 100, COL.white, S.lt, S.wt(8));
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 9 But thousands of nuclear weapons are still out there, guarded by skeleton crews. It's the most dangerous week in history.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H); ground(1150, '#0a0d14');
    const p = back(pin(S, 3, 0.4)); c.save(); c.translate(W / 2, 1150); c.scale(p, p); c.translate(-W / 2, -1150); missile(W / 2, 1150, 1.3); c.restore();
    if (after(S, 9) > 0) person(780, 1150, 160, COL.woman, true);
    if (after(S, 15) > 0) glitchText('DANGER', W / 2, 360, 130, COL.red, S, 0.8);
  }, { cam: { z0: 1.0, z1: 1.12 }, red: (S) => (after(S, 13) > 0 ? 0.5 + 0.4 * Math.sin(S.lt * 9) : 0.15), shake: (S) => (after(S, 16) > 0 ? 0.25 : 0) }),
  // 10 Year one. Cities go hungry, but villages don't.
  Object.assign((c, S) => {
    c.fillStyle = '#141a2a'; c.fillRect(0, 0, W / 2, H); c.fillStyle = '#1b2a1a'; c.fillRect(W / 2, 0, W / 2, H);
    for (let r = 0; r < 4; r++) { c.fillStyle = '#3a4660'; c.fillRect(40, 600 + r * 160, 460, 14); }
    text('CITY', W / 4, 420, 70, COL.red, { stroke: 8 }); text('VILLAGE', W * 0.75, 420, 70, COL.green, { stroke: 8 });
    if (after(S, 6) > 0) { for (let r = 0; r < 4; r++) { c.fillStyle = '#4c8a3a'; c.fillRect(W / 2 + 30, 640 + r * 150, 480, 60); for (let k = 0; k < 9; k++) { c.fillStyle = '#7bc46a'; c.beginPath(); c.arc(W / 2 + 60 + k * 52, 640 + r * 150, 22, Math.PI, 0); c.fill(); } } }
    xmark(W / 4, 900, 1.2, pin(S, 4, 0.25));
    c.fillStyle = '#fff'; c.fillRect(W / 2 - 4, 300, 8, 1100);
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 11 In sub-Saharan Africa, women are already half of everyone who grows and handles food.
  Object.assign((c, S) => { const sky = c.createLinearGradient(0, 200, 0, 1150); sky.addColorStop(0, '#f0a050'); sky.addColorStop(1, '#ffd38a'); c.fillStyle = sky; c.fillRect(0, 0, W, 1150); ground(1150, '#6a5a2a');
    c.fillStyle = '#fff2c0'; c.beginPath(); c.arc(820, 380, 90, 0, 7); c.fill();
    for (let k = 0; k < 6; k++) person(120 + k * 170, 1150, 230, COL.woman, true, { pose: Math.floor(S.lt * 2 + k) % 2 ? 'arms' : 'stand' });
    if (after(S, 5) > 0) { c.fillStyle = 'rgba(7,11,22,0.75)'; rr(240, 480, 600, 380, 40); c.fill(); ring(W / 2, 670, 140, ease(after(S, 6) / 0.7) * 0.49, COL.woman, 40); text('49%', W / 2, 676, 90, COL.white, { stroke: 8 }); }
    text('SUB-SAHARAN AFRICA', W / 2, 330, 56, '#3a2a10', { w: 900 });
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 12 And the sky changes. In twenty twenty, lockdowns cut carbon emissions by seven percent, the biggest drop ever recorded.
  Object.assign((c, S) => {
    if (after(S, 4) < 0) { const k = ease(S.lt / Math.max(0.5, S.wt(4))); const sky = c.createLinearGradient(0, 200, 0, 1250);
      sky.addColorStop(0, `rgb(${lerp(110, 60, k)},${lerp(95, 140, k)},${lerp(80, 220, k)})`); sky.addColorStop(1, `rgb(${lerp(150, 170, k)},${lerp(130, 210, k)},${lerp(100, 255, k)})`); c.fillStyle = sky; c.fillRect(0, 0, W, 1250);
      skyline(1250, 45, () => false); return; }
    c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(120, 420 + k * 150); c.lineTo(980, 420 + k * 150); c.stroke(); }
    text('CO₂ EMISSIONS', 140, 340, 60, COL.white, { align: 'left', stroke: 8 });
    const years = 12, shown = clamp(after(S, 4) / 1.0); c.strokeStyle = '#9fd8ff'; c.lineWidth = 12; c.beginPath();
    for (let k = 0; k <= years * shown; k++) { const x = 140 + k * 70, y = 1000 - k * 40 + (k === 8 ? 90 : 0); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    if (after(S, 12) > 0) { text('2020', 700, 1050, 44, COL.dim); text('-7%', 700, 780, 110, COL.green, { stroke: 10 }); }
    stamp('BIGGEST DROP EVER', W / 2, 1220, 72, COL.green, S.lt, S.wt(15));
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 13 Now half of humanity is gone. The air gets cleaner than anyone alive has ever seen.
  Object.assign((c, S) => { const sky = c.createLinearGradient(0, 200, 0, 1250); sky.addColorStop(0, '#2f8fe8'); sky.addColorStop(1, '#bfe7ff'); c.fillStyle = sky; c.fillRect(0, 0, W, 1250);
    c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(820, 400, 100, 0, 7); c.fill();
    for (let k = 0; k < 6; k++) { const x = (k * 230 + S.lt * 120) % (W + 200) - 100, y = 520 + (k % 3) * 70; c.strokeStyle = '#1b2540'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 30, y); c.quadraticCurveTo(x - 15, y - 18 - 6 * Math.sin(S.lt * 9 + k), x, y); c.quadraticCurveTo(x + 15, y - 18 - 6 * Math.sin(S.lt * 9 + k), x + 30, y); c.stroke(); }
    skyline(1250, 77, () => false, { scale: 1.0 }); ground(1250, '#3a6a3a');
    stamp('CLEANEST AIR IN A LIFETIME', W / 2, 330, 52, COL.green, S.lt, S.wt(9), -0.03);
  }, { cam: { z0: 1.0, z1: 1.1 } }),
  // 14 Science goes all in. In twenty twenty-three, scientists in Japan made eggs from the cells of male mice.
  Object.assign((c, S) => {
    for (let k = 0; k < 26; k++) { const y = 400 + k * 30, ph = S.lt * 3 + k * 0.45, x1 = W / 2 + Math.sin(ph) * 120, x2 = W / 2 - Math.sin(ph) * 120;
      c.fillStyle = 'rgba(120,220,255,0.6)'; c.beginPath(); c.arc(x1, y, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,122,138,0.6)'; c.beginPath(); c.arc(x2, y, 9, 0, 7); c.fill(); }
    stamp('2023 · JAPAN', W / 2, 330, 72, COL.amber, S.lt, S.wt(6) - 0.1, -0.06);
    if (after(S, 10) > 0) { c.fillStyle = 'rgba(7,11,22,0.88)'; c.fillRect(0, 380, W, 900); mouse(330, 900, 1.0, '#9fc8ff');
      const p = pin(S, 11, 0.35); c.strokeStyle = COL.white; c.lineWidth = 8; c.beginPath(); c.moveTo(520, 900); c.lineTo(520 + 140 * p, 900); c.stroke();
      if (p > 0) { c.save(); c.translate(800, 900); c.scale(back(p), back(p)); c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.fillStyle = '#ffb36b'; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.restore(); }
      text('MALE MOUSE  →  EGG', W / 2, 1120, 52, COL.white, { stroke: 6, a: pin(S, 16) }); }
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 15 Making sperm from women's cells is much harder. It needs genes found only on the Y chromosome.
  Object.assign((c, S) => {
    chromo(330, 800, 1.6, 'X', COL.woman); chromo(750, 800, 1.6, after(S, 13) > 0 ? 'Y' : 'X', after(S, 13) > 0 ? COL.man : COL.woman, after(S, 15) > 0 ? 1 : 0);
    text('WOMEN: X X', W / 2, 420, 70, COL.woman, { stroke: 8, a: clamp(1 - pin(S, 13)) }); text('ONLY MEN HAVE Y', W / 2, 420, 70, COL.man, { stroke: 8, a: pin(S, 13) });
    if (after(S, 15) > 0) stamp('GONE', 750, 1120, 110, COL.red, S.lt, S.wt(16));
  }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 16 Every lab on Earth chases the same goal: a baby without a father.
  Object.assign((c, S) => { stars(8, 80);
    c.fillStyle = '#1f4f8f'; c.beginPath(); c.arc(W / 2, 760, 330, 0, 7); c.fill(); c.fillStyle = '#2f7a4a';
    [[-120, -100, 110, 70], [80, 40, 130, 90], [-40, 150, 80, 60], [150, -160, 70, 50]].forEach(([x, y, w, h]) => { c.beginPath(); c.ellipse(W / 2 + x, 760 + y, w, h, 0.4, 0, 7); c.fill(); });
    for (let k = 0; k < 14; k++) { const a = rnd(k) * 6.28, r = rnd(k * 3) * 290, on = after(S, 1, k * 0.06) > 0; if (!on) continue; c.fillStyle = COL.amber; c.beginPath(); c.arc(W / 2 + Math.cos(a) * r, 760 + Math.sin(a) * r, 14 + 4 * Math.sin(S.lt * 8 + k), 0, 7); c.fill(); }
    if (after(S, 8) > 0) { cot(W / 2, 1300, 1.3); text('NO FATHER?', W / 2, 1180, 56, COL.amber, { stroke: 8, a: pin(S, 12) }); }
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 17 Now, the twist.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); glitchText('THE TWIST', W / 2, 760, 150, COL.amber, S, 1); },
    { cam: { z0: 1.0, z1: 1.15 }, noflash: true, red: (S) => 0.3 + 0.3 * Math.sin(S.lt * 8) }),
  // 18 Sperm banks didn't just store sperm. They stored the last Y chromosomes on Earth.
  Object.assign((c, S) => {
    c.fillStyle = '#0e1d33'; rr(160, 380, 760, 760, 40); c.fill(); c.strokeStyle = '#9fd8ff'; c.lineWidth = 8; rr(160, 380, 760, 760, 40); c.stroke();
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const idx = r * 6 + k, hero = idx === 15, lit = hero && after(S, 9) > 0;
      c.save(); if (lit) { c.shadowColor = COL.man; c.shadowBlur = 50; } c.fillStyle = lit ? COL.man : '#bfe7ff'; rr(220 + k * 112, 440 + r * 170, 50, 130, 20); c.fill(); c.restore(); }
    if (after(S, 10) > 0) { c.fillStyle = 'rgba(7,11,22,0.6)'; c.fillRect(0, 380, W, 770); chromo(W / 2, 760, 1.5 * back(pin(S, 10, 0.4)), 'Y', COL.man, 1); }
    stamp('THE LAST Y ON EARTH', W / 2, 1240, 66, COL.man, S.lt, S.wt(11));
  }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 19 About half the babies born from them are boys.
  Object.assign((c, S) => {
    for (let k = 0; k < 10; k++) { const boy = k % 2 === 1 && after(S, 8) > 0; baby(150 + (k % 5) * 195, 640 + Math.floor(k / 5) * 260, 1.6 * back(pin(S, 3, 0.25, k * 0.05)), boy ? COL.man : (after(S, 8) > 0 ? COL.woman : '#cfd8ea')); }
    counter(50, W / 2, 1150, 150, COL.man, S.lt, S.wt(8), S.wt(8) + 0.4, { suffix: '% BOYS' });
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 20 Nine months later, the first boy is born. He becomes the most protected child in human history.
  Object.assign((c, S) => { c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 3; k++) { const x = 200 + k * 340; const gl = c.createLinearGradient(x, 0, W / 2, 900); gl.addColorStop(0, 'rgba(255,240,200,0.35)'); gl.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = gl; c.beginPath(); c.moveTo(x - 40, 0); c.lineTo(x + 40, 0); c.lineTo(W / 2 + 200, 1000); c.lineTo(W / 2 - 200, 1000); c.fill(); }
    cot(W / 2, 1000, 2.2); if (after(S, 5) > 0) baby(W / 2, 900, 1.6 * back(pin(S, 5, 0.4)), COL.man);
    if (after(S, 11) > 0) { const p = ease(pin(S, 11, 0.6)); c.strokeStyle = `rgba(120,220,255,${0.8 * p})`; c.lineWidth = 10; c.beginPath(); c.arc(W / 2, 900, 300 + 20 * Math.sin(S.lt * 5), Math.PI, 0); c.stroke();
      for (let k = 0; k < 6; k++) person(140 + k * 160 + (k > 2 ? 0 : 0), 1250, 220, COL.woman, true); }
    stamp('BOY #1', W / 2, 440, 120, COL.man, S.lt, S.wt(5) + 0.1);
  }, { cam: { z0: 1.0, z1: 1.12 } }),
  // 21 Men come back. One baby at a time, in a world of four billion women.
  Object.assign((c, S) => {
    const cols = 24, rows = 30; let n = 0;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const blue = rnd(r * 99 + k * 7.7) < 0.012 * (1 + 3 * S.p) && after(S, 3, rnd(r + k) * 2) > 0;
      c.fillStyle = blue ? COL.man : 'rgba(255,122,138,0.55)'; c.beginPath(); c.arc(60 + k * 40.5, 380 + r * 32, blue ? 13 : 9, 0, 7); c.fill(); if (blue) n++; }
    text('4,000,000,000 WOMEN', W / 2, 290, 60, COL.woman, { stroke: 8, a: pin(S, 12) });
  }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 22 So, is it a better world? Safer, yes. Cleaner, yes. Richer? No.
  Object.assign((c, S) => {
    [[6, 'SAFER', true], [8, 'CLEANER', true], [10, 'RICHER', false]].forEach(([k, lab, ok], j) => { const p = pin(S, k, 0.3); if (p <= 0) return; const y = 520 + j * 260;
      c.fillStyle = '#16213b'; rr(150, y - 100, 780, 200, 30); c.fill(); text(lab, 450, y, 86, COL.white, { stroke: 8 });
      if (ok) { c.save(); c.translate(820, y); c.scale(back(p), back(p)); c.strokeStyle = COL.green; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(-44, 0); c.lineTo(-10, 38); c.lineTo(54, -44); c.stroke(); c.restore(); }
      else xmark(820, y, 0.8, pin(S, 11, 0.25)); });
  }, { cam: { z0: 1.0, z1: 1.04 } }),
  // 23 And for the next hundred years, lonelier than anyone imagined.
  BASE[22],
  // 24 Part three: ... Follow, so you don't miss it.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    const boyEnd = S.words.join(' ').toLowerCase().includes('boy');
    if (boyEnd) { cot(W / 2, 1000, 2.0, 0.6); baby(W / 2, 900, 1.5, COL.man); } else { c.save(); c.globalAlpha = 0.5; crowd(S, null); c.restore(); }
    text('PART 3', W / 2, 440, 140, COL.amber, { stroke: 12, a: pin(S, 0, 0.3) });
    text(boyEnd ? 'THE FIRST BOY' : 'NO WOMEN?', W / 2, 580, 76, COL.white, { stroke: 8, a: pin(S, 2, 0.3) });
    if (after(S, S.words.length - 6) > 0) { const p = back(pin(S, S.words.length - 6, 0.3)); c.save(); c.translate(W / 2, 1210); c.scale(p * (1 + 0.05 * Math.sin(S.lt * 8)), p); c.fillStyle = COL.red; rr(-230, -60, 460, 120, 60); c.fill(); text('FOLLOW', 0, 4, 70, '#fff'); c.restore(); }
  }, { cam: { z0: 1.0, z1: 1.05 }, noflash: true }),
];

export const CLOCK = [
  () => 'DAY 2', () => 'DAY 2', () => 'WEEK 1', () => 'MONTH 1', () => 'MONTH 1', () => 'MONTH 1', () => 'MONTH 2', () => 'MONTH 2', () => 'MONTH 3', () => 'MONTH 3',
  () => 'YEAR 1', () => 'YEAR 1', () => 'YEAR 1', () => 'YEAR 2', () => 'YEAR 2', () => 'YEAR 2', () => 'YEAR 3',
  () => '???', () => 'YEAR 3', () => 'YEAR 3', () => 'YEAR 4', () => 'YEAR 20', () => 'YEAR 50', (S) => `YEAR ${Math.round(lerp(50, 100, ease(S.p)))}`, () => 'PART 3',
];
