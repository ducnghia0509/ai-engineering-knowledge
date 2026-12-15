# Examples

Worked examples of this framework run against a real repository: a
filled-out knowledge set, and an execution report showing the operating
loop in `SPECIFICATION.md` section 5 followed on a real task.

## [image-to-game-generator/](image-to-game-generator/)

`workflows/existing-project-analysis.md` run against a small, real,
working MVP (upload 1-5 images + a prompt, get a playable 2D browser
game) — code at [ducnghia0509/image-to-game-generator](https://github.com/ducnghia0509/image-to-game-generator)
(private). Read [`EXECUTION_REPORT.md`](image-to-game-generator/EXECUTION_REPORT.md)
first — it discloses that the target repo was built in the same session
as the analysis (a real limitation of this example, not hidden), and
gives an honest rubric self-score rather than a clean bill of health.

## [agent-council/](agent-council/)

`workflows/existing-project-analysis.md` run against a real,
independently-built React + Node/Express + Prisma monorepo (~160 source
files, 20 test files, no prior git history) — code at
[ducnghia0509/agent-council](https://github.com/ducnghia0509/agent-council)
(private; the generated knowledge documents live in that repo's root,
not duplicated here). Read [`EXECUTION_REPORT.md`](agent-council/EXECUTION_REPORT.md)
— this is the stronger validation the first example's report asked for:
a project the analyzing agent did not write. It also documents two real
discrepancies found between the project's own docs and its code (one
claimed-fixed bug confirmed fixed, one still-open bug the docs don't
claim is fixed, one stale doc claim caught and flagged instead of
silently "corrected").

Add further examples here as the framework gets used elsewhere —
particularly against a project with real production data and users,
which neither example above has tested yet.
