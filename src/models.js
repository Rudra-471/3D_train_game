// Shared 3D building blocks: geometry helpers, the toy train, coins, station,
// scenery and the track builder. Used by both the intro island and the levels.
import * as THREE from 'three';

export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...o });
export const flat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, flatShading: true, ...o });
export const V2 = (x, y) => new THREE.Vector2(x, y);

export function shadowAll(obj, cast = true, receive = false) {
  obj.traverse(o => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive; } });
  return obj;
}

// ── polyline helpers (2D points: x = world x, y = world z) ─────────────
export function resample(pts, step) {
  const out = [pts[0].clone()];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const d = a.distanceTo(b);
    let t = step - carry;
    while (t <= d) { out.push(a.clone().lerp(b, t / d)); t += step; }
    carry = d - (t - step);
  }
  if (out[out.length - 1].distanceTo(pts[pts.length - 1]) > step * 0.3) out.push(pts[pts.length - 1].clone());
  else out[out.length - 1] = pts[pts.length - 1].clone();
  return out;
}

export function tangents(pts, closed = false) {
  const n = pts.length;
  return pts.map((_, i) => {
    const a = closed ? pts[(i - 1 + n) % n] : pts[Math.max(0, i - 1)];
    const b = closed ? pts[(i + 1) % n] : pts[Math.min(n - 1, i + 1)];
    return b.clone().sub(a).normalize();
  });
}

export function offsetLine(pts, off, closed = false) {
  const T = tangents(pts, closed);
  return pts.map((p, i) => V2(p.x - T[i].y * off, p.y + T[i].x * off));
}

/** Flat strip along a polyline. Index order follows the line, so drawRange can "paint" it. */
export function ribbon(pts, width, y, closed = false) {
  const T = tangents(pts, closed);
  const pos = [], idx = [], nrm = [], uv = [];
  let along = 0;
  pts.forEach((p, i) => {
    if (i) along += p.distanceTo(pts[i - 1]);
    const nx = -T[i].y * width / 2, nz = T[i].x * width / 2;
    pos.push(p.x + nx, y, p.y + nz, p.x - nx, y, p.y - nz);
    nrm.push(0, 1, 0, 0, 1, 0);
    uv.push(along / width, 0, along / width, 1);
  });
  const segs = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < segs; i++) {
    const a = 2 * i, b = a + 1, c = (2 * i + 2) % (2 * pts.length), d = c + 1;
    idx.push(a, c, b, b, c, d); // counter-clockwise seen from above
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.userData.segments = segs;
  return g;
}

export function tube(pts, y, r, closed = false) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p.x, y, p.y)), closed, 'centripetal');
  return new THREE.TubeGeometry(curve, Math.max(2, pts.length * 2), r, 6, closed);
}

export function starShape(ro, ri) {
  const s = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const r = k % 2 ? ri : ro, a = Math.PI / 2 + k * Math.PI / 5;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    k ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  s.closePath();
  return s;
}

export function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export function labelSprite(text, color) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = '700 44px Fredoka, "Nunito", system-ui, sans-serif';
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width + 64);
  c.width = w; c.height = 80;
  ctx.font = font;
  ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  ctx.fillStyle = 'rgba(255,253,248,0.97)';
  ctx.beginPath(); ctx.roundRect(6, 4, w - 12, 66, 33); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, 39);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, toneMapped: false }));
  const h = 0.38;
  sp.scale.set(h * w / 80, h, 1);
  sp.renderOrder = 5;
  return sp;
}

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) ^ Math.imul(s ^ (s >>> 13), 3266489917)) >>> 0) / 4294967296;
}

// ── procedural textures (drawn on canvases, cached) ───────────────────
const texCache = new Map();
function canvasTex(key, size, draw, repeat = true) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.userData.shared = true;
  texCache.set(key, t);
  return t;
}
const shade = (hex, f) => '#' + new THREE.Color(hex).multiplyScalar(f).getHexString();

/** Grass: base colour with soft patches and thousands of tiny blades. */
export function grassTexture(hex) {
  return canvasTex('grass' + hex, 512, (ctx, n) => {
    const r = rng(11);
    ctx.fillStyle = hex; ctx.fillRect(0, 0, n, n);
    for (let k = 0; k < 40; k++) {
      const g = ctx.createRadialGradient(r() * n, r() * n, 0, r() * n, r() * n, 40 + r() * 90);
      g.addColorStop(0, shade(hex, r() < 0.5 ? 0.93 : 1.05) + '66'); g.addColorStop(1, hex + '00');
      ctx.fillStyle = g; ctx.fillRect(0, 0, n, n);
    }
    for (let k = 0; k < 5200; k++) {
      const x = r() * n, y = r() * n, len = 3 + r() * 6, a = -Math.PI / 2 + (r() - 0.5) * 0.9;
      ctx.strokeStyle = shade(hex, 0.82 + r() * 0.3) + 'aa';
      ctx.lineWidth = 1 + r();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
    }
  });
}
/** Gravel ballast between the rails. */
export function gravelTexture(hex) {
  return canvasTex('gravel' + hex, 256, (ctx, n) => {
    const r = rng(5);
    ctx.fillStyle = shade(hex, 0.92); ctx.fillRect(0, 0, n, n);
    for (let k = 0; k < 2600; k++) {
      ctx.fillStyle = r() < 0.5 ? shade('#b9b2a6', 0.75 + r() * 0.45) : shade(hex, 0.7 + r() * 0.45);
      ctx.beginPath(); ctx.ellipse(r() * n, r() * n, 1.5 + r() * 3, 1.2 + r() * 2.4, r() * 3, 0, Math.PI * 2); ctx.fill();
    }
  });
}
/** Wood grain for sleepers (tinted orange by the instance colour). */
export function woodTexture() {
  return canvasTex('wood', 128, (ctx, n) => {
    const r = rng(3);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, n, n);
    for (let k = 0; k < 26; k++) {
      ctx.strokeStyle = `rgba(120,60,20,${0.08 + r() * 0.16})`; ctx.lineWidth = 1 + r() * 2;
      const y = r() * n;
      ctx.beginPath(); ctx.moveTo(0, y);
      for (let x = 0; x <= n; x += 16) ctx.lineTo(x, y + Math.sin(x * 0.05 + k) * 2.5);
      ctx.stroke();
    }
  });
}
/** Soft round glow used for coin halos and sparkles. */
export function glowTexture() {
  return canvasTex('glow', 128, (ctx, n) => {
    const g = ctx.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, n, n);
  }, false);
}
/** Billowy steam puff. */
export function smokeTexture() {
  return canvasTex('smoke', 128, (ctx, n) => {
    const r = rng(8);
    for (let k = 0; k < 9; k++) {
      const x = n / 2 + (r() - 0.5) * n * 0.35, y = n / 2 + (r() - 0.5) * n * 0.35, rad = n * (0.18 + r() * 0.16);
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, n, n);
    }
  }, false);
}

// ── grass tufts that sway in the wind (one instanced mesh) ─────────────
export const windTime = { value: 0 };
export function buildTufts(points, r) {
  const geo = new THREE.ConeGeometry(0.03, 0.2, 3).translate(0, 0.1, 0);
  const m = flat('#ffffff', { roughness: 1 });
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = windTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 ip = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float h = max(position.y, 0.0);
      transformed.x += sin(uTime * 2.2 + ip.x * 1.7 + ip.z * 1.3) * h * 0.45;
      transformed.z += cos(uTime * 1.7 + ip.x * 1.1) * h * 0.25;`);
  };
  const inst = new THREE.InstancedMesh(geo, m, points.length * 3);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const cols = ['#5fb877', '#4da36a', '#73c98a', '#8bd49b'].map(c => new THREE.Color(c));
  let k = 0;
  for (const p of points) for (let j = 0; j < 3; j++) {
    e.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5);
    q.setFromEuler(e);
    const s = 0.6 + r() * 0.8;
    m4.compose(new THREE.Vector3(p.x + (r() - 0.5) * 0.12, 0, p.y + (r() - 0.5) * 0.12), q, new THREE.Vector3(s, s * (0.8 + r() * 0.6), s));
    inst.setMatrixAt(k, m4);
    inst.setColorAt(k, cols[Math.floor(r() * cols.length)]);
    k++;
  }
  inst.castShadow = false; inst.receiveShadow = true;
  return inst;
}

// ── birds ──────────────────────────────────────────────────────────────
export function buildBird() {
  const g = new THREE.Group();
  // seagull: white body, slim swept wings with grey tips
  const white = flat('#f7f9fb'), grey = flat('#9aa7b2');
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.12, 3, 6).rotateZ(Math.PI / 2), white);
  g.add(body);
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0.04, 0); wingShape.lineTo(-0.04, 0); wingShape.lineTo(-0.09, 0.26); wingShape.lineTo(-0.03, 0.24); wingShape.closePath();
  const wingGeo = new THREE.ShapeGeometry(wingShape).rotateX(Math.PI / 2);
  const wl = new THREE.Mesh(wingGeo, white), wr = new THREE.Mesh(wingGeo, white);
  wl.material.side = THREE.DoubleSide;
  const tipGeo = new THREE.ConeGeometry(0.012, 0.05, 4).rotateX(Math.PI / 2).translate(-0.075, 0, 0.25);
  wl.add(new THREE.Mesh(tipGeo, grey)); wr.add(new THREE.Mesh(tipGeo, grey));
  wr.rotation.y = Math.PI;
  g.add(wl, wr);
  shadowAll(g);
  return { group: g, flap(t) { const a = Math.sin(t) * 0.7; wl.rotation.x = a; wr.rotation.x = -a; } };
}

// ── track builder: bed, rails and instanced sleepers ───────────────────
export class TrackBuilder {
  constructor(group, bedColor) {
    this.group = group;
    this.ties = [];
    this.bedMat = mat('#ffffff', { roughness: 1, map: gravelTexture('#' + new THREE.Color(bedColor).getHexString()) });
    this.railMat = mat('#eef1f4', { roughness: 0.22, metalness: 0.85 });
  }
  add(pts, closed = false) {
    const smooth = resample(closed ? [...pts, pts[0]] : pts, 0.08);
    if (closed) smooth.pop();
    const bed = new THREE.Mesh(ribbon(smooth, 0.74, 0.004, closed), this.bedMat);
    bed.receiveShadow = true; this.group.add(bed);
    const ties = resample(closed ? [...pts, pts[0]] : pts, 0.27);
    if (closed) ties.pop();
    const T = tangents(ties, closed);
    ties.forEach((p, i) => this.ties.push({ p, t: T[i], c: i % 2 ? '#f0883c' : '#e2742a' }));
    for (const off of [-0.15, 0.15]) {
      const r = new THREE.Mesh(tube(offsetLine(smooth, off, closed), 0.1, 0.034, closed), this.railMat);
      r.castShadow = true; this.group.add(r);
    }
  }
  finish() {
    const geo = new THREE.BoxGeometry(0.15, 0.06, 0.58);
    const inst = new THREE.InstancedMesh(geo, mat('#ffffff', { roughness: 0.8, map: woodTexture() }), this.ties.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    this.ties.forEach((s, i) => {
      q.setFromAxisAngle(up, Math.atan2(-s.t.y, s.t.x));
      m4.compose(new THREE.Vector3(s.p.x, 0.04, s.p.y), q, one);
      inst.setMatrixAt(i, m4);
      inst.setColorAt(i, new THREE.Color(s.c));
    });
    inst.castShadow = true; inst.receiveShadow = true;
    this.group.add(inst);
    return inst;
  }
}

// ── toy train ──────────────────────────────────────────────────────────
export function buildLocomotive() {
  const g = new THREE.Group();
  const red = mat('#ec3f3a', { roughness: 0.32, metalness: 0.05 });
  const darkRed = mat('#b8262a', { roughness: 0.4 });
  const black = mat('#2a2d33', { roughness: 0.45, metalness: 0.2 });
  const gold = mat('#ffc83d', { roughness: 0.25, metalness: 0.75 });
  const blue = mat('#2f7fe0', { roughness: 0.35 });
  const cream = mat('#fff3d6', { roughness: 0.5, emissive: '#fff0c0', emissiveIntensity: 0.15 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.12, 0.44), black);
  chassis.position.set(0, 0.22, 0); g.add(chassis);

  const body = new THREE.Group(); g.add(body); // sways slightly while running
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.6, 32), red);
  boiler.rotation.z = Math.PI / 2; boiler.position.set(0.17, 0.46, 0); body.add(boiler);
  for (const x of [0.02, 0.3]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.207, 0.207, 0.04, 32), gold);
    band.rotation.z = Math.PI / 2; band.position.set(x, 0.46, 0); body.add(band);
  }
  const smokebox = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.1, 32), black);
  smokebox.rotation.z = Math.PI / 2; smokebox.position.set(0.5, 0.46, 0); body.add(smokebox);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), mat('#fff6b0', { emissive: '#ffd84a', emissiveIntensity: 5 }));
  lamp.position.set(0.56, 0.6, 0); body.add(lamp);

  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.2, 18), black);
  chimney.position.set(0.4, 0.74, 0); body.add(chimney);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.08, 18), black);
  cap.position.set(0.4, 0.86, 0); body.add(cap);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), gold);
  dome.position.set(0.12, 0.64, 0); body.add(dome);
  const bell = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.08, 14), gold);
  bell.position.set(0.25, 0.7, 0); body.add(bell);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.44, 0.46), red);
  cab.position.set(-0.29, 0.5, 0); body.add(cab);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.54), blue);
  roof.position.set(-0.29, 0.75, 0); body.add(roof);
  for (const z of [-0.232, 0.232]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.01), cream);
    win.position.set(-0.27, 0.58, z); body.add(win);
  }
  const frontWin = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.12, 0.3), cream);
  frontWin.position.set(-0.088, 0.62, 0); body.add(frontWin);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.06, 0.48), darkRed);
  skirt.position.set(0, 0.3, 0); body.add(skirt);

  const cc = new THREE.Shape(); cc.moveTo(0, 0); cc.lineTo(0.16, 0); cc.lineTo(0, 0.17); cc.closePath();
  const catcher = new THREE.Mesh(new THREE.ExtrudeGeometry(cc, { depth: 0.38, bevelEnabled: false }), black);
  catcher.position.set(0.5, 0.08, -0.19); g.add(catcher);

  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.06, 24);
  const hubGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.07, 12);
  for (const x of [-0.3, 0.02, 0.3]) for (const z of [-0.23, 0.23]) {
    const w = new THREE.Group();
    const tyre = new THREE.Mesh(wheelGeo, black); tyre.rotation.x = Math.PI / 2; w.add(tyre);
    const hub = new THREE.Mesh(hubGeo, gold); hub.rotation.x = Math.PI / 2; w.add(hub);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.065), gold); w.add(spoke);
    w.position.set(x, 0.14, z); g.add(w); wheels.push(w);
  }
  // coupling rods follow the crank so the wheels look driven
  const rods = [];
  for (const z of [-0.275, 0.275]) {
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.026, 0.02), gold);
    rod.position.set(0, 0.14, z); g.add(rod); rods.push(rod);
  }
  shadowAll(g);
  let crank = 0;
  return {
    group: g, body, wheels, chimneyTop: new THREE.Vector3(0.4, 0.92, 0),
    roll(ds, time, moving) {
      crank -= ds / 0.12;
      wheels.forEach(w => { w.rotation.z = crank; });
      rods.forEach((r, i) => { r.position.x = Math.cos(crank + i * Math.PI / 2) * 0.05; r.position.y = 0.14 + Math.sin(crank + i * Math.PI / 2) * 0.05; });
      body.rotation.x = moving ? Math.sin(time * 18) * 0.012 : 0;
      body.position.y = moving ? Math.abs(Math.sin(time * 14)) * 0.01 : 0;
    },
  };
}

export function buildWagon() {
  const g = new THREE.Group();
  const yellow = mat('#ffcb3a', { roughness: 0.4 });
  const blue = mat('#2f7fe0', { roughness: 0.4 });
  const black = mat('#2a2d33', { roughness: 0.45, metalness: 0.2 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.1, 0.42), black);
  base.position.y = 0.22; g.add(base);
  const floorM = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.44), blue);
  floorM.position.y = 0.29; g.add(floorM);
  const wallX = new THREE.BoxGeometry(0.04, 0.24, 0.44), wallZ = new THREE.BoxGeometry(0.7, 0.24, 0.04);
  for (const x of [-0.33, 0.33]) { const w = new THREE.Mesh(wallX, yellow); w.position.set(x, 0.41, 0); g.add(w); }
  for (const z of [-0.2, 0.2]) { const w = new THREE.Mesh(wallZ, yellow); w.position.set(0, 0.41, z); g.add(w); }
  for (const z of [-0.222, 0.222]) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.005), blue);
    stripe.position.set(0, 0.41, z); g.add(stripe);
  }
  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20);
  for (const x of [-0.2, 0.2]) for (const z of [-0.22, 0.22]) {
    const w = new THREE.Group();
    const t = new THREE.Mesh(wheelGeo, black); t.rotation.x = Math.PI / 2; w.add(t);
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.065), yellow); w.add(s);
    w.position.set(x, 0.13, z); g.add(w); wheels.push(w);
  }
  const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.05), black);
  coupler.position.set(0.48, 0.2, 0); g.add(coupler);
  const cargo = [];
  const cargoGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.035, 20);
  const cargoMat = mat('#ffd447', { roughness: 0.25, metalness: 0.6, emissive: '#a86b00', emissiveIntensity: 0.25 });
  for (let k = 0; k < 8; k++) {
    const c = new THREE.Mesh(cargoGeo, cargoMat);
    const col = k % 4, row = Math.floor(k / 4);
    c.position.set(-0.17 + (col % 2) * 0.32, 0.33 + row * 0.04, col < 2 ? -0.08 : 0.08);
    c.rotation.set((k % 3) * 0.12, 0, (k % 2) * 0.1);
    c.visible = false; g.add(c); cargo.push(c);
  }
  shadowAll(g);
  let a = 0;
  return { group: g, wheels, cargo, roll(ds) { a -= ds / 0.11; wheels.forEach(w => { w.rotation.z = a; }); } };
}

// ── coins ──────────────────────────────────────────────────────────────
const coinBodyGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.11, 44).rotateX(Math.PI / 2);
const coinRimGeo = new THREE.TorusGeometry(0.4, 0.045, 12, 48);
const coinStarGeo = new THREE.ExtrudeGeometry(starShape(0.23, 0.1), { depth: 0.025, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 });
const coinGold = mat('#ffd447', { roughness: 0.18, metalness: 0.5, emissive: '#ffb000', emissiveIntensity: 0.55 });
const coinDeep = mat('#e8960c', { roughness: 0.25, metalness: 0.45, emissive: '#b86a00', emissiveIntensity: 0.4 });
export const SHARED = new Set([coinBodyGeo, coinRimGeo, coinStarGeo, coinGold, coinDeep]);

export function buildCoin() {
  const g = new THREE.Group();
  const inner = new THREE.Group(); g.add(inner);
  inner.rotation.order = 'YXZ'; // yaw towards the camera, then lean back so the face shows
  inner.add(new THREE.Mesh(coinBodyGeo, coinGold));
  inner.add(new THREE.Mesh(coinRimGeo, coinDeep));
  const s1 = new THREE.Mesh(coinStarGeo, coinDeep); s1.position.z = 0.045; inner.add(s1);
  const s2 = new THREE.Mesh(coinStarGeo, coinDeep); s2.position.z = -0.07; inner.add(s2);
  shadowAll(inner);
  // warm halo behind the coin so it reads from across the board
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: '#ffc928', transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.setScalar(1.7); halo.renderOrder = -1;
  g.add(halo);
  const sparkles = [];
  for (let k = 0; k < 3; k++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: '#fffbe0', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    sp.scale.setScalar(0.22);
    g.add(sp); sparkles.push(sp);
  }
  // pulsing ring on the ground under the coin
  const glow = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.5, 40).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#ffcf33', transparent: true, opacity: 0.5, depthWrite: false }));
  glow.name = 'glow';
  return {
    group: g, inner, glow, halo,
    animate(time, phase) {
      halo.material.opacity = 0.65 + Math.sin(time * 3 + phase) * 0.2;
      sparkles.forEach((sp, k) => {
        const a = time * 1.6 + phase + k * 2.1;
        sp.position.set(Math.cos(a) * 0.52, Math.sin(a * 1.3) * 0.3, Math.sin(a) * 0.52);
        sp.material.opacity = 0.4 + 0.6 * Math.max(0, Math.sin(time * 5 + k * 2 + phase));
      });
    },
  };
}

// ── station + buffer stop ──────────────────────────────────────────────
export function buildStation(accent) {
  const g = new THREE.Group();
  const wall = mat('#fff4dc'), roofM = mat(accent, { roughness: 0.45 }), dark = mat('#33424a');
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 0.62), wall);
  body.position.y = 0.25; g.add(body);
  const rs = new THREE.Shape(); rs.moveTo(-0.6, 0); rs.lineTo(0.6, 0); rs.lineTo(0, 0.36); rs.closePath();
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: 0.74, bevelEnabled: false }), roofM);
  roof.position.set(0, 0.5, -0.37); g.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.3, 0.02), dark);
  door.position.set(0, 0.15, 0.315); g.add(door);
  for (const x of [-0.32, 0.32]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.02), mat('#9fdcff', { emissive: '#7cc8ff', emissiveIntensity: 0.5 }));
    w.position.set(x, 0.3, 0.315); g.add(w);
  }
  const clock = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 24).rotateX(Math.PI / 2), mat('#ffffff'));
  clock.position.set(0, 0.64, 0.38); g.add(clock);
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.07, 0.01), dark);
  hand.position.set(0, 0.665, 0.398); g.add(hand);
  const hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.015, 0.01), dark);
  hand2.position.set(0.02, 0.64, 0.398); g.add(hand2);
  const plat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 0.95), mat('#d9d2c3'));
  plat.position.set(0, 0.03, 0.12); g.add(plat);
  // little flag on the roof
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.35, 6), dark);
  pole.position.set(0.42, 0.75, -0.1); g.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.12), mat('#ff5a5f', { side: THREE.DoubleSide }));
  flag.position.set(0.52, 0.86, -0.1); flag.name = 'flag'; g.add(flag);
  return shadowAll(g, true, true);
}

export function buildBufferStop() {
  const g = new THREE.Group();
  const red = mat('#e8413c'), dark = mat('#2a2d33');
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.5), red);
  beam.position.y = 0.26; g.add(beam);
  for (const z of [-0.14, 0.14]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.06), dark); post.position.set(-0.04, 0.13, z); g.add(post);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 12).rotateZ(Math.PI / 2), dark);
    pad.position.set(0.07, 0.26, z); g.add(pad);
  }
  return shadowAll(g);
}

// ── clouds ─────────────────────────────────────────────────────────────
const cloudMat = flat('#ffffff', { roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.18 });
export function buildCloud(r) {
  const g = new THREE.Group();
  const n = 3 + Math.floor(r() * 3);
  for (let k = 0; k < n; k++) {
    const s = 0.5 + r() * 0.6;
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), cloudMat);
    m.position.set((k - n / 2) * 0.7 + r() * 0.3, (r() - 0.3) * 0.35, (r() - 0.5) * 0.6);
    m.scale.y = 0.7;
    g.add(m);
  }
  return g;
}

// ── scenery ────────────────────────────────────────────────────────────
export const DECOR = {
  bush(r) {
    const g = new THREE.Group();
    const greens = ['#5fbf7f', '#4daa6f', '#6fcf8c'];
    const n = 1 + Math.floor(r() * 2);
    for (let k = 0; k < n; k++) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28 + r() * 0.16, 0), flat(greens[k % 3]));
      m.position.set((r() - 0.5) * 0.4, 0.22, (r() - 0.5) * 0.4); m.scale.y = 0.85; g.add(m);
    }
    return g;
  },
  appleTree(r) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.35, 8), flat('#8a5a3a')); trunk.position.y = 0.17; g.add(trunk);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 0), flat('#4daa6f')); crown.position.y = 0.55; g.add(crown);
    for (let k = 0; k < 5; k++) {
      const a = r() * Math.PI * 2, y = 0.45 + r() * 0.25;
      const ap = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat('#e8413c'));
      ap.position.set(Math.cos(a) * 0.3, y, Math.sin(a) * 0.3); g.add(ap);
    }
    return g;
  },
  pine(r, snow = false) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.2, 6), flat('#7a5236')); trunk.position.y = 0.1; g.add(trunk);
    const h = 0.8 + r() * 0.4;
    for (let k = 0; k < 3; k++) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.32 - k * 0.08, h * 0.45, 7), flat(k === 2 && snow ? '#f4f8fb' : ['#3f8f5f', '#4a9d69', '#56ab74'][k]));
      c.position.y = 0.25 + k * h * 0.22 + h * 0.2; g.add(c);
    }
    return g;
  },
  snowPine(r) { return DECOR.pine(r, true); },
  rock(r) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 + r() * 0.14, 0), flat(['#a7b0b5', '#bfc6c9', '#9aa3a8'][Math.floor(r() * 3)]));
    m.position.y = 0.1; m.scale.y = 0.7; m.rotation.y = r() * 3; g.add(m);
    return g;
  },
  flower(r) {
    const g = new THREE.Group();
    const cols = ['#ff8fab', '#ffd166', '#ffffff', '#c792ea', '#ff9f5a'];
    for (let k = 0; k < 4; k++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 4), flat('#4daa6f'));
      const x = (r() - 0.5) * 0.45, z = (r() - 0.5) * 0.45;
      st.position.set(x, 0.09, z); g.add(st);
      const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 0), flat(cols[Math.floor(r() * cols.length)]));
      f.position.set(x, 0.19, z); g.add(f);
    }
    return g;
  },
  lily() {
    const g = new THREE.Group();
    const pond = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 24), mat('#7cc6c0', { roughness: 0.1, metalness: 0.2 }));
    pond.position.y = 0.01; g.add(pond);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 16, 1, false, 0.4, Math.PI * 1.8), flat('#3f9a63'));
    pad.position.set(0.08, 0.03, 0.05); g.add(pad);
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.1, 6), flat('#ff9fc0')); fl.position.set(0.08, 0.08, 0.05); g.add(fl);
    return g;
  },
  cactus() {
    const g = new THREE.Group(), m = flat('#5aa36a');
    const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.4, 4, 8), m); c.position.y = 0.28; g.add(c);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.16, 4, 8), m); arm.position.set(0.12, 0.33, 0); g.add(arm);
    return g;
  },
  mesa(r) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.35 + r() * 0.2, 7), flat('#d98a5a'));
    m.position.y = 0.2; g.add(m);
    return g;
  },
  palm(r) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.7, 6), flat('#a97a4f'));
    trunk.position.set(0, 0.35, 0); trunk.rotation.z = 0.15; g.add(trunk);
    for (let k = 0; k < 5; k++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.5, 4), flat('#3fa45f'));
      const a = (k / 5) * Math.PI * 2 + r();
      leaf.position.set(Math.cos(a) * 0.18 - 0.05, 0.68, Math.sin(a) * 0.18);
      leaf.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); g.add(leaf);
    }
    return g;
  },
  coral(r) {
    const g = new THREE.Group();
    for (let k = 0; k < 3; k++) {
      const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.18 + r() * 0.15, 3, 6), flat(['#ff7f6e', '#ff9e7a', '#f06292'][k]));
      c.position.set((r() - 0.5) * 0.25, 0.15, (r() - 0.5) * 0.25); c.rotation.z = (r() - 0.5) * 0.8; g.add(c);
    }
    return g;
  },
  house(r) {
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.32, 0.36), flat('#fff1d6')); b.position.y = 0.16; g.add(b);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.24, 4), flat(['#d4694a', '#c9584a', '#e0844f'][Math.floor(r() * 3)]));
    roof.position.y = 0.44; roof.rotation.y = Math.PI / 4; g.add(roof);
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.01), mat('#ffe9a8', { emissive: '#ffcf5a', emissiveIntensity: 0.6 })); w.position.set(0, 0.17, 0.185); g.add(w);
    return g;
  },
  lighthouse() {
    const g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.75, 12), flat('#fff8ee')); t.position.y = 0.37; g.add(t);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.15, 12), flat('#e2533d')); band.position.y = 0.32; g.add(band);
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.16, 12), flat('#e2533d')); top.position.y = 0.86; g.add(top);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 12), mat('#fff2a8', { emissive: '#ffd84a', emissiveIntensity: 2 })); lamp.position.y = 0.76; g.add(lamp);
    return g;
  },
  hive(r) {
    const g = new THREE.Group();
    for (let k = 0; k < 3; k++) {
      const hgt = 0.12 + r() * 0.25;
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, hgt, 6), flat(['#f2b84b', '#e9a23b', '#f6c96b'][k]));
      h.position.set((k - 1) * 0.3, hgt / 2, (k % 2) * 0.17); g.add(h);
    }
    return g;
  },
  mangrove(r) {
    const g = new THREE.Group();
    for (let k = 0; k < 4; k++) {
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.3, 4), flat('#6b4b35'));
      const a = k * Math.PI / 2 + r();
      root.position.set(Math.cos(a) * 0.08, 0.13, Math.sin(a) * 0.08); root.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(root);
    }
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.33, 0), flat('#2f7a52')); crown.position.y = 0.48; crown.scale.y = 0.75; g.add(crown);
    return g;
  },
  crystal(r) {
    const g = new THREE.Group();
    const cols = ['#6fd3c8', '#a58be0', '#8fe3f0'];
    for (let k = 0; k < 3; k++) {
      const h = 0.25 + r() * 0.35;
      const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), mat(cols[k], { flatShading: true, roughness: 0.1, metalness: 0.2, emissive: cols[k], emissiveIntensity: 0.5 }));
      c.scale.y = h / 0.1; c.position.set((r() - 0.5) * 0.3, h * 0.8, (r() - 0.5) * 0.3); c.rotation.z = (r() - 0.5) * 0.5; g.add(c);
    }
    return g;
  },
};
