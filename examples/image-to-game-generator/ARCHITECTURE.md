# Architecture

## System map

Single static client-side web app. No backend, no build step — plain ES
modules served as-is.

```
index.html          UI shell (upload form, canvas, HUD)
styles.css           styling
src/main.js           UI wiring: file input, thumbnails, generate/restart buttons
src/promptParser.js    prompt text -> {genre, lives, increasingDifficulty}
src/assetMapper.js     images[] -> {player, collectible, scenery[]}; padToSquare()
src/game.js            orchestrator: builds sprite assets, picks engine, owns the render loop
src/engine/platformer.js   side-scrolling platformer engine (physics, collision, level gen)
src/engine/topdown.js      top-down arcade engine (free movement, enemies, collision)
tests/promptParser.test.js  Node-run assertions against promptParser.js only
```

## Data flow

1. User selects image files → `main.js` loads each via `Image()` + a blob
   URL, renders thumbnails labeled by inferred role (player / scenery /
   collectible) purely from array position.
2. User types a prompt → on "Generate Game", `main.js` calls
   `parsePrompt()` (pure function, no I/O) to get `{genre, lives,
   increasingDifficulty}`.
3. `main.js` calls `startGame()` (`game.js`), which:
   - calls `mapAssetsToRoles()` to assign the loaded `Image` objects to
     roles,
   - calls `padToSquare()` per role to normalize each into a fixed-size
     square canvas (the actual sprite used for rendering),
   - picks `createPlatformerGame` or `createTopDownGame` based on
     `genre`,
   - starts a `requestAnimationFrame` loop that calls `engine.update()`
     then `engine.render(ctx, assets)` every frame, until
     `engine.isGameOver()`.
4. Engines are self-contained: each owns its own level/wave generation,
   physics, collision detection, and score/lives state, and reports state
   changes back via the `onStateChange` callback wired to the HUD in
   `main.js`. There is no shared state between the two engines beyond the
   `{lives, increasingDifficulty, onStateChange}` constructor shape.

There is no persistence layer anywhere in this flow — a generated game
exists only in page memory and is lost on refresh.

## External contracts

None. This MVP has no network calls, no third-party API, and no backend
of its own. Everything (image decoding, prompt parsing, game simulation,
rendering) runs client-side in the browser.

## Key technical decisions

- **Vanilla JS + Canvas 2D over a game-engine framework (e.g. Phaser).**
  Keeps the MVP dependency-free and avoids a framework-specific learning
  curve for a two-genre scope. Revisit if a third genre or physics beyond
  simple AABB collision is needed.
- **requestAnimationFrame-driven game loop.** Standard choice for
  browser-rendered games; note this pauses/throttles in backgrounded or
  non-visible tabs by browser design — observed directly during this
  analysis's own verification pass (see EXECUTION_REPORT.md). Not a
  defect, but worth knowing before assuming "the loop isn't running" is a
  code bug during future debugging.
- **Order-based asset-to-role mapping instead of image content
  classification.** See `ENGINEERING_KNOWLEDGE.md` EK-002.

## Deployment & environments

Single environment: static files served over HTTP (verified via
`http-server` during this analysis). No separate staging/production
distinction exists yet because nothing is deployed anywhere persistent.

## Evidence

Evidence: VERIFIED | source: code | ref: full repository tree inspected directly; data flow traced through src/main.js, src/game.js, src/engine/*.js
