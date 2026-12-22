---
name: flow-rnd-select
description: "Flow that chooses among known options by criteria fixed before anything is scored."
disable-model-invocation: true
---

# Flow: select

Purpose: choose among known options without bending the criteria towards a favourite.

Use when the options are on the table. Options still to be found are `flow-rnd-scout`; options still to be developed are `flow-rnd-compare`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Steps

1. `knowledge-store`, Recall first.
2. `frame-problem`, for the choice: what it must achieve, for how long, and how hard it is to undo. Before its gate add the **rules of the choice** to the frame:
   - the options, with "do nothing" when it is possible;
   - what each target stands for;
   - equal conditions: same version date, load, input and effort for every option;
   - what a missing value means;
   - how a tie is broken: by default, the option easier to undo.

   Gate 1: the frame with these rules. A later change of the rules is shown to the user and restarts the scoring.
3. Remove options that break a hard constraint, with the source.
4. Score one target across all options before the next target, so that no option collects a halo. Values come from `gather-evidence`; a guess is marked as a guess. Keep units: no sum of points across targets.
5. **Shake it.** Would the answer change with the least certain value at its other end, or with another order of targets? Name what flips it.
6. `decide-on-evidence`. Gate 2: the choice.

## Done

The decision record holds the rules as fixed at Gate 1, the table, and what would flip the choice.
