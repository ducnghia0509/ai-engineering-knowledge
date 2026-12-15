<!--
TEMPLATE: FEATURES.md
Purpose: describe what the system does from a business/user perspective,
independent of how it's implemented. ARCHITECTURE.md covers the "how".
This separation matters: business rules change without architecture
changing, and vice versa — an agent needs to know which kind of change it
is making.
-->

# Features

Each feature is one entry. Keep the business rule and its evidence
together so an agent can tell a documented rule from an assumption.

## Feature template (copy per feature)

### <!-- Feature name -->

**Summary:** <!-- 1-2 sentences, user-facing behavior -->

**Business rules:**
- <!-- rule 1, stated as a constraint, e.g. "Orders over $500 require
  manual approval before fulfillment" -->
- <!-- rule 2 -->

**Edge cases and exceptions:**
- <!-- documented exceptions to the rules above, and why they exist -->

**Depends on (architecture):** <!-- link to the relevant section in
ARCHITECTURE.md, e.g. "Order Service, Payment Gateway adapter" -->

**Depends on (engineering knowledge):** <!-- link to relevant entry ids in
ENGINEERING_KNOWLEDGE.md if this feature's behavior exists *because of* a
historical decision or production-data reality, e.g. "see EK-014" -->

**Evidence:**
Evidence: <!-- VERIFIED | CONFIRMED | INFERRED | UNKNOWN --> | source: <!-- code:path:line / adr / human_confirmation --> | ref: <!-- locator -->

---

<!-- Repeat the block above for each feature. For a new project (bootstrap
mode), most entries will start as INFERRED from the PRD or UNKNOWN pending
a product decision — record them as such rather than guessing confidently. -->
