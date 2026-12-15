# Skill: Knowledge Maintenance

**Used by:** `workflows/synchronize-knowledge.md`

## Purpose

Keep knowledge documents in sync with reality as code changes, without
requiring a full re-run of `existing-project-analysis.md` every time. This
is the incremental counterpart to `documentation-generation`.

## Procedure

1. Given a code diff (a PR, a commit range), identify which
   `affected_paths` in `ENGINEERING_KNOWLEDGE.md` and which sections of
   `FEATURES.md`/`ARCHITECTURE.md` overlap the changed files.
2. For each overlapping entry, decide:
   - **Still true** — no action, but update `recorded_date` if a
     `review_due` had passed and you re-confirmed it.
   - **Invalidated** — mark `status: superseded`, add a new entry
     explaining what replaced it and why (do not just delete — see
     `schemas/knowledge-entry.schema.json`).
   - **Needs a new entry** — if the change introduces a new constraint,
     a new protected area, or resolves a previously `UNKNOWN` item,
     add it now, in the same change, per `agents/AGENTS.md` rule 5.
3. If the diff touches a path with no existing `affected_paths` coverage
   and the change encodes a non-obvious decision (judgment call: would a
   future agent benefit from knowing why?), add a new entry rather than
   letting it pass undocumented.
4. Bump `project_profile.knowledge_set_version`
   (`schemas/project-profile.schema.json`) and recompute
   `open_unknowns`/`open_conflicts` counts.
5. This skill never runs silently at the end of unrelated work — it is
   invoked as part of the same change that triggered it, so the person
   reviewing the code change also reviews the knowledge update.

## When a full re-analysis is warranted instead

If more than roughly a third of `affected_paths` across all entries
overlap the diff, or the diff represents a large rewrite/migration,
prefer re-running `existing-project-analysis.md` on the affected area
rather than patching entries one by one — incremental patching of a
near-total rewrite tends to leave stale entries behind.
