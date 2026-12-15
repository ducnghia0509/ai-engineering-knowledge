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
a project the analyzing agent did not write.

Its addendum section closes four follow-up gaps with real tests, not
just more documentation: production-reality claims checked against real
accumulated application data (not seeded), a real approval-boundary test
where a fresh agent independently found the protection and stopped on
its own, a hard git-hook enforcement layer verified end-to-end with
actual `git commit` runs, and a vendor-doc verification pass that found
and fixed a real bug in this framework's own Codex adapter design. Two
gaps remain open and are stated as such: a live production deployment
with real users, and scale-testing against a large, messy, multi-year
codebase.

Add further examples here as the framework gets used elsewhere —
particularly against those two remaining gaps.
