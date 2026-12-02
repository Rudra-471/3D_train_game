// Verifies every level: no stray track crossings, no coins on the start/station
// stubs, and EXACTLY ONE route from START to STATION that collects every coin.
// Usage: npm run verify
import { LEVEL_DEFS } from '../src/levels.js';
import { buildLevel, solve, solveTarget, findCrossings } from '../src/core.js';

let failures = 0;
LEVEL_DEFS.forEach((def, i) => {
  const L = buildLevel(def, i);
  const problems = [];
  const t0 = performance.now();
  const { count, paths } = solve(L, { limit: 50, keep: 1 });
  const ms = (performance.now() - t0).toFixed(1);
  if (count !== 1) problems.push(`${count >= 50 ? '50+' : count} winning routes (need exactly 1)`);
  const crossings = findCrossings(L);
  for (const [a, b] of crossings) {
    const n = e => `${L.nodes[L.edges[e].a].name}-${L.nodes[L.edges[e].b].name}`;
    problems.push(`tracks cross without a dot: ${n(a)} × ${n(b)}`);
  }
  for (const c of L.coins) {
    const e = L.edges[c.edge];
    if ([e.a, e.b].some(v => v === L.start || v === L.station)) problems.push('coin on a start/station stub');
  }
  const want = { easy: 4, medium: 5, hard: 6 }[L.difficulty];
  if (L.coins.length !== want) problems.push(`${L.difficulty} levels should have ${want} coins`);
  // medium/hard: every coin must matter — dropping any one coin must allow another route
  if (L.difficulty !== 'easy' && count === 1) {
    const all = L.coins.map(c => c.edge);
    all.forEach((_, k) => {
      if (solve(L, { coinEdges: all.filter((_, j) => j !== k), limit: 2 }).count < 2) problems.push(`coin ${k + 1} is redundant`);
    });
  }
  const route = paths[0] ? paths[0].map(v => L.nodes[v].name).join(' → ') : '—';
  const tag = problems.length ? 'FAIL' : ' ok ';
  console.log(`[${tag}] ${String(i + 1).padStart(2)} ${L.name.padEnd(22)} ${L.difficulty.padEnd(6)} ` +
    `dots ${String(L.nodes.length).padStart(2)}  tracks ${String(L.edges.length).padStart(2)}  coins ${L.coins.length}  (${ms} ms)`);
  if (process.argv.includes('-v') || problems.length) console.log(`        route: ${route}`);
  for (const p of problems) console.log(`        ✗ ${p}`);
  if (problems.length) failures++;
});

// ── Coin Target mode ──────────────────────────────────────────────────
// Exactly one route must collect coins worth the target. The fast solver is
// cross-checked by brute force over every simple START→STATION route.
console.log('\nCoin Target mode');
let prevTarget = 0;
LEVEL_DEFS.forEach((def, i) => {
  const L = buildLevel(def, i, 'target');
  const problems = [];
  const { count, paths } = solveTarget(L, { limit: 50 });
  if (count !== 1) problems.push(`${count >= 50 ? '50+' : count} routes hit the target (need exactly 1)`);
  const val = new Map(); L.coins.forEach(c => val.set(c.edge, (val.get(c.edge) || 0) + c.value));
  let brute = 0;
  const vis = new Uint8Array(L.nodes.length);
  (function dfs(u, sum) {
    if (u === L.station) { if (sum === L.target) brute++; return; }
    for (const { to, edge } of L.adj[u]) if (!vis[to]) { vis[to] = 1; dfs(to, sum + (val.get(edge) || 0)); vis[to] = 0; }
  })((vis[L.start] = 1, L.start), 0);
  if (brute !== count) problems.push(`brute force found ${brute} routes, solver ${count}`);
  for (const c of L.coins) {
    const e = L.edges[c.edge];
    if ([e.a, e.b].some(v => v === L.start || v === L.station)) problems.push('coin on a start/station stub');
    if (![1, 2, 5, 7].includes(c.value)) problems.push(`odd coin value ${c.value}`);
  }
  if (L.target <= prevTarget) problems.push('targets must rise level by level');
  prevTarget = L.target;
  const want = [10, 15, 21][i];
  if (want && L.target !== want) problems.push(`level ${i + 1} target should be ${want}`);
  const onRoute = paths[0] ? paths[0].slice(1).map((v, k) => L.edgeBetween(paths[0][k], v)) : [];
  const picked = L.coins.filter(c => onRoute.includes(c.edge)).map(c => c.value);
  const tag = problems.length ? 'FAIL' : ' ok ';
  console.log(`[${tag}] ${String(i + 1).padStart(2)} ${L.name.padEnd(22)} target ${String(L.target).padStart(2)}  ` +
    `board ${L.coins.map(c => c.value).join(',').padEnd(20)} answer ${picked.join('+')}`);
  for (const p of problems) console.log(`        ✗ ${p}`);
  if (problems.length) failures++;
});
console.log(failures ? `\n${failures} level(s) need work.` : '\nAll 30 puzzles (15 classic + 15 coin target) have exactly one winning route.');
process.exit(failures ? 1 : 0);
