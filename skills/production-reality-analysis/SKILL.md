# Skill: Production Reality Analysis

**Used by:** `workflows/existing-project-analysis.md`,
`workflows/investigate-bug.md`

## Purpose

Find and record where real production data diverges from the clean
schema/model an agent would otherwise assume by reading type definitions
or migrations. This is the single most common way a "correct" refactor
breaks production, and the section of `ENGINEERING_KNOWLEDGE.md` most
documentation tooling skips entirely.

## Procedure

1. Do not assume current schema == actual data shape. Where access is
   available, sample real records (read-only) across time ranges,
   especially pre/post known migrations.
2. Look specifically for: nullable fields that are supposed to be
   required, enum values in data that aren't in the current enum
   definition, denormalized/duplicated data that a migration didn't
   backfill, and timestamps clustering around known incidents or
   migrations.
3. For each divergence found, determine blast radius: what code currently
   handles it (defensively or not), and what would break if that
   handling were "cleaned up."
4. Where direct data access is not available, ask the human directly
   rather than assuming cleanliness: "Is there a known population of
   legacy records that don't match the current schema?"
5. Record each finding as an `ENGINEERING_KNOWLEDGE.md` entry under
   "Production data reality" with `source: data_observation` and the
   query/sample basis in `ref`. Never mark these `VERIFIED` from
   intuition — only from an actual observed sample or a human
   confirmation.

## Why this matters more than it looks

An agent that only reads schema and code will produce logically correct
migrations and refactors that fail against 2% of real rows nobody showed
it. This skill exists to make that 2% visible before it's load-bearing in
a plan.
