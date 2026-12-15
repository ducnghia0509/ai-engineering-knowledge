# Specification

This repository is an **AI-Ready Engineering Knowledge & Agent Operating
Framework**. It is not a documentation generator. A documentation generator
helps humans (and AI) understand what code does. This framework helps an AI
coding agent know what it is *allowed* to do, *why* the system looks the way
it does, and *how confident* it should be in any given piece of knowledge
before acting on it.

## 1. The core problem

Reading source code tells an agent what a function does. It does not tell
the agent:

- why the function was written this way instead of an obviously cleaner way
- why a piece of "dead-looking" code must not be deleted
- why production data does not match the current schema
- why an external contract cannot change even though it is badly designed
- why a cleaner technical solution was already tried and reverted

This is **Engineering Knowledge**: knowledge that cannot be reliably derived
by reading the code as it exists today. It lives in people's heads, in old
incident reports, in commit messages nobody reads, in Slack threads. This
framework exists to extract it, record it with evidence, and put it in front
of an agent *before* the agent acts.

## 2. Five layers

| Layer | Directory | Purpose |
|---|---|---|
| 1. Project Knowledge | `templates/` | What the project is, how it works, why it works that way |
| 2. Evidence & Traceability | `schemas/` | How confident we are in each piece of knowledge, and where it came from |
| 3. Agent Instruction | `agents/` | How a given AI coding agent should load and obey this knowledge |
| 4. Skills & Workflow | `skills/`, `workflows/` | How an agent performs a specific class of task correctly |
| 5. Governance & Evaluation | `governance/` | How we know the knowledge is still true and the agent actually followed it |

A document in Layer 1 describes the project. A document in Layer 3 tells an
agent *that Layer 1 exists and must be read before touching code*. Conflating
the two is the most common failure mode of "AGENTS.md"-style files: they
become a dumping ground that mixes project facts with behavioral rules,
and agents follow neither well.

## 3. The evidence model

Every non-trivial claim written into `templates/ENGINEERING_KNOWLEDGE.md` (or
any knowledge document) must carry an evidence status. Without this, an
agent cannot distinguish a verified fact from a plausible-sounding
hallucination — and prose reads identically either way.

| Status | Meaning | Example source |
|---|---|---|
| `VERIFIED` | Directly confirmed by code, test, or system behavior | `src/payment/service.py:120-145`, a passing test, a log line |
| `CONFIRMED` | A person with authority over the decision confirmed it | PR review comment, ADR, Slack thread quoted with date/author |
| `INFERRED` | Reasoned from code or data, not directly confirmed | "this retry loop implies the partner API is flaky" |
| `UNKNOWN` | Gap — flagged so an agent does not silently assume | explicitly recorded, not omitted |
| `CONFLICTED` | Two or more sources disagree | both sources cited; not silently resolved by picking one |

Rules:

1. Every entry in `ENGINEERING_KNOWLEDGE.md` has an `Evidence:` line in the
   format defined in [schemas/evidence.schema.json](schemas/evidence.schema.json).
2. An agent MUST NOT treat `INFERRED` or `UNKNOWN` knowledge as grounds to
   refuse or force an action — it treats it as a reason to ask, flag, or be
   conservative.
3. `CONFLICTED` entries are never silently collapsed into one answer by an
   agent. They are surfaced to the human.

## 4. Protected knowledge and permission boundaries

Knowing a piece of code is sensitive (Layer 1) and being *prevented* from
breaking it (Layer 3/4) are different mechanisms. An agent can read
"`payment/legacy_adapter.py` is fragile, do not remove the fallback branch"
and still delete it if nothing enforces that boundary.

This framework separates the two:

- `templates/ENGINEERING_KNOWLEDGE.md` records *what* is protected and *why*
  (knowledge).
- `agents/AGENTS.md` records the *rule*: protected paths require an explicit
  human approval step before modification, deletion, or being passed to a
  destructive tool call (behavior).
- `governance/agent-compliance.md` defines how we check, after the fact,
  that the rule was actually followed.

## 5. The agent operating loop

An agent working in a repository governed by this framework follows this
loop for any non-trivial request, not an immediate read-code-then-edit
reflex:

1. **Task Understanding** — restate the request, scope, and goal.
2. **Knowledge Retrieval** — read the relevant sections of `FEATURES.md`,
   `ARCHITECTURE.md`, `ENGINEERING_KNOWLEDGE.md`.
3. **Impact Analysis** — identify dependent modules, API contracts,
   data shapes, and risk areas.
4. **Safety Check** — check protected paths, production-data caveats, and
   whether this change requires explicit approval (see `agents/AGENTS.md`).
5. **Implementation Planning** — state the plan, the files expected to
   change, and the tests that will validate it.
6. **Execution** — implement, strictly within the approved scope.
7. **Verification** — run tests, check for regressions, check side effects.
8. **Knowledge Synchronization** — if the change invalidates or extends a
   knowledge document, update it in the same change (see
   `workflows/synchronize-knowledge.md`).

Each step maps to one or more files under `skills/` and `workflows/` —
see [workflows/implement-feature.md](workflows/implement-feature.md) for the
concrete walkthrough of this loop.

## 6. Two bootstrap modes

This framework is used differently depending on what exists already:

| Mode | Input | Output | Workflow |
|---|---|---|---|
| **Existing project** | source code, configs, data, existing docs | populated knowledge set + agent instructions, verified against reality | [workflows/existing-project-analysis.md](workflows/existing-project-analysis.md) |
| **New project** | an idea, a PRD, business requirements | initial knowledge set (mostly `INFERRED`/`UNKNOWN`), a development plan, agent instructions | [workflows/bootstrap-project.md](workflows/bootstrap-project.md) |

They are not the same procedure. Existing-project mode is reverse-engineering
and verification. New-project mode is structured interviewing and recording
of decisions that do not have evidence yet because nothing has been built.

## 7. What this framework deliberately does not do

- It does not replace a living "skills that update as code changes" system
  (that problem is orthogonal — this framework defines *what* knowledge
  should exist and how it is trusted; a separate sync mechanism can keep it
  fresh).
- It does not replace a requirements-to-agent-input pipeline for brand new
  features (that is a narrower, process-focused problem).
- It does not pick a single AI coding agent. `agents/AGENTS.md` is the
  neutral core; everything else is a thin adapter (see Section 8).

## 8. Multi-agent compatibility

Different AI coding tools load instructions from different files. Rather
than writing the same rules N times, `agents/AGENTS.md` is the single
source of truth, and each tool gets a pointer file:

| Tool | Entry point |
|---|---|
| OpenAI Codex / Codex CLI | reads `AGENTS.md` directly — **no adapter file needed** (keep it under its ~32 KiB default cap; excess is silently truncated) |
| Claude Code | `CLAUDE.md` → points to `AGENTS.md` (Claude Code now also accepts `AGENTS.md` directly, but the pointer is kept for explicitness) |
| GitHub Copilot | `.github/copilot-instructions.md` → points to `AGENTS.md` |
| Gemini CLI | `GEMINI.md` → points to `AGENTS.md` |

See [agents/README.md](agents/README.md) for the full verified table
(checked directly against each vendor's own documentation, with source
links and caveats — including the one case above where this framework's
original design assumed an adapter file was needed and was wrong about
it). That verification confirmed file-convention correctness, not actual
runtime behavior inside each tool — none of Codex, Gemini CLI, or Copilot
has been run end-to-end against a repo using this framework yet.
