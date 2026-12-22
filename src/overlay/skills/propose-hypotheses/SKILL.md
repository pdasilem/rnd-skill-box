---
name: propose-hypotheses
description: "Turn a pool of ideas into competing falsifiable hypotheses, each with claims, thresholds and the cheapest refuting check."
disable-model-invocation: true
---

# Propose hypotheses

Input: a confirmed frame and the pool of ideas of the topic. Storage rules: `../knowledge-store/SKILL.md`.

1. Pick from the pool, first the ideas marked pursue and never those marked drop, every idea that differs in mechanism, not in degree, and is worth a check; join ideas that need each other into one candidate. There is no fixed number. The set always includes:
   - **do nothing**: what the current state costs if it stays;
   - a **conservative** one: proven parts, small change;
   - a **radical** one: drops an assumption the frame takes for granted, and names it.
   The user's own idea enters as one more candidate on equal terms.
2. Give each candidate a mechanism in two or three sentences and a claims table:

   | # | Claim | Observable | Threshold | Cheapest refuting check | Cost |
   |---|---|---|---|---|---|

   A claim is required when the hypothesis falls without it. Keep to the required ones, usually two to four. The threshold is fixed here, before any result is seen. Cost is a class: read, web, run, build, paid.
3. Name dependencies on other hypotheses, and the weakest claim of each candidate.
4. Drop candidates that repeat another's mechanism, and any candidate whose claims cannot be refuted.

Show a table: candidate, mechanism in one line, weakest claim, cost of the first check. **Gate: the user adds, drops or reorders candidates.** Then write one record per candidate with status `L0`.

Done when each surviving candidate has a refutable required claim with a threshold, and its record exists.
