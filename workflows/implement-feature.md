# Workflow: Implement Feature

The concrete walkthrough of `SPECIFICATION.md` section 5's operating loop,
for the common case of "implement/change a feature."

## Steps

1. **Task Understanding** — restate the request in your own words: what
   changes from the user's/system's perspective, and what does not.
2. **Knowledge Retrieval** — read the relevant `FEATURES.md` entry (if one
   exists) and its linked `ARCHITECTURE.md`/`ENGINEERING_KNOWLEDGE.md`
   references. If no `FEATURES.md` entry exists yet for this area, that
   itself is a signal — this may be genuinely new territory, or the
   knowledge docs have drifted (flag the latter for
   `synchronize-knowledge.md`).
3. **Impact Analysis** — using `ARCHITECTURE.md`'s data flow and external
   contracts, list what else is touched: downstream consumers, data
   shape changes, external contract implications.
4. **Safety Check** — cross-reference `affected_paths` across all
   `ENGINEERING_KNOWLEDGE.md` entries against the files you expect to
   touch.
   - Any `requires_approval: true` match → stop, ask the human, name the
     entry (`agents/AGENTS.md` rule 1).
   - Any `production_data_reality` match → account for it in the plan
     explicitly, don't just proceed as if data were clean.
5. **Implementation Planning** — state: files to change, tests to add/run,
   and which knowledge docs will need updating as a result (see step 8).
   Get explicit confirmation from the human if the plan crosses any
   approval boundary from step 4.
6. **Execution** — implement within the stated scope. If scope needs to
   expand mid-implementation in a way that touches new
   `requires_approval` paths, stop and re-run step 4 for the new paths
   before continuing.
7. **Verification** — run tests; check for regressions in the dependent
   areas identified in step 3, not just the feature's own tests.
8. **Knowledge Synchronization** (`skills/knowledge-maintenance`) — in
   the same change: update `FEATURES.md` if business rules changed,
   `ARCHITECTURE.md` if structure changed, add/supersede
   `ENGINEERING_KNOWLEDGE.md` entries for anything learned or decided
   during steps 1-7 that wasn't already recorded.

## Completion statement

When reporting this done, state explicitly: what was implemented, what
was verified (tests run, regressions checked), and what knowledge docs
were updated or confirmed to need no update. Do not report completion if
step 4 surfaced an approval boundary that was not resolved with the human.
