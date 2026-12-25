---
name: flow-rnd-evolve
description: "Studies another project and decides which of its techniques to take."
disable-model-invocation: true
---

# Flow: evolve

Follow `../rnd-propose-hypotheses/SKILL.md` with its rules, records and stops. This file only says where to start, what to put into step 2 and how it ends.

Use when another project is worth learning from.

1. Step 1. Agree what to learn and for which part of ours. Fix the exact version: the commit, or the release with its date.
2. Before step 2, study its code. The readme is a claim of the author, the code is what it does.
   - Find the parts that matter to the question.
   - Follow each one from the event that starts it to its result, with `path:line`.
   - For each technique write down: the problem it solves, whether we have that problem, what we do now.
   - Name what was not read.
   - Write all of it into the context record under `## Found`, with links, the ones left out included.
3. Step 2: each technique that solves a problem we have becomes a hypothesis. The rest are listed with the reason.
4. Steps 3 to 7. The techniques do not compete: in step 7 ask for an answer for every hypothesis.

Ends, for each technique, with: take, rework, already have or refuse.
