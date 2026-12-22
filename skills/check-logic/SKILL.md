---
name: check-logic
description: "Check L0 hypotheses against the constraints and their own reasoning before spending anything on evidence."
disable-model-invocation: true
---

# Check the logic

Moves `L0` to `L1` or `invalid`. Storage rules: `../knowledge-store/SKILL.md`.

One fresh `rnd-worker` subagent checks all `L0` hypotheses of the topic together. Give it the frame and hypothesis records and these questions, without your own opinion of the candidates:

1. **Constraints**: does it break a hard constraint of the frame? Quote the constraint.
2. **Mechanism**: does the mechanism produce the claimed effect, or is a step missing?
3. **Claims**: if all required claims hold, does the hypothesis follow? Name a missing required claim.
4. **Fit**: do the parts it relies on exist in this project as described? Check in the code or documents.

Verdict per hypothesis, with the deciding reason in one line:

- **pass**: status `L1`;
- **fail**: status `invalid`, reason in the record;
- **refine**: stays `L0` with the exact gap. Fix it and check again once; after that the user decides.

Done when every `L0` hypothesis of the topic has a recorded verdict.
