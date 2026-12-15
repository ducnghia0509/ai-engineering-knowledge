# Agent adapters

[`AGENTS.md`](AGENTS.md) is the single source of truth for agent behavior.
Every other file in this directory (and `.github/copilot-instructions.md`
at the repo root) is a thin pointer — a few lines, tool-specific notes at
most — that exists only because a given coding tool looks for its own
filename. This prevents the rules from drifting out of sync across tools.

| Tool | File |
|---|---|
| OpenAI Codex / generic agents | [`CODEX.md`](CODEX.md) |
| Claude Code | [`CLAUDE.md`](CLAUDE.md) |
| Gemini CLI | [`GEMINI.md`](GEMINI.md) |
| GitHub Copilot | [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) |
| Cursor | add `.cursor/rules/` pointing here the same way |
| Windsurf | add a rule/memory entry pointing here the same way |

When adding support for a new tool: create the adapter file the tool
expects, make it point to `AGENTS.md`, add a row to this table. Do not copy
rule text into the new file.
