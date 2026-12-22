---
name: flow-rnd-hypothesis
description: "Flow that finds out whether one idea or claim holds before anything is built on it."
disable-model-invocation: true
---

# Flow: hypothesis

Use for one idea of the user or one question with an uncertain answer. A choice among solutions is `flow-rnd-select` or `flow-rnd-compare`; a past decision in doubt is `flow-rnd-revisit`.

A claim that is easy to undo and can be answered by reading or by one short free check goes by `../rnd-flow/SMALL.md` instead of everything below.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search. A live record that already answers the question ends the flow: show it with its date and ask whether it is enough.
2. `rnd-frame-problem`, in a few lines: the idea in the user's own words, and the decision it serves. **Stop: is this the idea, and is this the decision.**
3. `rnd-propose-hypotheses`: the claim that must be true, the other explanations of the same result, and doing nothing. No other solutions are invented. For every claim: what refutes it, where the rivals predict something different, the threshold with its origin, and which result leads to which decision. When no result would change the decision, say so and end the flow.
4. `rnd-check-logic`. When the idea falls here, nothing is spent: go to step 7.
5. `rnd-plan-checks`: existing data first, then the cheapest check that can refute the claim. Show the checks, the thresholds and the cost. **Stop: the thresholds and the spending.** A long or paid check goes through `rnd-trial-run` first.
6. Run the checks in fresh `rnd-worker` subagents, the deciding one first, and record each result by the rules of `rnd-weigh-evidence`. Revise the plan after every result. A failed run is not a negative result. A result that decides goes through `rnd-audit-result` when a decision hard to undo rests on it.
7. Say the verdict: confirmed, refuted or undecided, the observed value against the threshold, under which conditions it was seen, and what it means for the decision. **Stop: the user accepts the verdict and makes the decision, or asks for one more check.** One more check returns to step 5.
8. Record the verdict in the hypothesis and the decision with `rnd-record-decision`.

## Done

The hypothesis record says confirmed, refuted or undecided with links to the evidence, and the decision it served is recorded or named as still open.
