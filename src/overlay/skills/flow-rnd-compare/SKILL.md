---
name: flow-rnd-compare
description: "Flow where independent authors develop competing solutions to one goal and an independent judge compares them."
disable-model-invocation: true
---

# Flow: compare

Use when the goal is clear and no solution is developed yet. Developed options are `flow-rnd-select`; a field without a goal is `flow-rnd-discover`; something ready may exist: `flow-rnd-scout`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search. Settled decisions and dead ends go into the brief.
2. `rnd-frame-problem` and the criteria the solutions are judged by: hard conditions apart from wishes, each with its measure. **Stop: the frame and the criteria.** A later change of the criteria is shown to the user and restarts the comparison.
3. `rnd-develop-rivals` with that brief: independent authors who do not see each other's work, an independent judge, your own comparison beside it, and the assembly of the winner with parts of the others where the whole stays coherent. Doing nothing, or keeping what exists, is judged with them. The winner is not asked for there: it is shown in step 6, after the attack. Fewer than two different solutions is an incomplete run: say so.
4. A fresh `rnd-worker` attacks the assembled solution with counterexamples: a real case that breaks it, a hard condition it misses, a part taken from another author that does not fit the base. A found defect is repaired or the solution is returned as undecided.
5. A claim that only a run can settle is named with its threshold. When it decides the choice, offer `flow-rnd-hypothesis` before the choice.
6. Show in chat: the winner and how it works, what was taken from the others, why each other one lost, what is unproven. **Stop: the choice.**
7. Write the solutions into the survey record and the choice with `rnd-record-decision`.

## Done

One developed solution is chosen by the user, or the record says undecided and names the fact that is missing.
