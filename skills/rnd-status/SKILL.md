---
name: rnd-status
description: "Display the current state of the FPF knowledge base"
---

# Status Check

Display the current state of the FPF knowledge base.

Records are described in `../rnd-propose-hypotheses/STORAGE.md`. Read it first.

## Action (Run-Time)

1. **Find the Topic:** the one the user named, otherwise list the topics and ask.
2. **Count Hypotheses:** List records in each knowledge layer:
    - `status: L0` (Proposed)
    - `status: L1` (Verified)
    - `status: L2` (Validated)
    - `status: invalid` (Rejected)
3. **Check Evidence Freshness:** Look through the evidence records for expired evidence.
4. **Count Decisions:** List the DRR records.
5. **User Conditions:** Take every condition, decision and idea of the user from the context record and the DRR records, with its state.
6. **Compare the Frame:** Compare the problem in the context record with what the user wants now. Name the difference and ask which one holds.
7. **Report to user:** which step of seven, what is known, what is left.

## Status Report Format

```markdown
## FPF Status

### Topic

<topic>: <problem in one line>

### Current Phase
Based on hypothesis distribution: ABDUCTION | DEDUCTION | INDUCTION | DECISION | IDLE

### Hypothesis Counts

| Layer | Count | Status |
|-------|-------|--------|
| L0 (Proposed) | 3 | Awaiting verification |
| L1 (Verified) | 2 | Awaiting validation |
| L2 (Validated) | 1 | Ready for decision |
| Invalid | 1 | Rejected |

### Evidence Status

| Total | Fresh | Stale | Expired |
|-------|-------|-------|---------|
| 5 | 3 | 1 | 1 |

### Warnings

- 1 evidence record is EXPIRED: ev-benchmark-old-2024-06-15
- Consider running `/rndsb:rnd-decay` to review stale evidence

### User Conditions

| The user's words | State |
|---|---|
| every meeting must be findable in Russian | not checked |

### Recent Decisions

| DRR | Date | Winner |
|-----|------|--------|
| DRR-2025-01-15-use-redis | 2025-01-15 | redis-caching |
```

## Phase Detection Logic

Determine current phase by examining the knowledge base state:

| Condition | Phase | Next Step |
|-----------|-------|-----------|
| No context record | NOT INITIALIZED | Run `/rndsb:rnd-propose-hypotheses` |
| L0 > 0, L1 = 0, L2 = 0 | ABDUCTION | Continue with verification |
| L1 > 0, L2 = 0 | DEDUCTION | Continue with validation |
| L2 > 0, no recent DRR | INDUCTION | Continue with audit and decision |
| DRR with `status: pending_approval` | DECISION | Ask for the choice |
| Recent accepted DRR exists | DECISION COMPLETE | Review decision |
| All empty | IDLE | Run `/rndsb:rnd-propose-hypotheses` |

When the context record has "## Decisions", give the phase of each decision.

## Evidence Freshness Check

For each evidence record:
1. Read the field `expires`
2. Compare with current date
3. Classify:
   - **Fresh**: `expires` > today + 30 days
   - **Stale**: `expires` > today but < today + 30 days
   - **Expired**: `expires` < today
   - **Waived**: expired, with a waiver record whose date has not passed

Skip evidence with `status: superseded`.

If any evidence is stale or expired, warn the user and suggest `/rndsb:rnd-decay`.

## Example Output

```
## FPF Status

### Current Phase: DEDUCTION

You have 3 hypotheses in L0 awaiting verification.
Next step: Continue the FPF workflow to process L0 hypotheses.

### Hypothesis Counts

| Layer | Count |
|-------|-------|
| L0 | 3 |
| L1 | 0 |
| L2 | 0 |
| Invalid | 0 |

### Evidence Status

No evidence records yet (hypotheses not validated).

### No Warnings

All systems nominal.
```
