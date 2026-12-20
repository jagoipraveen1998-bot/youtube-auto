// Real 3D worlds for The Story of Us, rendered with three.js into an offscreen WebGL canvas
// and drawn into the 2D frame as one painter ("w3d"), so captions, HUD, grade and dissolves still apply.
import * as THREE from './lib/three.module.js';

const RW = 810, RH = 1440;
let R = null;
const worlds = {};

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function renderer() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = RW; cv.height = RH;
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(RW, RH, false);
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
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

function skyDome(top, mid, low, sunDir, sunCol, sunSize = 0.9994) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, low: { value: new THREE.Color(low) }, sd: { value: sunDir.clone().normalize() }, sc: { value: new THREE.Color(sunCol) }, ss: { value: sunSize } },
    vertexShader: 'varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top, mid, low, sc, sd; uniform float ss; varying vec3 vd;
      void main(){ float h = vd.y; vec3 c = h > 0.0 ? mix(mid, top, pow(clamp(h,0.0,1.0), 0.55)) : mix(mid, low, clamp(-h*4.0,0.0,1.0));
        float d = dot(normalize(vd), sd); c += sc * pow(max(d,0.0), 18.0) * 0.55 + sc * pow(max(d,0.0), 300.0) * 1.2;
        c = mix(c, vec3(1.0,0.98,0.9) * 3.0, smoothstep(ss - 0.0004, ss, d)); gl_FragColor = vec4(c,1.0); }` });
  return new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), m);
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
    const m = new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, opacity: 0.16 + r() * 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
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
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, far: 400 }); sun.shadow.bias = -0.0005; scene.add(sun);
  // ground
  const gg = new THREE.PlaneGeometry(400, 400, 110, 110); gg.rotateX(-Math.PI / 2);
  const gp = gg.attributes.position; const gcol = new Float32Array(gp.count * 3);
  const hgt = (x, z) => nz(x * 0.02 + 10, z * 0.02 + 10) * 9 - 4 + nz(x * 0.15, z * 0.15, 2) * 0.8;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), y = hgt(x, z); gp.setY(i, y); const k = nz(x * 0.08, z * 0.08); gcol.set([0.16 + k * 0.12, 0.24 + k * 0.18, 0.08 + k * 0.05], i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(gcol, 3)); gg.computeVertexNormals();
  const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })); ground.receiveShadow = true; scene.add(ground);
  // river ribbon
  const rv = new THREE.Mesh(new THREE.PlaneGeometry(14, 400, 1, 1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#6aa0b8', roughness: 0.08, metalness: 0.6, transparent: true, opacity: 0.85 }));
  rv.position.set(9, -3.2, -100); rv.rotation.y = 0.12; scene.add(rv);
  // trees: trunk + clustered canopy blobs (instanced)
  const N = 300, trunkG = new THREE.CylinderGeometry(0.35, 0.6, 1, 7), leafG = new THREE.SphereGeometry(1, 16, 11);
  { const lp = leafG.attributes.position; for (let i = 0; i < lp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(lp, i); v.multiplyScalar(1 + (nz(v.x * 3 + 5, v.y * 3 + v.z * 2, 3) - 0.5) * 0.55); lp.setXYZ(i, v.x, v.y, v.z); } leafG.computeVertexNormals(); }
  const trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshStandardMaterial({ color: '#5a4030', roughness: 1 }), N);
  const leaves = new THREE.InstancedMesh(leafG, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.75 }), N * 5);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), C = new THREE.Color();
  let li = 0, ti = 0;
  for (let k = 0; k < N * 3 && ti < N; k++) {
    const x = (r() - 0.5) * 220, z = -r() * 260 + 20; if (Math.abs(x - 9 - (z + 100) * 0.12) < 10) continue; if (Math.abs(x) < 8) continue;
    const y = hgt(x, z), h = 9 + r() * 16;
    M.compose(P.set(x, y + h / 2, z), q.identity(), S.set(1 + h * 0.03, h, 1 + h * 0.03)); trunks.setMatrixAt(ti++, M);
    for (let j = 0; j < 5; j++) { const s = 2.5 + r() * 3.5 + h * 0.12;
      M.compose(P.set(x + (r() - 0.5) * 5, y + h + (r() - 0.3) * 3, z + (r() - 0.5) * 5), q.setFromEuler(new THREE.Euler(r() * 3, r() * 3, 0)), S.set(s, s * 0.75, s)); leaves.setMatrixAt(li, M);
      leaves.setColorAt(li++, C.setHSL(0.24 + r() * 0.08, 0.55 + r() * 0.2, 0.18 + r() * 0.14)); }
  }
  trunks.count = ti; leaves.count = li; trunks.castShadow = leaves.castShadow = true; trunks.receiveShadow = leaves.receiveShadow = true; scene.add(trunks, leaves);
  // ferns and tall grass close to camera
  const fernG = (() => { const b = new THREE.SphereGeometry(1, 12, 8); const bp = b.attributes.position; for (let i = 0; i < bp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(bp, i); v.multiplyScalar(1 + (nz(v.x * 4 + 9, v.y * 4 + v.z * 3, 3) - 0.5) * 0.7); bp.setXYZ(i, v.x * 1.2, v.y * 0.6, v.z * 1.2); } b.computeVertexNormals(); return b; })(); const ferns = new THREE.InstancedMesh(fernG, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, side: THREE.DoubleSide }), 900);
  for (let k = 0; k < 900; k++) { let x = (r() - 0.5) * 70; if (Math.abs(x) < 1.5) x += 3; const z = -r() * 90 + 22, y = hgt(x, z), s = 0.6 + r() * 1.3;
    M.compose(P.set(x, y + s, z), q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5)), S.set(s, s, s)); ferns.setMatrixAt(k, M); ferns.setColorAt(k, C.setHSL(0.25 + r() * 0.06, 0.6, 0.16 + r() * 0.12)); }
  ferns.castShadow = true; ferns.receiveShadow = true; scene.add(ferns);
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
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, far: 500 }); sun.shadow.bias = -0.0006;
  scene.add(sun); scene.add(sun.target); return sun;
}
function envFromSky(sky) { const sc = new THREE.Scene(); sc.add(sky.clone()); const pm = new THREE.PMREMGenerator(renderer()); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture; }
function terrain(scene, size, seg, hfn, cfn, rough = 0.95) {
  const gg = new THREE.PlaneGeometry(size, size, seg, seg); gg.rotateX(-Math.PI / 2);
  const gp = gg.attributes.position, col = new Float32Array(gp.count * 3);
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), y = hfn(x, z); gp.setY(i, y); col.set(cfn(x, z, y), i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(col, 3)); gg.computeVertexNormals();
  const m = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough })); m.receiveShadow = true; scene.add(m); return m;
}
function mountains(scene, r, nz, col, rad = 380, n = 26, h = 60) {
  const g = new THREE.ConeGeometry(1, 1, 24, 6); const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pos, i); const k = 1 + (nz(v.x * 3 + 7, v.z * 3 + v.y * 2, 3) - 0.5) * 0.5; pos.setXYZ(i, v.x * k, v.y, v.z * k); } g.computeVertexNormals();
  const im = new THREE.InstancedMesh(g, std(col, { roughness: 1, flatShading: false }), n);
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + r() * 0.2, d = rad + r() * 80, hh = h * (0.5 + r()); _M.compose(_P.set(Math.cos(a) * d, hh / 2 - 8, Math.sin(a) * d), _Q.identity(), _S.set(hh * 1.6 + r() * 40, hh, hh * 1.4 + r() * 40)); im.setMatrixAt(k, _M); }
  scene.add(im); return im;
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
function houses(scene, r, n, area, hfn, opts = {}) {
  const box = new THREE.BoxGeometry(1, 1, 1), im = new THREE.InstancedMesh(box, std('#ffffff', { roughness: 0.95 }), n), C = new THREE.Color();
  const roofG = new THREE.ConeGeometry(0.75, 0.5, 4); roofG.rotateY(Math.PI / 4); const roofs = opts.gable ? new THREE.InstancedMesh(roofG, std('#ffffff', { roughness: 0.9 }), n) : null;
  let k = 0;
  for (let t = 0; t < n * 4 && k < n; t++) { const x = area[0] + r() * (area[1] - area[0]), z = area[2] + r() * (area[3] - area[2]); if (opts.skip && opts.skip(x, z)) continue;
    const w = 3 + r() * 4, d = 3 + r() * 4, h = 2.5 + r() * (opts.tall || 3), y = hfn(x, z);
    _M.compose(_P.set(x, y + h / 2 - 0.3, z), _Q.setFromEuler(_E.set(0, (opts.rot ?? 0) + (r() - 0.5) * 0.3, 0)), _S.set(w, h, d)); im.setMatrixAt(k, _M);
    im.setColorAt(k, C.set(opts.cols[Math.floor(r() * opts.cols.length)]).multiplyScalar(0.85 + r() * 0.25));
    if (roofs) { _M.compose(_P.set(x, y + h + 0.95, z), _Q.setFromEuler(_E.set(0, (opts.rot ?? 0), 0)), _S.set(w * 1.35, 2.2, d * 1.35)); roofs.setMatrixAt(k, _M); roofs.setColorAt(k, C.set('#b5654a').multiplyScalar(0.85 + r() * 0.3)); }
    k++; }
  im.count = k; im.castShadow = im.receiveShadow = true; scene.add(im); if (roofs) { roofs.count = k; roofs.castShadow = true; scene.add(roofs); }
}
function trees(scene, r, n, area, hfn, kind, skip) {
  const leafG = new THREE.SphereGeometry(1, 14, 10), trunkG = new THREE.CylinderGeometry(0.25, 0.45, 1, 7);
  const tr = new THREE.InstancedMesh(trunkG, std(kind === 'palm' ? '#8a6a48' : '#5e4a36', { roughness: 1 }), n), lv = new THREE.InstancedMesh(kind === 'palm' ? new THREE.ConeGeometry(1, 0.9, 11, 2, true) : leafG, std('#ffffff', { roughness: 0.8, side: THREE.DoubleSide }), n * 4), C = new THREE.Color();
  let a = 0, b = 0;
  for (let t = 0; t < n * 4 && a < n; t++) { const x = area[0] + r() * (area[1] - area[0]), z = area[2] + r() * (area[3] - area[2]); if (skip && skip(x, z)) continue; const y = hfn(x, z);
    const h = kind === 'palm' ? 7 + r() * 5 : kind === 'olive' ? 2.5 + r() * 1.5 : 5 + r() * 6;
    _M.compose(_P.set(x, y + h / 2, z), _Q.setFromEuler(_E.set((r() - 0.5) * (kind === 'palm' ? 0.25 : 0.05), 0, (r() - 0.5) * (kind === 'palm' ? 0.25 : 0.05))), _S.set(kind === 'palm' ? 0.8 : 1, h, kind === 'palm' ? 0.8 : 1)); tr.setMatrixAt(a++, _M);
    const nl = kind === 'palm' ? 1 : 3;
    for (let j = 0; j < nl; j++) { const s = kind === 'palm' ? 4.2 : kind === 'olive' ? 1.8 + r() : 2.4 + r() * 2;
      _M.compose(_P.set(x + (kind === 'palm' ? 0 : (r() - 0.5) * 2), y + h + (kind === 'palm' ? 0 : r()), z + (kind === 'palm' ? 0 : (r() - 0.5) * 2)), _Q.setFromEuler(_E.set(kind === 'palm' ? Math.PI : 0, r() * 6, 0)), _S.set(s, kind === 'palm' ? s * 0.5 : s * 0.8, s)); lv.setMatrixAt(b, _M);
      lv.setColorAt(b++, C.setHSL(kind === 'olive' ? 0.2 : 0.26 + r() * 0.05, kind === 'olive' ? 0.25 : 0.5, kind === 'olive' ? 0.32 + r() * 0.08 : 0.2 + r() * 0.1)); } }
  tr.count = a; lv.count = b; tr.castShadow = lv.castShadow = true; scene.add(tr, lv);
}
function water(scene, size, y, col, env) {
  const g = new THREE.PlaneGeometry(size, size, 90, 90); g.rotateX(-Math.PI / 2);
  const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.12, metalness: 0.35, envMap: env, envMapIntensity: 1.2 });
  const w = new THREE.Mesh(g, m); w.position.y = y; w.receiveShadow = true; scene.add(w);
  const base = Float32Array.from(g.attributes.position.array);
  w.userData.tick = (t) => { const a = g.attributes.position.array; for (let i = 0; i < a.length; i += 3) { const x = base[i], z = base[i + 2]; a[i + 1] = Math.sin(x * 0.18 + t * 1.3) * 0.35 + Math.sin(z * 0.23 + t * 1.7 + x * 0.05) * 0.3 + Math.sin((x + z) * 0.6 + t * 2.4) * 0.08; } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); };
  return w;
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
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g;
}
function lionPillar(stone = '#c9b89a') {
  const g = new THREE.Group(), m = std(stone, { roughness: 0.25, metalness: 0.05 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 14, 32), m); shaft.position.y = 7; g.add(shaft);
  const bell = new THREE.Mesh(new THREE.LatheGeometry([0.6, 0.9, 1.15, 1.25, 1.2, 0.9].map((r, i) => new THREE.Vector2(r, i * 0.32)), 32), m); bell.position.y = 14; bell.rotation.x = Math.PI; bell.position.y = 15.6; g.add(bell);
  const ab = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.6, 32), m); ab.position.y = 15.9; g.add(ab);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 6, 24), m);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; const lion = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), m); body.scale.set(0.8, 1.1, 0.9); body.position.y = 0.6; lion.add(body);
    const mane = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), m); mane.position.set(0, 1.35, 0.25); lion.add(mane);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), m); face.position.set(0, 1.35, 0.62); lion.add(face);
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
  const hfn = (x, z) => { const rv = Math.abs(x - 30 - Math.sin(z * 0.02) * 12); return nz(x * 0.015, z * 0.015, 4) * 6 - 2 - (rv < 10 ? (10 - rv) * 0.4 : 0); };
  terrain(scene, 700, 150, hfn, (x, z, y) => (y < -2.5 ? [0.45, 0.4, 0.3] : [0.3 + nz(x * 0.06, z * 0.06) * 0.15, 0.42 + nz(x * 0.05 + 3, z * 0.05) * 0.12, 0.16]));
  const riv = water(scene, 700, -3.2, '#4a7a80', env);
  trees(scene, r, 260, [-160, 160, -200, 60], hfn, 'round', (x, z) => Math.abs(x) < 16 && z > -30 || Math.abs(x - 30 - Math.sin(z * 0.02) * 12) < 12);
  trees(scene, r, 50, [-160, 0, -200, 40], hfn, 'palm', (x, z) => Math.abs(x) < 16);
  const pillar = lionPillar(); pillar.position.set(0, hfn(0, -10), -10); scene.add(pillar);
  // bodhi tree: thick trunk, broad canopy
  const bt = new THREE.Group(); const tm = std('#6a5440', { roughness: 1 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.2, 9, 12), tm); trunk.position.y = 4.5; bt.add(trunk);
  for (let k = 0; k < 14; k++) { const s = 4 + r() * 3; const lf = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), std(new THREE.Color().setHSL(0.27, 0.5, 0.2 + r() * 0.08), { roughness: 0.8 })); lf.scale.set(s, s * 0.7, s); lf.position.set((r() - 0.5) * 16, 10 + r() * 5, (r() - 0.5) * 14); lf.castShadow = true; bt.add(lf); }
  for (let k = 0; k < 6; k++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.6, 8, 6), tm); br.position.set((r() - 0.5) * 6, 9, (r() - 0.5) * 6); br.rotation.set((r() - 0.5) * 1.6, 0, (r() - 0.5) * 1.6); bt.add(br); }
  bt.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); bt.position.set(-26, hfn(-26, -46), -46); scene.add(bt);
  const rays = godRays(W.sunDir.clone().normalize().multiplyScalar(300), '#ffd7a0', 10, r); scene.add(rays);
  const motes = dust(r, 700, [70, 22, 70, 20], 'rgba(255,236,190,1)', 0.24); scene.add(motes);
  const shots = [{ p: [0, 4, 22], l: [0, 13, -10], d: [0, 0.08, -0.45] }, { c: [0, 14, -10], p: [0, 11, 0], orbit: 0.08, a0: 0.2, R: 24 }, { p: [-6, 8, -10], l: [-26, 10, -46], d: [-0.2, 0.03, -0.3] }, { p: [40, 14, 50], l: [20, 0, -60], d: [-0.4, 0, -0.6] }];
  return { scene, cam, ticks: [motes.userData.tick, riv.userData.tick, rays.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
}

const MAKERS = { jungle, stars, sea, forge, persepolis, athens, egypt, india };

export function drawWorld(ctx, name, t, e = {}) {
  const w = worlds[name] || (worlds[name] = MAKERS[name]());
  w.ticks.forEach((fn) => fn && fn(t));
  w.move(t, e);
  renderer().render(w.scene, w.cam);
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(R.domElement, 0, 0, 1080, 1920);
}
