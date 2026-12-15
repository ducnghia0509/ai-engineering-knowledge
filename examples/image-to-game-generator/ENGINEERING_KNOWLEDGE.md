# Engineering Knowledge

## 1. Historical decisions

### EK-001: Vanilla JS + Canvas 2D instead of a game-engine framework

**Statement:** The MVP renders with plain Canvas 2D and no game-engine
dependency (no Phaser, no build step). Chosen to keep the MVP
dependency-free and avoid a framework learning curve for a two-genre
scope. Not explicitly stated in a commit message or ADR — inferred from
the absence of any engine dependency in `package.json` and the explicit
"No build step" note in `README.md`.
**Affected paths:** `src/game.js`, `src/engine/`
Evidence: INFERRED | source: code | ref: package.json (no game-engine dependency), README.md "No build step — plain ES modules served statically"

---

## 2. Failed approaches

### EK-002: Hosted model-based genre classification, dropped for keyword matching

**What was tried:** An earlier prototype of `parsePrompt()` called a
hosted text-classification model per "Generate Game" click to infer genre
instead of keyword matching.
**Why it failed:** Measured ~800ms-1.5s added latency per click, and it
failed closed (returned no genre) on short prompts with weak signal —
worse than the keyword fallback it was meant to replace, for a
two-genre scope.
**Do not re-attempt unless:** The genre set grows large enough that
keyword collisions (see EK-005) become a frequent, user-visible problem —
and the latency/empty-result failure mode above is fixed first.
**Affected paths:** `src/promptParser.js`
Evidence: VERIFIED | source: commit | ref: e7aa0c1 "docs: record why hosted-model genre classification was dropped"

---

## 3. Protected code

### EK-004: Portrait image distortion fix in `padToSquare()`

**Statement:** Portrait-oriented uploads (common for character photos,
e.g. a 3:4 portrait photo) were visibly stretched when drawn directly at
a fixed width/height via `canvas.drawImage()`. `padToSquare()`
letterboxes each source image into a square canvas at its native aspect
ratio before it is used as a sprite. The regression this fixes was found
via manual testing, not an automated test — there is no regression test
guarding this behavior (see `DEVELOPMENT_GUIDE.md`).
**Affected paths:** `src/assetMapper.js` (`padToSquare`), `src/game.js`
(its call sites at the `startGame()` asset-building step)
**Requires approval:** yes — removing or bypassing `padToSquare()` for
any sprite role should not happen without re-testing against a
portrait-oriented upload first.
Evidence: VERIFIED | source: commit | ref: 23c0450 "fix: pad uploaded images to square before using them as sprites"

---

## 4. Production data reality

No entries. This is a pre-launch prototype with no deployed environment
and no real users yet — there is no production data to observe. Recorded
explicitly as not-applicable rather than silently skipped, per
`skills/production-reality-analysis`: the absence of this section's
content is itself a fact worth stating, since a later agent should not
assume "no entries" means "not checked."

Evidence: CONFIRMED | source: human_confirmation | ref: repository has no deployment config, no database, no analytics integration found during repository-discovery

---

## 5. External contract constraints

No entries. This MVP makes no outbound network calls and exposes no API
— see `ARCHITECTURE.md`, "External contracts."

Evidence: VERIFIED | source: code | ref: no fetch/XHR/WebSocket calls found anywhere in src/

---

## 6. Open unknowns

### EK-003: Difficulty scaling is linear by construction, not validated against actual play

**Statement:** Both engines scale obstacle/enemy count roughly linearly
with level index (`4 + levelIndex * 2` obstacles in the platformer,
similar in top-down). This was a stated simplification in the code
comment, not a tested or play-tested design choice. Whether linear
scaling actually "feels right" across levels 1-5+ is unknown.
Evidence: UNKNOWN | source: code | ref: src/engine/platformer.js (buildLevel comment: "Difficulty scaling is intentionally simple (linear) for the MVP")

### EK-005: Genre keyword tie-break is an accidental implementation detail, not a documented rule

**Statement:** If a prompt contains both top-down and platformer keywords
(e.g. "platformer" and "arcade" together), the current object-iteration
order in `GENRE_KEYWORDS` makes `topdown` win, because it is checked
first and the loop breaks on first match. This was not a deliberate
product decision — it is a side effect of declaration order in
`promptParser.js`, discovered during this analysis's `FEATURES.md`
write-up, not by the person who wrote the function.
**Affected paths:** `src/promptParser.js`
Evidence: INFERRED | source: code | ref: src/promptParser.js (GENRE_KEYWORDS object order + for...of break on first match)

---

## 7. Conflicts

No entries at time of analysis.
