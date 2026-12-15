# Skill: Architecture Analysis

**Used by:** `workflows/existing-project-analysis.md`,
`workflows/review-architecture.md`

## Purpose

Populate `templates/ARCHITECTURE.md`: components, data flow, and external
contracts, with enough precision that `impact analysis` in the agent
operating loop (`SPECIFICATION.md` section 5) can actually be done from
reading it, rather than re-deriving it from scratch every time.

## Procedure

1. Starting from the inventory in `repository-discovery`, group
   components by deployable unit / service boundary, not by folder
   structure (folders often lag behind actual architecture).
2. For each external contract (API consumed or exposed), determine:
   - is it documented (OpenAPI/schema) or inferred from payloads?
   - who owns the other side, and can it change unilaterally? If "no",
     this becomes an `ENGINEERING_KNOWLEDGE.md` entry under "External
     contract constraints", cross-linked from here.
3. Trace at least the top 3-5 data flows that matter most (by traffic,
   by business criticality, or as the human indicates) end to end:
   origin → transform → persistence → downstream readers. Note every
   point where a schema or format assumption could silently break a
   consumer.
4. Record technical decisions that are *not* obvious from the code
   (e.g., why eventually-consistent over transactional) with a pointer
   to the `ENGINEERING_KNOWLEDGE.md` entry if one exists, instead of
   re-explaining the "why" in `ARCHITECTURE.md` itself — that file should
   stay the "how", "why" belongs in Engineering Knowledge.

## Output

A populated `ARCHITECTURE.md`, each major section carrying an evidence
line. Direct code inspection → `VERIFIED`. Human-confirmed design intent
not visible in code → `CONFIRMED`. Anything else → `INFERRED`.

## For review-architecture.md usage

When used to *review* a proposed architecture change rather than document
an existing one, the same procedure applies but the question changes from
"what is true" to "what would become true, and what existing
`ENGINEERING_KNOWLEDGE.md` constraints would this violate or need to
update."
