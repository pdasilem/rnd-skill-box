---
name: flow-rnd-revisit
description: "Checks whether a past decision still holds."
disable-model-invocation: true
---

# Flow: revisit

Use when a past decision is in doubt, its date has come, or a large change touched it.

Read `../rnd-propose-hypotheses/RULES.md` and `../rnd-propose-hypotheses/STORAGE.md` first. Ask nothing in steps 2 and 3: all questions go to step 4.

1. Find the decision with `../rnd-query/SKILL.md`. Show the user's words, the reason and what it rests on.
2. Follow `../rnd-actualize/SKILL.md`: what changed since then.
3. Follow `../rnd-decay/SKILL.md`: which evidence is out of date.
4. **Stop**: show both and ask for each decision: confirm, refresh the evidence, downgrade or accept the risk until a date. On confirm write the words of the user into the decision record and move its review date.
5. When the decision does not hold any more, start a new cycle with `../rnd-propose-hypotheses/SKILL.md`. The old decision is one of its hypotheses, set back to `L0`. After the new choice set `status: superseded` on the old record and link the new one.

Ends with: confirmed, refreshed, downgraded or risk accepted.
