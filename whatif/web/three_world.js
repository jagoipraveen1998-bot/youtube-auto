// Real 3D worlds for The Story of Us, rendered with three.js into an offscreen WebGL canvas
// and drawn into the 2D frame as one painter ("w3d"), so captions, HUD, grade and dissolves still apply.
import * as THREE from './lib/three.module.js';
import { beasts } from './three_beasts.js';
import { modern } from './three_modern.js';
import { late } from './three_late.js';
import { forms, palm as palmGeo, cypress as cypressLeaf, leafMat } from './three_forms.js';
import { water, mountains, skyDome, drawNature, groundGLSL, wxUniforms } from './three_nature.js';

const RW = 1080, RH = 1920;
let R = null;
const worlds = {};

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function renderer() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = RW; cv.height = RH;
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(RW, RH, false);
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  return R;
}

// soft round sprite / gradient textures drawn on a 2D canvas
function spriteTex(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); g.addColorStop(0, inner); g.addColorStop(0.25, inner.replace(/[\d.]+\)$/, '0.55)')); g.addColorStop(1, outer);
  x.fillStyle = g; x.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function noiseTex(w, h, paint) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function vnoise(r) { // cheap 2D value-noise function built from a seeded table
  const N = 256, p = new Float32Array(N * N); for (let i = 0; i < p.length; i++) p[i] = r();
  const at = (x, y) => p[((y & 255) * N) + (x & 255)];
  const sm = (t) => t * t * (3 - 2 * t);
  const n = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1); return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf; };
  return (x, y, o = 4) => { let s = 0, f = 1, amp = 0.5; for (let k = 0; k < o; k++) { s += n(x * f, y * f) * amp; f *= 2; amp *= 0.5; } return s; };
}

function dust(r, n, box, col, size) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), base = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { base[i * 3] = (r() - 0.5) * box[0]; base[i * 3 + 1] = r() * box[1]; base[i * 3 + 2] = -r() * box[2] + box[3]; }
  pos.set(base); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ map: spriteTex(col), size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, opacity: 0.9 });
  const p = new THREE.Points(g, m); p.userData = { base, n };
  p.userData.tick = (t) => { const a = g.attributes.position.array; for (let i = 0; i < n; i++) { a[i * 3] = base[i * 3] + Math.sin(t * 0.3 + i) * 0.6 + t * 0.15; a[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.21 + i * 1.7) * 0.5; a[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.17 + i) * 0.5; } g.attributes.position.needsUpdate = true; };
  return p;
}

function godRays(sunPos, col, count, r) {
  const grp = new THREE.Group();
  const tex = noiseTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); const g2 = x.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.5, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g2; x.fillRect(0, 0, w, h); });
  for (let k = 0; k < count; k++) {
    const m = new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, opacity: 0.16 + r() * 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }); m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vHy = (modelMatrix * vec4(position, 1.0)).y;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= smoothstep(0.0, 9.0, vHy - cameraPosition.y + 2.5);'); };
    const len = 260, pl = new THREE.Mesh(new THREE.PlaneGeometry(8 + r() * 22, len), m);
    pl.geometry.translate(0, -len / 2, 0);
    pl.rotation.z = (r() - 0.5) * 0.9; pl.rotation.x = -0.25 + (r() - 0.5) * 0.3; pl.rotation.y = (r() - 0.5) * 0.6;
    pl.userData.ph = r() * 6; grp.add(pl);
  }
  grp.userData.tick = (t) => grp.children.forEach((pl) => { pl.material.opacity = 0.14 + 0.10 * (0.5 + 0.5 * Math.sin(t * 0.6 + pl.userData.ph)); });
  return grp;
}

// ---------- worlds ----------
function jungle() {
  const r = rng(7), nz = vnoise(r), scene = new THREE.Scene();
  const sunDir = new THREE.Vector3(-0.16, 0.24, -1);
  const sky = skyDome('#3f7fd6', '#ffd29a', '#2a3b2a', sunDir, '#ffb060', 0.9988); scene.add(sky);
  scene.fog = new THREE.FogExp2('#d6bf96', 0.009);
  scene.add(new THREE.HemisphereLight('#bfe1ff', '#3b4a22', 0.9));
  const sun = new THREE.DirectionalLight('#ffd7a0', 3.2); sun.position.copy(sunDir).multiplyScalar(120); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, far: 400 }); sun.shadow.bias = -0.0005; scene.add(sun);
  // ground
  const gg = new THREE.PlaneGeometry(400, 400, 110, 110); gg.rotateX(-Math.PI / 2);
  const gp = gg.attributes.position; const gcol = new Float32Array(gp.count * 3);
  const hgt = (x, z) => nz(x * 0.02 + 10, z * 0.02 + 10) * 9 - 4 + nz(x * 0.15, z * 0.15, 2) * 0.8;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), y = hgt(x, z); gp.setY(i, y); const k = nz(x * 0.08, z * 0.08); gcol.set([0.16 + k * 0.12, 0.24 + k * 0.18, 0.08 + k * 0.05], i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(gcol, 3)); gg.computeVertexNormals();
  const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })); ground.receiveShadow = true; ground.userData.ground = 1; scene.userData.h = hgt; scene.add(ground);
  // river ribbon
  const rv = new THREE.Mesh(new THREE.PlaneGeometry(14, 400, 1, 1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#6aa0b8', roughness: 0.08, metalness: 0.6, transparent: true, opacity: 0.85 }));
  rv.position.set(9, -3.2, -100); rv.rotation.y = 0.12; scene.add(rv);
  const rivX = (z) => 9 + (z + 100) * 0.12, off = (x, z) => Math.abs(x - rivX(z)) < 9 || Math.abs(x) < 6;
  KIT.broad(scene, r, 230, [-110, 110, -240, 18], hgt, [15, 30], [0.29, 0.5, 0.25], off); KIT.broad(scene, r, 26, [-34, 34, -46, 14], hgt, [13, 20], [0.26, 0.5, 0.27], (x, z) => off(x, z) || Math.abs(x) < 8);
  KIT.cycads(scene, r, 60, [-40, 40, -70, 20], hgt, (x, z) => Math.abs(x) < 3 || Math.abs(x - rivX(z)) < 8, [2.2, 4.2]); KIT.scat(scene, r, KIT.fernGeo, 900, [-36, 36, -70, 22], hgt, [1.0, 2.4], [0.28, 0.52, 0.25], (x, z) => Math.abs(x) < 1.6 || Math.abs(x - rivX(z)) < 7.5); KIT.scat(scene, r, KIT.grassGeo, 2600, [-24, 24, -40, 22], hgt, [0.5, 1.3], [0.25, 0.46, 0.32], (x, z) => Math.abs(x - rivX(z)) < 7.4, { shadow: false });
  const sunPos = sunDir.clone().normalize().multiplyScalar(300);
  const rays = godRays(new THREE.Vector3(), '#ffd9a0', 14, r); scene.add(rays);
  const motes = dust(r, 1400, [60, 22, 70, 18], 'rgba(255,236,190,1)', 0.22); scene.add(motes);
  const cam = new THREE.PerspectiveCamera(50, RW / RH, 0.1, 2000);
  return { scene, cam, ticks: [motes.userData.tick, scene.children.find((o) => o.userData.tick && o.type === 'Group').userData.tick],
    move(t, e) { const z = 24 - t * (e.speed ?? 1.6); cam.position.set(Math.sin(t * 0.15) * 1.5, hgt(0, z) + 3.2 + Math.sin(t * 0.4) * 0.15, z); const tg = new THREE.Vector3(-10 + Math.sin(t * 0.1) * 2, hgt(0, z - 40) + 11, z - 60); cam.lookAt(tg);
      const fw = tg.clone().sub(cam.position).normalize(); const sd = fw.clone().add(new THREE.Vector3(0.06, 0.13, 0)).normalize();
      sky.material.uniforms.sd.value.copy(sd); sky.position.copy(cam.position); rays.position.copy(cam.position).addScaledVector(sd, 300);
      sun.position.copy(cam.position).addScaledVector(sd, 120); sun.target.position.copy(cam.position); sun.target.updateMatrixWorld(); } };
}

function stars() {
  const r = rng(11), scene = new THREE.Scene(); scene.background = new THREE.Color('#010208');
  // 3D star field with a Milky Way band
  const n = 26000, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), C = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const band = r() < 0.55; let th = r() * Math.PI * 2, ph = band ? (r() - 0.5) * 0.35 + (r() - 0.5) * 0.25 : Math.acos(2 * r() - 1) - Math.PI / 2; const d = 200 + r() * 600;
    const v = new THREE.Vector3(Math.cos(ph) * Math.cos(th), Math.sin(ph), Math.cos(ph) * Math.sin(th)).applyAxisAngle(new THREE.Vector3(1, 0, 0.4).normalize(), 1.0).multiplyScalar(d);
    pos.set([v.x, v.y, v.z], i * 3); const tcol = r(); C.setHSL(tcol < 0.2 ? 0.08 : tcol < 0.45 ? 0.6 : 0.12, tcol < 0.7 ? 0.7 : 0.1, 0.65 + r() * 0.3); col.set([C.r, C.g, C.b], i * 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.8, map: spriteTex(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  const bright = dust(r, 260, [900, 600, 900, 300], 'rgba(220,235,255,1)', 7); bright.position.y = -300; scene.add(bright);
  // nebula clouds: additive sprites tinted along the band
  const nt = spriteTex('rgba(255,255,255,0.6)', 'rgba(255,255,255,0)', 256);
  const tints = ['#5b3bd6', '#d64b8f', '#2f8fd6', '#e0884a'];
  for (let k = 0; k < 60; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nt, color: tints[k % 4], transparent: true, opacity: 0.10 + r() * 0.12, depthWrite: false, blending: THREE.AdditiveBlending }));
    const th = r() * Math.PI * 2; const v = new THREE.Vector3(Math.cos(th), (r() - 0.5) * 0.25, Math.sin(th)).applyAxisAngle(new THREE.Vector3(1, 0, 0.4).normalize(), 1.0).multiplyScalar(500); sp.position.copy(v); const s = 120 + r() * 260; sp.scale.set(s, s, 1); scene.add(sp); }
  // a planet with a procedural surface and a glowing atmosphere rim
  const nz = vnoise(r);
  const surf = noiseTex(1024, 512, (x, w, h) => { const id = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = nz(i / 70, j / 70, 5), o = (j * w + i) * 4; const lat = Math.abs(j / h - 0.5) * 2; const land = v > 0.53; let c = land ? (v > 0.66 ? [150, 125, 90] : [70 + v * 40, 95 + v * 50, 45]) : [10, 35 + v * 40, 80 + v * 70]; if (lat > 0.86) c = [235, 240, 245]; id.data.set([c[0], c[1], c[2], 255], o); } x.putImageData(id, 0, 0); });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(40, 96, 64), new THREE.MeshStandardMaterial({ map: surf, roughness: 0.55, metalness: 0.05 }));
  planet.position.set(10, -38, -150); scene.add(planet);
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(40.6, 96, 64), new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, alphaMap: noiseTex(1024, 512, (x, w, h) => { const id = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = nz(i / 40 + 50, j / 40 + 50, 5); const a = Math.max(0, (v - 0.5) * 4) * 255; id.data.set([a, a, a, 255], (j * w + i) * 4); } x.putImageData(id, 0, 0); }), color: '#ffffff' }));
  clouds.position.copy(planet.position); scene.add(clouds);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(41.6, 96, 64), new THREE.ShaderMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
    vertexShader: 'varying vec3 vn; varying vec3 vp; void main(){ vn = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vp = mv.xyz; gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'varying vec3 vn; varying vec3 vp; void main(){ float f = pow(1.0 - abs(dot(normalize(-vp), vn)), 2.5); gl_FragColor = vec4(0.35,0.65,1.0,1.0)*f*0.75; }' }));
  atm.position.copy(planet.position); scene.add(atm);
  scene.add(new THREE.AmbientLight('#223', 0.25)); const sl = new THREE.DirectionalLight('#fff4e0', 3.5); sl.position.set(-200, 60, 80); scene.add(sl);
  const cam = new THREE.PerspectiveCamera(55, RW / RH, 0.1, 3000);
  return { scene, cam, ticks: [], move(t, e) { planet.rotation.y = t * 0.05; clouds.rotation.y = t * 0.065; cam.position.set(0, 0, 40 - t * 1.2); cam.rotation.set(0.05 + t * 0.004, t * 0.012, 0); } };
}


// ---------- shared kit for the ancient-world places ----------
const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _P = new THREE.Vector3(), _E = new THREE.Euler();
function std(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o }); }
function shadowSun(scene, dir, col, power, span = 70) {
  const sun = new THREE.DirectionalLight(col, power); sun.position.copy(dir).normalize().multiplyScalar(150); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, far: 500 }); sun.shadow.bias = -0.0006;
  scene.add(sun); scene.add(sun.target); return sun;
}
function envFromSky(sky) { const sc = new THREE.Scene(); sc.add(sky.clone()); const pm = new THREE.PMREMGenerator(renderer()); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture; }
function terrain(scene, size, seg, hfn, cfn, rough = 0.95) { scene.userData.h = hfn;
  const gg = new THREE.PlaneGeometry(size, size, seg, seg); gg.rotateX(-Math.PI / 2);
  const gp = gg.attributes.position, col = new Float32Array(gp.count * 3);
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), y = hfn(x, z); gp.setY(i, y); col.set(cfn(x, z, y), i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(col, 3)); gg.computeVertexNormals();
  const m = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough })); m.userData.ground = 1; m.receiveShadow = true; scene.add(m); return m;
}
function column(h = 10, r = 0.55, col = '#e8dcc4', flutes = 20) {
  const g = new THREE.Group(), m = std(col, { roughness: 0.7 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.86, r, h, flutes, 1), m); shaft.position.y = h / 2; g.add(shaft);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.25, r * 0.9, r * 0.5, flutes), m); cap.position.y = h + r * 0.25; g.add(cap);
  const ab = new THREE.Mesh(new THREE.BoxGeometry(r * 2.8, r * 0.4, r * 2.8), m); ab.position.y = h + r * 0.7; g.add(ab);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.25, r * 1.35, r * 0.4, flutes), m); base.position.y = r * 0.2; g.add(base);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
}
function temple(colsX = 8, colsZ = 13, sp = 3.2, h = 10, col = '#ece2cc') {
  const g = new THREE.Group(), m = std(col, { roughness: 0.7 }), W = (colsX - 1) * sp, D = (colsZ - 1) * sp;
  for (let k = 0; k < 3; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(W + 6 - k * 1.2, 0.7, D + 6 - k * 1.2), m); st.position.y = 0.35 + k * 0.7; g.add(st); }
  const y0 = 2.1;
  for (let i = 0; i < colsX; i++) for (let j = 0; j < colsZ; j++) { if (i > 0 && i < colsX - 1 && j > 0 && j < colsZ - 1) continue; const c = column(h, 0.75, col); c.position.set(-W / 2 + i * sp, y0, -D / 2 + j * sp); g.add(c); }
  const arch = new THREE.Mesh(new THREE.BoxGeometry(W + 2.4, 1.6, D + 2.4), m); arch.position.y = y0 + h + 1.6; g.add(arch);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(W + 2.6, 0.5, D + 2.6), std('#c9b48f')); fr.position.y = y0 + h + 2.6; g.add(fr);
  const sh = new THREE.Shape(); sh.moveTo(-(W + 2.6) / 2, 0); sh.lineTo((W + 2.6) / 2, 0); sh.lineTo(0, 3.2); sh.closePath();
  const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: D + 2.6, bevelEnabled: false }), std('#b86a4a', { roughness: 0.9 })); ped.position.set(0, y0 + h + 2.85, -(D + 2.6) / 2); g.add(ped);
  const cella = new THREE.Mesh(new THREE.BoxGeometry(W - 3, h, D - 5), std('#d9ccb2')); cella.position.y = y0 + h / 2; g.add(cella);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
}
let _cyp = null, KIT = null;
function cypressGeo() { return _cyp || (_cyp = cypressLeaf()); // narrow column of small leaf cards, centred like the old cone (height 11)
  if (_cyp) return _cyp; const v = [], n = [], c = [], ix = [], r = rng(33);
  for (let k = 0; k < 900; k++) { const u = r(), a = r() * 6.283, R1 = 1.25 * Math.pow(Math.sin(Math.min(1, u * 0.93 + 0.07) * 3.1416), 0.62) * (1.05 - u * 0.45), q = R1 * (0.6 + r() * 0.45), y = -4.7 + u * 10.4, i = v.length / 3, w = 0.16 + r() * 0.14, h = 0.55 + r() * 0.5, ca = Math.cos(a), sa = Math.sin(a), g = (0.5 + 0.6 * q / 1.3) * (0.8 + r() * 0.4);
    v.push(ca * q - sa * w, y, sa * q + ca * w, ca * q + sa * w, y, sa * q - ca * w, ca * q * 0.8, y + h, sa * q * 0.8); for (let j = 0; j < 3; j++) { n.push(ca, 0.4, sa); c.push(0.1 * g, 0.19 * g, 0.07 * g); } ix.push(i, i + 1, i + 2); }
  const b = v.length / 3; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, d = (k + 1) / 7 * 6.283; const i = v.length / 3; [[a, -5.6], [d, -5.6], [d, -3.6], [a, -3.6]].forEach(([q, y]) => { v.push(Math.cos(q) * 0.2, y, Math.sin(q) * 0.2); n.push(Math.cos(q), 0, Math.sin(q)); c.push(0.12, 0.07, 0.04); }); ix.push(i, i + 2, i + 1, i, i + 3, i + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.userData.wind = 0.0016; return (_cyp = g);
}
function houses(scene, r, n, area, hfn, opts = {}) {
  const op = opts.plain ? null : new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std('#ffffff', { roughness: 0.9 }), n * 13); let o = 0; const q0 = rng(17), put3 = (x, y, z, ry, lx, ly, lz, w, h, d, col) => { const ca = Math.cos(ry), sa = Math.sin(ry); _M.compose(_P.set(x + lx * ca + lz * sa, y + ly, z - lx * sa + lz * ca), _Q.setFromEuler(_E.set(0, ry, 0)), _S.set(w, h, d)); op.setMatrixAt(o, _M); op.setColorAt(o++, C.set(col)); };
  const box = new THREE.BoxGeometry(1, 1, 1), im = new THREE.InstancedMesh(box, std('#ffffff', { roughness: 0.95 }), n), C = new THREE.Color();
  const roofG = new THREE.ConeGeometry(0.75, 0.5, 4); roofG.rotateY(Math.PI / 4); const roofs = opts.gable ? new THREE.InstancedMesh(roofG, std('#ffffff', { roughness: 0.9 }), n) : null;
  let k = 0, ry0 = 0;
  for (let t = 0; t < n * 4 && k < n; t++) { const x = area[0] + r() * (area[1] - area[0]), z = area[2] + r() * (area[3] - area[2]); if (opts.skip && opts.skip(x, z)) continue;
    const w = 3 + r() * 4, d = 3 + r() * 4, h = 2.5 + r() * (opts.tall || 3), y = hfn(x, z);
    _M.compose(_P.set(x, y + h / 2 - 0.3, z), _Q.setFromEuler(_E.set(0, ry0 = (opts.rot ?? 0) + (r() - 0.5) * 0.3, 0)), _S.set(w, h, d)); im.setMatrixAt(k, _M);
    im.setColorAt(k, C.set(opts.cols[Math.floor(r() * opts.cols.length)]).multiplyScalar(0.85 + r() * 0.25));
    if (roofs) { _M.compose(_P.set(x, y + h + 0.95, z), _Q.setFromEuler(_E.set(0, (opts.rot ?? 0), 0)), _S.set(w * 1.35, 2.2, d * 1.35)); roofs.setMatrixAt(k, _M); roofs.setColorAt(k, C.set('#b5654a').multiplyScalar(0.85 + r() * 0.3)); }
    if (op) { const dk = '#2a1c12', b = y - 0.3, dx = (q0() - 0.5) * w * 0.4; put3(x, b, z, ry0, dx, 0.95, d / 2, 0.95, 1.9, 0.1, ['#5a3a20', '#4a3020', '#3a4a4a'][Math.floor(q0() * 3)]); const wy = h > 3.6 ? h - 1.1 : 1.75; [-0.32, 0.32].forEach((f) => { if (h > 3.6 || Math.abs(f * w - dx) > 1) put3(x, b, z, ry0, f * w, wy, d / 2, 0.55, 0.75, 0.1, dk); }); [-1, 1].forEach((s) => [-0.25, 0.25].forEach((f) => put3(x, b, z, ry0, s * w / 2, wy, f * d, 0.1, 0.7, 0.5, dk)));
      if (!roofs) { const pc = '#' + C.set(opts.cols[0]).multiplyScalar(0.9).getHexString(); [[0, 1, w, 0.18], [0, -1, w, 0.18], [1, 0, 0.18, d], [-1, 0, 0.18, d]].forEach(([a, c, ww, dd]) => put3(x, b, z, ry0, a * (w / 2 - 0.09), h + 0.12, c * (d / 2 - 0.09), ww, 0.34, dd, pc)); } }
    k++; }
  if (op) { op.count = o; op.castShadow = op.receiveShadow = true; scene.add(op); }
  im.count = k; im.castShadow = im.receiveShadow = true; scene.add(im); if (roofs) { roofs.count = k; roofs.castShadow = true; scene.add(roofs); }
}
function palmLeaf() { return palmGeo(); // drooping fronds (built upside down: trees() flips palms over)
  const v = [], idx = []; for (let k = 0; k < 13; k++) { const a = k / 13 * 6.283 + (k % 2) * 0.12, dr = 0.75 + (k % 3) * 0.35, ca = Math.cos(a), sa = Math.sin(a), b0 = v.length / 3;
    for (let j = 0; j <= 7; j++) { const q = j / 7, R1 = q * 1.05, y = -0.75 * Math.sin(q * 2.2) * 0.6 + dr * q * q * 1.3, w = 0.15 * Math.sin(Math.min(1, q * 1.15 + 0.12) * 3.0) + 0.012; v.push(ca * R1 - sa * w, y + w * 0.9, sa * R1 + ca * w, ca * R1, y, sa * R1, ca * R1 + sa * w, y + w * 0.9, sa * R1 - ca * w); if (j < 7) for (let c = 0; c < 2; c++) { const i = b0 + j * 3 + c; idx.push(i, i + 1, i + 3, i + 1, i + 4, i + 3); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function trees(scene, r, n, area, hfn, kind, skip) {
  if (kind !== 'palm' && KIT) { const ol = kind === 'olive'; KIT.broad(scene, r, n, area, hfn, ol ? [4.5, 8] : [8, 14], ol ? [0.21, 0.27, 0.36] : [0.27, 0.45, 0.27], skip); return; }
  const leafG = new THREE.SphereGeometry(1, 14, 10), trunkG = new THREE.CylinderGeometry(0.25, 0.45, 1, 7);
  const tr = new THREE.InstancedMesh(trunkG, std(kind === 'palm' ? '#8a6a48' : '#5e4a36', { roughness: 1 }), n), lv = new THREE.InstancedMesh(kind === 'palm' ? palmLeaf() : leafG, kind === 'palm' ? leafMat('palm', { vertexColors: true }) : std('#ffffff', { roughness: 0.8, side: THREE.DoubleSide }), n * 4), C = new THREE.Color();
  let a = 0, b = 0;
  for (let t = 0; t < n * 4 && a < n; t++) { const x = area[0] + r() * (area[1] - area[0]), z = area[2] + r() * (area[3] - area[2]); if (skip && skip(x, z)) continue; const y = hfn(x, z);
    const h = kind === 'palm' ? 7 + r() * 5 : kind === 'olive' ? 2.5 + r() * 1.5 : 5 + r() * 6;
    _M.compose(_P.set(x, y + h / 2, z), _Q.setFromEuler(_E.set((r() - 0.5) * (kind === 'palm' ? 0.25 : 0.05), 0, (r() - 0.5) * (kind === 'palm' ? 0.25 : 0.05))), _S.set(kind === 'palm' ? 0.8 : 1, h, kind === 'palm' ? 0.8 : 1)); tr.setMatrixAt(a++, _M);
    const nl = kind === 'palm' ? 1 : 3;
    for (let j = 0; j < nl; j++) { const s = kind === 'palm' ? 4.2 : kind === 'olive' ? 1.8 + r() : 2.4 + r() * 2;
      _M.compose(_P.set(x + (kind === 'palm' ? 0 : (r() - 0.5) * 2), y + h + (kind === 'palm' ? 0 : r()), z + (kind === 'palm' ? 0 : (r() - 0.5) * 2)), _Q.setFromEuler(_E.set(kind === 'palm' ? Math.PI : 0, r() * 6, 0)), _S.set(s, kind === 'palm' ? s * 0.5 : s * 0.8, s)); lv.setMatrixAt(b, _M);
      lv.setColorAt(b++, C.setHSL(kind === 'olive' ? 0.2 : 0.26 + r() * 0.05, kind === 'olive' ? 0.25 : 0.5, kind === 'olive' ? 0.32 + r() * 0.08 : 0.2 + r() * 0.1)); } }
  tr.count = a; lv.count = b; tr.userData.sort = lv.userData.sort = 1; tr.castShadow = lv.castShadow = true; scene.add(tr, lv);
}
function ship(sailCol = '#efe4cc', stripe = '#b8402c') {
  const g = new THREE.Group();
  const hullG = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); hullG.scale(7, 2.2, 2);
  const hull = new THREE.Mesh(hullG, std('#6a4428', { roughness: 0.8 })); hull.position.y = 1.4; g.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(12, 0.3, 3.2), std('#8a5e3a')); deck.position.y = 1.4; g.add(deck);
  const post = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.25, 8, 16, Math.PI * 0.9), std('#6a4428')); post.position.set(6.8, 2.4, 0); post.rotation.z = -0.4; g.add(post);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 10, 8), std('#4a2e18')); mast.position.y = 6.2; g.add(mast);
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 9, 6), std('#4a2e18')); yard.rotation.z = Math.PI / 2; yard.position.y = 10.6; yard.rotation.y = Math.PI / 2; g.add(yard);
  const tex = noiseTex(256, 256, (x, w, h) => { x.fillStyle = sailCol; x.fillRect(0, 0, w, h); x.fillStyle = stripe; for (let k = 0; k < 4; k++) x.fillRect(18 + k * 64, 0, 26, h); x.fillStyle = 'rgba(0,0,0,0.08)'; for (let k = 0; k < 30; k++) x.fillRect(0, k * 9, w, 1); });
  const sg = new THREE.PlaneGeometry(8.6, 7, 12, 8); const sp = sg.attributes.position; for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), y = sp.getY(i); sp.setZ(i, Math.cos(x / 4.3 * 1.4) * 1.2 * (1 - Math.abs(y / 3.5) * 0.3)); } sg.computeVertexNormals();
  const sail = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 })); sail.position.set(0, 7, 0.4); sail.rotation.y = Math.PI / 2; g.add(sail);
  for (let k = 0; k < 7; k++) { const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4, 4), std('#5a3a1c')); oar.position.set(-4.5 + k * 1.4, 0.9, 2.4); oar.rotation.x = 1.0; g.add(oar); const o2 = oar.clone(); o2.position.z = -2.4; o2.rotation.x = -1.0; g.add(o2); }
  g.userData.mv = 1; g.userData.wake = 15; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g;
}
function lionPillar(stone = '#c9b89a') {
  const g = new THREE.Group(), m = std(stone, { roughness: 0.25, metalness: 0.05 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 14, 32), m); shaft.position.y = 7; g.add(shaft);
  const bell = new THREE.Mesh(new THREE.LatheGeometry([0.6, 0.9, 1.15, 1.25, 1.2, 0.9].map((r, i) => new THREE.Vector2(r, i * 0.32)), 32), m); bell.position.y = 14; bell.rotation.x = Math.PI; bell.position.y = 15.6; g.add(bell);
  const ab = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.6, 32), m); ab.position.y = 15.9; g.add(ab);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 6, 24), m);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; const lion = new THREE.Group();
    const S = (x, y, z, rx, ry, rz, n = 18) => { const q = new THREE.Mesh(new THREE.SphereGeometry(1, n, Math.round(n * 0.75)), m); q.scale.set(rx, ry, rz); q.position.set(x, y, z); lion.add(q); return q; };
    S(0, 0.55, 0.02, 0.42, 0.72, 0.42); S(0, 0.72, 0.24, 0.32, 0.42, 0.22); [-1, 1].forEach((f) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.85, 14), m); l.position.set(f * 0.2, 0.4, 0.4); lion.add(l); S(f * 0.2, 0.05, 0.5, 0.15, 0.09, 0.2); S(f * 0.27, 1.74, 0.16, 0.09, 0.11, 0.05); S(f * 0.13, 1.44, 0.6, 0.045, 0.035, 0.03, 10); S(f * 0.07, 1.24, 0.69, 0.1, 0.085, 0.08); });
    S(0, 1.4, 0.32, 0.27, 0.3, 0.28, 24); S(0, 1.29, 0.6, 0.12, 0.12, 0.16); S(0, 1.33, 0.75, 0.06, 0.035, 0.03, 10); S(0, 1.13, 0.6, 0.1, 0.05, 0.12); S(0, 1.55, 0.52, 0.2, 0.05, 0.08);
    for (let q = 0; q < 3; q++) for (let u = 0; u < 17; u++) { const b = u / 17 * 6.283 + q * 0.18, R1 = 0.34 + q * 0.07; const lk = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.36, 7), m); lk.position.set(Math.cos(b) * R1, 1.38 + Math.sin(b) * R1 - q * 0.05, 0.3 - q * 0.17); lk.rotation.set(-0.5, 0, b - 1.5708 + 3.1416 * 0); lk.rotation.order = 'ZXY'; lion.add(lk); }
    lion.position.set(Math.sin(a) * 0.55, 16.2, Math.cos(a) * 0.55); lion.rotation.y = a; g.add(lion);
    const wh = wheel.clone(); wh.position.set(Math.sin(a + Math.PI / 4) * 1.21, 15.9, Math.cos(a + Math.PI / 4) * 1.21); wh.rotation.y = a + Math.PI / 4; g.add(wh); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
}
function embers(r, n, origin, col = 'rgba(255,170,60,1)') {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), seed = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) seed.set([r(), r(), r()], i * 3);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ map: spriteTex(col), size: 0.18, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  p.userData.tick = (t) => { const a = g.attributes.position.array; for (let i = 0; i < n; i++) { const ph = (t * (0.25 + seed[i * 3] * 0.4) + seed[i * 3 + 1]) % 1; a[i * 3] = origin.x + (seed[i * 3 + 2] - 0.5) * 1.6 + Math.sin(t * 2 + i) * 0.3 * ph; a[i * 3 + 1] = origin.y + ph * 5; a[i * 3 + 2] = origin.z + (seed[i * 3 + 1] - 0.5) * 1.2 + Math.cos(t * 1.7 + i) * 0.3 * ph; } g.attributes.position.needsUpdate = true; };
  return p;
}
// camera: pick a preset shot by e.cam, then dolly along it
function shoot(cam, shots, t, e) {
  const s = shots[e.cam ?? 0] || shots[0], k = t * (e.speed ?? 1);
  cam.position.set(s.p[0] + (s.d?.[0] || 0) * k, s.p[1] + (s.d?.[1] || 0) * k, s.p[2] + (s.d?.[2] || 0) * k);
  if (s.orbit) { const a = s.a0 + k * s.orbit; cam.position.set(s.c[0] + Math.sin(a) * s.R, s.p[1] + (s.d?.[1] || 0) * k, s.c[2] + Math.cos(a) * s.R); cam.lookAt(s.c[0], s.c[1], s.c[2]); return; }
  cam.lookAt(s.l[0] + (s.d?.[0] || 0) * k * 0.6, s.l[1], s.l[2] + (s.d?.[2] || 0) * k * 0.6);
}
function place(o) { // common scene scaffold
  const r = rng(o.seed || 3), nz = vnoise(r), scene = new THREE.Scene();
  const sunDir = new THREE.Vector3(...o.sun);
  const sky = skyDome(o.sky[0], o.sky[1], o.sky[2], sunDir, o.sunCol || '#ffd9a0', o.sunSize || 0.9992); scene.add(sky);
  if (o.fog) scene.fog = new THREE.FogExp2(o.fog[0], o.fog[1]);
  scene.add(new THREE.HemisphereLight(o.hemi?.[0] || '#cfe6ff', o.hemi?.[1] || '#6b5a40', o.hemi?.[2] ?? 0.85));
  const sun = shadowSun(scene, sunDir, o.sunLight || '#fff0d8', o.sunPower ?? 3, o.span || 70);
  const cam = new THREE.PerspectiveCamera(o.fov || 48, RW / RH, 0.1, 3000);
  return { r, nz, scene, sky, sun, cam, sunDir };
}

function sea() {
  const W = place({ seed: 21, sun: [0.5, 0.12, -1], sky: ['#3b6fb8', '#ffc98a', '#2a4a66'], sunCol: '#ffb36b', fog: ['#e8c9a0', 0.004], sunPower: 2.6, span: 90 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky);
  const hfn = (x, z) => { const d = x + 60; return d < 0 ? -6 : Math.min(30, d * 0.35 + nz(x * 0.03, z * 0.03) * 18 - 6); };
  terrain(scene, 600, 140, (x, z) => (x < -40 ? hfn(-x - 160, z) : -6), (x, z, y) => (y > 2 ? [0.42, 0.42, 0.28] : [0.78, 0.68, 0.5]));
  const sea = water(scene, 900, 0, '#1e5a7a', env);
  const ships = [ship(), ship('#efe4cc', '#2f5aa0'), ship()]; const sp = [[0, 0, -30], [-26, 0, -80], [30, 0, -120]];
  ships.forEach((s, k) => { s.position.set(...sp[k]); s.rotation.y = -0.7 + k * 0.15; scene.add(s); });
  const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd2a0', 10, r); scene.add(rays);
  const shots = [{ p: [14, 6, 10], l: [0, 5, -30], d: [-0.6, 0.05, -0.4] }, { p: [-14, 4, -6], l: [0, 6, -30], d: [0.5, 0, -0.2] }, { p: [40, 30, 40], l: [0, 0, -60], d: [-0.8, -0.2, -0.6] }];
  return { scene, cam, ticks: [sea.userData.tick, rays.userData.tick], move(t, e) { ships.forEach((s, k) => { s.position.x = sp[k][0] + t * 0.7; s.position.z = sp[k][2] - t * 0.5; s.position.y = Math.sin(t * 1.3 + k) * 0.25; s.rotation.z = Math.sin(t * 1.1 + k) * 0.03; s.rotation.x = Math.sin(t * 0.9 + k) * 0.02; }); shoot(cam, shots, t, e); } };
}

function forge() {
  const r = rng(31), scene = new THREE.Scene(); scene.background = new THREE.Color('#050302'); scene.fog = new THREE.FogExp2('#120804', 0.035);
  const room = new THREE.Mesh(new THREE.BoxGeometry(40, 16, 40), new THREE.MeshStandardMaterial({ color: '#3a2a1e', roughness: 1, side: THREE.BackSide })); room.position.y = 8; room.receiveShadow = true; scene.add(room);
  const furn = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 6, 24), std('#7a5034', { roughness: 1 })); furn.position.set(-4, 3, -6); furn.castShadow = true; scene.add(furn);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.8, 0.15) })); mouth.position.set(-4, 2.2, -3.25); scene.add(mouth);
  const anvil = new THREE.Group(); const am = std('#2a2a2e', { roughness: 0.35, metalness: 0.9 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.8, 1.2), am); top.position.y = 2.6; anvil.add(top);
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 16), am); horn.rotation.z = -Math.PI / 2; horn.position.set(2.3, 2.7, 0); anvil.add(horn);
  const waist = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, 0.8), am); waist.position.y = 1.4; anvil.add(waist);
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.9, 20), std('#4a3220')); stump.position.y = 0.45; anvil.add(stump);
  anvil.position.set(2, 0, -2); anvil.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); scene.add(anvil);
  const hotM = new THREE.MeshStandardMaterial({ color: '#331100', emissive: new THREE.Color(1.1, 0.26, 0.02), roughness: 0.6 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.25, 0.4), hotM); bar.position.set(1.6, 3.15, -2); scene.add(bar);
  const fire = new THREE.PointLight('#ff8a30', 60, 30, 1.6); fire.position.set(-4, 2.4, -2.5); fire.castShadow = true; fire.shadow.mapSize.set(512, 512); scene.add(fire);
  const glow2 = new THREE.PointLight('#ff6a20', 8, 8, 2); glow2.position.set(1.6, 3.6, -1.6); scene.add(glow2);
  scene.add(new THREE.AmbientLight('#2a1a10', 0.4));
  const em = embers(r, 260, new THREE.Vector3(-4, 3, -3)); const em2 = embers(r, 80, new THREE.Vector3(1.6, 3.2, -2), 'rgba(255,220,120,1)'); scene.add(em, em2);
  const tools = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3, 6), std('#5a3a1c')); tools.position.set(5, 1.5, -5); tools.rotation.z = 0.3; scene.add(tools);
  const cam = new THREE.PerspectiveCamera(45, RW / RH, 0.1, 200);
  const shots = [{ p: [8, 6, 9], l: [-0.5, 2.4, -3], d: [-0.12, -0.02, -0.15] }, { p: [4.5, 4.6, 2.5], l: [1.6, 3.1, -2], d: [-0.05, 0, -0.05] }, { p: [1, 3.6, 5], l: [-4, 2.4, -3.5], d: [-0.04, 0, -0.08] }];
  return { scene, cam, ticks: [em.userData.tick, em2.userData.tick], move(t, e) { fire.intensity = 55 + Math.sin(t * 13) * 6 + Math.sin(t * 7.3) * 8; const hit = (t * 1.4) % 1; hotM.emissive.setRGB(1.1 + (hit < 0.08 ? 0.6 : 0), 0.26 + (hit < 0.08 ? 0.15 : 0), 0.02); shoot(cam, shots, t, e); } };
}

function persepolis() {
  const W = place({ seed: 41, sun: [0.6, 0.55, -0.5], sky: ['#3d7cd0', '#cfe0f0', '#a08868'], fog: ['#e6d6bc', 0.0035], sunPower: 3.4, span: 80 });
  const { r, nz, scene, cam } = W;
  const hfn = (x, z) => nz(x * 0.01 + 3, z * 0.01, 3) * 8 - 4;
  terrain(scene, 700, 120, hfn, (x, z, y) => [0.72 + y * 0.01, 0.6, 0.44]);
  mountains(scene, r, nz, '#9a8064', 300, 22, 70);
  const terr = new THREE.Mesh(new THREE.BoxGeometry(70, 5, 60), std('#c8b08a', { roughness: 0.95 })); terr.position.set(0, 2.5, -30); terr.castShadow = terr.receiveShadow = true; scene.add(terr);
  for (let k = 0; k < 10; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(16, 0.5, 1.2), std('#cdb690')); st.position.set(0, 0.25 + k * 0.5, 0.6 + 10 * 1.2 - k * 1.2 - 12); st.castShadow = st.receiveShadow = true; scene.add(st); }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const broken = r() < 0.25; const h = broken ? 4 + r() * 8 : 19; const c = column(h, 0.75, '#d6c4a0', 24); c.position.set(-20 + i * 8, 5, -12 - j * 8); scene.add(c);
    if (!broken) { const bull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 1.2), std('#cbb894')); bull.position.set(c.position.x, 5 + h + 1.6, c.position.z); bull.castShadow = true; scene.add(bull); } }
  const gate = new THREE.Group(); [-3, 3].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 14, 5), std('#c2ab84')); p.position.set(x, 12, -4); p.castShadow = true; gate.add(p); }); scene.add(gate);
  const motes = dust(r, 700, [80, 20, 80, 10], 'rgba(255,240,210,1)', 0.25); scene.add(motes);
  const shots = [{ p: [0, 3, 26], l: [0, 10, -20], d: [0, 0.08, -0.9] }, { c: [0, 14, -30], p: [0, 18, 0], orbit: 0.06, a0: 0.4, R: 52 }, { p: [-18, 7.5, -8], l: [-4, 18, -30], d: [0.3, 0, -0.4] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
}

function athens() {
  const W = place({ seed: 51, sun: [0.4, 0.55, 0.7], sky: ['#2f6fd0', '#d4e6f6', '#8c8a6c'], fog: ['#dbe6ee', 0.0032], sunPower: 3.3, span: 90 });
  const { r, nz, scene, cam } = W;
  const hill = (x, z) => 26 * Math.exp(-((x * x) / 900 + ((z + 40) ** 2) / 700)), hfn = (x, z) => Math.min(hill(x, z), 22) + nz(x * 0.02, z * 0.02, 3) * 4 - 2 + (hill(x, z) > 22 ? 0 : 0);
  terrain(scene, 700, 150, hfn, (x, z, y) => (y > 18 ? [0.62, 0.58, 0.5] : [0.5 + nz(x * 0.1, z * 0.1) * 0.15, 0.48, 0.32]));
  mountains(scene, r, nz, '#7d8a74', 320, 24, 50);
  const tp = temple(8, 13, 3.0, 9); tp.position.set(0, hfn(0, -40) - 0.3, -40); scene.add(tp);
  const rock = new THREE.Mesh(new THREE.CylinderGeometry(26, 34, 14, 10), std('#b8ae98', { roughness: 1, flatShading: true })); rock.position.set(0, hfn(0, -40) - 7.2, -40); rock.receiveShadow = rock.castShadow = true; scene.add(rock);
  houses(scene, r, 260, [-110, 110, -10, 90], hfn, { gable: true, cols: ['#f2ece0', '#e8dcc8', '#f6f1e6'], skip: (x, z) => hill(x, z) > 8 });
  trees(scene, r, 220, [-140, 140, -60, 110], hfn, 'olive', (x, z) => hill(x, z) > 14);
  const motes = dust(r, 500, [90, 30, 90, 40], 'rgba(255,248,230,1)', 0.25); scene.add(motes);
  const shots = [{ p: [0, 14, 70], l: [0, 20, -40], d: [0, 0.05, -0.8] }, { c: [0, 26, -40], p: [0, 42, 0], orbit: 0.06, a0: 0.6, R: 85 }, { p: [34, 27, -6], l: [0, 27, -40], d: [-0.3, 0, -0.1] }, { p: [-60, 16, 80], l: [0, 18, -20], d: [0.25, 0, -0.15] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
}

function egypt() {
  const W = place({ seed: 61, sun: [0.12, 0.85, -0.25], sky: ['#2f74d6', '#d8ecfa', '#c8a878'], fog: ['#e8d2a8', 0.004], sunPower: 2.6, span: 60, hemi: ['#cfe6ff', '#8a6a40', 0.6] });
  const { r, nz, scene, cam } = W;
  const hfn = (x, z) => nz(x * 0.02 + 9, z * 0.02, 4) * 5 - 2.5;
  terrain(scene, 600, 130, hfn, (x, z, y) => [0.58 + y * 0.01, 0.44 + y * 0.01, 0.28]);
  houses(scene, r, 140, [-90, 90, -140, -20], hfn, { cols: ['#d8b88a', '#c9a67a', '#e0c49a'], skip: (x, z) => Math.abs(x) < 14 });
  trees(scene, r, 60, [-120, 120, -160, 20], hfn, 'palm', (x, z) => Math.abs(x) < 18 && z > -40);
  const well = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 1.6, 32, 1, true), std('#bfa27a', { side: THREE.DoubleSide })); well.position.set(-6, hfn(-6, -4) + 0.6, -4); well.castShadow = well.receiveShadow = true; scene.add(well);
  const wdark = new THREE.Mesh(new THREE.CircleGeometry(2.1, 32), new THREE.MeshBasicMaterial({ color: '#0a0806' })); wdark.rotation.x = -Math.PI / 2; wdark.position.set(-6, hfn(-6, -4) + 1.0, -4); scene.add(wdark);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 6, 8), std('#5a3a1c')); stick.position.set(5, hfn(5, -4) + 3, -4); stick.castShadow = true; scene.add(stick);
  const obel = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.5, 22, 4), std('#d4b88c')); obel.rotation.y = Math.PI / 4; obel.position.set(20, 11, -60); obel.castShadow = true; scene.add(obel);
  const motes = dust(r, 600, [70, 20, 70, 20], 'rgba(255,240,200,1)', 0.25); scene.add(motes);
  const shots = [{ p: [0, 6, 22], l: [0, 4, -30], d: [0, 0.02, -0.5] }, { p: [10, 4, 4], l: [5, 1, -4], d: [-0.1, 0, -0.05] }, { p: [-2, 6, 4], l: [-6, 0.5, -4], d: [0.05, 0, -0.06] }, { p: [0, 40, 40], l: [0, 0, -40], d: [0, -0.3, -0.5] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { W.sky.material.uniforms.sd.value.copy(W.sunDir).normalize(); shoot(cam, shots, t, e); } };
}

function india() {
  const W = place({ seed: 71, sun: [-0.4, 0.3, -1], sky: ['#3a78c8', '#ffd9a8', '#5a6a40'], sunCol: '#ffbf70', fog: ['#e4d2ac', 0.0035], sunPower: 3, span: 70 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky);
  const hfn = (x, z) => { const rv = Math.abs(x - 30 - Math.sin(z * 0.02) * 12); return nz(x * 0.015, z * 0.015, 4) * 6 - 2 - (rv < 12 ? (12 - rv) * 0.75 : 0); };
  terrain(scene, 700, 150, hfn, (x, z, y) => (y < -2.5 ? [0.45, 0.4, 0.3] : [0.3 + nz(x * 0.06, z * 0.06) * 0.15, 0.42 + nz(x * 0.05 + 3, z * 0.05) * 0.12, 0.16]));
  const riv = water(scene, 700, -3.2, '#4a7a80', env);
  trees(scene, r, 260, [-160, 160, -200, 60], hfn, 'round', (x, z) => Math.abs(x) < 16 && z > -30 || Math.abs(x - 30 - Math.sin(z * 0.02) * 12) < 12);
  trees(scene, r, 50, [-160, 0, -200, 40], hfn, 'palm', (x, z) => Math.abs(x) < 16);
  const pillar = lionPillar(); pillar.position.set(0, hfn(0, -10), -10); scene.add(pillar);
  // bodhi tree: thick trunk, broad canopy
  const bt = new THREE.Group(); const tm = std('#6a5440', { roughness: 1 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.2, 9, 12), tm); trunk.position.y = 4.5; bt.add(trunk);
  for (let k = 0; k < 9; k++) { const lf = new THREE.Mesh(KIT.broadGeo, new THREE.MeshStandardMaterial({ vertexColors: true, color: new THREE.Color().setHSL(0.27, 0.48, 0.25 + r() * 0.06), side: THREE.DoubleSide, roughness: 0.85 })); const s = 13 + r() * 5, b = k / 9 * 6.283; lf.scale.set(s * 1.15, s * 0.85, s * 1.15); lf.rotation.y = k * 1.7; lf.position.set(k ? Math.cos(b) * 5.5 : 0, 5.6 - s * 0.35 + (k ? 0 : 3), k ? Math.sin(b) * 5 : 0); bt.add(lf); }
  for (let k = 0; k < 6; k++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.6, 8, 6), tm); br.position.set((r() - 0.5) * 6, 9, (r() - 0.5) * 6); br.rotation.set((r() - 0.5) * 1.6, 0, (r() - 0.5) * 1.6); bt.add(br); }
  bt.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); bt.position.set(-26, hfn(-26, -46), -46); scene.add(bt);
  const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd7a0', 10, r); scene.add(rays);
  const motes = dust(r, 700, [70, 22, 70, 20], 'rgba(255,236,190,1)', 0.24); scene.add(motes);
  const shots = [{ p: [0, 4, 22], l: [0, 13, -10], d: [0, 0.08, -0.45] }, { c: [0, 14, -10], p: [0, 11, 0], orbit: 0.08, a0: 0.2, R: 24 }, { p: [-6, 8, -10], l: [-26, 10, -46], d: [-0.2, 0.03, -0.3] }, { p: [40, 14, 50], l: [20, 0, -60], d: [-0.4, 0, -0.6] }];
  return { scene, cam, ticks: [motes.userData.tick, riv.userData.tick, rays.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
}

function elephant(col = '#8a8580') { return FM.elephant(...arguments);
  const g = new THREE.Group(), m = std(col, { roughness: 0.95 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), m); body.scale.set(2.2, 1.5, 1.4); body.position.y = 3.1; g.add(body);
  [[-1.3, -0.7], [-1.3, 0.7], [1.3, -0.7], [1.3, 0.7]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 2.4, 12), m); l.position.set(x, 1.2, z); g.add(l); });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 14), m); head.position.set(2.5, 3.7, 0); g.add(head);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(3.2, 3.5, 0), new THREE.Vector3(3.7, 2.4, 0), new THREE.Vector3(3.6, 1.2, 0), new THREE.Vector3(3.9, 0.6, 0)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.22, 8), m));
  [-1, 1].forEach((sd) => { const ear = new THREE.Mesh(new THREE.SphereGeometry(0.9, 14, 10), m); ear.scale.set(0.2, 1, 0.9); ear.position.set(2.1, 3.9, sd * 0.9); g.add(ear);
    const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.1, 8), std('#f0e8d6')); tusk.position.set(3.2, 2.9, sd * 0.35); tusk.rotation.z = -2.2; g.add(tusk); });
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.4, 6), m); tail.position.set(-2.3, 2.6, 0); tail.rotation.z = -0.3; g.add(tail);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
}
function soldiers(scene, n, pts, col, shield = '#8a2a1a') { return FM.soldiers(...arguments);
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.32, 1.1, 4, 10), std(col, { roughness: 0.9 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 12, 10), std('#c89a78'), n);
  const sh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 16), std(shield, { roughness: 0.6, metalness: 0.2 }), n);
  pts.slice(0, n).forEach(([x, y, z, ry], k) => { _M.compose(_P.set(x, y + 0.9, z), _Q.setFromEuler(_E.set(0, ry || 0, 0)), _S.set(1, 1, 1)); body.setMatrixAt(k, _M); _M.compose(_P.set(x, y + 1.85, z), _Q.identity(), _S.set(1, 1, 1)); head.setMatrixAt(k, _M);
    _M.compose(_P.set(x + Math.cos(ry || 0) * 0.35, y + 1.0, z - Math.sin(ry || 0) * 0.35), _Q.setFromEuler(_E.set(0, ry || 0, Math.PI / 2)), _S.set(1, 1, 1)); sh.setMatrixAt(k, _M); });
  [body, head, sh].forEach((o) => { o.castShadow = true; scene.add(o); });
}

function china() {
  const W = place({ seed: 81, sun: [0.5, 0.35, -0.8], sky: ['#4b7fc0', '#f2d8b0', '#6a7a5a'], sunCol: '#ffcf8a', fog: ['#d8d4c4', 0.0032], sunPower: 3.2, span: 120 });
  const { r, nz, scene, cam } = W;
  const hfn = (x, z) => nz(x * 0.012, z * 0.012, 5) * 70 - 22;
  terrain(scene, 900, 180, hfn, (x, z, y) => (y > 30 ? [0.42, 0.44, 0.34] : [0.24 + nz(x * 0.05, z * 0.05) * 0.12, 0.36 + nz(x * 0.04, z * 0.04) * 0.1, 0.16]));
  // the wall follows the ridge: walk along x, at each step pick the highest z nearby
  const seg = new THREE.BoxGeometry(1, 1, 1), wallM = std('#c4b8a2', { roughness: 0.9 }), N = 170, wall = new THREE.InstancedMesh(seg, wallM, N * 2), towers = [];
  let prev = null, k = 0; const path = [];
  for (let i = 0; i < N; i++) { const x = -170 + i * 2.2; let best = -1e9, bz = 0; for (let z = -160; z <= -20; z += 4) { const y = hfn(x, z) + (prev ? -Math.abs(z - prev) * 0.9 : 0); if (y > best) { best = y; bz = z; } } prev = prev == null ? bz : prev + (bz - prev) * 0.25; path.push(new THREE.Vector3(x, hfn(x, prev), prev)); }
  for (let i = 0; i < N - 1; i++) { const a = path[i], b = path[i + 1], mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b), ang = Math.atan2(b.z - a.z, b.x - a.x);
    _M.compose(_P.set(mid.x, mid.y + 1.6, mid.z), _Q.setFromEuler(_E.set(0, -ang, Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)))), _S.set(len + 0.3, 6.5, 4.6)); wall.setMatrixAt(k++, _M);
    if (i % 2 === 0) { _M.compose(_P.set(mid.x, mid.y + 5.4, mid.z), _Q.setFromEuler(_E.set(0, -ang, 0)), _S.set(0.9, 1.1, 4.8)); wall.setMatrixAt(k++, _M); }
    if (i % 18 === 9) towers.push(mid.clone()); }
  wall.count = k; wall.castShadow = wall.receiveShadow = true; scene.add(wall);
  trees(scene, r, 380, [-250, 250, -350, 60], hfn, 'round', (x, z) => path.some((q) => Math.abs(q.x - x) < 14 && Math.abs(q.z - z) < 14));
  towers.forEach((t) => { const tw = new THREE.Mesh(new THREE.BoxGeometry(7, 11, 7), wallM); tw.position.set(t.x, t.y + 4.5, t.z); tw.castShadow = true; scene.add(tw); const rf = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.6, 6.8), std('#7a7062')); rf.position.set(t.x, t.y + 10.2, t.z); scene.add(rf); });
  const motes = dust(r, 500, [120, 40, 120, 0], 'rgba(255,245,220,1)', 0.35); motes.position.set(0, path[80].y - 10, path[80].z + 40); scene.add(motes);
  const f = path[80];
  const shots = [{ p: [f.x + 30, f.y + 33, f.z + 60], l: [f.x - 20, f.y + 2, f.z - 10], d: [-0.8, 0.05, -0.3] }, { p: [f.x - 70, f.y + 60, f.z + 90], l: [f.x, f.y - 10, f.z - 30], d: [0.9, 0, -0.4] }, { p: [path[40].x, path[40].y + 36, path[40].z + 64], l: [path[72].x, path[72].y + 4, path[72].z], d: [0.6, 0.02, 0] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
}

function terracotta() {
  const r = rng(91), scene = new THREE.Scene(); scene.background = new THREE.Color('#2a2016'); scene.fog = new THREE.FogExp2('#5a4632', 0.012);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), std('#7a5e42', { roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  for (let k = 0; k < 9; k++) { const wl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3, 120), std('#8a6c4c', { roughness: 1 })); wl.position.set(-26 + k * 6.5, 1.5, -40); wl.castShadow = wl.receiveShadow = true; scene.add(wl); }
  const pts = []; for (let lane = 0; lane < 8; lane++) for (let row = 0; row < 40; row++) for (let c = 0; c < 3; c++) pts.push([-23 + lane * 6.5 + (c - 1) * 1.4, 0, 18 - row * 2.6, Math.PI / 2]);
  const clay = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.5, 1.9, 14), std('#a88666', { roughness: 1 }), pts.length), heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.27, 14, 12), std('#a07e60', { roughness: 1 }), pts.length), C = new THREE.Color();
  pts.forEach(([x, y, z], k) => { _M.compose(_P.set(x + (r() - 0.5) * 0.1, 0.95, z), _Q.identity(), _S.set(1, 1, 1)); clay.setMatrixAt(k, _M); clay.setColorAt(k, C.setHSL(0.07, 0.22, 0.42 + r() * 0.08)); _M.compose(_P.set(x, 2.0, z), _Q.identity(), _S.set(1, 1.1, 1)); heads.setMatrixAt(k, _M); });
  clay.castShadow = heads.castShadow = true; clay.receiveShadow = true; scene.add(clay, heads);
  scene.add(new THREE.HemisphereLight('#ffe2b8', '#3a2a1a', 0.7));
  const sun = new THREE.DirectionalLight('#ffd9a8', 2.6); sun.position.set(30, 60, 30); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, far: 200 }); scene.add(sun);
  const motes = dust(r, 600, [60, 12, 80, 20], 'rgba(255,230,190,1)', 0.18); scene.add(motes);
  const cam = new THREE.PerspectiveCamera(46, RW / RH, 0.1, 400);
  const shots = [{ p: [0, 4.5, 26], l: [0, 1.6, -10], d: [0, 0, -0.6] }, { p: [-20, 14, 30], l: [-3, 0, -20], d: [0.4, -0.05, -0.3] }, { p: [-3.5, 3.6, 24], l: [-3.5, 1.6, 0], d: [0, 0, -0.25] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
}

function rome() {
  const W = place({ seed: 101, sun: [0.55, 0.42, 0.6], sky: ['#3271c8', '#f4dcb8', '#8a7a5a'], sunCol: '#ffd59a', fog: ['#e2d6bc', 0.004], sunPower: 3.1, span: 100 });
  const { r, nz, scene, cam } = W;
  const hills = [[-60, -60], [40, -90], [-20, -140], [90, -30], [-100, -10], [10, -40], [70, -150]];
  const hfn = (x, z) => hills.reduce((a, [hx, hz]) => a + 16 * Math.exp(-((x - hx) ** 2 + (z - hz) ** 2) / 1400), 0) + nz(x * 0.02, z * 0.02, 3) * 3 - 2;
  terrain(scene, 800, 160, hfn, (x, z, y) => [0.48 + nz(x * 0.08, z * 0.08) * 0.12, 0.46, 0.3]);
  mountains(scene, r, nz, '#8a9478', 330, 24, 45);
  const forum = new THREE.Mesh(new THREE.BoxGeometry(60, 0.6, 26), std('#d8ccb4', { roughness: 0.8 })); forum.position.set(0, hfn(0, 20) + 0.2, 20); forum.receiveShadow = true; scene.add(forum);
  [[-18, 10, 0], [18, 10, Math.PI], [0, 4, Math.PI / 2]].forEach(([x, z, ry], k) => { const tp = temple(6, 9, 2.6, 8, '#ece4d2'); tp.scale.setScalar(0.8); tp.position.set(x, hfn(x, z + 20), z + 20 - 14); tp.rotation.y = ry; scene.add(tp); });
  houses(scene, r, 360, [-160, 160, -180, 120], hfn, { gable: true, tall: 6, cols: ['#e8c9a0', '#dcb48a', '#f0dcc0', '#c99a72'], skip: (x, z) => Math.abs(x) < 40 && z > -10 && z < 50 || (z > 70 && Math.abs(x - 20) < 8) });
  trees(scene, r, 120, [-200, 200, -220, 160], hfn, 'olive', (x, z) => z > 50 && Math.abs(x - 20) < 12 || Math.abs(x) < 40 && z > -10 && z < 50);
  // aqueduct: row of arches crossing the plain
  const aqM = std('#c8a880', { roughness: 0.95 });
  for (let i = 0; i < 26; i++) { const x = -150 + i * 9, z = -40 + i * 2.5; const pier = new THREE.Mesh(new THREE.BoxGeometry(2, 18, 2.6), aqM); pier.position.set(x, 9 + hfn(x, z) * 0.0, z); pier.castShadow = true; scene.add(pier);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.9, 8, 16, Math.PI), aqM); arch.position.set(x + 4.5, 14, z + 1.25); arch.rotation.y = -Math.atan2(2.5, 9); arch.castShadow = true; scene.add(arch); }
  const top = new THREE.Mesh(new THREE.BoxGeometry(240, 2.2, 2.8), aqM); top.position.set(-150 + 12.5 * 9, 19, -40 + 12.5 * 2.5); top.rotation.y = -Math.atan2(2.5, 9); top.castShadow = true; scene.add(top);
  // the road out of town, lined with cypress
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7, 300), std('#8a8478', { roughness: 1 })); road.rotation.x = -Math.PI / 2; road.position.set(20, 0.4, 220); scene.add(road);
  for (let k = 0; k < 40; k++) { const side = k % 2 ? 7 : -7, z = 80 + Math.floor(k / 2) * 14; const cy = new THREE.Mesh(cypressGeo(), leafMat('tiny', { vertexColors: true })); cy.rotation.y = k * 1.7; cy.scale.setScalar(0.85 + (k % 5) * 0.08); cy.position.set(20 + side, hfn(20 + side, z) + 5.5, z); cy.castShadow = true; scene.add(cy); }
  const walk = crowd(scene, r, 22, ['#f2ece0', '#e8dcc8', '#a83a2c', '#f6f0e4', '#6a5a8a', '#c8a070'], [-22, 22, 22, 46], (x, z) => hfn(0, 20) + 0.5, { turban: false, skin: '#c08a66' });
  const motes = dust(r, 600, [90, 30, 90, 60], 'rgba(255,245,220,1)', 0.28); scene.add(motes);
  const shots = [{ p: [0, 10, 70], l: [0, 6, 0], d: [0, 0.05, -0.7] }, { c: [0, 6, 20], p: [0, 62, 0], orbit: 0.04, a0: 0.5, R: 110 }, { p: [20, 3, 180], l: [20, 4, 60], d: [0, 0, -1.2] }, { p: [-120, 30, 40], l: [-40, 14, -20], d: [0.8, 0, -0.2] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { walk(t); shoot(cam, shots, t, e); } };
}

function alps() {
  const W = place({ seed: 111, sun: [-0.4, 0.3, -0.9], sky: ['#3a6ab0', '#dfe8f2', '#8090a0'], sunCol: '#fff0d8', fog: ['#d8e0ea', 0.008], sunPower: 3.0, span: 70, hemi: ['#dfeeff', '#8a8a90', 0.9] });
  const { r, nz, scene, cam } = W;
  const hfn = (x, z) => { const ridge = nz(x * 0.01 + 4, z * 0.01, 5) * 110 - 30; const pass = Math.exp(-((x) ** 2) / 600) * 45; return Math.max(-5, ridge - pass) + Math.abs(x) * 0.12; };
  terrain(scene, 800, 200, hfn, (x, z, y) => { const sn = y > 12 || nz(x * 0.1, z * 0.1) > 0.62; return sn ? [0.93, 0.95, 0.98] : [0.42, 0.4, 0.38]; }, 0.7);
  const line = []; for (let k = 0; k < 18; k++) line.push([(r() - 0.5) * 3, 0, 20 - k * 7]);
  const els = [elephant(), elephant('#7e7a74'), elephant()]; els.forEach((el, k) => { el.position.set(1.5 - k, hfn(0, -10 - k * 22), -10 - k * 22); el.rotation.y = Math.PI / 2; scene.add(el); });
  const pts = []; for (let k = 0; k < 90; k++) { const z = 30 - k * 1.6, x = (k % 3 - 1) * 1.1 + Math.sin(k) * 0.4; if (els.some((el) => Math.abs(el.position.z - z) < 5)) continue; pts.push([x, hfn(x, z), z, Math.PI / 2]); }
  soldiers(scene, pts.length, pts, '#6a5240');
  const snowG = new THREE.BufferGeometry(), sn = 2600, sp = new Float32Array(sn * 3), sb = new Float32Array(sn * 3); for (let i = 0; i < sn; i++) sb.set([(r() - 0.5) * 60, r() * 40, -r() * 80 + 30], i * 3); snowG.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snow = new THREE.Points(snowG, new THREE.PointsMaterial({ map: spriteTex(), size: 0.25, transparent: true, depthWrite: false, color: '#ffffff' })); scene.add(snow);
  const tick = (t) => { const a = snowG.attributes.position.array; for (let i = 0; i < sn; i++) { a[i * 3] = sb[i * 3] + Math.sin(t * 0.7 + i) * 0.8 + t * 1.5; a[i * 3 + 1] = ((sb[i * 3 + 1] - t * 2.2) % 40 + 40) % 40 + hfn(0, sb[i * 3 + 2]) - 5; a[i * 3 + 2] = sb[i * 3 + 2]; } snowG.attributes.position.needsUpdate = true; };
  const shots = [{ p: [9, hfn(0, 30) + 5, 36], l: [0, hfn(0, -20) + 3, -20], d: [-0.1, 0.02, -0.4] }, { p: [-38, hfn(0, 0) + 42, 40], l: [0, hfn(0, -20), -30], d: [0.5, 0, -0.3] }, { p: [11, hfn(0, -20) + 4.5, -18], l: [0, hfn(0, -32) + 3, -32], d: [-0.05, 0, -0.08] }];
  return { scene, cam, ticks: [tick], move(t, e) { els.forEach((el, k) => { el.position.z = -10 - k * 22 + t * 0.6; el.position.y = hfn(0, el.position.z) + Math.abs(Math.sin(t * 2 + k)) * 0.08;  el.visible = !e.plain; }); shoot(cam, shots, t, e); } };
}

function scriptorium() {
  const r = rng(121), scene = new THREE.Scene(); scene.background = new THREE.Color('#060403'); scene.fog = new THREE.FogExp2('#140c06', 0.03);
  const room = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 30), std('#5a4a3a', { roughness: 1, side: THREE.BackSide })); room.position.y = 7; room.receiveShadow = true; scene.add(room);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.5, 1.2) })); win.position.set(-6, 7, -14.9); scene.add(win);
  const beam = new THREE.SpotLight('#ffe8c0', 120, 40, 0.35, 0.6, 1.2); beam.position.set(-6, 8, -14); beam.target.position.set(0, 2, -2); beam.castShadow = true; scene.add(beam, beam.target);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(5, 0.3, 3), std('#5a3a20')); desk.position.set(0, 2.6, -2); desk.rotation.x = -0.2; desk.castShadow = desk.receiveShadow = true; scene.add(desk);
  [-1.8, 1.8].forEach((x) => [-1.2, 1.2].forEach((z) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.6, 0.25), std('#4a2e18')); l.position.set(x, 1.3, -2 + z); scene.add(l); }));
  const pages = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 1.8), std('#efe2c0', { roughness: 0.9 })); pages.position.set(0, 2.82, -2); pages.rotation.x = -0.2; scene.add(pages);
  const tex = noiseTex(512, 256, (x, w, h) => { x.fillStyle = '#efe2c0'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(40,20,10,0.75)'; x.font = '18px serif'; const L = ['nno domini dxxv incipit', 'liber de paschate et de', 'annis ab incarnatione', 'domini nostri iesu christi', 'quos ordine digessimus', 'ut sequentes facile', 'inveniant tempora', 'paschalis festi per', 'cyclos annorum xcv']; for (let j = 0; j < 9; j++) x.fillText(L[j], j === 0 ? 62 : 20, 30 + j * 24); x.fillStyle = '#a02818'; x.font = 'bold 54px serif'; x.fillText('A', 18, 70); });
  const page = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.7), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); page.position.set(0, 2.9, -2); page.rotation.x = -Math.PI / 2 - 0.2 + Math.PI / 2 - Math.PI / 2; page.rotation.x = -Math.PI / 2 + 1.37; page.rotation.x = -1.37; scene.add(page);
  const candleM = std('#efe6cc'); const flames = [];
  [[-2, -2.6], [2.1, -2.8], [-6, 2], [5, 1]].forEach(([x, z], k) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.8, 12), candleM); c.position.set(x, k < 2 ? 3.2 : 1.2, z); scene.add(c);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.6, 0.5) })); fl.scale.y = 2; fl.position.set(x, c.position.y + 0.55, z); scene.add(fl);
    const pl = new THREE.PointLight('#ffb060', 6, 9, 2); pl.position.copy(fl.position); scene.add(pl); flames.push(pl); });
  scene.add(new THREE.AmbientLight('#2a1c10', 0.5));
  const motes = dust(r, 300, [10, 8, 14, 4], 'rgba(255,230,180,1)', 0.05); scene.add(motes);
  const cam = new THREE.PerspectiveCamera(45, RW / RH, 0.05, 100);
  const shots = [{ p: [3, 5.5, 5], l: [0, 2.8, -2], d: [-0.08, -0.03, -0.12] }, { p: [0.4, 4.2, -0.2], l: [0, 2.85, -2], d: [0, -0.02, -0.03] }, { p: [6, 6, 9], l: [-1, 3, -4], d: [-0.12, -0.02, -0.1] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { flames.forEach((f, k) => { f.intensity = 5 + Math.sin(t * 11 + k * 3) * 0.8 + Math.sin(t * 7 + k) * 0.6; }); shoot(cam, shots, t, e); } };
}


// ---------- worlds for E43-49 ----------
function shadeAll(g) { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
function camel(load = '#b8402c') { return FM.camel(...arguments);
  const g = new THREE.Group(), m = std('#c49a62', { roughness: 0.95 }), legs = [];
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m); body.scale.set(1.5, 0.75, 0.62); body.position.y = 2.3; g.add(body);
  [-0.55, 0.5].forEach((x) => { const h = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 12), m); h.scale.set(0.8, 1.15, 0.75); h.position.set(x, 3.0, 0); g.add(h); });
  [[-1, -0.3], [-1, 0.3], [0.95, -0.3], [0.95, 0.3]].forEach(([x, z]) => { const piv = new THREE.Group(); piv.position.set(x, 2.1, z); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.11, 2.1, 8), m); l.position.y = -1.05; piv.add(l); const f = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), m); f.scale.y = 0.5; f.position.y = -2.08; piv.add(f); g.add(piv); legs.push(piv); });
  const c = new THREE.CatmullRomCurve3([new THREE.Vector3(1.3, 2.3, 0), new THREE.Vector3(1.95, 2.0, 0), new THREE.Vector3(2.3, 2.8, 0), new THREE.Vector3(2.35, 3.6, 0)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.2, 8), m));
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), m); hd.scale.set(1.5, 0.85, 0.75); hd.position.set(2.6, 3.7, 0); g.add(hd);
  [-0.14, 0.14].forEach((z) => { const e = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 6), m); e.position.set(2.35, 3.95, z); g.add(e); });
  const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.8, 18, 1, true, -1.4, 2.8), std(load, { side: THREE.DoubleSide })); cl.rotation.set(0, 0, Math.PI / 2); cl.position.set(0, 2.42, 0); g.add(cl);
  [-0.75, 0.75].forEach((z) => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.7, 4, 10), std('#8a6238')); b.rotation.z = Math.PI / 2; b.position.set(0, 2.3, z); g.add(b); });
  g.userData.legs = legs; g.userData.mv = 1; return shadeAll(g);
}
function dome(rad, col, o = {}) { // onion-ish dome on a drum
  const g = new THREE.Group(), pr = []; for (let k = 0; k <= 16; k++) { const a = (k / 16) * Math.PI / 2; pr.push(new THREE.Vector2(Math.cos(a) * rad * (1 + (o.onion || 0) * Math.sin(a * 2)), Math.sin(a) * rad * (o.tall || 1))); }
  const d = new THREE.Mesh(new THREE.LatheGeometry(pr, 32), std(col, { roughness: o.rough ?? 0.4, metalness: o.metal ?? 0.1, side: THREE.DoubleSide })); g.add(d);
  const dr = new THREE.Mesh(new THREE.CylinderGeometry(rad * 1.02, rad * 1.02, rad * 0.4, 32), std(o.drum || '#e2d2b0')); dr.position.y = -rad * 0.2; g.add(dr);
  const f = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.03, rad * 0.05, rad * 0.45, 8), std('#e2b84a', { metalness: 0.7, roughness: 0.3 })); f.position.y = rad * (o.tall || 1) + rad * 0.2; g.add(f);
  return shadeAll(g);
}

function silkroad() {
  const W = place({ seed: 131, sun: [-0.7, 0.28, -0.7], sky: ['#3f78c4', '#ffd7a0', '#b88a58'], sunCol: '#ffc070', fog: ['#ecca98', 0.0045], sunPower: 3.0, span: 70, hemi: ['#cfe0ff', '#a07848', 0.7] });
  const { r, nz, scene, cam } = W;
  const hfn = (x, z) => { const ph = (x * 0.6 + z) * 0.02 + nz(x * 0.01, z * 0.01, 2) * 3; const d = Math.abs(ph - Math.floor(ph) - 0.5) * 2; const flat = Math.min(1, Math.abs(z + 14) / 30); return (d * d * 5 + nz(x * 0.012, z * 0.012, 3) * 10 - 6) * flat; };
  terrain(scene, 700, 200, hfn, (x, z, y) => [0.78 + y * 0.006, 0.55 + y * 0.006, 0.3]);
  mountains(scene, r, nz, '#a08a78', 330, 24, 80);
  const cols = ['#b8402c', '#2f5aa0', '#3f7a4a', '#c98a2a'], herd = [];
  for (let k = 0; k < 9; k++) { const c = camel(cols[k % 4]); scene.add(c); herd.push([c, 22 - k * 6.2]); }
  const men = []; for (let k = 0; k < 4; k++) { const g = person(['#e8dcc0', '#6a4a7a', '#3a5a6a', '#d8c090'][k]); scene.add(g); men.push([g, 25 - k * 12.4]); }
  // oasis city with walls, domes and palms
  const ox = -10, oz = -120, oy = hfn(ox, oz);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(44, 60, 16, 40), std('#c89a62')); base.position.set(ox, oy - 6, oz); base.receiveShadow = true; scene.add(base); const top = oy + 2;
  const wl = new THREE.Mesh(new THREE.CylinderGeometry(40, 41, 9, 40, 1, true), std('#cfa06a', { side: THREE.DoubleSide })); wl.position.set(ox, top + 4, oz); wl.castShadow = wl.receiveShadow = true; scene.add(wl);
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; const t = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3, 13, 14), std('#c4945e')); t.position.set(ox + Math.sin(a) * 40, top + 6, oz + Math.cos(a) * 40); t.castShadow = true; scene.add(t); }
  houses(scene, r, 90, [ox - 28, ox + 28, oz - 28, oz + 28], () => top, { tall: 7, cols: ['#e0b880', '#d4a870', '#ecca98'], skip: (x, z) => Math.hypot(x - ox, z - oz) > 34 });
  [[0, 0, 9], [-18, 8, 5], [17, 4, 6], [6, 20, 4]].forEach(([x, z, R2]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(R2 * 2.3, R2 * 1.6, R2 * 2.3), std('#e6c490')); b.position.set(ox + x, top + R2 * 0.8, oz + z); b.castShadow = true; scene.add(b); const d = dome(R2, '#2a9aa8', { onion: 0.08, tall: 1.15 }); d.position.set(ox + x, top + R2 * 2, oz + z); scene.add(d); });
  trees(scene, r, 46, [ox - 64, ox + 64, oz + 44, oz + 78], hfn, 'palm');
  const motes = dust(r, 900, [90, 14, 80, 30], 'rgba(255,226,170,1)', 0.22); scene.add(motes);
  const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd29a', 8, r); scene.add(rays);
  const shots = [{ p: [16, 5, 14], l: [2, 3, -14], d: [-0.4, 0.03, -0.1] }, { p: [34, 22, 34], l: [-6, 4, -50], d: [-0.6, 0.05, -0.8] }, { p: [6, 3.2, -4], l: [16, 3.2, -14], d: [0.35, 0, -0.05] }, { p: [20, 24, -20], l: [ox, top + 8, oz], d: [-0.4, 0.05, -1.0] }];
  return { scene, cam, ticks: [motes.userData.tick, rays.userData.tick], move(t, e) {
    herd.forEach(([c, x0], k) => { const x = x0 + t * 1.1, z = -14 + Math.sin(k) * 0.5; c.position.set(x, hfn(x, z) + Math.abs(Math.sin(t * 2.2 + k)) * 0.06, z); c.userData.legs.forEach((l, j) => { l.rotation.z = Math.sin(t * 2.2 + k + (j % 2 ? Math.PI : 0) + (j > 1 ? 0.6 : 0)) * 0.32; }); });
    men.forEach(([g, x0], k) => { const x = x0 + t * 1.1, z = -11.6 + (k % 2) * 0.5; g.position.set(x, hfn(x, z), z); g.userData.walk(t * 1.1 + k); }); shoot(cam, shots, t, e); } };
}

function volcano() {
  const W = place({ seed: 141, sun: [0.7, 0.4, 0.5], sky: ['#54688c', '#d8b090', '#5a5048'], sunCol: '#ffc890', fog: ['#b8a090', 0.0017], sunPower: 2.6, span: 110 });
  const { r, nz, scene, cam } = W; const VX = 0, VZ = -230;
  const cone = (x, z) => { const d = Math.hypot(x - VX, z - VZ); const h = 105 * Math.exp(-d / 78); return d < 13 ? h - (13 - d) * 1.6 : h; };
  const hfn = (x, z) => { const c = cone(x, z); return c + nz(x * 0.03, z * 0.03, 4) * (3 + c * 0.16) - 3 - Math.min(6, 105 * Math.exp(-200 / 78)) * 0.8; };
  terrain(scene, 900, 220, hfn, (x, z, y) => { const q = Math.max(0, Math.min(1, (y - 22 + (nz(x * 0.05, z * 0.05) - 0.5) * 50) / 24)), v = nz(x * 0.09, z * 0.09) * 0.1; return y < 9 ? [0.42 + v, 0.41 + v, 0.27] : [0.2 + q * 0.12 + v, 0.27 - q * 0.03 + v, 0.13 + q * 0.09]; }, 1);
  houses(scene, r, 330, [-90, 90, -70, 60], hfn, { gable: true, tall: 4, cols: ['#e8c9a0', '#d89a78', '#f0dcc0', '#c97a5a'], skip: (x, z) => Math.abs(x) < 7 || (Math.abs(x) < 30 && z > -34 && z < 8) });
  const street = new THREE.Mesh(new THREE.PlaneGeometry(10, 150, 1, 40).rotateX(-Math.PI / 2), std('#8c8478', { roughness: 1 })); { const q = street.geometry.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, hfn(q.getX(i), q.getZ(i) - 5) + 0.45); street.geometry.computeVertexNormals(); } street.position.z = -5; street.receiveShadow = true; scene.add(street);
  const tp = temple(6, 9, 2.6, 8, '#ece0cc'); tp.scale.setScalar(0.8); tp.position.set(-18, hfn(-18, -16) - 0.2, -16); scene.add(tp);
  for (let k = 0; k < 12; k++) { const c = column(6, 0.45, '#e8dcc8'); c.position.set(10 + (k % 2) * 14, hfn(12, -30 + Math.floor(k / 2) * 6), -30 + Math.floor(k / 2) * 6); scene.add(c); }
  trees(scene, r, 120, [-150, 150, -120, 90], hfn, 'olive', (x, z) => Math.abs(x) < 34);
  const folk = []; const walk = crowd(scene, r, 16, ['#f2ece0', '#a83a2c', '#e8dcc8', '#4a6a7a', '#c8a070'], [-4, 4, -46, 22], (x, z) => hfn(x, z) + 0.45, { turban: false, skin: '#c08a66', keep: folk });
  // eruption column: rising, widening smoke puffs with a flat umbrella top, lit from below by the vent
  const pt = noiseTex(256, 256, (x, w, h) => { const id = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = Math.hypot(i - 128, j - 128) / 128, v = nz(i / 34, j / 34, 5); const a = Math.max(0, 1 - d * d * 1.05 - (1 - v) * 0.35) * 1.5 * 255; const c = 60 + v * 210 - (j / h) * 60; id.data.set([c, c, c, a], (j * w + i) * 4); } x.putImageData(id, 0, 0); });
  const N = 170, puffs = [], topY = cone(VX, VZ + 14) - 6;
  for (let k = 0; k < N; k++) { const m = new THREE.SpriteMaterial({ map: pt, color: '#6a5f5a', transparent: true, depthWrite: false, opacity: 0.9, rotation: r() * 6, fog: false }); const sp = new THREE.Sprite(m); sp.userData = { ph: r(), a: r() * 6.283, w: r(), s: 0.8 + r() * 0.6 }; scene.add(sp); puffs.push(sp); }
  const C0 = new THREE.Color('#ff8a40'), C1 = new THREE.Color('#9a8c82'), C2 = new THREE.Color('#d0c2b4');
  const lava = new THREE.PointLight('#ff6a20', 3000, 200, 1.7); lava.position.set(VX, topY + 14, VZ + 10); scene.add(lava);
  const vent = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('rgba(255,150,60,1)', 'rgba(255,80,20,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); vent.scale.set(60, 46, 1); vent.position.set(VX, topY + 8, VZ + 16); scene.add(vent);
  // falling ash
  const an = 2200, ab = new Float32Array(an * 3), ag = new THREE.BufferGeometry(); for (let i = 0; i < an; i++) ab.set([(r() - 0.5) * 110, r() * 40, -r() * 110 + 60], i * 3); ag.setAttribute('position', new THREE.BufferAttribute(new Float32Array(an * 3), 3));
  const ash = new THREE.Points(ag, new THREE.PointsMaterial({ map: spriteTex(), color: '#d8d0c8', size: 0.32, transparent: true, depthWrite: false, opacity: 0.85 })); scene.add(ash);
  const dark = new THREE.Color('#54688c'), sm = W.sky.material.uniforms; const sky0 = [sm.top.value.clone(), sm.mid.value.clone()], fog0 = scene.fog.color.clone(), sun0 = W.sun.intensity;
  const shots = [{ p: [0, hfn(0, 60) + 5, 62], l: [0, 42, -150], d: [0, 0.05, -0.7] }, { p: [70, 46, 80], l: [0, 34, -120], d: [-0.8, 0, -0.5] }, { p: [3, hfn(3, 20) + 2.6, 26], l: [-1, 7, -40], d: [0, 0.02, -0.6] }, { p: [-60, 60, -20], l: [0, 78, -230], d: [0.4, 0.1, -0.5] }];
  return { scene, cam, ticks: [], move(t, e) {
    walk(t); folk.forEach((p) => { p.visible = !e.erupt; }); const er = e.erupt ? 1 : 0; const u = e.erupt === 'start' ? Math.min(1, t / 3) : er;
    puffs.forEach((sp, k) => { const q = sp.userData; const f = (q.ph + t * 0.05) % 1; sp.visible = u > 0 && f < u; if (!sp.visible) return; const up = Math.min(1, f / 0.62), out = Math.max(0, (f - 0.5) / 0.5); const y = topY + up * 128 + out * 8; const rad = 5 + up * 13 + out * 105; sp.position.set(VX + Math.cos(q.a + t * 0.05) * rad * (0.4 + q.w * 0.6), y + Math.sin(q.a * 3) * (4 + out * 7), VZ + 6 + Math.sin(q.a) * rad * 0.6); const s = (16 + up * 26 + out * 30) * q.s; sp.scale.set(s, s, 1); sp.material.opacity = 0.95 * Math.min(1, f * 12) * (1 - Math.max(0, f - 0.85) / 0.15); sp.material.color.copy(C0).lerp(C1, Math.min(1, f * 5)).lerp(C2, out * 0.6); });
    vent.visible = u > 0; vent.material.opacity = u * (0.8 + Math.sin(t * 9) * 0.12); lava.intensity = u * (2600 + Math.sin(t * 11) * 500);
    sm.top.value.copy(sky0[0]).lerp(new THREE.Color('#2a2828'), u * 0.75); sm.mid.value.copy(sky0[1]).lerp(new THREE.Color('#8a5c44'), u * 0.65); scene.fog.color.copy(fog0).lerp(new THREE.Color('#6a5850'), u * 0.7); W.sun.intensity = sun0 * (1 - u * 0.55);
    ash.visible = !!e.ash; if (e.ash) { const a = ag.attributes.position.array; for (let i = 0; i < an; i++) { a[i * 3] = ab[i * 3] + Math.sin(t * 0.8 + i) * 0.7; a[i * 3 + 1] = ((ab[i * 3 + 1] - t * 3.2) % 40 + 40) % 40; a[i * 3 + 2] = ab[i * 3 + 2]; } ag.attributes.position.needsUpdate = true; }
    shoot(cam, shots, t, e); } };
}

function constantinople() {
  const W = place({ seed: 151, sun: [-0.55, 0.3, -0.75], sky: ['#3a70bc', '#ffd9a8', '#6a7a80'], sunCol: '#ffc27a', fog: ['#e8d4b4', 0.0034], sunPower: 3.0, span: 110 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky);
  const hfn = (x, z) => { const d = Math.hypot(x / 95, (z + 70) / 62); const land = Math.max(0, 1 - Math.pow(d, 3)); return -7 + land * 13 + (d < 1 ? nz(x * 0.03, z * 0.03, 3) * 5 : 0) + 6 * Math.exp(-(x * x + (z + 66) ** 2) / 700); };
  terrain(scene, 500, 150, hfn, (x, z, y) => (y < 1.5 ? [0.66, 0.58, 0.44] : [0.46 + nz(x * 0.1, z * 0.1) * 0.1, 0.46, 0.3]));
  const sw = water(scene, 900, 0, '#1f6078', env); mountains(scene, r, nz, '#8a9088', 340, 26, 40);
  // the great domed church: big dome, half domes, buttresses
  const hs = new THREE.Group(), wm = std('#d8a888', { roughness: 0.9 }), lead = '#8a98a4';
  const nave = new THREE.Mesh(new THREE.BoxGeometry(26, 12, 30), wm); nave.position.y = 6; hs.add(nave); const up2 = new THREE.Mesh(new THREE.BoxGeometry(19, 7, 19), wm); up2.position.y = 15; hs.add(up2);
  const big = dome(9.2, lead, { tall: 0.8, drum: '#e6c0a0', metal: 0.3 }); big.position.y = 20.5; hs.add(big);
  [-1, 1].forEach((sd) => { const h = new THREE.Mesh(new THREE.SphereGeometry(8.6, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), std(lead, { metalness: 0.3, roughness: 0.4 })); h.position.set(0, 12, sd * 10); h.scale.y = 0.75; hs.add(h); [-1, 1].forEach((sx) => { const b = new THREE.Mesh(new THREE.BoxGeometry(4, 17, 6), wm); b.position.set(sx * 12, 8.5, sd * 8); hs.add(b); const q = dome(3, lead, { tall: 0.8, metal: 0.3 }); q.position.set(sx * 10.5, 13.2, sd * 13.5); hs.add(q); }); });
  for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; const wi = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.9, 0.3), new THREE.MeshBasicMaterial({ color: '#ffdf9a' })); wi.position.set(Math.sin(a) * 9.45, 18.9, Math.cos(a) * 9.45); wi.rotation.y = a; hs.add(wi); }
  for (let k = 0; k < 14; k++) { const wi = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.6, 0.3), std('#4a3428')); wi.position.set(-9.7 + (k % 7) * 3.2, k < 7 ? 8.6 : 4, 15.05); hs.add(wi); }
  shadeAll(hs); const hy = hfn(0, -66); hs.position.set(0, hy - 1, -66); scene.add(hs);
  houses(scene, r, 420, [-84, 84, -124, -16], (x, z) => hfn(x, z), { gable: true, tall: 4, cols: ['#f0dcc0', '#e4c49c', '#f6ead4', '#d8a884'], skip: (x, z) => hfn(x, z) < 2.4 || (Math.abs(x) < 20 && Math.abs(z + 66) < 24) });
  [[-46, -60, 4], [44, -56, 4.5], [-24, -98, 3.6], [30, -96, 3.4]].forEach(([x, z, R2]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(R2 * 2.4, R2 * 2.2, R2 * 2.4), wm); const y = hfn(x, z); b.position.set(x, y + R2 * 1.1, z); b.castShadow = true; scene.add(b); const d = dome(R2, lead, { tall: 0.8, metal: 0.3 }); d.position.set(x, y + R2 * 2.6, z); scene.add(d); });
  trees(scene, r, 110, [-84, 84, -124, -16], hfn, 'olive', (x, z) => hfn(x, z) < 2.4 || (Math.abs(x) < 22 && Math.abs(z + 66) < 26));
  // sea wall round the shore: banded stone with towers
  const band = noiseTex(64, 128, (x, w, h) => { for (let k = 0; k < 8; k++) { x.fillStyle = '#d2bc96'; x.fillRect(0, k * 16, w, 16); x.fillStyle = '#b88a68'; x.fillRect(0, k * 16, w, 4); } }); const bm = new THREE.MeshStandardMaterial({ map: band, roughness: 0.95 });
  const n = 64; for (let k = 0; k < n; k++) { const a = k / n * 6.283, x = Math.sin(a) * 86, z = -70 + Math.cos(a) * 56, a2 = (k + 1) / n * 6.283, x2 = Math.sin(a2) * 86, z2 = -70 + Math.cos(a2) * 56; const len = Math.hypot(x2 - x, z2 - z); const w2 = new THREE.Mesh(new THREE.BoxGeometry(len + 0.4, 9, 1.8), bm); w2.position.set((x + x2) / 2, 3.6, (z + z2) / 2); w2.rotation.y = -Math.atan2(z2 - z, x2 - x); w2.castShadow = w2.receiveShadow = true; scene.add(w2); if (k % 2 === 0) { const t = new THREE.Mesh(new THREE.BoxGeometry(5, 14, 5), bm); t.position.set(x, 6, z); t.rotation.y = a; t.castShadow = true; scene.add(t); } }
  const ships = [ship(), ship('#efe4cc', '#6a3a8a'), ship('#efe4cc', '#2f5aa0')], sp = [[-20, 0, 26], [34, 0, 14], [-58, 0, 40]]; ships.forEach((q, k) => { q.rotation.y = -0.5 + k * 0.5; scene.add(q); });
  const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd6a0', 8, r); scene.add(rays); const motes = dust(r, 400, [120, 30, 100, 40], 'rgba(255,240,210,1)', 0.3); scene.add(motes);
  const shots = [{ p: [20, 13, 66], l: [0, 14, -60], d: [-0.5, 0.05, -0.8] }, { c: [0, hy + 12, -66], p: [0, hy + 34, 0], orbit: 0.06, a0: 0.3, R: 62 }, { p: [-34, 5, 24], l: [10, 13, -50], d: [0.6, 0.03, -0.1] }, { p: [90, 70, 60], l: [0, 4, -60], d: [-0.8, 0, -0.6] }];
  return { scene, cam, ticks: [sw.userData.tick, rays.userData.tick, motes.userData.tick], move(t, e) { ships.forEach((q, k) => { q.position.set(sp[k][0] + t * 0.8 * Math.cos(q.rotation.y), Math.sin(t * 1.2 + k) * 0.25, sp[k][2] - t * 0.8 * Math.sin(q.rotation.y)); q.rotation.z = Math.sin(t + k) * 0.03; }); shoot(cam, shots, t, e); } };
}

function baghdad() {
  const W = place({ seed: 161, sun: [0.6, 0.32, -0.75], sky: ['#3668b4', '#ffd8a4', '#a88a60'], sunCol: '#ffc47a', fog: ['#eed4a8', 0.0032], sunPower: 3.0, span: 110 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const CZ = -80;
  const hfn = (x, z) => { const rv = Math.abs(z - 14 - Math.sin(x * 0.02) * 8); return nz(x * 0.02, z * 0.02, 3) * 1.6 - (rv < 18 ? (18 - rv) * 0.35 : 0); };
  terrain(scene, 700, 170, hfn, (x, z, y) => { const rv = Math.abs(z - 14 - Math.sin(x * 0.02) * 8); return rv < 30 ? [0.36, 0.44, 0.22] : [0.74, 0.58, 0.38]; }); const riv = water(scene, 700, -1.6, '#3a7a86', env);
  const cy = (R2, h, th, col) => { [R2, R2 - th].forEach((q) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(q, q, h, 72, 1, true), std(col, { side: THREE.DoubleSide })); w.position.set(0, h / 2, CZ); w.castShadow = w.receiveShadow = true; scene.add(w); }); const t = new THREE.Mesh(new THREE.RingGeometry(R2 - th, R2, 72), std(col, { side: THREE.DoubleSide })); t.rotation.x = -Math.PI / 2; t.position.set(0, h, CZ); t.receiveShadow = true; scene.add(t); };
  cy(70, 9, 3, '#d0a674'); cy(60, 13, 3.4, '#dcb482');
  for (let k = 0; k < 28; k++) { const a = k / 28 * 6.283 + 0.11; const t = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 16, 14), std('#d4aa78')); t.position.set(Math.sin(a) * 60, 8, CZ + Math.cos(a) * 60); t.castShadow = true; scene.add(t); }
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4 - Math.PI / 4; const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(13, 17, 13), std('#e4c08c')); b.position.y = 8.5; g.add(b); const ar = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 13.4, 24, 1, false, 0, Math.PI), std('#4a3220')); ar.rotation.set(Math.PI / 2, 0, Math.PI / 2); ar.rotation.set(Math.PI / 2, Math.PI / 2, 0); ar.position.y = 7; g.add(ar); const ab2 = new THREE.Mesh(new THREE.BoxGeometry(6, 7, 13.4), std('#4a3220')); ab2.position.y = 3.5; g.add(ab2); const d = dome(5, '#2f9a7a', { onion: 0.06, tall: 1.1 }); d.position.y = 19; g.add(d); shadeAll(g); g.position.set(Math.sin(a) * 65, 0, CZ + Math.cos(a) * 65); g.rotation.y = a; scene.add(g); }
  houses(scene, r, 330, [-56, 56, CZ - 56, CZ + 56], () => 0.6, { tall: 4, cols: ['#e8cca0', '#dcb888', '#f0dcb8'], skip: (x, z) => { const d = Math.hypot(x, z - CZ); return d > 53 || d < 28; } });
  // the palace with the great green dome, and a mosque with a tower, in the middle
  const pal = new THREE.Mesh(new THREE.BoxGeometry(26, 14, 26), std('#ecd0a0')); pal.position.set(0, 7, CZ); pal.castShadow = pal.receiveShadow = true; scene.add(pal); const gd = dome(10, '#1f8a62', { onion: 0.07, tall: 1.15, drum: '#e8c890' }); gd.position.set(0, 18, CZ); scene.add(gd);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const d = dome(2.6, '#2a9aa8', { onion: 0.08, tall: 1.15 }); d.position.set(a * 10, 15, CZ + b * 10); scene.add(d); });
  const mn = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.4, 32, 18), std('#e6c694')); mn.position.set(21, 16, CZ + 8); mn.castShadow = true; scene.add(mn); const md = dome(1.8, '#2a9aa8', { onion: 0.08, tall: 1.2 }); md.position.set(21, 33, CZ + 8); scene.add(md);
  trees(scene, r, 110, [-170, 170, -6, 60], hfn, 'palm', (x, z) => Math.abs(z - 14 - Math.sin(x * 0.02) * 8) < 13 || (Math.abs(x) < 9 && z > 20));
  const walk = crowd(scene, r, 16, ['#f0e4c8', '#3a5a7a', '#7a3a2a', '#4a6a4a', '#c8a060', '#5a4a6a'], [-13, 13, -4, 3], (x, z) => Math.max(0, hfn(x, z)));
  const boats = [ship('#f4ead0', '#2f7a5a'), ship('#f4ead0', '#b8702c')]; boats.forEach((b) => { b.scale.setScalar(0.7); scene.add(b); });
  const motes = dust(r, 600, [120, 24, 100, 50], 'rgba(255,236,200,1)', 0.28); scene.add(motes); const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd8a0', 8, r); scene.add(rays);
  const shots = [{ p: [0, 9, 56], l: [0, 12, -60], d: [0, 0.1, -0.7] }, { p: [70, 78, 50], l: [0, 0, CZ + 6], d: [-0.9, 0, -0.3] }, { c: [0, 13, CZ], p: [0, 34, 0], orbit: 0.07, a0: -0.9, R: 50 }, { p: [-30, 5, 23], l: [30, 9, -30], d: [0.6, 0.02, 0] }];
  return { scene, cam, ticks: [motes.userData.tick, riv.userData.tick, rays.userData.tick], move(t, e) { walk(t); boats.forEach((b, k) => { const x = -62 + k * 100 + t * 0.9; b.position.set(x, -1.4 + Math.sin(t * 1.3 + k) * 0.12, 14 + Math.sin(x * 0.02) * 8); }); shoot(cam, shots, t, e); } };
}

function library() { // House of Wisdom reading hall: arches, shelves of books, lamps, an astrolabe
  const r = rng(171), scene = new THREE.Scene(); scene.userData.grain = 0.35; scene.background = new THREE.Color('#1a1008'); scene.fog = new THREE.FogExp2('#3a2412', 0.014);
  const fl = noiseTex(512, 512, (x, w, h) => { x.fillStyle = '#c8a070'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#2a6a78' : '#d8b888'; x.save(); x.translate(i * 64 + 32, j * 64 + 32); x.rotate(Math.PI / 4); x.fillRect(-19, -19, 38, 38); x.rotate(Math.PI / 4); x.fillRect(-19, -19, 38, 38); x.restore(); } }); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(5, 14);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 80), new THREE.MeshStandardMaterial({ map: fl, roughness: 0.35 })); floor.rotation.x = -Math.PI / 2; floor.position.z = -25; floor.receiveShadow = true; scene.add(floor);
  const wall = std('#b08a5c', { roughness: 1 }); [-12.5, 12.5].forEach((x) => { const w = new THREE.Mesh(new THREE.BoxGeometry(1, 16, 80), wall); w.position.set(x, 8, -25); w.receiveShadow = true; scene.add(w); }); const ceil = new THREE.Mesh(new THREE.BoxGeometry(26, 1, 80), std('#6a4a2a')); ceil.position.set(0, 16, -25); scene.add(ceil);
  const end = new THREE.Mesh(new THREE.BoxGeometry(26, 16, 1), wall); end.position.set(0, 8, -62); scene.add(end); const win = new THREE.Mesh(new THREE.CircleGeometry(4, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.35, 0.85) })); win.position.set(0, 9, -61.4); scene.add(win); for (let k = 0; k < 8; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 8, 0.2), std('#4a2e18')); b.position.set(0, 9, -61.2); b.rotation.z = k * Math.PI / 8; scene.add(b); }
  const bn = 2600, books = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std('#ffffff', { roughness: 0.7 }), bn), C = new THREE.Color(), pal = ['#7a2a1e', '#2a4a6a', '#3a5a34', '#a8742a', '#5a2a4a', '#c8a870']; let bi = 0;
  for (let b = 0; b < 8; b++) [-1, 1].forEach((sd) => { const z = 6 - b * 8; const back2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 9.6, 6.2), std('#3a2412')); back2.position.set(sd * 11.9, 4.9, z); scene.add(back2);
    for (let q = 0; q < 6; q++) { const sh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 6.2), std('#5a3a1e')); sh.position.set(sd * 11.3, 0.4 + q * 1.8, z); sh.castShadow = true; scene.add(sh); if (q < 5) for (let zz = -2.9; zz < 2.9 && bi < bn;) { const w = 0.14 + r() * 0.2, h = 1.0 + r() * 0.45; if (r() < 0.93) { _M.compose(_P.set(sd * (11.25 + r() * 0.12), 0.5 + q * 1.8 + h / 2, z + zz + w / 2), _Q.identity(), _S.set(0.95, h, w * 0.92)); books.setMatrixAt(bi, _M); books.setColorAt(bi++, C.set(pal[Math.floor(r() * 6)]).multiplyScalar(0.7 + r() * 0.5)); } zz += w; } }
    const c = column(9.5, 0.45, '#e8d4ac', 16); c.position.set(sd * 9.6, 0, z - 4); scene.add(c); });
  books.count = bi; books.castShadow = true; scene.add(books);
  for (let b = 0; b < 8; b++) { const a = new THREE.Mesh(new THREE.TorusGeometry(9.6, 0.5, 10, 40, Math.PI), std('#e0c08c')); a.scale.y = 0.55; a.position.set(0, 10, 2 - b * 8); a.castShadow = true; scene.add(a); }
  const lamps = []; for (let b = 0; b < 5; b++) { const z = 0 - b * 12; const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 6, 6), std('#c89a3a')); ch.position.set(0, 13, z); scene.add(ch); const g = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 1.25, 0.5) })); g.position.set(0, 9.8, z); scene.add(g); const p = new THREE.PointLight('#ffb868', 34, 24, 1.8); p.position.set(0, 9.4, z); scene.add(p); lamps.push(p); }
  // reading table with open books and a brass astrolabe on a stand
  const tb = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.25, 9), std('#6a4424', { roughness: 0.5 })); tb.position.set(0, 2.2, -8); tb.castShadow = tb.receiveShadow = true; scene.add(tb); [[-2, -4], [2, -4], [-2, 4], [2, 4]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 2.2, 10), std('#5a381c')); l.position.set(x, 1.1, -8 + z); scene.add(l); });
  const pg = noiseTex(256, 180, (x, w, h) => { x.fillStyle = '#f2e6c6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(50,28,12,0.75)'; x.lineWidth = 2; for (let c = 0; c < 2; c++) for (let j = 0; j < 9; j++) { x.beginPath(); for (let i = 0; i < 24; i++) x.lineTo(16 + c * 124 + i * 4.2, 24 + j * 15 + Math.sin(i * 1.9 + j * 7) * 2.6); x.stroke(); } x.strokeStyle = '#a8381e'; x.beginPath(); x.arc(194, 90, 34, 0, 7); x.moveTo(160, 90); x.lineTo(228, 90); x.moveTo(194, 56); x.lineTo(220, 112); x.stroke(); });
  [[-1.1, -6.2, 0.2], [1.1, -8.4, -0.3], [-0.9, -10.6, 0.1]].forEach(([x, z, a]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 1.35), new THREE.MeshStandardMaterial({ map: pg, roughness: 0.9 })); b.position.set(x, 2.42, z); b.rotation.y = a; b.castShadow = true; scene.add(b); });
  const br = std('#d8a43a', { metalness: 0.85, roughness: 0.28 }); const as = new THREE.Group(); [1.2, 0.92, 0.6].forEach((q) => as.add(new THREE.Mesh(new THREE.TorusGeometry(q, 0.06, 10, 48), br))); const dk = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 48), std('#a87a24', { metalness: 0.8, roughness: 0.4 })); dk.rotation.x = Math.PI / 2; dk.position.z = -0.06; as.add(dk); for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; const tk = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.04), std('#3a2408')); tk.position.set(Math.sin(a) * 1.05, Math.cos(a) * 1.05, 0.03); tk.rotation.z = -a; as.add(tk); } const hand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.06), br); hand.position.z = 0.1; as.add(hand); as.position.set(0.9, 3.9, -5.4); shadeAll(as); scene.add(as); const sd2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.35, 0.5, 12), br); sd2.position.set(0.9, 2.55, -5.4); scene.add(sd2);
  scene.add(new THREE.HemisphereLight('#ffe0b0', '#4a2e18', 0.9)); const sun = new THREE.SpotLight('#ffe2b0', 260, 90, 0.4, 0.7, 1.4); sun.position.set(0, 13, -58); sun.target.position.set(0, 0, -10); scene.add(sun, sun.target);
  const motes = dust(r, 500, [20, 13, 50, 6], 'rgba(255,226,170,1)', 0.09); scene.add(motes); const cam = new THREE.PerspectiveCamera(52, RW / RH, 0.05, 200);
  const shots = [{ p: [0, 5.4, 9], l: [0, 6, -40], d: [0, 0.02, -0.35] }, { p: [2.6, 4.3, -1.2], l: [0.5, 3.4, -6.5], d: [-0.07, 0.01, -0.06] }, { p: [-6, 4, 2], l: [11, 5, -12], d: [0.05, 0.02, -0.35] }, { p: [-0.6, 5.6, -3.4], l: [-0.4, 2.4, -8], d: [0, -0.02, -0.12] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { hand.rotation.z = t * 0.35; lamps.forEach((l, k) => { l.intensity = 32 + Math.sin(t * 9 + k * 2) * 5; }); shoot(cam, shots, t, e); } };
}

function maya() {
  const W = place({ seed: 181, sun: [0.5, 0.3, -0.85], sky: ['#3f7cc4', '#ffdcae', '#3a5a34'], sunCol: '#ffc880', fog: ['#d4d4b0', 0.0048], sunPower: 3.0, span: 90 });
  const { r, nz, scene, cam } = W; const clear = (x, z) => Math.abs(x) < 36 && z > -76 && z < 34;
  const hfn = (x, z) => { const k = clear(x, z) ? 0 : 1; const ed = Math.max(0, Math.min(1, Math.max((Math.abs(x) - 36) / 20, (z - 34) / 20, (-76 - z) / 20))); return nz(x * 0.02, z * 0.02, 4) * 10 * ed * k - ed * 2; };
  terrain(scene, 700, 170, hfn, (x, z, y) => (clear(x, z) ? [0.5 + nz(x * 0.15, z * 0.15) * 0.12, 0.54, 0.32] : [0.16, 0.28 + nz(x * 0.06, z * 0.06) * 0.12, 0.1]));
  const st1 = noiseTex(256, 256, (x, w, h) => { x.fillStyle = '#cfc6ae'; x.fillRect(0, 0, w, h); for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const v = 170 + r() * 50; x.fillStyle = `rgb(${v},${v - 8},${v - 30})`; x.fillRect(i * 30 - (j % 2) * 14, j * 22, 28, 20); } x.fillStyle = 'rgba(70,100,50,0.25)'; for (let k = 0; k < 40; k++) x.fillRect(r() * w, r() * h, 6 + r() * 20, 8 + r() * 30); });
  const pyr = (x, z, tiers, base2, th, s2 = 1) => { const g = new THREE.Group(), mt = new THREE.MeshStandardMaterial({ map: st1, roughness: 1 }); for (let k = 0; k < tiers; k++) { const w = base2 * (1 - k / tiers * 0.72); const b = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.66, w * 0.707, th, 4), mt); b.rotation.y = Math.PI / 4; b.position.y = th * (k + 0.5); g.add(b); }
    const H2 = tiers * th, run = base2 * 0.5 + 1.6, tr = base2 * 0.5 * 0.33; const n = Math.round(H2 / 0.55); for (let k = 0; k < n; k++) { const f = k / n; const q = new THREE.Mesh(new THREE.BoxGeometry(base2 * 0.24, 0.55, 2.4), std('#ddd4bc')); q.position.set(0, k * 0.55 + 0.27, run - f * (run - tr) ); g.add(q); }
    const tm = new THREE.Mesh(new THREE.BoxGeometry(base2 * 0.27, th * 1.6, base2 * 0.2), mt); tm.position.y = H2 + th * 0.8; g.add(tm); const dr = new THREE.Mesh(new THREE.BoxGeometry(base2 * 0.07, th * 1.1, 0.3), std('#1a1410')); dr.position.set(0, H2 + th * 0.55, base2 * 0.1 + 0.05); g.add(dr); const cr = new THREE.Mesh(new THREE.BoxGeometry(base2 * 0.22, th * 1.7, base2 * 0.05), std('#b85a3c')); cr.position.set(0, H2 + th * 2.4, 0); g.add(cr); shadeAll(g); g.scale.setScalar(s2); g.position.set(x, 0, z); scene.add(g); return g; };
  pyr(0, -56, 9, 30, 3.0); const p2 = pyr(-29, -18, 6, 20, 2.3); p2.rotation.y = Math.PI / 2; const p3 = pyr(29, -22, 6, 20, 2.3); p3.rotation.y = -Math.PI / 2; [[-90, -150, 1.2], [80, -170, 1.3], [-140, -70, 0.9]].forEach(([x, z, q]) => { const g = pyr(x, z, 9, 30, 3.2, q); g.position.y = hfn(x, z) + 3; });
  // carved standing stones and round altars in the plaza
  const gl = noiseTex(256, 512, (x, w, h) => { x.fillStyle = '#bdb49c'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,58,40,0.85)'; x.lineWidth = 5; for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { x.save(); x.translate(46 + i * 82, 40 + j * 72); x.beginPath(); x.roundRect(-34, -30, 68, 60, 16); x.stroke(); x.beginPath(); x.arc(-8, -4, 9 + r() * 6, 0, 7); x.moveTo(8, 12); x.lineTo(24, 12); x.moveTo(-24, 18); x.lineTo(20, 20); x.stroke(); for (let q = 0; q < 1 + Math.floor(r() * 3); q++) { x.beginPath(); x.arc(20, -16 + q * 12, 3, 0, 7); x.stroke(); } x.restore(); } });
  [[-9, -8], [9, -8], [-9, 8], [9, 8]].forEach(([x, z]) => { const s3 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 5, 0.9), new THREE.MeshStandardMaterial({ map: gl, roughness: 1 })); s3.position.set(x, 2.5, z); s3.castShadow = true; scene.add(s3); const al = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 0.8, 24), std('#b8ae96')); al.position.set(x, 0.4, z + 3); al.castShadow = true; scene.add(al); });
  trees(scene, r, 620, [-190, 190, -260, 90], hfn, 'round', (x, z) => Math.abs(x) < 42 && z > -82 && z < 60); trees(scene, r, 60, [-70, 70, -100, 50], hfn, 'palm', (x, z) => Math.abs(x) < 42 && z > -82);
  const walk = crowd(scene, r, 14, ['#e8dcc0', '#b84a34', '#2f7a72', '#d8a04a', '#f0e8d4'], [-14, 14, -24, 12], () => 0, { turban: false, skin: '#94603e', belt: '#2f7a72' });
  const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffe0a8', 12, r); scene.add(rays); const motes = dust(r, 800, [80, 26, 90, 30], 'rgba(255,240,200,1)', 0.22); scene.add(motes);
  const shots = [{ p: [0, 4, 32], l: [0, 15, -50], d: [0, 0.08, -0.6] }, { p: [34, 44, 40], l: [0, 10, -50], d: [-0.8, 0, -0.5] }, { p: [-5.4, 3, 16.5], l: [-9.6, 3, 7], d: [0.08, 0, -0.18] }, { c: [0, 18, -56], p: [0, 38, 0], orbit: 0.06, a0: -0.5, R: 58 }];
  return { scene, cam, ticks: [motes.userData.tick, rays.userData.tick], move(t, e) { walk(t); shoot(cam, shots, t, e); } };
}

// ---------- worlds for E50-56 ----------
function box(g, w, h, d, x, y, z, m, ry = 0) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.y = ry; g.add(b); return b; }
function gable(g, w, h, d, x, y, z, m, ry = 0) { const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, h); sh.closePath(); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; }
function crenels(g, len, y, z, m, alongX = true, x0 = 0) { for (let q = -len / 2 + 0.6; q < len / 2; q += 1.7) box(g, alongX ? 0.95 : 0.8, 1.1, alongX ? 0.8 : 0.95, alongX ? x0 + q : x0, y + 0.55, alongX ? z : z + q, m); }
function roundTower(g, R2, h, x, z, m, o = {}) { const t = new THREE.Mesh(new THREE.CylinderGeometry(R2, R2 * 1.08, h, 28), m); t.position.set(x, h / 2, z); g.add(t); const c = new THREE.Mesh(new THREE.CylinderGeometry(R2 * 1.14, R2, 1.4, 28), m); c.position.set(x, h, z); g.add(c);
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; box(g, R2 * 0.32, 1.1, 0.7, x + Math.sin(a) * R2 * 1.04, h + 1.2, z + Math.cos(a) * R2 * 1.04, m, a); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.4; box(g, 0.28, 1.7, 0.25, x + Math.sin(a) * R2 * 1.04, h * (0.45 + (k % 2) * 0.25), z + Math.cos(a) * R2 * 1.04, std('#14100c'), a); }
  if (o.roof) { const r2 = new THREE.Mesh(new THREE.ConeGeometry(R2 * 1.2, R2 * 2.4, 28), std(o.roof)); r2.position.set(x, h + 0.7 + R2 * 1.2, z); g.add(r2); } }
function horse(col = '#6a4428', rider = null) { return FM.horse(...arguments);
  const g = new THREE.Group(), m = std(col, { roughness: 0.8 }), dk = std('#1e1410'), legs = []; g.userData.mv = 1;
  const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.0, 6, 16), m); b.rotation.z = Math.PI / 2; b.position.y = 1.45; g.add(b); const rump = new THREE.Mesh(new THREE.SphereGeometry(0.47, 16, 12), m); rump.position.set(-0.5, 1.52, 0); g.add(rump);
  const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.32, 0.95, 12), m); nk.position.set(0.95, 1.95, 0); nk.rotation.z = -0.65; g.add(nk); const hd = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.42, 5, 12), m); hd.position.set(1.42, 2.22, 0); hd.rotation.z = 1.05; g.add(hd);
  [-0.08, 0.08].forEach((z) => { const e = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 6), m); e.position.set(1.22, 2.5, z); g.add(e); }); const mn = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 0.07), dk); mn.position.set(0.8, 2.12, 0); mn.rotation.z = -0.65; g.add(mn);
  const tl = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.75, 4, 8), dk); tl.position.set(-1.1, 1.25, 0); tl.rotation.z = -0.35; g.add(tl);
  [[-0.6, -0.2], [-0.6, 0.2], [0.55, -0.2], [0.55, 0.2]].forEach(([x, z]) => { const pv = new THREE.Group(); pv.position.set(x, 1.3, z); const u = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.075, 0.7, 8), m); u.position.y = -0.33; pv.add(u); const kn = new THREE.Group(); kn.position.y = -0.66; const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.6, 8), m); l.position.y = -0.28; kn.add(l); const hf = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.085, 0.1, 8), dk); hf.position.y = -0.59; kn.add(hf); pv.add(kn); g.add(pv); legs.push([pv, kn]); });
  if (rider) { const rm = std(rider.robe || '#7a3a2a'), sk = std('#b8845c'); const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.5, 5, 12), rm); t.position.y = 2.3; g.add(t); const h = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), sk); h.position.y = 2.88; g.add(h); const hat = new THREE.Mesh(rider.helm ? new THREE.SphereGeometry(0.18, 14, 10, 0, 6.3, 0, 1.6) : new THREE.ConeGeometry(0.2, 0.3, 14), std(rider.hat || '#8a5a30', rider.helm ? { metalness: 0.7, roughness: 0.3 } : {})); hat.position.y = rider.helm ? 2.92 : 3.08; g.add(hat); [-0.4, 0.4].forEach((z) => { const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.6, 4, 8), rm); l.position.set(0.1, 1.6, z); l.rotation.z = 0.25; g.add(l); }); [-0.28, 0.28].forEach((z) => { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.42, 4, 8), rm); a.position.set(0.24, 2.3, z); a.rotation.z = 1.0; g.add(a); });
    if (rider.lance) { const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 3.6, 8), std('#8a6a40')); ln.position.set(0.3, 3.0, 0.42); ln.rotation.z = -0.12; g.add(ln); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), std(rider.flag || '#a83a2c', { side: THREE.DoubleSide })); fl.position.set(0.1, 4.5, 0.42); g.add(fl); } }
  g.userData.run = (t, gallop = 1) => { legs.forEach(([pv, kn], j) => { const q = Math.sin(t * (4 + gallop * 6) + [0, 0.6, 3.1, 3.7][j]); pv.rotation.z = q * (0.3 + gallop * 0.45); kn.rotation.z = -Math.max(0, -q) * (0.5 + gallop * 0.8); }); };
  return shadeAll(g);
}

function fjord() {
  const W = place({ seed: 191, sun: [0.35, 0.2, -0.95], sky: ['#3c5f8c', '#e8d0b8', '#40566a'], sunCol: '#ffd0a0', fog: ['#c4c8cc', 0.0036], sunPower: 2.6, span: 90, hemi: ['#d4e2f0', '#3e4a44', 0.9] });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky);
  const hfn = (x, z) => { const mid = Math.sin(z * 0.014) * 18, d = Math.abs(x - mid) - 34 - nz(z * 0.03, 3) * 16; return d < 0 ? -6 : Math.min(95, d * (1.0 + nz(x * 0.01, z * 0.01) * 1.0)) * (0.55 + nz(x * 0.02, z * 0.02, 4) * 0.95) - 2; };
  terrain(scene, 900, 230, hfn, (x, z, y) => { const v = nz(x * 0.07, z * 0.07, 3); return y > 62 + v * 30 ? [0.9, 0.93, 0.97] : y > 30 + v * 22 ? [0.34 + v * 0.12, 0.35 + v * 0.1, 0.36] : [0.16 + v * 0.08, 0.27 + v * 0.1, 0.15]; }, 1);
  const sw = water(scene, 900, 0, '#2f6474', env);
  KIT.conifers(scene, r, 1300, [-130, 130, -260, 70], hfn, [5, 10], [0.33, 0.4, 0.2], (x, z) => { const y = hfn(x, z); return y < 2.5 || y > 40; });
  // longship: slim hull, dragon head, striped sail, shields along the rail
  const long = (stripe) => { const g = new THREE.Group(), wd = std('#5a3a22'); g.userData.mv = 1; const hg = new THREE.SphereGeometry(1, 36, 14, 0, 6.2832, Math.PI / 2, Math.PI / 2); hg.scale(9, 1.7, 1.7); const q = hg.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) / 9; q.setY(i, q.getY(i) + Math.pow(Math.abs(x), 3) * 2.2); } hg.computeVertexNormals(); const h = new THREE.Mesh(hg, std('#5a3a22', { side: THREE.DoubleSide })); h.position.y = 1.2; g.add(h); box(g, 13, 0.12, 2.2, 0, 1.0, 0, std('#8a6238'));
    [1, -1].forEach((sd) => { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(8.4 * sd, 2.8, 0), new THREE.Vector3(9.4 * sd, 4.2, 0), new THREE.Vector3(9.2 * sd, 5.6, 0), new THREE.Vector3((sd > 0 ? 9.9 : 8.6) * sd, 6.1, 0)]); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.2, 8), wd)); }); const dh = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.1, 10), wd); dh.position.set(10.2, 6.1, 0); dh.rotation.z = -1.75; g.add(dh);
    const cl = ['#b8402c', '#d8a83a', '#2f5a7a', '#e8dcc0']; for (let k = 0; k < 11; k++) [-1, 1].forEach((sd) => { const x = -6 + k * 1.2; const s2 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 20), std(cl[k % 4])); s2.rotation.x = Math.PI / 2; s2.position.set(x, 1.65 + Math.pow(Math.abs(x / 9), 3) * 2.2, sd * 1.66 * Math.sqrt(Math.max(0.1, 1 - (x / 9) ** 2))); g.add(s2); const bs = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), std('#b0b0b0', { metalness: 0.8, roughness: 0.3 })); bs.position.copy(s2.position); bs.position.z += sd * 0.06; g.add(bs); const o = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 4.4, 6), std('#a88458')); o.position.set(x + 0.4, 0.7, sd * 3); o.rotation.x = sd * 1.1; g.add(o); });
    for (let k = 0; k < 8; k++) { const p = person(['#6a4a32', '#4a5a4a', '#7a3a2a', '#5a5a6a'][k % 4], null, { skin: '#d8a888' }); p.position.set(-5 + k * 1.35, 0.7, (k % 2 ? 0.6 : -0.6)); p.scale.setScalar(0.85); g.add(p); }
    const ms = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 10, 10), wd); ms.position.y = 6; g.add(ms); const tx = noiseTex(256, 256, (x) => { for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#eee2c8' : stripe; x.fillRect(k * 32, 0, 32, 256); } }); const sg = new THREE.PlaneGeometry(9, 6.4, 16, 10), sp2 = sg.attributes.position; for (let i = 0; i < sp2.count; i++) { const a = sp2.getX(i) / 4.5, b = sp2.getY(i) / 3.2; sp2.setZ(i, (1 - a * a) * (1 - b * b * 0.5) * 1.5); } sg.computeVertexNormals(); const sl = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.95 })); sl.rotation.y = Math.PI / 2; sl.position.set(0.2, 7.4, 0); g.add(sl); return shadeAll(g); };
  const S4 = [[long('#a83224'), 0, -26, 0], [long('#2f4a6a'), -16, -58, 2], [long('#a83224'), 12, -92, 4]]; S4.forEach(([g]) => scene.add(g));
  // shore village with turf longhouses
  const vx = 40; for (let k = 0; k < 6; k++) { const g = new THREE.Group(); box(g, 6, 2.4, 13, 0, 1.2, 0, std('#6a4a2e')); gable(g, 8, 4.2, 14, 0, 2.2, 0, std('#5a6a34', { roughness: 1 })); box(g, 1.3, 2, 0.2, 0, 1, 6.6, std('#2a1a10')); const z = -10 - k * 17; let x = vx; while (hfn(x, z) < 1.2 && x < 90) x += 1; g.position.set(x + 5, hfn(x + 5, z) - 0.6, z); g.rotation.y = -1.2 + r() * 0.6; shadeAll(g); scene.add(g); }
  const mist = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffe0c0', 6, r); scene.add(mist);
  const shots = [{ p: [19, 5, 2], l: [2, 5, -34], d: [-0.5, 0.03, -0.3] }, { p: [-9, 2.8, -10], l: [4, 5, -30], d: [0.1, 0.02, -0.35] }, { p: [6, 38, 40], l: [0, 8, -90], d: [0, 0, -1.2] }, { p: [-14, 9, 16], l: [26, 7, -70], d: [0.3, 0.02, -0.6] }];
  return { scene, cam, ticks: [sw.userData.tick, mist.userData.tick], move(t, e) { S4.forEach(([g, x, z, ph], k) => { g.position.set(x + Math.cos(1.25) * t * 1.2, Math.sin(t * 1.3 + ph) * 0.22, z - Math.sin(1.25) * t * 1.2); g.rotation.set(Math.sin(t * 1.1 + ph) * 0.03, 1.05 + k * 0.1, Math.sin(t * 0.9 + ph) * 0.03); }); shoot(cam, shots, t, e); } };
}

function castle() {
  const W = place({ seed: 201, sun: [-0.6, 0.38, 0.55], sky: ['#3f78c0', '#e6e4dc', '#6a7a54'], sunCol: '#ffe2b0', fog: ['#d8dcd4', 0.0036], sunPower: 3.0, span: 80 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const D = (x, z) => Math.max(Math.abs(x), Math.abs(z + 40));
  const hfn = (x, z) => { const d = D(x, z); if (d < 30) return 2; if (d < 42) return 2 - Math.min(1, (d - 30) / 3) * Math.min(1, (42 - d) / 3) * 6; return 1 + nz(x * 0.02, z * 0.02, 3) * 8 * Math.min(1, (d - 42) / 40) + Math.min(1, (d - 42) / 6) * 0.6; };
  terrain(scene, 700, 230, hfn, (x, z, y) => { const f = Math.floor((x + 500) / 26) + Math.floor((z + 500) / 20), v = nz(x * 0.1, z * 0.1) * 0.1; if (Math.abs(x) < 3.4 && z > 2) return [0.46 + v, 0.38 + v, 0.26]; if (D(x, z) > 58) return [[0.27, 0.38, 0.15], [0.55, 0.47, 0.2], [0.33, 0.42, 0.17], [0.38, 0.3, 0.18]][((f % 4) + 4) % 4].map((q) => q + v); return [0.25 + v, 0.36 + v, 0.15]; });
  const mt = water(scene, 86, -0.6, '#2c5058', env); mt.position.z = -40;
  const g = new THREE.Group(), st = std('#b4aa98', { roughness: 0.95 }), rf = '#5a6478'; const X = 25;
  [[0, X, true], [0, -X, true], [X, 0, false], [-X, 0, false]].forEach(([x, z, al], k) => { if (k === 0) [-15, 15].forEach((q) => box(g, 21, 12, 2.6, q, 6, z, st)); else box(g, al ? 50 : 2.6, 12, al ? 2.6 : 50, x, 6, z, st); crenels(g, 50, 12, z + (al ? 1 * Math.sign(z) : 0), st, al, al ? 0 : x + Math.sign(x)); });
  [[-X, -X], [X, -X], [-X, X], [X, X]].forEach(([x, z]) => roundTower(g, 4.6, 18, x, z, st, { roof: rf })); [-5.4, 5.4].forEach((x) => roundTower(g, 3.4, 17, x, X + 1, st)); box(g, 8, 6, 4, 0, 11.5, X, st); crenels(g, 8, 14.5, X + 1.6, st); box(g, 6.6, 8.6, 1, 0, 4.3, X - 0.6, std('#1c140e')); for (let k = 0; k < 6; k++) box(g, 0.2, 6, 0.2, -2.7 + k * 1.08, 6.6, X + 0.4, std('#3a3a3c', { metalness: 0.6, roughness: 0.5 }));
  box(g, 5.6, 0.5, 16, 0, 0.2, X + 9, std('#6a4a2c')); // drawbridge
  box(g, 17, 27, 17, 0, 13.5, -6, st); [-1, 1].forEach((a) => { crenels(g, 17, 27, -6 + a * 8.2, st); crenels(g, 17, 27, -6, st, false, a * 8.2); [-1, 1].forEach((b) => { box(g, 3.6, 31, 3.6, a * 8.4, 15.5, -6 + b * 8.4, st); const cn = new THREE.Mesh(new THREE.ConeGeometry(3, 5, 4), std(rf)); cn.rotation.y = Math.PI / 4; cn.position.set(a * 8.4, 33.5, -6 + b * 8.4); g.add(cn); }); }); for (let j = 0; j < 3; j++) for (let k = 0; k < 4; k++) box(g, 0.9, 2.3, 0.3, -5.1 + k * 3.4, 8 + j * 7, 2.6, std('#20180f'));
  const flags = [[0, 27, -6], [-X, 28, X], [X, 28, X]].map(([x, y, z]) => { box(g, 0.14, 7, 0.14, x, y + 3.5, z, std('#5a4028')); const fg = new THREE.PlaneGeometry(4, 2, 12, 3), f = new THREE.Mesh(fg, std('#a82a24', { side: THREE.DoubleSide })); f.position.set(x + 2, y + 5.8, z); g.add(f); return f; });
  shadeAll(g); g.position.set(0, 1.6, -40); scene.add(g);
  houses(scene, r, 46, [-86, 86, 20, 74], hfn, { gable: true, tall: 2, cols: ['#e8dcc0', '#d8c8a4', '#c8b48c'], skip: (x, z) => Math.abs(x) < 11 }); trees(scene, r, 260, [-260, 260, -260, 130], hfn, 'round', (x, z) => D(x, z) < 60 || Math.abs(x) < 9 || (Math.abs(x) < 90 && z > 10 && z < 80));
  const kn = [['#4a3222', '#a82a24'], ['#d8d0c4', '#2a4a8a'], ['#2a2220', '#a82a24'], ['#7a5232', '#c89a2a']].map(([c, f], k) => { const h = horse(c, { robe: f, hat: '#c0c4c8', helm: 1, lance: 1, flag: f }); scene.add(h); return h; });
  const folk = crowd(scene, r, 12, ['#6a5a3a', '#7a4a3a', '#4a5a4a', '#8a7a5a'], [-22, 22, 26, 56], hfn, { turban: false, skin: '#d0a080' }); const motes = dust(r, 400, [80, 22, 80, 50], 'rgba(255,248,226,1)', 0.22); scene.add(motes);
  const shots = [{ p: [8, 7, 52], l: [0, 15, -30], d: [-0.25, 0.05, -0.8] }, { c: [0, 13, -40], p: [0, 42, 0], orbit: 0.06, a0: 0.5, R: 78 }, { p: [-7, 3.6, 28], l: [2, 5, -12], d: [0.1, 0.02, -0.25] }, { p: [34, 27, 74], l: [-10, 7, -14], d: [-0.6, 0, -0.5] }];
  return { scene, cam, ticks: [motes.userData.tick, mt.userData.tick], move(t, e) { folk(t); flags.forEach((f, j) => { const q = f.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const u = (q.getX(i) + 2) / 4; q.setZ(i, Math.sin(u * 5 - t * 6 + j) * 0.4 * u); } q.needsUpdate = true; f.geometry.computeVertexNormals(); });
    kn.forEach((h, k) => { const z = 2 + k * 5.2 + t * 1.7, x = (k % 2 ? 1.1 : -1.1); h.position.set(x, Math.max(hfn(x, z), z < 5 ? 2.1 : -9) + 0.05, z); h.rotation.y = -Math.PI / 2; h.userData.run(t + k, 0.1); }); shoot(cam, shots, t, e); } };
}

function holycity() {
  const W = place({ seed: 211, sun: [0.65, 0.3, -0.55], sky: ['#3d74bc', '#ffdcb0', '#a89470'], sunCol: '#ffca88', fog: ['#ecd8b4', 0.0034], sunPower: 3.0, span: 100 });
  const { r, nz, scene, cam } = W; const d0 = (x, z) => Math.hypot(x / 62, (z + 60) / 44);
  const hfn = (x, z) => { const d = d0(x, z); const pl = d < 1 ? 10 : 10 - Math.min(1, (d - 1) / 0.5) * 11; return pl + (d > 1 ? nz(x * 0.02, z * 0.02, 4) * 14 * Math.min(1, d - 1) - 3 * Math.min(1, d - 1) : 0); };
  terrain(scene, 800, 190, hfn, (x, z, y) => { const v = nz(x * 0.07, z * 0.07, 3) * 0.16; return [0.6 + v, 0.52 + v, 0.35 + v * 0.7]; }); mountains(scene, r, nz, '#a89878', 330, 26, 36);
  const lime = std('#e2cda0', { roughness: 0.95 }), g = new THREE.Group(); const n = 40, P2 = (k) => { const a = k / n * 6.2832; return [Math.sin(a) * 60, -60 + Math.cos(a) * 42]; };
  for (let k = 0; k < n; k++) { const [x, z] = P2(k), [x2, z2] = P2(k + 1), L = Math.hypot(x2 - x, z2 - z), ry = -Math.atan2(z2 - z, x2 - x); if (k !== 0 && k !== n - 1) box(g, L + 0.3, 12, 2.2, (x + x2) / 2, 14, (z + z2) / 2, lime, ry); for (let q = 0; q < 5; q++) if (k !== 0 && k !== n - 1) box(g, 1.0, 1.2, 0.9, x + (x2 - x) * (q + 0.5) / 5, 20.6, z + (z2 - z) * (q + 0.5) / 5, lime, ry); if (k % 4 === 2) { box(g, 7, 17, 7, x, 16.5, z, lime, ry); } }
  box(g, 20, 15, 5, 0, 15.5, -18, lime); [-9, 9].forEach((x) => { box(g, 7, 20, 8, x, 18, -18, lime); crenels(g, 7, 28, -14.4, lime, true, x); }); crenels(g, 11, 23, -15.9, lime); box(g, 6, 9, 0.6, 0, 13.5, -15.3, std('#3a2614')); const ga = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.6, 24), std('#3a2614')); ga.rotation.x = Math.PI / 2; ga.position.set(0, 18, -15.3); g.add(ga);
  // golden dome on an octagon, and a domed stone church with a bell tower
  const oc = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 9.5, 8, 8), std('#3a7a94', { roughness: 0.45 })); oc.position.set(24, 17, -64); g.add(oc); for (let k = 0; k < 8; k++) for (let q = -1; q <= 1; q++) { const a = (k + 0.5) / 8 * 6.2832, R3 = 9.5 * Math.cos(Math.PI / 8); box(g, 1.5, 3.4, 0.25, 24 + Math.sin(a) * R3 + Math.cos(a) * q * 2.2, 17.4, -64 + Math.cos(a) * R3 - Math.sin(a) * q * 2.2, std('#f0e2b8'), a); box(g, 1.0, 2.8, 0.3, 24 + Math.sin(a) * R3 + Math.cos(a) * q * 2.2, 17.2, -64 + Math.cos(a) * R3 - Math.sin(a) * q * 2.2, std('#1e3a4a'), a); } const ob = new THREE.Mesh(new THREE.CylinderGeometry(9.7, 9.7, 3.4, 8), std('#ece2cc')); ob.position.set(24, 11.8, -64); g.add(ob); const gd = dome(6, '#e8b23a', { tall: 1.1, metal: 0.85, rough: 0.25, drum: '#3a7a94' }); gd.position.set(24, 24.6, -64); g.add(gd); box(g, 34, 1.6, 30, 24, 10.6, -64, std('#d8c8a4'));
  box(g, 15, 11, 20, -22, 15.5, -62, lime); const cd = dome(5.6, '#8a8e92', { tall: 0.95, drum: '#e2cda0' }); cd.position.set(-22, 23.5, -65); g.add(cd); box(g, 5, 21, 5, -31, 20.5, -52, lime); const bt = new THREE.Mesh(new THREE.ConeGeometry(4, 4, 4), std('#b06a4a')); bt.rotation.y = Math.PI / 4; bt.position.set(-31, 33, -52); g.add(bt);
  shadeAll(g); scene.add(g); houses(scene, r, 330, [-54, 54, -96, -24], () => 10, { tall: 5, cols: ['#ecd8ac', '#e0c898', '#f2e2be'], skip: (x, z) => d0(x, z) > 0.88 || (Math.abs(x - 24) < 19 && Math.abs(z + 64) < 17) || (Math.abs(x + 24) < 13 && Math.abs(z + 60) < 14) || (Math.abs(x) < 4 && z > -50) });
  for (let k = 0; k < 16; k++) { const a = r() * 6.28, q = r() * 0.75, x = Math.sin(a) * 60 * q, z = -60 + Math.cos(a) * 42 * q; if (Math.abs(x - 24) < 18 && Math.abs(z + 64) < 17) continue; const d = dome(1.6 + r(), '#e8d6ac', { tall: 0.8, drum: '#e2cda0' }); d.position.set(x, 16.4 + r() * 2, z); scene.add(d); }
  trees(scene, r, 260, [-170, 170, -190, 90], hfn, 'olive', (x, z) => d0(x, z) < 1.25 || Math.abs(x) < 7);
  const walk = crowd(scene, r, 14, ['#e8dcc0', '#7a5a3a', '#3a5a6a', '#a8543a', '#d8c8a0'], [-6, 6, 6, 34], hfn); const cm = [camel('#2f5aa0'), camel()]; cm.forEach((c) => { c.scale.setScalar(0.8); scene.add(c); });
  const motes = dust(r, 600, [100, 30, 90, 50], 'rgba(255,238,204,1)', 0.25); scene.add(motes); const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffdca4', 7, r); scene.add(rays);
  const shots = [{ p: [5, hfn(5, 54) + 6, 54], l: [0, 17, -40], d: [-0.1, 0.05, -0.8] }, { p: [52, 48, 26], l: [4, 12, -62], d: [-0.8, 0, -0.35] }, { p: [40, 32, -24], l: [22, 22, -66], d: [-0.45, 0.03, -0.2] }, { p: [-62, 50, 26], l: [2, 12, -62], d: [0.8, 0, -0.3] }];
  return { scene, cam, ticks: [motes.userData.tick, rays.userData.tick], move(t, e) { walk(t); cm.forEach((c, k) => { const z = 30 - t * 1.0 - k * 6, x = -3.4 + k * 0.6; c.position.set(x, hfn(x, z), z); c.rotation.y = Math.PI / 2; c.userData.legs.forEach((l, j) => { l.rotation.z = Math.sin(t * 2.2 + k + (j % 2 ? 3.14 : 0) + (j > 1 ? 0.6 : 0)) * 0.3; }); }); shoot(cam, shots, t, e); } };
}

function steppe() {
  const W = place({ seed: 221, sun: [-0.75, 0.3, 0.45], sky: ['#3a72c0', '#ffdcae', '#8a8a54'], sunCol: '#ffc07a', fog: ['#e4d8b4', 0.0032], sunPower: 3.0, span: 70 });
  const { r, nz, scene, cam } = W; const hfn = (x, z) => nz(x * 0.012, z * 0.012, 3) * 16 - 8 + Math.max(0, -z - 90) * 0.12;
  terrain(scene, 800, 170, hfn, (x, z, y) => { const v = nz(x * 0.05, z * 0.05, 4) * 0.2; return [0.4 + v, 0.42 + v * 0.8, 0.18 + v * 0.3]; }, 1); mountains(scene, r, nz, '#8a8a90', 380, 30, 55);
  const gr = new THREE.BufferGeometry(); gr.setAttribute('position', new THREE.Float32BufferAttribute([-0.05, 0, 0, 0.05, 0, 0, 0.12, 0.75, 0.05, 0.1, 0, 0.06, 0.2, 0, 0.04, -0.02, 0.6, 0.1, -0.14, 0, 0, -0.06, 0, 0.05, -0.24, 0.5, 0], 3)); gr.computeVertexNormals(); const N = 9000, gi = new THREE.InstancedMesh(gr, std('#ffffff', { side: THREE.DoubleSide, roughness: 1 }), N), C = new THREE.Color(); for (let k = 0; k < N; k++) { const x = (r() - 0.5) * 80, z = 34 - r() * 75, q = 0.6 + r() * 0.9; _M.compose(_P.set(x, hfn(x, z), z), _Q.setFromEuler(_E.set(0, r() * 6, 0)), _S.set(q, q, q)); gi.setMatrixAt(k, _M); gi.setColorAt(k, C.setHSL(0.16 + r() * 0.05, 0.45, 0.3 + r() * 0.14)); } scene.add(gi);
  // felt tents with painted doors
  const yurt = (R2) => { const g = new THREE.Group(), f = std('#efe6d2'); const w = new THREE.Mesh(new THREE.CylinderGeometry(R2, R2, R2 * 0.75, 32), f); w.position.y = R2 * 0.37; g.add(w); const c = new THREE.Mesh(new THREE.ConeGeometry(R2 * 1.08, R2 * 0.55, 32), std('#e2d6bc')); c.position.y = R2 * 1.02; g.add(c); [0.2, 0.62].forEach((q) => { const b = new THREE.Mesh(new THREE.TorusGeometry(R2 * 1.01, 0.07, 8, 40), std('#a8402c')); b.rotation.x = Math.PI / 2; b.position.y = R2 * q; g.add(b); }); const cr = new THREE.Mesh(new THREE.CylinderGeometry(R2 * 0.18, R2 * 0.2, 0.3, 18), std('#8a4a2a')); cr.position.y = R2 * 1.3; g.add(cr); box(g, R2 * 0.34, R2 * 0.62, 0.2, 0, R2 * 0.31, R2, std('#c0562c')); return shadeAll(g); };
  [[-14, -22, 4], [4, -30, 5.4], [20, -24, 4], [-28, -40, 4], [16, -46, 4.4], [-6, -52, 4], [34, -44, 4], [-42, -26, 3.6], [44, -60, 4], [-24, -66, 4]].forEach(([x, z, q]) => { const y = yurt(q); y.position.set(x, hfn(x, z) - 0.3, z); y.rotation.y = -x * 0.02; scene.add(y); });
  const bn = []; for (let k = 0; k < 3; k++) { const x = -5 + k * 5, z = -19; const y = hfn(x, z); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 7, 8), std('#5a3a20')); p.position.set(x, y + 3.5, z); p.castShadow = true; scene.add(p); const t = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 12), std(k === 1 ? '#f0ece0' : '#2a2220')); t.position.set(x, y + 6.2, z); scene.add(t); bn.push(t); }
  const hs = [], cols = ['#6a4428', '#3a2418', '#a87a4a', '#8a8478', '#5a3420'], rb = ['#2f5a8a', '#8a2f24', '#6a5a34', '#3a5a3a']; for (let k = 0; k < 16; k++) { const h = horse(cols[k % 5], { robe: rb[k % 4], lance: k % 5 === 0 }); scene.add(h); hs.push([h, -4 - (k % 6) * 4.4 - r() * 2, -2 - Math.floor(k / 6) * 5 - (k % 3) * 1.4]); } const graze = []; for (let k = 0; k < 14; k++) { const h = horse(cols[k % 5]); const x = -50 + r() * 100, z = -70 - r() * 50; h.position.set(x, hfn(x, z), z); h.rotation.y = r() * 6; scene.add(h); graze.push(h); }
  const folk = crowd(scene, r, 9, rb, [-16, 22, -20, -12], hfn, { turban: false, skin: '#b8845c' }); const motes = dust(r, 900, [90, 10, 60, 24], 'rgba(255,230,180,1)', 0.22); scene.add(motes);
  const shots = [{ p: [12, hfn(12, 18) + 3.2, 18], l: [0, hfn(0, -10) + 3, -10], d: [0.3, 0.02, -0.1] }, { p: [0, hfn(0, 26) + 12, 30], l: [2, 2, -34], d: [0.2, 0.05, -0.7], still: 1 }, { p: [18, hfn(18, 7) + 1.9, 7], l: [0, hfn(0, -2) + 2, -3], d: [0.55, 0, 0] }, { p: [-30, 26, 26], l: [4, 0, -40], d: [0.7, 0, -0.3] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { folk(t); const ride = e.ride !== false && (e.cam ?? 0) % 2 === 0; hs.forEach(([h, x0, z], k) => { h.visible = ride; const v = 3.2 + (k % 3) * 0.12, x = x0 + t * v; h.position.set(x, hfn(x, z) + Math.abs(Math.sin(t * 5 + k)) * 0.16, z); h.rotation.z = Math.sin(t * 10 + k) * 0.04; h.userData.run(t + k * 0.37, 1); }); shoot(cam, shots, t, e); } };
}

function medtown() { // half-timbered street, church, harbour mist; e.dark = plague years
  const W = place({ seed: 231, sun: [0.55, 0.42, 0.5], sky: ['#4a6a94', '#d8d4cc', '#6a6a60'], sunCol: '#ffe0b8', fog: ['#c8c8c4', 0.008], sunPower: 2.5, span: 60 });
  const { r, nz, scene, cam } = W; const fl = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), std('#857c6e', { roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  const stn = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 8, 6), std('#ffffff', { roughness: 0.9 }), 5200), C = new THREE.Color(); for (let k = 0; k < 5200; k++) { const i = k % 26, j = Math.floor(k / 26); _M.compose(_P.set(-5.7 + i * 0.46 + (j % 2) * 0.23, -0.1, 24 - j * 0.44), _Q.setFromEuler(_E.set(0, r() * 6, 0)), _S.set(0.85, 0.62, 0.78)); stn.setMatrixAt(k, _M); const v = 0.42 + r() * 0.2; stn.setColorAt(k, C.setRGB(v, v * 0.95, v * 0.87)); } stn.receiveShadow = true; scene.add(stn);
  const wins = [], tb = std('#4a3020'), cols = ['#ece0c4', '#e4cfa0', '#d8b88c', '#e8d8c8', '#cfae90'];
  const house = (x, z, sd, w, fl2) => { const g = new THREE.Group(), c = std(cols[Math.floor(r() * 5)]); let y = 0, dp = 7; for (let f = 0; f < fl2; f++) { const h = f ? 3 : 3.3, o = f * 0.55; box(g, w, h, dp, 0, y + h / 2, o, f ? c : std('#a89a86')); if (f) { box(g, w + 0.1, 0.28, 0.2, 0, y + 0.14, dp / 2 + o + 0.02, tb); box(g, w + 0.1, 0.24, 0.2, 0, y + h - 0.12, dp / 2 + o + 0.02, tb); for (let q = 0; q <= 4; q++) box(g, 0.2, h, 0.16, -w / 2 + 0.1 + q * (w - 0.2) / 4, y + h / 2, dp / 2 + o + 0.03, tb); [-1, 1].forEach((a) => { const b = box(g, 0.16, h * 1.02, 0.12, a * w * 0.37, y + h / 2, dp / 2 + o + 0.03, tb); b.rotation.z = a * 0.6; }); }
      [-0.24, 0.24].forEach((a) => { if (!f && a > 0) { box(g, 1.2, 2.3, 0.16, a * w, 1.15, dp / 2 + 0.03, std('#5a3822')); return; } const wm = new THREE.MeshStandardMaterial({ color: '#2a2418', emissive: new THREE.Color('#ffb85a'), emissiveIntensity: r() < 0.5 ? 0.9 : 0.05, roughness: 0.4 }); wm.userData.e0 = wm.emissiveIntensity; wins.push(wm); box(g, 1.0, 1.25, 0.12, a * w, y + h * 0.55, dp / 2 + o + 0.05, wm); box(g, 0.08, 1.25, 0.1, a * w, y + h * 0.55, dp / 2 + o + 0.13, tb); box(g, 1.0, 0.08, 0.1, a * w, y + h * 0.55, dp / 2 + o + 0.13, tb); }); y += h; }
    gable(g, w + 1, 4 + r() * 1.4, dp + 1.6, 0, y, (fl2 - 1) * 0.55, std(['#8a4a34', '#6a4a3a', '#7a5a44'][Math.floor(r() * 3)])); box(g, 0.9, 3, 0.9, w * 0.3, y + 3, -1, std('#8a7464')); shadeAll(g); g.position.set(x, 0, z); g.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; scene.add(g); };
  for (let k = 0; k < 9; k++) { house(-10.5, 18 - k * 7.4, -1, 6.6, 2 + Math.floor(r() * 2)); house(10.5, 16 - k * 7.4, 1, 6.6, 2 + Math.floor(r() * 2)); }
  const ch = new THREE.Group(), st = std('#a8a090'); box(ch, 13, 15, 30, 0, 7.5, -16, st); gable(ch, 14, 8, 31, 0, 15, -16, std('#4a5058')); box(ch, 9, 30, 9, 0, 15, 2, st); const sp = new THREE.Mesh(new THREE.ConeGeometry(6, 19, 4), std('#4a5058')); sp.rotation.y = Math.PI / 4; sp.position.set(0, 39.5, 2); ch.add(sp); box(ch, 3, 5.5, 0.4, 0, 2.7, 6.6, std('#3a2416')); const rose = new THREE.Mesh(new THREE.CircleGeometry(2, 28), new THREE.MeshStandardMaterial({ color: '#3a5a9a', emissive: new THREE.Color('#c86a4a'), emissiveIntensity: 0.4 })); rose.position.set(0, 13, 6.55); ch.add(rose); for (let k = 0; k < 2; k++) box(ch, 1.3, 4, 0.3, 0, 21 + k * 5, 6.6, std('#1a1612')); shadeAll(ch); ch.position.set(0, 0, -62); scene.add(ch);
  const st2 = new THREE.Group(); [[-4.7, 8, '#a8402c'], [4.7, 1, '#3a6a8a'], [-4.7, -8, '#c89a34']].forEach(([x, z, c]) => { box(st2, 1.7, 0.9, 3, x, 0.45, z, std('#7a5a38')); const a = box(st2, 2.2, 0.08, 3.6, x, 2.6, z, std(c)); a.rotation.z = x < 0 ? -0.25 : 0.25; [-1.5, 1.5].forEach((q) => box(st2, 0.08, 2.6, 0.08, x + (x < 0 ? 0.8 : -0.8), 1.3, z + q, tb)); for (let k = 0; k < 14; k++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), std(['#b8402c', '#c8a040', '#6a8a3a'][k % 3])); o.position.set(x + (r() - 0.5) * 1.3, 1.0, z + (r() - 0.5) * 2.5); st2.add(o); } }); shadeAll(st2); scene.add(st2);
  const folk = []; const walk = crowd(scene, r, 18, ['#6a4a34', '#3a4a6a', '#7a2f2a', '#5a6a44', '#8a7a5a'], [-2.6, 2.6, -40, 14], () => 0.05, { turban: false, skin: '#d4a484', keep: folk }); const wn = 0;
  const haze = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#fff0d0', 6, r); scene.add(haze); const motes = dust(r, 400, [16, 12, 60, 16], 'rgba(255,240,214,1)', 0.08); scene.add(motes);
  const u = W.sky.material.uniforms, sk0 = [u.top.value.clone(), u.mid.value.clone()], f0 = scene.fog.color.clone(), s0 = W.sun.intensity;
  const shots = [{ p: [0.6, 3, 20], l: [0, 6.5, -40], d: [0, 0.02, -0.6] }, { p: [-3, 2, 13], l: [5, 3.4, -8], d: [0.12, 0, -0.45] }, { p: [16, 34, 34], l: [0, 6, -30], d: [-0.4, 0, -0.5] }, { p: [2.4, 1.7, -22], l: [0, 17, -58], d: [-0.1, 0.02, -0.35] }];
  return { scene, cam, ticks: [motes.userData.tick, haze.userData.tick], move(t, e) { walk(t); const d = e.dark ? 1 : 0; folk.forEach((p) => { p.visible = !d; }); st2.visible = !d; wins.forEach((m) => { m.emissiveIntensity = d ? m.userData.e0 * 0.12 : m.userData.e0; }); u.top.value.copy(sk0[0]).lerp(new THREE.Color('#2a3240'), d * 0.8); u.mid.value.copy(sk0[1]).lerp(new THREE.Color('#5a6068'), d * 0.8); scene.fog.color.copy(f0).lerp(new THREE.Color('#5c6266'), d); scene.fog.density = 0.008 + d * 0.006; W.sun.intensity = s0 * (1 - d * 0.75); haze.visible = !d; shoot(cam, shots, t, e); } };
}

function chola() {
  const W = place({ seed: 241, sun: [0.6, 0.36, 0.55], sky: ['#3676c8', '#ffe0b4', '#8a7a50'], sunCol: '#ffd090', fog: ['#ecdcb8', 0.0034], sunPower: 3.1, span: 90 });
  const { r, nz, scene, cam } = W; const hfn = (x, z) => (Math.abs(x) < 52 && z > -104 && z < 34 ? 0 : nz(x * 0.02, z * 0.02, 3) * 6 * Math.min(1, Math.max(Math.abs(x) - 52, -104 - z, z - 34) / 30) - 0.4);
  terrain(scene, 700, 150, hfn, (x, z, y) => { const v = nz(x * 0.08, z * 0.08, 3) * 0.14; return Math.abs(x) < 52 && z > -104 && z < 34 ? [0.62 + v, 0.46 + v, 0.3 + v] : [0.24 + v, 0.38 + v, 0.14]; });
  const gt = noiseTex(512, 512, (x, w, h) => { x.fillStyle = '#c89c6c'; x.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const X = i * 85 + 8, Y = j * 128 + 10; x.fillStyle = '#a87c50'; x.fillRect(X, Y, 69, 108); x.fillStyle = '#7a5434'; x.beginPath(); x.moveTo(X + 16, Y + 100); x.lineTo(X + 16, Y + 48); x.arc(X + 34, Y + 48, 18, Math.PI, 0); x.lineTo(X + 52, Y + 100); x.fill(); x.fillStyle = '#d8b080'; x.fillRect(X + 2, Y + 14, 6, 90); x.fillRect(X + 61, Y + 14, 6, 90); x.fillRect(X - 4, Y, 77, 9); x.beginPath(); x.arc(X + 34, Y + 14, 9, 0, 7); x.fill(); } }); gt.wrapS = gt.wrapT = THREE.RepeatWrapping;
  const gm = new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95 }), pl = std('#c49868'), g = new THREE.Group(); const ZT = -62;
  box(g, 30, 3, 30, 0, 1.5, ZT, pl); box(g, 25, 9, 25, 0, 7.5, ZT, gm); box(g, 26, 0.9, 26, 0, 12.3, ZT, pl); box(g, 24, 7, 24, 0, 16, ZT, gm); box(g, 25.4, 0.9, 25.4, 0, 19.8, ZT, pl);
  const T = 13; let y = 20.2; for (let k = 0; k < T; k++) { const w = 22 - k * 1.18, h = 2.75; box(g, w, h, w, 0, y + h / 2, ZT, gm); box(g, w + 0.9, 0.42, w + 0.9, 0, y + h, ZT, pl); const m = 6; for (let q = 0; q < m; q++) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const o = -w / 2 + (q + 0.5) * w / m; const s2 = new THREE.Mesh(new THREE.SphereGeometry(w / m * 0.17, 10, 8), pl); s2.position.set(a ? a * w / 2 : o, y + h + 0.45, ZT + (b ? b * w / 2 : o)); g.add(s2); }); y += h; }
  const oc = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 2.4, 8), pl); oc.position.set(0, y + 1.2, ZT); g.add(oc); const sk = dome(4, '#c49868', { tall: 1.05, onion: 0.1, drum: '#c49868', rough: 0.9 }); sk.position.set(0, y + 2.8, ZT); g.add(sk); const kl = new THREE.Mesh(new THREE.LatheGeometry([[0.1, 0], [0.75, 0.5], [0.85, 1.0], [0.3, 1.5], [0.4, 1.8], [0.03, 2.7]].map(([a, b]) => new THREE.Vector2(a, b)), 20), std('#f0c040', { metalness: 0.9, roughness: 0.22 })); kl.position.set(0, y + 7, ZT); g.add(kl);
  box(g, 18, 9, 34, 0, 5, ZT + 29, gm); box(g, 19.4, 0.9, 35, 0, 9.8, ZT + 29, pl); for (let k = 0; k < 6; k++) { box(g, 1, 6, 1, -7.5 + k * 3, 4, ZT + 47.4, pl); } box(g, 17, 0.8, 3.4, 0, 7.4, ZT + 47.6, pl); for (let k = 0; k < 6; k++) box(g, 8, 0.45, 1, 0, 2.5 - k * 0.45, ZT + 49 + k, pl);
  box(g, 11, 1.4, 11, 0, 0.7, 4, pl); [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]].forEach(([a, b]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 5, 12), pl); c.position.set(a * 4.4, 3.9, 4 + b * 4.4); g.add(c); }); box(g, 11, 0.8, 11, 0, 6.7, 4, pl); const bl = std('#2a2826', { roughness: 0.35 }); const bb = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), bl); bb.scale.set(0.9, 0.85, 1.5); bb.position.set(0, 2.7, 4.6); g.add(bb); const bh = new THREE.Mesh(new THREE.SphereGeometry(0.8, 16, 12), bl); bh.position.set(0, 3.9, 2.8); g.add(bh); const hp = new THREE.Mesh(new THREE.SphereGeometry(0.65, 14, 10), bl); hp.position.set(0, 4, 4); g.add(hp); [-0.4, 0.4].forEach((x) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 8), bl); c.position.set(x, 4.8, 2.8); g.add(c); });
  [[50, 0], [-50, 0]].forEach(([x]) => { box(g, 2.4, 7, 138, x, 3.5, -35, pl); for (let k = 0; k < 26; k++) box(g, 1.4, 1.3, 2.4, x, 7.6, -100 + k * 5.2, gm); }); box(g, 102, 7, 2.4, 0, 3.5, -104, pl); shadeAll(g); scene.add(g);
  trees(scene, r, 190, [-160, 160, -200, 80], hfn, 'palm', (x, z) => Math.abs(x) < 57 && z > -112); trees(scene, r, 90, [-200, 200, -230, 60], hfn, 'round', (x, z) => Math.abs(x) < 70 && z > -125);
  const walk = crowd(scene, r, 20, ['#f4ecd8', '#c8502c', '#e8b03a', '#8a2f4a', '#f0e4c8'], [-20, 20, 10, 28], () => 0, { turban: false, skin: '#8a5a3c', belt: '#d8a02c' }); const el = [elephant('#6a6460'), elephant('#726c66')]; el.forEach((q) => { q.userData.mv = 1; box(q, 1.8, 0.2, 2.9, -0.2, 4.55, 0, std('#b8302c')); q.scale.setScalar(0.85); scene.add(q); });
  const motes = dust(r, 700, [90, 26, 80, 40], 'rgba(255,238,200,1)', 0.22); scene.add(motes);
  const shots = [{ p: [15, 5, 40], l: [0, 27, -62], d: [-0.4, 0.04, -0.5] }, { c: [0, 24, ZT], p: [0, 46, 0], orbit: 0.06, a0: 0.4, R: 82 }, { p: [9, 3.4, 20], l: [-3, 11, -30], d: [-0.2, 0.02, -0.35] }, { p: [22, 24, -24], l: [0, 42, ZT], d: [-0.35, 0.25, -0.15] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { walk(t); el.forEach((q, k) => { q.position.set(-26 + k * 9 + t * 0.6, Math.abs(Math.sin(t * 1.8 + k)) * 0.06, 14 + k); }); shoot(cam, shots, t, e); } };
}

function lakecity() { // Tenochtitlan: island city, twin-stair temple, causeway, chinampas, canoes
  const W = place({ seed: 251, sun: [-0.5, 0.36, 0.6], sky: ['#3a7ac8', '#ffe2ba', '#5a7a74'], sunCol: '#ffd494', fog: ['#d8e0d4', 0.0032], sunPower: 3.0, span: 100 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const D = (x, z) => Math.hypot(x / 58, (z + 66) / 46); const hfn = (x, z) => (D(x, z) < 1 ? 1 : Math.hypot(x, z + 66) > 210 ? Math.min(14, (Math.hypot(x, z + 66) - 210) * 0.4) - 3 : -3);
  terrain(scene, 900, 200, hfn, (x, z, y) => { const v = nz(x * 0.08, z * 0.08, 3) * 0.14; return D(x, z) < 1 ? [0.68 + v, 0.6 + v, 0.45 + v] : [0.26 + v, 0.4 + v, 0.18]; }); mountains(scene, r, nz, '#6e7a72', 330, 28, 95); const sw = water(scene, 900, 0, '#2a7484', env);
  const g = new THREE.Group(), st = std('#d8cdb4'), wh = std('#f0e8d8'); const py = (x, z, w, T, th, twin) => { let y = 1; for (let k = 0; k < T; k++) { const q = w * (1 - k / T * 0.52); box(g, q, th, q, x, y + th / 2, z, st); box(g, q + 0.3, 0.3, q + 0.3, x, y + th, z, wh); y += th; } const run = w * 0.26, n = Math.round(T * th / 0.6); (twin ? [-w * 0.13, w * 0.13] : [0]).forEach((o) => { for (let k = 0; k < n; k++) box(g, w * 0.2, 0.6, run * (1 - k / n) + 1.2, x + o, 1.3 + k * 0.6, z + w * 0.24 + (run * (1 - k / n) + 1.2) / 2, wh); }); (twin ? [[-w * 0.13, '#b8402c'], [w * 0.13, '#3a7aa8']] : [[0, '#c87a3a']]).forEach(([o, c]) => { box(g, w * 0.17, w * 0.14, w * 0.17, x + o, y + w * 0.07, z - w * 0.05, wh); box(g, w * 0.18, w * 0.16, w * 0.18, x + o, y + w * 0.22, z - w * 0.05, std(c)); box(g, w * 0.06, w * 0.1, 0.2, x + o, y + w * 0.05, z + w * 0.036, std('#2a1a12')); }); };
  py(0, -84, 36, 5, 4.4, true); py(-30, -66, 15, 4, 2.4); py(30, -68, 15, 4, 2.4); py(-24, -98, 13, 4, 2.2); py(27, -98, 13, 4, 2.2); box(g, 54, 0.4, 34, 0, 1.15, -54, std('#e8dcc4'));
  box(g, 8, 1.4, 170, 0, 0.7, 62, st); box(g, 170, 1.4, 6, -140, 0.7, -66, st); shadeAll(g); scene.add(g);
  houses(scene, r, 330, [-56, 56, -110, -22], () => 1, { tall: 2, cols: ['#f4ecdc', '#ecdcc0', '#f0d8c0', '#e0c4a4'], skip: (x, z) => D(x, z) > 0.93 || (Math.abs(x) < 39 && z > -108 && z < -38 && !(Math.abs(x) > 40)) || Math.abs(x) < 5 });
  const cg = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std('#ffffff', { roughness: 1 }), 260), crop = new THREE.InstancedMesh(KIT.fernGeo.clone().scale(0.62, 1.5, 0.62).translate(0, -0.7, 0), leafMat('frond', { vertexColors: true }), 5200), C = new THREE.Color(); let a = 0, b = 0; for (let i = 0; i < 26; i++) for (let j = 0; j < 9; j++) { const sd = i % 2 ? 1 : -1, x = sd * (13 + Math.floor(i / 2) * 7.4), z = 56 - j * 12.5; if (D(x, z) < 1.12) continue; _M.compose(_P.set(x, 0.2, z), _Q.identity(), _S.set(5, 1.1, 10.4)); cg.setMatrixAt(a, _M); cg.setColorAt(a++, C.set('#6a5232')); const hu = 0.22 + r() * 0.1; for (let q = 0; q < 24 && b < 5200; q++) { _M.compose(_P.set(x - 1.8 + (q % 4) * 1.2, 1.4, z - 4.2 + Math.floor(q / 4) * 1.7), _Q.identity(), _S.set(1, 0.7 + r() * 0.8, 1)); crop.setMatrixAt(b, _M); crop.setColorAt(b++, C.setHSL(hu, 0.55, 0.25 + r() * 0.12)); } } cg.count = a; crop.count = b; cg.receiveShadow = crop.castShadow = true; scene.add(cg, crop);
  const can = []; for (let k = 0; k < 9; k++) { const q = new THREE.Group(); q.userData.mv = 1; const hg = new THREE.SphereGeometry(1, 20, 10, 0, 6.2832, Math.PI / 2, Math.PI / 2); hg.scale(2.6, 0.6, 0.55); const h = new THREE.Mesh(hg, std('#7a5230', { side: THREE.DoubleSide })); h.position.y = 0.55; q.add(h); const p = person(['#f0e4cc', '#c8502c', '#2f8a7a'][k % 3], null, { skin: '#94603e' }); p.position.set(-1, 0.2, 0); p.scale.setScalar(0.85); q.add(p); for (let j = 0; j < 4; j++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), std(['#e8a02c', '#c83a2c', '#7aa83a'][j % 3])); o.position.set(0.1 + j * 0.42, 0.55, 0); q.add(o); } shadeAll(q); scene.add(q); can.push([q, (k % 2 ? 1 : -1) * (k < 4 ? 7.2 : 9.4), 50 - k * 9]); }
  const walk = crowd(scene, r, 18, ['#f0e4cc', '#c8502c', '#2f8a7a', '#e8b03a'], [-3, 3, -44, 44], () => 1.4, { turban: false, skin: '#94603e', belt: '#2f7a72' }); const motes = dust(r, 400, [90, 24, 90, 50], 'rgba(255,244,216,1)', 0.22); scene.add(motes);
  const shots = [{ p: [9.5, 7, 58], l: [0, 12, -70], d: [-0.2, 0.05, -0.9] }, { p: [58, 58, 40], l: [0, 2, -62], d: [-0.8, 0, -0.4] }, { p: [-15, 3, 42], l: [-6, 2.4, 14], d: [0.2, 0.02, -0.5] }, { p: [12, 9, -36], l: [0, 15, -84], d: [-0.3, 0.04, -0.3] }];
  return { scene, cam, ticks: [sw.userData.tick, motes.userData.tick], move(t, e) { walk(t); can.forEach(([q, x, z], k) => { q.position.set(x, Math.sin(t * 1.4 + k) * 0.06, z - t * 0.9 * (k % 2 ? 1 : -1)); q.rotation.y = k % 2 ? Math.PI / 2 : -Math.PI / 2; }); shoot(cam, shots, t, e); } };
}

function andes() { // Machu Picchu style ridge city: terraces, stone houses, peak, llamas, clouds below
  const W = place({ seed: 261, sun: [0.6, 0.4, 0.35], sky: ['#3a78cc', '#f0e8d8', '#7a9a8a'], sunCol: '#ffe0a8', fog: ['#d8e4e4', 0.0034], sunPower: 3.0, span: 70 });
  const { r, nz, scene, cam } = W; const T0 = (x, z) => { const rd = Math.abs(x) / 24 + Math.max(0, (z - 36) / 40) + Math.max(0, (-z - 74) / 24); let h = rd < 1 ? 0 : -(rd - 1) * 46; if (h < 0 && h > -26) h = Math.floor(h / 2.6) * 2.6; return h; };
  const hfn = (x, z) => { const pk = 82 * Math.exp(-((x - 6) ** 2 / 900 + (z + 138) ** 2 / 1000)); const q = T0(x, z); return Math.max(q < -26 ? q + nz(x * 0.03, z * 0.03, 4) * 26 - 10 : q, -120) + pk * (0.72 + nz(x * 0.05, z * 0.05, 4) * 0.6) + (q === 0 ? 0 : 0); };
  terrain(scene, 700, 330, hfn, (x, z, y) => { const v = nz(x * 0.08, z * 0.08, 4) * 0.16; const q = hfn(x + 1.4, z) - hfn(x - 1.4, z), st = Math.abs(q) > 2.2 && y > -30 && y < 1; return st ? [0.52 + v, 0.5 + v, 0.45 + v] : y > 44 ? [0.36 + v, 0.38 + v, 0.33] : [0.2 + v, 0.38 + v, 0.13]; }, 1); mountains(scene, r, nz, '#5a7468', 560, 30, 130);
  const st = std('#b0aa9c', { roughness: 1 }), g = new THREE.Group(); for (let i = 0; i < 7; i++) for (let j = 0; j < 12; j++) { const x = -19 + i * 6.3, z = -66 + j * 6.6; if (Math.abs(x) < 5 && z > -50 && z < -4) continue; if (r() < 0.16) continue; const w = 4.2, d = 5, h = 2.4; box(g, w, h, 0.5, x, h / 2, z - d / 2, st); box(g, w, h, 0.5, x, h / 2, z + d / 2, st); box(g, 0.5, h, d, x - w / 2, h / 2, z, st); [-1, 1].forEach((a) => box(g, 0.5, h, d * 0.36, x + w / 2, h / 2, z + a * d * 0.32, st)); if (r() < 0.62) gable(g, w + 0.8, 3, d + 1, x, h, z, std('#a8854a', { roughness: 1 })); else { gable(g, w, 2, 0.5, x, h, z - d / 2, st); gable(g, w, 2, 0.5, x, h, z + d / 2, st); } }
  const sun = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.4, 5, 28, 1, true, 0, 4.4), std('#c0b8a8', { side: THREE.DoubleSide })); sun.position.set(0, 2.5, -56); g.add(sun); shadeAll(g); scene.add(g);
  const ll = []; for (let k = 0; k < 7; k++) { const q = new THREE.Group(), m = std(['#f0e8d8', '#c8a070', '#8a6244'][k % 3]); q.userData.mv = 1; const b = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), m); b.scale.set(1.35, 0.85, 0.8); b.position.y = 1.15; q.add(b); const n = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1.0, 10), m); n.position.set(0.72, 1.85, 0); n.rotation.z = -0.12; q.add(n); const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), m); h.scale.x = 1.5; h.position.set(0.9, 2.4, 0); q.add(h); [-0.09, 0.09].forEach((z) => { const e = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 6), m); e.position.set(0.76, 2.68, z); q.add(e); }); [[-0.45, -0.2], [-0.45, 0.2], [0.45, -0.2], [0.45, 0.2]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.95, 8), m); l.position.set(x, 0.48, z); q.add(l); }); shadeAll(q); const x = -10 + k * 1.7, z = 10 + (k % 3) * 3.4; q.position.set(x, hfn(x, z), z); q.rotation.y = r() * 6; scene.add(q); ll.push(q); }
  const walk = crowd(scene, r, 10, ['#b83a2c', '#e8b03a', '#2f5a8a', '#7a2f5a'], [-3.4, 3.4, -44, 8], () => 0, { turban: false, skin: '#94603e', belt: '#f0e0b0' });
  const pt = spriteTex('rgba(255,255,255,0.9)', 'rgba(255,255,255,0)', 256), cl = []; for (let k = 0; k < 60; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: pt, transparent: true, opacity: 0.32 + r() * 0.2, depthWrite: false })); const a = r() * 6.28, d = 60 + r() * 120; sp.position.set(Math.cos(a) * d, -24 - r() * 22, -30 + Math.sin(a) * d); const q = 40 + r() * 50; sp.scale.set(q, q * 0.42, 1); scene.add(sp); cl.push([sp, sp.position.x]); }
  const motes = dust(r, 300, [60, 20, 80, 40], 'rgba(255,250,230,1)', 0.18); scene.add(motes);
  const shots = [{ p: [-8, 25, 54], l: [2, 2, -60], d: [0.25, 0, -0.7] }, { c: [0, 6, -34], p: [0, 40, 0], orbit: 0.06, a0: -0.7, R: 74 }, { p: [4.5, 2.6, 27], l: [-1, 7, -30], d: [-0.12, 0.02, -0.3] }, { p: [0, 3.2, 2], l: [1, 16, -90], d: [0, 0.03, -0.55] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { walk(t); cl.forEach(([q, x], k) => { q.position.x = x + Math.sin(t * 0.08 + k) * 6 + t * 0.5; }); ll.forEach((q, k) => { q.rotation.z = Math.sin(t * 0.8 + k) * 0.02; }); shoot(cam, shots, t, e); } };
}

// ---------- worlds for E57-63 ----------
function hull(L, W, H, dp, col, o = {}) { // lofted wooden hull, bow toward +x
  const nu = 36, nv = 16, v = [], idx = [];
  for (let i = 0; i <= nu; i++) { const u = i / nu, q = 2 * u - 1, w = W * Math.pow(Math.max(0, u < (o.stern ?? 0.12) ? (o.sq ?? 0.75) + (1 - (o.sq ?? 0.75)) * u / (o.stern ?? 0.12) : 1 - Math.pow((u - (o.stern ?? 0.12)) / (1 - (o.stern ?? 0.12)), o.bow ?? 2.6)), 0.8) + 0.02, top = H * (1 + (o.sheer ?? 0.5) * q * q), kd = dp * (1 - Math.pow(Math.abs(q), 4) * 0.8);
    for (let j = 0; j <= nv; j++) { const a = (j / nv - 0.5) * Math.PI; v.push((u - 0.5) * L + (u > 0.5 ? (u - 0.5) * 2 * (0.5 + 0.5 * Math.abs(Math.sin(a))) * L * 0.06 : 0), top - Math.pow(Math.cos(a), 0.7) * (top + kd), Math.sin(a) * w); } }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, std(col, { side: THREE.DoubleSide, roughness: 0.8 })), gr = new THREE.Group(); gr.add(m);
  const rail = (sd) => { const pts = []; for (let i = 0; i <= nu; i++) { const k = (i * (nv + 1) + (sd > 0 ? nv : 0)) * 3; pts.push(new THREE.Vector3(v[k], v[k + 1], v[k + 2])); } gr.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.13 * (L / 16), 6), std(o.rail || '#3e2616'))); }; rail(1); rail(-1); return gr;
}
function sqSail(g, w, h, x, y, map, col) { const sg = new THREE.PlaneGeometry(w, h, 14, 10), p = sg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.cos(p.getX(i) / w * 2.6) * Math.cos((p.getY(i) / h + 0.1) * 2.2) * w * 0.16); sg.computeVertexNormals(); const s = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: map || null, color: map ? '#ffffff' : col, side: THREE.DoubleSide, roughness: 0.95 })); s.rotation.y = Math.PI / 2; s.position.set(x + 0.2, y, 0); g.add(s); const yd = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.013, w * 0.013, w * 1.06, 8), std('#4a2e18')); yd.rotation.x = Math.PI / 2; yd.position.set(x, y + h / 2, 0); g.add(yd); }
function carrack(o = {}) { // late-1400s ocean ship: castles fore and aft, three masts
  const g = new THREE.Group(), wd = o.col || '#6e4628', dk = std('#8e6540'), mt = std('#4a2e18'); g.userData.mv = 1; g.add(hull(18, 3.1, 2.4, 1.5, wd, { sheer: 0.7, bow: 2.4 }));
  box(g, 15.5, 0.25, 5.0, -0.6, 2.0, 0, dk); box(g, 5.2, 2.1, 5.3, -6.2, 3.5, 0, std(wd)); box(g, 3.2, 1.2, 4.6, -7.1, 5.1, 0, std(wd)); box(g, 2.6, 1.4, 3.2, 6.4, 3.6, 0, std(wd)); [[-6.2, 4.6, 5.4], [-7.1, 5.75, 3.4], [6.4, 4.35, 2.8]].forEach(([x, y, w]) => [-1, 1].forEach((s) => box(g, w, 0.14, 0.14, x, y + 0.1, s * (x > 0 ? 1.6 : 2.6), mt)));
  for (let k = 0; k < 4; k++) [-1, 1].forEach((s) => box(g, 0.55, 0.55, 0.12, -7.6 + k * 1.2, 3.6, s * 2.68, std('#1c1410')));
  [[0.4, 14, 0.24], [5.4, 10, 0.18], [-5.6, 9.5, 0.16]].forEach(([x, h, q]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(q * 0.6, q, h, 10), mt); m.position.set(x, 2 + h / 2, 0); g.add(m); if (h > 11) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.5, 0.8, 14), std(wd)); c.position.set(x, 2 + h * 0.86, 0); g.add(c); } });
  const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 6, 8), mt); bs.position.set(10.6, 5.2, 0); bs.rotation.z = -1.15; g.add(bs);
  const cx = noiseTex(256, 256, (x, w, h) => { x.fillStyle = '#efe6d0'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(90,70,40,0.12)'; for (let k = 0; k < 9; k++) x.fillRect(k * 32, 0, 2, h); if (o.cross !== false) { x.fillStyle = '#b03024'; x.fillRect(110, 50, 36, 156); x.fillRect(50, 110, 156, 36); } });
  sqSail(g, 8.4, 6.6, 0.6, 8.4, cx); sqSail(g, 4.4, 2.6, 0.5, 13.3, null, '#efe6d0'); sqSail(g, 5.4, 4.8, 5.6, 7.6, null, '#efe6d0');
  const lt = new THREE.BufferGeometry(); lt.setAttribute('position', new THREE.Float32BufferAttribute([-8.8, 5.6, 0, -2.2, 5.0, 0.3, -6.4, 12.4, 0.2], 3)); lt.computeVertexNormals(); g.add(new THREE.Mesh(lt, std('#e8dcc0', { side: THREE.DoubleSide })));
  const rp = std('#3a2a1a'); const rope = (a, b) => { const d = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, d.length(), 4), rp); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(m); };
  for (let k = 0; k < 4; k++) [-1, 1].forEach((s) => rope(new THREE.Vector3(-1.6 + k * 0.5, 2.6, s * 2.9), new THREE.Vector3(0.4, 14, 0))); rope(new THREE.Vector3(12.6, 6.4, 0), new THREE.Vector3(5.4, 11.8, 0)); rope(new THREE.Vector3(5.4, 11.8, 0), new THREE.Vector3(0.4, 15.6, 0));
  const pn = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.6), std('#b03024', { side: THREE.DoubleSide })); pn.position.set(1.8, 16, 0); g.add(pn); return shadeAll(g);
}
function junk(s = 1, col = '#a8442c', hc = '#6a3a22') { // big Chinese ship: high stern, battened sails
  const g = new THREE.Group(), mt = std('#4a2814'), wd = std(hc); g.userData.mv = 1; g.add(hull(30, 4.6, 3.0, 1.8, hc, { sheer: 0.85, bow: 5, sq: 0.9, rail: '#c8963a' }));
  box(g, 26, 0.3, 8.0, -0.6, 2.7, 0, std('#9a7048')); box(g, 8, 2.4, 7.8, -10.2, 4.3, 0, wd); box(g, 5, 2.2, 7, -11.4, 6.6, 0, std('#8a2f22')); gable(g, 8, 1.8, 6.4, -11.4, 7.7, 0, std('#3f5a4a')); box(g, 4, 1.4, 5, 10.8, 4.2, 0, wd);
  for (let k = 0; k < 9; k++) [-1, 1].forEach((q) => box(g, 0.9, 0.9, 0.16, -13 + k * 0.95, 4.4, q * 3.95, std(k % 2 ? '#c8963a' : '#2a1a12')));
  [-1, 1].forEach((q) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), std('#f4ecd8')); e.scale.z = 0.4; e.position.set(12.2, 3.6, q * 3.0); g.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), std('#14100c')); p.position.set(12.35, 3.6, q * 3.25); g.add(p); });
  [[1.5, 18, 10, 12, 0], [8.4, 14, 7.5, 9.4, 1.2], [-5.6, 15, 7.6, 9.4, -1], [12.4, 9, 4.6, 5.6, -0.8], [-12.4, 11, 4, 4.4, 0.8]].forEach(([x, h, w, sh, z], n) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, h, 10), mt); m.position.set(x, 2.6 + h / 2, z); g.add(m);
    const sg = new THREE.PlaneGeometry(w, sh, 12, 10), p = sg.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + 0.5, q = p.getY(i) / sh + 0.5; p.setX(i, p.getX(i) * (1 - q * 0.14)); p.setY(i, p.getY(i) + (q > 0.05 ? (1 - u) * -sh * 0.16 * q : 0)); p.setZ(i, Math.sin(u * 3.14) * w * 0.1 + Math.sin(q * 31.4) * 0.07); } sg.computeVertexNormals();
    const piv = new THREE.Group(); piv.position.set(x, 2.6 + h * 0.62 + (n > 3 ? 1.4 : 0.6), z + 0.3); piv.rotation.y = 0.5; const sl = new THREE.Mesh(sg, std(col, { side: THREE.DoubleSide, roughness: 0.95 })); sl.position.x = -w * 0.16; piv.add(sl); for (let b = 0; b < 7; b++) { const q = b / 6, r1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, w * (1 - q * 0.14), 5), std('#d8b070')); r1.rotation.z = Math.PI / 2 + sh * 0.16 * q / w; r1.position.set(-w * 0.16, (q - 0.5) * sh - sh * 0.08 * q, w * 0.1 + 0.05); piv.add(r1); } g.add(piv);
    const pn = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.7), std('#d8a83a', { side: THREE.DoubleSide })); pn.position.set(x - 1, 2.6 + h + 0.2, z); g.add(pn); });
  shadeAll(g); g.scale.setScalar(s); return g;
}
function puffs(n, col, size) { const g = new THREE.Group(), tx = spriteTex(col); for (let k = 0; k < n; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 })); g.add(s); } g.userData.size = size; return g; }
const h01 = (n) => { const q = Math.sin(n * 127.1) * 43758.5453; return q - Math.floor(q); };

function siege() { // Constantinople, 1453: land walls, bombards, Ottoman camp, ships hauled over the hill
  const W = place({ seed: 301, sun: [-0.72, 0.36, 0.5], sky: ['#3a5a94', '#ffc890', '#7a6a58'], sunCol: '#ffb468', fog: ['#dcb890', 0.0042], sunPower: 2.9, span: 100, hemi: ['#d8e0ff', '#8a6a44', 0.75] });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky);
  const hill = (x, z) => 24 * Math.exp(-(((x + 150) / 26) ** 2) - (((z + 6) / 60) ** 2));
  const hfn = (x, z) => (x < -100 && z < -10 - (x + 150) * 0 && z < -46 ? -5 : 0) + (z > -44 ? nz(x * 0.03, z * 0.03, 3) * 3 - 1.2 : z < -80 ? Math.min(8, (-80 - z) * 0.16) : 0) + hill(x, z);
  terrain(scene, 700, 230, hfn, (x, z, y) => { const v = nz(x * 0.08, z * 0.08) * 0.14; return z < -80 ? [0.46 + v, 0.42 + v, 0.28] : [0.5 + v, 0.42 + v, 0.24]; });
  const band = noiseTex(128, 256, (x, w, h) => { for (let j = 0; j < 16; j++) { const br = j % 4 === 3; for (let i = 0; i < 5; i++) { const q = 0.85 + h01(j * 9 + i) * 0.25; x.fillStyle = br ? `rgb(${176 * q},${98 * q},${70 * q})` : `rgb(${214 * q},${196 * q},${160 * q})`; x.fillRect(i * 32 - (j % 2) * 16, j * 16, 31, 15); } } }); band.wrapS = band.wrapT = THREE.RepeatWrapping;
  const wm = (u, v) => { const t = band.clone(); t.repeat.set(u, v); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); }; const g = new THREE.Group();
  box(g, 240, 6, 3, 20, 3, -52, wm(50, 1)); box(g, 240, 14, 4.4, 20, 7, -68, wm(50, 2)); crenels(g, 240, 14, -66.2, std('#cdb892'), true, 20); crenels(g, 240, 6, -50.8, std('#cdb892'), true, 20);
  const tm = wm(2, 3), t1 = wm(2, 1.4); for (let k = 0; k < 11; k++) { const x = -92 + k * 22; box(g, 9, 22, 9, x, 11, -66, tm); crenels(g, 9, 22, -62, std('#cdb892'), true, x); crenels(g, 9, 22, -70, std('#cdb892'), true, x); [-2, 2].forEach((q) => box(g, 0.9, 2.2, 0.3, x + q, 15, -61.4, std('#1a120c'))); if (k < 10) { box(g, 6, 9, 6, x + 11, 4.5, -51, t1); crenels(g, 6, 9, -48.4, std('#cdb892'), true, x + 11); } }
  const bn = []; for (let k = 0; k < 6; k++) { const x = -70 + k * 22 * 1; box(g, 0.2, 7, 0.2, x - 0, 26, -66, std('#4a3020')); const f = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.2, 10, 3), std(k % 2 ? '#8a2a5a' : '#c89a34', { side: THREE.DoubleSide })); f.position.set(x + 2, 28.2, -66); g.add(f); bn.push(f); } shadeAll(g); scene.add(g);
  houses(scene, r, 260, [-90, 130, -190, -84], hfn, { gable: true, tall: 4, cols: ['#f0dcc0', '#e4c49c', '#f6ead4', '#d8a884'], skip: (x, z) => Math.abs(x - 26) < 24 && Math.abs(z + 132) < 22 });
  const hs = new THREE.Group(), wl = std('#d8a888'); box(hs, 26, 14, 30, 0, 7, 0, wl); box(hs, 19, 7, 19, 0, 17, 0, wl); const big = dome(10, '#8a98a4', { tall: 0.8, drum: '#e6c0a0', metal: 0.3 }); big.position.y = 23; hs.add(big); [-1, 1].forEach((a) => { const q = dome(5, '#8a98a4', { tall: 0.8, metal: 0.3 }); q.position.set(a * 10, 15, 8); hs.add(q); }); shadeAll(hs); hs.position.set(26, 6, -132); hs.scale.setScalar(1.35); scene.add(hs);
  // bombards on timber beds
  const br = std('#9a7034', { metalness: 0.75, roughness: 0.4 }), gn = []; [[-4, 12, 1.5], [-20, 8, 1], [13, 7, 1], [30, 10, 1.05], [-36, 12, 0.95]].forEach(([x, z, s], k) => { const c = new THREE.Group(), bl = new THREE.Mesh(new THREE.LatheGeometry([[0, -4], [0.95, -4], [1.0, -3.7], [0.82, -3.5], [0.82, -1.2], [1.0, -1.1], [1.3, -0.9], [1.3, 3.6], [1.48, 3.7], [1.48, 4.1], [1.0, 4.1], [0.95, 3], [0, 2.9]].map(([a, b]) => new THREE.Vector2(a, b)), 32), br); bl.rotation.x = -Math.PI / 2 + 0.12; bl.position.y = 1.9; c.add(bl); [-2.4, 0, 2.4].forEach((q) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.12, 8, 32), br); ring.position.set(0, 1.9 + q * 0.12, -q); if (q > -1) c.add(ring); }); [-1.5, 1.5].forEach((q) => box(c, 0.6, 1.4, 8.6, q, 0.7, 0.4, std('#6a4628'))); [-3, 0, 3].forEach((q) => box(c, 3.6, 0.5, 0.6, 0, 0.35, q, std('#5a3a20'))); shadeAll(c); c.scale.setScalar(s); c.position.set(x, hfn(x, z), z); scene.add(c);
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('rgba(255,210,120,1)'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); fl.position.set(x, hfn(x, z) + 2.6 * s, z - 5.4 * s); scene.add(fl); const pf = puffs(9, 'rgba(226,214,196,0.85)', 1); pf.position.copy(fl.position); scene.add(pf); gn.push({ c, z, s, fl, pf, ph: [0.7, 2.9, 4.4, 1.9, 3.6][k] }); for (let q = 0; q < 6; q++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.62 * s, 18, 14), std('#a8a296')); b.position.set(x + 3.4 * s + (q % 3) * 1.25 * s, hfn(x + 4, z) + 0.55 * s + (q > 2 ? 1.0 * s : 0), z + 2 + (q > 2 ? 0.4 : 0)); b.castShadow = true; scene.add(b); } });
  const gl = new THREE.PointLight('#ffb860', 0, 60, 1.6); scene.add(gl);
  for (let k = 0; k < 34; k++) { const x = -80 + (k % 12) * 14 + r() * 5, z = 34 + Math.floor(k / 12) * 13 + r() * 4, s = 1 + r() * 0.5, y = hfn(x, z), c = ['#e8dcc0', '#b8402c', '#e8dcc0', '#2f6a5a', '#d8b45a'][k % 5]; if (Math.abs(x - 6) < 9) continue; const a = new THREE.Mesh(new THREE.CylinderGeometry(3 * s, 3 * s, 2.6 * s, 18), std('#ece0c4')); a.position.set(x, y + 1.2 * s, z); const b = new THREE.Mesh(new THREE.ConeGeometry(3.4 * s, 2.6 * s, 18), std(c)); b.position.set(x, y + 3.8 * s, z); [a, b].forEach((m) => { m.castShadow = true; scene.add(m); }); }
  const men = crowd(scene, r, 34, ['#b8402c', '#2f5aa0', '#3f7a4a', '#c9b48a', '#7a3a5a'], [-40, 40, -14, 30], hfn, {});
  // galley dragged over the hill on greased logs
  const gal = ship('#efe4cc', '#2f7a5a'); gal.scale.setScalar(1.15); scene.add(gal); const lg = new THREE.CylinderGeometry(0.42, 0.42, 9, 10); for (let k = 0; k < 40; k++) { const z = 56 - k * 2.6, l = new THREE.Mesh(lg, std('#7a5230')); l.rotation.z = Math.PI / 2; l.position.set(-150, hfn(-150, z) + 0.25, z); l.castShadow = l.receiveShadow = true; scene.add(l); }
  const hl = []; for (let k = 0; k < 14; k++) { const p = person(['#b8402c', '#c9b48a', '#3a5a7a', '#6a7a4a'][k % 4]); scene.add(p); hl.push(p); } const rop = [-1, 1].map((q) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 6), std('#c8a870')); scene.add(m); return m; });
  const hw = water(scene, 200, -1.4, '#2a6478', env); hw.position.set(-200, -1.4, -150);
  const motes = dust(r, 600, [120, 26, 80, 20], 'rgba(255,226,180,1)', 0.26); scene.add(motes); const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffcf90', 7, r); scene.add(rays);
  const shots = [{ p: [7, 7.5, 34], l: [-3, 9, -40], d: [-0.35, 0.05, -0.5] }, { p: [-13.5, 5.4, 25], l: [-3.4, 4.6, 0], d: [0.12, 0.05, -0.25] }, { p: [66, 40, 6], l: [6, 8, -92], d: [-1.0, 0, -0.4] }, { p: [-126, 31, 62], l: [-151, 21, 10], d: [-0.3, 0.05, -0.9] }];
  return { scene, cam, ticks: [motes.userData.tick, rays.userData.tick, hw.userData.tick], move(t, e) { men(t); bn.forEach((f, j) => { const q = f.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const u = (q.getX(i) + 2) / 4; q.setZ(i, Math.sin(u * 5 - t * 6 + j) * 0.45 * u); } q.needsUpdate = true; });
    let L = 0; gn.forEach((o) => { const p = (t + 5.4 - o.ph) % 5.4, on = p < 0.22; o.fl.material.opacity = on ? 1 - p / 0.22 : 0; o.fl.scale.setScalar((5 + p * 30) * o.s); if (on && (1 - p / 0.22) > L) { L = 1 - p / 0.22; gl.position.copy(o.fl.position).y += 2; } o.c.position.z = o.z + (p < 0.9 ? Math.sin(Math.min(1, p / 0.12) * 1.57) * (1 - Math.max(0, p - 0.12) / 0.78) * 1.1 * o.s : 0);
      o.pf.children.forEach((s, k) => { const q = p / 4.2; s.material.opacity = p > 0.05 && q < 1 ? 0.42 * (1 - q) * Math.min(1, p * 8) : 0; s.material.color.setRGB(1, 0.92, 0.84); s.scale.setScalar((2.2 + k * 0.35 + 8 * (1 - Math.exp(-p * 1.1))) * o.s); s.position.set((h01(k) - 0.5) * (2 + p * 2.4), p * (0.6 + h01(k + 7) * 1.3) + (h01(k + 3) - 0.5) * 1.4, -(1 - Math.exp(-p * 2.6)) * (2 + k * 1.1) * o.s); }); }); gl.intensity = L * 900;
    const gz = 26 - t * 1.0, gy = hfn(-150, gz), sl = Math.atan2(hfn(-150, gz - 6) - hfn(-150, gz + 6), 12); gal.position.set(-150, gy + 2.0, gz); gal.rotation.set(0, Math.PI / 2, 0); gal.rotateZ(sl); hl.forEach((p, k) => { const s = k % 2 ? 1 : -1, z = gz - 13 - Math.floor(k / 2) * 2, x = -150 + s * 2.5; p.position.set(x, hfn(x, z), z); p.rotation.y = Math.PI / 2; p.rotation.z = 0; p.userData.walk(t * 0.8 + k); }); rop.forEach((m, k) => { const s = k ? 1 : -1, a = new THREE.Vector3(-150, gy + 3.4, gz - 7), b = new THREE.Vector3(-150 + s * 2.1, hfn(-150, gz - 26) + 1.2, gz - 26), d = b.clone().sub(a); m.scale.y = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }); shoot(cam, shots, t, e); } };
}

function giraffe() { return FM.giraffe(...arguments);
  const g = new THREE.Group(), tx = noiseTex(256, 256, (x, w, h) => { x.fillStyle = '#f0dcae'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8622c'; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { x.beginPath(); const cx = i * 37 + (j % 2) * 18 + 8, cy = j * 37 + 18; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, q = 13 + h01(i * 31 + j * 7 + k) * 5; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.fill(); } }); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; const mk = (u, v) => { const t = tx.clone(); t.repeat.set(u, v); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }); }; const cr = std('#f0dcae'), dk = std('#4a2e1a'); g.userData.mv = 1;
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), mk(3, 2)); b.scale.set(1.25, 0.8, 0.62); b.position.y = 3.6; b.rotation.z = 0.2; g.add(b); const legs = []; [[-0.8, -0.32], [-0.8, 0.32], [0.8, -0.3], [0.8, 0.3]].forEach(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 3.4 + (x > 0 ? 0.2 : 0), z); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.1, 3.3 + (x > 0 ? 0.2 : 0), 12), mk(1, 2)); l.position.y = -1.65; p.add(l); const f = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.22, 10), dk); f.position.y = -3.25 - (x > 0 ? 0.2 : 0); p.add(f); g.add(p); legs.push(p); });
  const nk = new THREE.Group(); nk.position.set(0.95, 4.0, 0); const n = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.46, 4.0, 16), mk(2, 3)); n.position.y = 1.9; nk.add(n); const mn = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.8, 0.08), std('#8a4a22')); mn.position.set(-0.32, 1.95, 0); mn.rotation.z = -0.07; nk.add(mn); nk.rotation.z = -0.42; const hd = new THREE.Group(); hd.position.y = 4.0; hd.rotation.z = -0.5; const h = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 6, 14), cr); h.rotation.z = Math.PI / 2; h.position.x = 0.3; hd.add(h); [-0.12, 0.12].forEach((z) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.34, 8), cr); o.position.set(-0.02, 0.32, z); hd.add(o); const k = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), dk); k.position.set(-0.02, 0.5, z); hd.add(k); const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), std('#100c08', { roughness: 0.2 })); e.position.set(0.24, 0.1, z * 1.55); hd.add(e); const r1 = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.34, 8), cr); r1.rotation.x = z > 0 ? 1.4 : -1.4; r1.position.set(-0.12, 0.16, z * 2.4); hd.add(r1); }); nk.add(hd); g.add(nk); const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.3, 8), cr); tl.position.set(-1.3, 3.1, 0); tl.rotation.z = -0.15; g.add(tl); const tf = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), dk); tf.scale.y = 2; tf.position.set(-1.4, 2.4, 0); g.add(tf);
  g.userData.tick = (t) => { nk.rotation.z = -0.42 + Math.sin(t * 0.9) * 0.05; hd.rotation.z = -0.5 + Math.sin(t * 1.3) * 0.08; hd.rotation.y = Math.sin(t * 0.5) * 0.35; tl.rotation.z = -0.15 + Math.sin(t * 2.4) * 0.15; legs.forEach((l, k) => { l.rotation.z = Math.sin(t * 1.5 + [0, 3.1, 3.1, 0][k]) * 0.13; }); }; return shadeAll(g);
}
function junks() { // Ming treasure fleet at sea, and a harbour with palms (e.cam 3)
  const W = place({ seed: 311, sun: [0.75, 0.34, 0.42], sky: ['#2f6cc0', '#ffd8a4', '#2a5a74'], sunCol: '#ffc47c', fog: ['#f0d4ac', 0.0034], sunPower: 2.9, span: 110 });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const hfn = (x, z) => { const d = x - 120 + nz(x * 0.02, z * 0.02, 3) * 26; return d < 0 ? -8 : Math.min(3 + nz(x * 0.03, z * 0.03, 3) * 5, d * 0.35 - 1.5); };
  terrain(scene, 800, 200, hfn, (x, z, y) => (y < 1.4 ? [0.82, 0.72, 0.52] : [0.3, 0.42, 0.18])); const sw = water(scene, 1000, 0, '#1d6480', env); mountains(scene, r, nz, '#6a8478', 520, 22, 60);
  trees(scene, r, 90, [128, 230, -120, 40], hfn, 'palm', (x, z) => hfn(x, z) < 0.8); houses(scene, r, 70, [134, 200, -90, 20], hfn, { gable: true, tall: 3, cols: ['#ece0c4', '#d8b48a', '#f2e6d0'], skip: (x, z) => hfn(x, z) < 1.2 });
  const fl = [[0, -36, 1, '#a8442c'], [-34, -86, 1, '#b85a34'], [40, -104, 0.95, '#a8442c'], [-70, -150, 0.9, '#c07040'], [4, -160, 0.9, '#a8442c'], [64, -190, 0.85, '#b85a34'], [-24, 4, 0.5, '#c8a060'], [30, -30, 0.45, '#c8a060'], [-110, -220, 0.9, '#a8442c'], [30, -240, 0.9, '#b85a34']].map(([x, z, s, c], k) => { const j = junk(s, c, k % 2 ? '#6a3a22' : '#5a2f1e'); j.rotation.y = -0.55; scene.add(j); return [j, x, z, s]; });
  const hb = junk(0.8); hb.rotation.y = 1.3; scene.add(hb); const pier = new THREE.Group(); box(pier, 40, 0.5, 5, 108, 1.6, -30, std('#7a5636')); for (let k = 0; k < 10; k++) [-1, 1].forEach((s) => box(pier, 0.5, 6, 0.5, 90 + k * 4, -0.6, -30 + s * 2.3, std('#5a3c22'))); for (let k = 0; k < 14; k++) box(pier, 1.2, 1.2, 1.2, 94 + k * 2 + r(), 2.4, -31.4 + (k % 2) * 0.6, std(['#8a6238', '#b8402c', '#3a6a8a'][k % 3])); shadeAll(pier); scene.add(pier);
  const vs = std('#e8f0f4', { roughness: 0.2 }), bl = std('#2a4aa0', { roughness: 0.25 }); for (let k = 0; k < 6; k++) { const v = new THREE.Mesh(new THREE.LatheGeometry([[0.2, 0], [0.42, 0.3], [0.5, 0.7], [0.3, 1.05], [0.16, 1.2], [0.24, 1.35]].map(([a, b]) => new THREE.Vector2(a, b)), 24), vs); v.position.set(95 + k * 1.4, 1.85, -28.4); v.castShadow = true; scene.add(v); [0.45, 0.85].forEach((y) => { const q = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.035, 6, 28), bl); q.rotation.x = Math.PI / 2; q.position.set(95 + k * 1.4, 1.85 + y, -28.4); scene.add(q); }); }
  const gf = giraffe(); gf.scale.setScalar(1.5); scene.add(gf); const gd = [['#b8402c', 2.8], ['#2f5aa0', -2.8], ['#3f7a4a', 4.6]].map(([c, x], k) => { const p = person(c); p.scale.setScalar(1.4); scene.add(p); return [p, x, k]; }); const folk = crowd(scene, r, 12, ['#b8402c', '#2f5aa0', '#c9b48a', '#3f7a4a'], [94, 124, -31.5, -28.6], () => 1.85, {}); const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd6a0', 8, r); scene.add(rays); const motes = dust(r, 300, [120, 30, 100, 20], 'rgba(255,240,210,1)', 0.25); scene.add(motes);
  const shots = [{ p: [30, 9, 20], l: [0, 10, -46], d: [-0.6, 0.05, -0.4] }, { p: [24, 5, 14], l: [0, 13, -36], d: [-0.4, 0.05, 0.1] }, { p: [50, 62, 60], l: [-6, 0, -110], d: [-0.9, -0.1, -0.7] }, { p: [84, 10, -4], l: [112, 6, -40], d: [0.4, 0.03, -0.3] }, { p: [146, 9, 14], l: [152, 11.5, -20], d: [0.1, 0.02, -0.35] }];
  return { scene, cam, ticks: [sw.userData.tick, gf.userData.tick, rays.userData.tick, motes.userData.tick], move(t, e) { folk(t * 0.5); { const X = 148 + t * 0.5, Z = -8; gf.position.set(X, hfn(X, Z), Z); gd.forEach(([p, x, k]) => { const a = X + x, z = Z + (k === 1 ? 1.4 : k ? -1.6 : 1.8); p.position.set(a, hfn(a, z), z); p.userData.walk(t * 0.6 + k); }); } fl.forEach(([j, x, z, s], k) => { const q = t * 1.1; j.position.set(x + q * Math.cos(0.55), Math.sin(t * 0.9 + k) * 0.35, z + q * Math.sin(0.55)); j.rotation.z = Math.sin(t * 0.7 + k) * 0.02; j.rotation.x = Math.sin(t * 0.6 + k * 2) * 0.02; }); hb.position.set(100, Math.sin(t) * 0.15, -52); shoot(cam, shots, t, e); } };
}

function mali() { // Timbuktu: earthen mosque with timber spikes, caravan with gold and salt
  const W = place({ seed: 321, sun: [-0.7, 0.34, 0.4], sky: ['#3f7cc8', '#ffdcae', '#c09058'], sunCol: '#ffd088', fog: ['#efd0a0', 0.0042], sunPower: 3.1, span: 80, hemi: ['#d0e2ff', '#a87a48', 0.75] });
  const { r, nz, scene, cam } = W; const hfn = (x, z) => { const fl = Math.min(1, Math.max(0, (Math.hypot(x * 0.8, z + 40) - 62) / 60)); return (nz(x * 0.012, z * 0.012, 3) * 22 - 7) * fl; };
  terrain(scene, 700, 200, hfn, (x, z, y) => { const v = nz(x * 0.06, z * 0.06) * 0.08; return [0.8 + v, 0.6 + v, 0.36 + v * 0.6]; }); const mud = std('#c08a58', { roughness: 1 }), wd = std('#5a3c22'), g = new THREE.Group();
  const spikes = (x, z, w, h, ry) => { const im = []; for (let j = 0; j < h / 2.6 - 1; j++) for (let q = -w / 2 + 0.9; q <= w / 2 - 0.6; q += 1.7) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.5, 6), wd); s.rotation.x = Math.PI / 2; const p = new THREE.Group(); s.position.set(q, 2.6 + j * 2.6, 0.5); p.add(s); p.position.set(x, 0, z); p.rotation.y = ry; g.add(p); } };
  const pyr = (x, z, w, h, s) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.32, w * 0.72, h, 4, 8), mud); t.rotation.y = Math.PI / 4; t.position.set(x, h / 2, z); g.add(t); const c = new THREE.Mesh(new THREE.ConeGeometry(w * 0.2, w * 0.7, 14), mud); c.position.set(x, h + w * 0.3, z); g.add(c); for (let j = 1; j < h / 2.4 - 0.5; j++) for (let a = 0; a < 4; a++) { const y = j * 2.4, hw = (w * 0.72 + (w * 0.32 - w * 0.72) * y / h) * 0.707; for (let q = -1; q <= 1; q++) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.7, 6), wd); k.rotation.z = Math.PI / 2; const p = new THREE.Group(); k.position.set(hw + 0.4, y, q * hw * 0.6); p.add(k); p.rotation.y = a * Math.PI / 2; p.position.set(x, 0, z); g.add(p); } } };
  box(g, 46, 9, 30, 0, 4.5, -52, mud); for (let k = 0; k < 12; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 10.5, 10), mud); b.position.set(-22 + k * 4, 5.2, -36.6); g.add(b); const c = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.2, 10), mud); c.position.set(-22 + k * 4, 11.4, -36.6); g.add(c); } spikes(0, -36.7, 44, 9, 0); pyr(-9, -44, 12, 21); pyr(15, -58, 9, 16); [-4, 4, 12].forEach((x) => box(g, 1.7, 3.6, 0.8, x, 1.8, -36.7, std('#2a1a10')));
  box(g, 70, 3.4, 1.4, 0, 1.7, -30, mud); shadeAll(g); scene.add(g);
  houses(scene, r, 130, [-90, 90, -130, 10], hfn, { tall: 3.5, cols: ['#c8925e', '#d4a26c', '#b88452'], rot: 0, skip: (x, z) => (Math.abs(x) < 38 && z > -72) || Math.hypot(x * 0.8, z + 40) > 74 }); trees(scene, r, 34, [-90, 90, -110, 30], hfn, 'palm', (x, z) => Math.abs(x) < 38 && z > -70 && z < 26);
  const herd = [], cols = ['#d8a83a', '#b8402c', '#e8e4dc', '#d8a83a']; const gold = std('#ffc83a', { metalness: 0.9, roughness: 0.25 }), salt = std('#f2eee6'); for (let k = 0; k < 9; k++) { const c = camel(cols[k % 4]); if (k % 2) [-0.8, 0.8].forEach((z) => box(c, 1.3, 0.9, 0.16, 0, 2.5, z * 1.2, salt)); else for (let q = 0; q < 6; q++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.2), gold); b.position.set(-0.4 + (q % 3) * 0.42, 3.15 + Math.floor(q / 3) * 0.2, 0.1); c.add(b); } scene.add(c); herd.push([c, 26 - k * 6.4]); }
  const king = horse('#2a2220', { robe: '#f2ead8', hat: '#ffc83a' }); king.scale.setScalar(1.25); scene.add(king); const guard = []; for (let k = 0; k < 10; k++) { const p = person(['#d8a83a', '#2f6a8a', '#b8402c', '#f0e6cc'][k % 4], '#f4ecd8', { skin: '#5a3a26' }); scene.add(p); guard.push([p, 31 - k * 5.6]); } const folk = crowd(scene, r, 18, ['#2f6a8a', '#d8a83a', '#b8402c', '#f0e6cc', '#3f7a4a'], [-28, 28, -28, -8], hfn, { skin: '#5a3a26' });
  // chest of gold for the close shot
  const ch = new THREE.Group(); box(ch, 2.6, 1.2, 1.6, 0, 0.6, 0, std('#6a3f20')); [-1, 0, 1].forEach((q) => box(ch, 0.14, 1.26, 1.7, q, 0.62, 0, gold)); const ld = box(ch, 2.6, 0.16, 1.6, 0, 1.75, -1.1, std('#6a3f20')); ld.rotation.x = 1.15; const cg = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.17, 0.045, 16), gold, 460); for (let k = 0; k < 460; k++) { const inb = k < 300, a = r() * 6.283, q = r(); const x = inb ? (r() - 0.5) * 2.3 : Math.cos(a) * (1.3 + q * 1.7), z = inb ? (r() - 0.5) * 1.35 : 0.9 + Math.abs(Math.sin(a)) * q * 1.6, y = inb ? 1.12 + (1 - Math.abs(x) / 1.3) * 0.42 * r() + 0.05 : 0.05 + r() * 0.12; _M.compose(_P.set(x, y, z), _Q.setFromEuler(_E.set((r() - 0.5) * 1.1, r() * 6, (r() - 0.5) * 1.1)), _S.set(1, 1, 1)); cg.setMatrixAt(k, _M); } ch.add(cg); shadeAll(ch); ch.position.set(52, hfn(52, 6) + 0.05, 6); scene.add(ch);
  const motes = dust(r, 800, [90, 16, 80, 20], 'rgba(255,228,176,1)', 0.2); scene.add(motes); const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffe0ac', 6, r); scene.add(rays);
  const shots = [{ p: [14, 4.6, 18], l: [-2, 7, -30], d: [-0.35, 0.03, -0.25] }, { p: [30, 30, 24], l: [0, 6, -50], d: [-0.8, 0, -0.5] }, { p: [16, 2.6, 7], l: [2, 3, -6], d: [0.2, 0, -0.1] }, { p: [53.6, 3.4, 12], l: [52, 1.1, 6], d: [-0.12, -0.03, -0.2] }];
  return { scene, cam, ticks: [motes.userData.tick, rays.userData.tick], move(t, e) { folk(t); herd.forEach(([c, x0], k) => { const x = x0 + t * 1.1, z = -5; c.position.set(x, hfn(x, z) + Math.abs(Math.sin(t * 2.2 + k)) * 0.06, z); c.userData.legs.forEach((l, j) => { l.rotation.z = Math.sin(t * 2.2 + k + (j % 2 ? Math.PI : 0) + (j > 1 ? 0.6 : 0)) * 0.32; }); }); guard.forEach(([p, x0], k) => { const x = x0 + t * 1.1, z = -2.2 + (k % 2) * 0.7; p.position.set(x, hfn(x, z), z); p.userData.walk(t * 1.1 + k); }); const kx = 8 + t * 1.1; king.position.set(kx, hfn(kx, 0.6), 0.6); king.userData.run(t, 0.05); shoot(cam, shots, t, e); } };
}

function fireworks() { // Song-dynasty night city, river, bursting fireworks; alchemist's table at cam 2
  const W = place({ seed: 331, sun: [0.45, 0.42, -0.75], sky: ['#050a22', '#1c2450', '#0a0e1c'], sunCol: '#e8ecff', sunSize: 0.9996, fog: ['#141a38', 0.0045], sunLight: '#a8bcff', sunPower: 0.55, span: 90, hemi: ['#5a6cb0', '#3a2820', 0.42] });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const hfn = (x, z) => (Math.abs(x) < 15 ? -3 : 1.2); terrain(scene, 600, 160, (x, z) => (Math.abs(x) < 14 ? -3 : 1.2), () => [0.15, 0.12, 0.1]); const rv = water(scene, 260, 0, '#16264a', env); mountains(scene, r, nz, '#2a3458', 330, 24, 80);
  const lan = [], wd = std('#7a2a1e'), rf = std('#33454a'), hall = (x, z, w, d, fl, ry) => { const g = new THREE.Group(); let y = 0; for (let f = 0; f < fl; f++) { const q = 1 - f * 0.16, ww = w * q, dd = d * q; box(g, ww, 3.4, dd, 0, y + 1.7, 0, std('#d8b888', { emissive: new THREE.Color('#ff9a40'), emissiveIntensity: 0.16 })); for (let k = 0; k <= 5; k++) [-1, 1].forEach((s) => box(g, 0.34, 3.4, 0.34, -ww / 2 + k * ww / 5, y + 1.7, s * (dd / 2 + 0.1), wd)); for (let k = 0; k < 5; k++) [-1, 1].forEach((s) => box(g, ww / 5 * 0.6, 1.8, 0.1, -ww / 2 + (k + 0.5) * ww / 5, y + 1.7, s * (dd / 2 + 0.06), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.86, 0.34).multiplyScalar(r() < 0.75 ? 1 : 0.25) })));
      const rg = new THREE.ConeGeometry(1, 1, 4, 6, true); rg.rotateY(Math.PI / 4); const p = rg.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + 0.5; const k = Math.pow(1 - v, 1.0) ; p.setY(i, -0.5 + Math.pow(v, 1.5)); p.setX(i, p.getX(i) * (1 + (1 - v) * 0.02 * k)); } rg.computeVertexNormals(); const ro = new THREE.Mesh(rg, rf); ro.material.side = THREE.DoubleSide; ro.scale.set(ww * 0.98, 3.4, dd * 1.08); ro.position.y = y + 5.0; g.add(ro); y += f < fl - 1 ? 4.7 : 0; [-1, 1].forEach((s) => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.5, 0.2) })); l.scale.y = 1.2; l.position.set(s * ww * 0.5, y + (f < fl - 1 ? -2 : 2.4), dd / 2 + 1.1); g.add(l); }); } shadeAll(g); g.position.set(x, 1.2, z); g.rotation.y = ry; scene.add(g); };
  for (let k = 0; k < 9; k++) { hall(-24 - (k % 2) * 4, 8 - k * 16, 12, 10, 1 + (k % 3 === 1 ? 2 : k % 2), Math.PI / 2); hall(24 + (k % 2) * 4, 2 - k * 16, 12, 10, 1 + ((k + 1) % 3 === 1 ? 1 : k % 2), -Math.PI / 2); hall(-44, 2 - k * 17, 13, 10, 1, Math.PI / 2); hall(44, 6 - k * 17, 13, 10, 1, -Math.PI / 2); } hall(0 - 34, -150, 16, 16, 6, 0);
  const br = new THREE.Group(), stn = std('#8a8078'); for (let k = 0; k < 24; k++) { const u = k / 23, x = -17 + u * 34, y = 1.4 + Math.sin(u * Math.PI) * 5; box(br, 1.7, 0.8, 6, x, y, -44, stn); [-1, 1].forEach((s) => box(br, 0.2, 1.3, 0.2, x, y + 1, -44 + s * 2.8, wd)); } shadeAll(br); scene.add(br); const pl = [[-16, 6, 0], [16, 6, -20], [-16, 6, -50], [16, 6, -70]].map(([x, y, z]) => { const p = new THREE.PointLight('#ff9a50', 90, 46, 1.7); p.position.set(x, y, z); scene.add(p); return p; });
  const bt = [0, 1, 2].map((k) => { const b = ship('#d8b070', '#b8402c'); b.scale.setScalar(0.62); scene.add(b); return b; });
  // fireworks
  const NB = 9, NP = 230, bs = []; const bc = ['rgba(255,150,30,1)', 'rgba(255,40,40,1)', 'rgba(40,130,255,1)', 'rgba(50,255,90,1)', 'rgba(255,60,220,1)']; for (let k = 0; k < NB; k++) { const g = new THREE.BufferGeometry(), P = new Float32Array(NP * 3), D = []; for (let i = 0; i < NP; i++) { const a = r() * 6.283, c = 2 * r() - 1, s = Math.sqrt(1 - c * c), q = 0.82 + r() * 0.18; D.push([Math.cos(a) * s * q, c * q, Math.sin(a) * s * q]); } g.setAttribute('position', new THREE.BufferAttribute(P, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: spriteTex(bc[k % 5]), size: 3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.material.color.setRGB(1.5, 1.5, 1.5); p.frustumCulled = false; scene.add(p); bs.push([p, D, P, r() * 3.2]); } const bl = new THREE.PointLight('#ffd0a0', 0, 260, 1.2); scene.add(bl);
  // alchemist's table (kept apart at x=90)
  const al = new THREE.Group(), tw = std('#6a4424'); box(al, 7, 0.3, 4, 0, 2.4, 0, tw); [[-3, -1.6], [3, -1.6], [-3, 1.6], [3, 1.6]].forEach(([x, z]) => box(al, 0.3, 2.4, 0.3, x, 1.2, z, tw)); box(al, 16, 9, 0.4, 0, 4.5, -5, std('#5a3a26')); for (let q = 0; q < 3; q++) { box(al, 9, 0.18, 1.1, 0, 4.2 + q * 1.5, -4.3, tw); for (let k = 0; k < 11; k++) { const j = new THREE.Mesh(new THREE.LatheGeometry([[0.18, 0], [0.32, 0.25], [0.32, 0.6], [0.15, 0.8], [0.2, 0.9]].map(([a, b]) => new THREE.Vector2(a, b)), 16), std(['#3a5a7a', '#8a4a2a', '#c8b48a', '#4a6a4a'][k % 4], { roughness: 0.3 })); j.position.set(-4 + k * 0.8, 4.3 + q * 1.5, -4.3); al.add(j); } }
  [[-1.9, 0.5, '#e8d84a'], [0, 0.9, '#18161a'], [1.9, 0.5, '#f4f0ea']].forEach(([x, z, c]) => { const b = new THREE.Mesh(new THREE.LatheGeometry([[0.3, 0], [0.7, 0.2], [0.86, 0.5], [0.8, 0.5], [0.62, 0.24], [0, 0.16]].map(([a, d]) => new THREE.Vector2(a, d)), 28), std('#7a5a44', { side: THREE.DoubleSide })); b.position.set(x, 2.55, z); al.add(b); const m = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.5, 24), std(c)); m.position.set(x, 3.08, z); al.add(m); }); const sm = person('#3a4a7a', '#1c1a20', { skin: '#d8a880' }); sm.scale.setScalar(2.1); sm.position.set(-1.4, 0.1, -2.6); sm.rotation.y = -Math.PI / 2 + 0.3; al.add(sm); shadeAll(al); al.position.set(90, 1.2, 40); scene.add(al); const cl = new THREE.PointLight('#ffb060', 60, 22, 1.7); cl.position.set(93, 6.2, 42.5); scene.add(cl); const fs = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('rgba(255,220,140,1)'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); fs.position.set(90, 4.6, 41); scene.add(fs); const pf = puffs(7, 'rgba(210,205,215,0.8)'); pf.position.set(90, 4.6, 41); scene.add(pf);
  const shots = [{ p: [3, 5, 22], l: [-1, 20, -60], d: [-0.05, 0.05, -0.8] }, { p: [-3, 24, 26], l: [0, 24, -80], d: [0.1, 0.25, -0.7] }, { p: [92.4, 6.6, 50], l: [90, 3.9, 40], d: [-0.12, -0.04, -0.2] }, { p: [9, 3.6, -16], l: [-2, 15, -60], d: [-0.3, 0.05, -0.3] }];
  return { scene, cam, ticks: [rv.userData.tick], move(t, e) { let L = 0; bs.forEach(([p, D, P, ph], k) => { const T = 3.2, q = t + ph + k * 0.37, n = Math.floor(q / T), a = q - n * T, cx = (h01(n * 7 + k) - 0.5) * 74, cy = 34 + h01(n * 5 + k * 3) * 26, cz = -70 - h01(n * 3 + k * 9) * 50; if (a < 0.8) { for (let i = 0; i < NP; i++) { const u = Math.max(0, a - (i / NP) * 0.25) / 0.8; P[i * 3] = cx * (0.9 + 0.1 * u); P[i * 3 + 1] = 2 + (cy - 2) * (1 - (1 - u) ** 2); P[i * 3 + 2] = cz; } p.material.size = 0.7; p.material.opacity = 0.018 * i0(a); } else { const b = a - 0.8, R2 = (13 + h01(n + k) * 7) * (1 - Math.exp(-2.6 * b)); for (let i = 0; i < NP; i++) { P[i * 3] = cx + D[i][0] * R2; P[i * 3 + 1] = cy + D[i][1] * R2 - b * b * 1.9; P[i * 3 + 2] = cz + D[i][2] * R2; } p.material.size = 3.4 * (1 - b / 3.4); p.material.opacity = Math.max(0, 1 - (b / 2.35) ** 2); if (1 - b * 3 > L) { L = 1 - b * 3; bl.position.set(cx, cy, cz); bl.color.set(['#ffc070', '#ff7a6a', '#8ac0ff', '#a0ffa0', '#ff9af0'][k % 5]); } } p.geometry.attributes.position.needsUpdate = true; }); bl.intensity = Math.max(0, L) * 9000; pl.forEach((p, k) => { p.intensity = 85 + Math.sin(t * 8 + k * 2) * 10; });
    bt.forEach((b, k) => { b.position.set(-5 + k * 5, Math.sin(t + k) * 0.1 - 0.2, 2 - k * 24 - t * 0.7); b.rotation.y = Math.PI / 2; }); const f = t % 3.4; fs.material.opacity = f > 1.2 && f < 1.6 ? 1 - (f - 1.2) / 0.4 : 0; fs.scale.setScalar(2 + (f - 1.2) * 14); cl.intensity = 60 + Math.sin(t * 9) * 8 + fs.material.opacity * 500; pf.children.forEach((s, k) => { const a = f - 1.25, u = a / 2.1; s.material.opacity = a > 0 && u < 1 ? 0.5 * (1 - u) : 0; s.scale.setScalar(1 + Math.max(0, a) * 1.6); s.position.set((h01(k) - 0.5) * (0.6 + a), a * (0.9 + h01(k + 4)), 0); }); shoot(cam, shots, t, e); } };
}
const i0 = (a) => Math.min(1, a * 6);

function press() { // Gutenberg-style workshop: screw press, type cases, drying sheets
  const r = rng(341), scene = new THREE.Scene(); scene.userData.grain = 0.5; scene.background = new THREE.Color('#1a120a'); scene.fog = new THREE.FogExp2('#3a2a1a', 0.012); const wd = std('#7a5230'), dw = std('#4a2e18'), irn = std('#5a5c60', { metalness: 0.7, roughness: 0.4 });
  const plank = noiseTex(512, 512, (x, w, h) => { for (let k = 0; k < 8; k++) { const q = 0.8 + r() * 0.3; x.fillStyle = `rgb(${128 * q},${92 * q},${58 * q})`; x.fillRect(k * 64, 0, 62, h); x.fillStyle = 'rgba(40,22,8,0.16)'; for (let j = 0; j < 14; j++) x.fillRect(k * 64 + r() * 60, 0, 1.5, h); } }); plank.wrapS = plank.wrapT = THREE.RepeatWrapping; plank.repeat.set(3, 3); const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 34), new THREE.MeshStandardMaterial({ map: plank, roughness: 0.7 })); fl.rotation.x = -Math.PI / 2; fl.position.z = -5; fl.receiveShadow = true; scene.add(fl);
  const pw = std('#c8b490', { roughness: 1 }); box(scene, 30, 12, 0.6, 0, 6, -18, pw); box(scene, 0.6, 12, 34, -13, 6, -5, pw); box(scene, 0.6, 12, 34, 13, 6, -5, pw); for (let k = 0; k < 7; k++) box(scene, 27, 0.7, 0.7, 0, 11, 8 - k * 4, dw).castShadow = true; box(scene, 30, 0.4, 34, 0, 11.7, -5, std('#6a4c30')); [-9, 0, 9].forEach((x) => box(scene, 0.7, 12, 0.7, x, 6, -17.6, dw)); [-4.6, 4.6].forEach((x) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.5, 1.15) })); w.position.set(x, 6.4, -17.65); scene.add(w); for (let k = 0; k < 4; k++) { box(scene, 0.1, 5.4, 0.12, x - 2.2 + k * 1.47, 6.4, -17.55, dw); box(scene, 4.4, 0.1, 0.12, x, 3.8 + k * 1.75, -17.55, dw); } });
  const txt = (seed) => noiseTex(256, 340, (x, w, h) => { x.fillStyle = '#f4ead2'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(30,20,12,0.9)'; const q = rng(seed); for (let c = 0; c < 2; c++) for (let j = 0; j < 24; j++) { let p = 22 + c * 112; const en = p + 98; if (c === 0 && j < 4) p += 30; while (p < en) { const l = 5 + q() * 15; x.fillRect(p, 26 + j * 12, Math.min(l, en - p), 5.6); p += l + 4; } } x.fillStyle = '#a8301e'; x.fillRect(22, 25, 24, 40); x.fillStyle = '#2a4a8a'; x.fillRect(26, 30, 16, 30); }); const tx = [1, 2, 3].map((k) => new THREE.MeshStandardMaterial({ map: txt(k * 77), side: THREE.DoubleSide, roughness: 0.9 }));
  // the press
  const g = new THREE.Group(); [-2, 2].forEach((x) => box(g, 0.8, 9.4, 0.9, x, 4.7, 0, wd)); box(g, 5.4, 1.1, 1.3, 0, 9.0, 0, wd); box(g, 4.4, 0.9, 1.1, 0, 6.6, 0, wd); box(g, 5.4, 0.7, 2.2, 0, 0.35, 0, dw); box(g, 3.4, 0.5, 8.4, 0, 2.6, 1.4, wd); [[-1.4, 5.2], [1.4, 5.2], [-1.4, -2.4], [1.4, -2.4]].forEach(([x, z]) => box(g, 0.35, 2.4, 0.35, x, 1.2, z, dw)); [-1.4, 1.4].forEach((x) => box(g, 0.16, 0.14, 8.4, x, 2.92, 1.4, irn)); const scr = new THREE.Group(); const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 3.6, 20), wd); scr.add(sc); for (let k = 0; k < 9; k++) { const th = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.07, 6, 24), wd); th.rotation.x = Math.PI / 2 + 0.12; th.position.y = -0.2 + k * 0.22; scr.add(th); } const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 4.4, 10), dw); bar.rotation.z = Math.PI / 2; bar.position.set(2.0, -1.0, 0); scr.add(bar); g.add(scr); const plt = box(g, 2.7, 0.5, 2.6, 0, 4, 0, dw); const bed = new THREE.Group(); box(bed, 2.9, 0.3, 3.4, 0, 0, 0, std('#8a8478')); const form = new THREE.InstancedMesh(new THREE.BoxGeometry(0.075, 0.12, 0.09), irn, 700); for (let k = 0; k < 700; k++) { const i = k % 28, j = Math.floor(k / 28); _M.compose(_P.set(-1.14 + i * 0.08 + (i > 13 ? 0.12 : 0), 0.2, -1.4 + j * 0.115), _Q.identity(), _S.set(1, 0.8 + r() * 0.4, 1)); form.setMatrixAt(k, _M); } bed.add(form); const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.1), tx[0]); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.32; bed.add(sh); g.add(bed); shadeAll(g); g.position.set(0, 0, -5); scene.add(g);
  // drying lines with sheets
  const lines = []; for (let q = 0; q < 3; q++) { const z = -13 + q * 5.2, y = 9.7; box(scene, 25, 0.05, 0.05, 0, y, z, std('#c8b080')); for (let k = 0; k < 13; k++) { if (q === 2 && Math.abs(k - 6) < 3) continue; const s = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.95, 1, 6).translate(0, -0.95, 0), tx[k % 3]); s.position.set(-11 + k * 1.84, y, z); s.castShadow = true; scene.add(s); lines.push(s); } }
  // type case with little compartments and loose metal letters
  const tc = new THREE.Group(); box(tc, 5.2, 0.25, 3.2, 0, 0, 0, wd); for (let i = 0; i <= 10; i++) box(tc, 0.07, 0.34, 3.2, -2.6 + i * 0.52, 0.2, 0, dw); for (let j = 0; j <= 6; j++) box(tc, 5.2, 0.34, 0.07, 0, 0.2, -1.6 + j * 0.533, dw); const lt = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.07, 0.26), irn, 900); for (let k = 0; k < 900; k++) { const i = k % 60; _M.compose(_P.set(-2.34 + (i % 10) * 0.52 + (r() - 0.5) * 0.3, 0.17 + r() * 0.12, -1.33 + Math.floor(i / 10) * 0.533 + (r() - 0.5) * 0.24), _Q.setFromEuler(_E.set(r(), r() * 6, r())), _S.set(1, 1, 1)); lt.setMatrixAt(k, _M); } tc.add(lt); shadeAll(tc); tc.position.set(7.6, 3.5, -4); tc.rotation.set(0.38, -0.5, 0); scene.add(tc); box(scene, 5, 3.1, 2.6, 7.7, 1.5, -4.3, dw, -0.5).castShadow = true;
  const glyph = noiseTex(512, 256, (x, w, h) => { x.fillStyle = '#6a6c70'; x.fillRect(0, 0, w, h); x.fillStyle = '#d4d6da'; x.font = 'bold 150px serif'; x.save(); x.translate(w, 0); x.scale(-1, 1); 'IDEA'.split('').forEach((c, k) => { x.fillStyle = '#4a4c50'; x.fillRect(k * 128 + 6, 10, 116, 236); x.fillStyle = '#e4e6ea'; x.textAlign = 'center'; x.fillText(c, k * 128 + 64, 180); }); x.restore(); }); const bt = new THREE.Group(); for (let k = 0; k < 4; k++) { const mk = glyph.clone(); mk.repeat.set(0.25, 1); mk.offset.set(k * 0.25, 0); mk.needsUpdate = true; const top = new THREE.MeshStandardMaterial({ map: mk, metalness: 0.6, roughness: 0.38 }); const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.1, 1.2), [irn, irn, top, irn, irn, irn]); b.position.set(k * 0.66, 0, 0); b.castShadow = true; bt.add(b); } bt.position.set(-8.6, 3.75, -3); bt.rotation.y = 0.2; scene.add(bt); box(scene, 5.6, 0.3, 3.4, -7.8, 3.05, -3.2, wd); [[-10, -4.4], [-5.6, -4.4], [-10, -2], [-5.6, -2]].forEach(([x, z]) => box(scene, 0.3, 3, 0.3, x, 1.5, z, dw)); for (let k = 0; k < 7; k++) box(scene, 1.7, 0.22, 1.25, -6.2, 3.32 + k * 0.23, -3.5, std(['#7a2a1e', '#2a4a6a', '#3a5a34', '#a8742a'][k % 4]), r() * 0.3).castShadow = true; const ob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2), tx[1]); ob.rotation.set(-Math.PI / 2, 0, 0.2); ob.position.set(-7.4, 3.23, -2); scene.add(ob);
  const men = [person('#5a3a2a', null, { skin: '#d8a484' }), person('#2a4a5a', '#5a2a20', { skin: '#d8a484' }), person('#6a6a3a', null, { skin: '#c89474' })]; [[3.6, -4, 2.6], [8.8, -6.6, -1.2], [-8.6, -6, -1.8]].forEach(([x, z, a], k) => { men[k].scale.setScalar(2.5); men[k].position.set(x, 0, z); men[k].rotation.y = a; scene.add(men[k]); });
  scene.add(new THREE.HemisphereLight('#ffe8c8', '#5a3c20', 0.85)); [-4.6, 4.6].forEach((x) => { const s = new THREE.SpotLight('#ffe6b8', 420, 60, 0.5, 0.7, 1.4); s.position.set(x, 9.5, -17); s.target.position.set(x * 0.3, 1, 0); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0006; scene.add(s, s.target); }); const cl = [[-9.6, 5.2, -1.6], [6, 6.4, -1.6]].map(([x, y, z]) => { const p = new THREE.PointLight('#ffb060', 26, 18, 1.8); p.position.set(x, y, z); scene.add(p); return p; }); const kl = new THREE.PointLight('#ffe0b8', 40, 40, 1.4); kl.position.set(2, 9, 8); scene.add(kl);
  const motes = dust(r, 420, [24, 10, 26, 6], 'rgba(255,232,190,1)', 0.06); scene.add(motes); const cam = new THREE.PerspectiveCamera(50, RW / RH, 0.05, 200);
  const shots = [{ p: [4.6, 6.4, 10], l: [-0.6, 5, -6], d: [-0.3, 0.02, -0.25] }, { p: [2.9, 5.2, 4.6], l: [0, 3.5, -3], d: [-0.12, 0, -0.1] }, { p: [-7.0, 7.0, 2.2], l: [-7.6, 3.6, -3.2], d: [0.05, -0.02, -0.06] }, { p: [5.4, 6.8, 0.6], l: [7.6, 3.7, -4.2], d: [0.04, 0, -0.1] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { const c = (t % 5) / 5, dn = c < 0.35 ? 0 : c < 0.5 ? (c - 0.35) / 0.15 : c < 0.62 ? 1 : c < 0.75 ? 1 - (c - 0.62) / 0.13 : 0, sm = (q) => q * q * (3 - 2 * q), sl = c < 0.05 ? 1 : c < 0.3 ? 1 - sm((c - 0.05) / 0.25) : c < 0.78 ? 0 : sm(Math.min(1, (c - 0.78) / 0.2)); bed.position.set(0, 3.1, sl * 3.6); plt.position.y = 4.15 - sm(dn) * 0.55; scr.position.y = 6.2 - sm(dn) * 0.55; scr.rotation.y = 0.5 - sm(dn) * 1.5; men[0].rotation.y = 2.6 + sm(dn) * 0.35; men[0].position.x = 3.7 + sm(dn) * 0.4; lines.forEach((s, k) => { s.rotation.x = Math.sin(t * 0.9 + k * 0.7) * 0.07; }); cl.forEach((p, k) => { p.intensity = 25 + Math.sin(t * 10 + k * 3) * 4; }); shoot(cam, shots, t, e); } };
}

function florence() { // Renaissance city: red octagonal dome with white ribs, bell tower, river and bridge
  const W = place({ seed: 351, sun: [-0.65, 0.3, 0.5], sky: ['#3a74c4', '#ffdcae', '#8a8060'], sunCol: '#ffcc88', fog: ['#f0d6b0', 0.0034], sunPower: 3.0, span: 110, hemi: ['#d4e4ff', '#8a6a48', 0.75] });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const RV = (x) => 26 + Math.sin(x * 0.012) * 8; const hfn = (x, z) => { const d = Math.hypot(x, z + 50); const rd = Math.abs(z - RV(x)); return (rd < 13 ? -4 + Math.max(0, rd - 10) : 1.4) + Math.max(0, d - 125) * 0.32 * (0.4 + nz(x * 0.01, z * 0.01, 3) * 1.4); };
  terrain(scene, 800, 220, hfn, (x, z, y) => { const v = nz(x * 0.05, z * 0.05) * 0.14; return Math.hypot(x, z + 50) < 122 ? [0.62 + v, 0.52 + v, 0.38] : [0.34 + v, 0.42 + v, 0.18]; }); const sw = water(scene, 700, -0.6, '#4a7a6a', env); mountains(scene, r, nz, '#7a8e94', 420, 26, 60);
  const g = new THREE.Group(), wt = std('#f0e8d8'), gr = std('#3f5a4a'), tl = std('#b4502e', { roughness: 0.8, flatShading: true });
  const pn = (x, y, z, w, h, ry) => { const p = new THREE.Group(); box(p, w, h, 0.3, 0, 0, 0, gr); box(p, w * 0.82, h * 0.86, 0.36, 0, 0, 0.02, wt); p.position.set(x, y, z); p.rotation.y = ry; g.add(p); };
  box(g, 18, 20, 46, 0, 10, 26, wt); gable(g, 19.6, 6, 46, 0, 20, 26, tl); [-1, 1].forEach((s) => { box(g, 9, 12, 44, s * 13, 6, 26, wt); for (let k = 0; k < 8; k++) { pn(s * 17.6, 6, 7 + k * 5.4, 4, 9, s * Math.PI / 2); pn(s * 9.1, 16, 7 + k * 5.4, 3.6, 5.4, s * Math.PI / 2); } const rs = box(g, 10.4, 0.5, 45, s * 13, 13.2, 26, tl); rs.rotation.z = -s * 0.28; }); for (let k = 0; k < 3; k++) { pn(-6 + k * 6, 6, 49.2, 4.6, 10, 0); } const rw = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), std('#2a3a5a')); rw.position.set(0, 16, 49.3); g.add(rw);
  const oc = (R2, h, y, m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(R2, R2, h, 8), m); q.rotation.y = Math.PI / 8; q.position.y = y + h / 2; g.add(q); return q; }; oc(19, 20, 0, wt); oc(16, 9, 20, wt); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; const o = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.45, 10, 28), gr); o.position.set(Math.sin(a) * 14.9, 24.4, Math.cos(a) * 14.9); o.rotation.y = a; g.add(o); const c = new THREE.Mesh(new THREE.CircleGeometry(2, 24), std('#1c1814')); c.position.set(Math.sin(a) * 14.95, 24.4, Math.cos(a) * 14.95); c.rotation.y = a; g.add(c); if (k % 2 === 0 && k !== 0) { const h = new THREE.Mesh(new THREE.SphereGeometry(8, 24, 12, 0, 6.283, 0, Math.PI / 2), tl); h.position.set(Math.sin(a) * 17, 13, Math.cos(a) * 17); g.add(h); const dr = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 13, 8), wt); dr.position.set(Math.sin(a) * 17, 6.5, Math.cos(a) * 17); g.add(dr); } }
  const pr = [], H2 = 23; for (let k = 0; k <= 18; k++) { const u = k / 18, a = u * 1.24; pr.push(new THREE.Vector2(Math.max(2.2, (Math.cos(a) - 0.18) / 0.82 * 16.4), Math.sin(a) / Math.sin(1.24) * H2)); } const dm = new THREE.Mesh(new THREE.LatheGeometry(pr, 8), tl); dm.rotation.y = Math.PI / 8; dm.position.y = 29; g.add(dm); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8; const c = new THREE.CatmullRomCurve3(pr.map((p) => new THREE.Vector3(Math.sin(a) * (p.x + 0.1), 29 + p.y, Math.cos(a) * (p.x + 0.1)))); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.5, 8), wt)); } const ln = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.3, 6, 8), wt); ln.position.y = 54.6; g.add(ln); const lc = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.4, 8), wt); lc.position.y = 59.6; g.add(lc); const gb = new THREE.Mesh(new THREE.SphereGeometry(0.9, 18, 14), std('#ffc83a', { metalness: 0.9, roughness: 0.2 })); gb.position.y = 62.6; g.add(gb);
  box(g, 9, 48, 9, 19, 24, 52, wt); for (let k = 0; k < 5; k++) { box(g, 9.8, 0.7, 9.8, 19, 9 + k * 9.4, 52, gr); [0, 1, 2, 3].forEach((a) => { const q = a * Math.PI / 2; [-1.8, 1.8].forEach((s) => { const w = k < 1 ? 0 : 1; if (w) box(g, 1.5, 5, 0.3, 19 + Math.sin(q) * 4.55 + Math.cos(q) * s, 13.6 + (k - 1) * 9.4, 52 + Math.cos(q) * 4.55 - Math.sin(q) * s, std('#2a2420'), q); }); }); } shadeAll(g); g.scale.setScalar(0.92); g.position.set(0, 1.4, -84); scene.add(g);
  houses(scene, r, 620, [-118, 118, -170, 12], hfn, { gable: true, tall: 7, cols: ['#ecd8b0', '#e4c08c', '#f2e4c8', '#dca878', '#e8cca0'], skip: (x, z) => (Math.abs(x) < 26 && z > -112 && z < -24) || Math.hypot(x, z + 50) > 118 || Math.abs(z - RV(x)) < 16 || (Math.abs(x) < 7 && z > -40) }); houses(scene, r, 120, [-110, 110, 42, 66], hfn, { gable: true, tall: 5, cols: ['#ecd8b0', '#e4c08c', '#f2e4c8'], skip: (x, z) => Math.abs(z - RV(x)) < 16 || Math.abs(x + 4) < 22 });
  const tw = new THREE.Group(), sb = std('#b08a5c'); box(tw, 20, 20, 16, 0, 10, 0, sb); crenels(tw, 20, 20, 7.6, sb); box(tw, 5, 26, 5, 3, 31, 5, sb); box(tw, 6.6, 3, 6.6, 3, 45, 5, sb); crenels(tw, 6.6, 46.5, 8, sb, true, 3); const tp = new THREE.Mesh(new THREE.ConeGeometry(3, 5, 4), tl); tp.rotation.y = Math.PI / 4; tp.position.set(3, 50, 5); tw.add(tp); shadeAll(tw); tw.position.set(48, 1.4, -46); scene.add(tw);
  const bd = new THREE.Group(), bs = std('#d8bc90'); for (let k = 0; k < 3; k++) { const a = new THREE.Mesh(new THREE.TorusGeometry(4, 1.0, 10, 24, Math.PI), bs); a.rotation.y = Math.PI / 2; a.scale.z = 4; a.position.set(0, -0.6, -9 + k * 9); bd.add(a); } box(bd, 9, 1.2, 32, 0, 4.4, 0, bs); [-1, 1].forEach((s) => { for (let k = 0; k < 7; k++) { if (k === 3) continue; const c = std(['#ecc890', '#e0a060', '#f0dcb0', '#d88858'][(k + (s > 0 ? 1 : 0)) % 4]); box(bd, 3.4, 4 + (k % 3) * 0.6, 4, s * 4.6, 7.2, -13 + k * 4.3, c); gable(bd, 4.4, 1.5, 4.2, s * 4.6, 9.2 + (k % 3) * 0.3, -13 + k * 4.3, tl); box(bd, 0.1, 1.2, 1, s * 6.35, 7.4, -13 + k * 4.3, std('#4a3424')); } }); shadeAll(bd); bd.position.set(-40, -0.4, RV(-40)); scene.add(bd);
  trees(scene, r, 260, [-260, 260, -260, 120], hfn, 'olive', (x, z) => Math.hypot(x, z + 50) < 126); const cy = new THREE.InstancedMesh(cypressGeo(), leafMat('tiny', { vertexColors: true }), 120); let n = 0; for (let k = 0; k < 900 && n < 120; k++) { const x = (r() - 0.5) * 460, z = -50 + (r() - 0.5) * 400; if (Math.hypot(x, z + 50) < 126 || z > 110) continue; _M.compose(_P.set(x, hfn(x, z) + 5, z), _Q.identity(), _S.set(1, 0.8 + r() * 0.5, 1)); cy.setMatrixAt(n++, _M); } cy.count = n; cy.castShadow = true; scene.add(cy);
  const folk = crowd(scene, r, 26, ['#8a2a2a', '#2a3a6a', '#c89a34', '#3a5a3a', '#6a3a5a', '#d8c8a8'], [-5, 5, -36, 8], hfn, { turban: false, skin: '#d8a888' }); const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffe0b0', 6, r); scene.add(rays); const motes = dust(r, 400, [120, 40, 110, 40], 'rgba(255,240,210,1)', 0.3); scene.add(motes);
  // studio corner for the art shots: easel and a notebook wing machine (our own drawing)
  const st = new THREE.Group(), ew = std('#7a5230'); const ap = noiseTex(384, 512, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#e8c890'); q.addColorStop(0.55, '#a8c0c8'); q.addColorStop(0.56, '#8a9a5a'); q.addColorStop(1, '#5a4a2a'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.fillStyle = '#c8a070'; x.beginPath(); x.moveTo(192, 285); x.lineTo(60, h); x.lineTo(324, h); x.fill(); x.strokeStyle = 'rgba(80,40,20,0.7)'; x.lineWidth = 2; for (let k = -6; k <= 6; k++) { x.beginPath(); x.moveTo(192, 285); x.lineTo(192 + k * 60, h); x.stroke(); } for (let k = 1; k < 8; k++) { const y = 285 + 227 * (k / 8) ** 2; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } [[-1, 1], [1, 1]].forEach(([s]) => { for (let k = 0; k < 5; k++) { const f = 1 / (1 + k * 0.7), X = 192 + s * 170 * f, hh = 230 * f; x.fillStyle = `rgb(${236 - k * 12},${214 - k * 10},${176 - k * 6})`; x.fillRect(X - 14 * f, 285 - hh * 0.75, 28 * f, hh * 1.45); x.fillStyle = '#b4502e'; x.fillRect(X - 24 * f, 285 - hh * 0.8, 48 * f, 12 * f); } }); }); const cv = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.8, 0.14), [ew, ew, ew, ew, new THREE.MeshStandardMaterial({ map: ap, roughness: 0.7 }), ew]); cv.position.set(0, 4.4, 0); cv.rotation.x = -0.12; st.add(cv); [-1.3, 1.3].forEach((x) => { const l = box(st, 0.2, 7.4, 0.2, x, 3.5, -0.25, ew); l.rotation.z = x > 0 ? 0.09 : -0.09; }); const bk = box(st, 0.2, 7, 0.2, 0, 3.3, -1.6, ew); bk.rotation.x = 0.3; box(st, 4, 0.2, 0.5, 0, 1.95, 0.1, ew);
  const wg = new THREE.Group(), cn = std('#ead8ac', { side: THREE.DoubleSide }); [-1, 1].forEach((s) => { const v = [0, 0, 0], K = 8; for (let k = 0; k <= K; k++) { const u = k / K; v.push(-1.6 + u * 1.2 - Math.abs(Math.sin(u * 3.14 * 4)) * 0.0 + (k % 2 ? 0.35 : 0), 0, s * (0.4 + u * 4.6)); } const L0 = v.length / 3; const f = [], fr = []; for (let k = 0; k <= K; k++) { const u = k / K; v.push(1.0 - u * u * 1.2, 0.1 + Math.sin(u * 2.4) * 0.5, s * (0.4 + u * 4.6)); } for (let k = 0; k < K; k++) { const a = 1 + k, b = L0 + k; f.push(a, b, a + 1, b, b + 1, a + 1); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); q.setIndex(f); q.computeVertexNormals(); const pv = new THREE.Group(); pv.add(new THREE.Mesh(q, cn)); for (let k = 0; k <= K; k++) { const A = new THREE.Vector3(v[(1 + k) * 3], v[(1 + k) * 3 + 1] + 0.03, v[(1 + k) * 3 + 2]), B = new THREE.Vector3(v[(L0 + k) * 3], v[(L0 + k) * 3 + 1] + 0.03, v[(L0 + k) * 3 + 2]), d = B.clone().sub(A), m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, d.length(), 5), ew); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); pv.add(m); } pv.userData.s = s; wg.add(pv); }); const bdg = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 2.6, 6, 14), ew); bdg.rotation.z = Math.PI / 2; wg.add(bdg); wg.position.set(3.7, 8.4, 0.5); wg.scale.setScalar(0.62); wg.rotation.set(0.25, -0.7, 0.15); wg.userData.mv = 1; st.add(wg); const ar = person('#6a2a34', '#2a1c18', { skin: '#d8a888' }); ar.scale.setScalar(2.4); ar.position.set(-2.9, 0, 1.6); ar.rotation.y = 0.7; st.add(ar); shadeAll(st); st.position.set(-8, hfn(-8, 60) , 60); st.rotation.y = 0.15; scene.add(st);
  const shots = [{ p: [30, 34, 40], l: [0, 26, -84], d: [-0.8, 0.05, -0.6] }, { c: [0, 36, -84], p: [0, 58, 0], orbit: 0.07, a0: 0.6, R: 60 }, { p: [0.6, 4.4, 6], l: [0, 20, -70], d: [-0.02, 0.05, -0.8] }, { p: [-4, 6.2, 76], l: [-6, 5.4, 59], d: [-0.15, 0.02, -0.25] }];
  return { scene, cam, ticks: [sw.userData.tick, rays.userData.tick, motes.userData.tick], move(t, e) { folk(t); wg.children.forEach((c) => { if (c.userData.s) c.rotation.x = c.userData.s * -Math.sin(t * 1.6) * 0.22; }); wg.position.y = 8.4 + Math.sin(t * 0.8) * 0.15; shoot(cam, shots, t, e); } };
}

function caribbean() { // three ocean ships reaching a green island with a Taino village
  const W = place({ seed: 361, sun: [0.55, 0.34, 0.45], sky: ['#1f66c8', '#cfe6f2', '#2a6a84'], sunCol: '#fff0c8', fog: ['#cfe4ec', 0.0028], sunPower: 3.1, span: 110, hemi: ['#dcecff', '#6a7a58', 0.85] });
  const { r, nz, scene, cam } = W; const env = envFromSky(W.sky); const hfn = (x, z) => { const d = Math.hypot((x + 10) / 130, (z + 120) / 70) + (nz(x * 0.015, z * 0.015, 3) - 0.5) * 0.35; return d > 1 ? Math.max(-9, -(d - 1) * 40) : Math.min(1, (1 - d) * 5) * 2.4 + Math.pow(1 - d, 1.6) * 34 * (0.5 + nz(x * 0.02, z * 0.02, 3)); };
  terrain(scene, 700, 230, hfn, (x, z, y) => { const v = nz(x * 0.1, z * 0.1) * 0.1; return y < 1.9 ? [0.94, 0.87, 0.7] : [0.2 + v, 0.42 + v, 0.14]; }); const sw = water(scene, 1100, 0, '#17809a', env); const shl = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.32, 64), new THREE.MeshBasicMaterial({ color: '#5ad0c8', transparent: true, opacity: 0.28, depthWrite: false })); shl.rotation.x = -Math.PI / 2; shl.scale.set(135, 74, 1); shl.position.set(-10, 0.75, -120); scene.add(shl);
  trees(scene, r, 210, [-140, 120, -190, -48], hfn, 'palm', (x, z) => hfn(x, z) < 1.3 || (Math.abs(x + 4) < 26 && z > -86)); trees(scene, r, 260, [-130, 110, -180, -70], hfn, 'round', (x, z) => hfn(x, z) < 4 || (Math.abs(x + 4) < 28 && z > -90));
  const th = std('#b8965a', { roughness: 1 }), pw = std('#8a6238'); [[-18, -74, 1.2], [-6, -80, 1.5], [8, -75, 1.1], [18, -80, 1.2], [-26, -82, 1]].forEach(([x, z, s]) => { const g = new THREE.Group(); const w = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 2.8, 20, 1, true), pw); w.material.side = THREE.DoubleSide; w.position.y = 1.4; g.add(w); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(4.1 - k * 0.8, 3.6 - k * 0.5, 26), th); c.position.y = 4.2 + k * 0.55; g.add(c); } box(g, 1.3, 2.2, 0.3, 0, 1.1, 3, std('#2a1c10')); shadeAll(g); g.scale.setScalar(s); g.position.set(x, hfn(x, z) - 0.2, z); scene.add(g); });
  const cnu = [[-14, -48], [9, -45]].map(([x, z]) => { const g = new THREE.Group(); g.userData.mv = 1; g.add(hull(7.5, 0.72, 0.5, 0.4, '#8a5a30', { sheer: 0.6, bow: 3, sq: 0.1, stern: 0.4 })); for (let k = 0; k < 3; k++) { const p = person('#e8dcc0', null, { skin: '#a8683e' }); p.position.set(-2 + k * 1.9, -0.25, 0); p.scale.setScalar(0.85); g.add(p); } shadeAll(g); scene.add(g); return [g, x, z]; });
  const folk = crowd(scene, r, 14, ['#e8dcc0', '#c85a34', '#d8a83a', '#e8dcc0'], [-18, 14, -70, -62], (x, z) => Math.max(0.6, hfn(x, z)), { turban: false, skin: '#a8683e' });
  // crops for the exchange shot
  const cr = new THREE.Group(); box(cr, 9, 0.35, 5, 0, 2, 0, pw); [[-4, -2], [4, -2], [-4, 2], [4, 2]].forEach(([x, z]) => box(cr, 0.35, 2, 0.35, x, 1, z, pw)); const bsk = (x, z, R2) => { const b = new THREE.Mesh(new THREE.LatheGeometry([[R2 * 0.7, 0], [R2, 0.7], [R2 * 1.05, 0.75], [R2 * 0.92, 0.7], [R2 * 0.6, 0.12], [0, 0.1]].map(([a, d]) => new THREE.Vector2(a, d)), 26), std('#b88a4a', { side: THREE.DoubleSide })); b.position.set(x, 2.18, z); cr.add(b); }; const sph = (x, y, z, q, c, sy = 1) => { const o = new THREE.Mesh(new THREE.SphereGeometry(q, 20, 16), std(c, { roughness: 0.35 })); o.scale.y = sy; o.position.set(x, y, z); cr.add(o); return o; }; bsk(-2.8, 0.6, 1.3); for (let k = 0; k < 11; k++) { const a = k * 2.4, q = Math.sqrt(k) * 0.3; const x = -2.8 + Math.cos(a) * q, y = 2.95 + (1 - q) * 0.3, z = 0.6 + Math.sin(a) * q; sph(x, y, z, 0.36, '#d8301e', 0.85); const s = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.08, 5), std('#3a7a2a')); s.position.set(x, y + 0.32, z); cr.add(s); } bsk(0.2, 0.9, 1.25); for (let k = 0; k < 12; k++) { const a = k * 2.4, q = Math.sqrt(k) * 0.28; const o = sph(0.2 + Math.cos(a) * q, 2.95 + (1 - q) * 0.25, 0.9 + Math.sin(a) * q, 0.34, '#b8854a', 0.78); o.scale.x = 1.25; o.rotation.y = a; o.material.roughness = 0.9; }
  for (let k = 0; k < 6; k++) { const m = new THREE.Group(); const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.3, 6, 16), std('#f0c02a', { roughness: 0.5 })); m.add(c); for (let q = 0; q < 9; q++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.05, 6, 14), std('#ffd24a')); t.rotation.x = Math.PI / 2; t.position.y = -0.6 + q * 0.15; m.add(t); } [-1, 1].forEach((s) => { const l = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.2, 8), std('#5a9a3a')); l.position.set(s * 0.2, -0.75, 0); l.rotation.z = s * 0.35 + Math.PI; m.add(l); }); m.rotation.set(Math.PI / 2, 0, 0.5 - k * 0.12); m.position.set(2.1 + k * 0.42, 2.45 + (k % 2) * 0.32, 0.7 - (k % 3) * 0.2); cr.add(m); } for (let k = 0; k < 14; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.9, 10), std(k % 3 ? '#d8241a' : '#3f8a2a', { roughness: 0.25 })); c.rotation.set(Math.PI / 2, 0, r() * 6); c.position.set(-0.6 + (r() - 0.5) * 3, 2.3, 2.0 + (r() - 0.5) * 0.7); cr.add(c); } shadeAll(cr); cr.scale.setScalar(0.8); cr.position.set(30, 2.0, -62); cr.position.y = hfn(30, -62); scene.add(cr); const cy = cr.position.y;
  const fl = [carrack(), carrack({ col: '#7a5230', cross: true }), carrack({ col: '#5e3c22' })], fp = [[0, 10, 1.15], [-26, 26, 0.85], [44, 26, 0.85]]; fl.forEach((s, k) => { s.scale.setScalar(fp[k][2]); scene.add(s); }); const motes = dust(r, 200, [90, 20, 60, 0], 'rgba(255,255,240,1)', 0.18); scene.add(motes); const gulls = []; for (let k = 0; k < 9; k++) { const g = new THREE.Group(); [-1, 1].forEach((s) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.35).translate(s * 0.65, 0, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide })); w.rotation.x = -Math.PI / 2; const p = new THREE.Group(); p.add(w); p.userData.s = s; g.add(p); }); scene.add(g); gulls.push(g); }
  const shots = [{ p: [26, 9, 44], l: [-2, 9, 0], d: [-0.6, 0.03, -0.5] }, { p: [4, 13, 66], l: [-4, 7, -70], d: [-0.2, 0.05, -1.1] }, { p: [22, 5.4, -52], l: [-6, 4, -76], d: [-0.6, 0.03, -0.15] }, { p: [30.4, cy + 5.4, -52.5], l: [29.9, cy + 0.7, -62], d: [-0.1, -0.02, -0.16] }];
  return { scene, cam, ticks: [sw.userData.tick, motes.userData.tick], move(t, e) { folk(t * 0.6); fl.forEach((s, k) => { s.position.set(fp[k][0] - t * 0.25, Math.sin(t * 1.0 + k) * 0.35, fp[k][1] - t * 1.15); s.rotation.set(Math.sin(t * 0.8 + k) * 0.03, Math.PI / 2 + 0.22, Math.sin(t * 0.9 + k * 2) * 0.03, 'YXZ'); }); cnu.forEach(([g, x, z], k) => { g.position.set(x + Math.sin(t * 0.3 + k) * 1.2, 0.1 + Math.sin(t * 1.4 + k) * 0.12, z + t * 0.5); g.rotation.y = -1.3 + k * 0.4; }); gulls.forEach((g, k) => { const a = t * 0.25 + k * 0.7; g.position.set(Math.sin(a) * (14 + k * 2), 17 + (k % 4) * 1.6, -4 + Math.cos(a) * (12 + k)); g.rotation.y = a + Math.PI / 2; g.children.forEach((p) => { p.rotation.z = p.userData.s * Math.sin(t * 6 + k) * 0.45; }); }); shoot(cam, shots, t, e); } };
}

const MAKERS = { siege, junks, mali, fireworks, press, florence, caribbean, jungle, stars, sea, forge, persepolis, athens, egypt, india, china, terracotta, rome, alps, scriptorium, silkroad, volcano, constantinople, baghdad, library, maya, fjord, castle, holycity, steppe, medtown, chola, lakecity, andes };

Object.assign(MAKERS, beasts({ RW, RH, rng, spriteTex, noiseTex, vnoise, dust, godRays, std, terrain, mountains, palmLeaf, trees, water, envFromSky, embers, shoot, place, box, shadeAll, puffs, h01, person, houses, hull, crenels, horse }));
// grass and walking people added to the older towns
KIT = MAKERS._kit; delete MAKERS._kit; const FM = forms(KIT, h01, std, box, shadeAll);
const CAMS = { athens: { 4: { p: [153.4, 34.2, -5.4], l: [149.5, 31.6, 7], d: [-0.12, 0.02, 0.05] }, 5: { p: [146.6, 32.3, 3.2], l: [152.5, 32.2, 9.5], d: [0.08, 0.01, 0.0] } } };
const dress = (name, fn) => { const mk = MAKERS[name]; MAKERS[name] = (...a) => { const w = mk(...a); const K = KIT, h = w.scene.userData.h, add = fn(w, K, h) || (() => {}); const mv = w.move; w.move = (t, e) => { add(t, e); mv(t, e); const s = CAMS[name] && CAMS[name][e.cam]; if (s) shoot(w.cam, { [e.cam]: s }, t, e); }; return w; }; };
const folk = (w, K, h, list, o0 = -99) => { const P = list.map(([x, z, ry, sp, col, o], k) => { const a = K.robeOn(K.tunic({ h: 1.58 + (k % 4) * 0.05, skin: ['#c08a64', '#a8744e', '#b87c56', '#8a5a3a'][k % 4], shirt: col, beard: k % 3 === 0, hairL: k % 2 ? 0.07 : 0.03, hair: ['#1a100a', '#2c1a10', '#4a3420'][k % 3], ...(o || {}) }), col, k % 2 ? 0.72 : 0.6); w.scene.add(a); return a; }); return (t, e, cams) => { const on = !cams || cams.includes(e.cam ?? 0); P.forEach((a, k) => { a.visible = on; if (!on) return; const [x, z, ry, sp] = list[k], X = x + Math.cos(ry) * sp * t, Z = z - Math.sin(ry) * sp * t; a.position.set(X, Math.max(h(X, Z), o0), Z); a.rotation.set(0, ry, 0); if (sp) a.userData.walk(t + k * 0.7, 3.6, 0.28); else a.userData.set({ look: Math.sin(t * 0.7 + k) * 0.35, arm: [[0.5 + Math.sin(t * 2 + k) * 0.15, 0.05, 1.0], [0.15, 0.06, 0.3]] }); }); }; };
const WH = ['#f0e8d8', '#e4d8c0', '#c8d0d8', '#d8a878', '#a83a2c', '#e8dcc4', '#8a6a9a', '#c8a050'];
dress('rome', (w, K, h) => { K.scat(w.scene, rng(5), K.grassGeo, 2600, [-14, 54, 90, 186], h, [0.3, 0.8], [0.2, 0.42, 0.4], (x) => Math.abs(x - 20) < 5, { shadow: false }); const f = folk(w, K, h, [[18.6, 160, -1.57, 0.8, WH[0]], [21.5, 156, 1.57, 0.7, WH[4]], [22.4, 163, -1.57, 0.75, WH[5]], [19.4, 148, 1.57, 0.6, WH[7]], [17.8, 150, -1.57, 0.9, WH[2]], [21.8, 140, -1.57, 0.8, WH[1]], [18.4, 134, 1.57, 0.7, WH[6]]], 0.42); return (t, e) => f(t, e, [2]); });
const APX = 150;
dress('athens', (w, K, h) => { K.scat(w.scene, rng(5), K.grassGeo, 2200, [-50, 50, 20, 66], h, [0.4, 0.9], [0.18, 0.36, 0.42], null, { shadow: false }); const f = folk(w, K, h, [[22, -16, 2.4, 0.4, WH[0]], [25, -13, 2.6, 0.4, WH[2]], [19, -22, 0, 0, WH[4]], [20.6, -22.4, 3.0, 0, WH[1]], [14, -18, 2.0, 0.3, WH[5]]]);
  // the Assembly on the Pnyx: citizens voting by show of hands (cam 4, 5)
  const g = new THREE.Group(), sc = w.scene, st = std('#d8ccb4'); const L = []; for (let j = 0; j < 9; j++) for (let k = 0; k < 9 + j; k++) { const a = -0.95 + 1.9 * (k + 0.5) / (9 + j) + (h01(k + j * 7) - 0.5) * 0.04, R1 = 6.5 + j * 1.35; L.push([APX + Math.sin(a) * R1, Math.cos(a) * R1, Math.atan2(Math.cos(a), -Math.sin(a)) + 3.1416, (k * 3 + j * 5) % 5, h01(k * 5 + j) * 6.28]); } const up = (m) => ({ pose: (a, f) => a.userData.set({ look: Math.sin(f) * 0.12, arm: [[0.15, 0.06, 0.3], m ? [2.75 + Math.sin(f) * 0.12, 0.06, 0.25] : [0.5 + Math.sin(f) * 0.1, 0.05, 1.0]] }) }); const vz = (x, z) => 0.16 * Math.max(0, Math.hypot(x - APX, z) - 6) + 30; const cr = K.crowdB(sc, ['#f0e8d8', '#d8c8a8', '#a8b4c0', '#c8906a', '#e8dcc4'].map((c, k) => K.civ(c, k, up(k !== 3))), L, vz, { w: 2.4 });
  const fl = new THREE.Mesh(new THREE.RingGeometry(0.01, 40, 60, 24).rotateX(-1.5708), std('#b8a888')); { const p = fl.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, vz(p.getX(i) + APX, p.getZ(i)) - 0.02); fl.geometry.computeVertexNormals(); } fl.position.set(APX, 0, 0); fl.receiveShadow = true; g.add(fl); box(g, 5, 1.0, 3, APX, 30.5, -1.2, st); box(g, 2.2, 0.5, 0.6, APX, 30.25, 0.6, st); shadeAll(g); sc.add(g); const sp = folk(w, K, () => 31, [[APX, -0.7, -1.57, 0, '#f4ecdc']]);
  return (t, e) => { const c = e.cam ?? 0, on = c === 4 || c === 5; f(t, e, [2]); sp(t, e, [4, 5]); cr.put(t, on); g.visible = on; const s = w.sun || sc.children.find((o) => o.isDirectionalLight); if (s) { if (!s.userData.p) s.userData.p = s.position.clone(); s.position.copy(s.userData.p); s.target.position.set(0, 0, 0); if (on) { s.position.set(APX - 60, 100, -70); s.target.position.set(APX, 30, 4); } s.target.updateMatrixWorld(); } }; });
if (0) dress('persepolis', (w, K, h) => { const f = folk(w, K, h, [[-2.4, 8, 1.57, 0.6, '#a83a5a'], [-0.6, 6, 1.57, 0.6, '#d8a83a'], [1.4, 9, 1.57, 0.55, '#3a5a9a'], [3.4, 4, -1.57, 0.5, '#e8dcc4'], [-4.6, 3, 1.57, 0.6, '#5a8a5a'], [2.6, 0, 1.57, 0.6, '#c86a3a']]); return (t, e) => f(t, e, [0]); });
dress('india', (w, K, h) => { K.scat(w.scene, rng(5), K.grassGeo, 2400, [-26, 26, -40, 18], h, [0.3, 0.7], [0.24, 0.48, 0.32], null, { shadow: false }); const f = folk(w, K, h, [[-3.2, -3, -0.9, 0, '#e8842c'], [3.0, -4.4, 3.6, 0, '#f0e4cc'], [-1.4, 3, 1.4, 0.45, '#c8482c'], [2.4, 1.2, 1.7, 0.45, '#e0a03a'], [5.4, -6, 3.2, 0.3, '#d8c8a4']]); return (t, e) => f(t, e, [0, 1]); });
MAKERS.judea = function judea() { // hill village: stone houses, olives, a path, a well
  const W = place({ seed: 711, sun: [-0.6, 0.32, 0.5], sky: ['#3f86cc', '#ffe0b0', '#a89468'], sunCol: '#ffd494', fog: ['#f0dfbc', 0.0042], sunPower: 3.0, span: 44, hemi: ['#d8e6ff', '#a89060', 0.82] }); const { r, nz, scene, cam } = W;
  const px = (z) => Math.sin(z * 0.05) * 3; const hfn = (x, z) => { const h = 13 * Math.exp(-((x + 4) ** 2 / 900 + (z + 46) ** 2 / 700)) + nz(x * 0.02, z * 0.02, 4) * 5 - 2; return h; }; terrain(scene, 700, 260, hfn, (x, z) => { const v = nz(x * 0.1, z * 0.1) * 0.13; return Math.abs(x - px(z)) < 1.7 && z > -30 ? [0.76 + v, 0.65 + v, 0.46] : [0.6 + v, 0.54 + v, 0.33]; }); mountains(scene, r, nz, '#b0a088', 360, 28, 60);
  houses(scene, r, 90, [-36, 30, -72, -22], hfn, { tall: 2.4, cols: ['#e4d4b0', '#d8c49c', '#ecdfc2', '#ccb68c'], rot: 0.1, skip: (x, z) => Math.abs(x - px(z)) < 3.2 }); trees(scene, r, 90, [-60, 60, -80, 14], hfn, 'olive', (x, z) => Math.abs(x - px(z)) < 4 || (Math.abs(x) < 30 && z < -22 && z > -70)); KIT.scat(scene, rng(5), KIT.grassGeo, 3600, [-40, 40, -26, 20], hfn, [0.2, 0.55], [0.15, 0.4, 0.42], (x, z) => Math.abs(x - px(z)) < 1.9, { shadow: false }); KIT.rocks(scene, rng(6), 120, [-40, 40, -30, 16], hfn, [0.15, 0.7], [0.1, 0.16, 0.6], (x, z) => Math.abs(x - px(z)) < 2.2);
  const w = { scene, cam }; const col = ['#e8dcc4', '#a8643c', '#5a7090', '#c8a868', '#8a4a3a', '#d8c8a8', '#6a7a54']; const f = folk(w, KIT, hfn, [[0.2, 6, 1.6, 0.35, col[0]], [1.2, 3, 1.5, 0.35, col[2]], [-0.8, -1, -1.6, 0.35, col[1]], [0.4, -6, -1.6, 0.3, col[3]], [-0.6, -11, 1.5, 0.35, col[4]]]);
  const HX = 24, HZ = 0, L = []; for (let j = 0; j < 4; j++) for (let k = 0; k < 6 + j; k++) { const a = -0.9 + 1.8 * (k + 0.5) / (6 + j) + (h01(k + j * 5) - 0.5) * 0.1, R1 = 3.4 + j * 1.15; const x = HX + Math.sin(a) * R1, z = HZ + Math.cos(a) * R1; L.push([x, z, Math.atan2(Math.cos(a), -Math.sin(a)) + 3.1416, (k * 2 + j * 3) % 7, h01(k + j) * 6]); } const sit = { pose: (a, q) => a.userData.set({ y: 0.17, foot: 0.6, leg: [[1.75, 2.1, 0.22], [1.6, 1.95, 0.22]], lean: 0.08, look: Math.sin(q) * 0.12, arm: [[0.7, 0.04, 1.2], [0.7, 0.04, 1.2]] }) }; const cr = KIT.crowdB(scene, col.map((c, k) => KIT.civ(c, k, sit)), L, hfn, { w: 0.8 }); const sp = folk(w, KIT, hfn, [[HX, HZ - 0.6, -1.57, 0, '#ece2cc']]);
  const Y = (x, z) => hfn(x, z), mt = dust(r, 400, [40, 10, 40, 12], 'rgba(255,238,200,1)', 0.06); scene.add(mt); const shots = [{ p: [1.8, Y(1.8, 14) + 2.0, 14], l: [-1.0, Y(0, 0) + 2.6, -14], d: [-0.05, 0.01, -0.25] }, { p: [20, 24, 14], l: [-3, 8, -44], d: [-0.5, 0, -0.4] }, { p: [HX - 4.2, Y(HX - 4, -4) + 2.2, HZ - 4.4], l: [HX + 0.9, Y(HX, 4) + 0.7, HZ + 2.4], d: [0.07, 0.01, 0.03] }];
  const sp0 = W.sun.position.clone(); return { scene, cam, ticks: [mt.userData.tick], move(t, e) { const c = e.cam ?? 0; f(t, e, [0, 1]); sp(t, e, [2]); cr.put(t, c === 2); W.sun.position.copy(sp0); W.sun.position.z -= 20; W.sun.target.position.set(0, 0, -20); if (c === 2) { W.sun.position.x += HX; W.sun.target.position.set(HX, 0, 0); } W.sun.target.updateMatrixWorld(); shoot(cam, shots, t, e); } };
};
dress('china', (w, K, h) => { K.scat(w.scene, rng(5), K.grassGeo, 2600, [-60, 80, -40, 60], h, [0.3, 0.7], [0.24, 0.44, 0.3], null, { shadow: false }); });


// world-space grain: colour mottling and small bumps so stone, sand and wood stop looking like plastic
function roughen(scene) {
  const X = scene.userData.wx;
  scene.traverse((o) => { const m = o.material; if (!o.isMesh || !m || !m.isMeshStandardMaterial || m.userData.rough) return; m.userData.rough = 1; if (m.envMap || m.metalness > 0.3 && m.roughness < 0.2) return;
    let mv = false; for (let q = o; q; q = q.parent) if (q.userData.mv) mv = true;
    const lf = !!m.userData.leaf; let hd = false, sf = false; for (let q = o; q; q = q.parent) { if (q.userData.hide) hd = true; if (q.userData.soft) sf = true; } const gd = !!o.userData.ground, far = !!o.userData.far, wn = o.geometry.userData.wind || 0;
    m.envMapIntensity = m.metalness > 0.5 ? 1.3 : 0.6; const amt = (m.metalness > 0.5 ? 0.25 : sf ? 0.3 : 1) * (scene.userData.grain ?? 1); const sc = mv ? 3.2 : 1.0;
    m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, X);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; varying vec3 vFw; uniform float uTm, uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
        ${wn ? `{ vec2 ip = vec2(0.0);\n#ifdef USE_INSTANCING\n ip = instanceMatrix[3].xz;\n#endif\n float gu = sin(uTm * 0.9 + ip.x * 0.07 + ip.y * 0.05) * 0.5 + 0.7; float fl = sin(uTm * 5.3 + ip.x * 1.7 + position.x * 7.0 + position.y * 3.0) * 0.18; float wy = max(0.0, position.y); wy *= wy; transformed.x += ${wn.toFixed(3)} * uWind * wy * (gu * sin(uTm * 1.9 + ip.x * 0.35 + ip.y * 0.21) + gu * 0.45 + fl); transformed.z += ${(wn * 0.6).toFixed(3)} * uWind * wy * (cos(uTm * 1.6 + ip.y * 0.4) * 0.6 + fl); }` : ''}
        { vec4 fw = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n fw = instanceMatrix * fw;\n#endif\n vFw = (modelMatrix * fw).xyz;
        vec4 wp = vec4(position, 1.0);
        ${mv ? '' : '#ifdef USE_INSTANCING\n wp = instanceMatrix * wp;\n#endif\n wp = modelMatrix * wp;'} vWp = wp.xyz * ${sc.toFixed(1)}; }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', gd ? `#include <common>\n varying vec3 vFw; uniform vec3 uSd, uSc; ` + groundGLSL.pars : `#include <common>
        varying vec3 vWp; varying vec3 vFw; uniform vec3 uSd, uSc; uniform vec4 uWx; float gH;
#ifdef FLAT_SHADED
 #define vNg() normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition)))
#else
 #define vNg() normalize(vNormal)
#endif
        ${hd ? 'float hc(vec3 p, float s){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7)) + s) * 43758.5453); } float cell(vec3 x){ vec3 i = floor(x), f = fract(x); float a = 9.0, b = 9.0; for (int k = -1; k <= 1; k++) for (int j = -1; j <= 1; j++) for (int l = -1; l <= 1; l++) { vec3 g = vec3(float(l), float(j), float(k)); vec3 q = g + 0.15 + 0.7 * vec3(hc(i + g, 0.0), hc(i + g, 1.7), hc(i + g, 4.1)) - f; float d = dot(q, q); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }' : ''}
        float h31(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(mix(mix(h31(i), h31(i+vec3(1,0,0)), f.x), mix(h31(i+vec3(0,1,0)), h31(i+vec3(1,1,0)), f.x), f.y), mix(mix(h31(i+vec3(0,0,1)), h31(i+vec3(1,0,1)), f.x), mix(h31(i+vec3(0,1,1)), h31(i+vec3(1,1,1)), f.x), f.y), f.z); }`)
        .replace('#include <color_fragment>', gd ? '#include <color_fragment>\n' + groundGLSL.col : `#include <color_fragment>
        { float far = 1.0 / (1.0 + max(0.0, length(vViewPosition) - 12.0) * 0.035); float a = n3(vWp * 0.45), b = n3(vWp * 2.1 + 5.0), c = n3(vWp * 8.5 + 9.0);
          gH = (b * 0.55 + c * 0.45 * far) * far; ${hd ? 'float cl = cell(vWp * 9.0); float ck = smoothstep(0.02, 0.22, cl); gH += ck * 0.55 * far; diffuseColor.rgb *= mix(1.0, 0.8 + 0.24 * ck, far);' : ''} diffuseColor.rgb *= 1.0 + ${amt.toFixed(2)} * ((a - 0.5) * 0.34 + (b - 0.5) * 0.34 * (0.4 + 0.6 * far) + (c - 0.5) * 0.3 * far); ${far ? '' : `diffuseColor.rgb *= 1.0 - 0.28 * uWx.x; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.95), uWx.y * smoothstep(0.45, 0.8, inverseTransformDirection(vNg(), viewMatrix).y + (b - 0.5) * 0.5));`} }`)
        .replace('#include <roughnessmap_fragment>', gd ? 'float roughnessFactor = mix(roughness, mix(0.72, 0.34, uWx.x), gWet * 0.85);' : '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.42), uWx.x);')
        .replace('#include <normal_fragment_maps>', lf ? `normal = normalize(vNormal);` : `#include <normal_fragment_maps>
        { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); float k = ${((gd ? 0.11 : 0.1) * amt / sc).toFixed(3)}; vec3 gr = sign(dt) * (dFdx(gH) * k * r1 + dFdy(gH) * k * r2); normal = normalize(abs(dt) * normal - gr); }`)
        .replace('#include <opaque_fragment>', lf ? `{ vec3 vd2 = normalize(vFw - cameraPosition); float bl = pow(max(dot(vd2, normalize(uSd)), 0.0), 3.0); outgoingLight -= reflectedLight.directSpecular * 0.9 + reflectedLight.indirectSpecular * 0.85; outgoingLight += diffuseColor.rgb * uSc * (0.05 + 0.26 * bl) * (1.0 - 0.7 * uWx.x); }\n#include <opaque_fragment>` : '#include <opaque_fragment>').replace('#include <fog_fragment>', `
        #ifdef USE_FOG
        { vec3 vd = normalize(vFw - cameraPosition); float sg = pow(max(dot(vd, normalize(uSd)), 0.0), 5.0); vec3 fc = fogColor * (1.0 + 0.12 * sg) + uSc * sg * 0.16;
          ${far ? 'float ff = clamp(0.2 + 0.62 * exp(-max(0.0, vFw.y) / 15.0) + min(0.3, (length(vFw.xz) - 300.0) * 0.0006), 0.0, 0.97); ff = mix(ff, 1.0, smoothstep(0.006, 0.013, fogDensity));' : 'float ff = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth); float lowm = exp(-max(0.0, vFw.y + 1.0) * 0.16) * (1.0 - exp(-vFogDepth * fogDensity * 0.9)); ff = clamp(ff + lowm * 0.3 * (1.0 - ff), 0.0, 1.0);'}
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, ff); }
        #endif`);
    }; m.customProgramCacheKey = () => 'rough' + amt + (mv ? 'm' : 's') + (gd ? 'g' : '') + (far ? 'f' : '') + (lf ? 'l' : '') + (hd ? 'h' : '') + wn; m.needsUpdate = true; });
}
function person(robe, turban = '#f0e6cc', o = {}) { return FM.person(...arguments); // robed walker: swinging arms, moving feet under the hem
  const g = new THREE.Group(), m = std(robe, { roughness: 0.95 }), sk = std(o.skin || '#a87450'); g.userData.mv = 1;
  const bd = new THREE.Mesh(new THREE.LatheGeometry([[0.4, 0.12], [0.34, 0.5], [0.24, 0.95], [0.27, 1.25], [0.22, 1.45], [0.09, 1.52]].map(([a, b]) => new THREE.Vector2(a, b)), 18), m); g.add(bd);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.035, 8, 20), std(o.belt || '#8a3a24')); belt.rotation.x = Math.PI / 2; belt.position.y = 0.98; g.add(belt);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), sk); hd.scale.y = 1.2; hd.position.y = 1.7; g.add(hd);
  if (turban) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.065, 8, 18), std(turban)); t.rotation.x = Math.PI / 2; t.position.y = 1.8; g.add(t); const c = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), std(turban)); c.position.y = 1.83; g.add(c); } else { const hr = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12, 0, 6.3, 0, 1.7), std('#1c1410')); hr.position.set(-0.02, 1.73, 0); g.add(hr); }
  const limbs = []; [-1, 1].forEach((sd) => { const a = new THREE.Group(); a.position.set(0, 1.4, sd * 0.25); const u = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 0.62, 10), m); u.position.y = -0.3; a.add(u); const h = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), sk); h.position.y = -0.64; a.add(h); g.add(a); const f = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), std('#4a2e1a')); f.scale.set(1.5, 0.6, 0.8); f.position.set(0, 0.07, sd * 0.13); g.add(f); limbs.push([a, f, sd]); });
  g.userData.walk = (t) => limbs.forEach(([a, f, sd]) => { const q = Math.sin(t * 5 + (sd > 0 ? Math.PI : 0)); a.rotation.z = q * 0.4; f.position.x = -q * 0.22; f.position.y = 0.07 + Math.max(0, Math.cos(t * 5 + (sd > 0 ? 0 : Math.PI))) * 0.07; });
  return shadeAll(g);
}
function crowd(scene, r, n, robes, area, hfn, o = {}) { return FM.crowd(...arguments); // people strolling back and forth
  const ps = []; for (let k = 0; k < n; k++) { const p = person(robes[k % robes.length], o.turban === false ? null : ['#f0e6cc', '#d8c8a0', '#c8d4d8'][k % 3], o); const a = r() * 6.283; p.userData.w = [area[0] + r() * (area[1] - area[0]), area[2] + r() * (area[3] - area[2]), a, 0.8 + r() * 0.5, r() * 9]; p.scale.setScalar(0.92 + r() * 0.16); scene.add(p); ps.push(p); if (o.keep) o.keep.push(p); }
  return (t) => ps.forEach((p) => { const [x, z, a, v, ph] = p.userData.w; const X = x + Math.cos(a) * v * t, Z = z - Math.sin(a) * v * t; p.position.set(X, hfn(X, Z), Z); p.rotation.y = a; p.userData.walk(t * v + ph); });
}

MAKERS.zoo = () => { const W = place({ seed: 5, sun: [-0.6, 0.4, 0.6], sky: ['#3f84cc', '#ffdcac', '#9a9460'], sunCol: '#ffe0b0', fog: ['#eeddb4', 0.003], sunPower: 3, span: 30, hemi: ['#d8e6ff', '#98885a', 0.85] }); const { scene, cam } = W, hfn = () => 0; terrain(scene, 300, 60, hfn, () => [0.45, 0.45, 0.2]); const A = [[elephant(), 0, 6.5, 2.6], [horse('#7a4a28', { robe: '#2a5aa0', hat: '#c0c4c8', helm: 1, lance: 1, flag: '#a83a2c' }), 20, 3.6, 1.7], [camel(), 40, 5.5, 2.3], [giraffe(), 60, 9, 4.4], [person('#a83a2c'), 80, 1.5, 1.2], [horse('#c8a070'), 100, 3.2, 1.4], [person('#2f6a8a', null, { skin: '#d4a484' }), 120, 0.7, 1.6]]; A.forEach(([o, x]) => { o.position.x = x; scene.add(o); }); trees(scene, rng(4), 20, [-60, 180, -60, -20], hfn, 'x'); return { scene, cam, ticks: [], move(t, e) { const [o, x, d, y] = A[e.cam]; if (o.userData.walk) o.userData.walk(t); if (o.userData.run) o.userData.run(t, e.g ?? 0); if (o.userData.tick) o.userData.tick(t); const a = e.a ?? 0.6; cam.position.set(x + Math.sin(a) * d * 1.5, y * 1.15, Math.cos(a) * d * 1.5); cam.lookAt(x, y, 0); } }; };

// edge smoothing as one light pass over the finished picture (FXAA-style), much cheaper than multisampling
let _fx = null;
function smooth(R) {
  if (!_fx) { const tx = new THREE.FramebufferTexture(RW, RH); tx.minFilter = tx.magFilter = THREE.LinearFilter; const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { T: { value: tx }, px: { value: new THREE.Vector2(1 / RW, 1 / RH) } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `varying vec2 v; uniform sampler2D T; uniform vec2 px; float L(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
    void main(){ vec3 m = texture2D(T, v).rgb; float a = L(m), nw = L(texture2D(T, v + px * vec2(-1.0, 1.0)).rgb), ne = L(texture2D(T, v + px).rgb), sw = L(texture2D(T, v - px).rgb), se = L(texture2D(T, v + px * vec2(1.0, -1.0)).rgb); float lo = min(a, min(min(nw, ne), min(sw, se))), hi = max(a, max(max(nw, ne), max(sw, se)));
      if (hi - lo < max(0.03, hi * 0.09)) { gl_FragColor = vec4(m, 1.0); return; }
      vec2 d = vec2((nw + ne) - (sw + se), (nw + sw) - (ne + se)); float r = max((nw + ne + sw + se) * 0.03125, 0.0078), k = 1.0 / (min(abs(d.x), abs(d.y)) + r); d = clamp(d * k, -8.0, 8.0) * px;
      vec3 A = 0.5 * (texture2D(T, v + d * (1.0 / 3.0 - 0.5)).rgb + texture2D(T, v + d * (2.0 / 3.0 - 0.5)).rgb), B = A * 0.5 + 0.25 * (texture2D(T, v - d * 0.5).rgb + texture2D(T, v + d * 0.5).rgb); float b = L(B); gl_FragColor = vec4(b < lo || b > hi ? A : B, 1.0); }` }); const sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.add(q); _fx = { tx, sc, cam: new THREE.Camera() }; }
  R.copyFramebufferToTexture(new THREE.Vector2(0, 0), _fx.tx); const c = R.autoClear, i = R.info.autoReset; R.autoClear = false; R.render(_fx.sc, _fx.cam); R.autoClear = c;
}
Object.assign(MAKERS, late({ K: KIT, FM, rng, noiseTex, spriteTex, dust, std, terrain, mountains, water, envFromSky, shoot, place, box, shadeAll, houses, trees, dome, carrack, crenels, gable, vnoise, h01, RW, RH }));
Object.assign(MAKERS, modern({ K: KIT, FM, rng, noiseTex, spriteTex, dust, std, terrain, mountains, water, envFromSky, shoot, place, box, shadeAll, houses, trees, dome, carrack, crenels, gable, vnoise, h01, RW, RH }));
// draw plants nearest first (hidden leaves behind them are then skipped cheaply) and leave out those far outside the view
const _cd = new THREE.Vector3();
function tidy(w) {
  const c = w.cam; if (!c) return; c.updateMatrixWorld(); c.getWorldDirection(_cd); const p = c.position, L = w.tidy ||= (() => { const q = []; w.scene.traverse((o) => { if (o.userData.ground) o.renderOrder = 5; if (o.isInstancedMesh && o.userData.sort && o.count > 6) { const n = o.count; o.geometry.computeBoundingSphere(); const b = o.geometry.boundingSphere; o.frustumCulled = false; q.push({ o, n, M: Float32Array.from(o.instanceMatrix.array.subarray(0, n * 16)), C: o.instanceColor ? Float32Array.from(o.instanceColor.array.subarray(0, n * 3)) : null, R: b.radius + b.center.length() }); } }); return q; })();
  const l = w.tidyAt; if (l && Math.hypot(l[0] - p.x, l[1] - p.y, l[2] - p.z) < 1 && l[3] * _cd.x + l[4] * _cd.y + l[5] * _cd.z > 0.9994) return; w.tidyAt = [p.x, p.y, p.z, _cd.x, _cd.y, _cd.z];
  const hf = Math.atan(Math.tan(c.fov * Math.PI / 360) * Math.hypot(1, c.aspect)) + 0.06, ch = Math.cos(hf), sh = Math.sin(hf);
  L.forEach(({ o, n, M, C, R }) => { const K = []; for (let i = 0; i < n; i++) { const k = i * 16, x = M[k + 12] - p.x, y = M[k + 13] - p.y, z = M[k + 14] - p.z, d = Math.hypot(x, y, z), r = R * Math.max(Math.hypot(M[k], M[k + 1], M[k + 2]), Math.hypot(M[k + 4], M[k + 5], M[k + 6])); if (r < 7 && d < r * 1.5 + 0.8) continue; const a = x * _cd.x + y * _cd.y + z * _cd.z, s2 = Math.sqrt(Math.max(0, d * d - a * a)); if (d > 70 + r && s2 * ch - a * sh > r + 4) continue; if (d > 1 + r && a < -r - 45) continue; K.push([d - r * 0.3, i]); } K.sort((a, b) => a[0] - b[0]);
    const A = o.instanceMatrix.array, B = C && o.instanceColor.array; K.forEach(([, i], j) => { A.set(M.subarray(i * 16, i * 16 + 16), j * 16); if (B) B.set(C.subarray(i * 3, i * 3 + 3), j * 3); }); o.count = K.length; o.instanceMatrix.needsUpdate = true; if (B) o.instanceColor.needsUpdate = true; });
}

export function drawWorld(ctx, name, t, e = {}) {
  const w = worlds[name] || (worlds[name] = MAKERS[name]());
  if (!w.ready) { w.ready = 1; let sky = null; w.scene.traverse((o) => { if (o.material && o.material.uniforms && o.material.uniforms.cl) sky = o; }); w.sky = sky;
    if (sky) { w.scene.environment = envFromSky(sky); w.scene.traverse((o) => { if (o.isHemisphereLight) o.intensity *= 0.9; }); } { const X = w.scene.userData.wx = wxUniforms(), W2 = []; X.uSd = { value: sky ? sky.material.uniforms.sd.value : new THREE.Vector3(0, 1, 0) }; X.uSc = { value: sky ? sky.material.uniforms.sc.value : new THREE.Color('#000') }; w.scene.traverse((o) => { if (o.userData.wake) W2.push(o); }); w.scene.userData.wakes = W2; } roughen(w.scene); }
  if (w.sky) w.sky.material.uniforms.ct.value = t;
  w.ticks.forEach((fn) => fn && fn(t));
  w.move(t, e);
  tidy(w);
  drawNature(renderer(), w, t, e, RW, RH);
  smooth(renderer());
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(R.domElement, 0, 0, 1080, 1920);
}
