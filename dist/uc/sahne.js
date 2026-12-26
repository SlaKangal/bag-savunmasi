// Bağ Savunması — 3B görüntü katmanı. Oyun kurallarına dokunmaz: yalnızca S durumunu okuyup çizer.
// Dünya birimi: 1 = bir kare eni. x = mantıksal x / CW, z = satır derinliği (ZS ile uzatılmış), y = yükseklik.
import * as T from './three.module.min.js';

export function init(canvas, C) {
  const { W, H, X0, Y0, CW, CH, ROWS, COLS } = C, ZS = 1.3, touch = matchMedia('(pointer: coarse)').matches;
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(); scene.background = new T.Color('#5f7a4a');
  const cam = new T.PerspectiveCamera(27, W / H, 1, 60);
  cam.position.set(5.72, 11.7, 13.35); cam.lookAt(5.72, 0, 2.62); cam.updateMatrixWorld();

  // ---------- yardımcılar ----------
  let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; }, rr = (a, b) => a + (b - a) * rnd();
  const cl = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const zRow = r => (r + 0.5) * ZS, wx = lx => lx / CW, wz = ly => (ly - Y0) / CH * ZS;
  const PERM = Array.from({ length: 4096 }, rnd);
  const vn = (x, y, p) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), h = (a, b) => PERM[((((a % p) + p) % p) * 57 + (((b % p) + p) % p) * 131) & 4095]; return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v); };
  const fbm = (x, y, p, o) => { let s = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { s += a * vn(x, y, p); n += a; a *= 0.5; x *= 2; y *= 2; p *= 2; } return s / n; };
  const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; };
  const aniso = Math.min(8, R.capabilities.getMaxAnisotropy());
  const tex = (c, srgb, rep) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; } t.anisotropy = aniso; return t; };
  function normalFrom(n, hf, k) { // yükseklik işlevinden döşenebilir normal haritası
    const h = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = hf(x / n, y / n);
    const c = mkCanvas(n), g = c.getContext('2d'), d = g.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = (h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n]) * k, dy = (h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x]) * k, l = 1 / Math.hypot(dx, dy, 1), i = (y * n + x) * 4; d.data[i] = (-dx * l * 0.5 + 0.5) * 255; d.data[i + 1] = (dy * l * 0.5 + 0.5) * 255; d.data[i + 2] = (l * 0.5 + 0.5) * 255; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); return tex(c, false, true);
  }
  function colorFrom(n, f) { const c = mkCanvas(n), g = c.getContext('2d'), d = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = f(x / n, y / n), i = (y * n + x) * 4; d.data[i] = v[0]; d.data[i + 1] = v[1]; d.data[i + 2] = v[2]; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return tex(c, true, true); }
  // Aynı malzemeli parçaları tek ağda birleştirir (az çizim çağrısı); renk köşelere işlenir.
  const M4 = (px, py, pz, rx, ry, rz, s) => new T.Matrix4().compose(new T.Vector3(px || 0, py || 0, pz || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0)), Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s || 1, s || 1, s || 1));
  function merge(parts) {
    const P = [], N = [], U = [], K = []; const col = new T.Color();
    for (const [geo, color, m] of parts) { const q = (geo.index ? geo.toNonIndexed() : geo.clone()); if (m) q.applyMatrix4(m); const p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv; col.set(color || '#ffffff');
      for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); K.push(col.r, col.g, col.b); } }
    const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); o.setAttribute('color', new T.Float32BufferAttribute(K, 3)); return o;
  }
  const box = (a, b, c) => new T.BoxGeometry(a, b, c), cyl = (a, b, h, s, o) => new T.CylinderGeometry(a, b, h, s || 12, 1, !!o), sph = (r, a, b) => new T.SphereGeometry(r, a || 12, b || 9);

  // ---------- dokular ----------
  const soilN = normalFrom(256, (u, v) => { const clod = fbm(u * 10, v * 10, 10, 4); return Math.pow(clod, 1.4) * 1.3 + Math.sin(v * Math.PI * 8) * 0.12 + fbm(u * 40, v * 40, 40, 2) * 0.25; }, 9);
  const woodC = colorFrom(256, (u, v) => { const w = fbm(u * 3 + 0.35 * fbm(u * 4, v * 4, 4, 2), v * 26, 26, 3), f = fbm(u * 5, v * 90, 90, 2), k = 0.55 + 0.55 * w - (f > 0.66 ? 0.16 : 0); return [214 * k, 182 * k, 146 * k]; });
  const woodN = normalFrom(256, (u, v) => fbm(u * 3, v * 40, 40, 3) + 0.5 * fbm(u * 5, v * 90, 90, 2), 3);
  const barkN = normalFrom(256, (u, v) => Math.abs(fbm(u * 14, v * 4, 14, 4) - 0.5) * 2.2, 7);
  const stoneN = normalFrom(256, (u, v) => fbm(u * 6, v * 6, 6, 5) * 1.4, 7);
  function leafTex(kind) { // beş loplu asma yaprağı, damarlı
    const n = 256, c = mkCanvas(n), g = c.getContext('2d'); g.translate(n / 2, n * 0.93); g.scale(n * 0.47, -n * 0.47);
    const outline = [], lobes = [[-2.35, 0.72], [-1.25, 0.95], [0, 1.18], [1.25, 0.95], [2.35, 0.72]];
    for (let i = 0; i <= 220; i++) { const a = -2.9 + 5.8 * i / 220; let rad = 0; for (const [la, lr] of lobes) rad = Math.max(rad, lr * Math.exp(-Math.pow((a - la) / 0.62, 2))); rad = Math.max(rad, 0.42) * (1 + 0.055 * Math.abs(((i * 0.36) % 2) - 1)); outline.push([Math.sin(a) * rad, 0.75 + Math.cos(a) * rad * 0.98]); }
    g.beginPath(); g.moveTo(0, 0.62); outline.forEach(p => g.lineTo(p[0], p[1])); g.closePath(); g.save(); g.clip();
    const pal = kind === 'hasta' ? ['#b9b48a', '#8f8a5c', '#6f6538'] : kind === 'altin' ? ['#ffe9a0', '#ffc53a', '#d98a10'] : ['#92b548', '#668f2e', '#476f20'];
    const gr = g.createRadialGradient(0, 0.75, 0.05, 0, 0.9, 1.3); pal.forEach((p, i) => gr.addColorStop(i / 2, p)); g.fillStyle = gr; g.fillRect(-2, -1, 4, 4);
    for (let i = 0; i < 260; i++) { g.fillStyle = kind === 'hasta' ? `rgba(${rnd() < 0.62 ? '238,240,228' : '92,70,34'},${rr(0.12, 0.5)})` : `rgba(${rnd() < 0.5 ? '255,255,190' : '30,60,10'},${rr(0.02, 0.09)})`; g.beginPath(); g.arc(rr(-1.2, 1.2), rr(-0.4, 2), rr(0.02, kind === 'hasta' ? 0.17 : 0.1), 0, 7); g.fill(); }
    g.lineCap = 'round'; for (const [la, lr] of lobes) { const ex = Math.sin(la) * lr * 0.95, ey = 0.75 + Math.cos(la) * lr * 0.95; g.strokeStyle = kind === 'altin' ? 'rgba(255,250,210,.9)' : 'rgba(222,232,160,.75)'; g.lineWidth = 0.035; g.beginPath(); g.moveTo(0, 0.7); g.lineTo(ex, ey); g.stroke(); g.lineWidth = 0.014; for (let k = 0.3; k < 0.95; k += 0.16) for (const s of [-1, 1]) { const px = ex * k, py = lerp(0.7, ey, k), a = la + s * 0.75, L = 0.32 * (1.1 - k); g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.sin(a) * L, py + Math.cos(a) * L); g.stroke(); } }
    g.restore(); g.strokeStyle = '#8c8a45'; g.lineWidth = 0.04; g.beginPath(); g.moveTo(0, 0.7); g.lineTo(0.02, 0.0); g.stroke();
    return tex(c, true);
  }
  const TL = leafTex('yaprak'), TH = leafTex('hasta'), TA = leafTex('altin');
  const puffT = (() => { const c = mkCanvas(64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return tex(c, true); })();

  // ---------- ışık ----------
  const sun = new T.DirectionalLight('#ffe9c4', 3.4); sun.position.set(1.5, 10, -1.5); sun.target.position.set(6, 0, 3.2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 26 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.025; sun.shadow.radius = 3; scene.add(sun, sun.target);
  const hemi = new T.HemisphereLight('#cfe4ff', '#7a5c38', 1.15); scene.add(hemi);
  { const es = new T.Scene(), m = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=p.y;vec3 c=h>0.?mix(vec3(.95,.93,.85),vec3(.32,.52,.85),pow(h,.55)):mix(vec3(.5,.42,.28),vec3(.2,.16,.1),-h);c+=vec3(9.,7.5,5.)*pow(max(dot(p,normalize(vec3(-.4,.8,-.35))),0.),180.);gl_FragColor=vec4(c,1.);}' })); es.add(m); const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(es, 0.02).texture; scene.environmentIntensity = 0.55; pm.dispose(); }

  // ---------- malzemeler ----------
  const U = { t: { value: 0 }, wind: { value: 1 } };
  const sway = (m, amt) => { m.onBeforeCompile = s => { s.uniforms.uT = U.t; s.uniforms.uW = U.wind; s.vertexShader = 'uniform float uT;uniform float uW;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*1.9+ip.z*2.7)+.5*sin(uT*3.9+ip.x*5.1);transformed.x+=sw*uW*${amt.toFixed(3)}*position.y;transformed.z+=sw*uW*${(amt * 0.5).toFixed(3)}*position.y;\n#endif`); }; return m; };
  const leafMat = sway(new T.MeshStandardMaterial({ map: TL, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.58, emissive: '#3c5a10', emissiveIntensity: 0.16 }), 0.09);
  const sickMat = new T.MeshStandardMaterial({ map: TH, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.95 });
  const goldMat = new T.MeshStandardMaterial({ map: TA, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.32, metalness: 0.45, emissive: '#ffa91e', emissiveIntensity: 0.55 });
  const grassMat = sway(new T.MeshStandardMaterial({ roughness: 0.85, side: T.DoubleSide, vertexColors: true }), 0.16);
  const wood = new T.MeshStandardMaterial({ map: woodC, normalMap: woodN, roughness: 0.82, vertexColors: true });
  const bark = new T.MeshStandardMaterial({ color: '#6d5039', normalMap: barkN, normalScale: new T.Vector2(1.6, 1.6), roughness: 0.95 });
  const stoneM = new T.MeshStandardMaterial({ normalMap: stoneN, roughness: 0.92 });
  const metal = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.85, roughness: 0.36 });
  const matte = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
  const gloss = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.22 });
  const berryM = new T.MeshStandardMaterial({ roughness: 0.4, metalness: 0.02 });

  // ---------- zemin ----------
  const GX0 = -6, GX1 = 18, GZ0 = -7, GZ1 = 11; let groundM;
  { const w = 1536, h = 1152, c = mkCanvas(w, h), g = c.getContext('2d'), d = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const X = lerp(GX0, GX1, x / w), Z = lerp(GZ0, GZ1, y / h), n1 = fbm(X * 1.1 + 20, Z * 1.1 + 20, 4096, 3), n2 = fbm(X * 9 + 90, Z * 9 + 90, 4096, 2);
      const q = Z / ZS, edge = Math.abs(q - Math.round(q)) * ZS, inF = X > 1.86 && X < 11.3 && Z > -0.05 && Z < ROWS * ZS + 0.05, inV = X > -0.15 && X <= 1.86 && Z > 0 && Z < ROWS * ZS;
      let gr = inF || inV ? cl((0.17 + (n1 - 0.5) * 0.26 + (n2 - 0.5) * 0.12 - edge) * 11, 0, 1) : cl((n1 - 0.28) * 7, 0, 1); if (inV) gr *= 0.55;
      const cell = inF ? ((Math.floor(X - 2) + Math.floor(q)) & 1 ? 1.06 : 0.95) : 1, k = (0.66 + 0.5 * n2 + 0.28 * (n1 - 0.5)) * cell;
      const s = inV ? [98, 70, 46] : [146, 106, 70], gg = [92 + 40 * n2, 112 + 42 * n2, 44 + 16 * n2], i = (y * w + x) * 4;
      for (let j = 0; j < 3; j++) d.data[i + j] = lerp(s[j] * k, gg[j] * (0.62 + 0.42 * n1), gr); d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); soilN.repeat.set((GX1 - GX0) / ZS, (GZ1 - GZ0) / ZS); soilN.offset.set(0, -GZ1 / ZS % 1);
    groundM = new T.MeshStandardMaterial({ map: tex(c, true), normalMap: soilN, normalScale: new T.Vector2(1.25, 1.25), roughness: 0.97 });
    const m = new T.Mesh(new T.PlaneGeometry(GX1 - GX0, GZ1 - GZ0), groundM); m.rotation.x = -Math.PI / 2; m.position.set((GX0 + GX1) / 2, 0, (GZ0 + GZ1) / 2); m.receiveShadow = true; scene.add(m); }

  // ---------- örneklenmiş bitki örtüsü ----------
  const O = new T.Object3D(), KC = new T.Color();
  function inst(geo, mat, list, cast, recv) { // list: [matris, renk]
    const m = new T.InstancedMesh(geo, mat, list.length); list.forEach(([mx, c], i) => { m.setMatrixAt(i, mx); if (c) m.setColorAt(i, KC.set(c)); }); m.castShadow = !!cast; m.receiveShadow = recv !== false; m.frustumCulled = false; scene.add(m); return m; }
  const leafGeo = (() => { const q = new T.PlaneGeometry(1, 1, 2, 2); q.translate(0, 0.5, 0); const p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -0.55 * p.getX(i) * p.getX(i) + 0.1 * Math.sin(p.getY(i) * 3)); q.computeVertexNormals(); return q; })();
  const GREENS = ['#ffffff', '#e4f0c8', '#c9deaa', '#f4ecb0', '#aecb8c', '#dfe8b4'];
  const leafAt = (x, y, z, s, up) => { O.position.set(x, y, z); O.rotation.set(rr(-0.9, 0.15) - (up || 0), rr(-0.9, 0.9), rr(0, 6.28)); O.scale.setScalar(s); O.updateMatrix(); return [O.matrix.clone(), GREENS[Math.floor(rnd() * 6)]]; };
  { const tuft = (() => { const P = [], K = [], N = []; for (let b = 0; b < 6; b++) { const a = b * 1.05 + 0.3, lx = Math.cos(a), lz = Math.sin(a), h = 0.75 + (b % 3) * 0.16, w = 0.07, bx = lx * 0.12, bz = lz * 0.12, tx = lx * (0.32 + b * 0.05), tz = lz * 0.35; const A = [bx - lz * w, 0, bz + lx * w], B = [bx + lz * w, 0, bz - lx * w], D = [lerp(bx, tx, 0.45), h * 0.62, lerp(bz, tz, 0.45)], E = [tx, h, tz]; for (const v of [A, B, D, B, E, D]) { P.push(...v); N.push(0, 1, 0.25); const k = 0.42 + 0.58 * v[1]; K.push(0.55 * k, 0.66 * k, 0.24 * k); } } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(K, 3)); return o; })();
    const L = [], add = (x, z, s) => { O.position.set(x, 0, z); O.rotation.set(0, rnd() * 6.28, 0); O.scale.set(s, s * rr(0.7, 1.25), s); O.updateMatrix(); L.push([O.matrix.clone(), ['#ffffff', '#e6e2a0', '#c8dca0', '#fff2b8'][Math.floor(rnd() * 4)]]); };
    for (let r = 0; r <= ROWS; r++) for (let i = 0; i < 230; i++) add(rr(1.95, 11.4), r * ZS + (rnd() + rnd() - 1) * 0.13, rr(0.09, 0.19));
    for (let i = 0; i < 1500; i++) { const x = rr(-4, 15.5), z = rr(-3.2, 9.4); if (x > -0.2 && x < 11.3 && z > -0.1 && z < ROWS * ZS + 0.06) continue; add(x, z, rr(0.12, 0.27)); }
    inst(tuft, grassMat, L, false);
    // taşlar, papatya ve gelincikler
    const st = [], ico = new T.IcosahedronGeometry(1, 1); for (let i = 0; i < 230; i++) { O.position.set(rr(2, 11.3), 0.005, rr(0.1, ROWS * ZS - 0.1)); O.rotation.set(rnd() * 6, rnd() * 6, 0); const s = 0.012 + 0.035 * rnd() * rnd(); O.scale.set(s * 1.4, s * 0.7, s); O.updateMatrix(); st.push([O.matrix.clone(), ['#b7a58c', '#9a8a75', '#cbbba2', '#8d7a62'][i % 4]]); } inst(ico, stoneM, st, true);
    const fl = merge([[cyl(0.004, 0.005, 0.2, 4), '#6f8f3a', M4(0, 0.1, 0)], ...Array.from({ length: 8 }, (_, i) => [sph(0.022, 6, 4), '#fdfbf2', M4(Math.cos(i * 0.785) * 0.03, 0.205, Math.sin(i * 0.785) * 0.03, 0, -i * 0.785, 0, [1.1, 0.25, 0.55])]), [sph(0.015, 6, 5), '#f2b51d', M4(0, 0.21, 0, 0, 0, 0, [1, 0.6, 1])]]);
    const pp = merge([[cyl(0.004, 0.005, 0.22, 4), '#6f8f3a', M4(0, 0.11, 0)], ...Array.from({ length: 4 }, (_, i) => [sph(0.036, 8, 6), '#d8281c', M4(Math.cos(i * 1.57) * 0.02, 0.23, Math.sin(i * 1.57) * 0.02, 0.4, -i * 1.57, 0.5, [1, 0.35, 1])]), [sph(0.012, 6, 5), '#1c1410', M4(0, 0.24, 0)]]);
    const sp = (n, sc) => Array.from({ length: n }, () => { const f = rnd() < 0.5; O.position.set(f ? rr(2, 11.3) : rr(-3, 15), 0, f ? Math.floor(rr(0, 6)) * ZS + rr(-0.06, 0.06) : (rnd() < 0.4 ? rr(-1.2, -0.2) : rr(6.65, 8.2))); O.rotation.set(rr(-0.2, 0.2), rnd() * 6, rr(-0.2, 0.2)); O.scale.setScalar(rr(0.7, 1.2) * sc); O.updateMatrix(); return [O.matrix.clone(), null]; });
    inst(fl, matte, sp(90, 1), false); inst(pp, matte, sp(50, 1), false); }

  // ---------- asmalar ----------
  const leaves = [], stakes = [], vineGeo = [], CLX = [42, 90, 118].map(v => v / CW), berries = []; const berrySlots = [];
  function tube(pts, r0, r1, seg) { const cu = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), q = new T.TubeGeometry(cu, seg || 14, 1, 8), p = q.attributes.position, c = new T.Vector3(); for (let i = 0; i < p.count; i++) { const k = Math.floor(i / 9) / (seg || 14); cu.getPointAt(Math.min(1, k), c); const r = lerp(r0, r1, k) * (1 + 0.16 * Math.sin(i * 2.3)); p.setXYZ(i, c.x + (p.getX(i) - c.x) * r, c.y + (p.getY(i) - c.y) * r, c.z + (p.getZ(i) - c.z) * r); } q.computeVertexNormals(); return q; }
  const post = (x, z, h) => { stakes.push([cyl(0.035, 0.042, h, 9), ['#b79a78', '#a88d6e', '#9c8468'][Math.floor(rnd() * 3)], M4(x, h / 2, z, rr(-0.03, 0.03), rnd() * 6, rr(-0.03, 0.03))]); };
  const wires = [];
  for (let r = 0; r < ROWS; r++) { const z = zRow(r);
    vineGeo.push([tube([[0.86, -0.02, z], [0.82 + rr(-0.05, 0.05), 0.2, z + 0.04], [0.94, 0.42, z - 0.03], [0.88, 0.66, z], [0.88, 0.8, z]], 0.085, 0.05), null], [tube([[0.88, 0.78, z], [0.55, 0.87, z + 0.02], [0.2, 0.84, z]], 0.045, 0.022), null], [tube([[0.88, 0.78, z], [1.2, 0.88, z - 0.02], [1.6, 0.84, z]], 0.045, 0.022), null]);
    post(0.04, z - 0.04, 1.18); post(1.74, z - 0.04, 1.18); for (const y of [0.84, 1.08]) wires.push([cyl(0.0045, 0.0045, 1.72, 4), '#c8c8c4', M4(0.89, y, z - 0.04, 0, 0, Math.PI / 2)]);
    for (let i = 0; i < (touch ? 250 : 330); i++) { const x = rr(0.06, 1.72), y = 0.74 + 0.5 * Math.pow(rnd(), 0.8); leaves.push(leafAt(x, y, z + (rnd() + rnd() - 1) * 0.24, rr(0.13, 0.23))); }
    for (let i = 0; i < 24; i++) leaves.push(leafAt(rr(0.1, 1.65), rr(0.6, 0.76), z - 0.12, rr(0.12, 0.18)));
    CLX.forEach((cx, k) => { for (let i = 0; i < 46; i++) { const f = i / 46, y = 0.7 - f * 0.38, rad = 0.115 * Math.pow(1 - f, 0.55) * (f < 0.1 ? 0.75 : 1), a = i * 2.4; O.position.set(cx + Math.cos(a) * rad, y + rr(-0.012, 0.012), z + 0.14 + Math.sin(a) * rad * 0.85); O.rotation.set(0, 0, 0); O.scale.setScalar(rr(0.034, 0.041)); O.updateMatrix(); berrySlots.push({ r, f, k }); berries.push([O.matrix.clone(), ['#3b1a4e', '#4a2260', '#2f1840', '#54286a', '#43203f'][Math.floor(rnd() * 5)]]); } }); }
  // arka ve ön sıralar: komşu bağ
  for (const [z, n] of [[-1.15, 620], [-2.55, 560]]) { for (let x = -4; x < 16; x += 1.7) { post(x, z, 1.2); vineGeo.push([tube([[x + 0.8, 0, z], [x + 0.75, 0.4, z + 0.03], [x + 0.85, 0.8, z]], 0.06, 0.035, 6), null]); } for (let i = 0; i < n * (touch ? 0.75 : 1); i++) leaves.push(leafAt(rr(-4, 15.8), rr(0.55, 1.28), z + rr(-0.2, 0.2), rr(0.16, 0.27))); }
  // sağdaki çalılık: zararlılar buradan gelir
  for (let i = 0; i < (touch ? 900 : 1200); i++) { const b = Math.floor(rnd() * 9), bz = -0.2 + b * 0.86, a = rnd() * 6.28, e = Math.acos(rr(0, 1)), R0 = 0.62 + 0.12 * Math.sin(b * 2.1); leaves.push(leafAt(12.35 + 0.35 * Math.sin(b * 1.7) + Math.cos(a) * Math.sin(e) * R0, 0.04 + Math.cos(e) * R0 * 1.05, bz + Math.sin(a) * Math.sin(e) * R0, rr(0.13, 0.24), 0.4)); }
  inst(leafGeo, leafMat, leaves, true); const bMesh = inst(sph(1, 10, 8), berryM, berries, true); const bM0 = berries.map(b => b[0]), ZERO = new T.Matrix4().makeScale(0, 0, 0);
  const add = (geo, mat) => { const m = new T.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  add(merge(vineGeo), bark); add(merge(stakes), wood); add(merge(wires), metal);
  // taş duvar
  { const s = [], q = new T.IcosahedronGeometry(1, 2), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const f = v => Math.sign(v) * Math.pow(Math.abs(v), 0.55); p.setXYZ(i, f(p.getX(i)), f(p.getY(i)), f(p.getZ(i))); } q.computeVertexNormals();
    for (let l = 0; l < 2; l++) for (let z = -0.05 + l * 0.11; z < ROWS * ZS + 0.05; ) { const w = rr(0.08, 0.13); O.position.set(1.9 + rr(-0.02, 0.02), 0.055 + l * 0.1, z + w); O.rotation.set(rr(-0.1, 0.1), rr(-0.15, 0.15), rr(-0.1, 0.1)); O.scale.set(rr(0.07, 0.09), 0.058, w); O.updateMatrix(); s.push([O.matrix.clone(), ['#c9bca6', '#b0a28c', '#d6cab4', '#a1937f', '#bdaa90'][Math.floor(rnd() * 5)]]); z += w * 2 + 0.012; } inst(q, stoneM, s, true); }

  // ---------- birimler ----------
  const ladyParts = (s, m) => { const k = q => m ? m.clone().multiply(q) : q, o = [[sph(1, 16, 10), '#c31f16', k(M4(0, 0.35 * s, 0, 0, 0, 0, [s, 0.72 * s, 0.86 * s]))], [sph(1, 12, 8), '#17110f', k(M4(-0.86 * s, 0.3 * s, 0, 0, 0, 0, [0.42 * s, 0.38 * s, 0.5 * s]))], [box(1.9 * s, 0.03 * s, 0.05 * s), '#17110f', k(M4(0.05 * s, 1.06 * s, 0))]];
    for (const [a, b] of [[0.35, 0.42], [0.35, -0.42], [-0.3, 0.45], [-0.3, -0.45], [0.02, 0.68], [0.02, -0.68]]) { const h = Math.sqrt(Math.max(0, 1 - a * a - b * b / 0.74)); o.push([sph(1, 8, 6), '#17110f', k(M4(a * s, (0.35 + 0.7 * h) * s, b * s, 0, 0, 0, [0.17 * s, 0.06 * s, 0.16 * s]))]); } for (const b of [0.24, -0.24]) o.push([sph(1, 6, 5), '#f6f1e2', k(M4(-1.1 * s, 0.45 * s, b * s, 0, 0, 0, [0.08 * s, 0.1 * s, 0.1 * s]))]); return o; };
  const TPL = {};
  { const W1 = '#c79a68', W2 = '#b1854f', W3 = '#d8ae7c', p = [], m = [];
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { p.push([box(0.74, 0.115, 0.03), [W1, W2, W3][i], M4(0, 0.075 + i * 0.135, s * 0.29, rr(-0.03, 0.03))], [box(0.03, 0.115, 0.56), [W3, W1, W2][i], M4(s * 0.36, 0.075 + i * 0.135, 0)]); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) p.push([box(0.055, 0.46, 0.055), W2, M4(a * 0.345, 0.23, b * 0.275)]);
    m.push([sph(1, 18, 10), '#2f2015', M4(0, 0.31, 0, 0, 0, 0, [0.33, 0.13, 0.26])]); for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * 0.92; m.push([i % 3 ? new T.IcosahedronGeometry(1, 0) : box(1.6, 0.5, 1.2), ['#3d2a1a', '#4c3420', '#6b4a28', '#7c8b33', '#c96f22', '#241810', '#8a5a2c'][Math.floor(rnd() * 7)], M4(Math.cos(a) * q * 0.32, 0.31 + 0.125 * Math.sqrt(1 - q * q), Math.sin(a) * q * 0.25, rnd() * 6, rnd() * 6, 0, rr(0.014, 0.034))]); }
    for (const [x, z, h] of [[-0.12, 0.06, 0.17], [0.13, -0.05, 0.21], [0.03, 0.12, 0.13]]) { m.push([cyl(0.007, 0.009, h, 5), '#8fb54a', M4(x, 0.42 + h / 2, z)]); for (const s of [-1, 1]) m.push([sph(1, 8, 6), '#7fae35', M4(x + s * 0.05, 0.43 + h, z, 0, 0, s * 0.45, [0.058, 0.011, 0.03])]); }
    TPL.kompost = [[merge(p), wood], [merge(m), matte]]; }
  { const p = [[box(0.62, 0.035, 0.27), '#b78a58', M4(0, 0.28, 0)], [box(0.035, 0.46, 0.27), '#a87c4b', M4(-0.29, 0.5, 0)], [box(0.035, 0.46, 0.27), '#a87c4b', M4(0.29, 0.5, 0)], [box(0.62, 0.48, 0.02), '#7c5a36', M4(0, 0.5, -0.12)], [box(0.58, 0.022, 0.26), '#c29564', M4(0, 0.5, 0)], [box(0.46, 0.035, 0.36), '#8d3a26', M4(-0.18, 0.83, 0, 0, 0, 0.5)], [box(0.46, 0.035, 0.36), '#a04630', M4(0.18, 0.83, 0, 0, 0, -0.5)], [cyl(0.04, 0.045, 0.3, 10), '#8d6c47', M4(0, 0.13, 0)], [box(0.5, 0.12, 0.03), '#a87c4b', M4(0, 0.74, 0.08)]], m = [];
    for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) { const X = -0.235 + x * 0.094 + (y % 2) * 0.02, Y = 0.335 + y * 0.062; m.push([cyl(0.04, 0.04, 0.22, 9), ['#d8b878', '#c9a25e', '#e2c890'][(x + y) % 3], M4(X, Y, 0.02, Math.PI / 2)], [cyl(0.021, 0.021, 0.006, 8), '#20140a', M4(X, Y, 0.133, Math.PI / 2)]); }
    for (let i = 0; i < 26; i++) m.push([cyl(0.012, 0.012, rr(0.15, 0.24), 5), ['#8a6a3c', '#a88a58', '#6d5230'][i % 3], M4(rr(-0.25, 0.25), rr(0.55, 0.68), rr(0.02, 0.09), Math.PI / 2 + rr(-0.15, 0.15), 0, rr(-0.5, 0.5))]);
    const g1 = []; g1.push(...ladyParts(0.055, M4(0.14, 0.61, 0.15, 1.2, 0.5, 0)), ...ladyParts(0.05, M4(-0.2, 0.9, 0.05, 0.2, 0.8, 0.5)), ...ladyParts(0.05, M4(0.24, 0.83, 0.09, 0.2, 2.2, -0.5)));
    TPL.ladybug = [[merge(p), wood], [merge(m), matte], [merge(g1), gloss]]; }
  { const s = [], w = [[cyl(0.022, 0.026, 0.62, 8), '#a88a62', M4(0, 0.31, -0.02)]], L = 0.5, sheet = (rz, x, y, c) => s.push([box(0.4, 0.012, L), c, M4(x, y, 0, 0, 0, rz)]);
    sheet(1.02, -0.105, 0.72, '#f7f4ea'); sheet(-1.02, 0.105, 0.72, '#efeadb'); s.push([box(0.42, 0.012, L), '#f3e9b8', M4(0, 0.555, 0)]); for (let i = -3; i <= 3; i++) s.push([box(0.004, 0.003, L - 0.02), '#c9b970', M4(i * 0.055, 0.563, 0)]); for (let i = -4; i <= 4; i++) s.push([box(0.38, 0.003, 0.004), '#c9b970', M4(0, 0.563, i * 0.055)]);
    s.push([box(0.3, 0.075, 0.004), '#d3472a', M4(-0.12, 0.72, 0.252, 0, 0, 1.02)], [cyl(0.022, 0.026, 0.05, 10), '#c22f1f', M4(0, 0.63, 0)], [cyl(0.003, 0.003, 0.2, 4), '#888', M4(0, 0.74, 0)]);
    TPL.trap = [[merge(s), matte], [merge(w), wood]]; }
  const nozzle = (m, c) => { m.push([cyl(0.018, 0.018, 0.36, 8), '#b9b9b4', M4(0.24, 0.52, 0, 0, 0, -1.25)], [cyl(0.05, 0.02, 0.09, 12), c, M4(0.42, 0.575, 0, 0, 0, -Math.PI / 2)]); };
  const wheels = m => { for (const s of [-1, 1]) m.push([new T.TorusGeometry(0.115, 0.026, 8, 18), '#26221f', M4(-0.02, 0.13, s * 0.215)], [cyl(0.03, 0.03, 0.03, 8), '#999', M4(-0.02, 0.13, s * 0.215, Math.PI / 2)]); m.push([cyl(0.012, 0.012, 0.42, 6), '#777', M4(-0.02, 0.13, 0, Math.PI / 2)]); for (const s of [-1, 1]) m.push([box(0.46, 0.03, 0.03), '#4d5a3c', M4(-0.04, 0.215, s * 0.12)], [cyl(0.014, 0.014, 0.22, 6), '#4d5a3c', M4(0.17, 0.11, s * 0.12)], [cyl(0.013, 0.013, 0.34, 6), '#4d5a3c', M4(-0.36, 0.3, s * 0.12, 0, 0, 1.05)], [cyl(0.014, 0.014, 0.14, 6), '#4d5a3c', M4(-0.02, 0.17, s * 0.12)]); m.push([box(0.3, 0.02, 0.27), '#5c6a48', M4(-0.04, 0.232, 0)]); };
  { const m = [], t = []; m.push([cyl(0.2, 0.2, 0.4, 24), '#c67a45', M4(-0.04, 0.42, 0)], [sph(0.2, 24, 10), '#cf8750', M4(-0.04, 0.62, 0, 0, 0, 0, [1, 0.45, 1])], [cyl(0.055, 0.055, 0.05, 14), '#8d8d88', M4(-0.04, 0.73, 0)]); for (const y of [0.27, 0.42, 0.57]) m.push([new T.TorusGeometry(0.202, 0.008, 6, 28), '#8a4f2a', M4(-0.04, y, 0, Math.PI / 2)]); nozzle(m, '#d9b04a'); m.push([cyl(0.045, 0.045, 0.018, 16), '#e8e4da', M4(-0.04, 0.56, 0.2, Math.PI / 2)]); wheels(t);
    for (let i = 0; i < 12; i++) t.push([sph(1, 8, 6), '#4fa6c4', M4(-0.04 + Math.cos(i * 1.9) * 0.196, rr(0.28, 0.6), Math.sin(i * 1.9) * 0.196, 0, -i * 1.9, 0, [0.008, rr(0.02, 0.07), rr(0.015, 0.03)])]); t.push([new T.TorusGeometry(0.1, 0.014, 6, 16, 3.4), '#222', M4(0.12, 0.33, 0.05)]); TPL.bordo = [[merge(m), metal], [merge(t), matte]]; }
  { const m = [], t = []; m.push([cyl(0.23, 0.1, 0.27, 24, true), '#c9c6bd', M4(-0.06, 0.56, 0)], [new T.TorusGeometry(0.23, 0.012, 6, 28), '#aaa79e', M4(-0.06, 0.695, 0, Math.PI / 2)], [cyl(0.14, 0.14, 0.2, 20), '#a9b0a4', M4(-0.06, 0.34, 0, Math.PI / 2)], [cyl(0.05, 0.05, 0.3, 14), '#b9b9b4', M4(0.17, 0.38, 0, 0, 0, -1.35)], [cyl(0.085, 0.05, 0.12, 16, true), '#d8d4c8', M4(0.36, 0.42, 0, 0, 0, -1.35)]); t.push([sph(1, 20, 10), '#ead23a', M4(-0.06, 0.66, 0, 0, 0, 0, [0.215, 0.09, 0.215])], [sph(1, 10, 6), '#f2df5c', M4(-0.02, 0.715, 0.05, 0, 0, 0, [0.09, 0.05, 0.08])]); wheels(t); for (let i = 0; i < 8; i++) t.push([sph(1, 6, 5), '#ead23a', M4(-0.06 + Math.cos(i) * 0.2, rr(0.48, 0.62), Math.sin(i) * 0.17, 0, 0, 0, [0.02, 0.03, 0.02])]); TPL.kukurt = [[Object.assign(merge(m), {}), Object.assign(metal.clone(), { side: T.DoubleSide })], [merge(t), matte]]; }

  // ---------- zararlılar ----------
  const aphidParts = (s, M, c) => { const k = q => M.clone().multiply(q), o = [[sph(1, 14, 10), c, k(M4(0.12 * s, 0.42 * s, 0, 0, 0, 0.12, [0.62 * s, 0.46 * s, 0.47 * s]))], [sph(1, 12, 8), c, k(M4(-0.4 * s, 0.37 * s, 0, 0, 0, 0, [0.34 * s, 0.29 * s, 0.31 * s]))], [sph(1, 10, 7), '#6f8f2a', k(M4(-0.7 * s, 0.33 * s, 0, 0, 0, 0, [0.19 * s, 0.17 * s, 0.2 * s]))]];
    for (const b of [-1, 1]) { o.push([sph(1, 6, 5), '#2a0f0a', k(M4(-0.8 * s, 0.4 * s, b * 0.13 * s, 0, 0, 0, 0.05 * s))], [cyl(0.02 * s, 0.03 * s, 0.24 * s, 5), '#33401a', k(M4(0.5 * s, 0.76 * s, b * 0.2 * s, b * 0.35, 0, -0.75))], [cyl(0.008 * s, 0.014 * s, 0.75 * s, 4), '#59692a', k(M4(-0.95 * s, 0.68 * s, b * 0.24 * s, b * 0.5, 0, 0.75))]); for (let i = 0; i < 3; i++) o.push([cyl(0.014 * s, 0.024 * s, 0.6 * s, 4), '#4a5a22', k(M4((-0.42 + i * 0.32) * s, 0.24 * s, b * 0.5 * s, b * -0.95, 0, (i - 1) * 0.35))]); } return o; };
  const colony = big => { const o = [], L = big ? [[0, 0, 0.36]] : [[0, 0, 0.2]]; const n = big ? 8 : 6; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + 0.4; L.push([Math.cos(a) * (big ? 0.34 : 0.23) + 0.04, Math.sin(a) * (big ? 0.34 : 0.27), rr(0.09, 0.15)]); } for (const [x, z, s] of L) o.push(...aphidParts(s, M4(x, 0, z, 0, rr(-0.4, 0.4), 0), ['#86a828', '#9ab832', '#6f9422', '#94ac34'][Math.floor(rnd() * 4)])); return [[merge(o), gloss2]]; };
  const gloss2 = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, emissive: '#55701a', emissiveIntensity: 0.12 });
  TPL.aphid = colony(false); TPL.aphidBig = colony(true);
  const clump = () => { const o = []; for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, e = Math.acos(rr(0.05, 1)); o.push([leafGeo, '#fff', M4(Math.cos(a) * Math.sin(e) * 0.19, 0.03 + Math.cos(e) * 0.24, Math.sin(a) * Math.sin(e) * 0.2, rr(-1.2, 0.2), rr(-1, 1), rnd() * 6.28, rr(0.17, 0.27))]); } return [[merge(o), sickMat]]; };
  TPL.mildew = clump(); TPL.kulleme = clump();
  const wingT = (() => { const c = mkCanvas(128), g = c.getContext('2d'); g.beginPath(); g.moveTo(4, 64); g.bezierCurveTo(30, 8, 90, 2, 124, 18); g.bezierCurveTo(122, 60, 96, 104, 60, 108); g.bezierCurveTo(30, 106, 14, 84, 4, 64); g.clip(); g.fillStyle = '#d2b688'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 160; i++) { g.fillStyle = ['rgba(80,54,30,.35)', 'rgba(235,220,190,.3)', 'rgba(110,80,50,.3)'][i % 3]; g.beginPath(); g.ellipse(rnd() * 128, rnd() * 128, rr(2, 9), rr(1, 4), rnd() * 3, 0, 7); g.fill(); } g.fillStyle = 'rgba(70,44,24,.75)'; g.beginPath(); g.moveTo(52, 0); g.lineTo(74, 0); g.lineTo(66, 120); g.lineTo(42, 120); g.fill(); return tex(c, true); })();
  const wingM = new T.MeshStandardMaterial({ map: wingT, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.8, emissive: '#6b5230', emissiveIntensity: 0.25 }), wingG = new T.PlaneGeometry(0.34, 0.3); wingG.translate(0.17, 0, 0); wingG.rotateX(-Math.PI / 2); wingG.rotateY(-Math.PI / 2); const wingL = wingG.clone(); wingL.scale(1, 1, -1);
  const mothBody = merge([[sph(1, 10, 8), '#8a6b45', M4(0.03, 0, 0, 0, 0, 0, [0.14, 0.036, 0.036])], [sph(1, 10, 8), '#a88557', M4(-0.1, 0.01, 0, 0, 0, 0, [0.065, 0.05, 0.05])], [sph(1, 8, 6), '#6d5233', M4(-0.17, 0.012, 0, 0, 0, 0, 0.033)], [cyl(0.002, 0.003, 0.14, 4), '#5a4226', M4(-0.23, 0.05, 0.035, 0.4, 0, 0.9)], [cyl(0.002, 0.003, 0.14, 4), '#5a4226', M4(-0.23, 0.05, -0.035, -0.4, 0, 0.9)]]);
  const flyLady = merge(ladyParts(0.085)), catG = merge([...Array.from({ length: 9 }, (_, i) => [sph(1, 9, 7), i % 2 ? '#a9b867' : '#97a856', M4(i * 0.021, Math.sin(i * 0.9) * 0.008, 0, 0, 0, 0, [0.017, 0.019, 0.019])]), [sph(1, 9, 7), '#5a3a1c', M4(-0.02, 0, 0, 0, 0, 0, 0.0185)]]), eggG = merge([0, 1, 2, 3].map(i => [sph(1, 8, 6), '#fbf3d2', M4((i % 2) * 0.018, Math.floor(i / 2) * 0.014, 0, 0, 0, 0, [0.0095, 0.007, 0.006])])), holeG = merge([[sph(1, 9, 7), '#5b3420', M4(0, 0, 0, 0, 0, 0, 0.045)], [sph(1, 7, 6), '#170a05', M4(0, 0.005, 0.038, 0, 0, 0, 0.018)]]);
  const goldG = leafGeo.clone(); goldG.translate(0, -0.5, 0);

  // ---------- parçacık bulutu: tek çizimle duman, sis, toz, ışıma ----------
  const PN = 1100, pg = new T.PlaneGeometry(1, 1), pA = new T.InstancedBufferAttribute(new Float32Array(PN * 4), 4); pA.setUsage(T.DynamicDrawUsage); pg.setAttribute('aC', pA);
  const pM = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { m: { value: puffT } }, vertexShader: 'attribute vec4 aC;varying vec4 vC;varying vec2 vU;void main(){vC=aC;vU=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D m;varying vec4 vC;varying vec2 vU;void main(){float a=texture2D(m,vU).a*vC.a;gl_FragColor=vec4(vC.rgb,a);\n#include <colorspace_fragment>\n}' });
  const puffs = new T.InstancedMesh(pg, pM, PN); puffs.frustumCulled = false; puffs.renderOrder = 5; scene.add(puffs); let pn = 0; const pmx = new T.Matrix4(), pv = new T.Vector3(), ps = new T.Vector3(); let pDim = 1;
  const puff = (x, y, z, s, r, g, b, a) => { if (pn >= PN) return; pmx.compose(pv.set(x, y, z), cam.quaternion, ps.set(s, s, s)); puffs.setMatrixAt(pn, pmx); pA.setXYZW(pn, r * pDim, g * pDim, b * pDim, a); pn++; };
  // yağmur
  const RN = 500, rg = new T.BufferGeometry(), rp = new Float32Array(RN * 6); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.LineSegments(rg, new T.LineBasicMaterial({ color: '#cfdcea', transparent: true, opacity: 0.45 })); rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  // kare vurgusu
  const hl = new T.Mesh(new T.PlaneGeometry(0.96, ZS * 0.95), new T.MeshBasicMaterial({ transparent: true, opacity: 0.3, depthWrite: false })); hl.rotation.x = -Math.PI / 2; hl.position.y = 0.02; hl.visible = false; scene.add(hl);
  const grid = (() => { const P = []; for (let c = 0; c <= COLS; c++) P.push(2 + c, 0.02, 0, 2 + c, 0.02, ROWS * ZS); for (let r = 0; r <= ROWS; r++) P.push(2, 0.02, r * ZS, 2 + COLS, 0.02, r * ZS); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const m = new T.LineSegments(q, new T.LineBasicMaterial({ color: '#fff7dc', transparent: true, opacity: 0.35 })); m.visible = false; scene.add(m); return m; })();

  // ---------- nesne havuzu ----------
  const pool = new Map(); let frame = 0;
  function make(kind) { const o = new T.Group(); if (kind === 'moth') { const b = new T.Mesh(mothBody, matte); b.castShadow = true; o.add(b); for (const q of [wingG, wingL]) { const w = new T.Mesh(q, wingM); w.castShadow = true; o.add(w); } }
    else { const L = kind === 'lady' ? [[flyLady, gloss]] : kind === 'cat' ? [[catG, matte]] : kind === 'egg' ? [[eggG, matte]] : kind === 'hole' ? [[holeG, matte]] : kind === 'gold' ? [[goldG, goldMat]] : TPL[kind]; for (const [q, m] of L) { const x = new T.Mesh(q, m); x.castShadow = x.receiveShadow = true; o.add(x); } }
    o.userData.kind = kind; scene.add(o); return o; }
  const get = (key, kind) => { let o = pool.get(key); if (!o || o.userData.kind !== kind) { if (o) scene.remove(o); o = make(kind); pool.set(key, o); } o.userData.f = frame; o.visible = true; return o; };

  // ---------- izdüşüm: 2B arayüz ile 3B sahne arasında ----------
  const v = new T.Vector3(), ray = new T.Raycaster(), nd = new T.Vector2(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), hit = new T.Vector3(); const pc = new T.PerspectiveCamera(27, W / H, 1, 60); pc.position.copy(cam.position); pc.quaternion.copy(cam.quaternion); pc.updateMatrixWorld();
  const proj = (x, y, z) => { v.set(x, y, z).project(pc); return { x: (v.x * 0.5 + 0.5) * W, y: (0.5 - v.y * 0.5) * H }; };
  const toField = p => { nd.set(p.x / W * 2 - 1, 1 - p.y / H * 2); ray.setFromCamera(nd, pc); plane.constant = -0.12; if (!ray.ray.intersectPlane(plane, hit)) return { x: p.x, y: 99 }; return { x: hit.x * CW, y: Math.max(99, hit.z / ZS * CH + Y0) }; };
  const vineP = (lx, ly, r) => [wx(lx), 0.52 + (C.rowY(r) - 2 - ly) / CH * 0.75, zRow(r) + 0.27];
  const tokP = tk => [wx(tk.x), 0.26 + Math.max(0, tk.ty - tk.y) / CH * 1.15, wz(tk.ty)];
  let pr = Math.min(devicePixelRatio || 1, 2);
  function resize(rect) { const w = innerWidth, h = innerHeight; R.setPixelRatio(pr); R.setSize(w, h, false); canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; cam.setViewOffset(rect.width, rect.height, -rect.left, -rect.top, w, h); cam.updateProjectionMatrix(); }

  // ---------- kart resimleri ----------
  function thumbs() { const out = {}, ts = new T.Scene(); ts.environment = scene.environment; ts.environmentIntensity = 0.8; const l = new T.DirectionalLight('#fff1d6', 3); l.position.set(-2, 4, 3); ts.add(l, new T.HemisphereLight('#dfeaff', '#8a6a48', 1.4)); const c = new T.PerspectiveCamera(24, 1, 0.1, 20); R.setPixelRatio(1); R.setSize(220, 220, false); R.setClearColor(0, 0); 
    for (const k of ['kompost', 'ladybug', 'trap', 'bordo', 'kukurt', 'gold']) { const o = make(k); scene.remove(o); ts.add(o); const g = k === 'gold'; if (g) { o.scale.setScalar(1); c.position.set(0, 0, 3); c.lookAt(0, 0, 0); } else { c.position.set(0.9, 1.35, 2.35); c.lookAt(0.02, k === 'trap' ? 0.46 : 0.4, 0); } c.updateMatrixWorld(); R.render(ts, c); const q = mkCanvas(220); q.getContext('2d').drawImage(canvas, 0, 0); out[k] = q; ts.remove(o); } return out; }
  let TH2; { const al = R.getContext().getContextAttributes().alpha; const bg = scene.background; TH2 = al ? thumbs() : thumbs(); scene.background = bg; }

  // ---------- kare çizimi ----------
  const dayC = new T.Color('#ffe6bd'), hotC = new T.Color('#ffc987'), nightC = new T.Color('#7f9cff'), rainC = new T.Color('#c3d0de'), hd = new T.Color('#cfe4ff'), hn = new T.Color('#33488a'), hr = new T.Color('#aebccb'); const dmgShown = [-1, -1, -1, -1, -1]; let hotv = 0;
  const near = (S, p) => S.units.some(u => u.k === 'trap' && u.r === p.r && Math.abs(u.x - p.x) < 110);
  function pest(S, p, key, t, a) { // a: ölürken 1→0
    const kind = p.type === 'aphid' && p.big ? 'aphidBig' : p.type, x = wx(p.x), z = zRow(p.r), o = get(key, kind), pulse = p.hit > 0 ? 1.1 : 1;
    if (kind === 'moth') { const y = 0.75 + Math.sin(t * 5 + p.ph) * 0.09; o.position.set(x, y * (a < 1 ? 0.3 + 0.7 * a : 1), z); o.rotation.set((1 - a) * 2.5, Math.sin(t * 2.3 + p.ph) * 0.2, 0); const f = Math.sin(t * 26 + p.ph) * 0.6 * a + 0.2; o.children[1].rotation.x = -f; o.children[2].rotation.x = f; o.scale.setScalar(1.45); o.visible = !p.night || S.nightA < 0.25 || near(S, p); return; }
    const fun = kind === 'mildew' || kind === 'kulleme', eat = p.eat ? Math.sin(t * 13) * 0.05 : 0, hot = kind === 'kulleme' && S.temp >= 35;
    o.position.set(x + eat, 0.01 + (fun ? 0 : Math.abs(Math.sin(t * 7 + p.ph)) * 0.015), z); o.rotation.set(fun ? Math.sin(t * 1.3 + p.ph) * 0.08 : 0, fun ? Math.sin(t * 0.7 + p.ph) * 0.35 : Math.sin(t * 3 + p.ph) * 0.07, fun ? Math.sin(t * 1.7 + p.ph) * 0.07 : Math.sin(t * 9 + p.ph) * 0.025); const hpk = fun ? 0.72 + 0.4 * cl(p.hp / p.max, 0, 1) : 1; o.scale.set(pulse * hpk * (2 - a) , Math.max(0.05, a) * pulse * hpk, pulse * hpk * (2 - a)); if (a === 1) o.scale.setScalar(pulse * hpk);
    if (fun) { const w = kind === 'kulleme', n = hot ? 7 : 15; for (let i = 0; i < n; i++) { const q = (t * 0.28 + i * 0.618 + p.ph) % 1, an = i * 2.4 + t * 0.5, rad = 0.16 + 0.24 * q; puff(x + Math.cos(an) * rad + q * 0.12, 0.12 + q * 0.62, z + Math.sin(an) * rad * 0.8, 0.24 + 0.4 * q, w ? 1 : 0.62, w ? 1 : 0.7, w ? 0.95 : 0.6, 0.62 * (1 - q) * Math.min(1, q * 6) * hpk * a); } }
  }
  function render(S, t, o) {
    frame++; pn = 0; U.t.value = t; const n = S.nightA || 0, w = S.wxv || 0; hotv += ((S.weather === 'sıcak' || S.temp >= 32 ? 1 : 0) - hotv) * 0.03; pDim = 1 - 0.72 * n; U.wind.value = 1 + 1.4 * w;
    sun.color.copy(dayC).lerp(hotC, hotv * 0.7).lerp(rainC, w).lerp(nightC, n); sun.intensity = lerp(lerp(3.4 + 0.5 * hotv, 1.0, w), 0.95, n); hemi.color.copy(hd).lerp(hr, w).lerp(hn, n); hemi.intensity = lerp(lerp(1.15, 1.25, w), 0.85, n); scene.environmentIntensity = lerp(lerp(0.55, 0.4, w), 0.1, n); groundM.roughness = 0.97 - 0.5 * w; groundM.color.setScalar(1 - 0.35 * w);
    // salkım hasarı
    for (let r = 0; r < ROWS; r++) { const d = Math.floor((S.rowDmg[r] || 0) * 2); if (d !== dmgShown[r]) { dmgShown[r] = d; const f = cl((S.rowDmg[r] || 0) / 22, 0, 0.92); berrySlots.forEach((b, i) => { if (b.r === r) bMesh.setMatrixAt(i, b.f > 1 - f ? ZERO : bM0[i]); }); bMesh.instanceMatrix.needsUpdate = true; } }
    for (const u of S.units) { const g = get(u, u.k), a = cl((S.t - u.born) * 4, 0, 1), e = 1 + (1 - a) * (a - 0.3); g.position.set(wx(u.x), 0, zRow(u.r)); g.scale.setScalar(1.12 * (0.3 + 0.7 * a) * (a < 1 ? Math.max(0.3, e) : 1)); g.rotation.z = u.hurt > 0 ? Math.sin(t * 40) * 0.05 : 0; g.rotation.y = u.k === 'trap' ? 0.2 : u.k === 'ladybug' ? 0.16 : 0; const x = wx(u.x), z = zRow(u.r);
      if (u.k === 'kukurt' && !u.off && u.fire > 0) for (let i = 0; i < 5; i++) puff(x + 0.45 + rnd() * 0.1, 0.5 + rnd() * 0.06, z, 0.16, 1, 0.86, 0.2, 0.5);
      if (u.k === 'kukurt') puff(x - 0.06, 0.4, z + 0.18, u.off ? 0.1 : 0.16, u.off ? 0.9 : 0.4, u.off ? 0.15 : 1, 0.15, 0.95);
      if (u.k === 'kompost') { for (let i = 0; i < 3; i++) { const q = (t * 0.22 + i / 3 + u.c * 0.3) % 1; puff(x + Math.sin(i * 3 + t) * 0.06, 0.45 + q * 0.45, z, 0.18 + q * 0.2, 1, 1, 1, 0.12 * (1 - q)); } }
      if (u.k === 'trap') { if (n > 0.05) { const d = pDim; pDim = 1; puff(x, 0.72, z, 1.5, 1, 0.55, 0.5, 0.34 * n); puff(x, 0.72, z, 0.55, 1, 0.82, 0.6, 0.4 * n); pDim = d; } } }
    for (const p of S.pests) pest(S, p, p, t, 1);
    for (const c of S.corpses) pest(S, Object.assign({ hp: 1, max: 1, ph: 0 }, c), c, t, cl(c.t / 0.6, 0, 1));
    for (const s of S.shots) { const g = get(s, 'lady'), y = 0.5 + Math.sin(s.x / 12 + (s.ph || 0)) * 0.05; g.position.set(wx(s.x), y, zRow(s.r)); g.rotation.set(Math.sin(t * 30) * 0.15, Math.PI, 0.15); g.scale.setScalar(1.3); for (const k of [-1, 1]) puff(wx(s.x) - 0.02, y + 0.1, zRow(s.r) + k * 0.09, 0.16, 0.95, 0.95, 0.92, 0.35); }
    for (const sp of S.sprays) { const a = cl(sp.t / 0.5, 0, 1), L = (1 - a) * 3.3, x = wx(sp.x) + 0.15; for (let i = 0; i < 34; i++) { const q = (i * 0.618) % 1, d = q * L, j = Math.sin(i * 12.9) * (0.06 + d * 0.13); puff(x + d, 0.52 + Math.cos(i * 7.1) * (0.04 + d * 0.07) - d * 0.05, zRow(sp.r) + j, 0.16 + d * 0.16, sp.sulfur ? 0.98 : 0.45, sp.sulfur ? 0.84 : 0.74, sp.sulfur ? 0.25 : 0.88, 0.5 * a); } }
    if (S.btFx > 0) { const a = S.btFx / 1.4; for (let i = 0; i < 90; i++) puff(0.05 + ((i * 0.618) % 1) * 1.7, 0.3 + ((i * 0.37) % 1) * 0.9 - (1 - a) * 0.2, ((i * 0.77) % 1) * ROWS * ZS + 0.2, 0.42, 0.75, 0.95, 0.72, 0.3 * a); }
    for (const l of S.larvae) { if (l.st === 'dead') continue; const kd = l.st === 'egg' ? 'egg' : l.st === 'open' ? 'cat' : 'hole'; if (kd === 'egg' && (S.nightOn || l.hatch == null)) continue; const p = C.larvaPos(l), g = get(l, kd), q = vineP(p.x, p.y, l.r); g.position.set(...q); g.scale.setScalar(kd === 'cat' ? 1.35 : kd === 'egg' ? 1.8 : 1); g.rotation.z = kd === 'cat' ? Math.sin(t * 6 + l.ph) * 0.25 : 0; }
    for (const tk of S.tokens) { if (tk.fly) continue; const g = get(tk, 'gold'), q = tokP(tk); g.position.set(q[0], q[1] + Math.sin(t * 2.4 + tk.x) * 0.03, q[2]); g.rotation.set(-0.35, Math.sin(t * 1.5 + tk.x) * 0.7, Math.sin(t + tk.x) * 0.2); g.scale.setScalar(0.52); g.visible = !(tk.life < 2.5 && Math.sin(t * 16) < -0.2); const d = pDim; pDim = 1; puff(q[0], q[1], q[2] - 0.05, 1.15, 1, 0.84, 0.3, 0.5 + 0.08 * Math.sin(t * 4)); pDim = d; }
    if (S.weather === 'nemli' || n > 0.2) { const a = S.weather === 'nemli' ? 0.13 : 0.05 * n; for (let i = 0; i < 26; i++) puff(((i * 2.3 + t * 0.12) % 15) - 1.5, 0.35, (i * 1.37) % 6.6, 3, 0.85, 0.9, 0.95, a); }
    if (w < 0.6 && n < 0.3) for (let i = 0; i < 26; i++) puff(((i * 1.73 + t * (0.05 + (i % 4) * 0.015)) % 12), 0.5 + 0.5 * Math.sin(i * 2 + t * 0.4), (i * 0.91) % 6.4, 0.035, 1, 0.95, 0.7, 0.55);
    rain.visible = w > 0.5; if (rain.visible) { for (let i = 0; i < RN; i++) { const x = ((i * 0.6180339) % 1) * 20 - 4, z = ((i * 0.7548776) % 1) * 11 - 2.5, y = 5 - ((t * 9 + i * 0.37) % 5.2), j = i * 6; rp[j] = x; rp[j + 1] = y; rp[j + 2] = z; rp[j + 3] = x - 0.05; rp[j + 4] = y + 0.36; rp[j + 5] = z; } rg.attributes.position.needsUpdate = true; for (let i = 0; i < 50; i++) { const q = (t * 2.3 + i * 0.39) % 1, c = Math.floor(t * 2.3 + i * 0.39); puff(2 + ((i * 0.618 + c * 0.37) % 1) * 9.3, 0.03, ((i * 0.77 + c * 0.53) % 1) * 6.4, 0.08 + q * 0.16, 0.85, 0.9, 1, 0.35 * (1 - q)); } }
    // yerleştirme
    const placing = S.sel && S.sel !== 'bt'; grid.visible = !!placing; hl.visible = false;
    if (placing && S.hover) { const { c, r } = S.hover, il = S.sel === 'ilac', occ = S.units.some(u => u.c === c && u.r === r), bad = S.sel === 'kurek' ? !occ : !il && occ; hl.visible = true; hl.scale.setScalar(il ? 3 : 1); hl.position.set(2.5 + c, 0.022, zRow(r)); hl.material.color.set(bad || il || S.sel === 'kurek' ? '#ff5a3c' : '#fff3b0'); if (!bad && TPL[S.sel]) { const g = get('hayalet', S.sel); g.position.set(2.5 + c, 0.02, zRow(r)); g.scale.setScalar(1.05 + 0.04 * Math.sin(t * 6)); g.rotation.set(0, S.sel === 'trap' ? 0.2 : 0, 0); } }
    for (const [k, g] of pool) if (g.userData.f !== frame) { scene.remove(g); pool.delete(k); }
    puffs.count = pn; puffs.instanceMatrix.needsUpdate = true; pA.needsUpdate = true;
    R.render(scene, cam);
  }
  return { render, resize, proj, toField, tokP, vineP, thumbs: TH2, wx, wz, zRow, lowRes() { if (pr > 1) { pr = Math.max(1, pr * 0.75); return true; } if (R.shadowMap.enabled && sun.shadow.mapSize.x > 1024) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } return true; } return false; }, info: () => R.info.render };
}
