---
name: flow-rnd-experiment
description: "Flow that improves one measured number through a series of logged experiments with a stop rule."
disable-model-invocation: true
---

# Flow: experiment

Purpose: improve a number by measured steps and keep the proof.

Use when something works and one number should get better. Whether an idea holds at all is `flow-rnd-hypothesis`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Prepare

1. `knowledge-store`, Recall first.
2. `frame-problem`: one target with its unit and direction, the hard constraints, and the **guards**: qualities that must not get worse while the target improves.
3. **Measure.** One command that prints the target and the guards. It is fixed for the whole run and the experiments may not touch it. Cases come from real use and observed failures; put a part aside as the **holdout**.
4. **Trust the measure.** It must rank a deliberately worse variant below the current one. Run the baseline at least three times: the spread is the noise.
5. **Find where the cost sits** by profile or by stage before inventing changes, when that is cheaper than an experiment.
6. Write the **stop rules**: target reached, number of experiments, spend, and how many in a row without gain.

Gate 1: the user approves the measure, the baseline with its noise, the guards, what may be changed, and the stop rules. Write them with the baseline as the head of the log before the first experiment.

## Loop

1. Keep a list of candidate changes with expected effect and cost, from `generate-ideas` and from the worst cases of the last run. An unknown effect is written as unknown.
2. Take the best one. Change one thing, in a separate worktree or copy.
3. Measure and write the log entry at once, before judging it.
4. Keep it when the gain exceeds the noise and every guard holds; otherwise return to the last kept state. A surprising gain is measured again before it is kept.
5. After every five experiments write in the log what was learned, and update the list from it. When small changes stop paying, try one that replaces the approach.
6. Check the stop rules.

A stopped run resumes from the log, not from memory.

## Finish

Run the holdout once on the baseline and on the best variant. A gain that is missing there is not a gain. Then `decide-on-evidence`. Gate 2: accept, continue or drop.

## Done

The log holds every experiment, failures included. The chosen change is left as a diff for `sdlcsb`, with its gain, noise, guards and holdout result.
