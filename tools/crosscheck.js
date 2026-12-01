// Cross-checks the pruned solver against plain brute-force enumeration.
import { LEVEL_DEFS } from '../src/levels.js';
import { buildLevel, solve } from '../src/core.js';
function brute(L, coinEdges) {
  const req = new Set(coinEdges); let count = 0, total = 0;
  const vis = new Uint8Array(L.nodes.length); vis[L.start] = 1; const used = [];
  (function dfs(u) {
    if (u === L.station) { total++; if ([...req].every(e => used.includes(e))) count++; return; }
    for (const { to, edge } of L.adj[u]) if (!vis[to]) { vis[to] = 1; used.push(edge); dfs(to); used.pop(); vis[to] = 0; }
  })(L.start);
  return { count, total };
}
LEVEL_DEFS.forEach((d, i) => {
  const L = buildLevel(d, i);
  const coins = L.coins.map(c => c.edge);
  const b = brute(L, coins), s = solve(L, { coinEdges: coins });
  const drop = coins.map((_, k) => solve(L, { coinEdges: coins.filter((_, j) => j !== k) }).count);
  console.log(`${String(i + 1).padStart(2)} ${L.name.padEnd(22)} all routes ${String(b.total).padStart(9)}  brute ${b.count}  solver ${s.count}  ${b.count === s.count ? 'match' : 'MISMATCH'}  | minus one coin: ${drop.join(',')}`);
});
