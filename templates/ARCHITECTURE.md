<!--
TEMPLATE: ARCHITECTURE.md
Purpose: describe how the system is built — components, data flow,
external contracts — independent of business rules (see FEATURES.md).
An agent uses this to do impact analysis before changing code: "what else
touches this?"
-->

# Architecture

## System map

<!-- components/services and how they connect. A diagram (even ASCII) plus
a short description of each box. Name real things: service names, not
"microservice A". -->

## Data flow

<!-- for each major flow: where data originates, what transforms it, where
it's persisted, what reads it downstream. This is what lets an agent
predict blast radius of a schema or contract change. -->

## External contracts

<!-- every external API, webhook, or partner integration this system
depends on or exposes. For each: -->

### <!-- Contract name -->

- **Direction:** <!-- inbound / outbound -->
- **Owner:** <!-- team/partner who controls the other side -->
- **Contract reference:** <!-- OpenAPI spec path, partner doc link, or
  "undocumented — inferred from payloads in <path>" -->
- **Can this change unilaterally?** <!-- yes / no — and why. If "no",
  link the relevant ENGINEERING_KNOWLEDGE.md entry explaining the
  constraint. -->

## Key technical decisions

<!-- decisions that shaped the architecture and are not obvious from
reading the code alone, e.g. "chose eventual consistency over
distributed transactions because X". If the decision also explains why a
past approach failed, that belongs in ENGINEERING_KNOWLEDGE.md as a
failed_approach entry — cross-reference it here instead of duplicating. -->

## Deployment & environments

<!-- environments that exist, what's different between them (not just
config values — behavioral differences, feature flags, data volume). -->

## Evidence

Evidence: <!-- VERIFIED | CONFIRMED | INFERRED | UNKNOWN --> | source: <!-- code / adr / human_confirmation --> | ref: <!-- locator, e.g. repo tree inspected on 2026-03-01 -->
