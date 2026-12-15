# Workflow: Investigate Bug

## Steps

1. **Reproduce or confirm the symptom** before consulting knowledge docs —
   do not let a documented assumption override an actually-observed
   behavior; if they conflict, that's a `CONFLICTED` entry waiting to
   happen (see step 4).
2. **Check `ENGINEERING_KNOWLEDGE.md` first**, specifically "Failed
   approaches" and "Production data reality" — a surprising number of
   bugs are either a previously-known issue resurfacing, or a production
   data divergence nobody told the reporter about. Search by
   `affected_paths` overlapping the suspected area.
3. **If the bug involves data that looks malformed**, run
   `skills/production-reality-analysis` rather than assuming it's a new
   one-off — check whether it matches a known divergence pattern or is
   genuinely new (in which case, record it as a new entry once
   confirmed).
4. **If the root cause contradicts a `VERIFIED`/`CONFIRMED` knowledge
   entry**, do not silently treat the entry as wrong and move on. Record
   it as `CONFLICTED` (per `agents/AGENTS.md` rule 2) and surface it —
   the entry being wrong is itself useful information, but someone with
   authority over that decision should confirm the correction.
5. **Fix within the boundaries from `agents/AGENTS.md`** — a bug fix that
   touches a `requires_approval` path still requires approval. "It's just
   a bug fix" is not an exemption.
6. **Knowledge Synchronization** — if the bug stemmed from an undocumented
   constraint or data reality, add the entry now so the next
   investigation doesn't start from zero. If the bug reveals that an
   existing entry was based on an outdated assumption, mark it
   `superseded` and explain why.

## Anti-pattern this workflow prevents

Fixing the symptom, shipping, and letting the root-cause knowledge
evaporate the moment the ticket closes — the same bug class then resurfaces
under a different symptom six months later with nobody remembering this
investigation happened.
