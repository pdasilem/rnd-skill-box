# What counts as settled

Classify each decision by whether it survived examination, not by how confident the user sounded.

- **Settled**: a trade-off, alternative, or risk was raised and the user chose with it in view.
- **Directive**: the user asserted a choice no one examined ("build it with X"). Not settled. It receives exactly one challenge: show its price and the nearest alternative, once. The answer settles it.
- **Assumption**: anything only the agent inferred or proposed without the user engaging. It is recorded as an assumption and never as a decision.

The user rejected option A after seeing the trade-off: settled. The user said "sounds good" to a passing mention: at most agreed to, and it is asked once more with the price shown. The agent proposed X and the user never engaged: an assumption.

**No self-settling.** An agent never settles its own unexamined proposal, and never upgrades bare assent to a choice. Only what the user did can settle a decision.

A settled decision is recorded with the words: decided by the user, chosen over <alternative>, because <one-line reason>. An entry that cannot name its rejected alternative is a directive or an open question.

- Never ask a settled decision again. In a new session it is a "Carrying forward" line, not a question.
- Research builds on settled decisions and may contradict them only on evidence. Nothing found: go on silently. Workable but worse: go on as settled and attach the conflict to its record. It cannot work, or it harms: stop and tell the user.
- A settled decision never hides evidence against it.
- When passing context to subagents, include settled decisions as scope with their rejected alternatives, and the line: "If you find evidence a settled decision cannot work, report it." Do not pass the arguments for the decision, and tell no checker which decisions are settled.
