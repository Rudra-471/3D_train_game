// Searches coin layouts for the Coin Target mode.
// For each level: place K valued coins (1, 2, 5, 7) so that EXACTLY ONE
// START→STATION route collects coins worth the target, while many routes come close
// and several coin combinations add up to the target on paper (so arithmetic alone
// doesn't solve it — the player has to find the combination the rails allow).
// Usage: node tools/design-targets.js [levelNumber]   → prints target defs as JSON
import { LEVEL_DEFS } from '../src/levels.js';
import { buildLevel } from '../src/core.js';

const TARGETS = [10, 15, 21, 22, 24, 25, 27, 29, 31, 33, 34, 36, 38, 40, 42];
const PLAN = {
  easy:   { K: 6,  sol: [2, 4], trials: 30000 },
  medium: { K: 8,  sol: [3, 5], trials: 40000 },
  hard:   { K: 10, sol: [4, 7], trials: 40000 },
};
const DENOMS = [1, 2, 5, 7];

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function allRoutes(L) {
  const out = [], vis = new Uint8Array(L.nodes.length), edges = [], nodes = [L.start];
  (function dfs(u) {
    if (u === L.station) { out.push({ edges: edges.slice(), nodes: nodes.slice() }); return; }
    for (const { to, edge } of L.adj[u]) if (!vis[to]) {
      vis[to] = 1; edges.push(edge); nodes.push(to); dfs(to); edges.pop(); nodes.pop(); vis[to] = 0;
    }
  })((vis[L.start] = 1, L.start));
  return out;
}

function design(i) {
  const def = LEVEL_DEFS[i];
  const L = buildLevel(def, i);
  const plan = PLAN[L.difficulty];
  const routes = allRoutes(L);
  const stubs = new Set([...L.adj[L.start], ...L.adj[L.station]].map(n => n.edge));
  const eligible = L.edges.filter(e => !stubs.has(e.i) && e.length > 150);
  const mid = eligible.map(e => { const p = e.points[24]; return { e: e.i, x: p[0], y: p[1] }; });
  const r = rng(1000 + i * 77);
  let best = null;
  for (const target of [TARGETS[i], TARGETS[i] + 1, TARGETS[i] - 1, TARGETS[i] + 2]) {
    for (let trial = 0; trial < plan.trials; trial++) {
      // pick K well-spaced edges
      const pick = [];
      for (let tries = 0; tries < 200 && pick.length < plan.K; tries++) {
        const m = mid[Math.floor(r() * mid.length)];
        if (pick.some(q => q.e === m.e || Math.hypot(q.x - m.x, q.y - m.y) < 120)) continue;
        pick.push(m);
      }
      if (pick.length < plan.K) continue;
      const vals = pick.map(() => DENOMS[Math.floor(r() * DENOMS.length)]);
      if (new Set(vals).size < (L.difficulty === 'easy' ? 3 : 4)) continue;
      const val = new Map(pick.map((p, k) => [p.e, vals[k]]));
      let hits = 0, sol = null, near = 0;
      for (const rt of routes) {
        let s = 0, c = 0;
        for (const e of rt.edges) { const v = val.get(e); if (v) { s += v; c++; } }
        if (s === target) { hits++; sol = { rt, c }; if (hits > 1) break; }
        else if (Math.abs(s - target) <= 3) near++;
      }
      if (hits !== 1) continue;
      if (sol.c < plan.sol[0] || sol.c > plan.sol[1]) continue;
      // coin subsets that hit the target on paper
      let subsets = 0;
      for (let mask = 1; mask < 1 << vals.length; mask++) {
        let s = 0; for (let k = 0; k < vals.length; k++) if (mask >> k & 1) s += vals[k];
        if (s === target) subsets++;
      }
      if (L.difficulty !== 'easy' && subsets < 2) continue;
      const score = near + subsets * (L.difficulty === 'easy' ? 1 : 6) + sol.c * 2;
      if (!best || score > best.score) best = { score, target, pick, vals, sol, near, subsets };
    }
    if (best) break;
  }
  if (!best) { console.error(`${i + 1} ${L.name}: no design found`); return null; }
  const name = n => L.nodes[n].name;
  const coins = best.pick.map((p, k) => {
    const e = L.edges[p.e];
    return [name(e.a), name(e.b), 0.5, best.vals[k]];
  });
  console.error(`${String(i + 1).padStart(2)} ${L.name.padEnd(22)} target ${best.target}  coins ${best.vals.join(',')}  ` +
    `route takes ${best.sol.c}  near-misses ${best.near}  paper-combos ${best.subsets}  routes ${routes.length}`);
  return { value: best.target, coins };
}

const only = process.argv[2] ? [+process.argv[2] - 1] : LEVEL_DEFS.map((_, i) => i);
const out = {};
for (const i of only) out[i] = design(i);
console.log(JSON.stringify(out));
