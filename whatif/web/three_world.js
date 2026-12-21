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

function elephant(col = '#8a8580') {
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
function soldiers(scene, n, pts, col, shield = '#8a2a1a') {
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
  const shots = [{ p: [f.x + 30, f.y + 18, f.z + 60], l: [f.x - 20, f.y, f.z - 10], d: [-0.8, 0.05, -0.3] }, { p: [f.x - 70, f.y + 60, f.z + 90], l: [f.x, f.y - 10, f.z - 30], d: [0.9, 0, -0.4] }, { p: [path[40].x, path[40].y + 36, path[40].z + 64], l: [path[72].x, path[72].y + 4, path[72].z], d: [0.6, 0.02, 0] }];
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
  const sun = new THREE.DirectionalLight('#ffd9a8', 2.6); sun.position.set(30, 60, 30); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, far: 200 }); scene.add(sun);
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
  for (let k = 0; k < 40; k++) { const side = k % 2 ? 7 : -7, z = 80 + Math.floor(k / 2) * 14; const cy = new THREE.Mesh(new THREE.ConeGeometry(1.4, 11, 10), std('#2e4a26')); cy.position.set(20 + side, hfn(20 + side, z) + 5.5, z); cy.castShadow = true; scene.add(cy); }
  const motes = dust(r, 600, [90, 30, 90, 60], 'rgba(255,245,220,1)', 0.28); scene.add(motes);
  const shots = [{ p: [0, 10, 70], l: [0, 6, 0], d: [0, 0.05, -0.7] }, { c: [0, 6, 20], p: [0, 62, 0], orbit: 0.04, a0: 0.5, R: 110 }, { p: [20, 3, 180], l: [20, 4, 60], d: [0, 0, -1.2] }, { p: [-120, 30, 40], l: [-40, 14, -20], d: [0.8, 0, -0.2] }];
  return { scene, cam, ticks: [motes.userData.tick], move(t, e) { shoot(cam, shots, t, e); } };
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
  const shots = [{ p: [9, hfn(0, 30) + 5, 36], l: [0, hfn(0, -20) + 3, -20], d: [-0.1, 0.02, -0.4] }, { p: [-40, hfn(0, 0) + 30, 40], l: [0, hfn(0, -20), -30], d: [0.5, 0, -0.3] }, { p: [11, hfn(0, -20) + 4.5, -18], l: [0, hfn(0, -32) + 3, -32], d: [-0.05, 0, -0.08] }];
  return { scene, cam, ticks: [tick], move(t, e) { els.forEach((el, k) => { el.position.z = -10 - k * 22 + t * 0.6; el.position.y = hfn(0, el.position.z) + Math.abs(Math.sin(t * 2 + k)) * 0.08; }); shoot(cam, shots, t, e); } };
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

const MAKERS = { jungle, stars, sea, forge, persepolis, athens, egypt, india, china, terracotta, rome, alps, scriptorium };

export function drawWorld(ctx, name, t, e = {}) {
  const w = worlds[name] || (worlds[name] = MAKERS[name]());
  w.ticks.forEach((fn) => fn && fn(t));
  w.move(t, e);
  renderer().render(w.scene, w.cam);
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(R.domElement, 0, 0, 1080, 1920);
}
