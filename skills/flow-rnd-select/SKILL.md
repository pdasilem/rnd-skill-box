---
name: flow-rnd-select
description: "Flow that chooses among known options by criteria and a rule fixed before anything is scored."
disable-model-invocation: true
---

# Flow: select

Use when the options are on the table. Options still to be found are `flow-rnd-scout`; options still to be developed are `flow-rnd-compare`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search.
2. `rnd-frame-problem` for the choice: what it must achieve, for how long, how hard it is to undo. Then fix with `rnd-compare-options`, before any score:
   - the options, with doing nothing when it is possible;
   - whether they deliver the same result; those that do not are not compared as equals;
   - the hard conditions and the criteria, each with its measure;
   - the rule of the choice, what a missing value means, and how a tie is broken.

   **Stop: the criteria and the rule.** A later change is shown to the user and restarts the scoring.
3. Remove the options that break a hard condition, with the source.
4. Compare the rest by one measure across all options at a time, under equal conditions. Values come from `rnd-search-sources` or a check; a guess is marked as a guess. A value that decides and is missing is named: offer the check, do not fill it in.
5. Name what would flip the choice: the least certain value at its other end, another order of criteria, one assumption dropped.
6. Show the table, the result of the rule and what flips it. An honest tie is said as a tie. **Stop: the choice.** Then `rnd-record-decision`.

## Done

The decision record holds the criteria and the rule as fixed before scoring, the table, and what would flip the choice; or it says tie or undecided and names what is missing.
