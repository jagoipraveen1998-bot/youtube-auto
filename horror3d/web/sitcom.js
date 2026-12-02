// Sitcom characters: adult-proportioned, flat-colour, thin-ink cartoon people (an original prime-time-sitcom look:
// big white touching eyes, rounded noses, real necks, shoulders, hands, collars, trousers and shoes).
// Drawn on the 600x1000 card space used by every actor card (feet on y = 975, centre x = 300).
//
//   sitcomFront(p, LOOK, { expr, blink, look, talk, R, L, step, tilt, headTilt, seed })
//
// expr: neutral smile grin laugh shock nervous stern pained dazed relief cry angry smug
// R / L (right / left arm as seen by the viewer): hang point up wave cheek reach phone hips shrug fist hold
// talk: { open 0..1, shape 'A'|'E'|'O'|'M' } from kit.talkAt; step: walk phase (0 = standing); look -1..1 turns the face.

const INK = '#1b1820';
const rad = (d) => d * Math.PI / 180;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
export const shadeC = (c, k) => '#' + hex(c).map((v) => clamp(Math.round(v * k), 0, 255).toString(16).padStart(2, '0')).join('');
export const mixC = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v * (1 - t) + B[i] * t).toString(16).padStart(2, '0')).join(''); };

// ---------- tiny drawing helpers on the raw 2D context ----------
const LW = 5.5;
const fillInk = (g, path, fill, lw = LW) => { if (fill) { g.fillStyle = fill; g.fill(path); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(path); } };
const P2 = (fn) => { const p = new Path2D(); fn(p); return p; };
const ell = (cx, cy, rx, ry, rot = 0) => P2((p) => p.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2));
const line = (g, pts, w, col = INK, cap = 'round') => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineWidth = w; g.strokeStyle = col; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };
const quad = (g, a, c, b, w, col = INK) => { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...c, ...b); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); };
// a limb: ink outline then colour, along a polyline
const limb = (g, pts, w, col) => { line(g, pts, w + LW * 2, INK); line(g, pts, w, col); };

// ---------- body builds ----------
const BUILDS = {
  //        height headW headH  shoulders waist  belly  neckW neckH  armW legW  hunch
  avg:   { h: 860, hw: 216, hh: 244, sw: 236, ww: 206, belly: 0,  nw: 64, nh: 18, aw: 40, lw: 50, hunch: 0 },
  stout: { h: 850, hw: 236, hh: 252, sw: 272, ww: 312, belly: 44, nw: 96, nh: 8,  aw: 46, lw: 58, hunch: 0 },
  slim:  { h: 880, hw: 198, hh: 248, sw: 206, ww: 172, belly: 0,  nw: 48, nh: 26, aw: 34, lw: 42, hunch: 0 },
  woman: { h: 830, hw: 202, hh: 238, sw: 202, ww: 166, belly: 0,  nw: 46, nh: 24, aw: 32, lw: 40, hunch: 0 },
  teen:  { h: 790, hw: 206, hh: 240, sw: 192, ww: 170, belly: 0,  nw: 48, nh: 20, aw: 32, lw: 42, hunch: 0 },
  old:   { h: 740, hw: 208, hh: 234, sw: 198, ww: 218, belly: 16, nw: 54, nh: 10, aw: 34, lw: 42, hunch: 12 },
};

// ---------- expressions ----------
//  brows: [inner lift, outer lift] (+ up);  eyes: open fraction; pup: pupil scale;  mouth kind
const EX = {
  neutral: { br: [0, 0], eye: 1, pup: 1, m: 'flat' },
  smile:   { br: [4, 2], eye: 0.95, pup: 1, m: 'smile' },
  grin:    { br: [8, 4], eye: 0.85, pup: 1, m: 'grin' },
  laugh:   { br: [10, 6], eye: 0, pup: 1, m: 'laugh', squint: true },
  shock:   { br: [22, 18], eye: 1.15, pup: 0.55, m: 'O' },
  nervous: { br: [14, -4], eye: 1, pup: 0.8, m: 'wavy', sweat: true },
  stern:   { br: [-12, 6], eye: 0.7, pup: 1.05, m: 'frown' },
  angry:   { br: [-18, 10], eye: 0.75, pup: 1.1, m: 'teeth' },
  pained:  { br: [16, -6], eye: 0.55, pup: 1, m: 'teeth' },
  dazed:   { br: [2, 2], eye: 0.5, pup: 0.7, m: 'open', dazed: true },
  relief:  { br: [6, 0], eye: 0.4, pup: 1, m: 'smile' },
  cry:     { br: [16, -8], eye: 0.35, pup: 1, m: 'cry', tears: true },
  smug:    { br: [-6, 10], eye: 0.55, pup: 1, m: 'smirk' },
};

// ---------- arms ----------
// returns elbow and hand offsets (in units of arm length) for side s (-1 viewer-left, +1 viewer-right)
const ARM = {
  hang:  (s, t) => ({ e: [s * 0.14, 0.48], h: [s * 0.1 + 0.01 * Math.sin(t), 0.94], hand: 'rest' }),
  point: (s) => ({ e: [s * 0.48, 0.12], h: [s * 0.98, -0.02], hand: 'point' }),
  up:    (s) => ({ e: [s * 0.42, -0.2], h: [s * 0.48, -0.66], hand: 'fist' }),
  wave:  (s, t) => ({ e: [s * 0.45, -0.12], h: [s * (0.55 + 0.12 * Math.sin(t * 2.2)), -0.6], hand: 'open' }),
  cheek: (s) => ({ e: [s * 0.42, 0.3], h: [s * 0.05, -0.38], hand: 'open', face: true }),
  reach: (s) => ({ e: [s * 0.46, 0.22], h: [s * 0.9, 0.3], hand: 'open' }),
  phone: (s) => ({ e: [s * 0.46, 0.34], h: [s * 0.1, -0.34], hand: 'phone', face: true }),
  hips:  (s) => ({ e: [s * 0.55, 0.42], h: [s * 0.04, 0.74], hand: 'fist' }),
  shrug: (s) => ({ e: [s * 0.5, 0.36], h: [s * 0.78, 0.12], hand: 'open', shrug: true }),
  fist:  (s, t) => ({ e: [s * 0.4, -0.05], h: [s * 0.3, -0.55 - 0.06 * Math.abs(Math.sin(t * 3))], hand: 'fist' }),
  hold:  (s) => ({ e: [s * 0.3, 0.5], h: [s * 0.42, 0.36], hand: 'open' }),
};

// ---------- hair ----------
const HAIR = {
  none: () => {},
  bald: () => {},
  // ring of hair round the back and sides, bald on top
  ring: (g, H, col, back) => { if (back) return; for (const s of [-1, 1]) fillInk(g, P2((p) => { p.moveTo(H.cx + s * H.w * 0.42, H.top + H.h * 0.16); p.quadraticCurveTo(H.cx + s * H.w * 0.66, H.top + H.h * 0.24, H.cx + s * H.w * 0.56, H.top + H.h * 0.52); p.lineTo(H.cx + s * H.w * 0.46, H.top + H.h * 0.46); p.quadraticCurveTo(H.cx + s * H.w * 0.5, H.top + H.h * 0.3, H.cx + s * H.w * 0.36, H.top + H.h * 0.24); p.closePath(); }), col, 4); },
  // short side part with a wave at the front
  part: (g, H, col, back) => { if (back) return;
    fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.52, H.top + H.h * 0.42); p.bezierCurveTo(H.cx - H.w * 0.62, H.top - H.h * 0.08, H.cx + H.w * 0.5, H.top - H.h * 0.16, H.cx + H.w * 0.53, H.top + H.h * 0.36);
      p.quadraticCurveTo(H.cx + H.w * 0.42, H.top + H.h * 0.14, H.cx + H.w * 0.12, H.top + H.h * 0.16); p.quadraticCurveTo(H.cx - H.w * 0.18, H.top + H.h * 0.1, H.cx - H.w * 0.3, H.top + H.h * 0.24); p.quadraticCurveTo(H.cx - H.w * 0.44, H.top + H.h * 0.3, H.cx - H.w * 0.44, H.top + H.h * 0.42); p.closePath(); }), col, 4.5); },
  // thinning comb-over: a few strands across a shiny top, thick sides
  combover: (g, H, col, back) => { if (back) return;
    for (const s of [-1, 1]) fillInk(g, P2((p) => { p.moveTo(H.cx + s * H.w * 0.5, H.top + H.h * 0.2); p.quadraticCurveTo(H.cx + s * H.w * 0.58, H.top + H.h * 0.34, H.cx + s * H.w * 0.5, H.top + H.h * 0.46); p.lineTo(H.cx + s * H.w * 0.43, H.top + H.h * 0.42); p.quadraticCurveTo(H.cx + s * H.w * 0.46, H.top + H.h * 0.28, H.cx + s * H.w * 0.4, H.top + H.h * 0.16); p.closePath(); }), col, 4);
    for (let k = 0; k < 4; k++) quad(g, [H.cx - H.w * 0.42, H.top + H.h * (0.2 + k * 0.012)], [H.cx - H.w * 0.05, H.top - H.h * (0.06 - k * 0.025)], [H.cx + H.w * 0.4, H.top + H.h * (0.14 + k * 0.02)], 5, col); },
  // high ponytail
  ponytail: (g, H, col, back) => {
    if (back) { fillInk(g, P2((p) => { p.moveTo(H.cx + H.w * 0.18, H.top + H.h * 0.02); p.bezierCurveTo(H.cx + H.w * 0.75, H.top - H.h * 0.12, H.cx + H.w * 0.78, H.top + H.h * 0.6, H.cx + H.w * 0.56, H.top + H.h * 0.82); p.bezierCurveTo(H.cx + H.w * 0.62, H.top + H.h * 0.45, H.cx + H.w * 0.48, H.top + H.h * 0.2, H.cx + H.w * 0.18, H.top + H.h * 0.14); p.closePath(); }), col, 4.5); return; }
    fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.53, H.top + H.h * 0.5); p.bezierCurveTo(H.cx - H.w * 0.64, H.top - H.h * 0.12, H.cx + H.w * 0.62, H.top - H.h * 0.14, H.cx + H.w * 0.53, H.top + H.h * 0.46);
      p.quadraticCurveTo(H.cx + H.w * 0.44, H.top + H.h * 0.2, H.cx + H.w * 0.05, H.top + H.h * 0.17); p.quadraticCurveTo(H.cx - H.w * 0.4, H.top + H.h * 0.18, H.cx - H.w * 0.46, H.top + H.h * 0.5); p.closePath(); }), col, 4.5);
    fillInk(g, ell(H.cx + H.w * 0.28, H.top + H.h * 0.04, 15, 11, -0.4), '#e84a7a', 4); },
  // messy teen hair with spikes falling over the forehead
  messy: (g, H, col, back) => { if (back) return;
    fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.54, H.top + H.h * 0.46); p.bezierCurveTo(H.cx - H.w * 0.7, H.top - H.h * 0.05, H.cx - H.w * 0.1, H.top - H.h * 0.2, H.cx + H.w * 0.3, H.top - H.h * 0.08);
      p.quadraticCurveTo(H.cx + H.w * 0.66, H.top + H.h * 0.05, H.cx + H.w * 0.55, H.top + H.h * 0.44);
      const pts = [[0.42, 0.26], [0.32, 0.34], [0.2, 0.24], [0.06, 0.33], [-0.08, 0.22], [-0.2, 0.31], [-0.32, 0.22], [-0.44, 0.32]];
      for (const [x, y] of pts) p.lineTo(H.cx + x * H.w, H.top + y * H.h); p.closePath(); }), col, 4.5); },
  // tight white curls with a bun on top
  curls: (g, H, col, back) => {
    const blobs = [[-0.5, 0.36, 0.16], [-0.46, 0.18, 0.17], [-0.32, 0.04, 0.17], [-0.12, -0.03, 0.17], [0.1, -0.03, 0.17], [0.3, 0.04, 0.17], [0.46, 0.18, 0.17], [0.5, 0.36, 0.16], [0, -0.16, 0.16]];
    if (back) return;
    for (const [x, y, r] of blobs) fillInk(g, ell(H.cx + x * H.w, H.top + y * H.h + H.h * 0.06, r * H.w, r * H.w * 0.92), col, 4);
    for (const [x, y, r] of blobs) { g.strokeStyle = shadeC(col, 0.8); g.lineWidth = 3; g.beginPath(); g.arc(H.cx + x * H.w, H.top + y * H.h + H.h * 0.06, r * H.w * 0.45, 0.4, 2.6); g.stroke(); } },
  // neat bob to the jaw
  bob: (g, H, col, back) => {
    if (back) { fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.6, H.top + H.h * 0.74); p.bezierCurveTo(H.cx - H.w * 0.72, H.top - H.h * 0.16, H.cx + H.w * 0.72, H.top - H.h * 0.16, H.cx + H.w * 0.6, H.top + H.h * 0.74); p.closePath(); }), col, 4.5); return; }
    fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.52, H.top + H.h * 0.42); p.bezierCurveTo(H.cx - H.w * 0.6, H.top - H.h * 0.1, H.cx + H.w * 0.6, H.top - H.h * 0.1, H.cx + H.w * 0.52, H.top + H.h * 0.42); p.quadraticCurveTo(H.cx + H.w * 0.2, H.top + H.h * 0.12, H.cx - H.w * 0.2, H.top + H.h * 0.26); p.closePath(); }), col, 4.5); },
  // police cap covers the hair
  cap: () => {},
  // a deep hood (Grim Reaper): dark round the face, back half drawn behind the head
  hood: (g, H, col, back) => {
    if (back) { fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.66, H.top + H.h * 1.02); p.quadraticCurveTo(H.cx - H.w * 0.78, H.top - H.h * 0.1, H.cx, H.top - H.h * 0.42); p.quadraticCurveTo(H.cx + H.w * 0.78, H.top - H.h * 0.1, H.cx + H.w * 0.66, H.top + H.h * 1.02); p.closePath(); }), col, 5); return; }
    fillInk(g, P2((p) => { p.moveTo(H.cx - H.w * 0.66, H.top + H.h * 1.0); p.quadraticCurveTo(H.cx - H.w * 0.76, H.top - H.h * 0.08, H.cx, H.top - H.h * 0.4); p.quadraticCurveTo(H.cx + H.w * 0.76, H.top - H.h * 0.08, H.cx + H.w * 0.66, H.top + H.h * 1.0);
      p.lineTo(H.cx + H.w * 0.5, H.top + H.h * 1.0); p.bezierCurveTo(H.cx + H.w * 0.62, H.top + H.h * 0.16, H.cx + H.w * 0.3, H.top + H.h * 0.02, H.cx, H.top + H.h * 0.04); p.bezierCurveTo(H.cx - H.w * 0.3, H.top + H.h * 0.02, H.cx - H.w * 0.62, H.top + H.h * 0.16, H.cx - H.w * 0.5, H.top + H.h * 1.0); p.closePath(); }), col, 5); },
  // a robot's antenna and bolts
  antenna: (g, H, col, back) => { if (back) return; line(g, [[H.cx, H.top + 6], [H.cx, H.top - 46]], 6); fillInk(g, ell(H.cx, H.top - 52, 12, 12), '#ff4a4a', 4);
    for (const s of [-1, 1]) fillInk(g, ell(H.cx + s * H.w * 0.52, H.top + H.h * 0.52, 12, 12), '#9aa4ae', 4);
    for (const y of [0.2, 0.3]) line(g, [[H.cx - H.w * 0.3, H.top + H.h * y], [H.cx + H.w * 0.3, H.top + H.h * y]], 3, 'rgba(40,40,60,0.35)'); },
  // a few wisps of white hair (ghost)
  wisps: (g, H, col, back) => { if (back) return; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) quad(g, [H.cx + s * H.w * 0.4, H.top + H.h * (0.3 + k * 0.06)], [H.cx + s * H.w * 0.66, H.top + H.h * (0.24 + k * 0.08)], [H.cx + s * H.w * 0.58, H.top + H.h * (0.44 + k * 0.06)], 6, col); },
};

const SKINS = { light: '#ffd9b8', tan: '#e8b48a', brown: '#b97a52', dark: '#7a4a2e', pale: '#ffe8d4' };

// ---------- the character ----------
export const sitcomFront = (p, L, o = {}) => {
  const g = p.g, B = { ...BUILDS[L.build || 'avg'], ...(L.dims || {}) }, E = EX[o.expr] || EX.neutral;
  const skin = SKINS[L.skin] || L.skin || SKINS.light, t = (o.seed || 0) + (o.f || 0) * 0.1;
  const step = o.step || 0, walking = step !== 0, bob = walking ? Math.abs(Math.sin(step * Math.PI * 2)) * 8 : 0;
  const sole = 975, top = sole - B.h - bob, cx = 300;
  const lean = (o.tilt || 0);
  // vertical layout
  const chin = top + B.hh, neckBot = chin + B.nh, shY = neckBot + 6 + B.hunch, hipY = top + B.h * 0.66, knee = (hipY + sole) / 2;
  const tx = (y) => cx + lean * (hipY - y) * 0.004;                      // lean around the hips
  g.save();

  // ---- legs and shoes ----
  const pants = L.pants || '#3a4258', shoe = L.shoes || '#2a2228';
  for (const s of [-1, 1]) {
    const ph = walking ? Math.sin(step * Math.PI * 2 + (s > 0 ? Math.PI : 0)) : 0;
    const hx = cx + s * B.ww * 0.22, ax = cx + s * B.ww * 0.24 + ph * 26, ay = sole - 26 - Math.max(0, -ph) * 18;
    const kx = (hx + ax) / 2 + ph * 10, ky = knee;
    if (L.skirt) {
      limb(g, [[kx, ky], [ax, ay]], B.lw * 0.62, L.tights || skin);
    } else limb(g, [[hx, hipY], [kx, ky], [ax, ay]], B.lw, pants);
    const sh = P2((pp) => { pp.moveTo(ax - B.lw * 0.5, ay - 6); pp.quadraticCurveTo(ax - B.lw * 0.55, ay + 24, ax + s * 8, ay + 24); pp.quadraticCurveTo(ax + s * (B.lw * 1.25), ay + 26, ax + s * B.lw * 1.05, ay + 4); pp.quadraticCurveTo(ax + s * B.lw * 0.6, ay - 12, ax - B.lw * 0.5 * s, ay - 6); pp.closePath(); });
    fillInk(g, sh, shoe);
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill(ell(ax + s * B.lw * 0.45, ay + 4, 10, 4));
  }
  if (L.skirt) {                                                          // skirt / dress hem
    fillInk(g, P2((pp) => { pp.moveTo(tx(hipY) - B.ww * 0.5, hipY - 30); pp.lineTo(tx(hipY) + B.ww * 0.5, hipY - 30); const hem = L.long ? sole - 10 : knee + 14; pp.quadraticCurveTo(cx + B.ww * 0.62, knee - 20, cx + B.ww * 0.7, hem);
      pp.quadraticCurveTo(cx, hem + 16, cx - B.ww * 0.7, hem); pp.quadraticCurveTo(cx - B.ww * 0.62, knee - 20, tx(hipY) - B.ww * 0.5, hipY - 30); pp.closePath(); }), L.skirt);
  }

  // ---- arms behind the body? (none: every pose is drawn in front, but the far shoulder sits under the torso) ----
  const armLen = (hipY - shY) * 1.12;
  const pose = (side) => (side > 0 ? (o.R || 'hang') : (o.L || (o.R === 'cheek' ? 'cheek' : 'hang')));
  const arms = [-1, 1].map((s) => {
    const A = (ARM[pose(s)] || ARM.hang)(s, t), sx = tx(shY) + s * (B.sw * 0.5 - B.aw * 0.35), sy = shY + 14 - (A.shrug ? 14 : 0);
    if (A.face) { const hd = [tx(chin) + s * B.hw * (A.hand === 'phone' ? 0.56 : 0.5), top + B.hh * (A.hand === 'phone' ? 0.6 : 0.68)]; return { s, A, sh: [sx, sy], el: [sx + s * armLen * 0.36, sy + armLen * 0.4], hd }; }
    return { s, A, sh: [sx, sy], el: [sx + A.e[0] * armLen, sy + A.e[1] * armLen], hd: [sx + A.h[0] * armLen, sy + A.h[1] * armLen] };
  });

  // ---- torso ----
  const top0 = L.top || { kind: 'tshirt', color: '#3a7ac8' };
  const torso = P2((pp) => {
    const x0 = tx(shY), x1 = tx(hipY), bw = B.ww * 0.5 + B.belly;
    pp.moveTo(x0 - B.sw * 0.5 + 14, shY);
    pp.quadraticCurveTo(x0 - B.sw * 0.5 - 4, shY + 4, x0 - B.sw * 0.5, shY + 40);
    pp.bezierCurveTo(x0 - B.sw * 0.5, shY + (hipY - shY) * 0.45, x1 - bw, hipY - (hipY - shY) * 0.3, x1 - B.ww * 0.5, hipY + 4);
    pp.quadraticCurveTo(x1, hipY + 16 + B.belly * 0.3, x1 + B.ww * 0.5, hipY + 4);
    pp.bezierCurveTo(x1 + bw, hipY - (hipY - shY) * 0.3, x0 + B.sw * 0.5, shY + (hipY - shY) * 0.45, x0 + B.sw * 0.5, shY + 40);
    pp.quadraticCurveTo(x0 + B.sw * 0.5 + 4, shY + 4, x0 + B.sw * 0.5 - 14, shY);
    pp.closePath();
  });
  fillInk(g, torso, top0.color);
  g.save(); g.clip(torso);                                               // soft shading on the far side and under the chest
  g.fillStyle = 'rgba(20,10,40,0.13)'; g.fill(ell(tx(shY) + B.sw * 0.55, (shY + hipY) / 2, B.sw * 0.28, (hipY - shY)));
  if (B.belly) { g.fillStyle = 'rgba(20,10,40,0.1)'; g.fill(ell(tx(hipY), hipY - 6, B.ww * 0.5, 22)); }
  // outfit details
  const c2 = top0.color2 || shadeC(top0.color, 0.78), mid = tx((shY + hipY) / 2);
  if (top0.kind === 'polo' || top0.kind === 'uniform' || top0.kind === 'suit' || top0.kind === 'shirt') {
    for (let k = 0; k < (top0.kind === 'polo' ? 2 : 4); k++) fillInk(g, ell(mid, shY + 34 + k * 40, 5, 5), top0.kind === 'uniform' ? '#e8c44a' : '#f4f4f0', 3);
    line(g, [[mid, shY + 16], [mid, top0.kind === 'polo' ? shY + 110 : hipY]], 3, shadeC(top0.color, 0.6));
  }
  if (top0.kind === 'cardigan') { for (const s of [-1, 1]) line(g, [[mid + s * 10, shY + 6], [mid + s * 22, hipY + 8]], 4, c2); for (let k = 0; k < 4; k++) fillInk(g, ell(mid - 16, shY + 50 + k * 42, 6, 6), '#f0e4c8', 3); }
  if (top0.kind === 'hoodie') { fillInk(g, P2((pp) => { pp.moveTo(mid - 70, hipY - 70); pp.lineTo(mid + 70, hipY - 70); pp.lineTo(mid + 60, hipY - 10); pp.lineTo(mid - 60, hipY - 10); pp.closePath(); }), c2, 4); line(g, [[mid - 16, shY + 10], [mid - 20, shY + 80]], 4, '#f4f4f0'); line(g, [[mid + 16, shY + 10], [mid + 20, shY + 80]], 4, '#f4f4f0'); }
  if (top0.kind === 'vest') { fillInk(g, P2((pp) => { pp.moveTo(mid - B.sw * 0.38, shY + 8); pp.lineTo(mid, shY + 120); pp.lineTo(mid + B.sw * 0.38, shY + 8); pp.lineTo(mid + B.ww * 0.55, hipY); pp.lineTo(mid - B.ww * 0.55, hipY); pp.closePath(); }), c2, 4.5);
    for (let k = 0; k < 3; k++) fillInk(g, ell(mid, shY + 140 + k * 40, 5, 5), '#f0e4c8', 3); }
  if (top0.kind === 'suit') { fillInk(g, P2((pp) => { pp.moveTo(mid - 44, shY - 4); pp.lineTo(mid + 44, shY - 4); pp.lineTo(mid, shY + 170); pp.closePath(); }), '#f4f4f0', 4);
    for (const s of [-1, 1]) fillInk(g, P2((pp) => { pp.moveTo(mid + s * 44, shY - 4); pp.lineTo(mid + s * 66, shY + 50); pp.lineTo(mid + s * 34, shY + 70); pp.lineTo(mid + s * 4, shY + 172); pp.closePath(); }), shadeC(top0.color, 1.25), 4);
    fillInk(g, ell(mid + 6, shY + 210, 6, 6), '#d8d8d8', 3); }
  if (top0.kind === 'robe') { line(g, [[tx(hipY) - B.ww * 0.5, hipY - 60], [tx(hipY) + B.ww * 0.5, hipY - 60]], 10, c2); }
  if (L.belt && !L.skirt) { line(g, [[tx(hipY) - B.ww * 0.6, hipY - 6], [tx(hipY) + B.ww * 0.6, hipY - 6]], 14, L.belt); fillInk(g, P2((pp) => pp.rect(tx(hipY) - 14, hipY - 16, 28, 20)), '#d8c050', 3); }
  if (L.badge) { const bx = tx(shY) - B.sw * 0.24, by = shY + 64; fillInk(g, P2((pp) => { for (let k = 0; k < 10; k++) { const r = k % 2 ? 9 : 20, a = -Math.PI / 2 + k * Math.PI / 5; k ? pp.lineTo(bx + r * Math.cos(a), by + r * Math.sin(a)) : pp.moveTo(bx + r * Math.cos(a), by + r * Math.sin(a)); } pp.closePath(); }), '#e8c44a', 3.5); }
  if (L.apron) fillInk(g, P2((pp) => { pp.moveTo(mid - 60, shY + 40); pp.lineTo(mid + 60, shY + 40); pp.lineTo(mid + 80, hipY + 60); pp.lineTo(mid - 80, hipY + 60); pp.closePath(); }), L.apron, 4);
  g.restore(); g.lineWidth = LW; g.strokeStyle = INK; g.stroke(torso);

  // ---- neck and collar ----
  const nx = tx(neckBot);
  fillInk(g, P2((pp) => pp.rect(nx - B.nw / 2, chin - 30, B.nw, B.nh + 40)), skin);
  if (top0.kind === 'polo' || top0.kind === 'uniform' || top0.kind === 'shirt' || top0.kind === 'suit' || top0.kind === 'vest') {
    const cc = top0.kind === 'suit' || top0.kind === 'vest' ? '#f4f4f0' : top0.collar || top0.color;
    for (const s of [-1, 1]) fillInk(g, P2((pp) => { pp.moveTo(nx, neckBot + 30); pp.lineTo(nx + s * (B.nw * 0.6 + 6), neckBot - 8); pp.lineTo(nx + s * (B.nw * 0.62 + 22), neckBot + 14); pp.closePath(); }), cc, 4);
  } else if (top0.kind === 'hoodie') {
    fillInk(g, P2((pp) => { pp.moveTo(nx - B.nw * 0.9, neckBot + 4); pp.quadraticCurveTo(nx, neckBot + 40, nx + B.nw * 0.9, neckBot + 4); pp.quadraticCurveTo(nx + B.nw * 1.3, neckBot - 18, nx + B.nw * 0.6, neckBot - 22); pp.quadraticCurveTo(nx, neckBot + 4, nx - B.nw * 0.6, neckBot - 22); pp.quadraticCurveTo(nx - B.nw * 1.3, neckBot - 18, nx - B.nw * 0.9, neckBot + 4); pp.closePath(); }), c2, 4);
  } else {
    quad(g, [nx - B.nw * 0.7, neckBot + 2], [nx, neckBot + 26], [nx + B.nw * 0.7, neckBot + 2], 5);
  }
  if (L.tie) fillInk(g, P2((pp) => { pp.moveTo(nx - 10, neckBot + 8); pp.lineTo(nx + 10, neckBot + 8); pp.lineTo(nx + 16, neckBot + 120); pp.lineTo(nx, neckBot + 140); pp.lineTo(nx - 16, neckBot + 120); pp.closePath(); }), L.tie, 4);
  if (L.bowtie) fillInk(g, P2((pp) => { pp.moveTo(nx, neckBot + 12); pp.lineTo(nx - 30, neckBot - 4); pp.lineTo(nx - 30, neckBot + 28); pp.closePath(); pp.moveTo(nx, neckBot + 12); pp.lineTo(nx + 30, neckBot - 4); pp.lineTo(nx + 30, neckBot + 28); pp.closePath(); }), L.bowtie, 4);
  if (L.pearls) for (let k = -5; k <= 5; k++) fillInk(g, ell(nx + k * 11, neckBot + 10 + (25 - k * k), 6, 6), '#fbf6ea', 2.5);
  if (L.headphones) { fillInk(g, P2((pp) => { pp.ellipse(nx, neckBot + 2, B.nw * 0.95, 24, 0, 0, Math.PI); }), null, 0); line(g, [[nx - B.nw * 0.95, neckBot - 4], [nx - B.nw * 0.6, neckBot + 22], [nx + B.nw * 0.6, neckBot + 22], [nx + B.nw * 0.95, neckBot - 4]], 9, '#2a2a30');
    for (const s of [-1, 1]) fillInk(g, ell(nx + s * B.nw * 0.95, neckBot - 6, 18, 22), '#e83a4a', 4); }

  // ---- head ----
  const ht = rad(o.headTilt || 0) + (o.talk ? 0.035 * o.talk.open * Math.sin((o.f || 0) * 0.5) : 0);
  g.save(); g.translate(tx(chin), chin); g.rotate(ht); g.translate(-tx(chin), -chin);
  const H = { cx: tx(chin), top, w: B.hw, h: B.hh }, look = clamp(o.look || 0, -1, 1), fx = H.cx + look * H.w * 0.1;
  (HAIR[L.hair] || HAIR.none)(g, H, L.hairColor || '#5a3a22', true);
  // ears
  for (const s of [-1, 1]) { const ex = H.cx + s * H.w * 0.5 - look * 6, ey = top + H.h * 0.52; fillInk(g, ell(ex, ey, 16, 24), skin); quad(g, [ex - s * 2, ey - 10], [ex + s * 8, ey], [ex - s * 2, ey + 10], 3); }
  // head shape: wide cranium, jaw by chin type
  const jaw = L.chin || 'round';
  const head = P2((pp) => {
    const l = H.cx - H.w / 2, r = H.cx + H.w / 2, jy = top + H.h * 0.62;
    pp.moveTo(l, jy);
    pp.bezierCurveTo(l - 4, top - H.h * 0.02, r + 4, top - H.h * 0.02, r, jy);
    if (jaw === 'double') { pp.bezierCurveTo(r + 6, chin - 6, H.cx + H.w * 0.2, chin + 10, H.cx, chin + 6); pp.bezierCurveTo(H.cx - H.w * 0.2, chin + 10, l - 6, chin - 6, l, jy); }
    else if (jaw === 'pointy') { pp.bezierCurveTo(r - 6, chin - H.h * 0.16, H.cx + 26, chin, H.cx, chin + 4); pp.bezierCurveTo(H.cx - 26, chin, l + 6, chin - H.h * 0.16, l, jy); }
    else if (jaw === 'square') { pp.lineTo(r - 10, chin - 18); pp.quadraticCurveTo(r - 16, chin, H.cx + H.w * 0.24, chin); pp.lineTo(H.cx - H.w * 0.24, chin); pp.quadraticCurveTo(l + 16, chin, l + 10, chin - 18); pp.closePath(); }
    else { pp.bezierCurveTo(r, chin - H.h * 0.1, H.cx + H.w * 0.3, chin + 2, H.cx, chin + 2); pp.bezierCurveTo(H.cx - H.w * 0.3, chin + 2, l, chin - H.h * 0.1, l, jy); }
    pp.closePath();
  });
  fillInk(g, head, skin);
  g.save(); g.clip(head); g.fillStyle = 'rgba(120,40,30,0.08)'; g.fill(ell(H.cx + H.w * 0.42, top + H.h * 0.6, H.w * 0.2, H.h * 0.5));
  if (L.stubble) { g.fillStyle = 'rgba(70,60,80,0.11)'; g.fill(ell(fx, chin - H.h * 0.08, H.w * 0.36, H.h * 0.17)); }
  if (o.blush || o.expr === 'laugh' || o.expr === 'nervous') { g.fillStyle = 'rgba(240,90,110,0.28)'; for (const s of [-1, 1]) g.fill(ell(fx + s * H.w * 0.3, top + H.h * 0.66, 22, 12)); }
  g.restore();
  if (jaw === 'double') quad(g, [H.cx - H.w * 0.22, chin - 14], [H.cx, chin - 2], [H.cx + H.w * 0.22, chin - 14], 4);

  // eyes: two big touching whites
  const lid = clamp(o.blink || 0, 0, 1), open = E.squint ? 0 : E.eye * (1 - lid);
  const eyR = H.w * 0.15, eyH = H.h * 0.165, ey = top + H.h * 0.43;
  const pupDx = look * eyR * 0.42 + (o.lookX || 0) * eyR * 0.4, pupDy = (o.lookY || 0) * eyH * 0.4;
  if (L.sockets) for (const s of [-1, 1]) { g.fillStyle = 'rgba(40,20,50,0.55)'; g.fill(ell(fx + s * eyR * 0.98, ey + 4, eyR * 1.25, eyH * 1.3)); }
  for (const s of [-1, 1]) {
    const ex = fx + s * eyR * 0.98;
    if (open > 0.06) {
      const ry = eyH * Math.min(1.15, open), eP = ell(ex, ey + eyH * (1 - Math.min(1, open)) * 0.5, eyR, ry);
      fillInk(g, eP, '#ffffff', 4.5);
      g.save(); g.clip(eP);
      const pr = eyR * 0.2 * E.pup;
      if (E.dazed) { g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); for (let a = 0; a < 12; a += 0.3) g.lineTo(ex + Math.cos(a + t) * a * 1.1, ey + Math.sin(a + t) * a * 1.1); g.stroke(); }
      else { g.fillStyle = INK; g.fill(ell(ex + pupDx - s * eyR * 0.08, ey + pupDy + 2, pr, pr * 1.15)); g.fillStyle = '#ffffff'; g.fill(ell(ex + pupDx - s * eyR * 0.08 - pr * 0.35, ey + pupDy - pr * 0.4, pr * 0.32, pr * 0.32)); }
      if (open < 1) { g.fillStyle = skin; g.fillRect(ex - eyR - 4, ey - eyH * 1.4, eyR * 2 + 8, eyH * (1.4 - (open * 2 - 1))); }
      g.restore();
      if (open < 0.98) line(g, [[ex - eyR, ey - eyH * (open * 2 - 1) * 0.92], [ex + eyR, ey - eyH * (open * 2 - 1) * 0.92]], 4.5);
    } else if (E.squint) {                                                   // laughing: happy arcs
      quad(g, [ex - eyR * 0.8, ey + 4], [ex, ey - eyH * 0.9], [ex + eyR * 0.8, ey + 4], 6);
    } else line(g, [[ex - eyR * 0.85, ey + 2], [ex + eyR * 0.85, ey + 2]], 6);       // closed
    // brows
    const bi = E.br[0], bo = E.br[1], by = ey - eyH - 14 - (o.browUp || 0);
    line(g, [[ex - s * eyR * 0.1, by - bi], [ex + s * eyR * 0.95, by - bo]], L.browW || 9, L.browColor || shadeC(L.hairColor || '#5a3a22', 0.85));
  }
  if (L.glasses) for (const s of [-1, 1]) { g.lineWidth = 5; g.strokeStyle = L.glasses; g.beginPath(); g.ellipse(fx + s * eyR * 0.98, ey, eyR * 1.08, eyH * 1.08, 0, 0, Math.PI * 2); g.stroke(); if (L.catEye) line(g, [[fx + s * eyR * 1.9, ey - eyH * 0.7], [fx + s * eyR * 2.25, ey - eyH * 1.2]], 5, L.glasses); }
  if (E.tears) { g.fillStyle = 'rgba(120,190,255,0.85)'; for (const s of [-1, 1]) g.fill(ell(fx + s * eyR * 1.4, ey + eyH + 10 + ((o.f || 0) * 3) % 30, 6, 10)); }
  if (E.sweat) fillInk(g, P2((pp) => { const sx = H.cx + H.w * 0.42, sy = top + H.h * 0.24; pp.moveTo(sx, sy); pp.quadraticCurveTo(sx + 12, sy + 22, sx, sy + 28); pp.quadraticCurveTo(sx - 12, sy + 22, sx, sy); }), '#9ad4ff', 3);

  // nose (sits low between the eyes)
  const nyy = ey + eyH * 0.95, nose = L.nose || 'bulb';
  if (nose === 'bulb') fillInk(g, P2((pp) => { pp.moveTo(fx - 4 + look * 6, nyy - 18); pp.bezierCurveTo(fx + 26 + look * 18, nyy - 22, fx + 30 + look * 18, nyy + 18, fx + 2 + look * 14, nyy + 16); pp.quadraticCurveTo(fx - 10 + look * 10, nyy + 14, fx - 12 + look * 10, nyy + 6); }), skin, 4.5);
  else if (nose === 'long') fillInk(g, P2((pp) => { pp.moveTo(fx - 2, nyy - 30); pp.quadraticCurveTo(fx + 30 + look * 24, nyy + 8, fx + 14 + look * 20, nyy + 18); pp.quadraticCurveTo(fx - 2, nyy + 18, fx - 8, nyy + 10); }), skin, 4.5);
  else quad(g, [fx - 6 + look * 6, nyy + 4], [fx + 12 + look * 12, nyy + 12], [fx + 4 + look * 10, nyy - 8], 4.5);
  if (L.moustache) fillInk(g, P2((pp) => { const my = nyy + 22; pp.moveTo(fx - 40, my + 10); pp.quadraticCurveTo(fx - 24, my - 8, fx, my); pp.quadraticCurveTo(fx + 24, my - 8, fx + 40, my + 10); pp.quadraticCurveTo(fx + 14, my + 12, fx, my + 6); pp.quadraticCurveTo(fx - 14, my + 12, fx - 40, my + 10); }), L.moustache, 4);

  // mouth
  const mx = fx + look * 8, my = top + H.h * 0.8 + (L.moustache ? 6 : 0), mw = H.w * 0.2 * (L.mouthW || 1);
  const lip = L.lipstick || null, talk = o.talk;
  const darkMouth = (rx, ry, cyOff = 0, teethTop = true, tongue = true) => {
    const mp = ell(mx, my + cyOff, rx, ry); fillInk(g, mp, '#4a1a24', 4.5);
    g.save(); g.clip(mp); if (teethTop) { g.fillStyle = '#ffffff'; g.fillRect(mx - rx, my + cyOff - ry, rx * 2, ry * 0.42); } if (tongue) { g.fillStyle = '#e86a7a'; g.fill(ell(mx, my + cyOff + ry * 0.8, rx * 0.65, ry * 0.5)); } g.restore();
    if (lip) { g.lineWidth = 7; g.strokeStyle = lip; g.stroke(mp); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(mp); }
  };
  if (talk && talk.open > 0.08) {
    const sh = talk.shape, op = clamp(talk.open, 0, 1);
    if (sh === 'M') line(g, [[mx - mw * 0.7, my], [mx + mw * 0.7, my]], 5, lip || INK);
    else if (sh === 'O') darkMouth(mw * 0.42, 6 + 20 * op, 4, false, true);
    else if (sh === 'E') darkMouth(mw * 1.0, 4 + 12 * op, 0, true, false);
    else darkMouth(mw * 0.82, 6 + 24 * op, 6, true, true);
  } else {
    switch (E.m) {
      case 'smile': quad(g, [mx - mw, my - 4], [mx, my + 20], [mx + mw, my - 4], 5, lip || INK); break;
      case 'grin': { const gp = P2((pp) => { pp.moveTo(mx - mw * 1.1, my - 8); pp.quadraticCurveTo(mx, my + 2, mx + mw * 1.1, my - 8); pp.quadraticCurveTo(mx, my + 40, mx - mw * 1.1, my - 8); }); fillInk(g, gp, '#ffffff', 4.5); line(g, [[mx - mw * 0.8, my + 4], [mx + mw * 0.8, my + 4]], 2.5); break; }
      case 'laugh': darkMouth(mw * 1.05, 26, 10, true, true); break;
      case 'O': darkMouth(mw * 0.45, 24, 8, false, true); break;
      case 'open': darkMouth(mw * 0.5, 12, 6, false, false); break;
      case 'frown': quad(g, [mx - mw * 0.85, my + 10], [mx, my - 8], [mx + mw * 0.85, my + 10], 5, lip || INK); break;
      case 'wavy': line(g, [[mx - mw, my + 4], [mx - mw * 0.5, my - 4], [mx, my + 4], [mx + mw * 0.5, my - 4], [mx + mw, my + 4]], 4.5, lip || INK); break;
      case 'teeth': { const tp = P2((pp) => pp.roundRect(mx - mw, my - 10, mw * 2, 22, 8)); fillInk(g, tp, '#ffffff', 4.5); line(g, [[mx - mw, my + 1], [mx + mw, my + 1]], 2.5); for (let k = -2; k <= 2; k++) line(g, [[mx + k * mw * 0.35, my - 10], [mx + k * mw * 0.35, my + 12]], 2); break; }
      case 'cry': darkMouth(mw * 0.7, 14, 8, false, false); break;
      case 'smirk': quad(g, [mx - mw * 0.8, my + 4], [mx + mw * 0.2, my + 10], [mx + mw * 0.9, my - 10], 5, lip || INK); break;
      default: line(g, [[mx - mw * 0.7, my + 2], [mx + mw * 0.7, my + 2]], 5, lip || INK);
    }
  }
  if (L.earrings) for (const s of [-1, 1]) fillInk(g, ell(H.cx + s * H.w * 0.52, top + H.h * 0.66, 7, 7), L.earrings, 3);
  (HAIR[L.hair] || HAIR.none)(g, H, L.hairColor || '#5a3a22', false);
  if (L.cap) {                                                              // police-style peaked cap
    fillInk(g, P2((pp) => { pp.moveTo(H.cx - H.w * 0.56, top + H.h * 0.24); pp.bezierCurveTo(H.cx - H.w * 0.62, top - H.h * 0.24, H.cx + H.w * 0.62, top - H.h * 0.24, H.cx + H.w * 0.56, top + H.h * 0.24); pp.closePath(); }), L.cap, 5);
    fillInk(g, P2((pp) => pp.rect(H.cx - H.w * 0.56, top + H.h * 0.16, H.w * 1.12, H.h * 0.1)), INK, 0);
    fillInk(g, P2((pp) => { pp.moveTo(H.cx - H.w * 0.5, top + H.h * 0.26); pp.quadraticCurveTo(H.cx, top + H.h * 0.4, H.cx + H.w * 0.5, top + H.h * 0.26); pp.lineTo(H.cx + H.w * 0.4, top + H.h * 0.24); pp.closePath(); }), '#16161c', 4);
    fillInk(g, ell(H.cx, top + H.h * 0.06, 16, 18), '#e8c44a', 3.5);
  }
  g.restore();                                                              // end head tilt

  // ---- arms and hands (drawn last so gestures read over the body) ----
  const sleeve = top0.sleeve || (top0.kind === 'tshirt' || top0.kind === 'polo' ? 'short' : 'long');
  const armCol = top0.armColor || (top0.kind === 'vest' ? '#f4f4f0' : top0.color);
  for (const a of arms) {
    const { s, A, sh, el, hd } = a;
    if (sleeve === 'short') {
      const cut = [sh[0] + (el[0] - sh[0]) * 0.6, sh[1] + (el[1] - sh[1]) * 0.6];
      limb(g, [cut, el, hd], B.aw * 0.78, skin); limb(g, [sh, cut], B.aw, armCol);
    } else limb(g, [sh, el, hd], B.aw, armCol);
    if (sleeve !== 'short') { const cuff = [el[0] + (hd[0] - el[0]) * 0.86, el[1] + (hd[1] - el[1]) * 0.86]; line(g, [cuff, hd], B.aw + 2, shadeC(armCol, 0.85)); }
    // hand
    const ang = Math.atan2(hd[1] - el[1], hd[0] - el[0]), r = B.aw * 0.78;
    g.save(); g.translate(hd[0], hd[1]); g.rotate(ang);
    if (A.hand === 'point') { fillInk(g, P2((pp) => pp.roundRect(-r * 0.2, -r * 0.75, r * 1.6, r * 1.45, r * 0.55)), skin); fillInk(g, P2((pp) => pp.roundRect(r * 1.1, -r * 0.55, r * 1.5, r * 0.5, r * 0.25)), skin, 4); }
    else if (A.hand === 'fist') fillInk(g, ell(r * 0.5, 0, r * 1.0, r * 0.9), skin);
    else if (A.hand === 'phone') { fillInk(g, P2((pp) => pp.roundRect(-r * 0.2, -r * 1.6, r * 0.9, r * 2.6, 6)), '#24242c', 4); fillInk(g, ell(r * 0.4, 0, r * 0.95, r * 0.9), skin); }
    else {                                                                   // open mitten: palm + thumb + finger lines
      fillInk(g, P2((pp) => pp.roundRect(-r * 0.1, -r * 0.85, r * 1.9, r * 1.7, r * 0.75)), skin);
      fillInk(g, ell(r * 0.5, -s * r * 0.95, r * 0.55, r * 0.3, -s * 0.6), skin, 4);
      for (let k = -1; k <= 1; k++) line(g, [[r * 1.15, k * r * 0.42], [r * 1.75, k * r * 0.42]], 3);
    }
    g.restore();
  }
  g.restore();
};

// ---------- the Bunkleys and their town ----------
export const LOOKS = {
  'Doug':         { build: 'stout', skin: 'light', hair: 'combover', hairColor: '#6a4426', chin: 'double', nose: 'bulb', stubble: true, top: { kind: 'polo', color: '#2f8a5a', collar: '#2f8a5a' }, pants: '#8a6a44', shoes: '#4a2e1e', belt: '#3a2618' },
  'Rita':         { build: 'woman', skin: 'light', hair: 'ponytail', hairColor: '#3a2418', chin: 'pointy', nose: 'small', lipstick: '#d8344a', earrings: '#f4d04a', top: { kind: 'tshirt', color: '#e86a3a', sleeve: 'long' }, skirt: '#2a5aa8', shoes: '#c83a4a' },
  'Tyler':        { build: 'teen', skin: 'light', hair: 'messy', hairColor: '#1e1a22', chin: 'round', nose: 'small', top: { kind: 'hoodie', color: '#7a4ac8' }, pants: '#2a3a5a', shoes: '#e8e8ea', headphones: true },
  'Grandma Edna': { build: 'old', skin: 'pale', hair: 'curls', hairColor: '#eceaf2', chin: 'pointy', nose: 'long', glasses: '#b8345a', catEye: true, lipstick: '#c8406a', pearls: true, top: { kind: 'cardigan', color: '#9a5ab8', color2: '#7a3a98' }, skirt: '#5a4a6a', tights: '#e8d4c8', shoes: '#3a2a3a' },
  'Mr Pruitt':    { build: 'slim', skin: 'tan', hair: 'ring', hairColor: '#9a9aa2', chin: 'square', nose: 'long', glasses: '#2a2a2a', top: { kind: 'vest', color: '#f0ece0', color2: '#c8a84a' }, bowtie: '#a82a3a', pants: '#5a5a62', shoes: '#2a2228' },
  'Officer Mike': { build: 'stout', skin: 'brown', hair: 'cap', chin: 'square', nose: 'bulb', moustache: '#1e1612', cap: '#1e2e5a', badge: true, top: { kind: 'uniform', color: '#2e4a8a', collar: '#2e4a8a' }, pants: '#1e2a4a', shoes: '#14141a', belt: '#14141a' },
  'Grim Reaper':  { build: 'slim', long: true, sockets: true, skin: '#eeeae4', hair: 'hood', hairColor: '#1a1620', chin: 'pointy', nose: 'small', browColor: '#3a3a40', top: { kind: 'robe', color: '#1e1a24', color2: '#3a3444' }, skirt: '#1e1a24', tights: '#eeeae4', shoes: '#1e1a24' },
  'Robot':        { build: 'avg', skin: '#b8c6d0', hair: 'antenna', chin: 'square', nose: 'small', browColor: '#5a6a7a', mouthW: 1.2, top: { kind: 'uniform', color: '#8a9aaa', collar: '#8a9aaa' }, pants: '#6a7a8a', shoes: '#4a5462', belt: '#4a5462' },
  'Ghost':        { build: 'old', skin: '#e4eefa', hair: 'wisps', hairColor: '#ffffff', chin: 'pointy', nose: 'long', moustache: '#ffffff', top: { kind: 'cardigan', color: '#c8d8ee', color2: '#a8bcd8' }, pants: '#b8c8e0', shoes: '#a8b8d0' },
  'Lawyer':       { build: 'slim', skin: 'dark', hair: 'part', hairColor: '#141014', chin: 'square', nose: 'small', glasses: '#141418', top: { kind: 'suit', color: '#2a2a3a' }, tie: '#8a1a2a', pants: '#2a2a34', shoes: '#14141a' },
};

export const lookFor = (name, fallback) => LOOKS[name] || fallback;
