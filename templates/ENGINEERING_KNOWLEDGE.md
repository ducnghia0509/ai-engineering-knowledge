<!--
TEMPLATE: ENGINEERING_KNOWLEDGE.md
Purpose: this is the file that makes this framework different from a
documentation generator. It records what cannot be reliably re-derived by
reading the code as it exists today: why things are the way they are, what
must not be touched, and where reality diverges from the clean model.

Every entry MUST carry an Evidence line (schemas/evidence.schema.json) and
SHOULD carry a stable id (schemas/knowledge-entry.schema.json) so other
documents and PRs can reference it, e.g. "see EK-014".

Do not delete an entry when it becomes obsolete — mark it
`status: superseded` and say what replaced it. The history of "why" is
often as valuable as the current state.
-->

# Engineering Knowledge

## 1. Historical decisions

<!-- decisions made for reasons not visible in the code -->

### EK-001: <!-- short title -->

**Statement:** <!-- what was decided and why -->
**Affected paths:** <!-- files/dirs -->
Evidence: <!-- VERIFIED | CONFIRMED | INFERRED | UNKNOWN | CONFLICTED --> | source: <!-- adr/commit/conversation --> | ref: <!-- locator -->

---

## 2. Failed approaches

<!-- solutions that look obviously better on paper and were already tried.
This is the single highest-value section for preventing an agent from
re-introducing a regression. -->

### EK-0xx: <!-- short title, e.g. "Synchronous payment capture" -->

**What was tried:** <!-- the approach -->
**Why it failed:** <!-- production incident, perf regression, data
corruption — be specific -->
**Do not re-attempt unless:** <!-- the condition that would make it safe
now, if any -->
**Affected paths:**
Evidence: <!-- status --> | source: <!-- incident/commit --> | ref: <!-- incident id, PR, postmortem link -->

---

## 3. Protected code

<!-- code that looks removable/refactorable but must not be changed
without approval. State requires_approval explicitly — this is what
agents/AGENTS.md enforces as a behavioral rule, this section only records
the knowledge. -->

### EK-0xx: <!-- short title -->

**Statement:** <!-- why this code must not be touched casually -->
**Affected paths:** <!-- exact paths -->
**Requires approval:** yes
Evidence: <!-- status --> | source: <!-- --> | ref: <!-- -->

---

## 4. Production data reality

<!-- where actual data diverges from the clean schema/model. This is what
lets an agent avoid "correct" refactors that break real records. -->

### EK-0xx: <!-- short title -->

**Statement:** <!-- e.g. "~12% of orders created before 2023-06 have a
null `region` field; downstream reporting treats null as 'legacy', do not
backfill without re-running the legacy-order migration" -->
**Affected paths:**
Evidence: <!-- status --> | source: data_observation | ref: <!-- query used, date observed, approx scale -->

---

## 5. External contract constraints

<!-- constraints on external-facing behavior that cannot change
unilaterally, cross-referenced from ARCHITECTURE.md's "External contracts"
section. -->

### EK-0xx: <!-- short title -->

**Statement:**
**Affected paths:**
**Requires approval:** yes
Evidence: <!-- status --> | source: <!-- --> | ref: <!-- -->

---

## 6. Open unknowns

<!-- explicitly recorded gaps. An UNKNOWN entry here is strictly better
than silence, because it tells an agent "do not assume, ask" instead of
the agent inferring confidently from incomplete code. -->

### EK-0xx: <!-- short title -->

**Statement:** <!-- what is not known -->
Evidence: UNKNOWN | source: <!-- where this gap was noticed --> | ref: <!-- -->

---

## 7. Conflicts

<!-- when two sources disagree (code says one thing, an ADR says another,
a teammate says a third). Record both, do not silently pick one. -->

### EK-0xx: <!-- short title -->

**Statement:** <!-- the disagreement itself -->
**Source A:** <!-- claim + ref -->
**Source B:** <!-- claim + ref -->
Evidence: CONFLICTED | source: <!-- both --> | ref: <!-- both refs -->
