// Searches for a coin set of size K on the level's winning route where
//  (1) the route is the ONLY winning route, and
//  (2) every coin is essential: removing any single coin allows another route.
// Prefers sets that keep the most original coin spots, then the most alternatives per coin.
// Usage: node tools/design-coins.js <levelNumber> <K>
import { LEVEL_DEFS } from '../src/levels.js';
import { buildLevel, solve } from '../src/core.js';
const [n, K] = process.argv.slice(2).map(Number);
const L = buildLevel(LEVEL_DEFS[n - 1], n - 1);
const orig = new Set(L.coins.map(c => c.edge));
const route = solve(L).paths[0];
const cand = [];
for (let k = 1; k < route.length; k++) {
  const e = L.edgeBetween(route[k - 1], route[k]), ed = L.edges[e];
  if (![ed.a, ed.b].some(v => v === L.start || v === L.station)) cand.push(e);
}
let best = null, checked = 0;
const cur = [];
(function rec(s) {
  if (cur.length === K) {
    checked++;
    const kept = cur.filter(e => orig.has(e)).length;
    if (best && kept < best.kept) return;
    if (solve(L, { coinEdges: cur, limit: 2 }).count !== 1) return;
    const drops = cur.map((_, k) => solve(L, { coinEdges: cur.filter((_, j) => j !== k), limit: 999 }).count);
    if (Math.min(...drops) < 2) return;
    const sc = [kept, Math.min(...drops), drops.reduce((a, b) => a + b, 0)];
    if (!best || sc[0] > best.kept || (sc[0] === best.kept && (sc[1] > best.sc[1] || (sc[1] === best.sc[1] && sc[2] > best.sc[2]))))
      best = { set: cur.slice(), kept, sc, drops };
    return;
  }
  for (let i = s; i < cand.length; i++) { cur.push(cand[i]); rec(i + 1); cur.pop(); }
})(0);
const nm = e => `['${L.nodes[L.edges[e].a].name}', '${L.nodes[L.edges[e].b].name}']`;
if (!best) console.log(`${L.name}: no fully-essential set of ${K} on this route (${checked} checked)`);
else console.log(`${L.name} (K=${K}): keeps ${best.kept} original  drops ${best.drops.join(',')}\n  coins: [${best.set.map(nm).join(', ')}]`);
