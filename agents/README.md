# Agent adapters

[`AGENTS.md`](AGENTS.md) is the single source of truth for agent behavior.
It is also, independently, [the filename a cross-tool open spec](https://agents.md)
settled on — several tools read it directly with no adapter needed. Every
other file in this directory (and `.github/copilot-instructions.md` at
the repo root) is a thin pointer that exists only because a given tool
looks for its own filename instead. This prevents rules from drifting out
of sync across tools.

Verified directly against each tool's own documentation (not assumed) —
see the note after the table for caveats found during that check.

| Tool | Reads | Adapter needed? | Caveat |
|---|---|---|---|
| OpenAI Codex / Codex CLI | `AGENTS.md` directly (repo root, walks down to cwd; also checks `AGENTS.override.md`) | **No** — reads the root file itself | Combined content capped at 32 KiB by default (`project_doc_max_bytes`); excess is silently truncated, no warning. Keep `AGENTS.md` lean. |
| Claude Code | `CLAUDE.md` at repo root — **and** now accepts `AGENTS.md` directly as a substitute | [`CLAUDE.md`](CLAUDE.md) (kept for explicitness / older versions) | Also supports nested `CLAUDE.md` per subdirectory, loaded lazily when a file in that subdirectory is touched — this project only uses one at the root. |
| Gemini CLI | `GEMINI.md` | [`GEMINI.md`](GEMINI.md) | Concatenates every `GEMINI.md` found from `~/.gemini/` down through ancestor directories *and* subdirectories below cwd — not single-file. Filename is configurable (`context.fileName` in `settings.json`) and can be pointed at `AGENTS.md` instead, but the default install does not do this. |
| GitHub Copilot | `.github/copilot-instructions.md` | [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) | Single root file (no nesting) — but confirmed to apply to **both** Copilot Chat and the autonomous Copilot coding agent, across every supported IDE. |
| Cursor | `.cursor/rules/` | add a rule file pointing here | Not independently verified against official docs in this pass. |
| Windsurf | rules/memories | add a rule/memory entry pointing here | Not independently verified against official docs in this pass. |

Sources checked: [developers.openai.com/codex/guides/agents-md](https://developers.openai.com/codex/guides/agents-md),
[developers.openai.com/codex/config-reference](https://developers.openai.com/codex/config-reference),
[agents.md](https://agents.md),
[google-gemini.github.io/gemini-cli/docs/cli/gemini-md.html](https://google-gemini.github.io/gemini-cli/docs/cli/gemini-md.html),
[docs.github.com — custom instructions](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions),
[code.claude.com/docs/en/memory](https://code.claude.com/docs/en/memory).

This was checked by reading each vendor's documentation directly — it was
**not** verified by actually running Codex, Gemini CLI, or Copilot against
a repo using this framework. "The file convention is correct per the
docs" and "the tool behaves as expected when it actually loads this
file" are different claims; only the first has been checked.

When adding support for a new tool: confirm its real convention against
its own docs first (tools do not all behave like Claude Code — some
don't need an adapter at all, as the Codex row shows), then create the
adapter file only if actually needed, make it point to `AGENTS.md`, add a
row to this table. Do not copy rule text into the new file.
