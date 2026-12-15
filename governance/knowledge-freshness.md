# Knowledge Freshness

Rules for deciding when a knowledge entry needs re-verification, and how to
track it — the "vòng đời của tri thức" gap: this framework's original
design stated *that* docs should update with code, without defining *how*
staleness is detected.

## Signals that an entry may be stale

1. **`affected_paths` changed significantly** since `recorded_date`
   (tracked via `workflows/synchronize-knowledge.md` step 4's drift
   check) — the code the entry describes moved on without the entry
   being revisited.
2. **`review_due` has passed** (`schemas/evidence.schema.json`) — used for
   entries tied to a known future event, e.g. "re-verify after the Q3
   legacy-order migration completes."
3. **An `INFERRED` entry has existed for a long time without ever being
   upgraded to `VERIFIED`/`CONFIRMED`** — this usually means nobody
   revisits it; it should either be actively confirmed or explicitly kept
   as a known long-term unknown, not left to look more solid than it is
   just because it's old.
4. **A `CONFLICTED` entry has been open longer than other entries in the
   same category** — conflicts are meant to be resolved, not
   permanently parked.

## What "stale" triggers

Staleness is not an error state — it's a prioritization signal. On
detection:

- Add it to the next `documentation-audit` pass's flagged list.
- Do not downgrade or silently delete a stale `VERIFIED` entry — re-verify
  it (re-read the code/test it cites) before changing its status.
- If re-verification confirms it's still accurate, update
  `recorded_date` and move on — this is cheap and should happen often,
  not be treated as a big event.

## Tracking

`schemas/project-profile.schema.json`'s `open_unknowns` and
`open_conflicts` counts are the cheap, at-a-glance freshness signal.
Rising counts over time without a corresponding resolution rate indicate
the knowledge set is falling behind the codebase.
