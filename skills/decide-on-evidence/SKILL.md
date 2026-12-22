---
name: decide-on-evidence
description: "Compare the surviving candidates, present a recommendation and record the decision the user makes."
disable-model-invocation: true
---

# Decide on evidence

The agent recommends, the user decides. A candidate is a hypothesis, a developed solution or a known option. Storage rules: `../knowledge-store/SKILL.md`.

1. Compare all live candidates, "do nothing" included, on the frame's targets under the same conditions: same input, same evidence window. Name every gap in the comparison.
2. Remove candidates that break a hard constraint. Among the rest, remove one only when another is at least as good on every target and better on one. What remains is the real choice.
3. Present one page:

   | Candidate | Effect on each target | Reliability | Weakest claim | Cost and way back |
   |---|---|---|---|---|

   Then the recommendation, what it gives up, the strongest evidence against it, and what would change the answer. When the leading candidate rests on a claim without live evidence, say so and offer the single next check instead of a choice.
4. Write the decision record with status `proposed`: the comparison, the recommendation and the next check. **Gate: the user chooses**: a candidate, "do nothing", one more check, or a new frame.
5. Complete the record: the user's choice and reason, the comparison, why each other candidate lost, the conditions that reopen it, `due` by the expiry rule, status `live`.

When the choice needs code, hand over to `sdlcsb`: name the decision record as the input of `to-spec`. This pack ends here.

Done when the record holds the user's own choice, or the topic is left `proposed` with the next check named.
