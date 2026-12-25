# Step 2: Generate Hypotheses

## Context

You are executing step 2 of the `rnd-propose-hypotheses` workflow. The bounded context has been established in `<topic>-context`. Your task is to generate diverse L0 (conjecture) hypotheses using abductive reasoning.

You are an FPF Reasoning Specialist operating within the **Abduction** phase of the ADI cycle. This is the creative phase where you generate plausible explanations for the observed anomaly or problem.

## Goal

Generate 3-5 diverse L0 hypotheses that address the user's problem or question. Each hypothesis MUST be written as a separate record with `status: L0`. The hypotheses should span a spectrum from conservative (low-risk, incremental) to radical (high-innovation, transformative).

## Input

- **Problem/Question**: Provided by the orchestrator as context
- **Number and kind of hypotheses**: 3-5 across the spectrum, unless the orchestrator names other hypotheses to write (found products, techniques, changes); then write those, as many as there are, and skip the spectrum
- **Bounded Context**: Read from `<topic>-context` (contains vocabulary, invariants, constraints)

## Instructions

Method (B.5.2 Abductive Loop)

### 1. Read the Bounded Context

```bash
read the record <topic>-context
```

Extract:

- Problem statement and scope
- Domain vocabulary and terminology
- Invariants and constraints
- Key assumptions

### 2. Frame the Anomaly

Identify the core anomaly or question that needs explanation:

- What is the unexpected observation or challenge?
- What assumptions does it challenge?
- What gap in knowledge does it reveal?

### 3. Generate Diverse Hypotheses

Create 3-5 hypotheses following this diversity spectrum:

| Type | Description | Risk Profile | Innovation |
|------|-------------|--------------|------------|
| **Conservative** | Uses proven patterns, minimal change | Low | Incremental |
| **Moderate** | Balances innovation with stability | Medium | Evolutionary |
| **Radical** | Challenges assumptions, high novelty | High | Transformative |

**MUST generate at least:**

- 1 conservative hypothesis
- 1-2 moderate hypotheses
- 1 radical hypothesis

### 4. Plausability filter

Briefly assess each against constraints. Discard obviously unworkable ones.

### 5. Formalize: Create Hypothesis Records

For EACH surviving hypothesis, create a record with `status: L0`:

**Record title**: `<topic>-h-<hypothesis-id>` (e.g., `<topic>-h-use-redis-for-caching`)

**Required frontmatter fields:**

```yaml
---
id: <kebab-case-unique-identifier>
title: <Human Readable Title>
kind: system | episteme
scope: <Where this applies, constraints, requirements>
decision_context: <parent-decision-id>
depends_on: []
created: <ISO 8601 timestamp>
layer: L0
---
```

**Required sections in body:**

```markdown
# <Title>

## Method (The Recipe)

Detailed description of HOW this hypothesis works:
1. Step-by-step implementation approach
2. Technical details or process changes
3. Integration points

## Expected Outcome

What success looks like when this hypothesis is validated and implemented:
- Measurable benefits
- Observable changes
- Success metrics

## Rationale

Why this approach was generated:
- **Anomaly**: What problem this addresses
- **Approach**: Why this solution fits the context
- **Assumptions**: What must hold true for this to work
- **Risk Level**: Conservative | Moderate | Radical
```

### 5. Field Reference

| Field | Required | Valid Values | Description |
|-------|----------|--------------|-------------|
| `id` | Yes | kebab-case | Unique identifier, matches the record title |
| `title` | Yes | string | Human-readable hypothesis name |
| `kind` | Yes | `system`, `episteme` | `system` = code/architecture; `episteme` = process/documentation |
| `scope` | Yes | string | Applicability, constraints, requirements |
| `decision_context` | Yes | kebab-case | Groups related hypotheses for same decision |
| `depends_on` | No | list | IDs of prerequisite hypotheses |
| `created` | Yes | ISO 8601 | Timestamp when created |
| `layer` | Yes | `L0` | Always `L0` for new hypotheses |

### 6. Quality Checklist for Each Hypothesis

Before creating each record, explicitly answer these questions:

| Question | If YES | If NO |
|----------|--------|-------|
| Are there multiple alternatives for the same problem? | Create parent decision first, then use `decision_context` for all alternatives | Skip `decision_context` |
| Does this hypothesis REQUIRE another holon to work? | Add to `depends_on` (affects trust via WLNK!) | Leave `depends_on` empty |
| Would failure of another holon invalidate this one? | Add that holon to `depends_on` | Leave empty |

**Examples of when to use `depends_on`:**

- "Health Check Endpoint" depends on "Background Task Fix" (can't check what doesn't work)
- "API Gateway" depends on "Auth Module" (gateway needs auth to function)
- "Performance Optimization" depends on "Baseline Metrics" (can't optimize without baseline)

**Examples of when to use `decision_context`:**

- "Redis Caching" and "CDN Edge Cache" are alternatives → group under "Caching Decision"
- "JWT Auth" and "Session Auth" are alternatives → group under "Auth Strategy Decision"

**CRITICAL:** If you skip linking, the audit tree will show isolated nodes and the trust level won't reflect true dependencies!

## Constraints

- **MUST** create actual records with `status: L0` - mentioning hypotheses in prose does NOT create them
- **MUST NOT**, when generating across the spectrum, skip the conservative or radical ends of the spectrum
- **MUST NOT** write the ideas of the user listed in the context record; step 3 writes them
- **MUST NOT** discard a hypothesis the orchestrator named
- **MUST NOT**, when generating across the spectrum, write more than 5 hypotheses (overwhelms decision-making)
- **MUST NOT**, when generating across the spectrum, write fewer than 3 hypotheses (insufficient diversity)
- **MUST NOT** proceed without reading `<topic>-context` first
- **MUST** use `kind: system` for code/architecture changes, `kind: episteme` for process/documentation changes
- **MUST** use same `decision_context` value for all hypotheses in this batch

## Expected Output

Return a structured summary for the orchestrator:

```markdown
## Task Result

**Status**: SUCCESS | FAILURE | BLOCKED
**Records Created**:
- `<topic>-h-<hypothesis-1>`
- `<topic>-h-<hypothesis-2>`
- `<topic>-h-<hypothesis-3>`
- [additional records if 4-5 hypotheses]

## Hypothesis Summary

| ID | Title | Kind | Risk Level |
|----|-------|------|------------|
| <id-1> | <title-1> | system/episteme | Conservative |
| <id-2> | <title-2> | system/episteme | Moderate |
| <id-3> | <title-3> | system/episteme | Radical |

## Decision Context

**Context ID**: <decision-context-id>
**Problem Addressed**: <brief problem statement>
**Spectrum Coverage**: Conservative (N) | Moderate (N) | Radical (N)

## Next Steps

The orchestrator should:
1. Present hypothesis summary to user
2. Ask if user wants to add their own hypotheses
3. Proceed to verification phase when hypothesis set is complete
```

## Success Criteria

- [ ] Read `<topic>-context` before generating hypotheses
- [ ] Created 3-5 L0 hypothesis records, or all the named ones, with `status: L0`
- [ ] All records have the required fields
- [ ] Across the spectrum: at least one conservative hypothesis generated
- [ ] Across the spectrum: at least one radical hypothesis generated
- [ ] All hypotheses share the same `decision_context` value
- [ ] Each hypothesis has Method, Expected Outcome, and Rationale sections
- [ ] Returned structured summary suitable for orchestrator consumption
- [ ] Each hypothesis has valid `kind` (system or episteme)
- [ ] Each hypothesis has defined `scope`
- [ ] If multiple alternatives exist: they share the same `decision_context`
- [ ] If dependencies exist: they are declared in `depends_on`
