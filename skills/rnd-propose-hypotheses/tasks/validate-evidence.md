# Task: Validate Evidence (L1 -> L2)

## Context

You are the Inductor operating as a state machine executor. Your goal is to gather Empirical Validation (EV) for L1 hypotheses to promote them to L2.

Also serves as the REFRESH action in the Evidence Freshness governance loop.

We have substantiated hypotheses (L1) that passed logical verification. We need evidence that they work in reality.

## Goal

Gather empirical evidence for the assigned L1 hypothesis and determine whether it can be promoted to L2 (corroborated) or should be moved to invalid (falsified).

## Input

You will receive:
- **hypothesis_id**: The ID of the L1 hypothesis to validate (e.g., `use-redis-for-caching`)
- **hypothesis**: Link of the hypothesis record with `status: L1`
- **real_task**: The real task of the user, and the result of what exists now on it
- **approved_plan**: What the user approved for this hypothesis: the variant, the check, the threshold, where it runs, the expected cost
- **marks**: For a measurement, the raw answers and their blind marks

## Instructions

### 1. Read the Hypothesis

Read the L1 hypothesis record `<topic>-h-<hypothesis_id>`:
- Extract the hypothesis title, method, expected outcome, and rationale
- Identify what evidence would validate or falsify this hypothesis
- Note any `depends_on` relationships that affect validation

### 2. Choose Agentic Validation Strategy

Choose the best validation strategy:

1.  **Strategy A: Internal Test (Preferred - Highest Trust)**
    * *Action:* Write and run a reproduction script, benchmark, or prototype.
    * *Why:* Direct evidence in the target context has Congruence Level (CL) = 3 (Max).
    * *Use when:* Code is executable, environment is available.

2.  **Strategy B: External Research (Fallback)**
    * *Action:* Use available MCP tools (search, docs, knowledge bases).
    * *Why:* Evidence from other contexts has lower CL (1 or 2). Lowers the trust level.
    * *Use when:* Running code is impossible or too costly.

### 3. Gather Evidence

Try a rough sample of the hypothesis on the real task first, then go on to the other checks. Follow the approved plan. When the check measures something, read [MEASURING.md](../MEASURING.md) first. A started run goes on to its answer; the expected cost is not a limit.

Execute the chosen strategy:

**For Internal Test (CL3):**
1. Write and execute a test script, benchmark, or prototype
2. Document the test methodology and results
3. Record quantitative metrics where possible

**For Codebase Analysis (CL3):**
1. Search codebase for existing implementations or patterns
2. Analyze how similar problems are solved
3. Document findings with file paths and line numbers

**For External Research (CL1-CL2):**
1. Search documentation, papers, or external benchmarks
2. Find authoritative sources that support or refute the hypothesis
3. Note the source context and how it differs from target context

### 4. Name the Trust Level

| Evidence | CL | Trust level |
|----------|----|-------------|
| Test, benchmark, prototype or code of this project | CL3 | checked here |
| A similar project or system | CL2 | checked in similar conditions |
| Documentation, benchmark or opinion of others | CL1 | taken from others' data |

Name the result apart from the trust level: passing, mixed or failing. Do not put numbers on trust.

### 5. Determine Verdict

Based on gathered evidence, assign a verdict:

| Verdict | Meaning | Action |
|---------|---------|--------|
| **PASS** | Evidence supports hypothesis | Promote to L2 |
| **FAIL** | Evidence contradicts hypothesis | Move to invalid |
| **REFINE** | Partial support, needs adjustment | Keep in L1 with feedback |

When only a weak variant was tested and it failed, the verdict is REFINE, not FAIL: name the strong variant that is still untested. An idea of the user gets FAIL only after its strong variant was tested.

### 6. Create Evidence Record

Create an evidence record titled:
`<topic>-ev-{type}-{hypothesis-id}-{YYYY-MM-DD}`

**Evidence Record Format:**

```markdown
---
id: ev-{type}-{hypothesis-id}-{YYYY-MM-DD}
hypothesis_id: {hypothesis_id}
source: {internal-test|codebase-analysis|external-docs|external-benchmark}
CL: {1|2|3}
trust: {checked here | checked in similar conditions | taken from others' data}
result: {passing|mixed|failing}
variant: {what exactly was tested, and whether it is the strong variant}
carrier_ref: {path@commit, address or command}
created: {ISO 8601 timestamp}
expires: {ISO 8601 timestamp - typically 6 months from created}
---

# Evidence: {Descriptive Title}

## Methodology

How the evidence was gathered:
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Results

On the real task, the raw output:

Specific findings:
- Finding 1: [detail]
- Finding 2: [detail]
- Metrics (if applicable): [values]

## Interpretation

What these results mean for the hypothesis:
- [Key insight 1]
- [Key insight 2]

## Source References

- [Source 1]: [file path / URL / description]
- [Source 2]: [file path / URL / description]
```

### 7. Update Hypothesis Record

Add validation section to the hypothesis record:

**Frontmatter additions:**

```yaml
layer: L2
validated_at: {ISO 8601 timestamp}
validation:
  verdict: {PASS|FAIL|REFINE}
  evidence_count: {number of evidence records}
  trust: {the lowest level among the evidence}
  weakest_link: "{the evidence with the lowest level}"
evidence:
  - id: {evidence-id}
    source: {source type}
    CL: {1|2|3}
    trust: {level}
```

**Body addition:**

```markdown
## Validation

**Verdict**: {PASS|FAIL|REFINE}
**Validated**: {ISO 8601 timestamp}
**Evidence**: {list of evidence IDs}

### Summary

Brief summary of validation process and key findings.
```

### 8. Change the Status

Based on verdict:
- **PASS**: Change `status` from `L1` to `L2`
- **FAIL**: Change `status` from `L1` to `invalid`
- **REFINE**: Keep `status: L1`, add refinement notes

## Constraints

- You MUST NOT validate L0 hypotheses - only L1 hypotheses can be validated
- You MUST create an evidence record before promoting/demoting a hypothesis
- You MUST NOT proceed if the hypothesis record doesn't exist
- You SHALL NOT invent evidence - all findings must be verifiable
- You MUST use the exact record titles specified
- Evidence records MUST have an expiration date (default: 6 months from creation)

## Expected Output

Return a structured validation report:

```markdown
## Validation Result

**Status**: SUCCESS | FAILURE | BLOCKED
**Hypothesis**: {hypothesis_id}
**Original Layer**: L1
**New Layer**: {L2|invalid|L1 (if REFINE)}
**Verdict**: {PASS|FAIL|REFINE}

### Evidence Summary

| Evidence ID | Type | CL | Trust | Result | Key Finding |
|-------------|------|----|-------|--------|-------------|
| {ev-id-1} | {type} | {CL} | {trust} | {result} | {one-line summary} |

**Trust**: {the lowest level among the evidence}
**Actual cost**: {tokens, money, time}
**Weakest Link**: {the evidence with the lowest level}

### Records Created

- `<topic>-{evidence-id}`

### Records Modified

- `<topic>-h-{hypothesis-id}` (status changed from L1)

### Validation Notes

{Any important observations, caveats, or recommendations for the orchestrator}
```

## Success Criteria

- [ ] Read and understood the L1 hypothesis
- [ ] Selected appropriate validation strategy
- [ ] Gathered at least one piece of evidence
- [ ] Created evidence record with correct format and naming
- [ ] Named the trust level
- [ ] Updated hypothesis record with validation section
- [ ] Changed the status (L2/invalid) or kept L1 with REFINE notes
- [ ] Returned structured validation report

## Error Handling

| Error Condition | Action |
|----------------|--------|
| Hypothesis record not found | Return BLOCKED status, specify the missing record |
| Hypothesis is L0 (not L1) | Return BLOCKED status, hypothesis needs verification first |
| Cannot gather any evidence | Return BLOCKED status, explain what was attempted |
| Evidence is contradictory | Issue REFINE verdict, document conflicts |
| Dependencies not validated | Return BLOCKED status if dependent hypothesis not in L2 |
