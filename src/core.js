// Puzzle core: graph building, track geometry and the route solver.
// Shared by the game (browser) and the verification tools (Node).

const DEG = Math.PI / 180;

/** Point on an ellipse (y grows downward, so 90° is the bottom). */
export function ell(cx, cy, rx, ry, deg) {
  return [cx + rx * Math.cos(deg * DEG), cy + ry * Math.sin(deg * DEG)];
}

/** Ellipse-arc edge shape helper. */
export function arc(cx, cy, rx, ry, d1, d2) {
  return { arc: [cx, cy, rx, ry, d1, d2] };
}

export const edgeKey = (a, b) => (a < b ? a + '|' + b : b + '|' + a);

/**
 * Turn a level definition into an indexed graph.
 * mode 'classic': collect every coin.  mode 'target': coins carry values and the
 * route must collect coins worth exactly `def.target.value`.
 */
export function buildLevel(def, index = 0, mode = 'classic') {
  const names = Object.keys(def.nodes);
  const id = new Map(names.map((n, i) => [n, i]));
  const nodes = names.map((n, i) => ({ i, name: n, x: def.nodes[n][0], y: def.nodes[n][1] }));
  const adj = nodes.map(() => []);
  const edges = [];
  const edgeIndex = new Map();
  for (const [a, b, shape] of def.edges) {
    if (!id.has(a) || !id.has(b)) throw new Error(`${def.name}: unknown node in edge ${a}-${b}`);
    const ia = id.get(a), ib = id.get(b);
    const key = edgeKey(ia, ib);
    if (edgeIndex.has(key)) throw new Error(`${def.name}: duplicate edge ${a}-${b}`);
    const e = { i: edges.length, a: ia, b: ib, shape: shape || null };
    e.points = sampleEdge(e, nodes, 48);
    e.length = polyLength(e.points);
    edges.push(e);
    edgeIndex.set(key, e.i);
    adj[ia].push({ to: ib, edge: e.i });
    adj[ib].push({ to: ia, edge: e.i });
  }
  const coinDefs = mode === 'target' ? def.target.coins : def.coins;
  const coins = coinDefs.map(([a, b, t = 0.5, value = 1]) => {
    const k = edgeKey(id.get(a), id.get(b));
    if (!edgeIndex.has(k)) throw new Error(`${def.name}: coin on missing edge ${a}-${b}`);
    const e = edges[edgeIndex.get(k)];
    // t is measured from the edge's first endpoint as written in the edge list
    const pos = pointAt(e.points, t);
    return { edge: e.i, t, x: pos[0], y: pos[1], value };
  });
  return {
    index, name: def.name, difficulty: def.difficulty, theme: def.theme, mode,
    target: mode === 'target' ? def.target.value : null,
    nodes, edges, adj, coins, edgeIndex,
    start: id.get(def.start), station: id.get(def.station),
    edgeBetween(u, v) { const k = edgeIndex.get(edgeKey(u, v)); return k === undefined ? -1 : k; },
  };
}

/** Sample an edge from node a to node b as [x,y] pixel-space points. */
export function sampleEdge(e, nodes, n) {
  const A = [nodes[e.a].x, nodes[e.a].y], B = [nodes[e.b].x, nodes[e.b].y];
  const pts = [];
  const s = e.shape;
  if (s && s.arc) {
    const [cx, cy, rx, ry, d1, d2] = s.arc;
    for (let k = 0; k <= n; k++) pts.push(ell(cx, cy, rx, ry, d1 + (d2 - d1) * (k / n)));
    pts[0] = A; pts[n] = B; // snap exactly onto the dots
  } else if (s && s.via) {
    // quadratic Bézier that passes through `via` at t = 0.5
    const C = [2 * s.via[0] - (A[0] + B[0]) / 2, 2 * s.via[1] - (A[1] + B[1]) / 2];
    for (let k = 0; k <= n; k++) {
      const t = k / n, u = 1 - t;
      pts.push([u * u * A[0] + 2 * u * t * C[0] + t * t * B[0], u * u * A[1] + 2 * u * t * C[1] + t * t * B[1]]);
    }
  } else {
    for (let k = 0; k <= n; k++) { const t = k / n; pts.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
  }
  return pts;
}

export function polyLength(p) {
  let L = 0;
  for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  return L;
}

/** Point at fraction t (by arc length) along a polyline. */
export function pointAt(p, t) {
  const target = polyLength(p) * t;
  let acc = 0;
  for (let i = 1; i < p.length; i++) {
    const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (acc + d >= target) {
      const f = d ? (target - acc) / d : 0;
      return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f];
    }
    acc += d;
  }
  return p[p.length - 1];
}

/**
 * Count simple START→STATION routes that ride every coin edge.
 * A route may not revisit a dot, so it can never cross itself.
 * Returns { count, paths } where paths holds up to `keep` routes (node index lists).
 */
export function solve(level, { limit = Infinity, keep = 1, coinEdges } = {}) {
  const N = level.nodes.length;
  const req = coinEdges ? [...new Set(coinEdges)] : [...new Set(level.coins.map(c => c.edge))];
  const reqSet = new Set(req);
  const visited = new Uint8Array(N);
  const taken = new Uint8Array(level.edges.length);
  const path = [level.start];
  const paths = [];
  let count = 0, remaining = req.length;
  const T = level.station;
  const seen = new Int32Array(N);
  let stamp = 0;
  const stack = new Int32Array(N);

  function feasible(head) {
    // every uncollected coin edge must still be rideable
    for (const ei of req) {
      if (taken[ei]) continue;
      const e = level.edges[ei];
      if ((visited[e.a] && e.a !== head) || (visited[e.b] && e.b !== head)) return false;
    }
    // the station and all uncollected coin endpoints must be reachable through unvisited dots
    stamp++;
    let sp = 0;
    stack[sp++] = head; seen[head] = stamp;
    while (sp) {
      const u = stack[--sp];
      for (const { to } of level.adj[u]) {
        if (seen[to] === stamp || visited[to]) continue;
        seen[to] = stamp;
        if (to !== T) stack[sp++] = to; // a route ends at the station, never passes through it
      }
    }
    if (seen[T] !== stamp) return false;
    for (const ei of req) {
      if (taken[ei]) continue;
      const e = level.edges[ei];
      if (seen[e.a] !== stamp || seen[e.b] !== stamp) return false;
    }
    return true;
  }

  function dfs(u) {
    if (count >= limit) return;
    if (u === T) {
      if (remaining === 0) { count++; if (paths.length < keep) paths.push(path.slice()); }
      return;
    }
    if (!feasible(u)) return;
    for (const { to, edge } of level.adj[u]) {
      if (visited[to]) continue;
      visited[to] = 1; taken[edge] = 1; path.push(to);
      const isReq = reqSet.has(edge);
      if (isReq) remaining--;
      dfs(to);
      if (isReq) remaining++;
      visited[to] = 0; taken[edge] = 0; path.pop();
      if (count >= limit) return;
    }
  }
  visited[level.start] = 1;
  dfs(level.start);
  return { count, paths };
}

/** Pairs of tracks that cross somewhere other than a shared dot. */
export function findCrossings(level) {
  const out = [];
  const segsInter = (p, q, r, s) => {
    const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const d1 = d(p, q, r), d2 = d(p, q, s), d3 = d(r, s, p), d4 = d(r, s, q);
    return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0));
  };
  const E = level.edges;
  for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
    const a = E[i], b = E[j];
    const shared = [a.a, a.b].filter(x => x === b.a || x === b.b).length > 0;
    // trim ends near the dots so tracks meeting at a junction don't count
    const pa = a.points.slice(3, -3), pb = b.points.slice(3, -3);
    if (shared && (pa.length < 2 || pb.length < 2)) continue;
    let hit = false;
    for (let x = 1; x < pa.length && !hit; x++) for (let y = 1; y < pb.length && !hit; y++)
      if (segsInter(pa[x - 1], pa[x], pb[y - 1], pb[y])) hit = true;
    if (hit) out.push([a.i, b.i]);
  }
  return out;
}

/** Coin value collected per edge (several coins may share an edge). */
export function edgeValues(level) {
  const v = new Float64Array(level.edges.length);
  for (const c of level.coins) v[c.edge] += c.value;
  return v;
}

/**
 * Coin-target mode: count simple START→STATION routes whose coins add up to
 * exactly level.target. Coins are positive, so a route that overshoots is pruned.
 */
export function solveTarget(level, { limit = Infinity, keep = 1, target = level.target } = {}) {
  const N = level.nodes.length, T = level.station;
  const val = edgeValues(level);
  const visited = new Uint8Array(N);
  const path = [level.start], paths = [];
  let count = 0, sum = 0;
  const seen = new Int32Array(N), stack = new Int32Array(N);
  let stamp = 0;
  function stationReachable(head) {
    stamp++;
    let sp = 0; stack[sp++] = head; seen[head] = stamp;
    while (sp) {
      const u = stack[--sp];
      for (const { to } of level.adj[u]) {
        if (to === T) return true;
        if (seen[to] === stamp || visited[to]) continue;
        seen[to] = stamp; stack[sp++] = to;
      }
    }
    return false;
  }
  function dfs(u) {
    if (count >= limit) return;
    if (u === T) {
      if (sum === target) { count++; if (paths.length < keep) paths.push(path.slice()); }
      return;
    }
    if (!stationReachable(u)) return;
    for (const { to, edge } of level.adj[u]) {
      if (visited[to] || sum + val[edge] > target) continue;
      visited[to] = 1; path.push(to); sum += val[edge];
      dfs(to);
      visited[to] = 0; path.pop(); sum -= val[edge];
      if (count >= limit) return;
    }
  }
  visited[level.start] = 1;
  dfs(level.start);
  return { count, paths };
}

/** Value of the coins on a route (list of node indices). */
export function routeValue(level, route) {
  const val = edgeValues(level);
  let s = 0;
  for (let k = 1; k < route.length; k++) s += val[level.edgeBetween(route[k - 1], route[k])];
  return s;
}
