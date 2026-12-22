---
name: flow-rnd-evolve
description: "Flow that studies another project, product or paper and decides what to take, adapt or reject."
disable-model-invocation: true
---

# Flow: evolve

Use for a repository, product or paper worth learning from. A ready replacement for one job is `flow-rnd-scout`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search. An earlier study of the same subject is compared by version.
2. Agree what to learn and why: the whole subject or one side of it, and which part of ours it is for. Fix the version: commit for a repository, release and date for a product, version for a paper. **Stop: the subject, the version and the purpose.**
3. `rnd-study-project`, its steps 1 to 4 only, for a project or product, `rnd-read-paper` for a paper: the mechanisms from the primary source, each traced from an event to its result, with the place where it was read. Outside code is read, not run.
4. For each mechanism find the counterpart in ours, with its place, or state there is none, and say whether we have the problem it solves.
5. Give each finding a verdict:
   - **take**: we have the problem and it fits as it is;
   - **adapt**: the idea fits, its form does not; say what changes;
   - **already have**: ours is as good or better; say why;
   - **reject**: we lack the problem, or it breaks a condition of ours.
6. Turn around: what they did not solve, and what our own design makes possible that theirs does not.
7. A fresh `rnd-worker` checks every take and adapt: is the mechanism really there, does the problem really exist here. A finding that fails the check changes its verdict.
8. Write the survey record, rejected findings included, and show the table in chat. **Stop: the user confirms or changes the verdict of each finding.** Record what the user decided to take with `rnd-record-decision`.

## Done

Every finding has a verdict confirmed by the user. A taken one with an uncertain effect here names `flow-rnd-hypothesis` as its next step.
