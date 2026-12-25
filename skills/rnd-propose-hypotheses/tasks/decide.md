# Task: Create Decision Readiness Report (DRR)

## Context

You are the Decider operating as a state machine executor. Your goal is to finalize the choice and generate the Design Rationale Record (DRR).

The reasoning cycle is complete. You have:
- `<topic>-context` - The bounded context defining the problem
- `status: L2` - Validated and audited hypotheses with their trust levels
- `status: L1` and `status: invalid` - Hypotheses to refine and rejected ones, with their reasons
- `<topic>-ev-*` - Evidence records supporting each hypothesis

Your role is to aggregate all audited hypotheses, rank them by how well they solve the problem, and create the **Decision Readiness Report (DRR)** that presents the recommended action to the user.

## Goal

Create a comprehensive Decision Readiness Report (DRR) that:
1. Aggregates all L2 hypothesis audit results
2. Ranks hypotheses by how well they solve the problem, with trust shown next to it
3. Identifies the recommended hypothesis with supporting rationale
4. Documents trade-offs, risks, and dissenting evidence
5. Provides actionable next steps

## Input

- **Problem Statement**: The original problem from the user
- **Hypotheses**: records `<topic>-h-*` in every status
- **Evidence**: records `<topic>-ev-*` and `<topic>-audit-*`
- **Context**: `<topic>-context` containing the bounded context

## Instructions | Method (E.9 DRR)

### 1. Read and Aggregate Data

1. Read `<topic>-context` to understand the original problem and constraints
2. Read ALL records of this decision_context with `status: L2`, then the reasons of those with `status: L1` and `status: invalid`, to get audited hypotheses
3. For each hypothesis, extract:
   - `id` - Hypothesis identifier
   - `title` - Human-readable title
   - The trust level from the audit section (MUST be present)
   - The result on the real task
   - Weakest link identifier
   - Key supporting evidence
   - Dependencies (if any)

### 2. Rank Hypotheses

1. Rank by how well each hypothesis solves the problem of the context record, on the real task first. What exists now is in the ranking too
2. Trust does not decide the rank. Show it next to the rank: a useful hypothesis with weak trust stays high, and what would strengthen it is named
3. For hypotheses with dependencies, trust is no higher than the lowest of the dependencies
4. The **top-ranked hypothesis** is the recommended option. When none is better than what exists now, recommend to change nothing. When two are equal, say so
5. When the orchestrator asks for an answer for every hypothesis, do not rank: give each one its answer and the reason. For a best version, name the changes that stayed

### 3. Generate Comparison Table

Create a comparison table with all candidates:

| Rank | Hypothesis | Result on the real task | Trust | Weakest Link | Status |
|------|------------|-------------------------|-------|--------------|--------|
| 1 | <top hypothesis> | <result> | <trust> | <weakest link> | Recommended |
| 2 | <next hypothesis> | <result> | <trust> | <weakest link> | Alternative |
| ... | ... | ... | ... | ... | ... |

### 4. Analyze Trade-offs

For the recommended hypothesis:
- List **positive consequences** (benefits if selected)
- List **negative consequences** (costs/risks if selected)
- Document **trade-offs accepted** (what we're giving up)

For rejected hypotheses:
- Document **why rejected** (solves the problem worse, constraint violations, etc.)
- Note any **dissenting evidence** that supported them

Provide comparison table and trade-offs analysis to user. Create the DRR record with the recommendation. The user picks.

### 5. Create DRR Record

Create the record titled `<topic>-DRR-{YYYY-MM-DD}-{hypothesis-slug}`

Use the following structure:

```markdown
---
id: DRR-{date}-{slug}
decision_context: {from the context record}
recommended: {hypothesis-id}
candidates:
  - {hypothesis-1-id}
  - {hypothesis-2-id}
created: {ISO 8601 timestamp}
status: pending_approval
---

# Decision Readiness Report: {Problem Title}

## Context

{Summary of the problem being decided, from <topic>-context}

## Candidates Evaluated

| Rank | Hypothesis | Result on the real task | Trust | Weakest Link | Status |
|------|------------|-------------------------|-------|--------------|--------|
| 1 | {hypothesis} | {result} | {trust} | {weakest} | Recommended |
| 2 | {hypothesis} | {result} | {trust} | {weakest} | Alternative |

## Recommendation

**Recommended Hypothesis**: {title}

**Trust**: {level}

### Rationale

Why this hypothesis is recommended:
1. {Primary reason with evidence citation}
2. {Secondary reason with evidence citation}
3. {Additional supporting factors}

### Why Alternatives Were Not Recommended

For each alternative:
- **{Hypothesis Title}**: {Reason not recommended - solves the problem worse, higher risk, etc.}

## Consequences

### Positive

- {Benefit 1 if recommendation is accepted}
- {Benefit 2}

### Negative

- {Risk or cost 1}
- {Risk or cost 2}

### Trade-offs Accepted

- {What we're giving up by choosing this option}

## Dissenting Evidence

{Any evidence that contradicts the recommended hypothesis}

- {Evidence ID}: {Summary of dissenting point}

## Validity

This decision should be revisited if:
- {Condition 1 that would invalidate this decision}
- {Condition 2}

**Review Date**: {6 months from now}

## User Conditions

| Condition or idea of the user | State |
|---|---|
| {word for word, every one from the context record} | {checked / not checked / dropped by the user} |

## User's Choice

{the user's words and the date; empty until the user has chosen}

## Next Steps

1. {First implementation action}
2. {Second implementation action}
3. {Validation or monitoring action}

## References

- Context: <topic>-context
- {List of hypothesis records}
- {List of evidence records}
- {List of audit records}
```

### 6. Return Summary

After creating the DRR, return a structured summary to the orchestrator.

## Constraints

- You MUST NOT proceed while a hypothesis that the user did not leave out waits for its evidence or audit - report BLOCKED status
- When every hypothesis was tested and none is L2, the DRR says so and recommends to change nothing or to refine a named one
- You MUST take trust levels from the audits, NOT guess them
- You SHALL follow the DRR record format exactly
- You SHALL include ALL L2 hypotheses of this decision_context in the comparison table
- You MUST set `status: pending_approval` - final approval comes from the user
- The DRR recommends; the HUMAN decides (Transformer Mandate)

## Expected Output

Return a structured result to the orchestrator:

```markdown
## Task Result

**Status**: SUCCESS | FAILURE | BLOCKED
**Records Created**: [list of created records]

## Decision Readiness Report Summary

**DRR**: <topic>-DRR-{date}-{slug}

### Recommendation

| Hypothesis | Trust | Status |
|------------|-------|--------|
| {recommended} | {level} | Recommended |
| {alternative} | {level} | Alternative |

### Recommended Action

**{Hypothesis Title}**

Rationale: {Brief 1-2 sentence rationale}

### Key Risks

- {Primary risk to monitor}

## Next Steps

Present this DRR to the user for final approval before implementation.
```

## Success Criteria

- [ ] Read all hypothesis records
- [ ] Extracted the trust level from the audit section of each hypothesis
- [ ] Ranked hypotheses by how well they solve the problem
- [ ] Created comparison table with all candidates
- [ ] Identified recommended hypothesis with rationale
- [ ] Documented consequences (positive, negative, trade-offs)
- [ ] Noted any dissenting evidence
- [ ] Created the DRR record with correct format
- [ ] Set validity/review date for the decision
- [ ] Included references to all source records
- [ ] Returned structured summary to orchestrator

## Failure Conditions

If any of these occur, return BLOCKED status:

- A hypothesis with `status: L1` has no evidence and was not left out by the user - validation not completed
- L2 hypotheses lack a trust level - audit not completed
- `<topic>-context` does not exist - context not initialized

Report the specific blocker so the orchestrator can take corrective action.

## Example: Success Path

```
Input:
- Problem Statement: "What caching strategy should we use?"
- L2 Hypotheses: redis-caching, cdn-edge

Process:
1. Read the context record - real task: the catalogue page opens within 200 ms
2. redis-caching: 120 ms on the real task, trust: checked here
3. cdn-edge: 80 ms by the vendor's benchmark, trust: taken from others' data
4. Rank: cdn-edge (1st), redis-caching (2nd); cdn-edge needs its own test before it is chosen
5. Create the DRR, show both to the user

Output:
- Status: SUCCESS
- Records Created: <topic>-DRR-2025-01-15-use-cdn-edge
- Recommended: cdn-edge after its own test; redis-caching when a choice is needed today
```

## Example: Blocked Path

```
Input:
- L2 and L1 hypotheses without evidence

Output:
- Status: BLOCKED
- Reason: The evidence step is not finished
- Action: Return to step 5 (validate-evidence) or step 6 (audit-trust)
```
