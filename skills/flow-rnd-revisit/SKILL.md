---
name: flow-rnd-revisit
description: "Flow that finds expired or outdated evidence and decisions and refreshes, downgrades or waives them."
disable-model-invocation: true
---

# Flow: revisit

Purpose: keep past decisions honest as the code, the tools and the outside world move.

Use on a schedule, after a large change, or when a past decision is questioned. A new question is `flow-rnd-hypothesis`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Steps

1. Collect through `knowledge-store`: metadata first, then only the `## Carrier` section of live evidence and the `## Reopen when` section of live decisions:
   - **expired**: evidence, surveys and decisions whose `due` has passed, and those due within 30 days;
   - **drifted**: evidence whose carrier is `path@commit` and `git diff --quiet <commit> -- <path>` reports a change;
   - **reopened**: decisions one of whose reopening conditions now holds.
2. Follow the links from each hit to the decisions that rest on it, and recompute their scores. A hit no live decision rests on is listed last.
3. Show one table: decision, what went stale, score before and after, proposed action, cost. Gate 1: the user picks an action per row.
   - **Refresh**: `gather-evidence` for the stale claims only. The new record links to the old one, which becomes `superseded`; the decision gets its new `due`.
   - **Downgrade**: the decision returns to `proposed`, and a hypothesis under it to `L1`.
   - **Waive**: status `waived`, with the user's reason and a new `due`, for the evidence and then for the decision.
   - **Reopen**: `flow-rnd-hypothesis` with the old decision as input.
4. A refresh that refutes a required claim goes to `decide-on-evidence`. Gate 2: the choice.

## Done

Every row has an action the user picked, and it is recorded.
