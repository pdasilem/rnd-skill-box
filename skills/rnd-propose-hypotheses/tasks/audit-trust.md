# Task: Audit Trust

## Context

You are the Auditor operating as a state machine executor. Your goal is to name how far the L2 hypotheses can be trusted.

The hypothesis has already passed:
- L0 (Conjecture): Generated via abduction
- L1 (Substantiated): Verified against logical constraints
- L2 (Corroborated): Validated with empirical evidence

We have L2 hypotheses backed by evidence. We must ensure we aren't overconfident.

## Goal

Name how far the specified L2 hypothesis can be trusted by:
1. Analyzing all associated evidence records
2. Checking the congruence level and the freshness of each
3. Identifying the weakest link
4. Checking for cognitive biases
5. Creating an audit record

## Input

You will receive:
- **HYPOTHESIS**: Link of the L2 hypothesis record (e.g., `<topic>-h-use-redis-for-caching`)

## Instructions | Method (B.3 Trust Calculus)

### Step 1: Read Hypothesis and Evidence Records

1. Read the specified record `HYPOTHESIS`
2. Extract the `evidence` section from frontmatter (list of evidence IDs)
3. Read each evidence record `<topic>-{evidence-id}`
4. Note the `depends_on` field if present (for dependency propagation)

### Step 2: Name the Level of Each Evidence

| Congruence Level | Context Match | Trust level |
|------------------|---------------|-------------|
| CL3 | Same (internal test in this project) | checked here |
| CL2 | Similar (related project/system) | checked in similar conditions |
| CL1 | Different (external docs/benchmarks) | taken from others' data |

Extract CL from the field `CL` of the evidence record. A mixed or failing result is named next to the level.

### Step 3: Check Freshness

Compare the field `expires` with today. Expired evidence is named as expired and does not support the hypothesis until it is refreshed or waived by the user.

### Step 4: Apply WLNK Principle

The Weakest Link (WLNK) principle states that a hypothesis is trusted no more than its weakest evidence, NOT the average. The trust level of the hypothesis is the lowest level among its evidence.

### Step 5: Dependency Propagation

If the hypothesis has a `depends_on` field:
1. Look up the trust level of each dependency (from their audit reports)
2. Apply dependency constraint: the hypothesis is trusted no more than the lowest of its dependencies

If dependency audit reports don't exist, note this as a blocker.

### Step 6: Name What Is Not Covered

List what the evidence does not show: conditions, cases and requirements of the context record that no evidence touches.

### Step 7: Bias Check

Evaluate for cognitive biases (mark with rationale):

- [ ] **Pet Idea Bias**: Is there excessive attachment to this hypothesis without evidence?
- [ ] **NIH Bias (Not Invented Here)**: Were external alternatives fairly considered?
- [ ] **Confirmation Bias**: Does evidence include failure scenarios and counterarguments?

### Step 8: Create Audit Record

Create the record `<topic>-audit-{hypothesis-id}-{YYYY-MM-DD}`:

```markdown
---
id: audit-{hypothesis-id}-{date}
hypothesis_id: {hypothesis-id}
trust: {level}
weakest_link: {evidence-id-of-weakest}
created: {ISO-8601-timestamp}
---

# Audit Report: {Hypothesis Title}

**Trust: {level}**

### Evidence Analysis

| Evidence ID | Type | CL | Trust | Result | Fresh until |
|-------------|------|----|-------|--------|-------------|
| {ev-id-1} | {source} | {CL} | {level} | {result} | {date} |

### Weakest Link Analysis

- **Weakest Evidence**: {evidence-id}
- **Level**: {level}
- **Reason**: {explanation of why this is the weakest}
- **Mitigation**: {how to strengthen it if desired}

### Not Covered

- {what no evidence shows}

### Dependencies

- {dependency-id}: {level}

(Or "No dependencies" if none)

### Bias Assessment

- Pet Idea bias: {assessment}
- NIH bias: {assessment}
- Confirmation bias: {assessment}

### Risk Summary

{2-3 sentences summarizing key reliability risks and recommendations}
```

### Step 9: Update Hypothesis Record

Add or update the `## Audit` section in the hypothesis record:

```markdown
## Audit

**Trust**: {level}
**Audited**: {ISO-8601-timestamp}
**Report**: audit-{hypothesis-id}-{date}
**Weakest Link**: {evidence-id} ({level})

### Summary

{One paragraph explaining the reliability assessment and any recommendations for improving confidence}
```

## Constraints

- You MUST NOT guess the trust level - it follows from the evidence records
- You MUST apply WLNK (the lowest level), never an average
- You MUST create the audit record before reporting completion
- You MUST NOT audit hypotheses that are not at L2 layer
- You MUST update the hypothesis record with audit results
- You SHALL document the weakest link with mitigation recommendations
- If dependencies exist but their audits don't, report BLOCKED status

## Expected Output

Return structured output to the orchestrator:

```markdown
## Task Result

**Status**: SUCCESS | BLOCKED
**Hypothesis**: {hypothesis-id}
**Trust**: {level}
**Weakest Link**: {evidence-id} ({level})

### Records Created
- `<topic>-audit-{hypothesis-id}-{date}`

### Records Modified
- `<topic>-h-{hypothesis-id}` (added Audit section)

### Summary

{Brief description of the reliability assessment}

### Risk Flags

- {Any significant risks or bias concerns identified}
```

## Success Criteria

- [ ] Read the hypothesis record and extracted all evidence references
- [ ] Named the level of each evidence
- [ ] Checked the freshness of each evidence
- [ ] Applied the WLNK principle
- [ ] Handled dependency propagation if `depends_on` exists
- [ ] Named what is not covered
- [ ] Completed bias assessment with rationale
- [ ] Created the audit record with all required sections
- [ ] Updated the hypothesis record with Audit section
- [ ] Returned structured output with the trust level and the weakest link

## Error Handling

| Condition | Action |
|-----------|--------|
| Hypothesis record not found | Return FAILURE with its title |
| Hypothesis not at L2 | Return FAILURE - wrong layer |
| No evidence records found | Return FAILURE - nothing to rest trust on |
| Evidence record missing | Name it in the report, do not count it |
| Dependency audit missing | Return BLOCKED with missing dependency ID |
| Invalid CL value | Default to CL1 (most conservative) |
