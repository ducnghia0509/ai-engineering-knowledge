# Workflow: Existing Project Analysis

**Mode:** `existing_project` (see `schemas/project-profile.schema.json`)
**Input:** a repository with source code, configs, possibly existing (but
unverified) documentation.
**Output:** populated `templates/*.md` for this project, with evidence,
plus `agents/` adapters wired up.

## Steps

1. **Repository Discovery** (`skills/repository-discovery`) — build the
   factual inventory.
2. **Knowledge Extraction** (`skills/knowledge-extraction`) — mine
   history, comments, and ask the human for the "why" behind what
   discovery found.
3. **Architecture Analysis** (`skills/architecture-analysis`) — populate
   `ARCHITECTURE.md`.
4. **Production Reality Analysis** (`skills/production-reality-analysis`)
   — find schema-vs-data divergence, record in
   `ENGINEERING_KNOWLEDGE.md`.
5. **Documentation Generation** (`skills/documentation-generation`) —
   assemble `PROJECT_OVERVIEW.md`, `FEATURES.md`, `ARCHITECTURE.md`,
   `ENGINEERING_KNOWLEDGE.md`, `DEVELOPMENT_GUIDE.md` from the above.
6. **Documentation Audit** (`skills/documentation-audit`) — check evidence
   completeness and internal consistency before calling this done.
7. Install/verify `agents/` adapters point at `AGENTS.md`, and confirm any
   `requires_approval` entries discovered in step 2/4 are reflected
   there.
8. Initialize `schemas/project-profile.schema.json`'s tracked fields:
   `mode: existing_project`, template presence, initial `open_unknowns`
   / `open_conflicts` counts.

## Exit criteria

- All five templates are filled with no leftover `<!-- -->` placeholder
  text.
- Every claim has an evidence line; audit (step 6) reports zero
  claims without evidence.
- Protected code and production-data realities discovered during analysis
  are recorded with `requires_approval` set where applicable — this is
  what makes step 7 of `SPECIFICATION.md`'s operating loop (Safety Check)
  actually work for future tasks.
- Human has reviewed and confirmed `PROJECT_OVERVIEW.md` at minimum,
  since it anchors everything else.

## Notes

This workflow produces a snapshot. It does not run on every commit — see
`synchronize-knowledge.md` for the incremental path once this baseline
exists.
