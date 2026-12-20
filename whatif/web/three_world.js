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

const MAKERS = { jungle, stars };

export function drawWorld(ctx, name, t, e = {}) {
  const w = worlds[name] || (worlds[name] = MAKERS[name]());
  w.ticks.forEach((fn) => fn && fn(t));
  w.move(t, e);
  renderer().render(w.scene, w.cam);
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(R.domElement, 0, 0, 1080, 1920);
}
