# One-Line Railway (3D)

A 3D toy-train puzzle. Lay a single route from **START** to **STATION** that collects every
coin, without crossing your own line or visiting any dot twice.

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

15 levels: 5 easy (4 coins), 5 medium (5 coins), 5 hard (6 coins). Progress is saved in the browser.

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
- `src/intro.js`: the title-screen island with the looping train.
- `src/audio.js`: all sound effects and the music, synthesised with Web Audio (no audio files).
- `tools/design-coins.js`, `tools/design-route.js`: search for coin placements that keep the
  answer unique *and* make every coin necessary. Use them after editing a track.

### Level rules enforced by `npm run verify`
- Exactly one START→STATION route collects all coins without revisiting a dot.
- Tracks never cross except at a dot.
- No coins on the start or station stubs.
- Medium and hard levels: every coin is essential. Remove any one and a second route appears.
