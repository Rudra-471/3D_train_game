// Verifies every level: no stray track crossings, no coins on the start/station
// stubs, and EXACTLY ONE route from START to STATION that collects every coin.
// Usage: npm run verify
import { LEVEL_DEFS } from '../src/levels.js';
import { buildLevel, solve, findCrossings } from '../src/core.js';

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
console.log(failures ? `\n${failures} level(s) need work.` : '\nAll 15 levels have exactly one winning route.');
process.exit(failures ? 1 : 0);
