// Motion-graphics kit for the 'What if' Shorts: frame loop, camera, HUD clock, captions, and flat vector drawings.
export const W = 1080, H = 1920, FPS = 30;
export const COL = { bg0: '#070b16', bg1: '#13203a', man: '#3fa9f5', woman: '#ff7a8a', red: '#ff3b3b', amber: '#ffc43d',
  green: '#3ddc84', white: '#f4f6fb', dim: '#7d8aa6', ink: '#0a0f1c', steel: '#2a3754' };
export const FONT = (px, w = 900) => `${w} ${px}px "Inter Display", "Inter", "DejaVu Sans", sans-serif`;
export const MONO = (px) => `bold ${px}px "DejaVu Sans Mono", monospace`;

let g, T;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const out = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const back = (x) => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- the frame ----------
export const K = {
  init(ctx, timing) { g = ctx; T = timing; },
  frame(f, SCENES, CLOCK) {
    const t = f / FPS, L = T.lines;
    let i = 0; while (i + 1 < L.length && t >= L[i + 1].a) i++;
    const l = L[i], lt = t - l.a, dur = (i + 1 < L.length ? L[i + 1].a : T.total / FPS) - l.a;
    const wt = (k) => { const w = l.words[Math.min(k, l.words.length - 1)]; return w ? w[1] - l.a : 0; };   // seconds from line start to word k
    const S = { t, lt, dur, wt, i, p: clamp(lt / dur), f, words: l.words.map((w) => w[0]) };
    // background
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, COL.bg0); bg.addColorStop(1, COL.bg1);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // the scene, under a slowly pushing camera with a punch-in on the cut
    const sc = SCENES[i] || (() => {});
    const cam = sc.cam || {};
    const z = (cam.z0 ?? 1.0) + ((cam.z1 ?? 1.08) - (cam.z0 ?? 1.0)) * ease(S.p) + 0.06 * (1 - out(lt / 0.35));
    const shake = (sc.shake ? sc.shake(S) : 0);
    const sx = shake * (rnd(f * 1.3) - 0.5) * 30, sy = shake * (rnd(f * 2.1 + 9) - 0.5) * 30;
    const px = sc.hq ? Math.sin(t * 0.21 + i * 1.7) * 14 : 0, py = sc.hq ? Math.cos(t * 0.17 + i) * 8 : 0;   // slow cinematic drift
    g.save(); g.translate(W / 2 + sx + px, H * 0.46 + sy + py); g.scale(z, z); g.translate(-W / 2, -H * 0.46);
    sc(g, S);
    g.restore();
    if (sc.hq) { post(f, t); dissolve(f, i, lt); }
    // cut flash and whip
    if (!sc.hq && i > 0 && lt < 0.1 && !sc.noflash) { g.fillStyle = `rgba(255,255,255,${0.55 * (1 - lt / 0.1)})`; g.fillRect(0, 0, W, H); }
    vignette(sc.red ? sc.red(S) : 0);
    hud(S, CLOCK[i] ? CLOCK[i](S) : '', i);
    captions(l, t, i);
    grain(f);
  },
};

// smooth cross-dissolve between lines: keep the last frame of the outgoing line and fade it out over the new one
let curC = null, outC = null, curF = -9, curI = -1, outOk = false;
function dissolve(f, i, lt) {
  if (!curC) { curC = document.createElement('canvas'); curC.width = W; curC.height = H; outC = document.createElement('canvas'); outC.width = W; outC.height = H; }
  if (i !== curI) { outOk = curI >= 0 && f >= curF && f - curF <= 2; if (outOk) outC.getContext('2d').drawImage(curC, 0, 0); }
  const D = 0.38;
  if (outOk && lt < D) { const k = lt / D, a = 1 - k * k * (3 - 2 * k), z = 1 + 0.05 * k;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.translate(W / 2, H * 0.46); g.scale(z, z); g.translate(-W / 2, -H * 0.46); g.drawImage(outC, 0, 0); g.restore(); }
  const c = curC.getContext('2d'); c.globalAlpha = 1; c.drawImage(g.canvas, 0, 0); curF = f; curI = i;
}
// cinematic finish for the HQ series: soft bloom on bright areas, floating light motes, gentle colour grade
let bloomC = null;
function post(f, t) {
  if (!bloomC) { bloomC = document.createElement('canvas'); bloomC.width = W / 4; bloomC.height = H / 4; }
  const b = bloomC.getContext('2d'); b.filter = 'none'; b.globalCompositeOperation = 'copy'; b.drawImage(g.canvas, 0, 0, W / 4, H / 4);
  b.globalCompositeOperation = 'source-over'; b.filter = 'blur(7px) brightness(0.9) contrast(1.6)'; b.drawImage(bloomC, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.32; g.imageSmoothingQuality = 'high'; g.drawImage(bloomC, 0, 0, W, H);
  g.globalAlpha = 1; g.globalCompositeOperation = 'soft-light';
  const cg = g.createLinearGradient(0, 0, 0, H); cg.addColorStop(0, 'rgba(70,120,255,0.22)'); cg.addColorStop(0.55, 'rgba(255,255,255,0)'); cg.addColorStop(1, 'rgba(255,150,60,0.22)');
  g.fillStyle = cg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 26; k++) {
    const x = (rnd(k * 3.1) * W + Math.sin(t * 0.3 + k) * 40 + t * (8 + rnd(k) * 14)) % W, y = (rnd(k * 7.7) * H - t * (10 + rnd(k * 2) * 18) % H + H) % H;
    const r = 2 + rnd(k * 5) * 5, a = 0.10 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.3 + k * 2));
    const q = g.createRadialGradient(x, y, 0, x, y, r * 4); q.addColorStop(0, `rgba(255,236,200,${a})`); q.addColorStop(1, 'rgba(255,236,200,0)');
    g.fillStyle = q; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  }
  g.restore();
}
function vignette(red) {
  const v = g.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.45, H * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, red ? `rgba(120,0,0,${0.35 + 0.4 * red})` : 'rgba(0,0,0,0.55)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
}
function grain(f) {
  g.globalAlpha = 0.05; g.fillStyle = '#fff';
  for (let k = 0; k < 160; k++) g.fillRect(rnd(f * 7 + k) * W, rnd(f * 13 + k * 3) * H, 2, 2);
  g.globalAlpha = 1;
}

// ---------- HUD: the clock that never leaves the screen, and a thin progress bar ----------
function hud(S, label) {
  if (label === null) return;
  const total = T.total / FPS;
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, 0, W, 8);
  g.fillStyle = COL.red; g.fillRect(0, 0, W * clamp(S.t / total), 8);
  if (!label) return;
  g.save();
  g.font = MONO(66); const w = g.measureText(label).width + 110;
  const x = W / 2 - w / 2, y = 88;
  g.fillStyle = 'rgba(5,8,16,0.78)'; rr(x, y, w, 96, 22); g.fill();
  g.strokeStyle = 'rgba(255,59,59,0.85)'; g.lineWidth = 4; rr(x, y, w, 96, 22); g.stroke();
  const on = Math.floor(S.t * 2) % 2 === 0;
  g.fillStyle = on ? COL.red : '#5a1a1a'; g.beginPath(); g.arc(x + 44, y + 48, 13, 0, 7); g.fill();
  g.fillStyle = COL.white; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(label, x + 74, y + 52);
  g.restore();
}

// ---------- captions: 1-3 words at a time, the spoken word in yellow and popping ----------
function chunks(words) {
  const out = []; let cur = [];
  words.forEach((w, k) => { cur.push(k); if (cur.length >= 3 || /[.,?!…]$/.test(w[0]) || (cur.length >= 2 && w[0].length > 7)) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  return out;
}
function captions(l, t) {
  const ws = l.words; if (!ws.length) return;
  const cs = chunks(ws);
  let ci = -1; cs.forEach((c, n) => { if (t >= ws[c[0]][1] - 0.05) ci = n; });
  if (ci < 0) return;
  const c = cs[ci], endT = ws[c[c.length - 1]][2] + 0.6;
  if (t > endT && ci === cs.length - 1) return;
  g.save(); g.font = FONT(96); g.textBaseline = 'middle'; g.textAlign = 'left';
  const txt = c.map((k) => ws[k][0].replace(/[…]/g, '').toUpperCase());
  const sp = 56, widths = txt.map((s) => g.measureText(s).width);
  const tot = widths.reduce((a, b) => a + b, 0) + sp * (txt.length - 1);
  let lines = [[0, txt.length]];
  if (tot > W - 120 && txt.length > 1) lines = [[0, 1], [1, txt.length]];
  const y0 = H * 0.735;
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + sp * (b - a - 1);
    const fit = Math.min(1, (W - 90) / lw); let x = W / 2 - lw / 2; const y = y0 + li * 112;
    g.save(); g.translate(W / 2, y); g.scale(fit, fit); g.translate(-W / 2, -y);
    for (let k = a; k < b; k++) {
      const w = ws[c[k]], cur = t >= w[1] - 0.04 && t < (k + 1 < c.length ? ws[c[k + 1]][1] : w[2] + 0.4);
      const pop = cur ? 1 + 0.16 * (1 - out((t - w[1]) / 0.16)) : 1;
      g.save(); g.translate(x + widths[k] / 2, y); g.scale(pop, pop);
      g.lineJoin = 'round'; g.lineWidth = 18; g.strokeStyle = '#000'; g.strokeText(txt[k], -widths[k] / 2, 0);
      g.fillStyle = cur ? COL.amber : COL.white; g.fillText(txt[k], -widths[k] / 2, 0);
      g.restore(); x += widths[k] + sp;
    }
    g.restore();
  });
  g.restore();
}

// ---------- shapes ----------
export function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export function text(s, x, y, px, col = COL.white, { w = 900, align = 'center', stroke = 0, a = 1, base = 'middle' } = {}) {
  g.save(); g.globalAlpha *= a; g.font = FONT(px, w); g.textAlign = align; g.textBaseline = base;
  if (stroke) { g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = '#000'; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y); g.restore();
}
export const fmtInt = (n) => Math.round(n).toLocaleString('en-US');

// a flat person, feet at (x, y), h tall; fem = long hair; a = alpha; pose: 'stand' | 'arms' (arms up) | 'sit'
export function person(x, y, h, col, fem = false, { a = 1, pose = 'stand', hair = null, old = false } = {}) {
  g.save(); g.globalAlpha *= a; g.translate(x, y); const s = h / 100; g.scale(s, s);
  const dark = shade(col, -0.35);
  g.fillStyle = col;
  // legs
  if (pose !== 'sit') { rr(-12, -34, 10, 34, 4); g.fill(); rr(2, -34, 10, 34, 4); g.fill(); }
  else { rr(-12, -40, 28, 10, 4); g.fill(); rr(8, -40, 10, 30, 4); g.fill(); }
  // body
  const sw = fem ? 15 : 18;
  g.beginPath(); g.moveTo(-sw, -72); g.quadraticCurveTo(-sw - 2, -78, -sw + 6, -79); g.lineTo(sw - 6, -79); g.quadraticCurveTo(sw + 2, -78, sw, -72);
  g.lineTo(fem ? 16 : 14, -32); g.lineTo(fem ? -16 : -14, -32); g.closePath(); g.fill();
  // arms
  g.lineCap = 'round'; g.lineWidth = 8; g.strokeStyle = col; g.beginPath();
  if (pose === 'arms') { g.moveTo(-sw + 2, -74); g.lineTo(-sw - 10, -100); g.moveTo(sw - 2, -74); g.lineTo(sw + 10, -100); }
  else { g.moveTo(-sw + 1, -74); g.lineTo(-sw - 3, -44); g.moveTo(sw - 1, -74); g.lineTo(sw + 3, -44); }
  g.stroke();
  // head and hair
  g.fillStyle = hair || (old ? '#d9dde6' : dark);
  if (fem) { g.beginPath(); g.ellipse(0, -90, 14, 15, 0, Math.PI, 0); g.lineTo(14, -72); g.lineTo(-14, -72); g.closePath(); g.fill(); }
  g.fillStyle = col; g.beginPath(); g.arc(0, -90, 11, 0, 7); g.fill();
  g.fillStyle = hair || (old ? '#d9dde6' : dark); g.beginPath(); g.arc(0, -92, 11.5, Math.PI * 1.05, Math.PI * 1.95); g.fill();
  if (old && fem) { g.beginPath(); g.arc(0, -104, 6, 0, 7); g.fill(); }
  g.restore();
}
export function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(clamp(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255));
  return `rgb(${f(r)},${f(gg)},${f(b)})`;
}
// puff of particles where something vanished
export function puff(x, y, p, col, seed = 0, n = 14, r = 60) {
  if (p <= 0 || p >= 1) return;
  g.save();
  for (let k = 0; k < n; k++) {
    const ang = rnd(seed + k) * 6.28, d = r * out(p) * (0.4 + rnd(seed + k * 7)), sz = (1 - p) * (5 + 6 * rnd(seed + k * 3));
    g.globalAlpha = (1 - p); g.fillStyle = col; g.beginPath(); g.arc(x + Math.cos(ang) * d, y + Math.sin(ang) * d - 30 * p, sz, 0, 7); g.fill();
  }
  g.restore();
}
// side-view airliner, centred on (x, y), length L, heading right; tilt in radians
export function plane(x, y, L, tilt = 0, col = '#dfe6f3') {
  g.save(); g.translate(x, y); g.rotate(tilt); const s = L / 400; g.scale(s, s);
  g.fillStyle = shade(col, -0.25); g.beginPath(); g.moveTo(-40, 10); g.lineTo(40, 10); g.lineTo(-30, 70); g.lineTo(-60, 70); g.closePath(); g.fill();      // far wing
  g.fillStyle = col; rr(-200, -26, 390, 52, 26); g.fill();
  g.beginPath(); g.moveTo(170, -26); g.quadraticCurveTo(215, -20, 205, 0); g.quadraticCurveTo(200, 24, 170, 26); g.fill();                       // nose
  g.beginPath(); g.moveTo(-200, -20); g.lineTo(-190, -95); g.lineTo(-150, -95); g.lineTo(-120, -20); g.closePath(); g.fill();               // fin
  g.fillStyle = shade(col, -0.12); g.beginPath(); g.moveTo(-30, 6); g.lineTo(50, 6); g.lineTo(-10, -60); g.lineTo(-40, -60); g.closePath(); g.fill(); // near wing
  g.fillStyle = '#1b2a48'; for (let k = 0; k < 13; k++) { g.beginPath(); g.arc(-150 + k * 22, -6, 5, 0, 7); g.fill(); }
  g.fillStyle = '#1b2a48'; g.beginPath(); g.moveTo(178, -14); g.lineTo(198, -8); g.lineTo(178, -4); g.fill();                                 // cockpit window
  g.fillStyle = COL.red; g.beginPath(); g.arc(-185, -92, 5, 0, 7); g.fill();
  g.restore();
}
// night skyline across the bottom; lit(fn) decides each window (k, col, row) -> bool
export function skyline(yBase, seed, lit, { scale = 1 } = {}) {
  let x = -20, b = 0;
  while (x < W + 20) {
    const bw = (90 + rnd(seed + b) * 110) * scale, bh = (260 + rnd(seed + b * 3) * 520) * scale;
    g.fillStyle = b % 2 ? '#0f1830' : '#121d38'; g.fillRect(x, yBase - bh, bw - 6, bh);
    const cols = Math.max(2, Math.floor(bw / 34)), rows = Math.floor(bh / 46);
    for (let cc = 0; cc < cols; cc++) for (let r = 0; r < rows; r++) {
      if (rnd(seed + b * 31 + cc * 7 + r * 13) < 0.25) continue;
      const on = lit(b, cc, r, x);
      g.fillStyle = on ? (rnd(b + cc + r) < 0.5 ? '#ffd56b' : '#ffe9a8') : '#0b1224';
      g.fillRect(x + 10 + cc * ((bw - 26) / cols), yBase - bh + 18 + r * 46, (bw - 26) / cols - 10, 24);
    }
    x += bw; b++;
  }
}
// a stamp / badge that slams in at time t0
export function stamp(s, x, y, px, col, lt, t0, rot = -0.12) {
  const p = (lt - t0) / 0.22; if (p < 0) return;
  const k = 1 + 1.4 * (1 - out(p));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.globalAlpha = clamp(p * 2);
  g.font = FONT(px); const w = g.measureText(s).width + px * 0.8, h = px * 1.35;
  g.fillStyle = 'rgba(5,8,16,0.88)'; rr(-w / 2, -h / 2, w, h, px * 0.18); g.fill();
  g.strokeStyle = col; g.lineWidth = px * 0.1; rr(-w / 2, -h / 2, w, h, px * 0.18); g.stroke();
  g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, px * 0.06);
  g.restore();
}
// a big number that counts up between t0 and t1
export function counter(val, x, y, px, col, lt, t0, t1, { suffix = '', prefix = '' } = {}) {
  const p = ease((lt - t0) / Math.max(0.01, t1 - t0)); if (lt < t0) return;
  const pop = 1 + 0.12 * (1 - out((lt - t1) / 0.25)) * (lt > t1 ? 1 : 0);
  g.save(); g.translate(x, y); g.scale(pop, pop);
  text(prefix + fmtInt(val * p) + suffix, 0, 0, px, col, { stroke: px * 0.12 });
  g.restore();
}
export function ring(x, y, r, frac, col, lw = 40) {
  g.save(); g.lineCap = 'round'; g.lineWidth = lw; g.strokeStyle = 'rgba(255,255,255,0.1)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
  g.strokeStyle = col; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); g.stroke(); g.restore();
}
export function bar(x, y, w, h, frac, col) {
  g.fillStyle = 'rgba(255,255,255,0.1)'; rr(x, y, w, h, h / 2); g.fill();
  if (frac > 0) { g.fillStyle = col; rr(x, y, Math.max(h, w * frac), h, h / 2); g.fill(); }
}
export const ctx = () => g;
