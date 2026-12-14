// The AUTOMATIC set (Praveen, 29 Nov 2026: four dark-comedy Shorts a day). Gemini writes and stages the story
// (autotube/auto3d.py); this file builds whatever the plan asks for from a fixed library of cosy radio-style places,
// dresses the cast from their looks, and runs the cameras, close-ups, lip sync, pops and icons. Nothing here is
// story-specific: every line of the plan becomes one shot.
import * as SETS from './sets.js';
import { makeStory, MOODS, smooth, ramp, lerp, lerp3, q, blinkAt, talkAt, actor, fx, word } from './kit.js';
import { PLAN } from './plan.js';
import { sitcomFront, LOOKS } from './sitcom.js';

const PL = PLAN.lines, CASTL = PLAN.cast;
const IDS = PL.map((_, i) => 's' + i);
const USED = [...new Set(PL.map((l) => l.place))];
const ORIG = {}; USED.forEach((k, i) => { ORIG[k] = [200 * (i + 1), 0, 0]; });
const at = (k) => (x, y, z) => [ORIG[k][0] + x, y, ORIG[k][2] + z];
const OUTDOOR = new Set(['street', 'street_night', 'park', 'graveyard']);
const SLOT = { left: [-0.85, 0, -1.2], center: [0, 0, -1.55], right: [0.85, 0, -1.2] };
const BOLD = 1.55;

// ---------- the cast, dressed from their looks ----------
const C = { red: '#c8323a', blue: '#3a6ab8', green: '#3a8a4a', yellow: '#e8b830', purple: '#7a3ab0', orange: '#e0782a', pink: '#e85a8a', teal: '#2a8a8a', black: '#26262c',
  white: '#f2f2ee', grey: '#8a8e96', brown: '#7a5236', navy: '#26346a', mustard: '#d8a030' };
const HC = { black: '#1a1414', brown: '#5a3a1a', blonde: '#e8c46a', ginger: '#c8501e', grey: '#a8a8a8', white: '#ececec' };
const SK = { light: '#f2c9a6', pale: '#f6dcc6', tan: '#e0b090', brown: '#b47e58', dark: '#7a5236' };
const SCALE = { man: 0.78, woman: 0.76, boy: 0.6, girl: 0.6, oldman: 0.76, oldwoman: 0.74 };
const SIT_H = { avg: [860, 244], stout: [850, 252], slim: [880, 248], woman: [830, 238], teen: [790, 240], old: [740, 234] };
const CAST = {};
for (const c of CASTL) {
  const L = c.look, skin = SK[L.skin] || SK.light, old = L.kind.startsWith('old'), hc = HC[L.hair_color] || (old ? HC.grey : HC.brown), fem = ['woman', 'girl', 'oldwoman'].includes(L.kind);
  const tunic = C[L.outfit] || C.blue, ex = new Set(L.extras || []);
  const O = { tunic, skin, hair: L.hair === 'bald' ? skin : hc, shoes: '#2a2a2e' };
  if (old) O.brows = '#d8d8d8';
  if (L.hair === 'long') O.long = hc; if (L.hair === 'bun') O.bun = hc; if (L.hair === 'pigtails') O.pigtails = hc;
  if (fem && L.kind !== 'oldwoman' && !ex.has('apron')) O.dress = tunic;
  if (ex.has('glasses')) O.glasses = '#2a2a2a'; if (ex.has('moustache')) O.moustache = old ? '#d8d8d8' : hc; if (ex.has('beard')) O.beard = old ? '#d8d8d8' : hc;
  if (ex.has('cap')) O.cap = tunic === C.red ? C.navy : C.red; if (ex.has('bowtie')) { O.bowtie = '#7a1a2a'; O.shirt = '#ffffff'; }
  if (ex.has('tie')) { O.tie = '#1a1a3a'; O.shirt = '#ffffff'; } if (ex.has('apron')) O.apron = '#ffffff'; if (ex.has('stout')) O.stout = true;
  CAST[c.name] = { O, s: SCALE[L.kind] || 0.76, seed: [...c.name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 97 };
  const SL = sitLook(c.name, L, ex);                                         // the sitcom-style figure (all but the odd specials)
  if (SL) { const B = SIT_H[SL.build] || SIT_H.avg, top = 975 - B[0], s = 0.8; CAST[c.name] = { ...CAST[c.name], SL, s, fs: s * (975 - (top + B[1] / 2)) / 708 }; }
}
function sitLook(name, L, ex) {
  if (LOOKS[name]) return LOOKS[name];
  const fem = ['woman', 'girl', 'oldwoman'].includes(L.kind), old = L.kind.startsWith('old'), young = L.kind === 'boy' || L.kind === 'girl';
  const col = C[L.outfit] || C.blue, hc = HC[L.hair_color] || (old ? HC.white : HC.brown);
  const hair = L.hair === 'bald' ? 'ring' : old && (L.hair === 'bun' || fem) ? 'curls' : fem ? (L.hair === 'long' || L.hair === 'short' ? 'bob' : 'ponytail') : young ? 'messy' : 'part';
  const o = { build: old ? 'old' : young ? 'teen' : fem ? 'woman' : ex.has('stout') ? 'stout' : 'avg', skin: L.skin || 'light', hair, hairColor: L.hair === 'bald' ? '#a8a8a8' : hc,
    chin: fem ? 'pointy' : ex.has('stout') ? 'double' : 'square', nose: fem ? 'small' : 'bulb',
    top: { kind: ex.has('tie') ? 'suit' : ex.has('bowtie') ? 'vest' : fem ? 'tshirt' : 'shirt', color: ex.has('tie') ? '#2a2a3a' : col, sleeve: 'long' }, pants: '#3a4258', shoes: '#2a2228' };
  if (fem) { o.skirt = shadeHexS(col, 0.6); o.lipstick = '#c8405a'; }
  if (ex.has('glasses')) o.glasses = '#2a2a2a'; if (ex.has('moustache')) o.moustache = hc; if (ex.has('beard')) o.stubble = true;
  if (ex.has('bowtie')) o.bowtie = '#a82a3a'; if (ex.has('tie')) o.tie = '#8a1a2a'; if (ex.has('apron')) o.apron = '#ffffff'; if (ex.has('cap') && !fem) { o.cap = '#26346a'; o.hair = 'cap'; }
  return o;
}
function shadeHexS(c, k) { return '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''); }
const FACE = (p, s) => [p[0], p[1] + 1.73 * s, p[2]];
const posOf = (k, slot) => at(k)(...SLOT[slot]);
const homeOf = (k, c) => (c.keys ? at(k)(c.keys[0][1], 0, c.keys[0][2]) : posOf(k, c.slot));

// ---------- cameras ----------
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']/g, '');
const midWord = (l) => { const w = (l.text || '').split(/\s+/).map(norm).filter(Boolean); return w[Math.floor(w.length / 2)] || w[0]; };
const firstWord = (l) => norm((l.text || '').split(/\s+/)[0] || '');
const CAMS = {}, FOCUS = {}, FLY = {}, CLOSE = {};
PL.forEach((l, i) => {
  const id = IDS[i], k = l.place, xs = PLAN.silent ? l.chars.flatMap((c) => (c.keys || []).map((q) => q[1]).filter((x) => Math.abs(x) < 2.5)) : l.chars.map((c) => (c.keys ? c.keys[0][1] : SLOT[c.slot][0])), cx = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
  const side = (i % 2 ? -1 : 1);
  const wide = OUTDOOR.has(k) ? { pos: at(k)(cx * 0.4 + side * 1.4, 1.9, 5.4), look: at(k)(cx * 0.6, 1.25, -1.6), fov: 54 } : { pos: at(k)(side * 1.9, 2.1, 3.2), look: at(k)(cx * 0.5, 1.15, -1.8), fov: 62 };   // indoors the camera stays inside the room
  const medium = PLAN.silent ? { pos: at(k)(cx * 0.6 + side * 0.3, 1.5, OUTDOOR.has(k) ? 3.2 : 3.0), look: at(k)(cx * 0.8, 1.2, -1.4), fov: 56 }   // silent: a little wider, so the whole action stays in frame
    : PLAN.dialogue ? { pos: at(k)(cx * 0.8 + side * 0.3, 1.45, OUTDOOR.has(k) ? 2.5 : 2.3), look: at(k)(cx, 1.3, -1.4), fov: 50 }   // sitcom framing: knees up
    : { pos: at(k)(cx * 0.7 + side * 0.4, 1.5, OUTDOOR.has(k) ? 3.4 : 3.2), look: at(k)(cx, 1.22, -1.4), fov: 48 };
  const base = l.cam === 'wide' ? wide : medium;
  const ks = [base];
  if (l.cam === 'push' || l.cam === 'wide') { const w = l.pop ? l.pop.word : midWord(l), tgt = at(k)(cx, 1.35, -1.45); ks.push({ pos: lerp3(base.pos, tgt, 0.22), look: tgt, fov: base.fov - 4, at: w }); }
  CAMS[id] = ks; FOCUS[id] = base.look;
  if (i > 0 && PL[i - 1].place !== k && !PLAN.dialogue && !PLAN.silent) FLY[id] = { through: at(PL[i - 1].place)(0, 1.5, -3.2), whiteout: 1 };
  const cl = [];
  if (l.cam === 'close' && l.focus) { const c = l.chars.find((x) => x.name === l.focus); if (c) cl.push([l.pop ? l.pop.word : firstWord(l), null, homeOf(k, c), CAST[c.name].fs ?? CAST[c.name].s, side * 0.2]); }
  else if (l.twist && l.pop && l.chars.length) { const c = l.chars.find((x) => x.name !== l.speaker) || l.chars[0]; cl.push([l.pop.word, null, posOf(k, c.slot), CAST[c.name].fs ?? CAST[c.name].s, side * 0.25]); }   // the twist lands on a reaction
  CLOSE[id] = cl;
});
const room = (L) => ({ ...L, fogNear: 10, fogFar: 50 });
const LIGHTS = {
  roomDay: room({ ...MOODS.sunClouds, hemi: 1.05, sky: '#d8e8f8', ground: '#8a6a50', gain: '#ffffff', lift: '#000000', vig: 0.22, sat: 1.14 }),
  roomNight: room({ ...MOODS.moonNight, hemi: 0.75, sky: '#8a9ad0', ground: '#3a2a22', gain: '#fff2e2', lift: '#06040a', vig: 0.38, sat: 1.12 }),
  outDay: { ...MOODS.sunClouds, fogNear: 30, fogFar: 160, clouds: 0.5, sat: 1.16, vig: 0.2 },
  outNight: { ...MOODS.moonNight, fogNear: 18, fogFar: 110, hemi: 0.85, sat: 1.12, vig: 0.36, clouds: 0.3 },
};
const lightOf = (l) => (OUTDOOR.has(l.place) ? (l.light === 'night' || l.place === 'street_night' ? 'outNight' : 'outDay') : (l.light === 'night' ? 'roomNight' : 'roomDay'));
const K = makeStory({ ids: IDS, cams: CAMS, lights: LIGHTS, fly: FLY, light: (S) => lightOf(PL[IDS.indexOf(S.id)]),
  kicks: IDS.filter((_, i) => PL[i].twist), focus: (S) => FOCUS[S.id], shadowAt: (S) => FOCUS[S.id] });
export const { FPS, TOTAL, DECK, SHOTS, shotAt, lightFor } = K;
export { LIGHTS };
const vert = (c, S) => ({ ...c, look: lerp3(c.look, FOCUS[S.id], 0.4), fov: Math.min(76, c.fov * 1.15) });
const closeAt = (f, S) => {
  for (const [w0, w1, p, sc, side] of CLOSE[S.id] || []) {
    const a = K.wordF(S, w0), b = w1 ? K.wordF(S, w1) : S.b + 1; if (f < a || f >= b || a === b) continue;
    const fp = FACE(p, sc), base = CAMS[S.id][0].pos; let dx = base[0] - fp[0], dz = base[2] - fp[2]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    const c = Math.cos(side), sn = Math.sin(side), rx = dx * c - dz * sn, rz = dx * sn + dz * c, d = (PLAN.dialogue ? 3.5 : 2.7) * sc * (1 - 0.1 * smooth(ramp(f, a, Math.max(a + 1, b))));
    return { pos: [fp[0] + rx * d, fp[1] + 0.04 * sc, fp[2] + rz * d], look: [fp[0], fp[1] - 0.06 * sc, fp[2]], fov: 30, roll: 0, flash: 0, shadowAt: fp, close: true };
  }
  return null;
};
export const camAt = (f) => { const S = shotAt(f); return closeAt(f, S) || vert(K.camAt(f), S); };
export const dofAt = (f) => { const c = camAt(f); if (c.close) return { focus: Math.hypot(...c.pos.map((v, i) => v - c.look[i])), cinf: 6 }; return K.dofAt(f); };

// ---------- shared helpers ----------
const cv = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const board = (bg, lines, fg = '#ffffff', accent = '#ffd23f') => (g, w, h) => {      // a giant billboard
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, bg[0]); gr.addColorStop(1, bg[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach(([t, s, c], i) => { g.font = `900 ${s * h}px Arial Black, Arial`; g.lineWidth = s * h * 0.12; g.strokeStyle = '#141020';
    const y = h * (0.3 + i * 0.36); g.strokeText(t, w / 2, y); g.fillStyle = c || (i ? accent : fg); g.fillText(t, w / 2, y); });
  g.strokeStyle = '#141020'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); };
const sign = (txt, bg = '#f4f4f0', fg = '#1a1a1a') => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${h * 0.5 | 0}px Arial Black, Arial`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); };
const tube = (ctx, a, b, r, mat, parent) => { const { THREE } = ctx; const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), mat); m.position.copy(A.clone().add(Bv).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = true; parent.add(m); return m; };

function roomShell(ctx, G, { w = 8, d = 8, h = 3.4, wall, floor, ceil, win = null }) {
  const { add, tbox } = ctx;
  add(tbox(w, 0.1, d, 1), floor, 0, -0.05, 0, G, { cast: false }); add(tbox(w, 0.1, d, 1), ceil, 0, h + 0.05, 0, G, { cast: false });
  add(tbox(0.12, h, d, 1), wall, -w / 2, h / 2, 0, G); add(tbox(0.12, h, d, 1), wall, w / 2, h / 2, 0, G); add(tbox(w, h, 0.12, 1), wall, 0, h / 2, d / 2, G);
  const { box, toon } = ctx, trim = matOf(ctx, 'trim', () => toon({ color: '#f6f0e4' }));
  add(box(w, 0.16, 0.05), trim, 0, 0.08, -d / 2 + 0.08, G, { cast: false }); add(box(w, 0.12, 0.08), trim, 0, h - 0.06, -d / 2 + 0.08, G, { cast: false });
  for (const s of [-1, 1]) { add(box(0.05, 0.16, d), trim, s * (w / 2 - 0.08), 0.08, 0, G, { cast: false }); add(box(0.08, 0.12, d), trim, s * (w / 2 - 0.08), h - 0.06, 0, G, { cast: false }); }
  if (!win) { add(tbox(w, h, 0.12, 1), wall, 0, h / 2, -d / 2, G); return; }
  const [x0, x1, y0, y1] = win;
  add(tbox(w, y0, 0.12, 1), wall, 0, y0 / 2, -d / 2, G); add(tbox(w, h - y1, 0.12, 1), wall, 0, (h + y1) / 2, -d / 2, G);
  add(tbox(x0 + w / 2, y1 - y0, 0.12, 1), wall, (x0 - w / 2) / 2, (y0 + y1) / 2, -d / 2, G); add(tbox(w / 2 - x1, y1 - y0, 0.12, 1), wall, (x1 + w / 2) / 2, (y0 + y1) / 2, -d / 2, G);
  const fr = matOf(ctx, 'wframe', () => toon({ color: '#fbf8f0' }));             // window frame, cross bars and sill
  add(box(x1 - x0 + 0.16, 0.08, 0.1), fr, (x0 + x1) / 2, y1 + 0.04, -d / 2 + 0.06, G); add(box(x1 - x0 + 0.3, 0.07, 0.24), fr, (x0 + x1) / 2, y0 - 0.02, -d / 2 + 0.12, G);
  for (const x of [x0 - 0.04, x1 + 0.04, (x0 + x1) / 2]) add(box(0.07, y1 - y0, 0.08), fr, x, (y0 + y1) / 2, -d / 2 + 0.04, G, { cast: false });
  add(box(x1 - x0, 0.05, 0.06), fr, (x0 + x1) / 2, (y0 + y1) / 2, -d / 2 + 0.04, G, { cast: false });
}
// wallpaper: soft stripes or a small diamond print, so walls never read as flat paint
const paper = (ctx, base, kind = 'stripe', rx = 5) => matOf(ctx, 'paper' + base + kind, () => ctx.texM(cv(256, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  if (kind === 'stripe') { g.fillStyle = 'rgba(255,255,255,0.18)'; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 22, h); g.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 32; x < w; x += 64) g.fillRect(x, 0, 4, h); }
  else if (kind === 'diamond') { g.fillStyle = 'rgba(255,255,255,0.22)'; for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 * 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 8, y); g.lineTo(x, y + 10); g.lineTo(x - 8, y); g.fill(); } }
  else if (kind === 'tile') { g.strokeStyle = 'rgba(80,80,90,0.35)'; g.lineWidth = 3; for (let k = 0; k <= w; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, h); g.moveTo(0, k); g.lineTo(w, k); g.stroke(); } }
  else if (kind === 'damask') { g.fillStyle = 'rgba(255,220,160,0.16)'; for (let y = 0; y < h; y += 128) for (let x = (y / 128) % 2 * 64; x < w; x += 128) { g.beginPath(); g.ellipse(x, y + 40, 18, 34, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); } }
}), rx, 1.6, '#ffffff'));

// ---------- furniture and props (all low-poly toon, sized in metres) ----------
function lamp(ctx, G, x, y, z, { floor = false, shade = '#f4e2b8', on = true } = {}) { const { THREE, add, toon } = ctx;
  if (floor) add(new THREE.CylinderGeometry(0.025, 0.025, 1.5, 8), toon({ color: '#3a3a40' }), x, 0.75, z, G); else add(new THREE.CylinderGeometry(0.06, 0.12, 0.34, 12), toon({ color: '#c8a46a' }), x, y + 0.17, z, G);
  const top = floor ? 1.5 : y + 0.34; add(new THREE.CylinderGeometry(0.18, 0.3, 0.32, 16, 1, true), on ? new THREE.MeshBasicMaterial({ color: shade, side: THREE.DoubleSide }) : toon({ color: shade, side: THREE.DoubleSide }), x, top + 0.12, z, G, { cast: false });
  if (on) { const l = new THREE.PointLight('#ffd8a0', 1.2, 4, 1.6); l.position.set(x, top + 0.05, z); G.add(l); } }
function plant(ctx, G, x, z, s = 1) { const { THREE, add, toon } = ctx; add(new THREE.CylinderGeometry(0.2 * s, 0.15 * s, 0.4 * s, 12), toon({ color: '#c8643a' }), x, 0.2 * s, z, G);
  const leaf = matOf(ctx, 'leaf', () => toon({ color: '#3a8a4a' })); for (let k = 0; k < 7; k++) { const m = add(new THREE.ConeGeometry(0.07 * s, 0.7 * s, 6), leaf, x + Math.cos(k * 0.9) * 0.12 * s, 0.68 * s, z + Math.sin(k * 0.9) * 0.12 * s, G); m.rotation.set(Math.sin(k * 0.9) * 0.5, 0, -Math.cos(k * 0.9) * 0.5); } }
function rug(ctx, G, x, z, w, d, col, edge) { const { THREE, add } = ctx; const m = add(new THREE.PlaneGeometry(w, d), ctx.texM(cv(256, 160, (g, cw, ch) => { g.fillStyle = edge; g.fillRect(0, 0, cw, ch); g.fillStyle = col; g.fillRect(14, 14, cw - 28, ch - 28);
  g.strokeStyle = edge; g.lineWidth = 6; g.strokeRect(34, 34, cw - 68, ch - 68); g.beginPath(); g.ellipse(cw / 2, ch / 2, 40, 22, 0, 0, 7); g.stroke(); }), 1, 1), x, 0.012, z, G, { cast: false }); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; }
function curtains(ctx, G, x0, x1, y1, z, col) { const { box, add, toon } = ctx; const m = toon({ color: col }); for (const [x, s] of [[x0, -1], [x1, 1]]) { for (let k = 0; k < 4; k++) add(box(0.13, y1 + 0.1, 0.08), m, x + s * (0.05 + k * 0.11), (y1 + 0.1) / 2 + 0.02, z + 0.12 + (k % 2) * 0.04, G); }
  add(ctx.box(x1 - x0 + 1.3, 0.05, 0.05), toon({ color: '#6a4a2a' }), (x0 + x1) / 2, y1 + 0.18, z + 0.14, G); }
function armchair(ctx, G, x, z, col, ry = 0) { const { THREE, add, box, toon } = ctx, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g); const m = toon({ color: col }), d = toon({ color: shadeHex(col, 0.8) });
  add(box(1.0, 0.42, 0.9), m, 0, 0.3, 0, g); add(box(1.0, 0.9, 0.22), m, 0, 0.75, -0.38, g); for (const s of [-1, 1]) add(box(0.2, 0.62, 0.9), d, s * 0.5, 0.4, 0, g); add(box(0.62, 0.12, 0.62), toon({ color: shadeHex(col, 1.15) }), 0, 0.56, 0.04, g);
  for (const s of [-1, 1]) for (const t of [-1, 1]) add(box(0.06, 0.12, 0.06), toon({ color: '#4a3020' }), s * 0.42, 0.06, t * 0.36, g); return g; }
function doorway(ctx, G, x, z, ry, col = '#f6f0e4') { const { THREE, add, box, toon } = ctx, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g);
  add(box(1.0, 2.1, 0.06), toon({ color: '#a87848' }), 0, 1.05, 0, g); for (const s of [-1, 1]) add(box(0.1, 2.2, 0.1), toon({ color: col }), s * 0.55, 1.1, 0.03, g); add(box(1.2, 0.1, 0.1), toon({ color: col }), 0, 2.2, 0.03, g);
  add(new THREE.SphereGeometry(0.045, 10, 8), toon({ color: '#d8b850' }), 0.36, 1.0, 0.06, g); for (const y of [0.55, 1.5]) add(box(0.7, 0.6, 0.02), toon({ color: '#9a6a3a' }), 0, y, 0.035, g, { cast: false }); }
function chair(ctx, G, x, z, ry = 0, col = '#8a5a30') { const { THREE, add, box, toon } = ctx, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g); const m = toon({ color: col });
  add(box(0.45, 0.05, 0.45), m, 0, 0.46, 0, g); add(box(0.45, 0.5, 0.05), m, 0, 0.72, -0.2, g); for (const s of [-1, 1]) for (const t of [-1, 1]) add(box(0.04, 0.46, 0.04), m, s * 0.19, 0.23, t * 0.19, g); }
const shadeHex = (c, k) => '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(c.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
function foodTray(ctx, G, x, y, z, col) { const { THREE, add, box, toon } = ctx; add(box(0.55, 0.06, 0.38), toon({ color: '#c8ccd4' }), x, y, z, G);
  for (let k = 0; k < 6; k++) add(new THREE.SphereGeometry(0.07, 8, 6), toon({ color: col }), x - 0.18 + (k % 3) * 0.18, y + 0.06, z - 0.08 + Math.floor(k / 3) * 0.16, G, { cast: false }); }
const MATS = new Map();
const matOf = (ctx, key, mk) => { if (!MATS.has(key)) MATS.set(key, mk()); return MATS.get(key); };

function vehicle(ctx, parent, { kind = 'taxi', color = '#f2c21a', num = '7G12' } = {}) {
  const { THREE, add, box, toon } = ctx, g = new THREE.Group(); parent.add(g); const nc = { cast: false };
  const body = toon({ color: kind === 'police' ? '#f4f4f6' : color }), glass = matOf(ctx, 'vglass', () => toon({ color: '#24344a' })), black = matOf(ctx, 'vblack', () => toon({ color: '#141418' }));
  const chrome = matOf(ctx, 'vchrome', () => toon({ color: '#c8ccd4' })), headM = matOf(ctx, 'vhead', () => new THREE.MeshBasicMaterial({ color: '#fff6d8' })), tailM = matOf(ctx, 'vtail', () => new THREE.MeshBasicMaterial({ color: '#ff2a2a' }));
  if (kind === 'truck') {
    add(box(4.2, 2.6, 2.3), toon({ color: '#f2f2ee' }), -0.9, 1.75, 0, g); add(box(1.8, 1.9, 2.2), toon({ color: color }), 2.1, 1.35, 0, g); add(box(0.9, 0.8, 2.22), glass, 2.55, 1.85, 0, g);
    const side = SETS.canvasPlane(ctx, 4.0, 2.2, 512, g, { lit: true }); side.draw('t', board(['#ff7a1a', '#c81e3a'], [['QUICKBOX', 0.24], ['DELIVERY', 0.14]])); side.mesh.position.set(-0.9, 1.8, 1.16);
    const side2 = SETS.canvasPlane(ctx, 4.0, 2.2, 512, g, { lit: true }); side2.draw('t', board(['#ff7a1a', '#c81e3a'], [['QUICKBOX', 0.24], ['DELIVERY', 0.14]])); side2.mesh.position.set(-0.9, 1.8, -1.16); side2.mesh.rotation.y = Math.PI;
    for (const s of [-1, 1]) for (const x of [-2.2, 2.1]) { const w = add(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 18), black, x, 0.48, s * 1.0, g); w.rotation.x = Math.PI / 2; const r = add(new THREE.CylinderGeometry(0.26, 0.26, 0.36, 12), chrome, x, 0.48, s * 1.0, g, nc); r.rotation.x = Math.PI / 2; }
    add(box(0.06, 0.2, 0.4), headM, 3.01, 0.9, 0.75, g, nc); add(box(0.06, 0.2, 0.4), headM, 3.01, 0.9, -0.75, g, nc);
    return { g };
  }
  const prof = new THREE.Shape([[2.3, 0.32], [2.36, 0.72], [2.2, 0.86], [1.15, 0.98], [-1.75, 1.0], [-2.25, 0.92], [-2.36, 0.62], [-2.3, 0.32]].map(([x, y]) => new THREE.Vector2(x, y)));
  const ex = (shape, w, bev) => { const geo = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 4 }); geo.translate(0, 0, -w / 2); return geo; };
  add(ex(prof, 1.62, 0.09), body, 0, 0, 0, g);
  const cab = new THREE.Shape([[0.95, 0.96], [0.25, 1.42], [-1.0, 1.46], [-1.65, 1.0]].map(([x, y]) => new THREE.Vector2(x, y)));
  add(ex(cab, 1.46, 0.06), glass, 0, 0, 0, g);
  const roofS = new THREE.Shape([[0.32, 1.38], [0.22, 1.47], [-0.98, 1.5], [-1.05, 1.41]].map(([x, y]) => new THREE.Vector2(x, y))); add(ex(roofS, 1.5, 0.04), body, 0, 0, 0, g);
  for (const x of [-0.35]) add(box(0.12, 0.46, 1.5), body, x, 1.2, 0, g, nc);                       // B pillar
  for (const s of [-1, 1]) for (const x of [-1.45, 1.45]) { const w = add(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 20), black, x, 0.36, s * 0.8, g); w.rotation.x = Math.PI / 2;
    const r = add(new THREE.CylinderGeometry(0.22, 0.22, 0.28, 14), chrome, x, 0.36, s * 0.8, g, nc); r.rotation.x = Math.PI / 2;
    add(new THREE.TorusGeometry(0.42, 0.06, 6, 16, Math.PI), black, x, 0.36, s * 0.9, g, nc); }
  for (const s of [-1, 1]) { add(box(0.05, 0.16, 0.38), headM, 2.42, 0.68, s * 0.58, g, nc); add(box(0.05, 0.14, 0.34), tailM, -2.42, 0.74, s * 0.6, g, nc); add(box(0.25, 0.06, 0.12), black, 1.0, 0.95, s * 0.9, g, nc); }
  add(box(0.1, 0.18, 1.5), chrome, 2.43, 0.42, 0, g, nc); add(box(0.1, 0.18, 1.5), chrome, -2.43, 0.42, 0, g, nc);
  add(box(0.06, 0.2, 0.9), black, 2.41, 0.6, 0, g, nc);                                                // grille
  if (kind === 'taxi') {
    const chk = matOf(ctx, 'checker', () => ctx.texM(cv(256, 32, (c, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#141414' : '#f4f4f4'; c.fillRect(i * 16, j * 16, 16, 16); } }), 1, 1));
    for (const s of [-1, 1]) { const st = add(box(3.0, 0.14, 0.02), chk, -0.2, 0.74, s * 0.9, g, nc); st.material = chk;
      const d = SETS.canvasPlane(ctx, 0.9, 0.3, 256, g, { lit: true }); d.draw('n', (c, w, h) => { c.fillStyle = '#f2c21a'; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.font = '900 64px Arial Black, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(num, w / 2, h / 2 + 3); });
      d.mesh.position.set(-0.85, 0.55, s * 0.905); if (s < 0) d.mesh.rotation.y = Math.PI; }
    add(box(0.75, 0.24, 0.28), matOf(ctx, 'taxisign', () => new THREE.MeshBasicMaterial({ color: '#fff8e0' })), -0.4, 1.62, 0, g, nc);
    const ts = SETS.canvasPlane(ctx, 0.72, 0.2, 256, g); ts.draw('t', (c, w, h) => { c.fillStyle = '#fff8e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.font = '900 52px Arial Black, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAXI', w / 2, h / 2 + 3); });
    ts.mesh.position.set(-0.4, 1.62, 0.145); const ts2 = ts.mesh.clone(); ts2.position.z = -0.145; ts2.rotation.y = Math.PI; g.add(ts2);
  }
  if (kind === 'police') {
    for (const s of [-1, 1]) { add(box(3.6, 0.22, 0.02), matOf(ctx, 'pblue', () => toon({ color: '#1e3a8a' })), 0, 0.72, s * 0.9, g, nc);
      const d = SETS.canvasPlane(ctx, 1.4, 0.3, 256, g, { lit: true }); d.draw('p', (c, w, h) => { c.fillStyle = '#f4f4f6'; c.fillRect(0, 0, w, h); c.fillStyle = '#1e3a8a'; c.font = '900 50px Arial Black, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('POLICE', w / 2, h / 2 + 3); });
      d.mesh.position.set(-0.6, 0.98 - 0.05, s * 0.9); if (s < 0) d.mesh.rotation.y = Math.PI; }
    add(box(0.3, 0.14, 1.2), black, -0.4, 1.56, 0, g, nc); add(box(0.28, 0.14, 0.5), matOf(ctx, 'pr', () => new THREE.MeshBasicMaterial({ color: '#ff2a2a' })), -0.4, 1.62, -0.32, g, nc);
    add(box(0.28, 0.14, 0.5), matOf(ctx, 'pb', () => new THREE.MeshBasicMaterial({ color: '#2a5aff' })), -0.4, 1.62, 0.32, g, nc);
  }
  return { g };
}
function txt(g, s, x, y, size, col) { g.font = `900 ${size}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * 0.14; g.strokeStyle = '#141020'; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

const viewTex = {};
const outsideView = (night) => viewTex[night ? 'n' : 'd'] || (viewTex[night ? 'n' : 'd'] = cv(1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); if (night) { gr.addColorStop(0, '#141c3c'); gr.addColorStop(1, '#3a4a7a'); } else { gr.addColorStop(0, '#8ac0f0'); gr.addColorStop(1, '#dcecf8'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const x = i * 120 - 20, bw = 100, bh = 150 + rnd(i) * 120; g.fillStyle = night ? '#24284a' : ['#c8a890', '#a8b4c4', '#d8b8a0'][i % 3]; g.fillRect(x, h - bh, bw, bh);
    g.fillStyle = night ? '#3a2a3a' : '#9a5a4a'; g.beginPath(); g.moveTo(x - 8, h - bh + 4); g.lineTo(x + bw / 2, h - bh - 40); g.lineTo(x + bw + 8, h - bh + 4); g.fill();
    g.fillStyle = night ? '#ffd27a' : '#5a6a80'; for (const wx of [18, 62]) g.fillRect(x + wx, h - bh + 40, 22, 30); }
  g.fillStyle = night ? '#2a3a2a' : '#6aa04a'; g.fillRect(0, h - 40, w, 40); }));
function windowView(ctx, G, x, y, z, w, h, night) { const v = SETS.canvasPlane(ctx, w * 1.6, h * 1.6, 1024, G); v.draw(night ? 'n' : 'd', (g, cw, ch) => g.drawImage(outsideView(night), 0, 0, cw, ch)); v.mesh.position.set(x, y, z - 0.6); return v; }
function frames(ctx, G, n, x0, y, z, seed) { for (let i = 0; i < n; i++) { const p = SETS.canvasPlane(ctx, 0.5, 0.4, 128, G, { lit: true }); p.mesh.position.set(x0 + i * 0.7, y + (i % 2) * 0.2, z);
  p.draw('f' + seed + i, (g, w, h) => { g.fillStyle = '#7a5a3a'; g.fillRect(0, 0, w, h); g.fillStyle = ['#a8d0f0', '#f0d0a8', '#c8e8b8'][i % 3]; g.fillRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#f2c9a6'; for (let k = 0; k < 2; k++) { g.beginPath(); g.arc(w * (0.35 + k * 0.3), h * 0.5, 14, 0, 7); g.fill(); } }); } }
function bench(ctx, G, x, z, ry = 0) { const { THREE, add, box, toon } = ctx, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g);
  const wood = toon({ color: '#8a5a30' }), iron = toon({ color: '#2a2a2e' });
  for (let i = 0; i < 3; i++) add(box(1.8, 0.05, 0.12), wood, 0, 0.45, -0.15 + i * 0.15, g); for (let i = 0; i < 2; i++) add(box(1.8, 0.12, 0.04), wood, 0, 0.65 + i * 0.18, -0.25, g);
  for (const s of [-1, 1]) { add(box(0.06, 0.45, 0.5), iron, s * 0.8, 0.22, -0.05, g); add(box(0.06, 0.5, 0.06), iron, s * 0.8, 0.7, -0.27, g); } }
function table(ctx, G, x, z, r = 0.6, h = 0.78, col = '#a8784a', cloth = null) { const { THREE, add, toon } = ctx; add(new THREE.CylinderGeometry(r, r, 0.06, 24), toon({ color: col }), x, h, z, G);
  if (cloth) add(new THREE.CylinderGeometry(r + 0.04, r + 0.1, 0.4, 24, 1, true), toon({ color: cloth, side: THREE.DoubleSide }), x, h - 0.18, z, G);
  add(new THREE.CylinderGeometry(0.06, 0.08, h, 10), toon({ color: '#5a3a20' }), x, h / 2, z, G); }
function desk(ctx, G, x, z, col = '#6a4a2a', w = 1.6) { const { add, box, toon } = ctx; add(box(w, 0.08, 0.8), toon({ color: col }), x, 0.76, z, G); for (const s of [-1, 1]) add(box(0.06, 0.74, 0.74), toon({ color: col }), x + s * (w / 2 - 0.05), 0.37, z, G); }
function shelves(ctx, G, x, z, w, rows, seed) { const { add, box, toon } = ctx, wood = toon({ color: '#7a5236' });
  for (let r = 0; r < rows; r++) { add(box(w, 0.05, 0.4), wood, x, 0.5 + r * 0.5, z, G);
    for (let i = 0; i < Math.floor(w / 0.22); i++) add(box(0.16, 0.24 + rnd(seed + i + r * 9) * 0.12, 0.22), toon({ color: ['#e8436a', '#3a8ae8', '#ffd23f', '#3ac88a', '#a85ae8', '#ff8a3a', '#f4f4f0'][(i + r * 3 + seed) % 7] }), x - w / 2 + 0.15 + i * 0.22, 0.65 + r * 0.5, z, G); }
  for (const s of [-1, 1]) add(box(0.05, rows * 0.5 + 0.2, 0.42), wood, x + s * w / 2, (rows * 0.5 + 0.2) / 2 + 0.25, z, G); }

// one builder per place; each draws in a group at the place's origin. Characters stand at x -1.3..1.3, z -1.25..-1.6.
const BUILD = {
  street: (ctx, G, night) => {
    const { THREE, add, box, tbox, texM, toon, P } = ctx;
    add(tbox(80, 0.1, 40, 1), texM(P.stone(95, 30, 8, 60), 16, 8, '#b8b2a4'), 0, -0.05, -10, G, { cast: false });
    add(tbox(80, 0.1, 6, 1), texM(P.stone(94, 30, 6, 30, 64, 64), 16, 2, '#6a6e76'), 0, 0.0, 3.4, G, { cast: false });
    for (let x = -36; x < 36; x += 3) add(box(1.4, 0.012, 0.12), new THREE.MeshBasicMaterial({ color: '#f2eed8' }), x, 0.06, 3.4, G, { cast: false });
    add(box(80, 0.18, 0.18), toon({ color: '#c8c4bc' }), 0, 0.09, 0.35, G);
    const walls = ['brick', 'plaster', 'stone', 'plasterB', 'stoneB'];
    [-16, -8, 0, 8, 16].forEach((x, i) => SETS.cottage(ctx, G, { x, z: -6.2, w: 7.2, h: 4.2, d: 5, wall: walls[i % 5], roof: i % 2 ? 'slate' : 'tile', door: ['#2a3a5a', '#5a2a2a', '#2a4a3a', '#6a4a1a', '#3a2a4a'][i], seed: 50 + i, ry: Math.PI, lit: night ? [0, 1] : [] }));
    for (const x of [-5, 5]) { const lg = new THREE.Group(); G.add(lg); SETS.streetLamp(ctx, lg, x, -2.6, { h: 3.4, on: night }); }
    SETS.tree(ctx, G, -3.6, -3.2, 1.0); bench(ctx, G, 3.4, -3.0, 0);
    const car = SETS.car(ctx, G, { color: '#3a6aa8' }); car.g.position.set(-5.5, 0, 2.1);
  },
  park: (ctx, G, night) => {
    const { THREE, add, tbox, texM, toon, P, box } = ctx;
    add(tbox(80, 0.1, 60, 1), texM(P.stone(95, 100, 30, 40), 16, 12, '#7ab05a'), 0, -0.05, -10, G, { cast: false });
    add(tbox(3, 0.02, 30, 1), toon({ color: '#d8c8a0' }), 0, 0.01, -4, G, { cast: false });
    for (const [x, z, s] of [[-4, -5, 1.2], [4.5, -6, 1.3], [-7, -9, 1.1], [7.5, -10, 1.0], [-1.5, -11, 1.4]]) SETS.tree(ctx, G, x, z, s);
    bench(ctx, G, 0, -2.9, 0);
    add(new THREE.CylinderGeometry(1.4, 1.6, 0.5, 24), toon({ color: '#c8c4bc' }), -4.2, 0.25, -2.4, G); add(new THREE.CylinderGeometry(1.25, 1.25, 0.04, 24), new THREE.MeshBasicMaterial({ color: '#7ac0e8' }), -4.2, 0.48, -2.4, G, { cast: false });
    add(new THREE.CylinderGeometry(0.2, 0.3, 1.4, 12), toon({ color: '#c8c4bc' }), -4.2, 1.0, -2.4, G);
    for (const x of [-6, 6]) { const lg = new THREE.Group(); G.add(lg); SETS.streetLamp(ctx, lg, x, -2.2, { h: 3.4, on: night }); }
    for (let i = 0; i < 14; i++) add(box(0.06, 0.8, 0.06), toon({ color: '#2a2a2e' }), -8 + i * 1.2, 0.4, -4.4, G);
  },
  graveyard: (ctx, G, night) => {
    const { THREE, add, tbox, texM, toon, P, box } = ctx, stone = toon({ color: '#a8a8ae' }), stone2 = toon({ color: '#8a8a92' });
    add(tbox(80, 0.1, 60, 1), texM(P.stone(95, 100, 30, 40), 16, 12, '#6a9a4a'), 0, -0.05, -10, G, { cast: false });
    const path = add(new THREE.PlaneGeometry(1.6, 30), toon({ color: '#c8b48a' }), 3.4, 0.01, -8, G, { cast: false }); path.rotation.x = -Math.PI / 2;
    // the open grave behind the cast, with its dirt pile, shovel and coffin
    add(box(1.1, 0.06, 2.2), toon({ color: '#1a120c' }), -0.2, 0.02, -3.2, G, { cast: false });
    add(new THREE.SphereGeometry(0.9, 14, 10, 0, 6.3, 0, 1.4), toon({ color: '#6a4a2a' }), 1.4, -0.35, -3.3, G);
    const sh = new THREE.Group(); sh.position.set(1.1, 0, -2.7); sh.rotation.z = 0.35; G.add(sh); add(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 8), toon({ color: '#8a5a30' }), 0, 0.9, 0, sh); add(box(0.24, 0.32, 0.03), toon({ color: '#9aa0a8' }), 0, 0.2, 0, sh);
    const cof = new THREE.Group(); cof.position.set(-1.7, 0, -3.1); cof.rotation.y = 0.3; G.add(cof);
    add(box(0.7, 0.42, 1.9), toon({ color: '#7a3a1e' }), 0, 0.21, 0, cof); add(box(0.74, 0.08, 1.94), toon({ color: '#5a2a14' }), 0, 0.46, 0, cof);
    for (const z of [-0.6, 0.6]) add(box(0.78, 0.05, 0.08), toon({ color: '#d8b850' }), 0, 0.3, z, cof);
    // headstones of mixed shapes, crosses and a little mausoleum
    for (let i = 0; i < 14; i++) { const x = -7 + (i % 7) * 2.3 + (i > 6 ? 1.1 : 0), z = -5.2 - Math.floor(i / 7) * 2.6; const kind = i % 4, m = i % 3 ? stone : stone2, tilt = (rnd(i) - 0.5) * 0.18;
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.z = tilt; G.add(g);
      if (kind === 0 || kind === 2) { add(box(0.8, 0.9, 0.18), m, 0, 0.45, 0, g); add(new THREE.CylinderGeometry(0.4, 0.4, 0.18, 16, 1, false, 0, Math.PI), m, 0, 0.9, 0, g).rotation.set(Math.PI / 2, 0, Math.PI / 2);
        const t = SETS.canvasPlane(ctx, 0.56, 0.28, 128, g, { lit: true }); t.draw('r' + (i % 4), (gg, w, h) => { gg.fillStyle = '#a8a8ae'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#3a3a3a'; gg.font = '900 52px Georgia'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText(['R.I.P.', 'BYE', 'OOPS', 'LATER'][i % 4], w / 2, h / 2); }); t.mesh.position.set(0, 0.62, 0.1); }
      else if (kind === 1) { add(box(0.14, 1.2, 0.14), m, 0, 0.6, 0, g); add(box(0.6, 0.14, 0.14), m, 0, 0.88, 0, g); }
      else { add(box(0.5, 1.4, 0.5), m, 0, 0.7, 0, g); add(new THREE.ConeGeometry(0.36, 0.5, 4), m, 0, 1.65, 0, g).rotation.y = Math.PI / 4; }
      add(box(0.9, 0.06, 1.4), toon({ color: '#5a8a3e' }), 0, 0.03, 0.8, g, { cast: false }); }
    const mz = new THREE.Group(); mz.position.set(-6, 0, -12); G.add(mz); add(box(3, 2.6, 2.4), stone2, 0, 1.3, 0, mz); add(new THREE.ConeGeometry(2.3, 1.1, 4), stone, 0, 3.15, 0, mz).rotation.y = Math.PI / 4;
    for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.15, 0.15, 2.4, 10), stone, s * 0.9, 1.2, 1.25, mz); add(box(1.0, 1.8, 0.05), toon({ color: '#2a2a30' }), 0, 0.9, 1.21, mz);
    SETS.tree(ctx, G, 5, -6, 1.5); SETS.tree(ctx, G, -6.5, -7.5, 1.3); SETS.tree(ctx, G, 7.5, -11, 1.2);
    for (const [x, z] of [[-4.6, -3.6], [4.8, -3.4], [6.2, -5.4]]) add(new THREE.SphereGeometry(0.55, 10, 8), toon({ color: '#3a7a3a' }), x, 0.35, z, G);
    for (let i = 0; i < 22; i++) { add(box(0.05, 1.4, 0.05), toon({ color: '#1e1e22' }), -12 + i * 1.1, 0.7, -15, G); add(new THREE.ConeGeometry(0.06, 0.16, 4), toon({ color: '#1e1e22' }), -12 + i * 1.1, 1.46, -15, G); }
    add(box(24, 0.06, 0.06), toon({ color: '#1e1e22' }), 0, 1.25, -15, G);
    for (const s of [-1, 1]) add(box(0.3, 2.2, 0.3), stone2, 3.4 + s * 1.2, 1.1, -15, G);
  },
  kitchen: (ctx, G, night) => { const { THREE, add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 9, d: 7, h: 3.1, wall: paper(ctx, '#f2dca0', 'diamond'), floor: texM(P.planks(92), 3, 3, '#c89a6a'), ceil: toon({ color: '#f4f4f0' }), win: [-1.6, 0.6, 1.3, 2.4] });
    windowView(ctx, G, -0.5, 1.85, -3.5, 2.2, 1.3, night); curtains(ctx, G, -1.6, 0.6, 2.4, -3.5, '#e8f0f4');
    const back = SETS.canvasPlane(ctx, 9, 0.38, 512, G); back.draw('tiles', (g, w, h) => { g.fillStyle = '#f4f8fa'; g.fillRect(0, 0, w, h); g.strokeStyle = '#9ab8c8'; g.lineWidth = 3; for (let x = 0; x < w; x += 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
    back.mesh.position.set(0, 1.14, -3.43);
    const cab = toon({ color: '#4a8a7a' }), top = toon({ color: '#e8e0d0' }), knob = toon({ color: '#d8c8a0' });
    add(box(9, 0.9, 0.65), cab, 0, 0.45, -3.15, G); add(box(9, 0.06, 0.7), top, 0, 0.93, -3.15, G);
    for (let i = 0; i < 12; i++) { const x = -4.2 + i * 0.75; add(box(0.66, 0.74, 0.02), toon({ color: '#5a9a8a' }), x, 0.46, -2.82, G, { cast: false }); add(box(0.12, 0.03, 0.03), knob, x, 0.74, -2.8, G, { cast: false }); }
    for (const x of [-3.6, -2.85, -2.1, 1.3, 2.05]) { add(box(0.7, 0.75, 0.36), cab, x, 2.3, -3.3, G); add(box(0.03, 0.14, 0.03), knob, x + 0.24, 2.08, -3.11, G, { cast: false }); }
    // stove with burners and oven door, sink with tap, fridge with magnets
    add(box(0.9, 0.9, 0.66), toon({ color: '#f4f4f6' }), 2.6, 0.45, -3.14, G); add(box(0.7, 0.4, 0.02), toon({ color: '#2a2a30' }), 2.6, 0.45, -2.8, G, { cast: false });
    for (const [dx, dz] of [[-0.2, -0.12], [0.2, -0.12], [-0.2, 0.15], [0.2, 0.15]]) add(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16), toon({ color: '#1e1e22' }), 2.6 + dx, 0.92, -3.15 + dz, G, { cast: false });
    add(box(0.8, 0.04, 0.45), toon({ color: '#b8c0c8' }), -0.5, 0.95, -3.12, G); add(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 8), toon({ color: '#c8ccd4' }), -0.5, 1.12, -3.36, G); add(box(0.04, 0.04, 0.2), toon({ color: '#c8ccd4' }), -0.5, 1.29, -3.28, G);
    add(box(0.95, 2.1, 0.75), toon({ color: '#e8ecf0' }), 3.85, 1.05, -2.95, G); add(box(0.04, 0.5, 0.05), toon({ color: '#a8acb4' }), 3.45, 1.45, -2.55, G); add(box(0.04, 0.3, 0.05), toon({ color: '#a8acb4' }), 3.45, 0.7, -2.55, G);
    for (let k = 0; k < 5; k++) add(box(0.1, 0.1, 0.02), toon({ color: ['#e8436a', '#ffd23f', '#3a8ae8', '#3ac88a', '#a85ae8'][k] }), 3.65 + (k % 3) * 0.18, 1.6 + Math.floor(k / 3) * 0.22, -2.56, G, { cast: false });
    add(new THREE.SphereGeometry(0.22, 14, 10, 0, 6.3, 0, 1.6), toon({ color: '#f4f4f0' }), 1.0, 1.0, -3.15, G); for (let k = 0; k < 3; k++) add(new THREE.SphereGeometry(0.08, 10, 8), toon({ color: ['#e83a3a', '#ffd23f', '#f08a2c'][k] }), 0.92 + k * 0.08, 1.1, -3.15, G);
    table(ctx, G, -3.0, -0.6, 0.6); chair(ctx, G, -3.0, 0.15, Math.PI); chair(ctx, G, -3.8, -0.6, Math.PI / 2);
    for (const x of [-2, 1.5]) { add(new THREE.CylinderGeometry(0.01, 0.01, 0.6, 6), toon({ color: '#2a2a2e' }), x, 2.8, -1.2, G); add(new THREE.ConeGeometry(0.25, 0.22, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#f4c86a', side: THREE.DoubleSide }), x, 2.42, -1.2, G, { cast: false }); }
    const cal = SETS.canvasPlane(ctx, 0.5, 0.65, 128, G, { lit: true }); cal.draw('cal', (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8323a'; g.fillRect(0, 0, w, 30); g.fillStyle = '#888'; for (let i = 0; i < 20; i++) g.fillRect(8 + (i % 5) * 23, 40 + Math.floor(i / 5) * 30, 16, 20); }); cal.mesh.position.set(1.0, 1.75, -3.43);
    add(box(0.5, 0.6, 0.02), toon({ color: '#141418' }), -4.43, 1.6, -1.6, G).rotation.y = Math.PI / 2; },
  living: (ctx, G, night) => { const { THREE, add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 9, d: 7, h: 3.1, wall: paper(ctx, '#a8c4a0', 'stripe'), floor: texM(P.planks(93), 3, 3, '#a87850'), ceil: toon({ color: '#f4f4f0' }), win: [2.2, 3.8, 1.0, 2.5] });
    windowView(ctx, G, 3.0, 1.75, -3.5, 1.6, 1.5, night); curtains(ctx, G, 2.2, 3.8, 2.5, -3.5, '#c8503a');
    rug(ctx, G, -0.2, -1.6, 4.4, 2.6, '#c89a5a', '#7a3a2a');
    const sofa = toon({ color: '#8a3a4a' }), sofaD = toon({ color: '#6e2a3a' });
    add(box(3.4, 0.45, 0.9), sofa, -0.3, 0.32, -3.0, G); add(box(3.4, 0.8, 0.25), sofa, -0.3, 0.8, -3.35, G);
    for (const s of [-1, 1]) add(box(0.28, 0.66, 0.92), sofaD, -0.3 + s * 1.72, 0.44, -3.0, G);
    for (const x of [-1.25, -0.3, 0.65]) add(box(0.9, 0.14, 0.7), toon({ color: '#9a4656' }), x, 0.62, -2.92, G);
    for (const [x, c] of [[-1.5, '#e8c44a'], [0.9, '#4a8ac8']]) add(box(0.4, 0.36, 0.14), toon({ color: c }), x, 0.86, -3.12, G).rotation.z = 0.2;
    armchair(ctx, G, -3.3, -2.2, '#5a7ab8', 0.7);                           // Grandma's chair
    add(box(0.6, 0.55, 0.5), toon({ color: '#7a5236' }), 2.0, 0.28, -3.0, G); lamp(ctx, G, 2.0, 0.55, -3.0);
    lamp(ctx, G, -2.4, 0, -3.1, { floor: true });
    add(box(1.4, 0.9, 0.08), toon({ color: '#141418' }), -4.35, 1.4, 0.2, G).rotation.y = Math.PI / 2; add(box(0.5, 0.55, 1.6), toon({ color: '#6a4a2a' }), -4.2, 0.28, 0.2, G);
    const tv = SETS.canvasPlane(ctx, 1.3, 0.78, 256, G, { lit: true }); tv.draw('tv', (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3a6ac8'); gr.addColorStop(1, '#8ac8ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); txt(g, 'NEWS', w / 2, h / 2, 60, '#ffffff'); });
    tv.mesh.position.set(-4.3, 1.4, 0.2); tv.mesh.rotation.y = Math.PI / 2;
    shelves(ctx, G, 3.9, -0.6, 1.0, 3, 2); plant(ctx, G, 4.0, -3.0, 1.2); doorway(ctx, G, 4.44, 1.4, -Math.PI / 2);
    frames(ctx, G, 4, -1.4, 2.2, -3.44, 1); },
  bedroom: (ctx, G, night) => { const { add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 9, d: 7, h: 3.0, wall: toon({ color: night ? '#3a4a7a' : '#b8c8e8' }), floor: texM(P.planks(94), 3, 3, '#8a6a4a'), ceil: toon({ color: '#eef0f4' }), win: [-0.8, 0.8, 1.0, 2.3] });
    windowView(ctx, G, 0, 1.65, -3.5, 1.6, 1.3, night);
    add(box(2.0, 0.45, 2.4), toon({ color: '#5a3a2a' }), 3.1, 0.25, -2.2, G); add(box(1.9, 0.25, 2.2), toon({ color: '#e8e0f0' }), 3.1, 0.55, -2.1, G); add(box(1.95, 0.12, 1.4), toon({ color: '#6a5aa8' }), 3.1, 0.7, -1.6, G);
    add(box(1.2, 2.2, 0.6), toon({ color: '#7a5236' }), -3.6, 1.1, -3.0, G); add(box(0.5, 0.5, 0.45), toon({ color: '#5a3a2a' }), 1.7, 0.25, -3.0, G); },
  office: (ctx, G, night) => { const { THREE, add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 10, d: 7, h: 3.0, wall: toon({ color: '#c8d4e4' }), floor: texM(P.planks(97), 3, 3, '#8a8e98'), ceil: toon({ color: '#f4f4f0' }), win: [-4.2, -1.8, 1.0, 2.6] });
    windowView(ctx, G, -3.0, 1.8, -3.5, 2.4, 1.6, night);
    for (const x of [-3.4, 3.4]) { desk(ctx, G, x, -0.4); add(box(0.6, 0.4, 0.05), toon({ color: '#1e1e24' }), x, 1.02, -0.6, G); }
    add(box(0.5, 1.2, 0.5), toon({ color: '#6aa8d8' }), 2.4, 0.6, -3.0, G); add(new THREE.CylinderGeometry(0.2, 0.2, 0.5, 12), new THREE.MeshBasicMaterial({ color: '#bfe0ff' }), 2.4, 1.45, -3.0, G);
    const pl = toon({ color: '#3a8a4a' }); add(new THREE.CylinderGeometry(0.25, 0.2, 0.5, 12), toon({ color: '#c86a3a' }), 4.2, 0.25, -3.0, G); add(new THREE.SphereGeometry(0.5, 12, 10), pl, 4.2, 0.9, -3.0, G); },
  shop: (ctx, G, night) => { const { add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 9, d: 7, h: 3.1, wall: toon({ color: '#f2e8c8' }), floor: texM(P.planks(98), 3, 3, '#b8a888'), ceil: toon({ color: '#f4f4f0' }) });
    shelves(ctx, G, -2.2, -3.2, 3.6, 4, 1); shelves(ctx, G, 2.2, -3.2, 3.6, 4, 5);
    add(box(2.6, 1.0, 0.7), toon({ color: '#c8323a' }), 3.2, 0.5, -1.0, G); add(box(2.7, 0.06, 0.76), toon({ color: '#e8e0d0' }), 3.2, 1.02, -1.0, G); add(box(0.5, 0.35, 0.4), toon({ color: '#3a3a44' }), 3.4, 1.22, -1.0, G);
    const s = SETS.canvasPlane(ctx, 3.0, 0.55, 512, G, { lit: true }); s.draw('s', sign('CORNER SHOP', '#c8323a', '#ffffff')); s.mesh.position.set(0, 2.75, -3.44); },
  hospital: (ctx, G, night) => { const { THREE, add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 9, d: 7, h: 3.1, wall: toon({ color: '#cfe8e0' }), floor: texM(P.planks(91), 3, 3, '#b8c4c8'), ceil: toon({ color: '#f4f4f0' }), win: [1.6, 3.8, 1.0, 2.6] });
    windowView(ctx, G, 2.7, 1.8, -3.5, 2.2, 1.6, night);
    const bx = -0.6, bz = -2.85;                                       // the bed sits behind the cast, side-on to the camera
    add(box(2.1, 0.5, 1.0), toon({ color: '#c8ccd4' }), bx, 0.55, bz, G); add(box(2.0, 0.2, 0.95), toon({ color: '#ffffff' }), bx, 0.9, bz, G); add(box(1.4, 0.12, 0.96), toon({ color: '#8ac0e8' }), bx + 0.3, 1.02, bz, G);
    add(box(0.45, 0.14, 0.7), toon({ color: '#ffffff' }), bx - 0.75, 1.06, bz, G); for (const s of [-1, 1]) add(box(0.06, 0.9, 1.0), toon({ color: '#9aa4b0' }), bx + s * 1.05, 0.75, bz, G);
    for (const s of [-1, 1]) for (const t of [-1, 1]) add(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 10), toon({ color: '#2a2a30' }), bx + s * 0.9, 0.05, bz + t * 0.4, G);
    add(new THREE.CylinderGeometry(0.02, 0.02, 1.9, 8), toon({ color: '#c8ccd4' }), bx + 1.4, 0.95, bz, G); add(box(0.22, 0.32, 0.08), new THREE.MeshBasicMaterial({ color: '#d8f0ff', transparent: true, opacity: 0.8 }), bx + 1.4, 1.75, bz, G);
    add(box(0.05, 0.05, 2.6), toon({ color: '#c8ccd4' }), 3.6, 2.6, -2.2, G); for (let k = 0; k < 7; k++) add(box(0.1, 2.2, 0.32), toon({ color: k % 2 ? '#8ac8c0' : '#9ad4cc' }), 3.6, 1.45, -3.3 + k * 0.32, G);
    const sg = SETS.canvasPlane(ctx, 1.4, 0.36, 256, G, { lit: true }); sg.draw('billing', sign('BILLING  →', '#c8323a', '#ffffff')); sg.mesh.position.set(-3.0, 2.45, -3.43);
    plant(ctx, G, -4.0, -3.0, 1.0); chair(ctx, G, 1.9, -2.8, 0, '#6a8ab8');
    const mon = SETS.canvasPlane(ctx, 0.7, 0.5, 256, G, { lit: true }); mon.mesh.position.set(-1.2, 1.9, -3.38); add(box(0.8, 0.6, 0.1), toon({ color: '#1e1e24' }), -1.2, 1.9, -3.45, G);
    mon.draw('m', (g, w, h) => { g.fillStyle = '#04140c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3aff8a'; g.lineWidth = 5; g.beginPath(); for (let x = 0; x < w; x += 4) { const ph = x % 120; g.lineTo(x, h * 0.55 - (ph > 50 && ph < 60 ? 70 : ph > 60 && ph < 66 ? -30 : 0)); } g.stroke(); }); },
  classroom: (ctx, G, night) => { const { add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 10, d: 7, h: 3.2, wall: toon({ color: '#e8dcc0' }), floor: texM(P.planks(99), 3, 3, '#a88a60'), ceil: toon({ color: '#f4f4f0' }), win: [3.0, 4.6, 1.0, 2.6] });
    windowView(ctx, G, 3.8, 1.8, -3.5, 1.6, 1.6, night);
    const b = SETS.canvasPlane(ctx, 4.0, 1.4, 512, G, { lit: true }); b.mesh.position.set(-0.6, 1.9, -3.44);
    b.draw('b', (g, w, h) => { g.fillStyle = '#1e3a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a2a'; g.lineWidth = 16; g.strokeRect(0, 0, w, h); g.fillStyle = '#f4f4ee'; g.font = '700 46px Comic Sans MS, Arial'; g.fillText('2 + 2 = ?', 40, 70); g.fillText('Homework: survive', 40, 140); });
    for (const x of [-3.8, -2.6, 2.6, 3.8]) desk(ctx, G, x, 0.2, '#b8885a', 0.9); },
  restaurant: (ctx, G, night) => { const { THREE, add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 10, d: 7, h: 3.2, wall: paper(ctx, '#8a3040', 'damask'), floor: texM(P.planks(90), 3, 3, '#5a3a2a'), ceil: toon({ color: '#3a1a22' }) });
    const wain = toon({ color: '#5a2a1e' }); add(box(10, 1.0, 0.05), wain, 0, 0.5, -3.42, G, { cast: false }); add(box(10, 0.06, 0.08), toon({ color: '#d8b850' }), 0, 1.02, -3.4, G, { cast: false });
    // the buffet: long counter, glowing food trays, a glass sneeze guard and a sign
    add(box(4.4, 0.9, 0.8), toon({ color: '#6a3a22' }), 0, 0.45, -2.9, G); add(box(4.5, 0.06, 0.86), toon({ color: '#d8d0c0' }), 0, 0.92, -2.9, G);
    ['#e8b040', '#c83a2a', '#6ac84a', '#f4e8c8', '#a85a2a', '#e86a8a', '#f0c060'].forEach((c, k) => foodTray(ctx, G, -1.8 + k * 0.6, 0.98, -2.9, c));
    add(box(4.4, 0.03, 0.5), new THREE.MeshBasicMaterial({ color: '#cfefff', transparent: true, opacity: 0.35 }), 0, 1.45, -2.75, G, { cast: false });
    for (const x of [-2.1, 0, 2.1]) add(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), toon({ color: '#c8ccd4' }), x, 1.2, -2.6, G);
    const sg = SETS.canvasPlane(ctx, 2.6, 0.5, 512, G, { lit: true }); sg.draw('buffet', sign('ALL YOU CAN EAT', '#d8b850', '#5a1a1a')); sg.mesh.position.set(0, 2.35, -3.42);
    for (const x of [-3.8, 3.8]) { const bt = toon({ color: '#a82a2a' }); add(box(1.4, 0.45, 0.6), bt, x, 0.3, -3.0, G); add(box(1.4, 1.0, 0.2), bt, x, 0.75, -3.3, G); table(ctx, G, x, -2.2, 0.5, 0.78, '#f4f0e8', '#f4f0e8'); }
    for (const [x, z] of [[-3.6, 0.2], [3.6, 0.2]]) { table(ctx, G, x, z, 0.55, 0.78, '#f4f0e8', '#f4f0e8'); add(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), toon({ color: '#f4f0e8' }), x, 0.92, z, G); add(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd27a' }), x, 1.06, z, G, { cast: false }); }
    const ch = new THREE.Group(); ch.position.set(0, 3.0, -2.4); ch.scale.setScalar(0.7); G.add(ch); add(new THREE.TorusGeometry(0.5, 0.03, 6, 24), toon({ color: '#d8b850' }), 0, 0, 0, ch).rotation.x = Math.PI / 2;
    for (let k = 0; k < 8; k++) add(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff0c0' }), Math.cos(k * 0.785) * 0.5, 0.06, Math.sin(k * 0.785) * 0.5, ch, { cast: false });
    plant(ctx, G, 4.4, -3.0, 1.3); plant(ctx, G, -4.4, -3.0, 1.3);
    const l = new THREE.PointLight('#ffd8a0', 3, 9, 1.4); l.position.set(0, 2.6, -1); G.add(l); },
  bank: (ctx, G, night) => { const { THREE, add, box, toon, texM, P } = ctx;
    roomShell(ctx, G, { w: 10, d: 7, h: 3.6, wall: toon({ color: '#e8e0cc' }), floor: texM(P.stone(95, 30, 8, 60), 3, 3, '#d8d0c0'), ceil: toon({ color: '#f4f4f0' }) });
    add(box(5, 1.1, 0.7), toon({ color: '#6a4a2a' }), 1.8, 0.55, -2.9, G); add(box(5.1, 0.06, 0.76), toon({ color: '#d8c8a0' }), 1.8, 1.12, -2.9, G);
    for (let i = 0; i < 5; i++) add(box(0.04, 0.9, 0.04), toon({ color: '#c8a227' }), -0.5 + i * 1.15, 1.6, -2.6, G);
    const v = add(new THREE.CylinderGeometry(1.2, 1.2, 0.3, 32), toon({ color: '#a8acb4' }), -3.2, 1.5, -3.3, G); v.rotation.x = Math.PI / 2;
    add(new THREE.TorusGeometry(0.5, 0.06, 8, 20), toon({ color: '#6a6e76' }), -3.2, 1.5, -3.12, G);
    const s = SETS.canvasPlane(ctx, 3.0, 0.5, 512, G, { lit: true }); s.draw('s', sign('TOWN BANK', '#1e3a5a', '#e8c860')); s.mesh.position.set(1.8, 2.8, -3.44); },
};
BUILD.street_night = BUILD.street;

export const build = (ctx) => {
  const { THREE } = ctx;
  SETS.houseLightsOff(ctx);
  for (const k of USED) { const g = new THREE.Group(); g.position.set(...ORIG[k]); ctx.world.add(g); const night = k === 'street_night' || PL.some((l) => l.place === k && l.light === 'night');
    (BUILD[k] || BUILD.street)(ctx, g, night); }
  return { THREE };
};
export const update = () => {};
export const worldAt = () => ({});

// ---------- characters ----------
export const actorsAt = (f, T) => {
  if (PLAN.silent) return silentActors(f, T);
  const S = shotAt(f), i = IDS.indexOf(S.id), l = PL[i], out = [], prev = i > 0 ? PL[i - 1] : null;
  const popF = l.pop ? K.wordF(S, l.pop.word) : null;
  for (const c of l.chars) {
    const who = CAST[c.name]; if (!who) continue;
    let expr = c.expr, pose = c.pose, dy = 0;
    const speaking = c.name === l.speaker, talk = speaking ? talkAt(f, 1.15) : null;
    if (popF !== null && f >= popF && !speaking) {                                   // everyone reacts on the punchline
      const k = f - popF; dy = k < 10 ? Math.sin(k / 10 * Math.PI) * 0.08 : 0;
      if (expr !== 'laugh' && expr !== 'grin') expr = l.twist ? 'shock' : (who.seed % 2 ? 'shock' : 'laugh');
      if (pose === 'hang' && k < 30) pose = l.twist ? 'cheek' : 'up';
    }
    if (talk && pose === 'hang' && Math.floor((f - S.a) / 24) % 2) pose = 'point';     // talkers gesture
    let pos = posOf(l.place, c.slot);
    const isNew = !prev || prev.place !== l.place || !prev.chars.some((x) => x.name === c.name);
    if (isNew && (l.walk ?? !PLAN.dialogue) && i > 0) {                                        // walk in from the side
      const t = smooth(ramp(f, S.a, S.a + 16)), side = c.slot === 'left' ? -1 : c.slot === 'right' ? 1 : (who.seed % 2 ? 1 : -1);
      pos = [pos[0] + side * 3.2 * (1 - t), pos[1] + Math.abs(Math.sin(t * Math.PI * 4)) * 0.05 * (1 - t), pos[2]];
    }
    pos = [pos[0], pos[1] + dy + Math.abs(Math.sin(f * 0.21 + who.seed)) * 0.012, pos[2]];
    const look = c.slot === 'left' ? 0.45 : c.slot === 'right' ? -0.45 : (l.chars.length > 1 ? 0.15 : 0);
    if (who.SL) {                                                                     // sitcom figure: acting head, walk cycle
      const walk = isNew && (l.walk ?? !PLAN.dialogue) && i > 0 && f < S.a + 16 ? (f - S.a) / 8 : 0, o = { seed: who.seed, f, blink: blinkAt(f, who.seed), expr, R: pose, look: look * 1.6, talk, step: walk,
        headTilt: talk ? 4 * Math.sin(f * 0.13 + who.seed) : 2 * Math.sin(f * 0.04 + who.seed) };
      const key = c.name + JSON.stringify([expr, pose, q(o.look, 1), o.blink, talk ? [q(talk.open, 1), talk.shape] : 0, q(walk, 1), Math.round(o.headTilt), pose === 'wave' || pose === 'fist' ? f % 20 : 0]);
      out.push({ key, draw: (pp) => sitcomFront(pp, who.SL, o), x: pos[0], y: pos[1], z: pos[2], s: who.s });
    } else
    out.push(actor(T, who.O, { seed: who.seed, blink: blinkAt(f, who.seed), bold: BOLD, expr, R: pose, look, talk, who: c.name }, pos, { s: who.s, roll: talk ? 0.025 * talk.open * Math.sin(f * 0.7) : 0 }));
  }
  return out;
};


// ---------- silent comedy (PLAN.silent): every beat is acted from keyframes, in seconds from the beat's start ----------
// char: { name, keys: [[t, x, z, lift?], ...], act: walk|tiptoe|run|sneak, roll: [[t, deg]], exprs: [[t, expr]], poses: [[t, pose]],
//         looks: [[t, -1..1]], shake: [[t0, t1]] }   prop: { icon, keys: [[t, x, y, z]], spin, s }   pops: [[t, TEXT, color, x, y]]
const stepTL = (arr, t, d) => { if (!arr || !arr.length) return d; let v = d; for (const [tt, vv] of arr) if (t >= tt) v = vv; return v; };
const lerpTL = (arr, t, ease = true) => {
  if (!arr || !arr.length) return null;
  if (t <= arr[0][0]) return arr[0].slice(1);
  for (let i = 1; i < arr.length; i++) if (t <= arr[i][0]) {
    const [t0, ...a] = arr[i - 1], [t1, ...b] = arr[i]; let u = (t - t0) / Math.max(1e-6, t1 - t0); if (ease) u = u * u * (3 - 2 * u);
    return a.map((v, j) => v + ((b[j] ?? v) - v) * u);
  }
  return arr[arr.length - 1].slice(1);
};
const RATE = { walk: 1.7, sneak: 1.1, tiptoe: 1.25, run: 3.2 };
function silentActors(f, T) {
  const S = shotAt(f), i = IDS.indexOf(S.id), l = PL[i], out = [], t = (f - S.a) / FPS;
  for (const c of l.chars) {
    const who = CAST[c.name]; if (!who || !who.SL) continue;
    const run = c.act === 'run', k = lerpTL(c.keys, t, !run) || [SLOT.center[0], SLOT.center[2], 0], k0 = lerpTL(c.keys, t - 1 / FPS, !run) || k;
    const vx = (k[0] - k0[0]) * FPS, vz = (k[1] - k0[1]) * FPS, moving = Math.hypot(vx, vz) > 0.15;
    const act = c.act || 'walk', step = moving ? 0.001 + t * (RATE[act] || 1.7) : 0;
    let lift = k[2] || 0;
    if (moving && act === 'tiptoe') lift += Math.abs(Math.sin(t * RATE.tiptoe * Math.PI * 2)) * 0.07;
    if (moving && act === 'run') lift += Math.abs(Math.sin(t * RATE.run * Math.PI * 2)) * 0.04;
    let x = k[0];
    for (const [a, b] of c.shake || []) if (t >= a && t <= b) x += Math.sin(f * 2.3) * 0.03;
    const expr = stepTL(c.exprs, t, c.expr || 'neutral'), pose = stepTL(c.poses, t, c.pose || 'hang');
    const look = moving && Math.abs(vx) > 0.1 ? Math.sign(vx) * 0.9 : stepTL(c.looks, t, c.look ?? 0);
    const roll = (lerpTL(c.roll, t) || [0])[0] * Math.PI / 180;
    const o = { seed: who.seed, f, blink: blinkAt(f, who.seed), expr, R: pose, L: c.left || undefined, look, step,
      tilt: run && moving ? -Math.sign(vx) * 8 : (act === 'sneak' && moving ? -Math.sign(vx) * 4 : 0), headTilt: 2 * Math.sin(f * 0.05 + who.seed) };
    const key = c.name + JSON.stringify([expr, pose, c.left || '', q(look, 1), o.blink, q(step % 1, 0.125), o.tilt, Math.round(o.headTilt), pose === 'wave' || pose === 'fist' ? f % 20 : 0]);
    const p = at(l.place)(x, lift, k[1]);
    out.push({ key, draw: (pp) => sitcomFront(pp, who.SL, o), x: p[0], y: p[1], z: p[2], s: who.s, roll });
  }
  return out;
}
function silentFx(f) {
  const S = shotAt(f), i = IDS.indexOf(S.id), l = PL[i], out = [], t = (f - S.a) / FPS;
  (l.props || []).forEach((pr, n) => {
    if (t < pr.keys[0][0] || (pr.until !== undefined && t > pr.until)) return;
    const [x, y, z] = lerpTL(pr.keys, t, false), rot = (pr.spin || 0) * t;
    out.push(fx('pr' + n + pr.icon, (pp) => ICON[pr.icon](pp.g), at(l.place)(x, y, z), pr.s || 0.3, { order: 7, roll: rot }));
  });
  for (const [t0, text, color, x = 0, y = 2.2] of l.pops || []) {
    const a = S.a + Math.round(t0 * FPS), dur = 20;
    if (f >= a && f < a + dur) out.push(fx('pop' + text + q(ramp(f, a, a + dur), 1), word(text, ramp(f, a, a + dur), POPC[color] || '#ffd23f'), at(l.place)(x, y, -0.9), 0.55, { order: 8 }));
  }
  return out;
}

// ---------- pops and icons ----------
const ICON = {
  money: (g) => { g.fillStyle = '#6ac86a'; g.strokeStyle = '#1a4a1a'; g.lineWidth = 10; for (let k = 0; k < 3; k++) { g.save(); g.translate(300 + k * 30, 520 - k * 40); g.rotate(-0.2 + k * 0.15); g.fillRect(-170, -85, 340, 170); g.strokeRect(-170, -85, 340, 170); txt(g, '$', 0, 0, 120, '#ffffff'); g.restore(); } },
  phone: (g) => { g.fillStyle = '#1e1e24'; rr(g, 190, 260, 220, 420, 30); g.fill(); g.fillStyle = '#8ac0ff'; rr(g, 210, 300, 180, 330, 12); g.fill(); txt(g, '!', 300, 465, 160, '#ffffff'); },
  cake: (g) => { g.fillStyle = '#f2c0d0'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.fillRect(140, 450, 320, 200); g.strokeRect(140, 450, 320, 200); g.fillStyle = '#ffffff'; g.fillRect(140, 440, 320, 50); g.strokeRect(140, 440, 320, 50);
    for (let k = 0; k < 3; k++) { g.fillStyle = '#3a8ae8'; g.fillRect(205 + k * 90, 340, 20, 100); g.fillStyle = '#ffb81a'; g.beginPath(); g.ellipse(215 + k * 90, 320, 16, 28, 0, 0, 7); g.fill(); } },
  gift: (g) => { g.fillStyle = '#e8436a'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.fillRect(160, 400, 280, 260); g.strokeRect(160, 400, 280, 260); g.fillStyle = '#ffd23f'; g.fillRect(280, 400, 40, 260); g.fillRect(160, 510, 280, 40);
    g.beginPath(); g.ellipse(250, 380, 60, 35, -0.4, 0, 7); g.ellipse(350, 380, 60, 35, 0.4, 0, 7); g.fill(); g.stroke(); },
  heart: (g) => { g.fillStyle = '#ff3a6a'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.save(); g.translate(300, 520); g.beginPath(); g.moveTo(0, 140); g.bezierCurveTo(-280, -40, -130, -240, 0, -100); g.bezierCurveTo(130, -240, 280, -40, 0, 140); g.fill(); g.stroke(); g.restore(); },
  coffee: (g) => { g.fillStyle = '#f4f4f0'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.fillRect(180, 400, 220, 240); g.strokeRect(180, 400, 220, 240); g.beginPath(); g.arc(420, 500, 50, -1.4, 1.4); g.stroke(); g.fillStyle = '#6a3a1a'; g.fillRect(190, 410, 200, 30);
    g.strokeStyle = '#c8c8c8'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(230 + k * 60, 380); g.bezierCurveTo(200 + k * 60, 330, 260 + k * 60, 300, 230 + k * 60, 250); g.stroke(); } },
  pizza: (g) => { g.fillStyle = '#e8b040'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.beginPath(); g.moveTo(300, 700); g.lineTo(140, 330); g.quadraticCurveTo(300, 280, 460, 330); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c8323a'; for (const [x, y] of [[260, 420], [340, 430], [300, 530]]) { g.beginPath(); g.arc(x, y, 28, 0, 7); g.fill(); } },
  flowers: (g) => { g.strokeStyle = '#2a7a3a'; g.lineWidth = 12; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(300, 700); g.lineTo(220 + k * 80, 420); g.stroke(); g.fillStyle = ['#ff5a8a', '#ffd23f', '#a85ae8'][k]; for (let p = 0; p < 5; p++) { g.beginPath(); g.arc(220 + k * 80 + Math.cos(p * 1.26) * 30, 400 + Math.sin(p * 1.26) * 30, 24, 0, 7); g.fill(); } } },
  letter: (g) => { g.fillStyle = '#f4f0e0'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.fillRect(120, 380, 360, 240); g.strokeRect(120, 380, 360, 240); g.beginPath(); g.moveTo(120, 380); g.lineTo(300, 520); g.lineTo(480, 380); g.stroke(); g.fillStyle = '#c8323a'; g.beginPath(); g.arc(300, 520, 26, 0, 7); g.fill(); },
  trophy: (g) => { g.fillStyle = '#e8b830'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.beginPath(); g.moveTo(180, 300); g.lineTo(420, 300); g.quadraticCurveTo(420, 520, 300, 540); g.quadraticCurveTo(180, 520, 180, 300); g.fill(); g.stroke(); g.fillRect(270, 540, 60, 80); g.fillRect(200, 620, 200, 50); g.strokeRect(200, 620, 200, 50); },
  ring: (g) => { g.strokeStyle = '#e8b830'; g.lineWidth = 34; g.beginPath(); g.arc(300, 560, 120, 0, 7); g.stroke(); g.fillStyle = '#bfe8ff'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 8; g.beginPath(); g.moveTo(240, 420); g.lineTo(360, 420); g.lineTo(300, 340); g.closePath(); g.fill(); g.stroke(); },
  crown: (g) => { g.fillStyle = '#e8b830'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.beginPath(); g.moveTo(140, 600); g.lineTo(140, 380); g.lineTo(220, 480); g.lineTo(300, 340); g.lineTo(380, 480); g.lineTo(460, 380); g.lineTo(460, 600); g.closePath(); g.fill(); g.stroke(); },
  ghost: (g) => { g.fillStyle = 'rgba(240,248,255,0.92)'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.beginPath(); g.moveTo(160, 680); g.lineTo(160, 420); g.arc(300, 420, 140, Math.PI, 0); g.lineTo(440, 680); for (let k = 0; k < 4; k++) g.lineTo(440 - (k + 0.5) * 70, k % 2 ? 680 : 630); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(250, 420, 20, 30, 0, 0, 7); g.ellipse(350, 420, 20, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(300, 500, 26, 34, 0, 0, 7); g.fill(); },
  skull: (g) => { g.fillStyle = '#f4f0e8'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.beginPath(); g.arc(300, 440, 150, 0, 7); g.fill(); g.stroke(); g.fillRect(220, 540, 160, 100); g.strokeRect(220, 540, 160, 100);
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(245, 440, 40, 0, 7); g.arc(355, 440, 40, 0, 7); g.fill(); for (let k = 0; k < 3; k++) g.fillRect(250 + k * 40, 580, 14, 60); },
  clock: (g) => { g.fillStyle = '#ffffff'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 12; g.beginPath(); g.arc(300, 500, 170, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(300, 500); g.lineTo(300, 380); g.moveTo(300, 500); g.lineTo(390, 540); g.stroke(); },
  key: (g) => { g.strokeStyle = '#e8b830'; g.lineWidth = 34; g.beginPath(); g.arc(220, 500, 70, 0, 7); g.stroke(); g.beginPath(); g.moveTo(290, 500); g.lineTo(480, 500); g.moveTo(440, 500); g.lineTo(440, 560); g.moveTo(400, 500); g.lineTo(400, 550); g.stroke(); },
};
const POPC = { red: '#ff4a4a', yellow: '#ffd23f', blue: '#8ad0ff', green: '#8ae86a', pink: '#ff8ad0', white: '#ffffff' };
export const fxAt = (f) => {
  if (PLAN.silent) return silentFx(f);
  const S = shotAt(f), i = IDS.indexOf(S.id), l = PL[i], out = [];
  const anchor = (name) => { const c = l.chars.find((x) => x.name === name) || l.chars[0]; return c ? [posOf(l.place, c.slot), CAST[c.name].s] : [at(l.place)(0, 0, -1.5), 0.76]; };
  if (l.pop) { const a = K.wordF(S, l.pop.word), [p, s] = anchor(l.speaker !== 'narrator' ? l.speaker : (l.focus || (l.chars[0] || {}).name)), dur = 20;
    if (f >= a && f < a + dur) out.push(fx('pop' + q(ramp(f, a, a + dur), 1), word(l.pop.text, ramp(f, a, a + dur), POPC[l.pop.color] || '#ffd23f'), [PLAN.dialogue ? p[0] * 0.55 : p[0], p[1] + (PLAN.dialogue ? 2.0 * s + 0.1 : 2.35 * s + 0.35), p[2] + 0.3], 0.5, { order: 8 })); }
  if (l.icon) { const [p, s] = anchor(l.icon.near), a = S.a + 6, t = Math.min(1, (f - a) / 10);
    if (f >= a) out.push(fx('ic' + l.icon.kind + q(t, 1), (pp) => { const g = pp.g; g.save(); g.translate(300, 500); const k = 0.4 + 0.6 * t + Math.sin(f * 0.15) * 0.03; g.scale(k, k); g.translate(-300, -500); ICON[l.icon.kind](g); g.restore(); },
      [p[0] + 0.62 * s * (p[0] > ORIG[l.place][0] ? -1 : 1), p[1] + 1.25 * s, p[2] + 0.25], 0.26, { order: 7 })); }
  return out;
};
