# AI-Ready Engineering Knowledge & Agent Operating Framework

> A structured knowledge system + operating protocol that lets an AI
> coding agent work on a real codebase without losing the context, risk
> awareness, and historical decisions that normally live only in people's
> heads.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## What this is — and isn't

This is **not** a documentation generator. A documentation generator helps
someone (human or AI) understand what the code does. This framework is
built around a different, narrower problem: an AI agent that can read,
edit, run, and deploy code needs to know **why the system is the way it
is, what must not be touched casually, and how confident it should be in
any given piece of knowledge before acting on it.**

Read [SPECIFICATION.md](SPECIFICATION.md) first — it defines the five
layers, the evidence model, and the agent operating loop this whole
framework is built around.

## The five layers

| Layer | Where | What it does |
|---|---|---|
| 1. Project Knowledge | [`templates/`](templates/) | What the project is, how it works, why it works that way |
| 2. Evidence & Traceability | [`schemas/`](schemas/) | How confident we are in each piece of knowledge, and where it came from |
| 3. Agent Instruction | [`agents/`](agents/) | How an AI coding agent loads and obeys this knowledge |
| 4. Skills & Workflow | [`skills/`](skills/), [`workflows/`](workflows/) | How an agent performs a specific class of task correctly |
| 5. Governance & Evaluation | [`governance/`](governance/) | How we know the knowledge is still true and the agent actually followed it |

## Quick start

**For an existing project** (code already exists):
run [`workflows/existing-project-analysis.md`](workflows/existing-project-analysis.md)
— it reverse-engineers and verifies the five `templates/` documents against
real code, history, and data.

**For a brand-new project** (idea/PRD, no code yet):
run [`workflows/bootstrap-project.md`](workflows/bootstrap-project.md) —
structured interview, decisions recorded as they're made, most entries
start `INFERRED`/`UNKNOWN` until the system actually exists.

**Day to day**, once a knowledge set exists:
[`workflows/implement-feature.md`](workflows/implement-feature.md),
[`workflows/investigate-bug.md`](workflows/investigate-bug.md), and
[`workflows/synchronize-knowledge.md`](workflows/synchronize-knowledge.md)
keep it accurate as code changes.

Any AI coding agent should start at [`agents/AGENTS.md`](agents/AGENTS.md)
— tool-specific files (`CLAUDE.md`, `GEMINI.md`,
`.github/copilot-instructions.md`) are thin pointers to it, not separate
rule sets.

## Why evidence matters

Every non-trivial claim in `templates/ENGINEERING_KNOWLEDGE.md` carries an
evidence status — `VERIFIED`, `CONFIRMED`, `INFERRED`, `UNKNOWN`, or
`CONFLICTED` (see [`schemas/evidence.schema.json`](schemas/evidence.schema.json)).
Without this, "the partner API requires async processing because it times
out" and "the partner API requires async processing because an agent
guessed that" read identically on the page — and an agent (or a human)
acting on the second as if it were the first is how documented knowledge
quietly becomes more dangerous than no knowledge at all.

## Relationship to other tools

This framework is a knowledge/behavior layer, not a replacement for:

- a living "skills update as code changes" system — that's a sync
  mechanism; `governance/knowledge-freshness.md` defines the staleness
  signals such a mechanism would act on.
- a requirements-to-agent-input pipeline for new features — narrower in
  scope than the full operating loop here.

It's designed to sit underneath tools like those, or to be used on its
own.

## Status

This is a new, unvalidated framework — a specification and template set,
not yet proven against a real deployment. See
[`examples/`](examples/README.md) for where worked examples will go once
it's been run against a real repository, and
[`governance/quality-rubric.md`](governance/quality-rubric.md) for how to
assess a populated knowledge set honestly.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE).
