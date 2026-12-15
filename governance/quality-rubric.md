# Quality Rubric

A way to score a populated knowledge set, used after
`workflows/existing-project-analysis.md`/`bootstrap-project.md` and
periodically thereafter. Scores are diagnostic, not a certification —
use them to find the weakest dimension, not to declare the framework
"done."

| Dimension | 1 (weak) | 3 (adequate) | 5 (strong) |
|---|---|---|---|
| **Evidence completeness** | Most claims have no evidence line | Most claims have one, some generic | Every claim has a specific, checkable source/ref |
| **Evidence accuracy** | Spot-checks reveal `VERIFIED` claims not actually backed by the cited ref | Mostly accurate, occasional drift | Every spot-checked `VERIFIED`/`CONFIRMED` claim holds up |
| **Protected-code coverage** | Known-fragile code exists with no corresponding entry | Major known areas covered | Discovered during `knowledge-extraction`, not just reported by humans after an incident |
| **Production-reality coverage** | No `production_data_reality` entries at all | A few known ones recorded | Actively investigated via `production-reality-analysis`, not just folklore |
| **Cross-linking** | Documents don't reference each other | Some links, some orphaned entries | Every `FEATURES.md`/`ARCHITECTURE.md` entry that depends on an `ENGINEERING_KNOWLEDGE.md` constraint links to it |
| **Freshness** | No `review_due`/drift tracking in use | Tracked but rarely acted on | `governance/knowledge-freshness.md` signals are resolved promptly |
| **Agent compliance** | No check has ever been run | Checked occasionally | `governance/agent-compliance.md` run routinely, violations tracked and rules refined |

## How to use this

Score each dimension from direct inspection (sample a handful of entries
per dimension, don't eyeball the whole document). A 1 or 2 on any
dimension is a priority fix — a strong score on five dimensions does not
offset a 1 on "evidence accuracy," since that dimension undermines trust
in all the others.

## What this rubric does not measure

Whether the knowledge set actually improves an agent's task outcomes
end-to-end. That requires comparing agent behavior with and without the
knowledge set on matched tasks — a controlled evaluation, not a document
review. If that's needed, design it as a separate experiment (e.g. a set
of representative `implement-feature`/`investigate-bug` tasks run both
ways) rather than trying to infer it from this rubric.
