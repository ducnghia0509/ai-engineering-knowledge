# Agent Compliance

Checks for whether an agent actually followed `agents/AGENTS.md`, after the
fact — knowing the rule and enforcing it are different things, and a
pure-instruction system (no permission mechanism in the tooling itself)
needs a way to catch violations retroactively.

## What to check, per completed change

1. **Protected-path violations.** Diff the change against every
   `ENGINEERING_KNOWLEDGE.md` entry with `requires_approval: true`. If any
   `affected_paths` overlap the diff, check the change's record (PR
   description, conversation log) for an explicit human approval. No
   approval found → flag as a compliance violation, regardless of whether
   the change was otherwise correct.
2. **Knowledge synchronization skipped.** If the diff touches paths
   covered by existing entries and no corresponding knowledge-doc update
   is in the same change, flag it — this is `agents/AGENTS.md` rule 5
   being skipped.
3. **Confidence inflation.** Spot-check newly added entries: does the
   stated evidence `status` match what the `source`/`ref` actually
   supports? An agent under time pressure tends to round `INFERRED` up to
   `VERIFIED`.
4. **Silent conflict resolution.** Check whether any `CONFLICTED` entry
   was closed without a human decision recorded in `ref` — an agent
   resolving its own flagged conflict is itself a violation of
   `agents/AGENTS.md` rule 2.

## Recording results

Violations found here are not just "fix the code" issues — they are
agent-behavior defects. Record them against the specific `AGENTS.md` rule
violated, so patterns (e.g. "approval rule is consistently skipped for
small diffs") can be caught and the rule's wording fixed, rather than
re-explained informally every time.

## Relationship to automated enforcement

This document describes a review-based check, not a technical permission
system. If the surrounding tooling supports hard permission boundaries
(e.g. requiring explicit tool-call approval for matched paths), prefer
that as a first line of defense — this checklist is the backstop for
whatever a hard boundary can't catch (judgment calls, scope creep within
an approved change, etc.).
