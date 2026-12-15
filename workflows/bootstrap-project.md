# Workflow: Bootstrap Project

**Mode:** `new_project` (see `schemas/project-profile.schema.json`)
**Input:** an idea, a PRD, or a set of business requirements — no code yet.
**Output:** initial `templates/*.md` (mostly `INFERRED`/`UNKNOWN`
evidence), a development plan, and `agents/` adapters wired up before the
first line of code is written.

This is a different procedure from `existing-project-analysis.md`, not a
lighter version of it — there is no code or production data to verify
against yet, so the job is structured interviewing and explicit recording
of open decisions, not reverse-engineering.

## Steps

1. **Structured interview.** Do not accept a vague idea and start
   generating documents. Ask, in order:
   - Who is this for, and what does success look like?
     (→ `PROJECT_OVERVIEW.md`)
   - What are the core features and their business rules, including ones
     the requester hasn't thought to state explicitly yet (edge cases,
     who approves what)? (→ `FEATURES.md`)
   - Any known external systems/APIs this must integrate with, and any
     non-negotiable constraints (compliance, latency, data residency)?
     (→ `ARCHITECTURE.md`, `ENGINEERING_KNOWLEDGE.md` as
     `external_contract_constraint`)
2. **Record decisions as they're made**, not just requirements as given.
   If the human picks an architecture approach during this conversation,
   that becomes an `ENGINEERING_KNOWLEDGE.md` entry under "historical
   decisions" immediately — day-zero decisions are exactly the kind that
   get forgotten by the time anyone asks "why does it work this way" six
   months later.
3. **Default evidence status is `INFERRED` or `UNKNOWN`**, never
   `VERIFIED` — nothing has run yet. Mark anything genuinely undecided as
   `UNKNOWN` rather than picking a plausible default and presenting it as
   settled.
4. **Produce a development plan** separate from the knowledge docs: an
   ordered list of what gets built first and why, referencing the
   `FEATURES.md`/`ARCHITECTURE.md` entries it depends on.
5. **Documentation Generation** (`skills/documentation-generation`) —
   assemble the templates from the interview output.
6. Install `agents/` adapters immediately, before the first feature is
   implemented, so `implement-feature.md`'s operating loop applies from
   commit one instead of being retrofitted later.

## Exit criteria

- Every `FEATURES.md` entry has at least a stated business rule, even if
  its evidence is `INFERRED` from the PRD.
- Every open design question the human hasn't yet decided is recorded as
  `UNKNOWN`, not silently defaulted.
- The development plan and the knowledge docs agree with each other —
  a plan step should never contradict a recorded constraint.

## Transition to steady state

Once real code and (eventually) production data exist, individual
`INFERRED`/`UNKNOWN` entries get upgraded to `VERIFIED`/`CONFIRMED` through
normal use of `workflows/synchronize-knowledge.md` — this workflow is not
re-run from scratch; its output evolves in place.
