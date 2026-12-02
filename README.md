# One-Line Railway (3D)

A 3D toy-train puzzle. Lay a single route from **START** to **STATION** without crossing your own
line or visiting any dot twice. Two modes, picked on the title screen or in the level picker:

- **Classic**: collect every coin.
- **Coin Target**: coins are worth 1 (bronze), 2 (silver), 5 (gold) or 7 (ruby). Reach the station
  carrying coins worth *exactly* the target (10, 15, 21, … up to 42). More or less and the station
  won't accept the load. The HUD shows the target, what you've collected, and what's left (or how far over you are).

Every board sits on a park terrace with a running track (joggers), a bike path (cyclists) and a
two-lane road (toy cars). It frames the puzzle and never covers a track. Tap them: cars honk,
bikes ring their bell, runners hop.

## Play

Open `index.html` in a browser. No server is needed because the game is pre-bundled in `dist/game.js`.
The Fredoka/Nunito fonts load from Google Fonts when online; offline, the game falls back to system fonts.
Sound starts after your first click (a browser rule). Toggle music with `M` and sound effects with `S`.

- **Tap / click** a glowing dot to extend the route (you can also drag across dots).
- Tap an earlier dot on your route to rewind to it.
- **Undo** (`Z`), **Reset** (`R`), **Hint** (`H`), **Levels** (`L`), next/previous (`N`/`P`), mute (`M`).
- **Camera:** drag empty space to rotate and tilt the board in 3D, scroll to zoom, right-drag (or Shift+drag) to move it.
  On touch: one finger rotates, two fingers pinch-zoom, move and twist. Keys: `Q`/`E` or `←`/`→` rotate, `↑`/`↓` tilt,
  `T` top-down, `+`/`-` zoom, `F` follow the train, `0` reset the view.
- Tap the train, trees, station or a coin; they react.
- Hint shows the next correct dot. If your route has already left the only working line, it rewinds to the last good dot first.

15 boards: 5 easy, 5 medium, 5 hard.
Classic has 4, 5 or 6 coins. Coin Target has 6, 8 or 10 coins on the board, and the answer uses 4 to 7 of them.
Progress is saved in the browser for each mode separately.

## Develop

```sh
npm install
npm run build       # bundle src/ into dist/game.js
npm run verify      # check every level has exactly ONE winning route
npm run crosscheck  # compare the solver with plain brute-force enumeration
npm run playtest    # headless Chrome: play every level's solution and edge cases
```

- `src/levels.js`: the 15 layouts (coordinates follow the reference puzzle sheets).
- `src/core.js`: graph building, track curves, and the route solver.
- `src/game.js`: game flow, camera, input, HUD, and GSAP transitions and animations.
- `src/models.js`: 3D models (toy train with animated rods, coins, station, scenery, clouds, track builder).
- `src/lanes.js`: the park ring (running track, bike path, road) and its animated runners, cyclists and cars.
- `src/intro.js`: the title-screen island with the looping train.
- `src/audio.js`: all sound effects and the music, synthesised with Web Audio (no audio files).
- `tools/design-coins.js`, `tools/design-route.js`: search for coin placements that keep the
  answer unique *and* make every coin necessary. Use them after editing a track.
- `tools/design-targets.js`: searches valued-coin layouts for Coin Target mode (one route hits the target,
  many routes come close, several coin combinations add up on paper).

### Level rules enforced by `npm run verify`
- Exactly one START→STATION route collects all coins without revisiting a dot.
- Tracks never cross except at a dot.
- No coins on the start or station stubs.
- Medium and hard levels: every coin is essential. Remove any one and a second route appears.
- Coin Target: exactly one route collects coins worth the target. This is checked by the solver and by brute force.
  Coins are 1, 2, 5 or 7, targets rise level by level, and levels 1–3 ask for 10, 15 and 21.
