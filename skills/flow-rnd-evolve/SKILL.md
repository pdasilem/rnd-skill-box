---
name: flow-rnd-evolve
description: "Flow that studies someone else's project or article and decides what to take, adapt or reject."
disable-model-invocation: true
---

# Flow: evolve

Purpose: learn from another project's decisions without copying its circumstances.

Use for a repository, product or article worth learning from. A replacement for one job is `flow-rnd-scout`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Steps

1. `knowledge-store`, Recall first.
2. Agree with the user what to learn: all of it, or one side of it. Fix the version: commit for a repository, date for a page. Gate 1: the scope.
3. **Map.** List the subject's mechanisms from its source, not from its README: each with the problem it solves and `path:line`. Read the changelog and issues for what the authors reversed; a dropped approach teaches as much as a kept one. Outside code is read, not run. A worker returns its area as a table: mechanism, problem, `path:line`, sign that it works.
4. **Match.** For each mechanism find the counterpart here, with `path:line`, or state there is none.
5. **Judge** each mechanism:

   | Mechanism | Problem it solves | Do we have that problem | What we do now | Sign that it works | Cost here | Verdict |
   |---|---|---|---|---|---|---|

   - **take**: we have the problem and it fits as it is;
   - **adapt**: the idea fits, its form does not; say what changes;
   - **have**: ours is as good or better; say why;
   - **reject**: we lack the problem, or it breaks a constraint.
6. **Turn around.** Name what they did not solve and what our own design makes possible that theirs does not. These join the table as ideas.
7. A fresh `rnd-worker` checks the take and adapt rows: is the mechanism really there, and does the problem really exist here. It returns one line per row. Then write the survey record.
8. Gate 2: the user confirms the verdicts; record the changes.

## Done

The survey record holds the full table, rejected rows included. Each taken or adapted item names its next step: `flow-rnd-hypothesis` when its effect is uncertain, `to-spec` from `sdlcsb` when it is not.
