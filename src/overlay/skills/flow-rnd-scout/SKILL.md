---
name: flow-rnd-scout
description: "Flow that looks for existing solutions to a job and weighs them against building it and doing nothing."
disable-model-invocation: true
---

# Flow: scout

Use when a library, tool, application, service, model or published method may already do the job. A finished list of options is `flow-rnd-select`; learning from one project is `flow-rnd-evolve`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search. An earlier survey is a start, not an answer: its versions and dates are checked again.
2. `rnd-frame-problem`: the job in words that name no product, the hard conditions, the wishes. **Stop: the job and the conditions.**
3. `rnd-find-existing`: the own project first, with its dependencies and platform, then outside. Search with `rnd-search-sources`, never from memory: the job, the mechanism, the name a specialist would use. A published method goes through `rnd-read-paper`.
4. Hard conditions: each candidate passes, fails or is unknown, with its source. Unknown is not a pass.
5. Two or three finalists, beside two baselines: build it ourselves, and do nothing. For each: exact version and date, what must be written around it, how to leave it, the strongest reason against it. `rnd-judge-proposal` gives the independent verdict on a finalist when the decision is hard to undo.
6. When one unknown decides the outcome, offer the smallest trial that settles it, through `rnd-trial-run`. Installing or running outside code needs approval and runs isolated from project files and secrets.
7. Write the survey record with every candidate found. Show the finalists in one table. **Stop: adopt, adapt, combine, build, defer or do nothing.** Then `rnd-record-decision`.

## Done

The survey record lists every candidate with version, date, source and the reason it stayed or fell, and the decision record links to it.
