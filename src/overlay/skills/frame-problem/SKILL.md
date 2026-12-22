---
name: frame-problem
description: "Turn a vague signal or a ready-made solution into a bounded problem: terms, constraints, scope, acceptance."
disable-model-invocation: true
---

# Frame the problem

Storage rules: `../knowledge-store/SKILL.md`. Start with its Recall first section.

When the topic has a live frame, reuse it: add only what the calling flow lacks, and show and confirm only the additions.

1. **Signal.** Separate what was observed from the assumed cause and from any proposed solution. A proposed solution becomes a candidate hypothesis, not part of the problem.
2. **Terms.** Replace words like "better", "fast" or "scalable" with the characteristic that matters and its unit.
3. **Ground.** Read the code, documents and decisions that bound the problem. Mark each constraint with its source.
4. **Sort** what you found: hard constraints that eliminate a candidate, one to three targets to improve, and values to watch without optimising.
5. **Scope.** State what is in, what is out, and what is accepted as given.
6. **Acceptance.** Draft the observable condition under which the problem counts as solved, and the current value of each target. An unknown current value is recorded as unknown with the cheapest way to measure it.

Ask the user only what neither the project nor the web can answer.

Show the frame in one screen. **Gate: the user confirms or corrects it.** Then write the frame record.

Done when every constraint has a source, every target has a unit and a baseline or a stated unknown, and the user has confirmed.
