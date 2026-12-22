---
name: flow-rnd-compare
description: "Flow where independent authors develop competing solutions to one brief and a fresh judge compares them."
disable-model-invocation: true
---

# Flow: compare

Purpose: get real alternatives by having them developed separately, instead of one favourite and two straw men.

Use when the goal is clear and no solution is developed yet. Ready options are `flow-rnd-select`; an open field is `flow-rnd-discover`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Steps

1. `knowledge-store`, Recall first.
2. `frame-problem`. Gate 1: the frame, with the targets the solutions are judged by.
3. **Brief.** One text for all authors: frame, targets, settled decisions, sources, expected detail. Unknowns are listed as unknowns. It does not hint at a preferred answer.
4. **Develop.** One fresh `rnd-author` per solution, none of whom sees another's work. Each returns the mechanism, a sketch detailed enough to judge, assumptions, what it gives up, and the approaches it rejected.
   When two return the same mechanism, launch one more author and name only the part of the problem nobody explored. Fewer than two different solutions is an incomplete run: say so.
5. Write the survey record with every solution in full, named A, B, C.
6. **Judge.** As many fresh `rnd-worker` subagents as the depth sets get the brief and that record, without your view. A judge returns one table, solutions by targets, with a reason per cell, the ranking, and the facts that would change it. It checks shared assumptions as strictly as separate ones. Meanwhile compare them yourself, then settle each disagreement by the source, not by votes.
7. **Combine.** Take the strongest as the base. Add a part of another only when the whole stays coherent, and name its origin.
8. A claim that only a run can settle goes to `gather-evidence` as a claim with a threshold.
9. `decide-on-evidence`. Gate 2: the choice.

## Done

The decision record holds the chosen approach, what was taken from the others, why each other one lost, and the claims still unproven.
