---
name: flow-rnd-hypothesis
description: "Flow from a question or an idea to an evidence-backed decision, including the decision to change nothing."
disable-model-invocation: true
---

# Flow: hypothesis

Purpose: find out whether an idea holds, or which of several does, before anyone builds it.

Use for a technical, architectural or product question with an uncertain answer. A failure with an unknown cause is `diagnosing-bugs` from `sdlcsb`; an expired decision is `flow-rnd-revisit`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Steps

1. `knowledge-store`, Recall first. A live, unexpired decision that already answers the question ends the flow: show it. A decision handed over for reopening is input, not an answer.
2. `frame-problem`. Gate 1: the frame.
3. `generate-ideas`, unless the topic already has a live ideas record, then `propose-hypotheses` over the whole pool. Gate 2: the candidates.
4. `check-logic`.
5. `gather-evidence`. Gate 3: the budget, when that skill asks for it.
6. `decide-on-evidence`. Gate 4: the choice. "One more check" returns to step 5, at most twice; "a new frame" returns to step 2 and makes the ideas record `superseded`.

## Done

The decision record is written with the user's choice.
