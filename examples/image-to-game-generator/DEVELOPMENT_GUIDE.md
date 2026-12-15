# Development Guide

## Setup

No install step for running the app itself (plain ES modules). To serve
it locally:

```
npm run serve
```

(runs `http-server` via `npx`, no local dependency installation required
beyond what `npx` fetches on demand).

## Conventions

- Plain ES modules (`type: "module"` in `package.json`), no bundler.
- No linter/formatter config present in the repository at time of
  analysis — code style is whatever was written, not enforced by
  tooling. If adding one, prefer adopting it repo-wide in its own change
  rather than mixing styles incrementally.

## Testing

```
npm test
```

Runs `tests/promptParser.test.js` directly with Node (plain
`assert`-based, no test framework dependency). This is the **only**
automated test in the repository.

**Not covered by automated tests:** `src/engine/platformer.js`,
`src/engine/topdown.js`, `src/assetMapper.js`, `src/game.js`,
`src/main.js`. The platformer/top-down physics and collision logic were
verified manually during this analysis via a headless Node script driving
`engine.update()` directly (bypassing `requestAnimationFrame`, which does
not tick reliably in non-visible/background browser contexts — see
`EXECUTION_REPORT.md`), not via a committed test. If engine logic changes,
re-verify manually the same way until a real test is added — this is a
known gap, not an oversight to silently work around.

## Release / deployment

None yet. No CI config, no deployment target configured at time of
analysis — this is local-only.

## Evidence

Evidence: VERIFIED | source: code | ref: package.json scripts, tests/ directory contents, absence of .github/workflows or any deploy config in the repository
