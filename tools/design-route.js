// Like design-coins.js, but also tries other (long) routes as the intended answer.
// Usage: node tools/design-route.js <levelNumber> <K> [routesToTry]
import { LEVEL_DEFS } from '../src/levels.js';
import { buildLevel, solve } from '../src/core.js';
const [n, K, R = 40] = process.argv.slice(2).map(Number);
const L = buildLevel(LEVEL_DEFS[n - 1], n - 1);
const orig = new Set(L.coins.map(c => c.edge));
const all = solve(L, { coinEdges: [], keep: 1e6 }).paths.sort((a, b) => b.length - a.length).slice(0, R);
let best = null;
for (const route of all) {
  const cand = [];
  for (let k = 1; k < route.length; k++) {
    const e = L.edgeBetween(route[k - 1], route[k]), ed = L.edges[e];
    if (![ed.a, ed.b].some(v => v === L.start || v === L.station)) cand.push(e);
  }
  const cur = [];
  (function rec(s) {
    if (cur.length === K) {
      if (solve(L, { coinEdges: cur, limit: 2 }).count !== 1) return;
      const drops = cur.map((_, k) => solve(L, { coinEdges: cur.filter((_, j) => j !== k), limit: 999 }).count);
      if (Math.min(...drops) < 2) return;
      const kept = cur.filter(e => orig.has(e)).length;
      const sc = [kept, route.length, Math.min(...drops), drops.reduce((a, b) => a + b, 0)];
      // lexicographic: kept originals, then route length, then weakest coin, then total
      const i = best ? sc.findIndex((v, j) => v !== best.sc[j]) : -1;
      if (!best || (i >= 0 && sc[i] > best.sc[i])) best = { set: cur.slice(), route, sc, drops };
      return;
    }
    for (let i = s; i < cand.length; i++) { cur.push(cand[i]); rec(i + 1); cur.pop(); }
  })(0);
}
const nm = e => `['${L.nodes[L.edges[e].a].name}', '${L.nodes[L.edges[e].b].name}']`;
if (!best) console.log(`${L.name}: nothing found for K=${K}`);
else console.log(`${L.name} K=${K}: keeps ${best.sc[0]} original, route ${best.route.length} dots, drops ${best.drops.join(',')}\n  route: ${best.route.map(v => L.nodes[v].name).join(' ')}\n  coins: [${best.set.map(nm).join(', ')}]`);
