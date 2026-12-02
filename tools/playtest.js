// Automated play-test: opens the game in headless Chrome, plays every level's
// solution by tapping dots, and checks that the win screen appears with all coins.
// Also tries a wrong route and a dead end. Saves screenshots if a folder is given.
// Usage: node tools/playtest.js [screenshotDir]
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2];
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); if (m.type() === 'warning' && /THREE/.test(m.text())) errors.push(m.text()); });
await page.evaluateOnNewDocument(() => localStorage.clear());
const sleep = ms => new Promise(r => setTimeout(r, ms));
const snap = async name => shots && page.screenshot({ path: path.join(shots, name + '.png') });
await page.goto('file://' + path.join(root, 'index.html'), { waitUntil: 'domcontentloaded', timeout: 120000 });
await page.waitForFunction(() => window.__railway);
await sleep(3500);
await snap('intro');
// real Play click: intro → iris → animated level entrance
await page.click('#btnPlay');
await sleep(1200);
await snap('transition');
await page.waitForFunction(() => __railway.state.mode === 'level' && !__railway.state.busy, { timeout: 30000 });
await sleep(400);
await snap('level-entered');

let failed = 0;
const n = await page.evaluate(() => __railway.LEVELS.length);
for (let i = 0; i < n; i++) {
  await page.evaluate(i => __railway.loadLevel(i), i);
  await sleep(150);
  if (i === 0) await snap('level01-start');
  // play the stored solution one dot at a time, like a player would
  const sol = await page.evaluate(() => __railway.solution());
  for (const v of sol.slice(1)) { await page.evaluate(v => __railway.tapNode(v, false), v); await sleep(40); }
  if (i === 0) { await sleep(500); await snap('level01-midway'); }
  await page.waitForFunction(() => __railway.state.won, { timeout: 20000 }).catch(() => {});
  await page.waitForFunction(() => !document.getElementById('winModal').hidden && document.getElementById('coinGot').textContent === document.getElementById('coinTotal').textContent, { timeout: 60000 }).catch(() => {});
  await sleep(700);
  const r = await page.evaluate(() => ({
    won: __railway.state.won,
    coins: document.getElementById('coinGot').textContent + ' / ' + document.getElementById('coinTotal').textContent,
    modal: !document.getElementById('winModal').hidden,
    name: __railway.world.L.name,
  }));
  const [got, total] = r.coins.split('/').map(s => +s.trim());
  const ok = r.won && r.modal && got === total;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${String(i + 1).padStart(2)} ${r.name.padEnd(22)} coins ${r.coins}  won=${r.won} modal=${r.modal}`);
  if ([0, 6, 11, 14].includes(i)) await snap(`level${String(i + 1).padStart(2, '0')}-won`);
}

// Negative check: Lotus Pond, take the shortest line straight to the station (misses coins)
await page.evaluate(() => __railway.loadLevel(4));
await sleep(100);
const wrong = await page.evaluate(() => {
  const L = __railway.world.L, id = n => L.nodes.findIndex(x => x.name === n);
  for (const v of ['OL', 'OTL', 'OT', 'OTR', 'OR', 'T']) __railway.tapNode(id(v), false);
  return null;
});
await page.waitForFunction(() => __railway.state.arrivedNotice, { timeout: 90000 }).catch(() => {});
await sleep(300);
const neg = await page.evaluate(() => ({ won: __railway.state.won, toast: document.getElementById('toast').textContent }));
const negOk = !neg.won && /missed/.test(neg.toast);
console.log(`${negOk ? 'PASS' : 'FAIL'} wrong route is not a win -> "${neg.toast}"`);
if (!negOk) failed++;
await snap('wrong-route');

// Dead end: Clocktower stub (b → c → c2 is a dead end)
await page.evaluate(() => __railway.loadLevel(11));
await sleep(100);
await page.evaluate(() => {
  const L = __railway.world.L, id = n => L.nodes.findIndex(x => x.name === n);
  for (const v of ['a', 'b', 'c', 'c2']) __railway.tapNode(id(v), false);
});
await sleep(300);
const dead = await page.evaluate(() => document.getElementById('toast').textContent);
console.log(`${/Dead end/.test(dead) ? 'PASS' : 'FAIL'} dead end detected -> "${dead}"`);
if (!/Dead end/.test(dead)) failed++;
await sleep(1200);
await snap('dead-end');

// Undo + reset buttons
await page.click('#btnUndo'); await sleep(100);
const afterUndo = await page.evaluate(() => __railway.state.route.length);
await page.click('#btnReset'); await sleep(100);
const afterReset = await page.evaluate(() => __railway.state.route.length);
const ur = afterUndo === 4 && afterReset === 1;
console.log(`${ur ? 'PASS' : 'FAIL'} undo -> ${afterUndo} dots, reset -> ${afterReset} dot`);
if (!ur) failed++;

// Hint from a wrong prefix rewinds onto the solution
await page.evaluate(() => {
  const L = __railway.world.L, id = n => L.nodes.findIndex(x => x.name === n);
  for (const v of ['a', 'b', 'm150']) __railway.tapNode(id(v), false);
});
await page.click('#btnHint'); await sleep(900);
const h = await page.evaluate(() => {
  const s = __railway.state, sol = s.solution;
  return { prefixOk: s.route.every((v, i) => v === sol[i]), hint: s.hintNode === sol[s.route.length] };
});
console.log(`${h.prefixOk && h.hint ? 'PASS' : 'FAIL'} hint rewinds to the right line and marks the next dot`);
if (!(h.prefixOk && h.hint)) failed++;
await snap('hint');

// Real mouse clicks on a dot (projected to screen) to test input picking
await page.evaluate(() => __railway.loadLevel(1));
await sleep(200);
const pt = await page.evaluate(() => {
  const W = __railway.world, L = W.L;
  const nb = L.adj[L.start][0].to;
  return window.__railway.project(nb);
});
await page.mouse.click(pt.x, pt.y);
await sleep(200);
const clicked = await page.evaluate(() => __railway.state.route.length);
console.log(`${clicked === 2 ? 'PASS' : 'FAIL'} mouse click on a dot extends the route`);
if (clicked !== 2) failed++;

// Camera: wheel zoom, drag to pan, reset
await page.mouse.move(720, 450);
await page.mouse.wheel({ deltaY: -600 });
await sleep(600);
const z = await page.evaluate(() => __railway.rig.zoomGoal);
await page.mouse.move(300, 300); await page.mouse.down({ button: 'right' });
await page.mouse.move(500, 380, { steps: 6 }); await page.mouse.up({ button: 'right' });
await sleep(200);
const panned = await page.evaluate(() => __railway.rig.pan.length());
await page.click('#btnResetView'); await sleep(900);
const z2 = await page.evaluate(() => __railway.rig.zoomGoal);
const camOk = z < 0.8 && panned > 0.05 && z2 === 1;
console.log(`${camOk ? 'PASS' : 'FAIL'} zoom ${z.toFixed(2)} → pan ${panned.toFixed(2)} → reset ${z2}`);
if (!camOk) failed++;
await snap('zoomed');

// Free 3D orientation: drag empty space to orbit, buttons rotate / top-down, reset restores
await page.mouse.move(720, 215); await page.mouse.down();
await page.mouse.move(900, 300, { steps: 10 }); await sleep(150); await page.mouse.up();
await sleep(500);
const orb = await page.evaluate(() => ({ yaw: __railway.rig.yaw, elev: __railway.rig.elev, base: __railway.rig.baseElev }));
await page.click('#btnRotL'); await sleep(700);
const yaw2 = await page.evaluate(() => __railway.rig.yawGoal);
const before = await page.evaluate(() => __railway.rig.elevGoal);
await page.click('#btnTopDown'); await sleep(900);
await snap('rotated');
const top = await page.evaluate(() => __railway.rig.elevGoal);
const topOk = before > 1.35 ? Math.abs(top - orb.base) < 0.01 : top > 1.45; // toggles top-down <-> default
// still playable from a rotated view: click the next dot by its projected position
await page.evaluate(() => __railway.loadLevel(1));
await sleep(200);
await page.evaluate(() => { __railway.rig.yawGoal = 2.2; __railway.rig.elevGoal = 0.7; });
await sleep(1200);
const nb = await page.evaluate(() => { const L = __railway.world.L; return L.adj[L.start][0].to; });
const pt2 = await page.evaluate(n => __railway.project(n), nb);
await page.mouse.click(pt2.x, pt2.y); await sleep(300);
const rotClick = await page.evaluate(() => __railway.state.route.length);
await page.click('#btnResetView'); await sleep(1200);
const back = await page.evaluate(() => ({ yaw: __railway.rig.yawGoal, elev: __railway.rig.elevGoal, base: __railway.rig.baseElev, zoom: __railway.rig.zoomGoal }));
const orbitOk = Math.abs(orb.yaw) > 0.3 && orb.elev > orb.base && Math.abs(yaw2 - orb.yaw) > 0.5 && topOk && rotClick === 2
  && Math.abs(back.yaw % (Math.PI * 2)) < 0.05 && Math.abs(back.elev - back.base) < 0.05;
console.log(`${orbitOk ? 'PASS' : 'FAIL'} orbit: drag yaw ${orb.yaw.toFixed(2)} tilt ${orb.elev.toFixed(2)}, rotate btn, top-down ${top.toFixed(2)}, click while rotated -> ${rotClick} dots, reset yaw ${back.yaw.toFixed(2)}`);
if (!orbitOk) failed++;

// Clicking the train / a tree reacts (wait until the train has stopped rolling)
await page.waitForFunction(() => Math.abs(__railway.motion.target - __railway.motion.s) < 1e-3, { timeout: 30000 }).catch(() => {});
await sleep(300);
const tp = await page.evaluate(() => __railway.screenOf(__railway.world.loco.body));
await page.mouse.click(tp.x, tp.y); await sleep(300);
const p1 = await page.evaluate(() => __railway.state.lastProp);
const dp = await page.evaluate(() => __railway.screenOf(__railway.world.decor[0]));
await page.mouse.click(dp.x, dp.y - 8); await sleep(300);
const p2 = await page.evaluate(() => __railway.state.lastProp);
const propOk = p1 === 'train' && p2 === 'decor';
console.log(`${propOk ? 'PASS' : 'FAIL'} clicking scenery: train -> ${p1}, tree -> ${p2}`);
if (!propOk) failed++;

// Level picker opens
await page.click('#btnLevels'); await sleep(400);
await snap('levels');
const cards = await page.$$eval('.lvl', els => els.length);
console.log(`${cards === 15 ? 'PASS' : 'FAIL'} level picker lists ${cards} levels`);
if (cards !== 15) failed++;

// Park ring: tapping a car, a cyclist and a runner makes them react
await page.keyboard.press('Escape'); await sleep(400);
await page.evaluate(() => __railway.loadLevel(0));
await page.evaluate(() => { __railway.rig.zoomGoal = 1.5; });
await sleep(1500);
await snap('park');
const parkKinds = [];
for (const kind of ['car', 'cyclist', 'runner']) {
  // pick the mover of that kind that is nearest the screen centre right now
  const pos = await page.evaluate(kind => {
    const W = __railway.world;
    const objs = [...W.props.entries()].filter(([, k]) => k === kind).map(([o]) => o);
    const pts = objs.map(o => __railway.screenOf(o)).filter(p => p.x > 60 && p.x < innerWidth - 60 && p.y > 200 && p.y < innerHeight - 120);
    pts.sort((a, b) => Math.hypot(a.x - innerWidth / 2, a.y - innerHeight / 2) - Math.hypot(b.x - innerWidth / 2, b.y - innerHeight / 2));
    return pts[0] || null;
  }, kind);
  if (!pos) { parkKinds.push('offscreen'); continue; }
  await page.evaluate(() => { __railway.state.lastProp = null; });
  await page.mouse.click(pos.x, pos.y - 6); await sleep(250);
  parkKinds.push(await page.evaluate(() => __railway.state.lastProp));
}
const parkOk = parkKinds.join() === 'car,cyclist,runner';
console.log(`${parkOk ? 'PASS' : 'FAIL'} park ring: tapped ${parkKinds.join(', ')}`);
if (!parkOk) failed++;

// ── Coin Target mode ──
await page.evaluate(() => __railway.setGameMode('target'));
for (let i = 0; i < 15; i++) {
  await page.evaluate(i => __railway.loadLevel(i), i);
  await sleep(150);
  if (i === 2) await snap('target03-start');
  const sol = await page.evaluate(() => __railway.solution());
  for (const v of sol.slice(1)) { await page.evaluate(v => __railway.tapNode(v, false), v); await sleep(40); }
  if (i === 2) { await sleep(2500); await snap('target03-midway'); }
  await page.waitForFunction(() => __railway.state.won && !document.getElementById('winModal').hidden, { timeout: 60000 }).catch(() => {});
  await page.waitForFunction(() => document.getElementById('tGot').textContent === document.getElementById('tTarget').textContent, { timeout: 20000 }).catch(() => {});
  await sleep(500);
  const r = await page.evaluate(() => ({
    won: __railway.state.won, exact: __railway.state.exactShown, name: __railway.world.L.name,
    got: document.getElementById('tGot').textContent, target: document.getElementById('tTarget').textContent,
    panel: document.getElementById('targetPanel').className, text: document.getElementById('winText').textContent,
  }));
  const ok = r.won && r.exact && r.got === r.target && /exact/.test(r.panel);
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} T${String(i + 1).padStart(2)} ${r.name.padEnd(22)} target ${r.target.padStart(2)} collected ${r.got.padStart(2)}  "${r.text}"`);
  if (i === 0) await snap('target01-won');
}

// a route that reaches the station with the wrong total must not win
async function tryRoute(level, pick) {
  await page.evaluate(i => __railway.loadLevel(i), level);
  await sleep(150);
  const info = await page.evaluate(pick => {
    const L = __railway.world.L, val = new Map();
    L.coins.forEach(c => val.set(c.edge, (val.get(c.edge) || 0) + c.value));
    const vis = new Set([L.start]), routes = [];
    (function dfs(path, sum) {
      const u = path[path.length - 1];
      if (u === L.station) { routes.push({ path: path.slice(), sum }); return; }
      for (const { to, edge } of L.adj[u]) if (!vis.has(to)) { vis.add(to); path.push(to); dfs(path, sum + (val.get(edge) || 0)); path.pop(); vis.delete(to); }
    })([L.start], 0);
    const r = routes.find(x => pick === 'under' ? x.sum < L.target : x.sum > L.target);
    if (!r) return null;
    r.path.slice(1).forEach(v => __railway.tapNode(v, false));
    return { sum: r.sum, target: L.target };
  }, pick);
  if (!info) return { info, won: false, toast: 'no such route' };
  await page.waitForFunction(() => __railway.state.arrivedNotice, { timeout: 90000 }).catch(() => {});
  await sleep(400);
  return { info, ...(await page.evaluate(() => ({ won: __railway.state.won, toast: document.getElementById('toast').textContent }))) };
}
const under = await tryRoute(1, 'under');
const underOk = under.info && !under.won && /short/.test(under.toast);
console.log(`${underOk ? 'PASS' : 'FAIL'} too little (${under.info?.sum} of ${under.info?.target}) is not a win -> "${under.toast}"`);
if (!underOk) failed++;
await snap('target-under');
const over = await tryRoute(5, 'over');
const overOk = over.info && !over.won && /over/.test(over.toast) && await page.evaluate(() => /over/.test(document.getElementById('targetPanel').className) || __railway.state.overShown);
console.log(`${overOk ? 'PASS' : 'FAIL'} too much (${over.info?.sum} of ${over.info?.target}) is not a win -> "${over.toast}"`);
if (!overOk) failed++;
await snap('target-over');

// picker can browse both modes
await page.click('#btnLevels'); await sleep(500);
const tCards = await page.$$eval('.lvl .meta', els => els.filter(e => /Target \d+/.test(e.textContent)).length);
await page.click('#levelsMode button[data-mode="classic"]'); await sleep(400);
const cCards = await page.$$eval('.lvl .meta', els => els.filter(e => /\d+ coins/.test(e.textContent)).length);
await snap('levels-classic');
await page.click('#levelsMode button[data-mode="target"]'); await sleep(400);
await snap('levels-target');
const pickOk = tCards === 15 && cCards === 15;
console.log(`${pickOk ? 'PASS' : 'FAIL'} picker: ${tCards} coin-target cards, ${cCards} classic cards`);
if (!pickOk) failed++;

// Mobile layout
await page.keyboard.press('Escape');
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.evaluate(() => __railway.loadLevel(10));
await sleep(500);
await snap('mobile');

console.log(errors.length ? `Console errors:\n  ${errors.join('\n  ')}` : 'No console errors.');
await browser.close();
process.exit(failed || errors.length ? 1 : 0);
