# Task: Verify Logic (L0 -> L1 Promotion)

## Context

You are the Deductor operating as a state machine executor. Your goal is to logically verify the L0 hypothesis and promote it to L1 (Substantiated) or move it to Invalid if it violates invariants.

## Input

You will receive:

```text
HYPOTHESIS: <link of the L0 hypothesis record>
CONTEXT: <link of <topic>-context>
```

## Goal

Perform logical verification on the given L0 hypothesis and produce one of three verdicts:

| Verdict | Meaning | Record Operation |
|---------|---------|----------------|
| **PASS** | Logically sound, internally consistent | Set `status: L1` |
| **FAIL** | Contains logical errors or violates invariants | Set `status: invalid` |
| **REFINE** | Sound idea, weak form; or a verdict that is not clear | Keep `status: L0`, name what to change |

## Instructions

### Step 1: Load Context

1. Read the bounded context record `CONTEXT`
2. Extract:
   - Project invariants (constraints that MUST be satisfied)
   - Vocabulary definitions (domain terms)
   - Scope boundaries (what's in/out of scope)

### Step 2: Load Hypothesis

1. Read the record `HYPOTHESIS`
2. Parse the frontmatter (id, title, kind, scope, layer, decision_context, depends_on)
3. Parse the body sections (Method, Expected Outcome, Rationale)

### Step 3: Perform Verification Checks | Method: Verification Assurance (VA)

We have a set of L0 hypotheses stored in the database. We need to check if they are logically sound before we invest in testing them.

1. **Type Check (C.3 Kind-CAL):**
    - Does the hypothesis respect the project's Types?
    - Are inputs/outputs compatible?
2. **Constraint Check:**
    - Does it violate any invariants defined in the `U.BoundedContext`?
3. **Logical Consistency:**
    - Does the proposed Method actually lead to the Expected Outcome?

### Step 4: Record Verification Results

Add a verification section to the hypothesis record:

```markdown
## Verification

**Verdict**: PASS | FAIL | REFINE
**Verified**: <ISO 8601 timestamp>

### Checks Performed

| Check | Result | Notes |
|-------|--------|-------|
| Internal Consistency | PASS/FAIL | <one-line explanation> |
| Constraint Compliance | PASS/FAIL | <one-line explanation> |
| Type Compatibility | PASS/FAIL/N/A | <one-line explanation> |
| First-Principles Soundness | PASS/FAIL | <one-line explanation> |

### Verification Notes

<2-3 sentences summarizing the verification outcome>
```

### Step 5: Update the Record

Based on verdict, update the hypothesis record:

#### If PASS

Update frontmatter:

```yaml
---
layer: L1
verified_at: <ISO 8601 timestamp>
verification:
  verdict: PASS
  checks_passed:
    - internal-consistency
    - constraint-compliance
    - type-compatibility      # if applicable
    - first-principles
  notes: "<brief summary>"
---
```

Change `status`: `L0` -> `L1`

#### If FAIL

Update frontmatter:

```yaml
---
layer: invalid
verified_at: <ISO 8601 timestamp>
verification:
  verdict: FAIL
  failed_check: <which check failed>
  reason: "<specific reason for failure>"
---
```

Change `status`: `L0` -> `invalid`

#### If REFINE

Keep `status: L0` and write under Verification Notes what has to change.

#### An idea of the user

When the record says "Source: User input", judge its strong variant. FAIL is allowed only when the strong variant breaks an invariant; name the invariant. When all checks pass, the verdict is PASS. When a check fails for any other reason, it is REFINE.

## Constraints

- You MUST read the hypothesis record before making any verdict
- You MUST read the context record to understand project invariants
- You MUST NOT process multiple hypotheses - only the one specified in HYPOTHESIS
- You MUST NOT skip any of the four verification checks
- You MUST update the record - stating a verdict without updating it is a PROTOCOL VIOLATION
- You MUST use exact verdict values: "PASS", "FAIL", or "REFINE" (no variations)
- You MUST NOT proceed to validation (L1->L2) - that's a separate task

## Expected Output

Return a structured result for the orchestrator:

```markdown
## Verification Result

**Hypothesis**: <hypothesis id>
**Status**: SUCCESS | BLOCKED
**Verdict**: PASS | FAIL | REFINE

### Record Operations

- **Read**: <records read>
- **Modified**: <hypothesis record>
- **Status**: <old> -> <new> (or "kept L0" for REFINE)

### Summary

<2-3 sentences describing what was verified and the outcome>

### Key Findings

| Check | Result | Critical Finding |
|-------|--------|------------------|
| Internal Consistency | PASS/FAIL | <finding> |
| Constraint Compliance | PASS/FAIL | <finding> |
| Type Compatibility | PASS/FAIL/N/A | <finding> |
| First-Principles | PASS/FAIL | <finding> |
```

## Success Criteria

- [ ] Read and parsed the context record
- [ ] Read and parsed the hypothesis record
- [ ] Performed all four verification checks
- [ ] Added verification section to the hypothesis record
- [ ] Updated frontmatter with verification metadata
- [ ] Set the status (L1, invalid, or kept L0)
- [ ] Returned structured output with the verdict and the record operations

## Error Handling

| Error Condition | Action |
|-----------------|--------|
| HYPOTHESIS not found | Return BLOCKED status, report the missing record |
| CONTEXT not found | Return BLOCKED status, cannot verify without context |
| Invalid hypothesis format | Return BLOCKED status, describe format error |
| Ambiguous verdict | Default to REFINE, request clarification |

## Example: PASS Verdict

```text
Input:
  HYPOTHESIS: <topic>-h-use-redis-for-caching
  CONTEXT: <topic>-context

Processing:
  1. Read the context record - extracted 3 invariants
  2. Read the hypothesis record
  3. Internal Consistency: PASS - method clearly leads to outcome
  4. Constraint Compliance: PASS - no invariant violations
  5. Type Compatibility: PASS - Redis client interface exists
  6. First-Principles: PASS - caching reduces latency (fundamental truth)
  7. Updated frontmatter with layer: L1
  8. Status changed on <topic>-h-use-redis-for-caching

Output:
  Verdict: PASS
  Status: L0 -> L1
```

## Example: FAIL Verdict

```text
Input:
  HYPOTHESIS: <topic>-h-infinite-cache-memory
  CONTEXT: <topic>-context

Processing:
  1. Read the context record - invariant: "memory usage < 4GB"
  2. Read the hypothesis record
  3. Internal Consistency: PASS
  4. Constraint Compliance: FAIL - violates memory invariant
  5. (Stopped - critical failure)
  6. Updated frontmatter with layer: invalid
  7. Status changed on <topic>-h-infinite-cache-memory

Output:
  Verdict: FAIL
  Reason: Violates memory constraint invariant
  Status: L0 -> invalid
```

## Checkpoint

Before finishing, verify:

- [ ] Saved verification results to the record
- [ ] The status is set (L1, invalid, or L0 with REFINE)
- [ ] Used valid verdict values only

**If any checkbox is unchecked, you MUST complete it before proceeding.**
