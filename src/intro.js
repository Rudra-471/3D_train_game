// Intro diorama: a floating island with a looping railway the toy train circles
// while the title screen is up.
import * as THREE from 'three';
import { gsap } from 'gsap';
import * as M from './models.js';

export function createIntro({ spawnPuff, audio }) {
  const group = new THREE.Group();
  const r = M.rng(2024);

  // island: grassy top, tapered soil underside, a few hanging rocks
  const top = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.2, 0.4, 56), M.mat('#c4ebc9', { roughness: 0.9 }));
  top.position.y = -0.2; top.receiveShadow = true; top.castShadow = true; group.add(top);
  const soilGeo = new THREE.CylinderGeometry(6.2, 2.6, 2.6, 28, 3);
  const p = soilGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < 1.2) { p.setX(i, p.getX(i) * (0.9 + r() * 0.2)); p.setZ(i, p.getZ(i) * (0.9 + r() * 0.2)); p.setY(i, p.getY(i) - r() * 0.3); }
  }
  soilGeo.computeVertexNormals();
  const soil = new THREE.Mesh(soilGeo, M.flat('#b98a62'));
  soil.position.y = -1.7; group.add(soil);
  const grassLip = new THREE.Mesh(new THREE.TorusGeometry(6.3, 0.12, 8, 64).rotateX(Math.PI / 2), M.flat('#9fd8a8'));
  grassLip.position.y = -0.38; group.add(grassLip);
  for (let k = 0; k < 7; k++) {
    const a = r() * Math.PI * 2, rad = 1 + r() * 2.5;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3 + r() * 0.5, 0), M.flat(['#a07552', '#8c6446', '#b58a64'][k % 3]));
    rock.position.set(Math.cos(a) * rad, -3.1 - r() * 0.8, Math.sin(a) * rad);
    group.add(rock);
  }

  // looping railway (a rounded "pill" so the camera sees straights and curves)
  const loop = [];
  const N = 180;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const x = Math.cos(t) * 4.3, z = Math.sin(t) * 2.5 + Math.sin(2 * t) * 0.35;
    loop.push(M.V2(x, z));
  }
  const tb = new M.TrackBuilder(group, '#a9d6b0');
  tb.add(loop, true);
  tb.finish();
  const cum = [0];
  for (let i = 1; i <= N; i++) cum.push(cum[i - 1] + loop[i % N].distanceTo(loop[i - 1]));
  const L = cum[N];
  const at = s => {
    s = ((s % L) + L) % L;
    let i = 1; while (cum[i] < s) i++;
    const a = loop[i - 1], b = loop[i % N], f = (s - cum[i - 1]) / (cum[i] - cum[i - 1]);
    return { p: a.clone().lerp(b, f), d: b.clone().sub(a).normalize() };
  };

  // dots along the loop, echoing the puzzle boards
  const dotGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.1, 28);
  const ringGeo = new THREE.TorusGeometry(0.19, 0.035, 8, 32).rotateX(Math.PI / 2);
  for (let k = 0; k < 8; k++) {
    const q = at((k / 8) * L).p;
    const d = new THREE.Mesh(dotGeo, M.mat(k % 3 === 0 ? '#2f8cf0' : '#ffffff', { roughness: 0.4 }));
    d.position.set(q.x, 0.12, q.y); d.castShadow = true; group.add(d);
    const ring = new THREE.Mesh(ringGeo, M.mat('#2d3e45')); ring.position.set(q.x, 0.17, q.y); group.add(ring);
  }

  // coins that hop when the train passes
  const coins = [];
  for (let k = 0; k < 5; k++) {
    const s = ((k + 0.5) / 5) * L;
    const q = at(s).p;
    const c = M.buildCoin();
    c.group.position.set(q.x, 0.8, q.y);
    c.inner.rotation.x = -0.4;
    c.glow.position.set(q.x, 0.06, q.y);
    group.add(c.group, c.glow);
    coins.push({ c, s, hop: 0, phase: k });
  }

  // station, scenery
  const st = M.buildStation('#2f6b4f');
  st.position.set(0, 0, -0.05); st.scale.setScalar(1.1); group.add(st);
  const decorTypes = ['appleTree', 'pine', 'bush', 'flower', 'rock', 'bush', 'pine', 'house'];
  for (let k = 0; k < 26; k++) {
    const a = (k / 26) * Math.PI * 2 + r() * 0.2;
    const rad = 5.1 + r() * 0.8;
    const piece = M.DECOR[decorTypes[k % decorTypes.length]](r);
    piece.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad * 0.95);
    piece.rotation.y = r() * 6;
    piece.scale.setScalar(0.9 + r() * 0.4);
    M.shadowAll(piece); group.add(piece);
  }
  for (const [x, z] of [[-2.2, 0.6], [2.3, -0.5], [-1.2, -1.1], [1.6, 1.0]]) {
    const b = M.DECOR.flower(r); b.position.set(x, 0, z); group.add(b);
  }

  // swaying grass on the island, kept off the track and the station
  const tufts = [];
  for (let k = 0; k < 2500 && tufts.length < 220; k++) {
    const a = r() * Math.PI * 2, rad = Math.sqrt(r()) * 5.9;
    const q = M.V2(Math.cos(a) * rad, Math.sin(a) * rad);
    if (q.length() < 1.3) continue;
    if (loop.some(lp => lp.distanceTo(q) < 0.6)) continue;
    tufts.push(q);
  }
  group.add(M.buildTufts(tufts, r));

  const loco = M.buildLocomotive(), wagon = M.buildWagon();
  group.add(loco.group, wagon.group);
  wagon.cargo.slice(0, 3).forEach(c => { c.visible = true; });

  let s = 2, prevS = 2, puffT = 0, chuffD = 0;
  const speed = 2.3;
  return {
    group,
    update(dt, time, active) {
      if (!group.visible) return;
      s += speed * dt;
      const a = at(s), b = at(s - 0.98);
      loco.group.position.set(a.p.x, 0.02, a.p.y);
      loco.group.rotation.y = Math.atan2(-a.d.y, a.d.x);
      wagon.group.position.set(b.p.x, 0.02, b.p.y);
      wagon.group.rotation.y = Math.atan2(-b.d.y, b.d.x);
      loco.roll(s - prevS, time, true);
      wagon.roll(s - prevS);
      puffT -= dt;
      if (puffT <= 0) {
        puffT = 0.16;
        loco.group.updateMatrixWorld();
        spawnPuff(loco.chimneyTop.clone().applyMatrix4(loco.group.matrixWorld));
      }
      chuffD += s - prevS;
      if (active && chuffD > 0.75) { chuffD = 0; audio.chuff(0.45); }
      // coins: bob, and do a happy spin-hop as the train goes by
      for (const k of coins) {
        const passed = ((prevS - k.s) % L + L) % L > ((s - k.s) % L + L) % L;
        if (passed) {
          gsap.fromTo(k, { hop: 0 }, { hop: 1, duration: 0.9, ease: 'power1.out' });
          gsap.to(k.c.inner.rotation, { y: `+=${Math.PI * 4}`, duration: 0.9, ease: 'power3.out' });
        }
        k.c.group.position.y = 0.8 + Math.sin(time * 2 + k.phase) * 0.06 + Math.sin(k.hop * Math.PI) * 0.7;
        k.c.animate(time, k.phase);
      }
      st.getObjectByName('flag').rotation.y = Math.sin(time * 3) * 0.35;
      prevS = s;
    },
  };
}
