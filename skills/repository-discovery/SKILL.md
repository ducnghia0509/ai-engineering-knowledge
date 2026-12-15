# Skill: Repository Discovery

**Used by:** `workflows/existing-project-analysis.md` (first step)

## Purpose

Build a factual map of what exists in a repository before any knowledge
document is written. This is pure observation — no interpretation, no
"why", that comes later via `knowledge-extraction`.

## Procedure

1. Enumerate top-level structure, package manifests, entry points, and
   CI/CD config. Record languages, frameworks, and versions found.
2. Identify external dependencies: datastores, message queues, third-party
   APIs called, APIs exposed. List call sites, not just package names.
3. Identify test coverage: what's tested, what directories have no tests
   at all (this feeds `production-reality-analysis` later — low/no test
   coverage areas are exactly where undocumented behavior hides).
4. Identify existing documentation (README, wiki links, ADR folders,
   inline comments referencing tickets/incidents) and note it as
   candidate source material — do not treat it as ground truth yet.
5. Produce a flat inventory, not prose: file/dir → role → confidence
   (`VERIFIED` by direct inspection in this step).

## Output

A structured inventory consumed by `knowledge-extraction` and
`architecture-analysis`. Every item is `Evidence: VERIFIED | source: code |
ref: <path>` since it came from direct inspection.

## Explicitly out of scope

Do not explain *why* something is built the way it is here — that
requires git history, commit messages, and often a human, and belongs in
`knowledge-extraction`. Mixing "what exists" with "why it exists this way"
at this stage causes low-confidence inference to get recorded with
falsely high confidence.
