# Skill: Documentation Audit

**Used by:** `workflows/synchronize-knowledge.md`, and after
`documentation-generation` on first run

## Purpose

Check that the populated knowledge documents are internally consistent and
meet the evidence bar — this is the check that keeps the framework from
degrading into prose nobody can trust, which is the #1 failure mode called
out in `SPECIFICATION.md` section 3.

## Checklist

Run against every knowledge document:

1. **Evidence completeness** — every non-structural claim has an
   `Evidence:` line with a valid `status` and non-empty `source`/`ref`.
   Flag any claim without one.
2. **No silent confidence inflation** — spot-check a sample of `VERIFIED`
   entries against their cited `ref`. If the ref doesn't actually support
   the claim at that confidence level, downgrade it and say so.
3. **Dangling references** — every `ENGINEERING_KNOWLEDGE.md` id
   referenced from `FEATURES.md`/`ARCHITECTURE.md` exists and is not
   `status: superseded` without a note of what replaced it.
4. **requires_approval consistency** — every entry with
   `requires_approval: true` has concrete, non-vague `affected_paths`
   (not "the payment module" but actual paths/globs an agent can match
   against).
5. **CONFLICTED entries are not stale** — check whether a conflict
   recorded earlier has since been resolved by a later commit/ADR; if so,
   update status, do not leave it open indefinitely.
6. **Coverage gaps** — are there recently-changed files (per
   `synchronize-knowledge.md`'s diff) with no corresponding
   `affected_paths` entry anywhere? That's a silent blind spot, not
   necessarily an error, but it should be surfaced.

## Output

A short audit report: counts of entries by evidence status, list of
flagged issues, list of coverage gaps. Feed unresolved items into
`governance/knowledge-freshness.md` tracking rather than fixing silently
without the human's awareness when the fix changes meaning (e.g.
downgrading a `VERIFIED` claim).
