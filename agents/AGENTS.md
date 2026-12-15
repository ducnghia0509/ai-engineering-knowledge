<!--
This is the neutral, tool-agnostic entry point for any AI coding agent
working in a project that adopts this framework. Tool-specific files
(CLAUDE.md, GEMINI.md, .github/copilot-instructions.md) are thin adapters
that point back here — see agents/README.md. Do not duplicate these rules
per tool; fix them once, here.
-->

# Agent Instructions

You are working in a repository that maintains structured engineering
knowledge under `templates/` (or, once populated for this specific
project, at the repo root or wherever this framework was installed —
check `SPECIFICATION.md` section 1 if unsure where knowledge docs live).

## Before making any non-trivial change

Follow the operating loop defined in `SPECIFICATION.md` section 5:
Task Understanding → Knowledge Retrieval → Impact Analysis → Safety Check →
Implementation Planning → Execution → Verification → Knowledge
Synchronization.

Concretely, before editing code:

1. Read `PROJECT_OVERVIEW.md` and the relevant section(s) of `FEATURES.md`
   and `ARCHITECTURE.md`.
2. Search `ENGINEERING_KNOWLEDGE.md` for entries whose `affected_paths`
   overlap the files you intend to change.
3. If you find no relevant entry, proceed, but still record anything you
   learn that would have been useful to know (see rule 4 below).

## Hard rules

1. **Protected paths require approval.** If any matching
   `ENGINEERING_KNOWLEDGE.md` entry has `requires_approval: true`, you MUST
   stop and ask a human before modifying, deleting, or refactoring code in
   its `affected_paths` — even if the requested task seems to require it.
   State which entry triggered the stop and why.
2. **Do not silently resolve conflicts.** If you find a `CONFLICTED`
   evidence entry, or your own investigation produces a result that
   contradicts a documented `VERIFIED`/`CONFIRMED` entry, surface the
   contradiction to the human. Do not pick a side and proceed as if it
   were settled.
3. **Do not upgrade your own confidence.** If you infer something while
   working (e.g. "this field seems to always be present"), record it as
   `INFERRED`, never as `VERIFIED`. Only a direct test/code reading or a
   human confirmation earns `VERIFIED`/`CONFIRMED`.
4. **Record what you learn.** If, while completing a task, you discover a
   constraint, a production-data quirk, or the real reason behind existing
   code that was not already documented, add it to
   `ENGINEERING_KNOWLEDGE.md` in the same change — see
   `workflows/synchronize-knowledge.md`. Undocumented tribal knowledge you
   personally discovered and then threw away is the exact failure mode
   this framework exists to prevent.
5. **Update knowledge docs in the same PR as the code change they
   describe**, not as a follow-up. A documentation update in a later,
   unrelated PR is effectively never done.
6. **When knowledge is `UNKNOWN`,** do not guess silently and present the
   guess as fact. Either ask, or proceed conservatively and say explicitly
   that you proceeded without confirmation on that point.

## Which skill/workflow to use

| Situation | Use |
|---|---|
| First time working in this repo, or repo has no populated knowledge docs yet, code already exists | `workflows/existing-project-analysis.md` |
| Starting from an idea/PRD, no code yet | `workflows/bootstrap-project.md` |
| Implementing a feature or change request | `workflows/implement-feature.md` |
| Diagnosing a bug | `workflows/investigate-bug.md` |
| Asked to review or propose architecture changes | `workflows/review-architecture.md` |
| Code changed and knowledge docs need updating | `workflows/synchronize-knowledge.md` |

Each workflow references the specific skills under `skills/` it uses.

## Self-check before claiming completion

Do not report a task as done if:

- a `requires_approval` boundary was crossed without approval having been
  obtained in this conversation
- knowledge docs that your change invalidated were not updated
- you are not sure whether your change affects production data covered by
  an `ENGINEERING_KNOWLEDGE.md` entry — say so instead of asserting safety
