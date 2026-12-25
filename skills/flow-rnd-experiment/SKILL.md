---
name: flow-rnd-experiment
description: "Flow that improves a measured result through logged experiments when it is unknown which change helps."
disable-model-invocation: true
---

# Flow: experiment

Use when something works, the result can be measured, and it is unknown which change helps. A slow or heavy part whose cause a profile can find is not for this flow: find the cause and fix it. Whether one idea holds at all is `flow-rnd-hypothesis`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search. An unfinished log of the same topic is resumed, not restarted.
2. `rnd-frame-problem`: the end result the user needs, in the user's words; what must not get worse; what may be changed.
3. The measure. Name the stage it looks at and show how it is tied to the end result. When it looks at a stage in the middle, the end result is measured too.
4. `rnd-reference-answers` when the measure needs right answers: the user confirms them. Split them in three before anything is tuned: one part to choose by, one for the holdout of the loop, and a **final part** that is not named in the specification of the run and is not looked at until step 8.
5. `rnd-run-experiments` without `mode:return-to-caller`, its phases 0 and 1: the specification, the measuring code, the current state measured several times to know the noise. The measure must also rank a deliberately worse variant below the current one. When measuring costs money, step 6 comes before the first measurement.
6. `rnd-trial-run`: 3 to 5 real cases through the whole path, raw outputs in chat with format, model, method, time and cost, projected to the full run. **Stop: the end result, the measure, the format, the model, the method, what may change, the expected time and cost.** This is also the approval gate of phase 1 of `rnd-run-experiments`: it is shown together with its specification and asked once.
7. The loop of `rnd-run-experiments` with its log and stop rules, except spend: both `max_total_cost_usd` fields of its specification are `null`. Spend is estimated before the run and reported after it, and never stops it. Its menu at the end is not shown: go on with step 8. A change of the format, the measure, the model or the method returns to step 6.
8. The final part once, on the starting state and on the best variant. A gain that is missing there is not a gain.
9. `rnd-audit-result` by a fresh checker. A failed audit blocks acceptance: repair and measure again, or end as undecided.
10. Show the gain with its noise, the result on the final part, what got worse, real outputs before and after, and the actual spend. **Stop: accept, continue or drop.** Then `rnd-record-decision`.

## Done

The log holds every experiment, failures included. The best variant is left as a separate change with its proof, or the record says that no tried change gave a gain.
