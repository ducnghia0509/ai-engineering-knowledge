# Skill: Documentation Generation

**Used by:** `workflows/existing-project-analysis.md`,
`workflows/bootstrap-project.md`

## Purpose

Assemble the outputs of `repository-discovery`, `knowledge-extraction`,
`architecture-analysis`, and `production-reality-analysis` into the five
filled-in templates (`templates/*.md`) for this specific project, placed
at the location this framework was installed into (commonly the target
repo's root, or a `docs/` subfolder if the project already uses one —
confirm with the human rather than guessing).

## Procedure

1. Copy each template, fill every placeholder — do not leave template
   comments or `<!-- -->` instructional text in the final output.
2. Every claim that is not purely structural (a file list, a dependency
   name) carries an evidence line. If you reach a claim with no evidence
   gathered for it, mark it `UNKNOWN` rather than omitting it or writing
   it as settled fact.
3. Cross-link liberally: `FEATURES.md` entries reference
   `ARCHITECTURE.md` components and `ENGINEERING_KNOWLEDGE.md` entry ids;
   `ARCHITECTURE.md`'s "External contracts" references the matching
   constraint entries. A reader should never have to search for why a
   rule exists — it should link straight there.
4. Do not pad. A short, accurate `ARCHITECTURE.md` beats a long one with
   invented detail. Length is not a quality signal for this framework —
   evidence density is.
5. After first generation, run `documentation-audit` before considering
   the output done.

## New-project mode difference

In `bootstrap-project.md`, most content here comes from a structured
interview, not code inspection. Default evidence status is `INFERRED` (if
reasoned from the PRD) or `UNKNOWN` (if genuinely undecided) — never
`VERIFIED`, since there is no running system yet to verify against.
