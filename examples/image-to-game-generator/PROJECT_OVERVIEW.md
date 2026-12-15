# Project Overview

**Name:** Image-to-Game Generator (MVP)
**One-line description:** Upload 1-5 images and a prompt; get back a
playable 2D browser game that uses your images as the actual game sprites.
**Current stage:** prototype (pre-launch, no production users yet)

## Who this serves

Individual end users experimenting with turning personal photos/art into
a small playable game in the browser — no install, no account, no
publishing pipeline. Not an internal tool and not aimed at another system
consuming it programmatically (no API surface in this MVP).

## What success looks like

- A user can go from "1-5 images + one sentence" to a playable game in
  under a few seconds, with the uploaded images visibly present as
  sprites (not replaced by generic art).
- The generated game is coherent with the prompt's stated genre, lives,
  and difficulty intent, often enough that the mapping feels intentional
  rather than random.

## Explicit non-goals

- Not 3D, not multiplayer, not open-world.
- Not a general-purpose game engine — only two fixed genre templates
  (Platformer, Top-down Arcade) exist; the AI does not invent new game
  mechanics.
- Not persisted — no save/share/export of a generated game in this MVP.
- Not "inspiration-driven" — this is deliberately asset-driven: an
  uploaded image becomes the literal sprite, never a prompt for a
  separately-generated image.

## Key stakeholders / decision owners

Evidence: UNKNOWN | source: human_confirmation | ref: not yet assigned — this is a solo prototype repository at time of analysis; no named product owner recorded.

## Evidence

Evidence: CONFIRMED | source: conversation | ref: scope decision recorded directly by the project owner before this analysis was run (asset-driven vs. inspiration-driven; MVP genres limited to Platformer + Top-down Arcade; 1-5 image input bound)
