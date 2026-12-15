# Workflow: Review Architecture

Used when asked to review, critique, or propose a change to the system's
architecture — not to implement a feature within existing architecture
(that's `implement-feature.md`).

## Steps

1. **Architecture Analysis** (`skills/architecture-analysis`, "review"
   usage) — establish current state if `ARCHITECTURE.md` is stale, or
   confirm it's current if not.
2. For a proposed change, enumerate:
   - which `ENGINEERING_KNOWLEDGE.md` entries (especially
     `external_contract_constraint`, `protected_code`,
     `performance_constraint`) the proposal would violate, change, or
     require updating.
   - which "Failed approaches" entries resemble this proposal — if the
     proposal is a variant of something already tried and reverted,
     surface that explicitly and ask what's different this time, rather
     than silently re-attempting it.
3. State impact on `FEATURES.md` — architecture changes that alter
   user-visible behavior or business rules need those rules re-confirmed
   with whoever owns them, not just a code review.
4. Produce the review as: current state, proposed state, what
   `ENGINEERING_KNOWLEDGE.md`/`ARCHITECTURE.md` entries are affected, and
   an explicit risk list drawn from matched entries (not a generic risk
   list).
5. If the review is approved and acted on, the resulting change still
   goes through `implement-feature.md`'s loop, and
   `knowledge-maintenance` at the end to update `ARCHITECTURE.md` and any
   superseded `ENGINEERING_KNOWLEDGE.md` entries.
