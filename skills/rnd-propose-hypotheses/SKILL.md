---
name: rnd-propose-hypotheses
description: Execute complete FPF cycle from hypothesis generation to decision
argument-hint: "[problem-statement]"
allowed-tools: Task, Read, Write, Bash, AskUserQuestion
---

# Propose Hypotheses Workflow

Execute the First Principles Framework (FPF) cycle: generate competing hypotheses, verify logic, validate evidence, audit trust, and produce a decision.

## User Input

```text
Problem Statement: $ARGUMENTS
```

Read [RULES.md](RULES.md) and [STORAGE.md](STORAGE.md) before step 1. A flow that started this workflow may name the hypotheses to write in step 2 and the steps to skip.

## Workflow Execution

Every agent below is `rnd-fpf-agent`. Its prompt names the topic and the full paths of the task file and of `STORAGE.md`, and has the line "Decision: <decision_context id and the question of this decision>". Each step takes only the hypotheses with that decision_context.

A hypothesis with `depends_on` starts in steps 5 and 6 after the ones it depends on.

### Step 1: Initialize Context (FPF Agent)

Look for earlier records of the topic, of any format, and pass their links.

Launch the agent:
- **Description**: "Initialize FPF context"
- **Prompt**:
  ```
  Read tasks/init-context.md and execute.

  Problem Statement: $ARGUMENTS
  User Words: <every condition, wish and idea of the user, word for word>
  Earlier Records: <links>

  **Write**: Context summary to <topic>-context
  ```

**Stop**: show the frame, wait for the yes.

---

### Step 2: Generate Hypotheses (FPF Agent)

Launch the agent:
- **Description**: "Generate L0 hypotheses"
- **Prompt**:
  ```
  Read tasks/generate-hypotheses.md and execute.

  Problem Statement: $ARGUMENTS
  Context: <link of the context record>
  Hypotheses to write: <only when the flow names them: each with its facts and link from "## Found">

  **Write**: hypothesis records with status L0

  Reply with summary table in markdown format:

    | ID | Title | Kind | Scope |
    |----|-------|------|-------|
    | ... | ... | ... | ... |
  ```

---

### Step 3: Add User Hypotheses (Main Agent, then FPF Agent, Conditional Loop)

1. Read all hypothesis records with status L0
2. Present summary table from agent response.
3. Every idea the user has already named in the context record becomes a hypothesis without asking.
4. Ask user: "Would you like to add any hypotheses of your own? (yes/no)"

For each idea of the user launch the agent:
- **Description**: "Add user hypothesis"
- **Prompt**:
  ```
  Read tasks/add-user-hypothesis.md and execute.

  User Hypothesis Description: <the user's words>

  **Write**: a hypothesis record with status L0
  ```

**Loop**: ask again after hypothesis is added.

**Exit**: When user says no or declines to add more.

---

### Step 4: Verify Logic (Parallel Sub-Agents)

**Condition**: User finished adding hypotheses.

For EACH hypothesis with status L0, launch a parallel agent:
- **Description**: "Verify hypothesis: <hypothesis-id>"
- **Prompt**:
  ```
  Read tasks/verify-logic.md and execute.

  Hypothesis: <link>
  Context: <link>

  **Update**: After you complete verification, set the status to L1 or invalid, or keep L0 with REFINE.
  ```

**Wait for all agents**, then check the statuses. Rework each REFINE once and verify it again. What is still REFINE, and every rework of an idea of the user, is shown at the stop.

Then write the plan of checks into the context record, one row per hypothesis:

| Hypothesis | Variant to test, and the strong one | Check on the real task | Other checks | Threshold | Where it runs | Expected cost |
|---|---|---|---|---|---|---|

The first row is what exists now, tried on the same real task.

When a check measures something, read [MEASURING.md](MEASURING.md) now. Write under the table the questions, the differences in settings and what happens when no variant passes.

**Stop**: show the hypotheses that fell with the reason, and the plan. Wait for the yes.

---

### Step 5: Validate Evidence (Parallel Sub-Agents)

Run the real task on what exists now first and write the raw result into "Real Task" of the context record.

For a measurement, first collect the raw answers of all variants and of what exists now. A fresh agent marks them in mixed order without names. Pass the marks to each validator.

For EACH hypothesis with status L1, launch a parallel agent:
- **Description**: "Validate hypothesis: <hypothesis-id>"
- **Prompt**:
  ```
  Read tasks/validate-evidence.md and execute.

  Hypothesis: <link>
  Real Task: <the task and the result of what exists now>
  Approved Plan: <the row of the plan>
  Marks: <for a measurement: the raw answers and their marks>

  **Update**: After you complete validation, set the status to L2 or invalid, or keep L1 with REFINE.
  ```

**Wait for all agents**, then check the statuses and the evidence records.

**Stop**: show the results, with the raw output on the real task, and the actual cost. A hypothesis with REFINE: ask whether to test its next variant. On yes: update the hypothesis, add a row to the plan with the cost, and after the yes to it repeat step 5 for this hypothesis. A BLOCKED one is shown with its reason; the user decides whether it is left out.

---

### Step 6: Audit Trust (Parallel Sub-Agents)

For EACH hypothesis with status L2, launch a parallel agent:
- **Description**: "Audit trust: <hypothesis-id>"
- **Prompt**:
  ```
  Read tasks/audit-trust.md and execute.

  Hypothesis: <link>

  **Write**: Audit report to <topic>-audit-{hypothesis-id}-{YYYY-MM-DD}

  **Reply**: with the trust level and weakest link
  ```

**Wait for all agents**, then check that the audit records are created.

---

### Step 7: Make Decision (FPF Agent, then Main Agent)

Launch the agent:
- **Description**: "Create decision record"
- **Prompt**:
  ```
  Read tasks/decide.md and execute.

  Problem Statement: $ARGUMENTS
  Context: <link>
  Hypotheses, Evidence, Audits: <links>
  Left out by the user: <links or none>
  Answer: <one choice | an answer for every hypothesis | the best version and the changes in it>

  **Write**: Decision record <topic>-DRR-{YYYY-MM-DD}-{slug}

  **Reply**: with decision record summary in markdown format:

  | Hypothesis | Result on the real task | Trust | Weakest Link | Status |
  |------------|-------------------------|-------|--------------|--------|
  | ... | ... | ... | ... | ... |

  **Recommended Decision**: <hypothesis title>

  **Rationale**: <brief explanation>
  ```

**Wait for agent**, then:

1. Read the DRR
2. Present results from agent response.
3. **Stop**: ask the user for the choice. If the user does not agree with the recommendation, launch the agent again with instruction to modify the decision as user wants.
4. Write the user's words into "User's Choice" and set `status: accepted` and the field `winner: <hypothesis id or none>`.
5. Present next steps:
   - Implement the selected hypothesis
   - Use `/rndsb:rnd-status` to check FPF state
   - Use `/rndsb:rnd-actualize` if codebase changes

---

## Completion

Workflow complete when:
- [ ] Context recorded in `<topic>-context`
- [ ] Hypotheses generated, verified, validated, and audited
- [ ] Every condition and idea of the user is marked checked, not checked or dropped by the user
- [ ] DRR created, with the user's choice
- [ ] Final summary presented to user
