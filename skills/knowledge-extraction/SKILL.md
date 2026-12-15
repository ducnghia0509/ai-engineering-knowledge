# Skill: Knowledge Extraction

**Used by:** `workflows/existing-project-analysis.md`

## Purpose

Turn the raw inventory from `repository-discovery` plus git/commit
history, ADRs, incident reports, and human conversation into entries for
`templates/ENGINEERING_KNOWLEDGE.md`. This is the skill most responsible
for this framework's actual value — most documentation tooling stops at
`repository-discovery` and never does this step.

## Procedure

1. **Mine commit/PR history** for messages referencing "fix", "revert",
   "workaround", "hack", "do not", "temporary" — these are high-density
   signals of failed-approach or protected-code knowledge. Read the
   surrounding diff and linked ticket, not just the message.
2. **Mine comments in code** that explain *why* rather than *what* (a
   comment saying `// retry because partner API times out ~5% of calls`
   is knowledge; a comment saying `// loop over items` is not and should
   be ignored here).
3. **Cross-reference against low-test-coverage areas** identified in
   `repository-discovery` — ask explicitly: is there a reason this is
   fragile/untested, or just neglect? Record as `UNKNOWN` if you cannot
   tell.
4. **Ask the human directly** for anything commit history can't explain:
   "I see three separate null-checks for `region` on orders before
   2023-06 — is there a known data gap?" Do not guess and present the
   guess as settled.
5. **For every candidate entry**, classify it into one of
   `ENGINEERING_KNOWLEDGE.md`'s six categories and assign an evidence
   status per `schemas/evidence.schema.json`. An entry inferred purely
   from a code pattern, with no commit/ADR/human backing, is `INFERRED`
   — not `VERIFIED`, no matter how confident the inference feels.
6. **Flag protected code explicitly.** If an entry implies code should
   not be casually changed, set `requires_approval: true` per
   `schemas/knowledge-entry.schema.json` — this is what
   `agents/AGENTS.md` rule 1 enforces later.

## Common failure mode to avoid

Writing a plausible-sounding justification for code because it's
*probably* right, and recording it as `VERIFIED`. If you did not read a
commit message, ADR, incident report, or get a human to confirm it, the
ceiling is `INFERRED`.
