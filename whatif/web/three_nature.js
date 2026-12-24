// Water, land, mountains, sky and weather shared by every 3D world.
import * as THREE from './lib/three.module.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

// ---- tiling textures, made once: NT = soft noise / cells / ridges / fine grain, WT = wave slopes + height ----
let _nt = null, _wt = null;
function dataTex(n, d) { const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }
export function noiseT() {
  if (_nt) return _nt; const n = 512, d = new Uint8Array(n * n * 4), r = seeded(77), P = 256, tb = new Float32Array(P * P); for (let i = 0; i < tb.length; i++) tb[i] = r();
  const vn = (x, y, p, o) => { const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10); fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10); const g = (a, b) => tb[(((b % p) + p) % p + o * 17) % P * P + (((a % p) + p) % p + o * 31) % P]; const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), e = g(xi + 1, yi + 1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + e) * fx * fy; };
  const C = 26, cx = new Float32Array(C * C), cy = new Float32Array(C * C), cr = new Float32Array(C * C); for (let i = 0; i < C * C; i++) { cx[i] = r(); cy[i] = r(); cr[i] = 0.45 + r() * 0.55; }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = i / n, v = j / n; let f = 0, a = 0.5, rg = 0, s = 0; for (let k = 0; k < 5; k++) { const p = 6 << k, q = vn(u * p, v * p, p, k); f += a * q; rg += a * (1 - Math.abs(2 * vn(u * p, v * p, p, k + 7) - 1)); s += a; a *= 0.5; }
    let m = 9; const X = u * C, Y = v * C, xi = Math.floor(X), yi = Math.floor(Y); for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const q = ((yi + b + C) % C) * C + (xi + c + C) % C, dx = xi + c + cx[q] - X, dy = yi + b + cy[q] - Y; m = Math.min(m, Math.sqrt(dx * dx + dy * dy) / cr[q]); }
    const o = (j * n + i) * 4; d[o] = Math.min(255, f / s * 255); d[o + 1] = Math.min(255, m * 200); d[o + 2] = Math.min(255, rg / s * 255); d[o + 3] = 255 * (0.6 * vn(u * 128, v * 128, 128, 3) + 0.4 * vn(u * 256, v * 256, 256, 5)); }
  return (_nt = dataTex(n, d));
}
export function waveT() { // sum of wind-driven waves whose wavelengths tile exactly
  if (_wt) return _wt; const n = 256, d = new Uint8Array(n * n * 4), r = seeded(9), w = []; for (let k = 0; k < 64; k++) { const m = 2 + 26 * Math.pow(r(), 1.7), a = 0.55 + (r() + r() + r() - 1.5) * 1.15; const kx = Math.round(Math.cos(a) * m), ky = Math.round(Math.sin(a) * m); if (!kx && !ky) continue; const L = Math.hypot(kx, ky); w.push([kx, ky, r() * 6.283, Math.pow(L, -1.35), L]); }
  const H = new Float32Array(n * n), X = new Float32Array(n * n), Y = new Float32Array(n * n); let mh = 0, ms = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let h = 0, x = 0, y = 0; for (const [kx, ky, p, a] of w) { const q = (kx * i + ky * j) / n * 6.28318 + p, c = Math.cos(q); h += a * Math.sin(q); x += a * kx * c; y += a * ky * c; } const o = j * n + i; H[o] = h; X[o] = x; Y[o] = y; mh = Math.max(mh, Math.abs(h)); ms = Math.max(ms, Math.abs(x), Math.abs(y)); }
  for (let o = 0; o < n * n; o++) { d[o * 4] = 127.5 + 127 * X[o] / ms; d[o * 4 + 1] = 127.5 + 127 * Y[o] / ms; d[o * 4 + 2] = 127.5 + 127 * H[o] / mh; d[o * 4 + 3] = 255; }
  return (_wt = dataTex(n, d));
}

// ---- water: rolling surface, planar reflection, depth colour, shore foam, whitecaps, wakes, rain rings ----
export function water(scene, size, y, col, env) {
  const seg = size > 400 ? 200 : size > 60 ? 100 : 24, g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2);
  const base = new THREE.Color(col), hsl = {}; base.getHSL(hsl); const deep = new THREE.Color().setHSL(hsl.h, Math.min(1, hsl.s * 1.05), hsl.l * 0.42), shal = new THREE.Color().setHSL(hsl.h - 0.035, Math.min(1, hsl.s * 0.9), Math.min(0.62, hsl.l * 1.55 + 0.08));
  const big = size > 400 ? 1 : size > 120 ? 0.6 : 0.22; const U = { uT: { value: 0 }, uN: { value: noiseT() }, uW: { value: waveT() }, uD: { value: null }, uR: { value: null }, uM: { value: new THREE.Matrix4() }, uBox: { value: new THREE.Vector4(0, 0, 1, 0) }, uY: { value: y }, uChop: { value: big }, uRef: { value: 0 }, uDeep: { value: deep }, uShal: { value: shal }, uWk: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uWl: { value: new Float32Array(6) }, uRain: { value: 0 } };
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.1, metalness: 0, envMap: env || null, envMapIntensity: 1, transparent: true }); m.userData.rough = 1;
  m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      uniform float uT, uChop; varying vec3 vP; varying vec4 vR; uniform mat4 uM;
      float swell(vec2 p){ return (sin(p.x * 0.11 + uT * 0.9) * 0.2 + sin(p.y * 0.15 + uT * 1.1 + p.x * 0.05) * 0.16 + sin(dot(p, vec2(0.29, 0.21)) + uT * 1.6) * 0.06) * uChop; }`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 w0 = modelMatrix * vec4(position, 1.0); w0.y += swell(w0.xz); vP = w0.xyz; vR = uM * vec4(w0.x, w0.y, w0.z, 1.0);`)
      .replace('#include <project_vertex>', 'vec4 mvPosition = viewMatrix * w0; gl_Position = projectionMatrix * mvPosition;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uT, uChop, uRef, uY, uRain; uniform sampler2D uN, uW, uD, uR; uniform vec4 uBox, uWk[6]; uniform float uWl[6]; uniform vec3 uDeep, uShal; varying vec3 vP; varying vec4 vR; float gFoam, gDep, gF; vec3 gN;
      vec2 sl(vec2 p, float s, vec2 v){ vec2 q = texture2D(uW, p / s + v * uT / s).xy; return (q - 0.5) * 2.0; }`)
      .replace('#include <color_fragment>', `
      vec2 p = vP.xz; float ds = length(vViewPosition), nr = 1.0 / (1.0 + ds * 0.02), nn = 1.0 / (1.0 + ds * 0.09);
      vec2 rp = vec2(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8);
      vec2 s = sl(p, 61.0, vec2(1.9, 1.2)) * 0.22 * uChop + sl(rp, 23.0, vec2(-1.1, 1.5)) * 0.2 * mix(0.35, 1.0, uChop) + sl(p + 7.0, 7.3, vec2(0.9, -0.6)) * 0.17 * nr + sl(rp + 3.0, 2.3, vec2(-0.5, 0.42)) * 0.11 * nn;
      if (uRain > 0.0 && ds < 60.0) { for (int k = 0; k < 2; k++) { vec2 q = p * (1.3 + float(k)) , c = floor(q); float rn = fract(sin(dot(c, vec2(12.98, 78.23)) + float(k)) * 43758.5), ph = fract(uT * 1.3 + rn); vec2 f = q - c - 0.5 - (vec2(rn, fract(rn * 7.3)) - 0.5) * 0.5; float l = length(f); s += normalize(f + 1e-4) * sin((l - ph * 0.5) * 44.0) * smoothstep(0.09, 0.0, abs(l - ph * 0.5)) * (1.0 - ph) * 0.5 * uRain * nn * 2.0; } }
      gN = normalize(vec3(-s.x, 1.0, -s.y));
      vec2 du = (p - uBox.xy) / uBox.z + 0.5; float bed = uBox.w > 0.5 && all(greaterThan(du, vec2(0.0))) && all(lessThan(du, vec2(1.0))) ? texture2D(uD, du).r : -30.0; gDep = max(0.0, vP.y - bed);
      vec4 nA = texture2D(uN, p * 0.09 + uT * 0.012), nB = texture2D(uN, p * 0.31 - uT * 0.02), nC = texture2D(uN, p * 0.011 + uT * 0.0015);
      float lace = smoothstep(0.42, 0.78, nB.g + (nA.r - 0.5) * 0.7);
      float bed2 = gDep + (nA.r - 0.5) * 0.5; float band = sin(bed2 * 5.2 + uT * 1.5 + nA.b * 3.0) * 0.5 + 0.5;
      float shore = smoothstep(0.55, 0.0, bed2) + smoothstep(1.7, 0.3, bed2) * band * band * 0.75; gFoam = clamp(shore * (0.45 + 0.75 * lace), 0.0, 1.0) * smoothstep(0.0, 0.05, gDep);
      float crest = texture2D(uW, p / 61.0 + vec2(1.9, 1.2) * uT / 61.0).b; gFoam = max(gFoam, smoothstep(0.66, 0.86, crest + (nC.r - 0.5) * 0.35) * smoothstep(0.4, 0.75, nA.g + (nB.r - 0.5) * 0.5 * nr) * smoothstep(0.7, 1.0, uChop) * smoothstep(2.0, 5.0, gDep) * 0.85 * (0.35 + nr));
      for (int k = 0; k < 6; k++) { float L = uWl[k]; if (L <= 0.0) continue; vec2 q = p - uWk[k].xy, hd = uWk[k].zw; float a = dot(q, hd) / L, b = abs(dot(q, vec2(-hd.y, hd.x))) / L; float hull = smoothstep(0.075, 0.0, abs(length(vec2(a * 0.98, b * 3.4)) - 0.52)) * 0.8; float back = -a - 0.35; float wd = 0.09 + back * 0.17; float arm = back > 0.0 ? smoothstep(0.075, 0.0, abs(b - wd)) * exp(-back * 0.8) : 0.0; float churn = back > 0.0 ? smoothstep(0.13, 0.0, b) * exp(-back * 0.7) * 0.9 : 0.0; gFoam = max(gFoam, clamp((hull + arm + churn) * (0.35 + 0.8 * lace), 0.0, 1.0)); }
      float dk = 1.0 - exp(-gDep * 0.42); vec3 body = mix(uShal, uDeep, dk); body *= 0.86 + 0.28 * nC.r; body += uShal * 0.35 * max(0.0, crest - 0.55) * uChop;
      float cau = gDep < 2.5 ? pow(1.0 - abs(texture2D(uN, p * 0.23 + s * 0.12 + uT * 0.014).r - texture2D(uN, p * 0.19 - s * 0.1 - uT * 0.017).r) * 3.2, 9.0) : 0.0; body += vec3(0.5, 0.52, 0.42) * clamp(cau, 0.0, 1.0) * smoothstep(2.4, 0.3, gDep) * 0.5;
      diffuseColor.rgb = mix(body, vec3(0.92, 0.95, 0.96), gFoam); diffuseColor.a = clamp(smoothstep(0.0, 0.12, gDep) * (0.34 + 0.75 * dk) + gFoam, 0.0, 1.0);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.1 + 0.16 * (1.0 - nr), 0.9, gFoam);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);')
      .replace('#include <envmap_physical_pars_fragment>', '#include <envmap_physical_pars_fragment>')
      .replace('#include <opaque_fragment>', `
      { vec3 vv = normalize(vViewPosition); float nv = clamp(dot(normalize(mix(vec3(0.0,1.0,0.0), gN, 0.55)), inverseTransformDirection(vv, viewMatrix)), 0.0, 1.0); gF = (0.03 + 0.97 * pow(1.0 - nv, 5.0)) * (1.0 - gFoam * 0.85) * smoothstep(0.0, 0.25, gDep);
        if (uRef > 0.5) { vec2 ru = vR.xy / vR.w + gN.xz * vec2(0.055, 0.12) * (0.35 + 0.65 * nr); vec3 rc = texture2D(uR, clamp(ru, 0.002, 0.998)).rgb; vec3 sp = reflectedLight.directSpecular; outgoingLight = mix(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, rc, gF) + sp; }
        diffuseColor.a = max(diffuseColor.a, gF); }
      #include <opaque_fragment>`); };
  const w = new THREE.Mesh(g, m); w.position.y = y; w.receiveShadow = true; w.frustumCulled = false; w.renderOrder = 1; scene.add(w);
  w.userData.water = U; w.userData.size = size; (scene.userData.waters ||= []).push(w); w.userData.tick = (t) => { U.uT.value = t; }; return w;
}
function bedMap(scene, w) { // height of the land under the water, baked once, so depth and foam follow the shore
  const h = scene.userData.h, U = w.userData.water; if (!h || U.uBox.value.w) return; w.updateMatrixWorld(); const S = Math.min(620, w.userData.size * Math.max(w.scale.x, w.scale.z)), n = S > 300 ? 420 : 200, cx = w.position.x, cz = w.position.z * (w.scale.z < 0.5 ? 1 : 1), d = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = h(cx + ((i + 0.5) / n - 0.5) * S, cz + ((j + 0.5) / n - 0.5) * S);
  const hf = new Uint16Array(n * n); for (let i = 0; i < d.length; i++) hf[i] = THREE.DataUtils.toHalfFloat(d[i]); const t = new THREE.DataTexture(hf, n, n, THREE.RedFormat, THREE.HalfFloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; U.uD.value = t; U.uBox.value.set(cx, cz, S, 1);
}
const _rt = {}, _vc = new THREE.PerspectiveCamera(), _pl = new THREE.Plane(), _cp = new THREE.Vector4(), _q = new THREE.Vector4();
function reflect(R, scene, cam, w, W, H) {
  const U = w.userData.water, y = w.position.y; if (cam.position.y < y + 0.15) { U.uRef.value = 0; return; } const rt = _rt.a ||= new THREE.WebGLRenderTarget(Math.round(W * 0.5), Math.round(H * 0.5), { type: THREE.HalfFloatType, samples: 0 });
  cam.updateMatrixWorld(); const f = V(0, 0, -1).transformDirection(cam.matrixWorld), up = V(0, 1, 0).transformDirection(cam.matrixWorld), p = cam.position; _vc.position.set(p.x, 2 * y - p.y, p.z); _vc.up.set(up.x, -up.y, up.z); _vc.lookAt(p.x + f.x, 2 * y - p.y - f.y, p.z + f.z); _vc.near = cam.near; _vc.far = cam.far; _vc.updateMatrixWorld(); _vc.projectionMatrix.copy(cam.projectionMatrix);
  U.uM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(_vc.projectionMatrix).multiply(_vc.matrixWorldInverse);
  _pl.setFromNormalAndCoplanarPoint(V(0, 1, 0), V(0, y - 0.25, 0)).applyMatrix4(_vc.matrixWorldInverse); _cp.set(_pl.normal.x, _pl.normal.y, _pl.normal.z, _pl.constant); const e = _vc.projectionMatrix.elements; _q.set((Math.sign(_cp.x) + e[8]) / e[0], (Math.sign(_cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _cp.multiplyScalar(2 / _cp.dot(_q)); e[2] = _cp.x; e[6] = _cp.y; e[10] = _cp.z + 1; e[14] = _cp.w; _vc.projectionMatrixInverse.copy(_vc.projectionMatrix).invert();
  const vis = scene.userData.waters.map((q) => q.visible); scene.userData.waters.forEach((q) => { q.visible = false; }); R.setRenderTarget(rt); R.clear(); R.render(scene, _vc); R.setRenderTarget(null); scene.userData.waters.forEach((q, i) => { q.visible = vis[i]; }); U.uR.value = rt.texture; U.uRef.value = 1;
}

// ---- land ----
export function ground(mesh) { mesh.userData.ground = 1; return mesh; }
export const groundGLSL = {
  pars: `uniform sampler2D uN; uniform vec4 uWx; uniform float uWy; varying vec3 vWp; float gH, gWet;`,
  col: `{ vec3 gw = normalize(inverseTransformDirection(normalize(vNormal), viewMatrix)); if (gw.y < 0.0) gw = -gw; vec2 p = vWp.xz; float ds = length(vViewPosition), n1 = 1.0 / (1.0 + ds * 0.03), n2 = 1.0 / (1.0 + ds * 0.1);
      vec4 a = texture2D(uN, p * 0.0085), b = texture2D(uN, p * 0.043 + 0.31), c = texture2D(uN, p * 0.19 + 0.7), d = texture2D(uN, p * 0.71), e = texture2D(uN, p * 3.1 + 0.13), f = texture2D(uN, p * 9.7 + 0.5); float n3 = 1.0 / (1.0 + ds * 0.35); vec3 bc = diffuseColor.rgb; float lum = dot(bc, vec3(0.3, 0.6, 0.1));
      float dry = smoothstep(0.36, 0.64, a.r * 0.55 + b.r * 0.45); bc = mix(bc * vec3(0.74, 0.84, 0.68), bc * vec3(1.16, 1.06, 0.86), dry); bc *= 0.72 + 0.56 * b.r; bc *= 1.0 + (c.r - 0.5) * 0.7 * n1 + (d.a - 0.5) * 0.45 * n2 + (e.r - 0.5) * 0.5 * n2 + (f.a - 0.5) * 0.6 * n3;
      float sl = 1.0 - gw.y; float rk = smoothstep(0.13, 0.3, sl + (b.r - 0.5) * 0.16 + (c.r - 0.5) * 0.08); float st = texture2D(uN, vec2((p.x + p.y) * 0.02, vWp.y * 0.13 + a.r * 0.6)).r, cr = texture2D(uN, vec2((p.x - p.y) * 0.07, vWp.y * 0.09)).b; vec3 rc = mix(vec3(lum), bc, 0.35) * vec3(0.98, 0.94, 0.88) * (0.5 + 0.75 * st) * (0.72 + 0.5 * cr); bc = mix(bc, rc, rk);
      float pb = (1.0 - smoothstep(0.05, 0.2, c.g + (d.r - 0.5) * 0.22 + (b.r - 0.5) * 0.5)) * smoothstep(0.42, 0.62, b.b + (a.r - 0.5) * 0.6) * n1; bc = mix(bc, vec3(lum) * vec3(1.18, 1.12, 1.02) * (0.7 + 0.6 * d.r), pb * 0.75 * (1.0 - rk));
      gH = (c.r * 0.7 + d.r * 0.2 * n2 + e.r * 0.09 * n2 + f.r * 0.035 * n3 + pb * 0.6 + rk * (st * 1.4 + cr * 0.9)) * (0.35 + 0.65 * n1);
      gWet = max(smoothstep(0.42, 0.02, vWp.y - uWy + (b.r - 0.5) * 0.3), uWx.x * (0.45 + 0.55 * smoothstep(0.62, 0.42, b.r))); bc *= 1.0 - 0.45 * gWet; bc = mix(bc, vec3(0.86, 0.9, 0.95), uWx.y * smoothstep(0.35, 0.6, gw.y - 0.35 + (c.r - 0.5) * 0.5)); diffuseColor.rgb = bc; }`,
};
export function mountains(scene, r, nz, col, rad = 380, n = 26, h = 60) { // a real range: ridges, valleys, snow line, haze
  const A = 420, B = 30, g = new THREE.BufferGeometry(), P = [], C = [], I = [], b = new THREE.Color(col), sn = h > 74 ? 0.62 : h > 62 ? 0.8 : 2, o = r() * 90, rg = (x, y) => { let s = 0, a = 0.55, f = 1, w = 1; for (let k = 0; k < 5; k++) { let q = 1 - Math.abs(2 * nz(x * f + k * 13, y * f + 5, 1) - 1); q *= q; s += a * q * w; w = Math.min(1, q * 1.6); f *= 2.1; a *= 0.52; } return s; };
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const an = i / A * 6.28318, u = j / B, d = rad * 0.86 + u * rad * 0.75, lx = Math.cos(an), lz = Math.sin(an); const seam = 3.2, e = Math.sin(Math.min(1, u * 1.45) * 1.5708) * (u > 0.75 ? 1 - (u - 0.75) * 1.2 : 1), big = 0.35 + 0.95 * nz(lx * 1.7 + o, lz * 1.7 + 4, 2); const y = -9 + h * 1.55 * e * big * (0.12 + 1.25 * rg(lx * seam * (1 + u * 0.7) + o, lz * seam * (1 + u * 0.7) + 9)); P.push(lx * d, y, lz * d); const q = (y + 9) / (h * 1.5), v = 0.75 + 0.5 * nz(lx * 40 + o, lz * 40 + u * 20, 3); let c = [b.r * v, b.g * v, b.b * v]; const fo = Math.max(0, 0.3 - q) * 2.4; c = [c[0] * (1 - fo) + 0.13 * fo, c[1] * (1 - fo) + 0.19 * fo, c[2] * (1 - fo) + 0.09 * fo]; if (q > sn) { const s = Math.min(1, (q - sn) * 9); c = c.map((z) => z * (1 - s) + 0.86 * s); } C.push(...c); if (j < B && i < A) { const k = j * (A + 1) + i; I.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1); } }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })); m.userData.far = 1; scene.add(m); return m;
}

// ---- sky ----
export function skyDome(top, mid, low, sunDir, sunCol, sunSize = 0.9994) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, low: { value: new THREE.Color(low) }, sd: { value: sunDir.clone().normalize() }, sc: { value: new THREE.Color(sunCol) }, ss: { value: sunSize }, ct: { value: 0 }, cl: { value: 1 }, cv: { value: 0 }, dk: { value: 0 }, fl: { value: 0 }, nt: { value: noiseT() } },
    vertexShader: 'varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top, mid, low, sc, sd; uniform float ss, ct, cl, cv, dk, fl; uniform sampler2D nt; varying vec3 vd;
      float dens(vec2 q){ float a = texture2D(nt, q * 0.055).r, b = texture2D(nt, q * 0.17 + 0.37).r, c = texture2D(nt, q * 0.49 + a * 0.12).b, w = texture2D(nt, q * 0.11 + 0.6).g; return a * 0.62 + b * 0.24 + c * 0.13 + (0.45 - w) * 0.16; }
      void main(){ vec3 d3 = normalize(vd); float h = d3.y; vec3 c = h > 0.0 ? mix(mid, top, pow(clamp(h,0.0,1.0), 0.55)) : mix(mid, low, clamp(-h*4.0,0.0,1.0));
        float d = dot(d3, sd); float hz = exp(-abs(h) * 7.0); c += sc * pow(max(d,0.0), 6.0) * hz * 0.22;
        c += (sc * pow(max(d,0.0), 18.0) * 0.5 + sc * pow(max(d,0.0), 300.0) * 1.2) * (1.0 - dk * 0.9);
        c = mix(c, vec3(1.0,0.98,0.9) * 3.0, smoothstep(ss - 0.0004, ss, d) * (1.0 - dk)); c = mix(c, vec3(dot(c, vec3(0.33))) * vec3(0.52, 0.57, 0.64), dk * 0.8);
        if (cl > 0.0 && h > 0.008) { vec2 v = d3.xz / (h + 0.1), v2 = d3.xz / (h + 0.3), wd = vec2(ct * 0.02, ct * 0.008); float day = clamp(dot(mid + top, vec3(0.5)) * 1.5 - 0.06, 0.035, 1.0);
          float ci = texture2D(nt, vec2(v.x * 0.03 + v.y * 0.012, v.y * 0.11 - v.x * 0.03) + wd * 0.05).b * texture2D(nt, v * 0.05 + 0.2).r; c = mix(c, (vec3(1.0) * 0.7 + sc * 0.4) * day, smoothstep(0.34, 0.62, ci) * 0.4 * smoothstep(0.03, 0.3, h) * cl * (1.0 - dk));
          vec2 q = v2 * 1.9 + wd * 0.8; float n = dens(q), lo = 0.462 - cv * 0.17; float m = smoothstep(lo, lo + 0.085, n) * smoothstep(0.008, 0.11, h) * min(1.0, cl);
          vec2 sv = normalize(sd.xz + 1e-4); float s1 = dens(q + sv * 0.24), s2 = dens(q + sv * 0.62); float sh = clamp(((n - s1) * 5.0 + (n - s2) * 2.6) + 0.62 - (n - lo) * 1.5, 0.0, 1.0); float edge = 1.0 - smoothstep(lo, lo + 0.14, n);
          vec3 dark = mix(mid, top, 0.42) * 0.62 + 0.05 * day, lit = (vec3(1.02) * 0.82 + sc * 0.4) * day * mix(vec3(1.0), min(vec3(1.2), mid / max(0.05, max(mid.r, max(mid.g, mid.b)))), 0.42); vec3 k = mix(dark, lit, sh); k += sc * day * edge * pow(max(d, 0.0), 4.0) * 0.9; k = mix(k, vec3(0.2, 0.23, 0.28) * (0.55 + 0.9 * sh), dk * 0.85); k += vec3(0.7, 0.75, 1.0) * fl * (0.4 + n); k = mix(mix(c, mid, 0.5), k, smoothstep(0.02, 0.26, h)); c = mix(c, k, m * 0.94); }
        c += vec3(0.35, 0.4, 0.55) * fl * 0.5; gl_FragColor = vec4(c,1.0); }` });
  const s = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), m); s.userData.sky = 1; return s;
}

// ---- weather: e.wx = 'rain' | 'storm' | 'snow' | 'mist' | 'wind' ----
function precip(scene, kind) { const n = kind === 'snow' ? 2600 : 1700, r = seeded(5), B = []; for (let i = 0; i < n; i++) B.push([r(), r(), r(), 0.7 + r() * 0.6]); const g = new THREE.BufferGeometry(); const snow = kind === 'snow'; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * (snow ? 3 : 6)), 3)); let o;
  if (snow) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,0.7)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); o = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 0.11, transparent: true, depthWrite: false, color: '#ffffff', opacity: 0.9 })); } else o = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#c4d4e4', transparent: true, opacity: 0.34, depthWrite: false })); o.frustumCulled = false; o.renderOrder = 5; scene.add(o);
  return { o, tick(t, cam) { const a = g.attributes.position.array, S = snow ? [26, 14, 26] : [22, 16, 24], f = V(0, 0, -1).transformDirection(cam.matrixWorld), cx = cam.position.x + f.x * 11, cy = cam.position.y, cz = cam.position.z + f.z * 11; const fr = (v) => v - Math.floor(v); for (let i = 0; i < n; i++) { const [x, y, z, s] = B[i], v = snow ? 1.3 * s : 15 * s, wx = snow ? 0.9 : 3.2; const X = cx + (fr(x + t * wx / S[0] - cx / S[0]) - 0.5) * S[0] + (snow ? Math.sin(t * 1.4 + i) * 0.35 : 0), Y = cy + (fr(y - t * v / S[1] - cy / S[1]) - 0.5) * S[1], Z = cz + (fr(z - cz / S[2]) - 0.5) * S[2]; if (snow) { a[i * 3] = X; a[i * 3 + 1] = Y; a[i * 3 + 2] = Z; } else { const L = 0.5 * s; a.set([X, Y, Z, X - L * 0.21, Y + L, Z], i * 6); } } g.attributes.position.needsUpdate = true; } }; }
const WXS = { rain: { cv: 0.75, dk: 0.75, sun: 0.28, hemi: 0.95, fog: 2.0, col: '#8f9ca8', wet: 1, rain: 1, wind: 1.7 }, storm: { cv: 1, dk: 1, sun: 0.12, hemi: 0.75, fog: 2.6, col: '#5c6672', wet: 1, rain: 1, wind: 3, chop: 1.8, bolt: 1 }, snow: { cv: 0.7, dk: 0.45, sun: 0.5, hemi: 1.1, fog: 2.4, col: '#c8d2dc', white: 1, snow: 1, wind: 0.8 }, mist: { cv: 0.35, dk: 0.25, sun: 0.6, hemi: 1.05, fog: 3.6, col: '#d4d8d8', wind: 0.4 }, wind: { cv: 0.3, sun: 1, hemi: 1, fog: 1.1, wind: 2.6, chop: 1.4 } };
export const wxUniforms = () => ({ uN: { value: noiseT() }, uWx: { value: new THREE.Vector4() }, uWy: { value: -999 }, uTm: { value: 0 }, uWind: { value: 1 } });
const _fc = new THREE.Color(), _fc2 = new THREE.Color();
export function drawNature(R, w, t, e, W, H) { // called instead of a plain render
  const s = w.scene, X = s.userData.wx ||= wxUniforms(), k = WXS[e.wx] || null, back = []; X.uTm.value = t; X.uWind.value = k ? k.wind : 1; X.uWx.value.set(k?.wet || 0, k?.white || 0, 0, 0); const set = (o, p, v) => { const old = o[p]; back.push(() => { o[p] = old; }); o[p] = v; };
  const sky = w.sky && w.sky.material.uniforms; if (sky && sky.cv) { let fl = 0; if (k?.bolt) { const q = t * 0.37, i = Math.floor(q), f = q - i, h = Math.abs(Math.sin(i * 91.7)) % 1; const d = f - 0.2 - h * 0.5; fl = d > 0 && d < 0.09 ? (Math.sin(d * 260) > -0.2 ? 1 : 0.2) * (1 - d / 0.09) : 0; } sky.cv.value = k?.cv || 0; sky.dk.value = k?.dk || 0; sky.fl.value = fl; if (k) s.traverse((o) => { if (o.isDirectionalLight) set(o, 'intensity', o.intensity * k.sun + fl * 5); if (o.isHemisphereLight) set(o, 'intensity', o.intensity * k.hemi + fl * 1.5); }); if (k) set(s, 'environmentIntensity', (s.environmentIntensity ?? 1) * (k.dk ? 0.75 : 1)); }
  if (k && s.fog) { set(s.fog, 'density', s.fog.density * k.fog); if (k.col) { const o = s.fog.color.clone(); back.push(() => s.fog.color.copy(o)); s.fog.color.lerp(_fc.set(k.col), 0.8); } }
  if (sky && s.fog) { const o = s.fog.color.clone(); back.push(() => s.fog.color.copy(o)); s.fog.color.lerp(_fc.copy(sky.mid.value).lerp(_fc2.set(k?.col || '#ffffff'), k ? 0.75 : 0.12), 0.5); }
  const pk = k?.rain ? 'rain' : k?.snow ? 'snow' : null; w.pr ||= {}; if (pk && !w.pr[pk]) w.pr[pk] = precip(s, pk); Object.entries(w.pr).forEach(([n, q]) => { q.o.visible = n === pk; if (n === pk) { w.cam.updateMatrixWorld(); q.tick(t, w.cam); } });
  const ws = (s.userData.waters || []).filter((q) => { let v = true; for (let p = q; p; p = p.parent) if (!p.visible) v = false; return v; }); if (ws.length) { X.uWy.value = Math.max(...ws.map((q) => q.position.y)); const wk = (s.userData.wakes || []).filter((o) => o.visible); ws.forEach((q) => { const U = q.userData.water; bedMap(s, q); U.uT.value = t; U.uRain.value = k?.rain || 0; U.uChop.value = (U.uChop.b ??= U.uChop.value) * (k?.chop || 1); for (let i = 0; i < 6; i++) { const o = wk[i]; if (!o) { U.uWl.value[i] = 0; continue; } o.updateMatrixWorld(); const m = o.matrixWorld.elements, l = Math.hypot(m[0], m[2]) || 1; U.uWk.value[i].set(m[12], m[14], m[0] / l, m[2] / l); U.uWl.value[i] = o.userData.wake * l; } });
    // reflect in the water nearest to where the camera looks
    const c = w.cam.position, q = ws.length === 1 ? ws[0] : ws.slice().sort((a, b) => Math.hypot(a.position.x - c.x, a.position.z - c.z) - a.userData.size / 2 - Math.hypot(b.position.x - c.x, b.position.z - c.z) + b.userData.size / 2)[0]; ws.forEach((x) => { x.userData.water.uRef.value = 0; }); reflect(R, s, w.cam, q, W, H); const au = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.render(s, w.cam); R.shadowMap.autoUpdate = au; } else R.render(s, w.cam);
  back.reverse().forEach((f) => f());
}
