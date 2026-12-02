// The park ring around each puzzle board: a running track with joggers, a bike
// path with cyclists and a two-lane road with toy cars. It sits on a lower
// terrace outside the board, so it frames the puzzle without covering any track.
import * as THREE from 'three';
import * as M from './models.js';

const { V2 } = M;

/** Closed rounded-rectangle loop (circular corners), counter-clockwise seen from above. */
function loop(cx, cz, hx, hz, rc, step = 0.12) {
  rc = Math.min(rc, hx - 0.01, hz - 0.01);
  const pts = [];
  const corners = [[hx - rc, hz - rc, 0], [-(hx - rc), hz - rc, Math.PI / 2], [-(hx - rc), -(hz - rc), Math.PI], [hx - rc, -(hz - rc), Math.PI * 1.5]];
  // walk: right side up, top-right corner, top side, ...
  const arcN = Math.max(6, Math.ceil((rc * Math.PI / 2) / step));
  corners.forEach(([ox, oz, a0], k) => {
    for (let i = 0; i <= arcN; i++) {
      const a = a0 + (i / arcN) * Math.PI / 2;
      pts.push(V2(cx + ox + Math.cos(a) * rc, cz + oz + Math.sin(a) * rc));
    }
    // straight to the next corner
    const [nx, nz, na] = corners[(k + 1) % 4];
    const end = V2(cx + nx + Math.cos(na) * rc, cz + nz + Math.sin(na) * rc);
    const last = pts[pts.length - 1];
    const n = Math.floor(last.distanceTo(end) / step);
    for (let i = 1; i < n; i++) pts.push(last.clone().lerp(end, i / n));
  });
  return pts;
}

/** Arc-length lookup on a closed polyline. */
function path(pts) {
  const cum = [0];
  for (let i = 1; i <= pts.length; i++) cum.push(cum[i - 1] + pts[i % pts.length].distanceTo(pts[i - 1]));
  const L = cum[pts.length];
  return {
    L,
    at(s, off = 0) {
      s = ((s % L) + L) % L;
      let lo = 0, hi = pts.length;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; cum[m] <= s ? (lo = m) : (hi = m); }
      const a = pts[lo], b = pts[hi % pts.length];
      const d = b.clone().sub(a).normalize();
      const p = a.clone().lerp(b, (s - cum[lo]) / (cum[hi] - cum[lo] || 1));
      // positive offset = outward (to the right of travel on a CCW loop)
      p.x += d.y * off; p.y -= d.x * off;
      return { p, d };
    },
  };
}

/** Dashes (or any small flat boxes) laid along a loop, as one instanced mesh. */
function dashes(pts, { len, gap, width, y, off = 0, color, h = 0.012 }) {
  const P = path(pts);
  const n = Math.floor(P.L / (len + gap));
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(len, h, width), M.mat(color, { roughness: 0.6 }), n);
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const { p, d } = P.at(i * (len + gap) + len / 2, off);
    o.position.set(p.x, y, p.y);
    o.rotation.set(0, Math.atan2(-d.y, d.x), 0);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  }
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * @param bounds {w, d, cx, cz} of the board slab (world units)
 * @param theme  level theme (board/accent colours)
 * @param seed   per-level random seed
 */
export function buildPark(bounds, theme, seed) {
  const r = M.rng(seed);
  const group = new THREE.Group();
  const { cx, cz } = bounds;
  const hx = bounds.w / 2, hz = bounds.d / 2;
  const R0 = 0.9;            // board corner radius
  const Y = -0.3;            // terrace surface, a step below the board
  const RUN = 0.72, BIKE = 1.86, ROAD = 3.16;   // lane centre distances from the board edge
  const RUN_W = 0.92, BIKE_W = 0.78, ROAD_W = 1.36;
  const EDGE = ROAD + ROAD_W / 2 + 0.42;

  // terrace: grass ring with a soil skirt, wider than the board
  const tw = (hx + EDGE) * 2, td = (hz + EDGE) * 2;
  const grassCol = new THREE.Color(theme.board).lerp(new THREE.Color('#9fd39a'), 0.45).getHexString();
  const grassHex = '#' + grassCol;
  const grass = M.grassTexture(grassHex);
  grass.repeat.set(0.28, 0.28);
  const terrace = (w, d, depth, color, y, map) => {
    const g = new THREE.ExtrudeGeometry(M.roundedRect(w, d, R0 + EDGE), { depth, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.06, bevelSegments: 3, curveSegments: 18 });
    g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, M.mat(map ? '#ffffff' : color, { roughness: 0.95, map }));
    m.position.set(cx, y, cz); m.receiveShadow = true;
    group.add(m);
    return m;
  };
  terrace(tw, td, 0.2, grassHex, Y - 0.06, grass);
  const soil = new THREE.Color(theme.board).lerp(new THREE.Color('#8a6448'), 0.66);
  terrace(tw - 0.1, td - 0.1, 0.5, soil, Y - 0.32, null);
  terrace(tw - 1.2, td - 1.2, 0.4, soil.clone().multiplyScalar(0.78), Y - 0.82, null).castShadow = false;

  const lane = d => loop(cx, cz, hx + d, hz + d, R0 + d);
  const strip = (pts, width, y, color, rough = 0.85) => {
    const m = new THREE.Mesh(M.ribbon(pts, width, y, true), M.mat(color, { roughness: rough }));
    m.receiveShadow = true; group.add(m); return m;
  };
  const line = (pts, off, y, color, w = 0.035) => {
    const P = path(pts), shifted = [];
    for (let s = 0; s < P.L; s += 0.12) shifted.push(P.at(s, off).p);
    return strip(shifted, w, y, color, 0.6);
  };

  // running track: terracotta with white lane lines and a start/finish line
  const runPts = lane(RUN);
  strip(runPts, RUN_W + 0.08, Y + 0.012, '#f3efe6');
  strip(runPts, RUN_W, Y + 0.018, '#d8664a', 0.9);
  for (const off of [-RUN_W / 2 + 0.04, 0, RUN_W / 2 - 0.04]) line(runPts, off, Y + 0.022, '#fff8ee');
  const runPath = path(runPts);
  {
    const { p, d } = runPath.at(runPath.L * 0.06);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
      const sq = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.006, RUN_W / 6), M.mat((i + j) % 2 ? '#22262b' : '#ffffff'));
      const ang = Math.atan2(-d.y, d.x);
      const across = (i - 2.5) * (RUN_W / 6), along = (j - 0.5) * 0.07;
      sq.position.set(p.x + d.x * along + d.y * across, Y + 0.026, p.y + d.y * along - d.x * across);
      sq.rotation.y = ang;
      group.add(sq);
    }
  }

  // bike path: blue with a dashed white centre line and painted bike marks
  const bikePts = lane(BIKE);
  strip(bikePts, BIKE_W + 0.08, Y + 0.012, '#e9eef2');
  strip(bikePts, BIKE_W, Y + 0.018, '#4f9fd9', 0.85);
  group.add(dashes(bikePts, { len: 0.22, gap: 0.2, width: 0.035, y: Y + 0.024, color: '#ffffff' }));
  const bikePath = path(bikePts);
  for (let k = 0; k < 8; k++) {
    const { p, d } = bikePath.at((k + 0.5) / 8 * bikePath.L, 0.2);
    const mark = new THREE.Group();
    for (const x of [-0.07, 0.07]) {
      const w = new THREE.Mesh(new THREE.RingGeometry(0.035, 0.05, 18).rotateX(-Math.PI / 2), M.mat('#ffffff'));
      w.position.x = x; mark.add(w);
    }
    mark.position.set(p.x, Y + 0.025, p.y); mark.rotation.y = Math.atan2(-d.y, d.x);
    group.add(mark);
  }

  // road: asphalt with kerbs, white edge lines and a dashed yellow centre
  const roadPts = lane(ROAD);
  strip(roadPts, ROAD_W + 0.14, Y + 0.012, '#d9d6cf');
  strip(roadPts, ROAD_W, Y + 0.02, '#4b5260', 0.95);
  for (const off of [-ROAD_W / 2 + 0.05, ROAD_W / 2 - 0.05]) line(roadPts, off, Y + 0.024, '#f4f4f0', 0.03);
  group.add(dashes(roadPts, { len: 0.3, gap: 0.24, width: 0.04, y: Y + 0.026, color: '#ffd23f' }));
  const roadPath = path(roadPts);

  // street lamps along the outside of the road, trees in the open corners
  for (let k = 0; k < 14; k++) {
    const { p, d } = roadPath.at((k + 0.25) / 14 * roadPath.L, ROAD_W / 2 + 0.2);
    const lamp = M.buildLamp();
    lamp.position.set(p.x, Y, p.y);
    lamp.rotation.y = Math.atan2(-d.y, d.x) + Math.PI / 2; // arm leans over the road
    group.add(lamp);
  }
  const decorTypes = theme.decor || ['bush'];
  const between = path(lane((BIKE + ROAD) / 2 - 0.05));
  for (let k = 0; k < 22; k++) {
    const { p } = between.at((k + r()) / 22 * between.L, (r() - 0.5) * 0.06);
    const piece = M.DECOR[['bush', 'flower'][k % 2]](r);
    piece.position.set(p.x, Y, p.y);
    piece.scale.setScalar(0.45 + r() * 0.2);
    piece.rotation.y = r() * 6;
    M.shadowAll(piece); group.add(piece);
  }
  for (const [sx, sz] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const piece = M.DECOR[decorTypes[Math.floor(r() * decorTypes.length)]](r);
    const k = (R0 + EDGE) * 0.42;
    piece.position.set(cx + sx * (hx + EDGE - k), Y, cz + sz * (hz + EDGE - k));
    piece.scale.setScalar(0.85);
    M.shadowAll(piece); group.add(piece);
  }

  // movers
  const movers = [];
  const add = (obj, P, s, speed, off) => {
    obj.group.scale.setScalar(obj.kind === 'car' ? 1.55 : 1.75);
    // generous invisible tap target, so small moving figures are easy to poke
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.45), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.4; obj.group.add(hit);
    group.add(obj.group);
    movers.push({ obj, P, s, speed, off, boost: 0, hop: 0, honk: 0 });
  };
  add(M.buildRunner(r, '#ff5a5f', '#2f4b7c'), runPath, runPath.L * 0.1, 1.05, -0.21);
  add(M.buildRunner(r, '#3ecf8e', '#33424a'), runPath, runPath.L * 0.55, 1.2, 0.21);
  add(M.buildCyclist(r, '#2f8cf0', '#ffd23f'), bikePath, bikePath.L * 0.3, 1.9, 0);
  add(M.buildCyclist(r, '#ff7a3d', '#c792ea'), bikePath, bikePath.L * 0.8, 1.6, 0);
  // two cars each way: outer lane runs with the loop, inner lane against it
  const cars = [['#ff5a5f', false], ['#ffd23f', true], ['#5ac8fa', false], ['#9b7ae0', false]];
  cars.forEach(([col, taxi], k) => {
    const outer = k < 2;
    add(M.buildCar(r, col, taxi), roadPath, roadPath.L * (k * 0.27 + 0.05), outer ? 2.8 : -2.5, outer ? 0.33 : -0.33);
  });

  const props = movers.map(m => [m.obj.group, m.obj.kind]);

  function update(dt, time) {
    for (const m of movers) {
      const v = m.speed * (1 + m.boost);
      const ds = v * dt;
      m.s += ds;
      const { p, d } = m.P.at(m.s, m.off);
      const dir = v >= 0 ? d : d.clone().negate();
      const g = m.obj.group;
      g.position.set(p.x, Y + 0.005 + m.hop, p.y);
      const want = Math.atan2(-dir.y, dir.x);
      let dy = want - g.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      g.rotation.y += dy * Math.min(1, dt * 12);
      m.obj.step(Math.abs(ds));
      m.boost *= Math.exp(-dt * 0.8);
      if (m.obj.kind === 'car') m.obj.lights.forEach(l => { l.material.emissiveIntensity = 1 + Math.max(0, m.honk) * 3; });
      m.honk -= dt;
    }
  }

  /** Called when the player taps one of the movers. */
  function poke(obj, gsap) {
    const m = movers.find(x => x.obj.group === obj);
    if (!m) return;
    m.boost = m.obj.kind === 'car' ? 1.4 : 1.8;
    if (m.obj.kind === 'car') {
      m.honk = 0.6;
      gsap.fromTo(obj.scale, { y: obj.scale.x * 0.8 }, { y: obj.scale.x, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
    } else {
      gsap.fromTo(m, { hop: 0 }, { keyframes: [{ hop: 0.35, duration: 0.22, ease: 'power2.out' }, { hop: 0, duration: 0.3, ease: 'bounce.out' }] });
    }
  }

  return { group, props, update, poke, extent: EDGE };
}
