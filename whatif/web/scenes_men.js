// "What if every man disappeared tonight?" — one scene per narration line. S = {lt, dur, wt(k), p, f}.
import { W, H, COL, clamp, ease, out, back, lerp, rnd, rr, text, person, puff, plane, skyline, stamp, counter, ring, bar, ctx, shade, MONO, FONT } from './kit.js';

export const g = () => ctx();
export const after = (S, k, d = 0) => S.lt - (S.wt(k) + d);           // seconds since word k
export const pin = (S, k, len = 0.35, d = 0) => clamp(after(S, k, d) / len);

export function stars(seed = 1, n = 90, a = 1) {
  const c = g(); c.save();
  for (let k = 0; k < n; k++) { c.globalAlpha = a * (0.3 + 0.7 * rnd(seed + k * 5)); c.fillStyle = '#fff'; c.fillRect(rnd(seed + k) * W, rnd(seed + k * 3) * H * 0.6, 3, 3); }
  c.restore();
}
export function moon(x, y, r) { const c = g(); c.fillStyle = '#f6f1d9'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = COL.bg0; c.beginPath(); c.arc(x + r * 0.45, y - r * 0.2, r * 0.9, 0, 7); c.fill(); }
export function ground(y, col = '#0c1426') { const c = g(); c.fillStyle = col; c.fillRect(-200, y, W + 400, H); }

// the crowd: rows of people in perspective; who(k) -> [isMan, vanishAt or null]
const CROWD = []; (() => { let k = 0; for (let r = 0; r < 5; r++) { const n = 6 + r, y = 820 + r * 120, h = 110 + r * 32;
  for (let i = 0; i < n; i++) { CROWD.push({ x: (i + 0.5 + (r % 2 ? 0.25 : -0.1)) * (W / n), y, h, man: rnd(k * 9.1 + 4) < 0.5, d: rnd(k * 3.7) * 0.35, k }); k++; } } })();
export function crowd(S, vanishT, sex = 'man', fade = 1) {
  CROWD.forEach((p) => {
    const isGone = sex === 'man' ? p.man : !p.man, v = vanishT == null ? -1 : (S.lt - vanishT - p.d) / 0.45;
    if (isGone && v > 0) { puff(p.x, p.y - p.h * 0.5, v, p.man ? COL.man : COL.woman, p.k * 13, 16, p.h * 0.6); return; }
    person(p.x, p.y, p.h, p.man ? COL.man : COL.woman, !p.man, { a: fade });
  });
}
export function cockpit(S, { right = null, alarm = 1 } = {}) {
  const c = g();
  c.fillStyle = '#0a1020'; c.fillRect(0, 0, W, H);
  // windscreen
  c.save(); c.beginPath(); c.moveTo(120, 260); c.lineTo(960, 260); c.lineTo(1040, 760); c.lineTo(40, 760); c.closePath(); c.clip();
  const sky = c.createLinearGradient(0, 260, 0, 760); sky.addColorStop(0, '#04070f'); sky.addColorStop(1, '#1a2f5c'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  stars(77, 60); c.restore();
  c.strokeStyle = '#2a3754'; c.lineWidth = 26; c.beginPath(); c.moveTo(120, 260); c.lineTo(960, 260); c.lineTo(1040, 760); c.lineTo(40, 760); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(540, 260); c.lineTo(540, 760); c.stroke();
  // dashboard
  c.fillStyle = '#18223a'; rr(-20, 740, W + 40, 360, 40); c.fill();
  for (let k = 0; k < 4; k++) { const on = alarm && Math.floor(S.lt * 4 + k) % 2 === 0;
    c.fillStyle = '#0b1324'; rr(90 + k * 235, 800, 190, 130, 14); c.fill();
    c.fillStyle = on ? COL.red : '#3a1018'; rr(110 + k * 235, 820, 150, 26, 8); c.fill();
    c.fillStyle = 'rgba(80,200,255,0.5)'; for (let j = 0; j < 3; j++) c.fillRect(110 + k * 235, 862 + j * 20, 60 + 70 * rnd(k * 3 + j), 8); }
  // seats (backs, seen from behind)
  [[300, false], [780, true]].forEach(([x, isRight]) => {
    c.fillStyle = '#26324f'; rr(x - 150, 1000, 300, 420, 60); c.fill(); c.fillStyle = '#1c2640'; rr(x - 110, 960, 220, 90, 40); c.fill();
    if (isRight && right) right(x);
  });
}
export function cot(x, y, s, a = 1) {
  const c = g(); c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#c9d4ea'; c.lineWidth = 6;
  c.fillStyle = 'rgba(200,215,240,0.08)'; rr(-80, -70, 160, 70, 12); c.fill(); c.stroke();
  for (let k = -60; k <= 60; k += 20) { c.beginPath(); c.moveTo(k, -70); c.lineTo(k, 0); c.stroke(); }
  c.beginPath(); c.moveTo(-70, 0); c.lineTo(-70, 60); c.moveTo(70, 0); c.lineTo(70, 60); c.stroke();
  c.restore();
}
export function mouse(x, y, s, col = '#cfd6e4', a = 1) {
  const c = g(); c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-90, 10); c.quadraticCurveTo(-170, 30, -190, -40); c.stroke();
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 95, 55, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(95, -10, 45, 35, 0.3, 0, 7); c.fill();
  c.fillStyle = '#ffb3c1'; c.beginPath(); c.arc(70, -55, 26, 0, 7); c.fill(); c.beginPath(); c.arc(138, 2, 8, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.arc(70, -55, 16, 0, 7); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.arc(110, -18, 6, 0, 7); c.fill();
  c.restore();
}
export function pylon(x, y, h, col = '#5b6b8e') {
  const c = g(); c.save(); c.strokeStyle = col; c.lineWidth = 7; c.translate(x, y);
  c.beginPath(); c.moveTo(-h * 0.22, 0); c.lineTo(0, -h); c.lineTo(h * 0.22, 0); c.stroke();
  for (let k = 1; k < 6; k++) { const yy = -h * k / 6, w = h * 0.22 * (1 - k / 6); c.beginPath(); c.moveTo(-w, yy); c.lineTo(w, yy - h / 6); c.moveTo(w, yy); c.lineTo(-w, yy - h / 6); c.stroke(); }
  c.beginPath(); c.moveTo(-h * 0.3, -h * 0.72); c.lineTo(h * 0.3, -h * 0.72); c.moveTo(-h * 0.22, -h * 0.85); c.lineTo(h * 0.22, -h * 0.85); c.stroke();
  c.restore();
}
export function bolt(x, y, s, col = COL.amber, a = 1) {
  const c = g(); c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.fillStyle = col;
  c.beginPath(); c.moveTo(10, -60); c.lineTo(-30, 8); c.lineTo(0, 8); c.lineTo(-12, 60); c.lineTo(32, -12); c.lineTo(2, -12); c.closePath(); c.fill(); c.restore();
}
export function glitchText(s, x, y, px, col, S, k = 1) {
  const c = g();
  for (let j = 0; j < 3; j++) { const dx = (rnd(S.f * 3 + j) - 0.5) * 24 * k; text(s, x + dx, y, px, j === 0 ? 'rgba(255,0,60,0.7)' : j === 1 ? 'rgba(0,220,255,0.7)' : col, { stroke: j === 2 ? px * 0.1 : 0 }); }
}

export const BASE = [
  // 0 At midnight, every man on Earth vanished.
  Object.assign((c, S) => { stars(3); moon(860, 330, 70); skyline(900, 11, () => true, { scale: 0.8 }); ground(860); crowd(S, S.wt(6) - 0.15); },
    { cam: { z0: 1.0, z1: 1.12 }, noflash: true, shake: (S) => (pin(S, 6, 0.5, -0.1) > 0 && pin(S, 6, 0.5, -0.1) < 1 ? 0.7 : 0) }),
  // 1 Four billion people. One second.
  Object.assign((c, S) => {
    c.save(); c.globalAlpha = 0.25; for (let k = 0; k < 120; k++) person(60 + (k % 12) * 88, 330 + Math.floor(k / 12) * 110, 80, COL.man, false, { a: clamp(1 - after(S, 0, (k % 13) * 0.05) / 0.4) }); c.restore();
    counter(4000000000, W / 2, 640, 132, COL.white, S.lt, 0.05, S.wt(2) + 0.2);
    text('PEOPLE GONE', W / 2, 770, 64, COL.man, { a: pin(S, 1), stroke: 8 });
    if (after(S, 3) > 0) { const p = back(pin(S, 3)); c.save(); c.translate(W / 2, 1040); c.scale(p, p); ring(0, 0, 130, clamp(after(S, 3) / 0.9), COL.red, 26); text('1 SEC', 0, 6, 70, COL.white); c.restore(); }
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 2 And by the end of this video, you'll see the one problem nobody can fix.
  Object.assign((c, S) => {
    const p = back(clamp(S.lt / 0.5));
    c.save(); c.translate(W / 2, 700); c.scale(p, p);
    c.fillStyle = '#1b2540'; rr(-240, -230, 480, 460, 40); c.fill(); c.strokeStyle = COL.red; c.lineWidth = 10; rr(-240, -230, 480, 460, 40); c.stroke();
    c.restore();
    glitchText('?', W / 2, 710, 300, COL.amber, S, after(S, 11) > 0 ? 1.4 : 0.4);
    for (let k = 0; k < 3; k++) { c.fillStyle = '#000'; rr(250, 1010 + k * 70, 580 - k * 120, 44, 8); c.fill(); }
    stamp('CLASSIFIED', W / 2, 1000, 70, COL.red, S.lt, S.wt(12));
  }, { cam: { z0: 1.05, z1: 1.15 }, shake: (S) => (after(S, 12) > 0 && after(S, 12) < 0.3 ? 0.6 : 0) }),
  // 3 Minute one. Ninety-five percent of airline pilots are men.
  Object.assign((c, S) => {
    stars(21); const x = lerp(-250, 820, ease(S.lt / (S.wt(2) + 0.3)));
    if (after(S, 2) < 0.2) plane(x, 520, 520, -0.05);
    const k = pin(S, 2, 0.3); if (k <= 0) return;
    counter(95, W / 2, 420, 220, COL.man, S.lt, S.wt(2), S.wt(3) + 0.2, { suffix: '%' });
    text('OF AIRLINE PILOTS', W / 2, 570, 58, COL.white, { a: k, stroke: 8 });
    for (let j = 0; j < 20; j++) { const pp = pin(S, 3, 0.25, j * 0.04); if (pp <= 0) continue;
      const isW = j === 13; person(150 + (j % 5) * 195, 860 + Math.floor(j / 5) * 175, 150 * back(pp), isW ? COL.woman : COL.man, isW); }
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 4 Thousands of cockpits, suddenly empty.
  Object.assign((c, S) => {
    if (after(S, 3) < 0) { cockpit(S); text('EMPTY', W / 2, 1180, 110, COL.red, { stroke: 12, a: 0.6 + 0.4 * Math.sin(S.lt * 12) }); return; }
    c.save(); const n = 3; for (let j = 0; j < 9; j++) { const pp = pin(S, 3, 0.2, j * 0.05); if (pp <= 0) continue;
      c.save(); c.translate((j % n) * W / n, 220 + Math.floor(j / n) * 380); c.scale(1 / n * back(pp), 1 / n * 0.95); cockpit(S); c.restore();
      c.strokeStyle = '#000'; c.lineWidth = 8; c.strokeRect((j % n) * W / n, 220 + Math.floor(j / n) * 380, W / n, 380); }
    c.restore(); stamp('NO PILOT', W / 2, 1300, 84, COL.red, S.lt, S.wt(4));
  }, { cam: { z0: 1.0, z1: 1.04 }, shake: (S) => 0.25, red: (S) => 0.4 + 0.3 * Math.sin(S.lt * 10) }),
  // 5 Where a woman co-pilot is flying, she takes over and lands.
  Object.assign((c, S) => {
    if (after(S, 8) < 0) {
      cockpit(S, { alarm: after(S, 6) < 0 ? 1 : 0, right: (x) => { const p = pin(S, 2, 0.4); if (p > 0) person(x, 1180, 520 * back(p), COL.woman, true, { pose: after(S, 6) > 0 ? 'arms' : 'stand' }); } });
      return;
    }
    // descending to the runway
    stars(5, 40); ground(1150, '#0a1224');
    for (let k = 0; k < 14; k++) { const yy = 1160 + k * 22, sp = 30 + k * 48; c.fillStyle = k % 2 ? COL.amber : '#ffffff'; c.beginPath(); c.arc(W / 2 - sp, yy, 5 + k * 0.6, 0, 7); c.arc(W / 2 + sp, yy, 5 + k * 0.6, 0, 7); c.fill(); }
    const q = ease(after(S, 8) / (S.dur - S.wt(8))); plane(lerp(200, 560, q), lerp(600, 1080, q), lerp(380, 560, q), lerp(0.12, 0.02, q));
    stamp('LANDED', W / 2, 520, 110, COL.green, S.lt, S.wt(10));
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 6 Everywhere else, the control tower talks passengers down.
  Object.assign((c, S) => {
    stars(9, 50); ground(1180);
    c.fillStyle = '#1d2a47'; c.fillRect(800, 620, 70, 560); c.fillStyle = '#2a3b63'; rr(730, 520, 210, 130, 20); c.fill();
    c.fillStyle = 'rgba(120,220,255,0.75)'; c.fillRect(750, 550, 170, 60);
    for (let k = 0; k < 4; k++) { const r = ((S.lt * 1.4 + k / 4) % 1); c.strokeStyle = `rgba(120,220,255,${1 - r})`; c.lineWidth = 8; c.beginPath(); c.arc(835, 580, 80 + r * 520, Math.PI * 0.85, Math.PI * 1.25); c.stroke(); }
    c.setLineDash([22, 22]); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 5; c.beginPath(); c.moveTo(60, 420); c.lineTo(620, 1150); c.stroke(); c.setLineDash([]);
    const q = ease(S.p); plane(lerp(80, 560, q), lerp(440, 1110, q), 300, 0.5);
    text('"NICE AND EASY..."', 470, 360, 60, '#9fe6ff', { a: pin(S, 6, 0.3), stroke: 8 });
  }, { cam: { z0: 1.04, z1: 1.0 } }),
  // 7 Hour one. The lights go out.
  Object.assign((c, S) => {
    stars(31, 60); const sweep = (after(S, 3) / 0.9) * (W + 200) - 100;
    skyline(1250, 41, (b, cc, r, x) => x + cc * 30 > sweep, { scale: 1.15 }); ground(1250, '#050912');
    if (after(S, 5) > 0.1) glitchText('BLACKOUT', W / 2, 470, 140, COL.red, S, 0.6);
  }, { cam: { z0: 1.0, z1: 1.1 }, red: (S) => (after(S, 5) > 0 ? 0.3 : 0) }),
  // 8 In the US, only three percent of electricians are women.
  Object.assign((c, S) => {
    for (let k = 0; k < 100; k++) { const isW = k === 17 || k === 54 || k === 88, on = isW && after(S, 4) > 0;
      person(108 + (k % 10) * 96, 560 + Math.floor(k / 10) * 82, 72 * back(pin(S, 0, 0.3, (k % 10) * 0.02)), on ? COL.woman : COL.man, on, { a: on || after(S, 4) < 0 ? 1 : 0.55 }); }
    counter(3, W / 2, 300, 200, COL.woman, S.lt, S.wt(4), S.wt(5) + 0.1, { suffix: '%' });
    text('OF US ELECTRICIANS', W / 2, 440, 56, COL.white, { a: pin(S, 6), stroke: 8 });
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 9 Something breaks, and nobody knows how to fix it.
  Object.assign((c, S) => {
    ground(1200, '#070c18'); pylon(300, 1200, 760); pylon(820, 1200, 600);
    c.strokeStyle = '#5b6b8e'; c.lineWidth = 4; c.beginPath(); c.moveTo(130, 650); c.quadraticCurveTo(560, 760, 720, 760); c.stroke();
    const sp = after(S, 1); if (sp > 0) { for (let k = 0; k < 4; k++) bolt(560 + (rnd(S.f + k) - 0.5) * 320, 700 + (rnd(S.f * 2 + k) - 0.5) * 200, 1.1, rnd(S.f + k * 3) < 0.5 ? COL.amber : '#ffffff', rnd(S.f * 5 + k) < 0.6 ? 1 : 0); }
    if (after(S, 3) > 0) { const p = back(pin(S, 3, 0.35)); c.save(); c.translate(W / 2, 520); c.scale(p, p); text('?', 0, 0, 360, COL.amber, { stroke: 24 }); c.restore(); }
  }, { cam: { z0: 1.0, z1: 1.08 }, shake: (S) => (after(S, 1) > 0 && after(S, 1) < 0.5 ? 0.8 : 0.1) }),
  // 10 But hospitals? Still running. Two out of three health workers are women.
  Object.assign((c, S) => {
    ground(1220);
    c.fillStyle = '#e9eef7'; rr(200, 560, 680, 660, 20); c.fill(); c.fillStyle = '#cfd8ea'; c.fillRect(200, 560, 680, 50);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { c.fillStyle = (r + k + Math.floor(S.lt * 2)) % 7 ? '#ffe08a' : '#ffd056'; c.fillRect(240 + k * 124, 650 + r * 120, 80, 70); }
    const pul = 1 + 0.08 * Math.sin(S.lt * 8); c.save(); c.translate(W / 2, 470); c.scale(pul, pul); c.fillStyle = COL.red; c.fillRect(-40, -110, 80, 220); c.fillRect(-110, -40, 220, 80); c.restore();
    if (after(S, 4) > -0.1) { c.fillStyle = 'rgba(7,11,22,0.82)'; c.fillRect(0, 0, W, H); const f = ease(after(S, 4) / 0.8) * 2 / 3;
      ring(W / 2, 760, 250, f, COL.woman, 60); text('2 / 3', W / 2, 760, 150, COL.white, { stroke: 12 });
      text('HEALTH WORKERS ARE WOMEN', W / 2, 1100, 52, COL.woman, { a: pin(S, 8), stroke: 8 }); }
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 11 Ninety-three percent of prisoners are men. Prisons, empty overnight.
  Object.assign((c, S) => {
    c.fillStyle = '#10182c'; c.fillRect(0, 300, W, 1000); c.fillStyle = '#0b111f'; c.fillRect(0, 1180, W, 200);
    if (after(S, 6) < 0) for (let k = 0; k < 3; k++) person(330 + k * 210, 1180, 330, COL.man, false, { a: 0.9 });
    else for (let k = 0; k < 3; k++) puff(330 + k * 210, 1020, clamp(after(S, 6) / 0.5), COL.man, k * 9, 18, 140);
    const lift = ease(after(S, 7) / 0.6) * 900; c.fillStyle = '#7d8aa6';
    for (let k = 0; k < 9; k++) c.fillRect(70 + k * 120, 300 - lift, 26, 1000); c.fillRect(40, 300 - lift, W - 80, 30); c.fillRect(40, 760 - lift, W - 80, 24);
    counter(93, W / 2, 440, 190, COL.man, S.lt, 0.05, S.wt(1) + 0.2, { suffix: '%' });
    text('OF PRISONERS ARE MEN', W / 2, 570, 54, COL.white, { stroke: 8, a: pin(S, 3) });
    stamp('EMPTY', W / 2, 860, 130, COL.green, S.lt, S.wt(7));
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 12 Crime falls off a cliff.
  Object.assign((c, S) => {
    c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(120, 420 + k * 150); c.lineTo(980, 420 + k * 150); c.stroke(); }
    text('CRIME', 200, 330, 70, COL.white, { align: 'left', stroke: 8 });
    const pts = []; for (let k = 0; k <= 60; k++) { const x = 120 + k * 14, drop = x > 640 ? ease((S.lt - S.wt(1)) / 0.7) * ease((x - 640) / 120) : 0; pts.push([x, 520 + 40 * Math.sin(k * 0.7) + rnd(k) * 30 + drop * 640]); }
    const shown = Math.floor(clamp(S.lt / (S.wt(1) + 0.2)) * 60) + 1;
    c.strokeStyle = after(S, 1) > 0 ? COL.green : COL.red; c.lineWidth = 14; c.lineJoin = 'round'; c.beginPath(); pts.slice(0, shown).forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    if (after(S, 2) > 0) { const p = back(pin(S, 2)); c.save(); c.translate(860, 980); c.scale(p, p); c.fillStyle = COL.green; c.beginPath(); c.moveTo(0, 120); c.lineTo(-90, -10); c.lineTo(-35, -10); c.lineTo(-35, -120); c.lineTo(35, -120); c.lineTo(35, -10); c.lineTo(90, -10); c.closePath(); c.fill(); c.restore(); }
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 13 But that's not the scary part.
  Object.assign((c, S) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); cot(W / 2, 820, 3.2, clamp(S.lt / S.dur) * 0.45); },
    { cam: { z0: 1.0, z1: 1.18 }, noflash: true, red: (S) => 0.35 + 0.35 * Math.sin(S.lt * 6) }),
  // 14 The world has done this before. In World War Two, millions of women ran the factories.
  Object.assign((c, S) => {
    const sep = after(S, 6) > 0;
    c.save(); if (sep) c.filter = 'sepia(0.9) contrast(1.1)';
    c.fillStyle = sep ? '#3a3226' : '#162039'; c.fillRect(0, 300, W, 1000); ground(1180, sep ? '#2a241c' : '#0c1426');
    for (let k = 0; k < 3; k++) { const x = 220 + k * 320, a = S.lt * (k % 2 ? -1.5 : 1.5); c.save(); c.translate(x, 560); c.rotate(a); c.fillStyle = '#6b7590';
      for (let j = 0; j < 8; j++) { c.rotate(Math.PI / 4); c.fillRect(-18, -110, 36, 40); } c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.fillStyle = sep ? '#3a3226' : '#162039'; c.beginPath(); c.arc(0, 0, 28, 0, 7); c.fill(); c.restore(); }
    if (sep) for (let k = 0; k < 6; k++) { const pp = pin(S, 10, 0.3, k * 0.06); if (pp > 0) person(130 + k * 165, 1180, 280 * back(pp), COL.woman, true, { pose: k % 2 ? 'arms' : 'stand' }); }
    c.restore();
    if (sep) stamp('1940s', 820, 380, 90, COL.amber, S.lt, S.wt(6));
    if (!sep) text('IT HAPPENED BEFORE', W / 2, 400, 64, COL.white, { stroke: 8, a: pin(S, 3) });
  }, { cam: { z0: 1.0, z1: 1.07 } }),
  // 15 Now they rebuild power, farms and armies from scratch.
  Object.assign((c, S) => {
    ground(1220); const items = [[3, 'POWER'], [4, 'FARMS'], [6, 'ARMIES']];
    items.forEach(([k, lab], j) => { const p = pin(S, k, 0.3); if (p <= 0) return; const x = 200 + j * 340, y = 760, s = back(p);
      c.save(); c.translate(x, y); c.scale(s, s);
      c.fillStyle = '#1b2540'; rr(-150, -170, 300, 340, 36); c.fill(); c.strokeStyle = COL.woman; c.lineWidth = 8; rr(-150, -170, 300, 340, 36); c.stroke();
      if (j === 0) { bolt(0, -20, 1.6); }
      if (j === 1) { c.fillStyle = COL.green; rr(-80, -40, 110, 70, 12); c.fill(); rr(-10, -80, 60, 60, 10); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(-50, 40, 34, 0, 7); c.arc(50, 48, 26, 0, 7); c.fill(); }
      if (j === 2) { c.fillStyle = '#8aa0c8'; c.beginPath(); c.moveTo(0, -100); c.lineTo(80, -70); c.lineTo(70, 20); c.quadraticCurveTo(40, 80, 0, 100); c.quadraticCurveTo(-40, 80, -70, 20); c.lineTo(-80, -70); c.closePath(); c.fill(); }
      text(lab, 0, 125, 44, COL.white); c.restore(); });
    for (let k = 0; k < 5; k++) person(140 + k * 200, 1220, 200, COL.woman, true, { pose: Math.floor(S.lt * 3 + k) % 2 ? 'arms' : 'stand' });
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // 16 Then someone notices. No new babies.
  Object.assign((c, S) => {
    c.fillStyle = '#121a2e'; c.fillRect(0, 300, W, 1000); ground(1150, '#0e1528');
    c.fillStyle = '#ffe9b0'; c.globalAlpha = 0.5 + 0.5 * (Math.floor(S.f / 3) % 7 ? 1 : 0); c.beginPath(); c.arc(W / 2, 360, 26, 0, 7); c.fill(); c.globalAlpha = 1;
    for (let k = 0; k < 6; k++) cot(180 + (k % 3) * 360, 820 + Math.floor(k / 3) * 300, 1.4);
    if (after(S, 3) > 0) { c.fillStyle = 'rgba(0,0,0,0.6)'; rr(170, 470, 740, 190, 30); c.fill(); text('BIRTHS TODAY', W / 2, 520, 48, COL.dim); text('0', W / 2, 600, 110, COL.red, { stroke: 10 }); }
  }, { cam: { z0: 1.12, z1: 1.0 }, red: (S) => (after(S, 3) > 0 ? 0.25 : 0) }),
  // 17 Sperm banks help for a while. Then they run out.
  Object.assign((c, S) => {
    c.fillStyle = '#0e1d33'; rr(160, 380, 760, 760, 40); c.fill(); c.strokeStyle = '#9fd8ff'; c.lineWidth = 8; rr(160, 380, 760, 760, 40); c.stroke();
    const left = 1 - ease(after(S, 6) / Math.max(0.6, S.dur - S.wt(6) - 0.3));
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const idx = r * 6 + k, on = idx / 24 < left;
      c.fillStyle = on ? '#bfe7ff' : 'rgba(191,231,255,0.12)'; rr(220 + k * 112, 440 + r * 170, 50, 130, 20); c.fill(); }
    c.fillStyle = 'rgba(220,240,255,0.15)'; for (let k = 0; k < 40; k++) c.fillRect(160 + rnd(k) * 760, 380 + rnd(k * 3) * 760, 6, 6);
    text('SUPPLY', 220, 1230, 48, COL.white, { align: 'left' }); bar(420, 1205, 480, 50, left, left < 0.3 ? COL.red : '#9fd8ff');
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 18 In twenty eighteen, scientists in China made baby mice from two mothers.
  Object.assign((c, S) => {
    for (let k = 0; k < 26; k++) { const y = 400 + k * 30, ph = S.lt * 3 + k * 0.45, x1 = W / 2 + Math.sin(ph) * 120, x2 = W / 2 - Math.sin(ph) * 120;
      c.fillStyle = 'rgba(120,220,255,0.6)'; c.beginPath(); c.arc(x1, y, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,122,138,0.6)'; c.beginPath(); c.arc(x2, y, 9, 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
    stamp('2018 · CHINA', W / 2, 330, 72, COL.amber, S.lt, S.wt(2) - 0.1, -0.06);
    if (after(S, 6) > 0) { c.fillStyle = 'rgba(7,11,22,0.85)'; c.fillRect(0, 380, W, 900);
      [[230, 0], [850, 1]].forEach(([x, j]) => { const p = pin(S, 10, 0.3, j * 0.1); person(x, 1080, 300 * back(p), COL.woman, true); });
      c.strokeStyle = COL.white; c.lineWidth = 8; const a = pin(S, 8, 0.3); if (a > 0) { c.beginPath(); c.moveTo(330, 900); c.lineTo(330 + 120 * a, 900); c.moveTo(750, 900); c.lineTo(750 - 120 * a, 900); c.stroke(); }
      mouse(W / 2 - 40, 900, 1.25 * back(pin(S, 8, 0.35))); }
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 19 Those mice grew up, and had babies of their own.
  Object.assign((c, S) => {
    ground(1150, '#0d1529'); const grow = lerp(1.1, 1.7, ease(S.lt / (S.wt(3) + 0.3))); mouse(470, 900, grow);
    for (let k = 0; k < 4; k++) { const p = pin(S, 6, 0.3, k * 0.12); if (p > 0) mouse(640 + (k % 2) * 160, 1000 + Math.floor(k / 2) * 90 - 60, 0.38 * back(p)); }
    stamp('IT WORKED', W / 2, 520, 96, COL.green, S.lt, S.wt(6) + 0.2);
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // 20 For humans? Nobody has done it.
  Object.assign((c, S) => {
    const sc = (S.lt * 300) % 900; person(W / 2, 1180, 760, '#cfd8ea', false, { a: 0.9 });
    c.fillStyle = 'rgba(120,220,255,0.35)'; c.fillRect(200, 400 + sc, 680, 10);
    stamp('NOT YET', W / 2, 780, 150, COL.red, S.lt, S.wt(2), -0.18);
  }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 21 If the labs fail, the last generation is already alive.
  Object.assign((c, S) => {
    const yr = Math.round(lerp(2040, 2100, ease(S.p)));
    text(String(yr), W / 2, 520, 200, COL.white, { stroke: 14 });
    const n = 4100000000 * (1 - ease(clamp((S.p - 0.2) / 0.8)) * 0.97);
    text('HUMANS LEFT', W / 2, 700, 52, COL.dim); text(Math.round(n).toLocaleString('en-US'), W / 2, 790, 92, COL.woman, { stroke: 10 });
    for (let k = 0; k < 12; k++) person(110 + k * 78, 1200, 160, COL.woman, true, { a: clamp(1 - (S.p * 13 - k) / 2), old: S.p > 0.5 });
  }, { cam: { z0: 1.0, z1: 1.08 } }),
  // 22 And humans end within a single lifetime.
  Object.assign((c, S) => {
    const sky = c.createLinearGradient(0, 300, 0, 1250); sky.addColorStop(0, '#1a1030'); sky.addColorStop(1, '#5a2a3a'); c.fillStyle = sky; c.fillRect(0, 0, W, 1250);
    skyline(1250, 63, () => false, { scale: 1.0 }); ground(1250, '#07070d');
    c.fillStyle = '#3b2f2a'; c.fillRect(330, 1095, 420, 22); c.fillRect(350, 1117, 14, 133); c.fillRect(716, 1117, 14, 133);
    person(540, 1250, 380, '#c9a5b4', true, { pose: 'sit', old: true });
  }, { cam: { z0: 1.0, z1: 1.14 }, noflash: true }),
  // 23 So what happens if it's the women who vanish, at midnight...
  Object.assign((c, S) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha = 0.5 * clamp(after(S, 6) / 0.4); crowd(S, null); c.restore();
    text('PART 2', W / 2, 520, 120, COL.woman, { stroke: 12, a: pin(S, 8, 0.3) });
  }, { cam: { z0: 1.0, z1: 1.06 }, noflash: true }),
];

// ---------- the eight extra beats ----------
export function xmark(x, y, s, p) { if (p <= 0) return; const c = g(); c.save(); c.translate(x, y); c.scale(s * back(p), s * back(p)); c.strokeStyle = COL.red; c.lineWidth = 22; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-60, -60); c.lineTo(60, 60); c.moveTo(60, -60); c.lineTo(-60, 60); c.stroke(); c.restore(); }
export function truck(x, y, s, a = 1, col = '#8fb3e8') { const c = g(); c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#d7dfee'; rr(-120, -110, 170, 100, 8); c.fill(); c.fillStyle = col; rr(55, -80, 70, 70, 10); c.fill();
  c.fillStyle = '#9fd8ff'; c.fillRect(85, -70, 30, 26); c.fillStyle = '#111'; [-85, -30, 95].forEach((wx) => { c.beginPath(); c.arc(wx, -6, 18, 0, 7); c.fill(); }); c.restore(); }
export function deer(x, y, s, step) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c99a6b'; c.strokeStyle = '#c99a6b'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -120, 75, 34, 0, 0, 7); c.fill(); const sw = Math.sin(step) * 14;
  [[-50, sw], [-30, -sw], [40, -sw], [60, sw]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -100); c.lineTo(lx + d, 0); c.stroke(); });
  c.beginPath(); c.moveTo(60, -140); c.lineTo(90, -200); c.stroke(); c.beginPath(); c.ellipse(105, -205, 26, 16, -0.4, 0, 7); c.fill();
  c.lineWidth = 5; c.strokeStyle = '#e8d2b0'; c.beginPath(); c.moveTo(95, -220); c.lineTo(80, -270); c.moveTo(87, -248); c.lineTo(65, -260); c.moveTo(108, -220); c.lineTo(120, -268); c.stroke(); c.restore(); }
const EXTRA = {
  // No power means no water pumps, no fuel, no phones.
  10: Object.assign((c, S) => {
    const items = [[4, 'WATER'], [7, 'FUEL'], [9, 'PHONES']];
    items.forEach(([k, lab], j) => { const y = 520 + j * 290, p = pin(S, k - 1, 0.3); if (p <= 0) return;
      c.save(); c.globalAlpha = clamp(p * 2); c.fillStyle = '#16213b'; rr(150, y - 110, 780, 220, 34); c.fill(); c.restore();
      c.save(); c.translate(290, y); c.scale(back(p), back(p));
      if (j === 0) { c.fillStyle = '#62c2ff'; c.beginPath(); c.moveTo(0, -80); c.quadraticCurveTo(60, 0, 0, 70); c.quadraticCurveTo(-60, 0, 0, -80); c.fill(); }
      if (j === 1) { c.fillStyle = '#e0503c'; rr(-45, -75, 90, 150, 12); c.fill(); c.fillStyle = '#ffd56b'; c.fillRect(-28, -55, 56, 36); }
      if (j === 2) { c.fillStyle = '#cfd8ea'; rr(-42, -80, 84, 160, 16); c.fill(); c.fillStyle = '#0a1020'; rr(-32, -64, 64, 120, 8); c.fill(); }
      c.restore(); text(lab, 600, y, 84, COL.white, { stroke: 8, a: p });
      xmark(290, y, 0.9, pin(S, k, 0.25, -0.05)); });
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // Day two. Grief, everywhere. Almost every woman alive has lost a father, a son, a brother, or a partner.
  14: Object.assign((c, S) => {
    for (let k = 0; k < 70; k++) { const x = rnd(k) * W, y = ((rnd(k * 3) * H + S.lt * 900) % H); c.fillStyle = 'rgba(150,180,230,0.35)'; c.fillRect(x, y, 3, 34); }
    ground(1200, '#0b1222'); person(W / 2, 1200, 420, COL.woman, true);
    [[11, 'FATHER', 230, 560], [13, 'SON', 850, 560], [15, 'BROTHER', 230, 980], [18, 'PARTNER', 850, 980]].forEach(([k, lab, x, y]) => {
      const p = pin(S, k, 0.3); if (p <= 0) return; c.save(); c.globalAlpha = 0.85 * p; c.setLineDash([12, 10]); c.strokeStyle = COL.man; c.lineWidth = 6;
      c.translate(x, y + 120); const sc = (lab === 'SON' ? 2.4 : 3.0); c.scale(sc, sc);
      c.beginPath(); c.arc(0, -90, 11, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-18, -78); c.lineTo(18, -78); c.lineTo(14, -32); c.lineTo(-14, -32); c.closePath(); c.stroke(); c.restore();
      text(lab, x, y + 200, 56, COL.man, { a: p, stroke: 8 }); });
  }, { cam: { z0: 1.02, z1: 1.1 } }),
  // Day three. Nine out of ten truck drivers are gone. Supermarket shelves start to empty.
  15: Object.assign((c, S) => {
    if (after(S, 10) < 0) {
      for (let k = 0; k < 10; k++) { const keep = k === 6, gone = after(S, 2, 0.1 + k * 0.05) > 0 && !keep;
        truck(190 + (k % 2) * 450 + 120, 470 + Math.floor(k / 2) * 190, 1.15, gone ? 0.15 : 1, keep ? COL.woman : '#8fb3e8'); }
      text('9 / 10', W / 2, 330, 120, COL.white, { stroke: 12, a: pin(S, 2) }); return; }
    const left = 1 - ease(after(S, 12) / 1.0);
    for (let r = 0; r < 4; r++) { c.fillStyle = '#3a4660'; c.fillRect(120, 560 + r * 200, 840, 18);
      for (let k = 0; k < 12; k++) if (rnd(r * 40 + k) < left) { c.fillStyle = ['#ff7a8a', '#ffc43d', '#3ddc84', '#62c2ff'][(r + k) % 4]; rr(140 + k * 68, 470 + r * 200, 52, 90, 8); c.fill(); } }
    stamp('SOLD OUT', W / 2, 400, 100, COL.red, S.lt, S.wt(14));
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // Almost three out of four lawmakers have vanished. Only twenty-eight countries are led by a woman. The rest wake up with no one in charge.
  16: Object.assign((c, S) => {
    if (after(S, 8) < 0) { let n = 0; for (let r = 0; r < 7; r++) { const R = 200 + r * 55, cnt = 12 + r * 4; for (let k = 0; k < cnt; k++) { const a = Math.PI + Math.PI * k / (cnt - 1), isW = rnd(n * 5.3) < 0.275;
          const gone = !isW && after(S, 7, -0.2 + rnd(n) * 0.3) > 0; n++; if (gone) continue;
          c.fillStyle = isW ? COL.woman : COL.man; c.beginPath(); c.arc(W / 2 + Math.cos(a) * R, 900 + Math.sin(a) * R, 16, 0, 7); c.fill(); } }
      counter(73, W / 2, 430, 170, COL.man, S.lt, S.wt(1), S.wt(5), { suffix: '%' }); text('OF LAWMAKERS: GONE', W / 2, 560, 52, COL.white, { stroke: 8, a: pin(S, 5) }); return; }
    for (let k = 0; k < 193; k++) { const x = 110 + (k % 14) * 66, y = 470 + Math.floor(k / 14) * 62, lead = k % 7 === 3 && k < 196;
      const isW = k * 7 % 193 < 28, red = !isW && after(S, 17, (k % 14) * 0.02) > 0;
      c.fillStyle = isW ? COL.woman : red ? COL.red : '#3a4a6e'; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill(); }
    text('28', W / 2, 380, 120, COL.woman, { stroke: 12, a: pin(S, 9) });
    stamp('NO LEADER', W / 2, 1000, 110, COL.red, S.lt, S.wt(21));
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // Women already run countries, hospitals and companies. The skills are there. The numbers aren't.
  20: Object.assign((c, S) => {
    if (after(S, 11) < 0) { [[3, 'COUNTRIES'], [4, 'HOSPITALS'], [6, 'COMPANIES']].forEach(([k, lab], j) => { const p = pin(S, k, 0.3); if (p <= 0) return; const y = 500 + j * 260;
        c.fillStyle = '#16213b'; rr(150, y - 100, 780, 200, 30); c.fill(); text(lab, 470, y, 76, COL.white, { stroke: 8 });
        c.save(); c.translate(820, y); c.scale(back(p), back(p)); c.strokeStyle = COL.green; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(-8, 34); c.lineTo(50, -40); c.stroke(); c.restore(); });
      stamp('SKILLS ✓', W / 2, 1250, 80, COL.green, S.lt, S.wt(8)); return; }
    text('PEOPLE NEEDED', 150, 560, 50, COL.dim, { align: 'left' }); bar(150, 600, 780, 70, 1, COL.man);
    text('PEOPLE LEFT', 150, 800, 50, COL.dim, { align: 'left' }); bar(150, 840, 780, 70, 0.5 * ease(after(S, 12) / 0.5), COL.woman);
    stamp('HALF', W / 2, 1080, 110, COL.red, S.lt, S.wt(13));
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // Every school, every playground, slowly gets quieter.
  22: Object.assign((c, S) => {
    const sky = c.createLinearGradient(0, 300, 0, 1200); sky.addColorStop(0, '#2b3550'); sky.addColorStop(1, '#6a6f86'); c.fillStyle = sky; c.fillRect(0, 0, W, 1200); ground(1200, '#2a3326');
    c.fillStyle = '#8a4b3c'; c.fillRect(560, 700, 420, 500); c.fillStyle = '#6e3a2e'; c.beginPath(); c.moveTo(540, 700); c.lineTo(770, 560); c.lineTo(1000, 700); c.fill();
    for (let k = 0; k < 6; k++) { c.fillStyle = '#2a3550'; c.fillRect(600 + (k % 3) * 130, 760 + Math.floor(k / 3) * 160, 80, 90); }
    c.strokeStyle = '#c9cfdc'; c.lineWidth = 12; c.beginPath(); c.moveTo(120, 1200); c.lineTo(200, 760); c.lineTo(420, 760); c.lineTo(480, 1200); c.stroke();
    const sw = Math.sin(S.lt * 2.2) * 0.35 * (1 - S.p * 0.6); c.save(); c.translate(300, 760); c.rotate(sw); c.lineWidth = 5; c.beginPath(); c.moveTo(-40, 0); c.lineTo(-40, 300); c.moveTo(40, 0); c.lineTo(40, 300); c.stroke(); c.fillStyle = '#c9cfdc'; c.fillRect(-55, 300, 110, 18); c.restore();
    c.fillStyle = `rgba(0,0,0,${0.5 * S.p})`; c.fillRect(0, 0, W, H);
  }, { cam: { z0: 1.0, z1: 1.12 } }),
  // And the clock is ticking. Every year, fewer women are young enough to carry a baby.
  27: Object.assign((c, S) => {
    if (after(S, 5) < 0) { c.save(); c.translate(W / 2, 760); c.fillStyle = '#e9eef7'; c.beginPath(); c.arc(0, 0, 330, 0, 7); c.fill(); c.fillStyle = '#0a0f1c'; c.beginPath(); c.arc(0, 0, 300, 0, 7); c.fill();
      for (let k = 0; k < 12; k++) { c.save(); c.rotate(k * Math.PI / 6); c.fillStyle = '#e9eef7'; c.fillRect(-6, -290, 12, 40); c.restore(); }
      c.strokeStyle = COL.red; c.lineWidth = 10; c.lineCap = 'round'; const a = Math.floor(S.lt * 4) * Math.PI / 15; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 260, -Math.cos(a) * 260); c.stroke();
      c.strokeStyle = '#e9eef7'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -170); c.stroke(); c.restore(); return; }
    const shift = ease(after(S, 7) / Math.max(0.8, S.dur - S.wt(7) - 0.4));
    text('WOMEN BY AGE', W / 2, 380, 56, COL.white, { stroke: 8 });
    for (let k = 0; k < 8; k++) { const age = 10 + k * 10, h0 = 520 - Math.abs(k - 3) * 40, x = 130 + k * 105, h = Math.max(0, h0 * (k + 1 - shift * 3 < 1 ? clamp(k + 1 - shift * 3) : 1));
      const fert = age >= 20 && age <= 40 && k < 8 - shift * 8 + 3; c.fillStyle = fert ? COL.woman : '#3a4a6e'; c.fillRect(x, 1200 - h * (1 - shift * (k < 3 ? 0.9 : 0)), 80, h * (1 - shift * (k < 3 ? 0.9 : 0)));
      text(String(age), x + 40, 1240, 38, COL.dim, { w: 700 }); }
  }, { cam: { z0: 1.0, z1: 1.05 } }),
  // By twenty one hundred, the cities belong to the animals.
  30: Object.assign((c, S) => {
    const sky = c.createLinearGradient(0, 200, 0, 1250); sky.addColorStop(0, '#2a4a5a'); sky.addColorStop(1, '#a9c48a'); c.fillStyle = sky; c.fillRect(0, 0, W, 1250);
    skyline(1250, 63, () => false, { scale: 1.0 }); ground(1250, '#2f4a24');
    c.fillStyle = 'rgba(60,140,60,0.85)'; for (let k = 0; k < 60; k++) { const x = rnd(k * 2) * W, y = 700 + rnd(k * 5) * 560; c.beginPath(); c.arc(x, y, 18 + rnd(k) * 40, 0, 7); c.fill(); }
    deer(lerp(-150, 620, ease(S.p)), 1280, 1.2, S.lt * 7);
  }, { cam: { z0: 1.0, z1: 1.1 } }),
};

// ---------- TV show, NASA, movie ----------
export function screen(S, title, sub) {   // a glowing screen with a title card: no film imagery, just the name
  const c = g(); c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1a2236'; rr(90, 330, 900, 560, 30); c.fill(); c.fillStyle = '#0b1020'; rr(120, 360, 840, 500, 18); c.fill();
  c.save(); c.globalAlpha = 0.12; for (let k = 0; k < 40; k++) { c.fillStyle = '#fff'; c.fillRect(120 + rnd(S.f + k) * 840, 360 + rnd(S.f * 3 + k) * 500, 30, 2); } c.restore();
  text(title, W / 2, 560, 92, COL.white, { stroke: 10 }); if (sub) text(sub, W / 2, 680, 44, COL.dim);
  c.fillStyle = '#1a2236'; c.fillRect(500, 890, 80, 60); c.fillRect(380, 945, 320, 20);
}
export function monkey(x, y, s) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8a5a3a';
  c.beginPath(); c.ellipse(0, -60, 34, 44, 0, 0, 7); c.fill(); c.beginPath(); c.arc(0, -125, 30, 0, 7); c.fill();
  c.fillStyle = '#e8c9a8'; c.beginPath(); c.arc(0, -120, 19, 0, 7); c.fill(); c.fillStyle = '#8a5a3a'; c.beginPath(); c.arc(-30, -130, 12, 0, 7); c.arc(30, -130, 12, 0, 7); c.fill();
  c.strokeStyle = '#8a5a3a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(25, -40); c.quadraticCurveTo(90, -30, 70, -110); c.stroke(); c.restore(); }
export function helmet(x, y, s, col) { const c = g(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e9eef7'; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill();
  c.fillStyle = col; rr(-36, -24, 72, 44, 20); c.fill(); c.fillStyle = 'rgba(255,255,255,0.4)'; rr(-26, -18, 22, 12, 6); c.fill(); c.restore(); }
const MORE = {
  // Hollywood already imagined this. In the TV show Y: The Last Man, only one man and his pet monkey survive.
  A: Object.assign((c, S) => {
    if (after(S, 12) < 0) { screen(S, 'Y: THE LAST MAN', 'TV SERIES · 2021'); stamp('ALREADY A TV SHOW', W / 2, 1060, 58, COL.amber, S.lt, S.wt(1), -0.05); return; }
    stars(13, 50); ground(1150);
    for (let k = 0; k < 9; k++) person(90 + k * 120, 1150, 170, COL.woman, true, { a: 0.55 });
    const p = back(pin(S, 13, 0.35)); person(470, 1150, 380 * p, COL.man, false); monkey(640, 1150, 1.3 * back(pin(S, 18, 0.35)));
    stamp('THE LAST MAN', W / 2, 560, 90, COL.man, S.lt, S.wt(14));
  }, { cam: { z0: 1.0, z1: 1.07 } }),
  // Even NASA. Nearly nine in ten people who have ever flown to space are men. Every person who ever walked on the Moon was a man.
  B: Object.assign((c, S) => {
    stars(55, 140);
    if (after(S, 15) < 0) {
      c.fillStyle = '#2e6fd0'; c.beginPath(); c.arc(W / 2, 2350, 1250, 0, 7); c.fill(); c.strokeStyle = 'rgba(140,200,255,0.6)'; c.lineWidth = 18; c.stroke();
      text('NASA', W / 2, 360, 120, COL.white, { stroke: 12, a: pin(S, 1, 0.25) });
      for (let k = 0; k < 10; k++) { const pp = pin(S, 3, 0.25, k * 0.05); if (pp <= 0) continue; helmet(150 + (k % 5) * 195, 640 + Math.floor(k / 5) * 190, 1.1 * back(pp), k === 7 ? COL.woman : COL.man); }
      text('9 IN 10 ASTRONAUTS: MEN', W / 2, 1050, 54, COL.white, { stroke: 8, a: pin(S, 12) }); return; }
    c.fillStyle = '#d9dde6'; c.beginPath(); c.arc(W / 2, 700, 300, 0, 7); c.fill(); c.fillStyle = '#b9bfcc';
    [[-120, -80, 50], [90, 60, 70], [40, -150, 30], [-60, 140, 40], [150, -60, 25]].forEach(([x, y, r]) => { c.beginPath(); c.arc(W / 2 + x, 700 + y, r, 0, 7); c.fill(); });
    for (let k = 0; k < 12; k++) { const pp = pin(S, 19, 0.2, k * 0.06); if (pp <= 0) continue; helmet(130 + (k % 6) * 164, 1110 + Math.floor(k / 6) * 140, 0.85 * back(pp), COL.man); }
    stamp('12 OF 12: MEN', W / 2, 700, 90, COL.amber, S.lt, S.wt(25));
  }, { cam: { z0: 1.0, z1: 1.06 } }),
  // It's the movie Children of Men, where no baby is born for eighteen years. That movie is set in twenty twenty-seven. Next year.
  C: Object.assign((c, S) => {
    if (after(S, 14) < 0) { screen(S, 'CHILDREN OF MEN', 'MOVIE · 2006'); if (after(S, 7) > 0) { cot(W / 2, 1150, 1.6); text('0 BABIES · 18 YEARS', W / 2, 1300, 56, COL.red, { stroke: 8, a: pin(S, 12) }); } return; }
    const yr = after(S, 19) < 0 ? 2006 : Math.round(lerp(2006, 2027, ease(after(S, 19) / 0.7)));
    c.fillStyle = '#e9eef7'; rr(290, 420, 500, 560, 30); c.fill(); c.fillStyle = COL.red; rr(290, 420, 500, 140, 30); c.fill(); c.fillRect(290, 500, 500, 60);
    text('SET IN', W / 2, 490, 58, COL.white); text(String(yr), W / 2, 770, 170, '#0a0f1c');
    stamp('NEXT YEAR', W / 2, 1120, 110, COL.red, S.lt, S.wt(21));
  }, { cam: { z0: 1.0, z1: 1.08 }, shake: (S) => (after(S, 21) > 0 && after(S, 21) < 0.3 ? 0.6 : 0) }),
};
const ORDER = [0, 1, 2, 'yA', 3, 4, 5, 6, 'yB', 7, 8, 9, 'x10', 10, 11, 12, 'x14', 'x15', 'x16', 13, 14, 15, 'x20', 16, 'yC', 'x22', 17, 18, 19, 20, 'x27', 21, 22, 'x30', 23];
export const SCENES = ORDER.map((o) => (typeof o !== 'string' ? BASE[o] : o[0] === 'x' ? EXTRA[o.slice(1)] : MORE[o.slice(1)]));
export const tc = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60, x = s % 60; return [h, m, x].map((v) => String(v).padStart(2, '0')).join(':'); };
const CLOCK0 = [
  (S) => (S.lt < S.wt(1) ? '23:59:59' : S.lt < S.wt(6) ? '00:00:00' : '00:00:01'),
  (S) => tc(1 + S.lt), (S) => tc(3 + S.lt),
  (S) => tc(60 + S.lt * 4), (S) => tc(80 + S.lt * 8), (S) => tc(120 + S.lt * 20), (S) => tc(240 + S.lt * 30),
  (S) => tc(3600 + S.lt * 60), (S) => tc(3900 + S.lt * 90), (S) => tc(4300 + S.lt * 120),
  (S) => tc(4800 + S.lt * 150),
  () => 'DAY 1', () => 'DAY 1', () => 'DAY 1', () => 'DAY 2', () => 'DAY 3', () => 'DAY 3', () => 'DAY 3',
  () => 'MONTH 1', () => 'MONTH 2', () => 'MONTH 3',
  () => 'YEAR 1', () => 'YEAR 2', () => 'YEAR 3', () => 'YEAR 5', () => 'YEAR 6', () => 'YEAR 8', () => 'YEAR 10',
  (S) => `YEAR ${Math.round(lerp(2040, 2100, ease(S.p)))}`, () => 'YEAR 2100', () => 'YEAR 2100',
  (S) => tc(86399 - Math.max(0, S.dur - S.lt)),
];

CLOCK0.splice(3, 0, (S) => tc(5 + S.lt));
CLOCK0.splice(8, 0, (S) => tc(420 + S.lt * 30));
CLOCK0.splice(24, 0, () => 'YEAR 1');
export const CLOCK = CLOCK0;
