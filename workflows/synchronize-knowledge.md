# Workflow: Synchronize Knowledge

The incremental counterpart to `existing-project-analysis.md` /
`bootstrap-project.md` — runs as part of a code change (see
`agents/AGENTS.md` rule 5), not as a separate scheduled job, though it can
also be triggered periodically for drift detection.

## Steps

1. **Knowledge Maintenance** (`skills/knowledge-maintenance`) — given the
   diff for the current change, update/add/supersede
   `ENGINEERING_KNOWLEDGE.md` entries and the relevant
   `FEATURES.md`/`ARCHITECTURE.md` sections.
2. **Documentation Audit** (`skills/documentation-audit`) — re-run the
   checklist against anything touched in step 1, to catch inconsistencies
   introduced by the update itself (a new entry with a vague
   `affected_paths`, a dangling cross-reference, etc.).
3. Update `project-profile` tracked fields: bump
   `knowledge_set_version`, recompute `open_unknowns`/`open_conflicts`.
4. If this run is a periodic drift check rather than part of an active
   change: diff the repository against the `affected_paths` recorded
   across all `ENGINEERING_KNOWLEDGE.md` entries since
   `last_audit_date`. Flag any entry whose paths changed significantly
   without a corresponding update — this is the signal that an
   unrelated change silently invalidated recorded knowledge.

## Who approves what

- Routine additions (new entries, `INFERRED`→`VERIFIED` upgrades backed by
  a test/code reading) proceed without extra approval — they're part of
  the normal change.
- Marking an existing `VERIFIED`/`CONFIRMED` entry as wrong, or resolving
  a `CONFLICTED` entry, should be called out explicitly to the human
  reviewing the change, even if the agent is confident — these are
  corrections to previously-trusted knowledge, not additions.
