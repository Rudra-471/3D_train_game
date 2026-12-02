import * as THREE from 'three';
import { gsap } from 'gsap';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { LEVEL_DEFS } from './levels.js';
import { buildLevel, solve, solveTarget } from './core.js';
import * as M from './models.js';
import { AudioEngine } from './audio.js';
import { createIntro } from './intro.js';
import { buildPark } from './lanes.js';

const { V2 } = M;

// ─────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────
// Two ways to play the same 15 boards: collect every coin, or hit an exact coin total.
const LEVEL_SETS = {
  classic: LEVEL_DEFS.map((d, i) => buildLevel(d, i, 'classic')),
  target: LEVEL_DEFS.map((d, i) => buildLevel(d, i, 'target')),
};
let LEVELS = LEVEL_SETS.classic;
const PX = 100;          // reference pixels per world unit
const PRE = 1.7;         // siding behind START where the train waits
const CAR_GAP = 0.98;    // locomotive ↔ wagon spacing
const ROUTE_COLOR = new THREE.Color('#2f8cf0');

const THEMES = {
  orchard:    { board: '#c4ebc9', bg: '#5bb8a6', accent: '#2f6b4f', decor: ['appleTree', 'bush', 'bush', 'flower'] },
  lighthouse: { board: '#d2efe9', bg: '#3fa6b3', accent: '#1f5d73', decor: ['rock', 'bush', 'lighthouse', 'rock'] },
  canyon:     { board: '#f6dcbd', bg: '#d98c5f', accent: '#8a3b22', decor: ['mesa', 'cactus', 'rock', 'cactus'] },
  meadow:     { board: '#ecdcf0', bg: '#a77fb5', accent: '#6a3f78', decor: ['flower', 'bush', 'flower', 'flower'] },
  lotus:      { board: '#cdeedd', bg: '#4fa98f', accent: '#2b6b57', decor: ['lily', 'lily', 'bush', 'flower'] },
  pine:       { board: '#d2e8d4', bg: '#4f8f6b', accent: '#2f5a43', decor: ['pine', 'pine', 'rock'] },
  river:      { board: '#d6eef1', bg: '#5aa6b8', accent: '#255b70', decor: ['pine', 'rock', 'bush'] },
  coral:      { board: '#f8edcf', bg: '#3fb5b0', accent: '#16656a', decor: ['palm', 'coral', 'rock'] },
  canal:      { board: '#e2e8eb', bg: '#6f8fa3', accent: '#36505f', decor: ['house', 'house', 'bush'] },
  peaks:      { board: '#e8e5f3', bg: '#6c6a9c', accent: '#46437a', decor: ['snowPine', 'rock', 'snowPine'] },
  honey:      { board: '#fbedc6', bg: '#e0a94a', accent: '#7a4c12', decor: ['hive', 'flower', 'bush'] },
  clock:      { board: '#e7e4f1', bg: '#5d5a8a', accent: '#45416f', decor: ['house', 'house', 'pine'] },
  mangrove:   { board: '#d5ead8', bg: '#3f7d63', accent: '#28553f', decor: ['mangrove', 'bush', 'mangrove'] },
  crystal:    { board: '#ece4f3', bg: '#4a4372', accent: '#5b4a8a', decor: ['crystal', 'crystal', 'rock'] },
  aurora:     { board: '#dfeaf1', bg: '#24405c', accent: '#2a4a68', decor: ['snowPine', 'snowPine', 'rock'] },
};
const INTRO_BG = '#5bb8a6';
const DIFF_LABEL = { easy: 'EASY', medium: 'MEDIUM', hard: 'HARD' };
const DIFF_BARS = { easy: 1, medium: 2, hard: 3 };
const NUM_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const STAR_SVG = '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>';

const $ = id => document.getElementById(id);
// Animations are timed in real seconds: never stretch them out when frames are slow.
gsap.ticker.lagSmoothing(0);
const audio = new AudioEngine();

// ─────────────────────────────────────────────────────────────────────
// Renderer, environment, post-processing
// ─────────────────────────────────────────────────────────────────────
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const DPR = Math.min(window.devicePixelRatio, 2);
renderer.setPixelRatio(DPR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;

const hemi = new THREE.HemisphereLight(0xffffff, 0xa8cfc0, 1.35);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff6e8, 2.3);
sun.position.set(-7, 16, 9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 12, bottom: -12, near: 1, far: 60 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
sun.shadow.radius = 4;
sun.shadow.blurSamples = 12;
scene.add(sun, sun.target);

const composer = new EffectComposer(renderer);
composer.setPixelRatio(DPR);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.4, 1.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// gradient sky that tweens between level themes
const skyCanvas = document.createElement('canvas');
skyCanvas.width = 2; skyCanvas.height = 256;
const skyTex = new THREE.CanvasTexture(skyCanvas);
skyTex.colorSpace = THREE.SRGBColorSpace;
scene.background = skyTex;
const sky = { color: new THREE.Color(INTRO_BG) };
function paintSky() {
  const ctx = skyCanvas.getContext('2d');
  const c = sky.color;
  const top = c.clone().lerp(new THREE.Color('#ffffff'), 0.32), mid = c.clone(), bot = c.clone().multiplyScalar(0.72);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#' + top.getHexString()); g.addColorStop(0.55, '#' + mid.getHexString()); g.addColorStop(1, '#' + bot.getHexString());
  ctx.fillStyle = g; ctx.fillRect(0, 0, 2, 256);
  skyTex.needsUpdate = true;
  document.body.style.backgroundColor = '#' + mid.getHexString();
  hemi.groundColor.copy(c).lerp(new THREE.Color('#ffffff'), 0.45);
}
function tweenSky(hex, duration = 1.2) {
  const from = sky.color.clone(), to = new THREE.Color(hex), o = { t: 0 };
  gsap.to(o, { t: 1, duration, ease: 'power2.inOut', onUpdate: () => { sky.color.copy(from).lerp(to, o.t); paintSky(); } });
}
paintSky();

// drifting clouds around and below the floating board
const clouds = new THREE.Group();
scene.add(clouds);
{
  const r = M.rng(99);
  for (let k = 0; k < 16; k++) {
    const c = M.buildCloud(r);
    const a = (k / 16) * Math.PI * 2 + r() * 0.3;
    const rad = 15 + r() * 10;
    const behind = Math.sin(a) < 0.15; // keep the space between camera and board clear
    c.position.set(Math.cos(a) * rad, behind ? -1 + r() * 4 : -4.5 - r() * 2.5, Math.sin(a) * rad * 0.8 - 2);
    c.scale.setScalar(1.2 + r() * 1.6);
    c.userData = { bob: r() * 6, speed: 0.15 + r() * 0.2 };
    clouds.add(c);
  }
}

const flock = [];
{
  const r = M.rng(42);
  for (let k = 0; k < 5; k++) {
    const b = M.buildBird();
    b.radius = 6 + r() * 6; b.height = 6 + r() * 2.5; b.speed = (0.18 + r() * 0.16) * (k % 3 ? 1 : -1);
    b.angle = r() * Math.PI * 2; b.phase = r() * 6; b.cx = (r() - 0.5) * 6; b.cz = (r() - 0.5) * 4;
    b.group.scale.setScalar(0.9 + r() * 0.3);
    scene.add(b.group); flock.push(b);
  }
}
function updateFlock(dt, time) {
  for (const b of flock) {
    b.angle += b.speed * dt;
    const x = b.cx + Math.cos(b.angle) * b.radius, z = b.cz + Math.sin(b.angle) * b.radius * 0.7;
    const dx = -Math.sin(b.angle) * Math.sign(b.speed), dz = Math.cos(b.angle) * 0.7 * Math.sign(b.speed);
    b.group.position.set(x, b.height + Math.sin(time * 0.8 + b.phase) * 0.3, z);
    b.group.rotation.y = Math.atan2(-dz, dx);
    const gliding = Math.sin(time * 0.4 + b.phase) > 0.55;
    b.flap(gliding ? 0.35 : time * 13 + b.phase);
  }
}

function setSize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  camera.aspect = w / h;
}

// ─────────────────────────────────────────────────────────────────────
// Effects: steam, sparkles, shockwave rings
// ─────────────────────────────────────────────────────────────────────
const fx = new THREE.Group();
scene.add(fx);
const smokeTex = M.smokeTexture();
const puffs = [];
function spawnPuff(pos, big = false) {
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, color: '#f3f5f7', transparent: true, opacity: 0.9, depthWrite: false }));
  m.material.rotation = Math.random() * Math.PI * 2;
  m.position.copy(pos);
  fx.add(m);
  puffs.push({ m, age: 0, life: big ? 2.2 : 1.4, vx: (Math.random() - 0.5) * 0.25, vz: (Math.random() - 0.5) * 0.25 - 0.1, s: big ? 1.6 : 1 });
}
const sparkGeo = new THREE.OctahedronGeometry(0.055, 0);
const sparks = [];
function burst(pos, colors, n = 14, speed = 2.2, life = 0.8, up = 2.5) {
  for (let k = 0; k < n; k++) {
    const col = colors[k % colors.length];
    const m = new THREE.Mesh(sparkGeo, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 3.5, transparent: true }));
    m.position.copy(pos);
    fx.add(m);
    const a = Math.random() * Math.PI * 2, sp = speed * (0.4 + Math.random() * 0.6);
    sparks.push({ m, age: 0, life: life * (0.7 + Math.random() * 0.6), v: new THREE.Vector3(Math.cos(a) * sp, up * (0.5 + Math.random()), Math.sin(a) * sp) });
  }
}
const ringGeo = new THREE.RingGeometry(0.22, 0.3, 40).rotateX(-Math.PI / 2);
function shockwave(pos, color = '#2f8cf0') {
  const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
  m.position.copy(pos);
  fx.add(m);
  gsap.to(m.scale, { x: 3.2, y: 3.2, z: 3.2, duration: 0.6, ease: 'power2.out' });
  gsap.to(m.material, { opacity: 0, duration: 0.6, ease: 'power1.out', onComplete: () => { fx.remove(m); m.material.dispose(); } });
}
function updateFx(dt) {
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i]; p.age += dt;
    const k = p.age / p.life;
    p.m.position.x += p.vx * dt; p.m.position.z += p.vz * dt; p.m.position.y += dt * 0.75;
    p.m.scale.setScalar(p.s * (0.32 + k * 1.25));
    p.m.material.rotation += dt * 0.6;
    p.m.material.opacity = 0.85 * (1 - k) * Math.min(1, k * 6 + 0.3);
    if (k >= 1) { fx.remove(p.m); p.m.material.dispose(); puffs.splice(i, 1); }
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i]; s.age += dt;
    s.v.y -= 6 * dt;
    s.m.position.addScaledVector(s.v, dt);
    s.m.rotation.x += dt * 6; s.m.rotation.y += dt * 5;
    s.m.material.opacity = Math.max(0, 1 - s.age / s.life);
    if (s.age >= s.life) { fx.remove(s.m); s.m.material.dispose(); sparks.splice(i, 1); }
  }
}

// ─────────────────────────────────────────────────────────────────────
// Level world
// ─────────────────────────────────────────────────────────────────────
let W = null;
let world = new THREE.Group();
scene.add(world);

function disposeWorld() {
  gsap.killTweensOf(world.position); gsap.killTweensOf(world.rotation);
  scene.remove(world);
  world.traverse(o => {
    if (o.geometry && !M.SHARED.has(o.geometry)) o.geometry.dispose();
    if (o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.forEach(m => { if (!M.SHARED.has(m)) { if (m.map && !m.map.userData.shared) m.map.dispose(); m.dispose(); } });
    }
  });
  world = new THREE.Group();
  scene.add(world);
  W = null;
}

function buildWorld(L) {
  disposeWorld();
  const theme = THEMES[L.theme];

  const start = L.nodes[L.start];
  const firstNb = L.nodes[L.adj[L.start][0].to];
  const dir = V2(firstNb.x - start.x, firstNb.y - start.y).normalize();
  const preEndPx = V2(start.x - dir.x * PRE * PX, start.y - dir.y * PRE * PX);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const grow = (x, y) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); };
  L.edges.forEach(e => e.points.forEach(([x, y]) => grow(x, y)));
  grow(preEndPx.x, preEndPx.y);
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  const toW = (x, y) => V2((x - cx) / PX, (y - cy) / PX);

  const edgePts = L.edges.map(e => e.points.map(([x, y]) => toW(x, y)));
  const edgeLen = edgePts.map(p => { let s = 0; for (let i = 1; i < p.length; i++) s += p[i].distanceTo(p[i - 1]); return s; });
  const nodeW = L.nodes.map(n => toW(n.x, n.y));
  const preEnd = toW(preEndPx.x, preEndPx.y);

  // station house: the side with the most free space (prefers behind the dot)
  const obstacles = [];
  edgePts.forEach(p => M.resample(p, 0.25).forEach(q => obstacles.push(q)));
  M.resample([preEnd, nodeW[L.start]], 0.25).forEach(q => obstacles.push(q));
  const clearance = p => obstacles.reduce((m, q) => Math.min(m, q.distanceTo(p)), Infinity);
  const sPos = nodeW[L.station];
  const stubNb = nodeW[L.adj[L.station][0].to];
  const sDir = sPos.clone().sub(stubNb).normalize();
  const cand = [V2(0, -0.95), V2(0, 0.95), V2(sDir.x, sDir.y), V2(-sDir.y * 0.95, sDir.x * 0.95), V2(sDir.y * 0.95, -sDir.x * 0.95)];
  let housePos = null, best = -1;
  for (const c of cand) {
    const p = sPos.clone().add(c);
    const score = clearance(p) - (c.y > 0 ? 0.15 : 0);
    if (score > best) { best = score; housePos = p; }
  }

  // board: grass slab on a soil base, like a toy diorama
  let bx0 = Infinity, bx1 = -Infinity, bz0 = Infinity, bz1 = -Infinity;
  for (const p of [...obstacles, housePos.clone().add(V2(0.7, 0.6)), housePos.clone().add(V2(-0.7, -0.6))]) {
    bx0 = Math.min(bx0, p.x); bx1 = Math.max(bx1, p.x); bz0 = Math.min(bz0, p.y); bz1 = Math.max(bz1, p.y);
  }
  const pad = 0.6;
  const bw = bx1 - bx0 + pad * 2, bd = bz1 - bz0 + pad * 2;
  const bcx = (bx0 + bx1) / 2, bcz = (bz0 + bz1) / 2;
  const slab = (w, d, depth, color, y, rough = 0.9, map = null) => {
    const g = new THREE.ExtrudeGeometry(M.roundedRect(w, d, 0.9), { depth, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.08, bevelSegments: 4, curveSegments: 14 });
    g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, M.mat(map ? '#ffffff' : color, { roughness: rough, map }));
    m.position.set(bcx, y, bcz); m.receiveShadow = true; m.castShadow = true;
    world.add(m);
    return m;
  };
  const grass = M.grassTexture(theme.board);
  grass.repeat.set(0.28, 0.28);
  slab(bw, bd, 0.24, theme.board, -0.08, 0.95, grass);
  const soilColor = new THREE.Color(theme.board).lerp(new THREE.Color('#8a6448'), 0.62);
  slab(bw - 0.12, bd - 0.12, 0.55, soilColor, -0.42, 1);
  const under = slab(bw - 0.9, bd - 0.9, 0.3, soilColor.clone().multiplyScalar(0.8), -1.05, 1);
  under.castShadow = false;

  // tracks
  const tracks = new THREE.Group(); world.add(tracks);
  const tb = new M.TrackBuilder(tracks, new THREE.Color(theme.board).multiplyScalar(0.86));
  edgePts.forEach(p => tb.add(p));
  tb.add([preEnd, nodeW[L.start]]);
  tb.finish();

  // buffer stop at the end of the siding
  const bs = M.buildBufferStop();
  bs.position.set(preEnd.x, 0, preEnd.y);
  bs.rotation.y = Math.atan2(-dir.y, dir.x);
  world.add(bs);

  // dots
  const dotGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.1, 32);
  const dotRingGeo = new THREE.TorusGeometry(0.22, 0.04, 8, 32).rotateX(Math.PI / 2);
  const cueGeo = new THREE.TorusGeometry(0.34, 0.045, 8, 40).rotateX(Math.PI / 2);
  const ringMat = M.mat('#2d3e45');
  const dots = nodeW.map((p, i) => {
    const g = new THREE.Group();
    const base = i === L.start || i === L.station ? 1.25 : 1;
    const m = M.mat('#ffffff', { roughness: 0.35 });
    g.add(new THREE.Mesh(dotGeo, m));
    const ring = new THREE.Mesh(dotRingGeo, ringMat); ring.position.y = 0.05; g.add(ring);
    g.position.set(p.x, 0.12, p.y);
    g.scale.setScalar(base);
    M.shadowAll(g);
    world.add(g);
    const cue = new THREE.Mesh(cueGeo, M.mat('#ffd23f', { emissive: '#ffc21a', emissiveIntensity: 3.2, transparent: true, opacity: 0.95 }));
    cue.position.set(p.x, 0.19, p.y); cue.visible = false; world.add(cue);
    return { group: g, mat: m, cue, base };
  });

  // station + labels
  const house = M.buildStation(theme.accent);
  house.position.set(housePos.x, 0, housePos.y);
  world.add(house);
  const stLabel = M.labelSprite('STATION', theme.accent);
  stLabel.position.set(housePos.x, 1.35, housePos.y);
  world.add(stLabel);
  const startLabel = M.labelSprite('START', theme.accent);
  const sp = nodeW[L.start];
  startLabel.position.set(sp.x, 0.05, sp.y + 0.62);
  startLabel.center.set(0.5, 0);
  world.add(startLabel);

  // coins
  const coins = L.coins.map((c, k) => {
    const built = M.buildCoin(L.mode === 'target' ? c.value : 0);
    const p = toW(c.x, c.y);
    built.glow.position.set(p.x, 0.09, p.y);
    world.add(built.group, built.glow);
    return { ...built, value: c.value, home: new THREE.Vector3(p.x, 0.82, p.y), edge: c.edge, t: c.t, collected: false, landed: false, flyId: 0, anim: 1, phase: k * 0.9, appear: 1, drop: 0, sAt: null, spin: 0 };
  });

  // scenery avoids tracks, coins and the station
  const r = M.rng(L.index * 7919 + 17);
  const blocked = obstacles.concat([housePos]);
  L.coins.forEach(c => blocked.push(toW(c.x, c.y)));
  const decor = [], decorPos = [];
  for (let tries = 0; tries < 900 && decor.length < 34; tries++) {
    const p = V2(bx0 - pad + 0.45 + r() * (bw - 0.9), bz0 - pad + 0.45 + r() * (bd - 0.9));
    if (blocked.reduce((m, q) => Math.min(m, q.distanceTo(p)), Infinity) < 0.85) continue;
    if (decorPos.some(d => d.distanceTo(p) < 0.85)) continue;
    const type = theme.decor[Math.floor(r() * theme.decor.length)];
    const piece = M.DECOR[type](r);
    piece.userData.s = 0.8 + r() * 0.45;
    piece.scale.setScalar(piece.userData.s);
    piece.position.set(p.x, 0, p.y);
    piece.rotation.y = r() * Math.PI * 2;
    M.shadowAll(piece);
    world.add(piece);
    decor.push(piece); decorPos.push(p);
  }

  // swaying grass tufts on open ground
  const tuftPts = [];
  for (let tries = 0; tries < 3000 && tuftPts.length < 240; tries++) {
    const p = V2(bx0 - pad + 0.35 + r() * (bw - 0.7), bz0 - pad + 0.35 + r() * (bd - 0.7));
    if (blocked.reduce((m, q) => Math.min(m, q.distanceTo(p)), Infinity) < 0.55) continue;
    if (p.distanceTo(housePos) < 1) continue;
    if (decorPos.some(d => d.distanceTo(p) < 0.35)) continue;
    tuftPts.push(p);
  }
  world.add(M.buildTufts(tuftPts, r));

  const loco = M.buildLocomotive();
  const wagon = M.buildWagon();
  world.add(loco.group, wagon.group);
  const props = new Map([[loco.group, 'train'], [wagon.group, 'wagon'], [house, 'station']]);
  decor.forEach(d => props.set(d, 'decor'));
  coins.forEach((c, k) => props.set(c.group, 'coin:' + k));

  // park ring around the board: running track, bike path and road with traffic
  const park = buildPark({ w: bw, d: bd, cx: bcx, cz: bcz }, theme, L.index * 31 + 5);
  world.add(park.group);
  park.props.forEach(([o, kind]) => props.set(o, kind));

  return {
    L, theme, edgePts, edgeLen, nodeW, preEnd, dots, coins, loco, wagon, house, labels: [stLabel, startLabel], decor, tracks, props, park,
    routeMeshes: new Map(), steps: [],
    bounds: { w: bw + 0.1, d: bd + 0.1, cx: bcx, cz: bcz },
    routeMat: M.mat(ROUTE_COLOR, { emissive: ROUTE_COLOR, emissiveIntensity: 0.45, roughness: 0.4 }),
    planMat: new THREE.MeshBasicMaterial({ color: ROUTE_COLOR, transparent: true, opacity: 0.32, depthWrite: false }),
    previewMat: new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.55, depthWrite: false }),
  };
}

/** Planned (translucent) and painted (solid, grows under the train) ribbons for one edge in one direction. */
function routeMesh(ei, fwd) {
  const key = ei + (fwd ? '>' : '<');
  let rm = W.routeMeshes.get(key);
  if (!rm) {
    const pts = M.resample(fwd ? W.edgePts[ei] : W.edgePts[ei].slice().reverse(), 0.08);
    const plan = new THREE.Mesh(M.ribbon(pts, 0.46, 0.077), W.planMat);
    const paint = new THREE.Mesh(M.ribbon(pts, 0.42, 0.081), W.routeMat);
    plan.renderOrder = 1; paint.renderOrder = 2;
    plan.visible = paint.visible = false;
    world.add(plan, paint);
    rm = { plan, paint, segs: paint.geometry.userData.segments };
    W.routeMeshes.set(key, rm);
  }
  return rm;
}

// ─────────────────────────────────────────────────────────────────────
// Route → train polyline
// ─────────────────────────────────────────────────────────────────────
function routePoly(route) {
  const pts = [W.preEnd.clone(), W.nodeW[W.L.start].clone()];
  for (let k = 1; k < route.length; k++) {
    const ei = W.L.edgeBetween(route[k - 1], route[k]);
    const e = W.L.edges[ei];
    const p = e.a === route[k - 1] ? W.edgePts[ei] : W.edgePts[ei].slice().reverse();
    for (let j = 1; j < p.length; j++) pts.push(p[j]);
  }
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
  return { pts, cum, length: cum[cum.length - 1] };
}
function polyPoint(poly, s) {
  const { pts, cum } = poly;
  const n = pts.length;
  if (s <= 0) return pts[0].clone().addScaledVector(pts[1].clone().sub(pts[0]).normalize(), s);
  if (s >= cum[n - 1]) return pts[n - 1].clone().addScaledVector(pts[n - 1].clone().sub(pts[n - 2]).normalize(), s - cum[n - 1]);
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; cum[m] <= s ? (lo = m) : (hi = m); }
  return pts[lo].clone().lerp(pts[hi], (s - cum[lo]) / (cum[hi] - cum[lo] || 1));
}
function polyAt(poly, s) {
  const a = polyPoint(poly, s - 0.12), b = polyPoint(poly, s + 0.12);
  return { p: polyPoint(poly, s), d: b.sub(a).normalize() };
}

// ─────────────────────────────────────────────────────────────────────
// Game state
// ─────────────────────────────────────────────────────────────────────
const store = {
  load() { try { return JSON.parse(localStorage.getItem('onelinerailway') || '{}'); } catch { return {}; } },
  save(d) { try { localStorage.setItem('onelinerailway', JSON.stringify(d)); } catch { /* private mode */ } },
};
const progress = Object.assign({ done: {}, best: {}, level: 0, music: true, sfx: true }, store.load());
progress.best = progress.best || {};
let gameMode = progress.gameMode === 'target' ? 'target' : 'classic';
LEVELS = LEVEL_SETS[gameMode];
/** Progress keys: classic levels use "0".."14", coin-target levels "t0".."t14". */
const pkey = i => (gameMode === 'target' ? 't' : '') + i;
const isDone = i => !!progress.done[pkey(i)];
const solvedCount = () => LEVELS.filter(L => isDone(L.index)).length;
const resumeLevel = () => (gameMode === 'target' ? progress.tlevel : progress.level) || 0;
function setGameMode(m) {
  gameMode = m === 'target' ? 'target' : 'classic';
  LEVELS = LEVEL_SETS[gameMode];
  progress.gameMode = gameMode; store.save(progress);
  syncModeUi();
}
audio.sfxOn = progress.sfx !== false;
audio.musicOn = progress.music !== false;

const state = {
  mode: 'intro', busy: false, level: 0, route: [], won: false, solution: null,
  hints: 0, hintNode: -1, arrivedNotice: false, hoverNode: -1, startedAt: 0, elapsed: 0,
  value: 0, exactShown: false, overShown: false,
};
const motion = { route: [], poly: null, s: PRE, target: PRE, pending: null, prevS: PRE, scripted: false };
let coinS = [];

/** Build a level and switch to it instantly (animations are layered on by enterLevel). */
function loadLevel(i) {
  i = (i + LEVELS.length) % LEVELS.length;
  gsap.killTweensOf(motion); gsap.killTweensOf(rig); gsap.killTweensOf(rig.focus);
  rig.dolly = 1; rig.focus.set(0, 0, 0);
  rig.zoom = rig.zoomGoal = 1; rig.pan.set(0, 0, 0); rig.panGoal.set(0, 0, 0); rig.follow = false;
  $('btnFollow').setAttribute('aria-pressed', 'false');
  state.level = i;
  if (gameMode === 'target') progress.tlevel = i; else progress.level = i;
  store.save(progress);
  const L = LEVELS[i];
  document.body.classList.toggle('mode-target', L.mode === 'target');
  W = buildWorld(L);
  state.solution = (L.mode === 'target' ? solveTarget(L) : solve(L)).paths[0];
  Object.assign(state, { won: false, hints: 0, hintNode: -1, hoverNode: -1, arrivedNotice: false, startedAt: performance.now(), elapsed: 0, value: 0, exactShown: false, overShown: false });
  state.route = [L.start];
  motion.route = [L.start];
  motion.poly = routePoly(motion.route);
  motion.s = motion.target = motion.prevS = PRE;
  motion.pending = null; motion.scripted = false;
  document.documentElement.style.setProperty('--accent', W.theme.accent);
  setMode('level');
  intro.group.visible = false;
  hideModalNow($('winModal'));
  updateHud(true);
  refreshRoute();
  placeTrain();
  fitCamera(true);
  return W;
}

function validNext() {
  if (!W) return [];
  const L = W.L, head = state.route[state.route.length - 1];
  if (state.won || head === L.station) return [];
  const used = new Set(state.route);
  return L.adj[head].filter(n => !used.has(n.to)).map(n => n.to);
}

function setRoute(route) {
  const old = state.route;
  state.route = route;
  state.arrivedNotice = false;
  state.hintNode = -1;
  const mr = motion.route;
  let shared = 0;
  while (shared < route.length && shared < mr.length && route[shared] === mr[shared]) shared++;
  const newPoly = routePoly(route);
  if (shared === route.length) {
    motion.target = newPoly.length;
    motion.pending = { route, poly: newPoly };
  } else {
    const sharedLen = routePoly(route.slice(0, shared)).length;
    if (motion.s > sharedLen) motion.s = sharedLen;
    motion.route = route; motion.poly = newPoly; motion.target = newPoly.length; motion.pending = null;
  }
  // feedback on the dot that changed
  const L = W.L, head = route[route.length - 1];
  if (route.length > old.length) {
    const d = W.dots[head];
    gsap.fromTo(d.group.scale, { x: d.base * 1.7, y: d.base * 2.2, z: d.base * 1.7 }, { x: d.base, y: d.base, z: d.base, duration: 0.7, ease: 'elastic.out(1.1, 0.35)' });
    shockwave(world.localToWorld(new THREE.Vector3(W.nodeW[head].x, 0.14, W.nodeW[head].y)));
    audio.pop(1 + Math.min(route.length, 20) * 0.025);
  } else if (route.length < old.length) {
    const gone = old[old.length - 1], d = W.dots[gone];
    gsap.fromTo(d.group.scale, { x: d.base * 0.6, y: d.base * 0.6, z: d.base * 0.6 }, { x: d.base, y: d.base, z: d.base, duration: 0.5, ease: 'back.out(3)' });
    audio.unpop();
  }
  refreshRoute();
  if (route.length > old.length && head !== L.station && validNext().length === 0) {
    toast('Dead end! Undo a step or reset to try another way.', true);
    audio.clang();
    shake(0.25);
    flashDot(head);
  }
}

function refreshRoute() {
  if (!W) return;
  const L = W.L;
  let acc = PRE;
  W.steps = [];
  for (let k = 1; k < state.route.length; k++) {
    const ei = L.edgeBetween(state.route[k - 1], state.route[k]);
    const fwd = L.edges[ei].a === state.route[k - 1];
    W.steps.push({ ei, fwd, start: acc, len: W.edgeLen[ei], node: state.route[k] });
    acc += W.edgeLen[ei];
  }
  const show = new Set(W.steps.map(s => s.ei + (s.fwd ? '>' : '<')));
  W.routeMeshes.forEach((rm, key) => { rm.plan.visible = rm.paint.visible = show.has(key); rm.plan.material = W.planMat; });
  W.steps.forEach(s => { const rm = routeMesh(s.ei, s.fwd); rm.plan.visible = rm.paint.visible = true; rm.plan.material = W.planMat; });
  // hover preview of the next piece of track
  const head = state.route[state.route.length - 1];
  const next = validNext();
  if (state.hoverNode >= 0 && next.includes(state.hoverNode)) {
    const ei = L.edgeBetween(head, state.hoverNode);
    const rm = routeMesh(ei, L.edges[ei].a === head);
    rm.plan.visible = true; rm.plan.material = W.previewMat;
  }
  const inRoute = new Set(state.route);
  W.dots.forEach((d, i) => {
    d.mat.color.set(inRoute.has(i) && i !== head ? ROUTE_COLOR : '#ffffff');
    d.mat.emissive.set(i === head ? ROUTE_COLOR : '#000000');
    d.mat.emissiveIntensity = i === head ? 0.35 : 0;
    d.cue.visible = next.includes(i);
  });
  const at = new Map(W.steps.map(s => [s.ei, s]));
  coinS = W.coins.map(c => {
    const s = at.get(c.edge);
    return s ? s.start + (s.fwd ? c.t : 1 - c.t) * s.len : null;
  });
  $('btnUndo').disabled = state.route.length <= 1 || state.won;
  $('btnReset').disabled = state.route.length <= 1 && !state.won;
}

// ─────────────────────────────────────────────────────────────────────
// Camera rig
// ─────────────────────────────────────────────────────────────────────
const rig = {
  target: new THREE.Vector3(), focus: new THREE.Vector3(), dist: 30, elev: 0.94, yaw: 0, dolly: 1,
  // free 3D orientation chosen by the player
  baseElev: 0.94, elevGoal: 0.94, yawGoal: 0, yawVel: 0, elevVel: 0, orbiting: false, introSpin: 0,
  zoom: 1, zoomGoal: 1, pan: new THREE.Vector3(), panGoal: new THREE.Vector3(), follow: false,
  par: new THREE.Vector2(), parGoal: new THREE.Vector2(), shake: new THREE.Vector3(),
};
function applyCamera() {
  const t = rig.target.clone().add(rig.focus).add(rig.pan);
  const d = rig.dist * rig.dolly * rig.zoom;
  camera.position.set(
    t.x + Math.sin(rig.yaw) * Math.cos(rig.elev) * d + rig.par.x + rig.shake.x,
    t.y + Math.sin(rig.elev) * d + rig.par.y + rig.shake.y,
    t.z + Math.cos(rig.yaw) * Math.cos(rig.elev) * d + rig.shake.z,
  );
  camera.lookAt(t);
}
const ZOOM_MIN = 0.38, ZOOM_MAX = 1.6;     // < 1 zooms in, > 1 pulls back to see the board from far
const ELEV_MIN = 0.26, ELEV_MAX = 1.52;    // from a low side view up to straight top-down
function clampPan(p, z) {
  if (!W) { p.set(0, 0, 0); return p; }
  const lim = Math.max(0.3, 1 - Math.min(z, 1)) * Math.max(W.bounds.w, W.bounds.d) * 0.55;
  p.x = THREE.MathUtils.clamp(p.x, -lim, lim); p.z = THREE.MathUtils.clamp(p.z, -lim, lim); p.y = 0;
  return p;
}
/** Zoom towards an anchor point on the ground (mouse position), like a map. */
function setZoom(z, anchor) {
  z = THREE.MathUtils.clamp(z, ZOOM_MIN, ZOOM_MAX);
  if (anchor && !rig.follow && z < rig.zoomGoal) {
    const center = rig.target.clone().add(rig.panGoal);
    const k = 1 - z / rig.zoomGoal;
    rig.panGoal.x += (anchor.x - center.x) * k; rig.panGoal.z += (anchor.z - center.z) * k;
  }
  rig.zoomGoal = z;
  clampPan(rig.panGoal, z);
}
/** Turn (yaw) and tilt (elevation) the view. */
function rotateBy(dYaw, dElev = 0) {
  rig.yawGoal += dYaw;
  rig.elevGoal = THREE.MathUtils.clamp(rig.elevGoal + dElev, ELEV_MIN, ELEV_MAX);
}
function stopFollow() {
  if (!rig.follow) return;
  rig.follow = false; $('btnFollow').setAttribute('aria-pressed', 'false');
}
function setFollow(on) {
  rig.follow = on;
  $('btnFollow').setAttribute('aria-pressed', String(on));
  if (on && rig.zoomGoal > 0.7) setZoom(0.58, null);
  if (on) toast('Camera follows the train. Drag the board or press F to stop.');
}
function resetView() {
  stopFollow();
  rig.zoomGoal = 1; rig.panGoal.set(0, 0, 0);
  rig.yawGoal = Math.round(rig.yaw / (Math.PI * 2)) * Math.PI * 2; // unwind the short way
  rig.elevGoal = rig.baseElev;
  rig.yawVel = rig.elevVel = 0;
}
function updateRig(dt) {
  // inertia after a flick
  const decay = Math.exp(-dt * 3.2);
  if (!rig.orbiting) {
    if (state.mode === 'intro') rig.introSpin += rig.yawVel * dt;
    else {
      rig.yawGoal += rig.yawVel * dt;
      rig.elevGoal = THREE.MathUtils.clamp(rig.elevGoal + rig.elevVel * dt, ELEV_MIN, ELEV_MAX);
    }
    rig.yawVel *= decay; rig.elevVel *= decay;
  }
  if (rig.follow && W) {
    const p = W.loco.group.getWorldPosition(new THREE.Vector3()).sub(rig.target);
    rig.panGoal.set(p.x, 0, p.z);
    clampPan(rig.panGoal, rig.zoomGoal);
  }
  const k = Math.min(1, dt * 7), kr = Math.min(1, dt * 10);
  rig.zoom += (rig.zoomGoal - rig.zoom) * k;
  rig.pan.lerp(rig.panGoal, k);
  if (state.mode === 'level') {
    rig.yaw += (rig.yawGoal - rig.yaw) * kr;
    rig.elev += (rig.elevGoal - rig.elev) * kr;
  }
}
function shake(amp) {
  gsap.fromTo(rig.shake, { x: amp, y: amp * 0.4 }, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.2)' });
}

function fitCamera(resetOrientation = false) {
  setSize();
  const w = window.innerWidth, h = window.innerHeight;
  const portrait = w / h < 0.85;
  camera.clearViewOffset();
  if (state.mode === 'intro') {
    rig.target.set(0, -0.4, 0); rig.focus.set(0, 0, 0);
    rig.elev = rig.elevGoal = portrait ? 0.62 : 0.5;
    rig.dist = portrait ? 36 : 24;
    // keep the island beside the title on wide screens, below it on phones
    if (portrait) camera.setViewOffset(w, h, 0, -h * 0.1, w, h);
    else camera.setViewOffset(w, h, -w * 0.2, h * 0.02, w, h);
    camera.updateProjectionMatrix();
    return;
  }
  if (!W) return;
  const elev = (portrait ? 66 : 60) * Math.PI / 180;
  rig.baseElev = elev;
  if (resetOrientation) { rig.elev = rig.elevGoal = elev; rig.yaw = rig.yawGoal = 0; rig.yawVel = rig.elevVel = 0; }
  world.rotation.y = portrait ? -Math.PI / 2 : 0;   // START at the top on phones
  const savedY = world.position.y, savedX = world.rotation.x, savedZ = world.rotation.z;
  world.position.y = 0; world.rotation.x = 0; world.rotation.z = 0;
  world.updateMatrixWorld(true);
  const top = document.querySelector('.hud-top').getBoundingClientRect().bottom + 8;
  const lowest = Math.min(document.querySelector('.toolbar').getBoundingClientRect().top, document.querySelector('.view-ctrl').getBoundingClientRect().top);
  const bottom = h - lowest + 8;
  const yTop = 1 - 2 * top / h, yBot = -1 + 2 * bottom / h;
  const { w: bw, d: bd, cx, cz } = W.bounds;
  const corners = [];
  for (const x of [cx - bw / 2, cx + bw / 2]) for (const z of [cz - bd / 2, cz + bd / 2]) for (const y of [-0.9, 1.2]) corners.push(world.localToWorld(new THREE.Vector3(x, y, z)));
  const target = world.localToWorld(new THREE.Vector3(cx, 0, cz));
  world.position.y = savedY; world.rotation.x = savedX; world.rotation.z = savedZ;
  world.updateMatrixWorld(true);
  const measure = d => {
    camera.position.set(target.x, Math.sin(elev) * d, target.z + Math.cos(elev) * d);
    camera.lookAt(target);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const c of corners) { const p = c.clone().project(camera); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
    return { x0, x1, y0, y1 };
  };
  let lo = 5, hi = 200;
  for (let k = 0; k < 40; k++) {
    const mid = (lo + hi) / 2, m = measure(mid);
    ((m.x1 - m.x0) <= 1.97 && (m.y1 - m.y0) <= (yTop - yBot) * 0.995) ? (hi = mid) : (lo = mid);
  }
  const m = measure(hi);
  const dx = -(m.x0 + m.x1) / 2, dy = (yTop + yBot) / 2 - (m.y0 + m.y1) / 2;
  camera.setViewOffset(w, h, -dx * w / 2, dy * h / 2, w, h);
  camera.updateProjectionMatrix();
  rig.target.copy(target); rig.dist = hi;
  const ext = Math.max(bw, bd) * 0.62 + 2 + (W.park ? W.park.extent : 0);
  Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext });
  sun.position.set(target.x - 7, 16, target.z + 9);
  sun.target.position.copy(target);
  sun.shadow.camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => { fitCamera(); });

// ─────────────────────────────────────────────────────────────────────
// Input
// ─────────────────────────────────────────────────────────────────────
const raycaster = new THREE.Raycaster();
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.12);
const ndc = new THREE.Vector2();
let dragging = false;

function nodeAtEvent(ev, radius) {
  const rect = canvas.getBoundingClientRect();
  ndc.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hit = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(plane, hit)) return -1;
  world.worldToLocal(hit);
  let best = -1, bd = radius;
  W.nodeW.forEach((p, i) => { const d = Math.hypot(p.x - hit.x, p.y - hit.z); if (d < bd) { bd = d; best = i; } });
  return best;
}

function tapNode(n, fromDrag) {
  if (!W || n < 0 || state.won || state.busy || state.mode !== 'level') return;
  const route = state.route;
  const head = route[route.length - 1];
  if (n === head) return;
  if (validNext().includes(n)) { setRoute([...route, n]); return; }
  const idx = route.indexOf(n);
  if (idx >= 0) {
    if (fromDrag && idx !== route.length - 2) return;
    setRoute(route.slice(0, idx + 1));
    return;
  }
  if (!fromDrag) {
    if (head === W.L.station) toast('The train is already at the station. Undo or reset to change the route.');
    else toast('Pick a glowing dot. It must be joined by track to the train\'s dot.');
    audio.bump();
    flashDot(n);
  }
}

const pointers = new Map();
let gesture = null;
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function setRay(ev) {
  const rect = canvas.getBoundingClientRect();
  ndc.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
}
function groundHit(ev) {
  setRay(ev);
  const hit = new THREE.Vector3();
  return raycaster.ray.intersectPlane(groundPlane, hit) ? hit : null;
}
function pickProp(ev) {
  if (!W) return null;
  setRay(ev);
  for (const h of raycaster.intersectObjects([...W.props.keys()], true)) {
    let o = h.object;
    while (o && !W.props.has(o)) o = o.parent;
    if (o) return { obj: o, kind: W.props.get(o) };
  }
  return null;
}

let coinTipShown = false;
function interactProp({ obj, kind }) {
  state.lastProp = kind;
  if (kind === 'train') {
    audio.whistle(false);
    W.loco.group.updateMatrixWorld();
    for (let k = 0; k < 4; k++) gsap.delayedCall(k * 0.1, () => W && spawnPuff(W.loco.chimneyTop.clone().applyMatrix4(W.loco.group.matrixWorld), true));
    gsap.fromTo(W.loco.body.scale, { x: 1.06, y: 0.84, z: 1.06 }, { x: 1, y: 1, z: 1, duration: 0.8, ease: 'elastic.out(1, 0.3)' });
  } else if (kind === 'wagon') {
    audio.rattle();
    gsap.fromTo(obj.rotation, { x: 0.14 }, { x: 0, duration: 0.7, ease: 'elastic.out(1.2, 0.2)' });
  } else if (kind === 'station') {
    audio.bell();
    gsap.fromTo(obj.scale, { x: 1.08, y: 0.86, z: 1.08 }, { x: 1, y: 1, z: 1, duration: 0.8, ease: 'elastic.out(1, 0.3)' });
    burst(obj.getWorldPosition(new THREE.Vector3()).setY(1.1), ['#ffffff', '#ffd23f', W.theme.accent], 10, 1.2, 0.8, 2);
  } else if (kind === 'decor') {
    audio.rustle();
    if (Math.random() < 0.5) gsap.delayedCall(0.25, () => audio.chirp());
    const s = obj.userData.s;
    gsap.fromTo(obj.rotation, { z: 0.3 }, { z: 0, duration: 1.1, ease: 'elastic.out(1.2, 0.22)' });
    gsap.fromTo(obj.scale, { x: s * 1.15, y: s * 0.8, z: s * 1.15 }, { x: s, y: s, z: s, duration: 0.9, ease: 'elastic.out(1, 0.3)' });
    burst(obj.getWorldPosition(new THREE.Vector3()).setY(0.7), ['#5fbf7f', '#8fd9a0', '#3f8f5f'], 8, 1.1, 0.7, 1.6);
  } else if (kind === 'car' || kind === 'cyclist' || kind === 'runner') {
    W.park.poke(obj, gsap);
    if (kind === 'car') audio.honk();
    else if (kind === 'cyclist') audio.ring();
    else audio.hup();
  } else if (kind.startsWith('coin')) {
    const c = W.coins[+kind.split(':')[1]];
    if (c.collected) return;
    audio.star(2);
    gsap.to(c, { spin: c.spin + Math.PI * 4, duration: 1, ease: 'power3.out' });
    if (!coinTipShown) {
      coinTipShown = true;
      toast(W.L.mode === 'target'
        ? `This coin is worth ${c.value}. The train collects it by riding over its track.`
        : 'Coins are collected when the train rides over their track. Plan a route through this one!');
    }
  }
}

function twoFinger() {
  const [a, b] = [...pointers.values()];
  return { d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
}
const orbitOrPan = ev => (ev.button === 2 || ev.button === 1 || ev.shiftKey) ? 'pan' : 'orbit';

canvas.addEventListener('pointerdown', ev => {
  audio.init();
  if (state.mode === 'intro') {
    // spin the title island
    canvas.setPointerCapture(ev.pointerId);
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    gesture = { type: 'orbit', x0: ev.clientX, y0: ev.clientY, lx: ev.clientX, ly: ev.clientY, lt: performance.now(), moved: false };
    rig.orbiting = true; rig.yawVel = 0;
    return;
  }
  if (!W || state.mode !== 'level') return;
  canvas.setPointerCapture(ev.pointerId);
  pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  if (pointers.size === 2) {
    // two fingers: pinch = zoom, twist = rotate, move = pan
    const f = twoFinger();
    gesture = { type: 'multi', d0: f.d, z0: rig.zoomGoal, ang: f.ang, last: groundHit({ clientX: f.mx, clientY: f.my }) };
    dragging = false; rig.orbiting = true;
    return;
  }
  const n = ev.button === 0 && !ev.shiftKey ? nodeAtEvent(ev, 0.6) : -1;
  if (n >= 0) {
    // the train parks on the route's head dot: a plain tap there means "poke the train"
    const head = state.route[state.route.length - 1];
    gesture = { type: 'route', x0: ev.clientX, y0: ev.clientY, moved: false, prop: n === head ? pickProp(ev) : null };
    dragging = true; tapNode(n, false); return;
  }
  const type = orbitOrPan(ev);
  gesture = { type, x0: ev.clientX, y0: ev.clientY, lx: ev.clientX, ly: ev.clientY, lt: performance.now(), moved: false,
    prop: ev.button === 0 ? pickProp(ev) : null, last: groundHit(ev) };
  if (type === 'orbit') { rig.orbiting = true; rig.yawVel = rig.elevVel = 0; }
});

canvas.addEventListener('pointermove', ev => {
  if (ev.pointerType === 'mouse') rig.parGoal.set((ev.clientX / innerWidth - 0.5) * 0.5, -(ev.clientY / innerHeight - 0.5) * 0.3);
  if (pointers.has(ev.pointerId)) pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

  if (gesture?.type === 'orbit') {
    if (!gesture.moved && Math.hypot(ev.clientX - gesture.x0, ev.clientY - gesture.y0) > 5) { gesture.moved = true; canvas.classList.add('grabbing'); }
    if (gesture.moved) {
      const dx = ev.clientX - gesture.lx, dy = ev.clientY - gesture.ly;
      const now = performance.now(), dtm = Math.max(8, now - gesture.lt) / 1000;
      const dYaw = -dx * 0.0065, dElev = dy * 0.005;
      if (state.mode === 'intro') { rig.introSpin += dYaw; rig.yawVel = dYaw / dtm; }
      else { stopFollow(); rotateBy(dYaw, dElev); rig.yaw += dYaw; rig.yawVel = dYaw / dtm; rig.elevVel = dElev / dtm; }
      gesture.lx = ev.clientX; gesture.ly = ev.clientY; gesture.lt = now;
    }
    return;
  }
  if (!W || state.mode !== 'level') return;
  if (gesture?.type === 'multi') {
    if (pointers.size >= 2) {
      const f = twoFinger();
      setZoom(gesture.z0 * gesture.d0 / Math.max(20, f.d), null);
      let dA = f.ang - gesture.ang;
      if (dA > Math.PI) dA -= Math.PI * 2; if (dA < -Math.PI) dA += Math.PI * 2;
      rotateBy(-dA); gesture.ang = f.ang;
      const hit = groundHit({ clientX: f.mx, clientY: f.my });
      if (hit && gesture.last) {
        stopFollow();
        rig.pan.x += gesture.last.x - hit.x; rig.pan.z += gesture.last.z - hit.z;
        clampPan(rig.pan, rig.zoom); rig.panGoal.copy(rig.pan);
        applyCamera(); camera.updateMatrixWorld();
        gesture.last = groundHit({ clientX: f.mx, clientY: f.my });
      }
    }
    return;
  }
  if (gesture?.type === 'pan') {
    if (!gesture.moved && Math.hypot(ev.clientX - gesture.x0, ev.clientY - gesture.y0) > 5) { gesture.moved = true; canvas.classList.add('grabbing'); stopFollow(); }
    if (gesture.moved && gesture.last) {
      const hit = groundHit(ev);
      if (hit) {
        rig.pan.x += gesture.last.x - hit.x; rig.pan.z += gesture.last.z - hit.z;
        clampPan(rig.pan, rig.zoom); rig.panGoal.copy(rig.pan);
        applyCamera(); camera.updateMatrixWorld();
        gesture.last = groundHit(ev);
      }
    }
    return;
  }
  if (gesture?.type === 'route' && !gesture.moved && Math.hypot(ev.clientX - gesture.x0, ev.clientY - gesture.y0) > 6) gesture.moved = true;
  const n = nodeAtEvent(ev, dragging ? 0.4 : 0.6);
  const next = validNext();
  const hov = n >= 0 && next.includes(n) ? n : -1;
  if (!dragging) {
    const overDot = n >= 0 && (next.includes(n) || state.route.includes(n));
    canvas.style.cursor = overDot || pickProp(ev) ? 'pointer' : 'grab';
  }
  if (hov !== state.hoverNode) {
    const prev = state.hoverNode;
    state.hoverNode = hov;
    if (prev >= 0) { const d = W.dots[prev]; gsap.to(d.group.scale, { x: d.base, y: d.base, z: d.base, duration: 0.25 }); }
    if (hov >= 0 && !dragging) { const d = W.dots[hov]; gsap.to(d.group.scale, { x: d.base * 1.3, y: d.base * 1.3, z: d.base * 1.3, duration: 0.35, ease: 'back.out(3)' }); audio.hover(); }
    refreshRoute();
  }
  if (dragging && n >= 0) tapNode(n, true);
});
function endPointer(ev) {
  pointers.delete(ev.pointerId);
  const g = gesture;
  if (g && (g.type === 'orbit' || g.type === 'pan' || g.type === 'route') && !g.moved && g.prop && W && !state.busy) interactProp(g.prop);
  // a slow release should not keep spinning
  if (g?.type === 'orbit' && performance.now() - g.lt > 80) rig.yawVel = rig.elevVel = 0;
  if (pointers.size === 0) { gesture = null; dragging = false; rig.orbiting = false; }
  else if (g?.type === 'multi') { gesture = null; rig.orbiting = false; }
  canvas.classList.remove('grabbing');
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', ev => {
  if (!W || state.mode !== 'level') return;
  ev.preventDefault();
  if (ev.ctrlKey) { setZoom(rig.zoomGoal * Math.exp(ev.deltaY * 0.01), groundHit(ev)); return; } // trackpad pinch
  setZoom(rig.zoomGoal * Math.exp(ev.deltaY * 0.0015), groundHit(ev));
}, { passive: false });

const flashes = [];
function flashDot(n) { flashes.push({ n, t: 0 }); }

// ─────────────────────────────────────────────────────────────────────
// HUD
// ─────────────────────────────────────────────────────────────────────
const counter = { v: 0 };
let slotsFilled = 0;
function splitChars(el, text) {
  el.innerHTML = '';
  el.setAttribute('aria-label', text);
  return [...text].map(ch => {
    const s = document.createElement('span');
    s.className = 'ch'; s.textContent = ch; s.setAttribute('aria-hidden', 'true');
    el.appendChild(s); return s;
  });
}
function updateHud(full) {
  const L = W.L;
  if (full) {
    $('puzzleNo').textContent = 'PUZZLE ' + String(L.index + 1).padStart(2, '0');
    splitChars($('levelName'), L.name);
    $('modeTag').textContent = L.mode === 'target' ? 'COIN TARGET' : 'ONE-LINE RAILWAY';
    if (L.mode === 'target') {
      const kinds = [...new Set(L.coins.map(c => c.value))].sort((a, b) => a - b);
      $('goal').innerHTML = `Reach the STATION with coins worth <b>exactly ${L.target}</b>.`;
      $('rules').textContent = `Coins on this board: ${kinds.join(' · ')}. Pick the right ones: any more or less and the station won't accept the load.`;
    } else {
      $('goal').textContent = `Go from START to STATION and collect all ${NUM_WORDS[L.coins.length]} coins.`;
      $('rules').textContent = 'Stay on the rails. Keep one continuous line. Never cross it or visit a dot twice.';
    }
    $('tTarget').textContent = L.target ?? '';
    targetHud.key = null;
    $('diffText').textContent = DIFF_LABEL[L.difficulty];
    const tier = LEVELS.filter(x => x.difficulty === L.difficulty);
    $('diffOf').textContent = `${tier.indexOf(L) + 1} of ${tier.length}`;
    $('diffBars').dataset.level = DIFF_BARS[L.difficulty];
    $('coinSlots').innerHTML = W.coins.map(() => `<span class="slot">${STAR_SVG}</span>`).join('');
    $('coinTotal').textContent = W.coins.length;
    gsap.killTweensOf(counter);
    counter.v = 0; slotsFilled = 0;
    $('coinGot').textContent = '0';
    $('timer').textContent = '0:00';
    document.title = `${L.name} · One-Line Railway`;
  }
}
/** Coin Target HUD: target, collected, remaining, plus a chip per coin in the wagon. */
const targetHud = { key: null, shown: 0 };
function setTargetHud(values) {
  const L = W.L, sum = values.reduce((a, b) => a + b, 0);
  const key = values.join(',');
  if (key === targetHud.key) return;
  const grew = targetHud.key !== null && values.length > (targetHud.key ? targetHud.key.split(',').length : 0);
  targetHud.key = key;
  const panel = $('targetPanel');
  panel.classList.toggle('exact', sum === L.target);
  panel.classList.toggle('over', sum > L.target);
  const left = L.target - sum;
  $('tLeftLabel').textContent = left < 0 ? 'Over by' : 'Left';
  $('tLeft').textContent = Math.abs(left);
  gsap.to(targetHud, { shown: sum, duration: 0.45, ease: 'power2.out', onUpdate: () => { $('tGot').textContent = Math.round(targetHud.shown); } });
  gsap.to('#tFill', { width: `${Math.min(100, (sum / L.target) * 100)}%`, duration: 0.5, ease: 'power2.out' });
  $('tChips').innerHTML = values.map(v => `<span class="chip v${v}">${v}</span>`).join('');
  if (grew) {
    const last = $('tChips').lastElementChild;
    if (last) gsap.fromTo(last, { scale: 1.9, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    gsap.fromTo('.tp-stats b', { scale: 1.35 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }
}
function setSlots(n) {
  if (n === slotsFilled) return;
  [...$('coinSlots').children].forEach((el, i) => {
    const on = i < n, was = el.classList.contains('on');
    el.classList.toggle('on', on);
    if (on && !was) gsap.fromTo(el, { scale: 1.8, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    if (!on && was) gsap.fromTo(el, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1.5, 0.2)' });
  });
  slotsFilled = n;
  gsap.to(counter, { v: n, duration: 0.4, ease: 'power2.out', onUpdate: () => { $('coinGot').textContent = Math.round(counter.v); } });
  gsap.fromTo('.coin-label b', { scale: 1.35 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
}

/** A 2D coin flies from the 3D coin up into its HUD slot. */
function flyCoinToHud(worldPos, slotIndex, onLand, value = 0) {
  const v = worldPos.clone().project(camera);
  const r = canvas.getBoundingClientRect();
  const x0 = r.left + (v.x + 1) / 2 * r.width, y0 = r.top + (1 - v.y) / 2 * r.height;
  const slot = value ? $('tGot') : $('coinSlots').children[Math.min(slotIndex, $('coinSlots').children.length - 1)];
  if (!slot) { onLand(); return; }
  const sr = slot.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'fly-coin' + (value ? ` valued v${value}` : ''); el.innerHTML = value ? `<span>${value}</span>` : STAR_SVG;
  $('flyLayer').appendChild(el);
  gsap.set(el, { x: x0, y: y0, scale: 0.4 });
  gsap.timeline({ onComplete: () => { el.remove(); onLand(); } })
    .to(el, { scale: 1.25, duration: 0.18, ease: 'back.out(3)' })
    .to(el, { x: sr.left + sr.width / 2, duration: 0.65, ease: 'power1.inOut' }, 0.12)
    .to(el, { y: sr.top + sr.height / 2, duration: 0.65, ease: 'back.in(1.6)' }, 0.12)
    .to(el, { scale: 0.85, rotate: 360, duration: 0.65, ease: 'power1.in' }, 0.12);
}

const toastEl = $('toast');
let toastTl = null;
function toast(msg, warn = false) {
  toastEl.textContent = msg;
  toastEl.classList.toggle('warn', warn);
  toastTl?.kill();
  toastTl = gsap.timeline()
    .fromTo(toastEl, { autoAlpha: 0, y: 24, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(2)' })
    .to(toastEl, { autoAlpha: 0, y: 10, duration: 0.3, ease: 'power1.in' }, '+=3');
}

function showModal(m) {
  m.hidden = false;
  gsap.fromTo(m, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
  gsap.fromTo(m.querySelector('.card'), { scale: 0.7, y: 40, rotate: -3 }, { scale: 1, y: 0, rotate: 0, duration: 0.6, ease: 'back.out(1.7)' });
  (m.querySelector('.btn-primary') || m.querySelector('button'))?.focus({ preventScroll: true });
}
function hideModal(m) {
  if (m.hidden) return Promise.resolve();
  return gsap.timeline({ onComplete: () => { m.hidden = true; } })
    .to(m.querySelector('.card'), { scale: 0.85, y: 20, duration: 0.22, ease: 'power2.in' })
    .to(m, { autoAlpha: 0, duration: 0.22 }, 0).then();
}
function hideModalNow(m) { m.hidden = true; gsap.set(m, { autoAlpha: 0 }); }

function thumbSvg(L) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  L.nodes.forEach(n => { minX = Math.min(minX, n.x); maxX = Math.max(maxX, n.x); minY = Math.min(minY, n.y); maxY = Math.max(maxY, n.y); });
  L.edges.forEach(e => e.points.forEach(([, y]) => { minY = Math.min(minY, y); maxY = Math.max(maxY, y); }));
  const pad = 70;
  const vb = `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`;
  const th = THEMES[L.theme];
  const paths = L.edges.map(e => `<polyline points="${e.points.filter((_, i) => i % 4 === 0 || i === e.points.length - 1).map(p => p.join(',')).join(' ')}"/>`).join('');
  const dots = L.nodes.map(n => `<circle cx="${n.x}" cy="${n.y}" r="${n.i === L.start || n.i === L.station ? 22 : 15}"/>`).join('');
  const coins = L.coins.map(c => L.mode === 'target'
    ? `<g><circle cx="${c.x}" cy="${c.y}" r="34" fill="${M.COIN_STYLE[c.value].body}" stroke="${M.COIN_STYLE[c.value].deep}"/><text x="${c.x}" y="${c.y + 15}" text-anchor="middle" font-size="44" font-weight="800" fill="${M.COIN_STYLE[c.value].ink}" stroke="none">${c.value}</text></g>`
    : `<circle cx="${c.x}" cy="${c.y}" r="26"/>`).join('');
  return `<svg class="thumb" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" style="background:${th.board}">
    <g fill="none" stroke="${th.accent}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".55">${paths}</g>
    <g fill="#fff" stroke="${th.accent}" stroke-width="7">${dots}</g>
    <g fill="#ffc83d" stroke="#b97f10" stroke-width="7">${coins}</g></svg>`;
}
const fmtTime = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// The picker can browse either mode; choosing a card switches the game to that mode.
let browseMode = 'classic';
function openLevels() {
  if (state.busy) return;
  audio.init(); audio.click();
  browseMode = gameMode;
  renderLevels();
  showModal($('levelModal'));
}
function renderLevels(animate = true) {
  const tiers = ['easy', 'medium', 'hard'];
  const set = LEVEL_SETS[browseMode];
  const key = i => (browseMode === 'target' ? 't' : '') + i;
  const solved = set.filter(L => progress.done[key(L.index)]).length;
  document.querySelectorAll('#levelsMode button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === browseMode)));
  $('overallText').textContent = `${solved} of ${set.length} ${browseMode === 'target' ? 'coin targets' : 'lines'} complete`;
  $('levelGrid').innerHTML = tiers.map(t => {
    const items = set.filter(L => L.difficulty === t).map(L => `
      <button class="lvl ${state.mode === 'level' && W && W.L === L ? 'current' : ''}" data-i="${L.index}" aria-label="Puzzle ${L.index + 1}: ${L.name}">
        ${thumbSvg(L)}
        ${progress.done[key(L.index)] ? '<span class="done"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span>' : ''}
        <div class="meta"><span class="num">PUZZLE ${String(L.index + 1).padStart(2, '0')}</span><span class="num">${L.mode === 'target' ? 'Target ' + L.target : L.coins.length + ' coins'}</span></div>
        <div class="name">${L.name}</div>
        <div class="best">${progress.best[key(L.index)] ? 'Best ' + fmtTime(progress.best[key(L.index)]) : '&nbsp;'}</div>
      </button>`).join('');
    const done = set.filter(L => L.difficulty === t && progress.done[key(L.index)]).length;
    return `<section class="tier"><h3><span class="bars" data-level="${DIFF_BARS[t]}"><i></i><i></i><i></i></span>${DIFF_LABEL[t]} · ${done}/5 solved</h3><div class="tier-grid">${items}</div></section>`;
  }).join('');
  const cards = $('levelGrid').querySelectorAll('.lvl');
  cards.forEach(b => {
    b.onclick = async () => { audio.click(); await hideModal($('levelModal')); setGameMode(browseMode); goToLevel(+b.dataset.i); };
    b.onmouseenter = () => audio.hover();
    b.onmousemove = e => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 14, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 14, y: -4, duration: 0.3 });
    };
    b.onmouseleave = () => gsap.to(b, { rotateX: 0, rotateY: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  });
  gsap.fromTo($('overallFill'), { width: 0 }, { width: `${(solved / set.length) * 100}%`, duration: 0.9, ease: 'power2.out', delay: animate ? 0.2 : 0 });
  gsap.from(cards, { y: 30, autoAlpha: 0, scale: 0.9, duration: 0.5, stagger: animate ? 0.035 : 0.015, ease: 'back.out(1.6)', delay: animate ? 0.1 : 0 });
}
document.querySelectorAll('#levelsMode button').forEach(b => b.addEventListener('click', () => {
  if (browseMode === b.dataset.mode) return;
  audio.click(); browseMode = b.dataset.mode; renderLevels(false);
}));

/** Mode switch on the title screen + labels that depend on the mode. */
function syncModeUi() {
  document.querySelectorAll('#introMode button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === gameMode)));
  const t = gameMode === 'target';
  $('introStep2').innerHTML = t ? '<b>Hit the target</b><small>exact coin total</small>' : '<b>Collect</b><small>every coin</small>';
  $('introSub').textContent = t
    ? 'Lay one line of track from START to the STATION. Coins are worth 1, 2, 5 or 7: pick up coins that add up to exactly the target, never visiting a dot twice.'
    : 'Lay one continuous line of track from START to the STATION. Pick up every coin on the way and never visit a dot twice.';
  if (state.mode === 'intro') {
    const solved = solvedCount(), resume = resumeLevel();
    $('introProgress').textContent = `${solved} of ${LEVELS.length} ${t ? 'coin targets' : 'lines'} complete`;
    $('playLabel').textContent = solved || resume ? `Continue · Puzzle ${String(resume + 1).padStart(2, '0')}` : 'Play';
    gsap.to('#introFill', { width: `${(solved / LEVELS.length) * 100}%`, duration: 0.6, ease: 'power2.out' });
  }
}
document.querySelectorAll('#introMode button').forEach(b => b.addEventListener('click', () => {
  audio.init(); audio.click();
  gsap.fromTo(b, { scale: 0.9 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.4)' });
  setGameMode(b.dataset.mode);
}));

// ─────────────────────────────────────────────────────────────────────
// Transitions (GSAP)
// ─────────────────────────────────────────────────────────────────────
const iris = $('iris');
function irisClose(color) {
  iris.style.background = color;
  return gsap.fromTo(iris, { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(75% at 50% 55%)', duration: 0.55, ease: 'power3.in' });
}
function irisOpen() {
  return gsap.fromTo(iris, { clipPath: 'circle(75% at 50% 55%)' }, { clipPath: 'circle(0% at 50% 55%)', duration: 0.7, ease: 'power3.out' });
}

function setMode(mode) {
  state.mode = mode;
  document.body.classList.toggle('is-intro', mode === 'intro');
  audio.setMode(mode === 'intro' ? 'intro' : 'game');
}

/** Animated entrance for a freshly built level. */
function enterLevel() {
  const L = W.L;
  const tl = gsap.timeline();
  tweenSky(W.theme.bg, 1.0);
  // board rises out of the clouds
  gsap.set(world.position, { y: -9 });
  gsap.set(world.rotation, { x: 0.35, z: -0.12 });
  tl.to(world.position, { y: 0, duration: 1.1, ease: 'back.out(1.15)' }, 0)
    .to(world.rotation, { x: 0, z: 0, duration: 1.3, ease: 'elastic.out(1, 0.6)' }, 0)
    .fromTo(rig, { dolly: 1.35 }, { dolly: 1, duration: 1.6, ease: 'power3.out' }, 0);
  // dots pop in as a wave spreading out from START
  const sp = W.nodeW[L.start];
  W.dots.map((d, i) => ({ d, k: W.nodeW[i].distanceTo(sp) })).forEach(({ d, k }) => {
    gsap.set(d.group.scale, { x: 0.001, y: 0.001, z: 0.001 });
    tl.to(d.group.scale, { x: d.base, y: d.base, z: d.base, duration: 0.5, ease: 'back.out(3)' }, 0.45 + k * 0.05);
  });
  // scenery grows
  W.decor.forEach((p, i) => {
    const s = p.userData.s;
    gsap.set(p.scale, { x: 0.001, y: 0.001, z: 0.001 });
    tl.to(p.scale, { x: s, y: s, z: s, duration: 0.8, ease: 'elastic.out(1, 0.45)' }, 0.6 + (i % 12) * 0.04);
  });
  // station drops onto its platform, labels pop
  gsap.set(W.house.position, { y: 4 });
  tl.to(W.house.position, { y: 0, duration: 0.9, ease: 'bounce.out' }, 0.7);
  W.labels.forEach(l => {
    const s = l.scale.clone();
    gsap.set(l.scale, { x: 0.001, y: 0.001 });
    tl.to(l.scale, { x: s.x, y: s.y, duration: 0.5, ease: 'back.out(2.5)' }, 1.3);
  });
  // coins fall in one after another
  W.coins.forEach((c, i) => {
    c.appear = 0; c.drop = 4;
    tl.to(c, { appear: 1, drop: 0, duration: 0.8, ease: 'bounce.out', onStart: () => audio.star(i) }, 1.1 + i * 0.12);
  });
  // train steams out of the buffer stop
  motion.scripted = true;
  motion.s = motion.prevS = CAR_GAP + 0.05;
  tl.to(motion, { s: PRE, duration: 1.5, ease: 'power2.out', onComplete: () => { motion.scripted = false; } }, 0.9);
  tl.call(() => audio.whistle(false), null, 1.0);
  // HUD + banner
  tl.add(levelBanner(), 0.15);
  tl.fromTo('.hud-top .glass', { y: -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' }, 1.2);
  tl.from('#levelName .ch', { y: 26, rotateX: -90, autoAlpha: 0, duration: 0.5, stagger: 0.02, ease: 'back.out(2)' }, 1.35);
  tl.fromTo('.toolbar', { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'back.out(1.6)' }, 1.4);
  tl.fromTo('.view-ctrl', { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: 'back.out(1.6)' }, 1.5);
  tl.call(() => { state.startedAt = performance.now(); });
  return tl;
}

function levelBanner() {
  const L = W.L;
  $('lcNum').textContent = 'PUZZLE ' + String(L.index + 1).padStart(2, '0');
  const chars = splitChars($('lcName'), L.name);
  $('lcMeta').textContent = L.mode === 'target' ? `${DIFF_LABEL[L.difficulty]} · COIN TARGET ${L.target}` : `${DIFF_LABEL[L.difficulty]} · ${L.coins.length} COINS`;
  const card = $('levelCard');
  return gsap.timeline()
    .set(card, { autoAlpha: 1, y: 0 })
    .fromTo('#lcNum', { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 })
    .fromTo(chars, { y: 60, autoAlpha: 0, rotate: () => gsap.utils.random(-25, 25) }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.6, stagger: 0.025, ease: 'back.out(2.2)' }, 0.1)
    .fromTo('#lcMeta', { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(2.5)' }, 0.45)
    .to(card, { y: -40, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, '+=0.75');
}

function exitLevel() {
  audio.whoosh(false);
  const tl = gsap.timeline();
  tl.to('.hud-top .glass', { y: -30, autoAlpha: 0, duration: 0.3, stagger: 0.05, ease: 'power2.in' }, 0)
    .to(world.position, { y: -10, duration: 0.6, ease: 'back.in(1.4)' }, 0)
    .to(world.rotation, { x: -0.3, z: 0.1, duration: 0.6, ease: 'power2.in' }, 0);
  return tl.then();
}

async function goToLevel(i) {
  if (state.busy) return;
  state.busy = true;
  audio.init();
  i = (i + LEVELS.length) % LEVELS.length;
  await hideModal($('winModal'));
  if (state.mode === 'intro') {
    await introOut(THEMES[LEVELS[i].theme].bg);
    loadLevel(i);
    irisOpen();
  } else {
    await exitLevel();
    loadLevel(i);
  }
  audio.whoosh(true);
  await enterLevel().then();
  state.busy = false;
  if (W.L.mode === 'target' && !progress.seenTarget) {
    progress.seenTarget = true; store.save(progress);
    toast(`Coin Target: collect coins worth exactly ${W.L.target}, then reach the station. Watch the Left counter.`);
  } else if (!solvedCount() && state.level === 0) toast('Tap the glowing dot next to the train to lay your first piece of track.');
  else if (!progress.seenControls) {
    progress.seenControls = true; store.save(progress);
    const touch = matchMedia('(pointer: coarse)').matches;
    toast(touch ? 'Drag to rotate the board · pinch to zoom · two fingers to move or twist'
                : 'Drag empty space to rotate · scroll to zoom · right-drag to move · Q/E and arrows work too');
  }
}

// ─────────────────────────────────────────────────────────────────────
// Intro screen
// ─────────────────────────────────────────────────────────────────────
const intro = createIntro({ spawnPuff, audio });
scene.add(intro.group);
const introTitleChars = [];
document.querySelectorAll('.intro-title .w').forEach(w => { introTitleChars.push(...splitChars(w, w.textContent)); });
const INTRO_BITS = '.intro-badge, .intro-sub, .intro-steps li, #introMode, .intro-actions > *, .intro-progress, .intro-hint, .intro-corner';

function introIn() {
  setMode('intro');
  intro.group.visible = true;
  tweenSky(INTRO_BG, 0.8);
  fitCamera();
  const solved = solvedCount();
  syncModeUi();
  gsap.set('#intro', { autoAlpha: 1 });
  gsap.killTweensOf(introTitleChars);
  const tl = gsap.timeline();
  tl.fromTo(intro.group.position, { y: -12 }, { y: 0, duration: 1.4, ease: 'back.out(1.1)' }, 0)
    .fromTo(intro.group.rotation, { y: -1.2 }, { y: 0, duration: 2, ease: 'power3.out' }, 0)
    .fromTo('.intro-badge', { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'back.out(2)' }, 0.3)
    .fromTo(introTitleChars, { y: -140, autoAlpha: 0, rotate: () => gsap.utils.random(-40, 40) },
      { y: 0, autoAlpha: 1, rotate: 0, duration: 0.9, stagger: 0.045, ease: 'bounce.out' }, 0.4)
    .fromTo('.intro-sub', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, 1.1)
    .fromTo('.intro-steps li', { y: 30, autoAlpha: 0, scale: 0.85 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.55, stagger: 0.1, ease: 'back.out(2)' }, 1.25)
    .fromTo('#introMode', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'back.out(2)' }, 1.42)
    .fromTo('.intro-actions > *', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(2)' }, 1.5)
    .fromTo('.intro-progress, .intro-hint, .intro-corner', { y: 0, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 1.8)
    .fromTo('#introFill', { width: 0 }, { width: `${(solved / LEVELS.length) * 100}%`, duration: 1, ease: 'power2.out' }, 1.9)
    // idle loop: the title letters ripple like a train going over them
    .call(() => {
      gsap.to(introTitleChars, { y: -7, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 1.6, stagger: { each: 0.05 } });
    }, null, 2.6);
  gsap.fromTo('.btn-play .shine', { left: '-60%' }, { left: '140%', duration: 1.1, ease: 'power2.inOut', repeat: -1, repeatDelay: 1.8, delay: 2 });
  return tl;
}

async function introOut(color) {
  audio.whoosh(true);
  gsap.killTweensOf(introTitleChars);
  const tl = gsap.timeline();
  tl.to(introTitleChars, { y: -120, autoAlpha: 0, rotate: () => gsap.utils.random(-30, 30), duration: 0.45, stagger: 0.02, ease: 'back.in(2)' }, 0)
    .to(INTRO_BITS, { y: 30, autoAlpha: 0, duration: 0.35, stagger: 0.03, ease: 'power2.in' }, 0)
    .to(rig, { dolly: 0.35, elev: 1.15, duration: 1.0, ease: 'power3.in' }, 0.1)
    .add(irisClose(color), 0.55);
  await tl.then();
  gsap.set('#intro', { autoAlpha: 0 });
  rig.dolly = 1;
}

async function goHome() {
  if (state.busy) return;
  state.busy = true;
  audio.click();
  await hideModal($('winModal'));
  await irisClose(INTRO_BG).then();
  disposeWorld();
  gsap.set('.hud-top .glass, .toolbar, .view-ctrl', { autoAlpha: 0 });
  gsap.killTweensOf(rig); gsap.killTweensOf(rig.focus);
  rig.dolly = 1; rig.focus.set(0, 0, 0);
  introIn();
  irisOpen();
  state.busy = false;
}

// ─────────────────────────────────────────────────────────────────────
// Actions
// ─────────────────────────────────────────────────────────────────────
function undo() {
  if (state.won || state.busy || state.route.length <= 1) return;
  setRoute(state.route.slice(0, -1));
}
function reset() {
  if (state.busy || !W) return;
  if (state.won) { goToLevel(state.level); return; }
  if (state.route.length <= 1) return;
  audio.whoosh(false);
  setRoute([W.L.start]);
}
function hint() {
  if (state.won || state.busy || !W) return;
  const sol = state.solution, route = state.route;
  let k = 0;
  while (k < route.length && route[k] === sol[k]) k++;
  state.hints++;
  if (k < route.length) {
    setRoute(route.slice(0, k));
    toast(W.L.mode === 'target'
      ? `That route can't add up to exactly ${W.L.target}. Rewound to the last dot on the right line.`
      : 'That route can\'t collect every coin. Rewound to the last dot on the right line.');
  }
  state.hintNode = sol[k];
  audio.hint();
  updateHintMarker(0);
  gsap.fromTo(hintMarker.scale, { x: 0.01, y: 0.01, z: 0.01 }, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
}

function syncToggles() {
  document.querySelectorAll('[data-toggle="music"]').forEach(b => b.classList.toggle('off', !audio.musicOn));
  document.querySelectorAll('[data-toggle="sfx"]').forEach(b => b.classList.toggle('off', !audio.sfxOn));
}
function toggle(kind) {
  audio.init();
  if (kind === 'music') { audio.setMusic(!audio.musicOn); progress.music = audio.musicOn; }
  else { audio.setSfx(!audio.sfxOn); progress.sfx = audio.sfxOn; audio.click(); }
  store.save(progress);
  syncToggles();
}
document.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => {
  gsap.fromTo(b, { scale: 0.8 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.4)' });
  toggle(b.dataset.toggle);
}));
syncToggles();

const press = (id, fn) => {
  const b = $(id);
  b.addEventListener('click', () => { audio.init(); gsap.fromTo(b, { scale: 0.86 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.4)' }); fn(); });
  b.addEventListener('mouseenter', () => audio.hover());
};
press('btnUndo', undo);
press('btnReset', reset);
press('btnHint', hint);
press('btnPrev', () => { audio.click(); goToLevel(state.level - 1); });
press('btnNext', () => { audio.click(); goToLevel(state.level + 1); });
press('btnLevels', openLevels);
press('btnHome', goHome);
press('btnReplay', () => { audio.click(); goToLevel(state.level); });
press('btnWinNext', () => { audio.click(); goToLevel(state.level + 1); });
press('btnPlay', () => { audio.click(); goToLevel(resumeLevel()); });
press('btnIntroLevels', openLevels);
press('btnZoomIn', () => setZoom(rig.zoomGoal * 0.75, null));
press('btnZoomOut', () => setZoom(rig.zoomGoal / 0.75, null));
press('btnFollow', () => setFollow(!rig.follow));
press('btnResetView', resetView);
press('btnRotL', () => rotateBy(Math.PI / 4));
press('btnRotR', () => rotateBy(-Math.PI / 4));
press('btnTopDown', () => { rig.elevGoal = rig.elevGoal > 1.35 ? rig.baseElev : ELEV_MAX; });
$('btnCloseLevels').onclick = () => { audio.click(); hideModal($('levelModal')); };
$('levelModal').addEventListener('click', e => { if (e.target === $('levelModal')) hideModal($('levelModal')); });
window.addEventListener('pointerdown', () => audio.init(), { once: true });

window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'escape') { hideModal($('levelModal')); return; }
  if (!$('levelModal').hidden) return;
  if (k === 'm') { toggle('music'); return; }
  if (k === 's') { toggle('sfx'); return; }
  if (state.mode === 'intro') {
    if ((k === 'enter' || k === ' ') && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); $('btnPlay').click(); }
    return;
  }
  if (k === 'z' || k === 'backspace') { e.preventDefault(); undo(); }
  else if (k === 'r') reset();
  else if (k === 'h') hint();
  else if (k === 'l') openLevels();
  else if (k === 'n') goToLevel(state.level + 1);
  else if (k === 'p') goToLevel(state.level - 1);
  else if (k === '+' || k === '=') setZoom(rig.zoomGoal * 0.75, null);
  else if (k === '-' || k === '_') setZoom(rig.zoomGoal / 0.75, null);
  else if (k === 'f') setFollow(!rig.follow);
  else if (k === '0') resetView();
  else if (k === 'arrowleft' || k === 'q') { e.preventDefault(); rotateBy(Math.PI / 8); }
  else if (k === 'arrowright' || k === 'e') { e.preventDefault(); rotateBy(-Math.PI / 8); }
  else if (k === 'arrowup') { e.preventDefault(); rotateBy(0, 0.12); }
  else if (k === 'arrowdown') { e.preventDefault(); rotateBy(0, -0.12); }
  else if (k === 't') rig.elevGoal = rig.elevGoal > 1.35 ? rig.baseElev : ELEV_MAX;
});

// ─────────────────────────────────────────────────────────────────────
// Win
// ─────────────────────────────────────────────────────────────────────
function win() {
  state.won = true;
  state.elapsed = performance.now() - state.startedAt;
  const prevBest = progress.best[pkey(state.level)];
  const newBest = !prevBest || state.elapsed < prevBest;
  progress.done[pkey(state.level)] = true;
  if (newBest) progress.best[pkey(state.level)] = Math.round(state.elapsed);
  store.save(progress);
  refreshRoute();
  audio.whistle(true);
  audio.fanfare();
  audio.setMode('win');
  const sp = world.localToWorld(new THREE.Vector3(W.nodeW[W.L.station].x, 0.6, W.nodeW[W.L.station].y));
  const colors = ['#ff5a5f', '#ffd23f', '#2f8cf0', '#3ecf8e', '#c792ea', '#ffffff'];
  const tl = gsap.timeline();
  for (let k = 0; k < 5; k++) tl.call(() => { if (W) { burst(sp, colors, 28, 3.4, 1.7, 4.8); shockwave(sp.clone().setY(0.15), colors[k]); } }, null, k * 0.22);
  W.loco.group.updateMatrixWorld();
  for (let k = 0; k < 6; k++) tl.call(() => W && spawnPuff(W.loco.chimneyTop.clone().applyMatrix4(W.loco.group.matrixWorld), true), null, k * 0.13);
  // the station does a happy squash and the camera eases in on it
  tl.to(W.house.scale, { keyframes: [{ x: 1.15, y: 0.8, z: 1.15, duration: 0.15 }, { x: 0.92, y: 1.2, z: 0.92, duration: 0.2 }, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' }] }, 0.1);
  const focus = sp.clone().sub(rig.target).multiplyScalar(0.35).setY(0);
  tl.to(rig.focus, { x: focus.x, y: focus.y, z: focus.z, duration: 1.4, ease: 'power2.inOut' }, 0)
    .to(rig, { dolly: 0.8, duration: 1.4, ease: 'power2.inOut' }, 0);
  const last = state.level === LEVELS.length - 1;
  const solvedAll = solvedCount() >= LEVELS.length;
  if (W.L.mode === 'target') {
    const picked = W.coins.filter(c => c.collected).sort((a, b) => a.sAt - b.sAt).map(c => c.value);
    $('winTitle').textContent = last && solvedAll ? 'All 15 targets hit!' : 'Exact amount!';
    $('winText').textContent = `${picked.join(' + ')} = ${W.L.target} on ${W.L.name}.`;
    $('winCoins').innerHTML = picked.map(v => `<span class="chip v${v}">${v}</span>`).join('');
  } else {
    $('winTitle').textContent = last && solvedAll ? 'All 15 lines complete!' : 'Station reached!';
    $('winText').textContent = `All ${W.coins.length} coins collected on ${W.L.name}.`;
    $('winCoins').innerHTML = W.coins.map(() => `<span class="slot on">${STAR_SVG}</span>`).join('');
  }
  $('statTime').textContent = fmtTime(state.elapsed);
  $('statDots').textContent = state.route.length;
  $('statHints').textContent = state.hints;
  $('bestChip').hidden = !(newBest && prevBest);
  $('btnWinNext').textContent = last ? 'Back to puzzle 1' : 'Next level';
  tl.call(() => {
    if (!state.won) return;
    showModal($('winModal'));
    const stars = [...$('winCoins').children];
    gsap.fromTo(stars, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(3)', delay: 0.3 });
    stars.forEach((_, i) => gsap.delayedCall(0.3 + i * 0.12, () => audio.star(i)));
    gsap.fromTo('.win-stats div', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.08, delay: 0.5 + stars.length * 0.12 });
    gsap.fromTo('.win-badge', { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.8, ease: 'elastic.out(1, 0.45)', delay: 0.15 });
  }, null, 1.5);
}

// ─────────────────────────────────────────────────────────────────────
// Per-frame update
// ─────────────────────────────────────────────────────────────────────
let puffTimer = 0, chuffDist = 0;
function placeTrain(time = 0) {
  const a = polyAt(motion.poly, motion.s);
  W.loco.group.position.set(a.p.x, 0.02, a.p.y);
  W.loco.group.rotation.y = Math.atan2(-a.d.y, a.d.x);
  const b = polyAt(motion.poly, motion.s - CAR_GAP);
  W.wagon.group.position.set(b.p.x, 0.02, b.p.y);
  W.wagon.group.rotation.y = Math.atan2(-b.d.y, b.d.x);
  const ds = motion.s - motion.prevS;
  W.loco.roll(ds, time, Math.abs(ds) > 1e-4);
  W.wagon.roll(ds);
  return ds;
}

let hintMarker = null;
function updateHintMarker(time) {
  if (!hintMarker) {
    const g = new THREE.Group();
    const pink = M.mat('#ff4f81', { emissive: '#ff2d6f', emissiveIntensity: 3 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 24), pink);
    cone.rotation.x = Math.PI; g.add(cone);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 8, 36).rotateX(Math.PI / 2), pink);
    ring.name = 'ring'; g.add(ring);
    hintMarker = M.shadowAll(g);
    scene.add(hintMarker);
  }
  const n = state.hintNode;
  hintMarker.visible = !!W && n >= 0 && !state.won && state.mode === 'level';
  if (hintMarker.visible) {
    const p = W.nodeW[n];
    const bob = Math.abs(Math.sin(time * 4)) * 0.3;
    hintMarker.position.copy(world.localToWorld(new THREE.Vector3(p.x, 0.85 + bob, p.y)));
    hintMarker.getObjectByName('ring').position.y = -0.62 - bob;
    hintMarker.rotation.y = time * 2;
  }
}

function tickLevel(dt, time) {
  // train: cruise, but catch up quickly if the player draws far ahead
  if (!motion.scripted) {
    const gap = motion.target - motion.s;
    if (Math.abs(gap) > 1e-4) {
      const v = Math.max(3.6, Math.abs(gap) * 2.2);
      motion.s += Math.sign(gap) * Math.min(Math.abs(gap), v * dt);
    } else if (motion.pending) {
      motion.route = motion.pending.route; motion.poly = motion.pending.poly; motion.pending = null;
    }
  }
  const prevS = motion.prevS;
  const ds = placeTrain(time);
  motion.prevS = motion.s;
  const moving = Math.abs(ds) > 1e-4;

  // steam + engine sounds
  puffTimer -= dt;
  if (puffTimer <= 0) {
    puffTimer = moving ? 0.1 : 0.6;
    W.loco.group.updateMatrixWorld();
    spawnPuff(W.loco.chimneyTop.clone().applyMatrix4(W.loco.group.matrixWorld));
  }
  chuffDist += Math.abs(ds);
  if (chuffDist > 0.42) { chuffDist = 0; audio.chuff(Math.min(1.2, 0.6 + Math.abs(ds / Math.max(dt, 1e-3)) * 0.08)); }
  for (const s of W.steps) {
    const b = s.start + s.len;
    if ((prevS < b && motion.s >= b) || (prevS > b && motion.s <= b)) audio.clack();
  }

  // paint the route under the train
  for (const s of W.steps) {
    const rm = routeMesh(s.ei, s.fwd);
    const f = Math.max(0, Math.min(1, (motion.s - s.start) / s.len));
    rm.paint.geometry.setDrawRange(0, Math.ceil(f * rm.segs) * 6);
  }

  // coins
  let arrivedCount = 0;
  W.coins.forEach((c, k) => {
    let should;
    if (coinS[k] != null) { should = motion.s >= coinS[k] - 0.02; c.sAt = coinS[k]; }
    else should = c.collected && !!motion.pending && c.sAt != null && motion.s >= c.sAt - 0.02;
    if (should !== c.collected) {
      c.collected = should; c.anim = 0;
      const id = ++c.flyId;
      c.landed = false;
      if (should) {
        const order = W.coins.filter(x => x.collected).length - 1;
        audio.coin(order);
        const wp = world.localToWorld(c.home.clone());
        burst(wp, ['#ffd23f', '#fff3b0', '#ffb000'], 16, 1.8, 0.8, 2.4);
        shockwave(wp.clone().setY(0.12), '#ffd23f');
        flyCoinToHud(wp, order, () => { if (c.flyId === id) c.landed = true; }, W.L.mode === 'target' ? c.value : 0);
      } else {
        audio.uncoin();
        gsap.fromTo(c, { appear: 0 }, { appear: 1, duration: 0.6, ease: 'back.out(3)' });
      }
    }
    if (c.collected && c.landed) arrivedCount++;
    c.anim = Math.min(1, c.anim + dt * 2.2);
    const g = c.group;
    if (!c.collected) {
      g.visible = true;
      g.position.copy(c.home);
      g.position.y += Math.sin(time * 2.2 + c.phase) * 0.06 + c.drop;
      c.inner.rotation.y = Math.sin(time * 1.4 + c.phase) * 0.5 + c.spin + rig.yaw - world.rotation.y;
      c.inner.rotation.x = -Math.max(0, rig.elev - 0.35) * 0.75;
      c.animate(time, c.phase);
      g.scale.setScalar(Math.max(0.001, c.appear));
      c.glow.visible = true;
      c.glow.material.opacity = (0.45 + Math.sin(time * 3 + c.phase) * 0.2) * c.appear;
      c.glow.scale.setScalar(1 + Math.sin(time * 3 + c.phase) * 0.1);
    } else if (c.anim < 1) {
      c.glow.visible = false;
      W.wagon.group.updateMatrixWorld();
      const target = world.worldToLocal(new THREE.Vector3(0, 0.5, 0).applyMatrix4(W.wagon.group.matrixWorld));
      const t = c.anim, e = t * t * (3 - 2 * t);
      g.position.lerpVectors(c.home, target, e);
      g.position.y += Math.sin(t * Math.PI) * 1.3;
      c.inner.rotation.y += dt * 16;
      g.scale.setScalar(1 - 0.6 * e);
    } else {
      g.visible = false; c.glow.visible = false;
    }
  });
  if (W.L.mode === 'target') targetFeedback();
  else setSlots(arrivedCount);
  W.park.update(dt, time);
  const inWagon = W.coins.filter(x => x.collected && x.anim >= 1).length;
  W.wagon.cargo.forEach((m, i) => { m.visible = i < inWagon; });

  // dot cues pulse
  const pulse = 1 + Math.sin(time * 5) * 0.12;
  W.dots.forEach(d => { if (d.cue.visible) { d.cue.scale.setScalar(pulse); d.cue.material.opacity = 0.7 + Math.sin(time * 5) * 0.25; } });
  for (let i = flashes.length - 1; i >= 0; i--) {
    const f = flashes[i]; f.t += dt;
    const d = W.dots[f.n];
    d.mat.emissive.set('#ff3b30');
    d.mat.emissiveIntensity = Math.max(0, 1.2 * (1 - f.t / 0.5));
    d.group.position.x = W.nodeW[f.n].x + Math.sin(f.t * 60) * 0.04 * (1 - f.t / 0.5);
    if (f.t >= 0.5) { d.mat.emissiveIntensity = 0; d.group.position.x = W.nodeW[f.n].x; flashes.splice(i, 1); refreshRoute(); }
  }
  W.house.getObjectByName('flag').rotation.y = Math.sin(time * 3) * 0.35;

  if (!state.won && !state.busy) $('timer').textContent = fmtTime(performance.now() - state.startedAt);

  // arrival at the station
  const head = state.route[state.route.length - 1];
  const arrived = !moving && !motion.pending && !motion.scripted && head === W.L.station && Math.abs(motion.target - motion.s) < 1e-3;
  if (arrived && !state.won && !state.arrivedNotice) {
    state.arrivedNotice = true;
    const got = W.coins.filter(c => c.collected).length;
    if (W.L.mode === 'target') {
      const T = W.L.target, sum = W.coins.filter(c => c.collected).reduce((a, c) => a + c.value, 0);
      if (sum === T) win();
      else {
        toast(sum < T
          ? `The station needs exactly ${T}, but the train only carries ${sum} (${T - sum} short). Undo or reset and pick other coins.`
          : `The train carries ${sum}, which is ${sum - T} over the target of ${T}. Undo or reset and drop a coin.`, true);
        audio.miss();
        shake(0.15);
        gsap.fromTo('#targetPanel', { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.5, 0.2)' });
      }
    } else if (got === W.coins.length) win();
    else {
      const miss = W.coins.length - got;
      toast(`The train reached the station but missed ${miss} coin${miss > 1 ? 's' : ''}. Undo or reset to try again.`, true);
      audio.miss();
      shake(0.15);
    }
  }
}

/** Coin Target: update the HUD and cheer (or warn) as the total changes. */
function targetFeedback() {
  const landed = W.coins.filter(c => c.collected && c.landed).sort((a, b) => a.sAt - b.sAt).map(c => c.value);
  setTargetHud(landed);
  const sum = landed.reduce((a, b) => a + b, 0), T = W.L.target;
  const head = state.route[state.route.length - 1];
  if (sum === T && !state.exactShown && !state.won) {
    state.exactShown = true;
    audio.exact();
    gsap.fromTo('#targetPanel', { scale: 1.08 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.35)' });
    if (head !== W.L.station) toast(`Exactly ${T}! Now run the train to the STATION without picking up another coin.`);
  } else if (sum !== T) state.exactShown = false;
  if (sum > T && !state.overShown) {
    state.overShown = true;
    audio.over();
    toast(`Over the target by ${sum - T}! Undo to drop the last coin, or reset.`, true);
  } else if (sum <= T) state.overShown = false;
}

let chirpT = 6;
// Adaptive quality: if frames stay slow, render at 1x resolution without bloom.
const perf = { ema: 16, slowFor: 0, lowered: false };
function adaptQuality(rawDt) {
  if (perf.lowered) return;
  perf.ema += (rawDt * 1000 - perf.ema) * 0.05;
  perf.slowFor = perf.ema > 40 ? perf.slowFor + rawDt : 0;
  if (perf.slowFor > 2) {
    perf.lowered = true;
    renderer.setPixelRatio(1);
    composer.setPixelRatio(1);
    bloom.enabled = false;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.map?.dispose(); sun.shadow.map = null;
    setSize();
  }
}
const timer = new THREE.Timer();
timer.connect(document);
renderer.setAnimationLoop(ts => {
  timer.update(ts);
  const rawDt = timer.getDelta();
  adaptQuality(rawDt);
  const dt = Math.min(rawDt, 0.05);
  const time = timer.getElapsed();
  if (state.mode === 'intro') {
    rig.yaw = Math.sin(time * 0.12) * 0.55 + rig.introSpin;
    intro.update(dt, time, audio.ready);
  } else if (W) {
    tickLevel(dt, time);
  }
  clouds.children.forEach(c => {
    c.position.y += Math.sin(time * 0.5 + c.userData.bob) * 0.002;
    c.position.x += c.userData.speed * dt * 0.3;
    if (c.position.x > 30) c.position.x = -30;
  });
  rig.par.lerp(rig.parGoal, 0.04);
  updateRig(dt);
  applyCamera();
  M.windTime.value = time;
  updateFlock(dt, time);
  chirpT -= dt;
  if (chirpT <= 0) { chirpT = 5 + Math.random() * 8; if (audio.ready && !document.hidden) audio.chirp(); }
  updateHintMarker(time);
  updateFx(dt);
  composer.render();
});

// ─────────────────────────────────────────────────────────────────────
// Boot
// ─────────────────────────────────────────────────────────────────────
gsap.set('.hud-top .glass, .toolbar, .view-ctrl', { autoAlpha: 0 });
gsap.set('.toast, #levelCard', { autoAlpha: 0 });
hideModalNow($('winModal'));
fitCamera();
introIn();

// Testing hook (used by tools/playtest.js)
window.__railway = {
  state, motion, rig, goToLevel, tapNode, solution: () => state.solution, get world() { return W; },
  get LEVELS() { return LEVELS; }, get gameMode() { return gameMode; }, setGameMode, LEVEL_SETS,
  screenOf(obj) {
    const v = obj.getWorldPosition(new THREE.Vector3()).project(camera), r = canvas.getBoundingClientRect();
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  },
  loadLevel(i) {
    gsap.set('#intro', { autoAlpha: 0 });
    gsap.set('.hud-top .glass, .toolbar, .view-ctrl', { autoAlpha: 1 });
    gsap.set(iris, { clipPath: 'circle(0% at 50% 55%)' });
    state.busy = false;
    return loadLevel(i);
  },
  project(n) {
    const p = W.nodeW[n], v = world.localToWorld(new THREE.Vector3(p.x, 0.12, p.y)).project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  },
};
