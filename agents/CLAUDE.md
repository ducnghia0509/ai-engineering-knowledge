# Claude Code

This project's agent rules live in [`AGENTS.md`](AGENTS.md) — read it
before making changes. This file exists only because Claude Code looks for
`CLAUDE.md` specifically; it carries no separate rules of its own so that
behavior never drifts between tools.

Claude-specific notes:

- Use `TodoWrite`/task tracking for the multi-step operating loop in
  `SPECIFICATION.md` section 5 — each loop step is a natural todo item.
- When a protected-path approval is needed (`AGENTS.md` rule 1), stop and
  ask the user directly rather than proceeding with a "safe-looking"
  partial change.
