# Features

### Image upload and role mapping

**Summary:** User selects 1-5 PNG/JPEG images. The first becomes the
player character, the last becomes the collectible, anything in between
becomes scenery/obstacle art.

**Business rules:**
- Minimum 1, maximum 5 images; the UI disables "Generate Game" below 1
  and silently truncates to 5 if more are selected (`main.js` slices the
  FileList to 5 — this is a quiet truncation, not a validation error
  shown to the user).
- Role assignment is purely positional (first/last/middle), not based on
  image content — there is no image classification step in this MVP.

**Edge cases and exceptions:**
- With exactly 2 images, there is no "middle" image for scenery; a flat
  gray fallback tile is used instead of failing (`game.js`,
  `fallbackCanvas`).
- Portrait-oriented images are letterboxed into a square before use as a
  sprite — see `ARCHITECTURE.md` and `ENGINEERING_KNOWLEDGE.md` EK-004.

**Depends on (architecture):** `src/assetMapper.js`, `src/game.js`
**Depends on (engineering knowledge):** EK-002, EK-004

Evidence: VERIFIED | source: code | ref: src/main.js:28-30 (slice(0,5)), src/assetMapper.js:1-16, src/game.js:21-24

---

### Prompt-driven genre, lives, and difficulty

**Summary:** A free-text prompt is parsed with keyword matching to pick a
genre (Platformer or Top-down Arcade), a starting lives count, and
whether difficulty should increase over levels.

**Business rules:**
- Genre defaults to Platformer unless top-down/arcade/maze/dodge keywords
  are present.
- Lives defaults to 3 unless a `"<N> lives"` pattern (English or the
  Vietnamese word "mạng") is found in the prompt.
- "Increasing difficulty" is enabled by keywords like "harder",
  "increase", "progressively", or the Vietnamese phrase "tăng độ khó".

**Edge cases and exceptions:**
- No genre keyword present → silently defaults to Platformer; the user
  gets no feedback that their intended genre (if any, and not clearly
  stated) wasn't detected.
- Ambiguous prompts (e.g. containing both "platformer" and "arcade")
  resolve to whichever genre's keyword list is checked first in object
  iteration order (`platformer` checked after `topdown` in the current
  object literal, but `Object.entries` order matches declaration order —
  `topdown` wins ties as currently written). This is an implementation
  detail, not a documented product rule — flagged as `UNKNOWN`/fragile
  below.

**Depends on (architecture):** `src/promptParser.js`
**Depends on (engineering knowledge):** EK-002

Evidence: VERIFIED | source: code | ref: src/promptParser.js:1-33

---

### Playable game session (Platformer / Top-down Arcade)

**Summary:** Once generated, the user plays directly in the browser:
arrow keys to move (+ Space to jump in Platformer), avoiding obstacles or
enemies, collecting items for score, with a lives counter and a "Level"
counter that increments when all collectibles on screen are gathered.

**Business rules:**
- 3 lives by default (prompt-overridable); losing all lives ends the
  session (`gameOver: true`), there is no retry-in-place — the user must
  click "Restart" to generate a fresh session with the same images/prompt.
- A short invulnerability window (60 frames) follows any hit, during
  which further collisions are ignored — this is what lets a player
  survive walking through/past an obstacle rather than losing lives every
  single frame of contact.
- "Increasing difficulty" (if requested) scales obstacle/enemy count
  roughly linearly per level; if not requested, every level after the
  first resets to the same (level 0) difficulty rather than continuing to
  scale.

**Edge cases and exceptions:**
- Without ever pressing Space, a Platformer session will very likely walk
  straight into the first obstacle and start losing lives immediately —
  this was directly observed during verification (see the execution
  report) and is correct behavior per the rules above, not a bug, but it
  does mean the "game feel" out of the box is unforgiving if the UI
  doesn't make the jump control obvious enough. Candidate UX follow-up,
  not an engineering knowledge item.

**Depends on (architecture):** `src/engine/platformer.js`, `src/engine/topdown.js`, `src/game.js`
**Depends on (engineering knowledge):** none identified yet

Evidence: VERIFIED | source: code, test | ref: src/engine/platformer.js:1-147, src/engine/topdown.js:1-124; manually driven simulation during this analysis (see EXECUTION_REPORT.md) confirmed collision/lives/score mechanics behave as described
