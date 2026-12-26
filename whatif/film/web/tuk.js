// Tuk the caveman and his family: our own cartoon rig (soft toon shading, dark outline, rubber limbs, big face)
import * as THREE from './lib/three.module.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ss = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const lerp = (a, b, k) => a + (b - a) * k;

const ramp = (() => { const d = new Uint8Array([92, 92, 150, 205, 238, 255]); const t = new THREE.DataTexture(d, d.length, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
export const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, ...o });
export function lineMat(w = 0.02, col = '#23130f') { const m = new THREE.MeshBasicMaterial({ color: col, side: THREE.BackSide }); m.userData.w = { value: w };
  m.onBeforeCompile = (s) => { s.uniforms.uW = m.userData.w; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uW;')
    .replace('#include <project_vertex>', 'vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); vec3 nn = normalize(normalMatrix * normal); mvPosition.xyz += nn * uW * clamp(-mvPosition.z * 0.16, 0.55, 3.2); gl_Position = projectionMatrix * mvPosition;'); }; return m; }
const LINE = lineMat(0.017), THIN = lineMat(0.010);
export function part(geo, mat, line = LINE) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; if (line) { const o = new THREE.Mesh(geo, line); o.userData.line = 1; m.add(o); } return m; }

function merge(list) { let n = 0, ni = 0; list.forEach((g) => { n += g.attributes.position.count; ni += g.index.count; }); const P = new Float32Array(n * 3), N = new Float32Array(n * 3), I = new Uint32Array(ni); let o = 0, q = 0;
  list.forEach((g) => { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); const a = g.index.array; for (let i = 0; i < a.length; i++) I[q + i] = a[i] + o; o += g.attributes.position.count; q += a.length; });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; }
export { merge };
// a lock of hair: fat at the root, bent, pointed at the tip; grows from p along d
function lock(p, d, len, r, bend = V(0, -0.3, 0)) { const g = new THREE.SphereGeometry(1, 9, 9), a = g.attributes.position, up = d.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), up), v = V(0, 0, 0);
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = (v.y + 1) / 2, w = r * Math.sqrt(Math.max(0, 1 - v.y * v.y)) * (1.25 - 0.85 * k) / 1.0; const h = Math.hypot(v.x, v.z) || 1; v.set(v.x / h * w, k * len - r * 0.4, v.z / h * w).applyQuaternion(q).addScaledVector(bend, k * k * len).add(p); a.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
function blob(rx, ry, rz, seg = 28) { const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)); g.scale(rx, ry, rz); g.computeVertexNormals(); return g; }
const CAP = new THREE.CapsuleGeometry(1, 1, 6, 16);        // unit limb: re-shaped per frame
function limb(m, a, b, r) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(r, Math.max(0.01, L) / 3 + r * 0.55, r); }
function elbow(a, b, l1, l2, pole) { const d = b.clone().sub(a); let L = d.length(); const mx = (l1 + l2) * 0.999; if (L > mx) { b.copy(a).addScaledVector(d, mx / L); L = mx; } d.copy(b).sub(a).normalize(); const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); const p = pole.clone().addScaledVector(d, -pole.dot(d)); if (p.lengthSq() < 1e-6) p.set(0, 0, 1); return a.clone().addScaledVector(d, x).addScaledVector(p.normalize(), h); }

export function caveman(o = {}) {
  const r = rng(o.seed || 5), G = new THREE.Group(), B = new THREE.Group(), H = new THREE.Group(); G.add(B); B.add(H);
  const skin = toon(o.skin || '#d8935f'), fur = toon(o.fur || '#6f8d3c'), hair = toon(o.hair || '#6b2a1a'), spot = toon(o.spot || '#4c6428'), nail = toon('#f2c9a2'), white = new THREE.MeshBasicMaterial({ color: '#fbf8ef' }), black = new THREE.MeshBasicMaterial({ color: '#1a0f0d' });
  const W = o.wide || 1, X = {};
  // body: a pear in a shaggy tunic with a ragged hem and one strap
  const prof = [[0, 0.30], [0.30, 0.30], [0.47, 0.36], [0.52, 0.52], [0.49, 0.74], [0.40, 0.96], [0.28, 1.12], [0.12, 1.18], [0, 1.19]].map(([a, b]) => new THREE.Vector2(a * W, b)); const bg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(26), 40), bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i), a = Math.atan2(z, x), hem = cl(1 - (y - 0.3) / 0.16); bp.setY(i, y + (y > 0.301 || Math.hypot(x, z) > 0.2 ? hem * (Math.abs(((a * 11 / Math.PI) % 2 + 2) % 2 - 1) - 0.5) * 0.12 : 0)); bp.setZ(i, z * 0.88); } bg.computeVertexNormals();
  const body = part(bg, fur); B.add(body); X.body = body;
  for (let k = 0; k < 9; k++) { const a = r() * 6.28, y = 0.5 + r() * 0.45, R = 0.5 * W * (1 - Math.max(0, y - 0.6) * 0.55), s = part(blob(0.07 + r() * 0.05, 0.05 + r() * 0.04, 0.03, 12), spot, null); s.position.set(Math.cos(a) * R, y, Math.sin(a) * R * 0.88); s.lookAt(0, y, 0); B.add(s); }
  const neck = part(blob(0.36 * W, 0.12, 0.31, 24), skin); neck.position.y = 1.13; B.add(neck);
  const belt = part(new THREE.TorusGeometry(0.505 * W, 0.035, 8, 36), toon('#5a3a22')); belt.rotation.x = Math.PI / 2; belt.scale.set(1, 0.9, 1); belt.position.y = 0.56; B.add(belt); const tooth = part(new THREE.ConeGeometry(0.045, 0.16, 10), toon('#f4ead2')); tooth.rotation.x = Math.PI; tooth.position.set(0, 0.5, 0.47); B.add(tooth);
  // head
  H.position.y = 1.2; const hd = new THREE.SphereGeometry(1, 40, 30), hp = hd.attributes.position; for (let i = 0; i < hp.count; i++) { let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i); const jaw = cl(-y); x *= 0.44 + jaw * 0.07; z *= 0.40 + jaw * 0.05; y *= 0.42; if (y > 0.1 && z > 0) z += 0.03; hp.setXYZ(i, x, y + 0.34, z); } hd.computeVertexNormals(); H.add(part(hd, skin));
  [-1, 1].forEach((s) => { const e = part(blob(0.06, 0.11, 0.08, 14), skin); e.position.set(s * 0.46, 0.34, 0); H.add(e); });
  const browRidge = part(blob(0.34, 0.075, 0.10, 20), skin, null); browRidge.position.set(0, 0.49, 0.345); H.add(browRidge);
  const nose = part(blob(0.115, 0.10, 0.12, 18), toon(o.nose || '#e08a62')); nose.position.set(0, 0.315, 0.46); H.add(nose); X.nose = nose;
  // eyes
  X.eyes = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.155, 0.43, 0.375); const w = part(blob(0.118, 0.135, 0.075, 20), white, THIN), p = new THREE.Mesh(blob(0.047, 0.055, 0.02, 14), black), hl = new THREE.Mesh(blob(0.016, 0.018, 0.01, 8), white); p.position.z = 0.066; hl.position.set(0.018, 0.022, 0.085); g.add(w, p, hl);
    const lid = part(new THREE.SphereGeometry(1, 20, 12, 0, 6.2832, 0, Math.PI / 2).scale(0.128, 0.145, 0.088), skin, null); g.add(lid); H.add(g); return { g, w, p, hl, lid, s }; });
  // one long shaggy eyebrow made of two halves
  X.brows = [-1, 1].map((s) => { const L = []; for (let k = 0; k < 6; k++) L.push(lock(V(s * k * 0.045, 0, 0), V(s * 0.8, 0.5, 0.35), 0.11, 0.042, V(s * 0.2, -0.4, 0))); const m = part(merge(L), hair, THIN); m.position.set(s * 0.02, 0.575, 0.40); H.add(m); return m; });
  // mouth: dark opening, tongue, two uneven teeth
  const M = new THREE.Group(); M.position.set(0, 0.115, 0.425); H.add(M); const lip = new THREE.Mesh(blob(0.175, 0.125, 0.05, 24), toon('#5a1a16')); const inn = new THREE.Mesh(blob(0.155, 0.105, 0.05, 24), black); inn.position.z = 0.012; const tng = new THREE.Mesh(blob(0.10, 0.05, 0.04, 16), toon('#d8605a')); tng.position.set(0, -0.055, 0.03); const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 0.03), white), t2 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.03), white); t1.position.set(-0.045, 0.075, 0.045); t2.position.set(0.05, -0.08, 0.05); M.add(lip, inn, tng, t1, t2); X.mouth = M;
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.017, 8, 24, Math.PI * 0.8), new THREE.MeshBasicMaterial({ color: '#3a1210' })); smile.position.set(0, 0.15, 0.455); H.add(smile); X.smile = smile;
  // beard and hair
  if (o.beard !== 0) { const L = []; const n = 46; for (let k = 0; k < n; k++) { const u = k / (n - 1), row = k % 3, a = lerp(-1.95, 1.95, u) + (r() - 0.5) * 0.1, c = Math.abs(a) / 1.95; const px = Math.sin(a) * (0.44 + row * 0.02), pz = Math.cos(a) * 0.40 + 0.03, py = 0.02 - row * 0.05 + c * c * 0.34; if (Math.abs(a) < 0.42 && row === 0) continue; L.push(lock(V(px, py, pz), V(Math.sin(a) * 0.55, -1, Math.cos(a) * 0.45), 0.24 + r() * 0.14 + (1 - c) * 0.12, 0.085, V((r() - 0.5) * 0.3, 0.1, 0.1))); }
    const bd = part(merge(L), hair); H.add(bd); X.beard = bd; const mu = []; [-1, 1].forEach((s) => { for (let k = 0; k < 4; k++) mu.push(lock(V(s * (0.03 + k * 0.035), 0.225 - k * 0.006, 0.455 - k * 0.012), V(s, -0.32 - k * 0.12, 0.1), 0.19, 0.045, V(0, -0.25, 0))); }); X.must = part(merge(mu), hair, THIN); H.add(X.must); }
  const HL = [], hn = o.hairN || 58; for (let k = 0; k < hn; k++) { const a = r() * 6.283, e = Math.pow(r(), 0.6) * 1.45, y = Math.cos(e), h = Math.sin(e); const px = Math.sin(a) * h, pz = Math.cos(a) * h; if (pz > 0.45 && y < 0.72) continue; HL.push(lock(V(px * 0.40, 0.36 + y * 0.37, pz * 0.37 - 0.02), V(px * 0.9, 0.55 + y * 0.8, pz * 0.7 - 0.25), (o.hairL || 0.30) * (0.8 + r() * 0.7), 0.10, V((r() - 0.5) * 0.7, o.hairDrop ?? -0.35, -0.2))); }
  const hr = part(merge(HL), hair); const hg = new THREE.Group(); hg.position.y = 0.45; hr.position.y = -0.45; hg.add(hr); H.add(hg); X.hair = hg;
  if (o.bun) { const b = part(blob(0.2, 0.22, 0.2, 18), hair); b.position.set(0, 0.95, -0.08); H.add(b); const bn = part(new THREE.CapsuleGeometry(0.025, 0.5, 4, 8), toon('#f4ead2')); bn.rotation.z = 1.1; bn.position.set(0, 0.92, -0.05); H.add(bn); }
  // limbs
  const arm = () => ({ u: part(CAP, skin), l: part(CAP, skin) }); X.arms = [-1, 1].map((s) => { const a = arm(), h = new THREE.Group(); const palm = part(blob(0.105, 0.115, 0.085, 16), skin); h.add(palm); const fs = [-1, 0, 1].map((k) => { const f = part(new THREE.CapsuleGeometry(0.036, 0.075, 4, 10), skin); f.position.set(k * 0.06, 0.125 - Math.abs(k) * 0.012, 0.01); f.rotation.z = -k * 0.2; h.add(f); return f; }); const th = part(new THREE.CapsuleGeometry(0.038, 0.06, 4, 10), skin); th.position.set(-s * 0.115, 0.03, 0.03); th.rotation.z = s * 0.9; h.add(th); B.add(a.u, a.l, h); return { ...a, h, fs, th, s }; });
  X.legs = [-1, 1].map((s) => { const a = arm(), f = new THREE.Group(); const ft = part(blob(0.12, 0.085, 0.20, 18), skin); ft.position.set(0, 0.02, 0.07); f.add(ft); for (let k = 0; k < 4; k++) { const t = part(blob(0.036 + (k === 0 ? 0.016 : 0), 0.036 + (k === 0 ? 0.01 : 0), 0.04, 10), skin, THIN); t.position.set(-s * 0.075 + s * k * 0.052, 0.0, 0.25 - k * 0.014); f.add(t); } G.add(a.u, a.l, f); return { ...a, f, s }; });
  const soot = new THREE.Color('#3a2a26'), sk0 = skin.color.clone(), no0 = nose.material.color.clone();

  // pose: everything is optional; positions are in the character's own space (metres, he is ~1.95 tall with hair)
  G.userData.pose = (p = {}) => {
    const S = p.squash ?? 0; G.position.set(...(p.at || [0, 0, 0])); G.rotation.set(p.tip || 0, p.yaw || 0, p.roll || 0, 'YXZ'); G.scale.setScalar(p.size || o.size || 1);
    const by = (p.up || 0); B.position.set(p.sway || 0, by, 0); B.rotation.set(p.lean || 0, p.twist || 0, p.tilt || 0); B.scale.set(1 + S * 0.5, 1 - S, 1 + S * 0.5);
    H.rotation.set(p.nod || 0, p.turn || 0, p.cock || 0); H.position.y = 1.2 + (p.neck || 0); const hs = p.head || 1; H.scale.setScalar(hs);
    const op = p.eye ?? 1, bk = p.blink ?? 0, lx = p.look?.[0] || 0, ly = p.look?.[1] || 0;
    X.eyes.forEach((e) => { const z = 0.85 + op * 0.2; e.g.scale.set(z, z * (0.75 + op * 0.27), 1); const ps = p.pupil ?? 1; e.p.scale.set(ps, ps, 1); e.p.position.set(lx * 0.06, ly * 0.065, 0.066 - (lx * lx + ly * ly) * 0.018); e.hl.position.set(lx * 0.06 + 0.018, ly * 0.065 + 0.022, 0.083 - (lx * lx + ly * ly) * 0.018); const close = cl(bk + cl(1 - op) * 0.75); e.lid.rotation.x = lerp(-0.75, 1.5, close); e.lid.visible = close > 0.02; });
    X.brows.forEach((b, i) => { const s = i ? 1 : -1, w = p.brow || 0, up = p.browUp || 0; b.rotation.z = -s * w * 0.55; b.position.y = 0.575 + up * 0.10 + Math.abs(w) * 0.01 - (w < 0 ? 0.03 : 0); });
    const m = p.mouth ?? 0, wd = p.wide ?? 1; X.mouth.visible = m > 0.04; X.mouth.scale.set(wd * (0.72 + 0.28 * Math.min(1, m * 1.5)), 0.12 + m * 1.35, 1); X.mouth.position.y = 0.115 - m * 0.05; X.smile.visible = m <= 0.04; const sm = p.smile ?? 0.4; X.smile.rotation.z = sm >= 0 ? Math.PI * 1.1 : Math.PI * 0.1; X.smile.position.y = sm >= 0 ? 0.15 + 0.03 * sm : 0.06; X.smile.scale.set(1, 0.15 + Math.abs(sm) * 0.75, 1);
    if (X.beard) { X.beard.scale.set(1, 1 + m * 0.10, 1); X.beard.rotation.set((p.wind?.[1] || 0) * 0.25, 0, (p.wind?.[0] || 0) * 0.3); X.beard.position.y = -m * 0.05; }
    X.hair.rotation.set(p.wind?.[1] || 0, 0, p.wind?.[0] || 0); const fz = p.frizz || 0; X.hair.scale.set(1 + fz * 0.45, 1 + fz * 0.75 + (p.hairUp || 0), 1 + fz * 0.45);
    skin.color.copy(sk0).lerp(soot, p.soot || 0); nose.material.color.copy(no0).lerp(soot, (p.soot || 0) * 0.8);
    X.arms.forEach((a, i) => { const s = i ? 1 : -1, t = (i ? p.R : p.L) || [s * 0.62, 0.55, 0.12]; const A = V(s * 0.37 * W, 1.03, 0.02), T = V(...t), E = elbow(A, T, 0.42, 0.42, V(s * 0.8, -0.55, -0.6)); limb(a.u, A, E, 0.085); limb(a.l, E, T, 0.076); a.h.position.copy(T); const d = T.clone().sub(E).normalize(); a.h.quaternion.setFromUnitVectors(V(0, 1, 0), d); const hr2 = (i ? p.Rh : p.Lh) || 0; a.h.rotateY(hr2); const c = (i ? p.Rg : p.Lg) ?? 0.35; a.fs.forEach((f, k) => { f.rotation.x = c * 1.9; f.position.set((k - 1) * 0.06, 0.125 - Math.abs(k - 1) * 0.012 - c * 0.035, 0.01 + c * 0.075); }); a.h.position.addScaledVector(d, 0.06); });
    X.legs.forEach((l, i) => { const s = i ? 1 : -1, t = (i ? p.FR : p.FL) || [s * 0.2, 0, 0.02]; const A = V(s * 0.19 * W + (p.sway || 0), 0.40 + by, 0), T = V(t[0], t[1] + 0.09, t[2]); const K = elbow(A, T, 0.27, 0.27, V(s * 0.25, 0, 1)); limb(l.u, A, K, 0.10); limb(l.l, K, T, 0.085); l.f.position.copy(T).add(V(0, -0.03, 0)); l.f.rotation.set(t[3] || 0, s * 0.18, 0); });
  };
  // where the hand is in the world (to hold things)
  G.userData.hand = (i) => { G.updateMatrixWorld(true); return X.arms[i].h.getWorldPosition(V(0, 0, 0)); }; G.userData.handG = (i) => X.arms[i].h;
  G.userData.X = X; G.userData.pose(); return G;
}

// feet and body bounce for a run / walk; k = phase in steps
export function run(k, o = {}) { const st = o.stride ?? 0.42, li = o.lift ?? 0.34, f = (q) => { q = ((q % 1) + 1) % 1; return q < 0.45 ? [0, lerp(st, -st, q / 0.45), 0] : [Math.sin((q - 0.45) / 0.55 * Math.PI) * li, lerp(-st, st, ss(0.45, 1, q)), (1 - ss(0.45, 1, q)) * 1.1 - 0.35 * Math.sin((q - 0.45) / 0.55 * Math.PI)]; }; const a = f(k / 2), b = f(k / 2 + 0.5); return { FL: [-0.17, a[0], a[1], a[2]], FR: [0.17, b[0], b[1], b[2]], up: Math.abs(Math.sin(k * Math.PI)) * (o.bounce ?? 0.09), tilt: Math.sin(k * Math.PI) * 0.06 }; }
