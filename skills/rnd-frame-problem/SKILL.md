---
name: rnd-frame-problem
description: "Shapes a problem before any solution: what was observed, exact terms, constraints with sources, scope, acceptance and a problem statement that later steps copy unchanged. Use when a request, proposal or idea arrives before the problem behind it is clear, or when a flow needs a frame."
---

# Frame the problem

Records are found and written as `rnd-knowledge-store` says.

## Before you start

1. Look for a frame and earlier decisions of this topic. "Nothing found" is a valid answer: say it and continue, without inventing a record.
2. **A live frame exists: extend it.** Read it, name what the current question lacks, and add only that. Do not ask again what it already answers. Show and confirm only the additions. When the current question changes the problem statement itself, that is drift: see below.
3. Set the depth by the flow and the question:
   - **Small question** (one object, one answer, easy to undo): a few lines with the observation, the problem statement, what is out of scope and what counts as solved.
   - **Everything else**: all steps below.

Ask the user only what neither the project nor the web can answer. Independent questions go in one batch.

## Steps

1. **Stabilize the signal.** Separate what was observed from the assumed cause and from the proposed solution. Name the affected object and the bounded context: the system, the part of it, the users and the conditions.
2. **Restore overloaded words.** Replace vague terms such as "quality", "better", "fast", "scalable", "ready" or "process" with the exact characteristic, relation or behaviour that matters, and its unit where it has one.
3. **Classify only if useful.** Diagnosis, optimization, search or synthesis is a local aid, not a phase of the project. When the live question is which cause explains a concrete failure, say that finding the cause of a failure is outside this pack, and stop.
4. **Ground.** Read the code, documents and decisions that bound the problem. Mark each constraint with its source.
5. **State scope and constraints.** Say what is in, what is out, and what is accepted as given. Keep three lists apart:
   - hard constraints: a candidate that breaks one is eliminated;
   - targets: one to three values to improve, each with its unit and current value;
   - observations: values to watch that must not become targets.

   An unknown current value is recorded as unknown, with the cheapest way to measure it.
6. **Reach and way back.** Name what a change here affects and how hard it is to undo: low, medium or high.
7. **Draft acceptance.** Propose an observable condition under which the problem counts as solved, and label it as the agent's draft for the user to correct. Do not hand a blank field back to the user when the project supports a draft.
8. **Keep solution content out.** When a proposed method exposed the problem, keep it as context, in the user's words, and do not make it part of the problem statement.
9. **Freeze the problem statement** as below.

## The problem statement

Extract the user's bottom-line problem and write:

- **Bottom-line problem**: what must be solved?
- **Must-solve bottleneck**: which specific weakness of the current state is unacceptable?
- **Non-goals**: what is explicitly not the goal?
- **Constraints**: data, time, money, tools, people, deployment limits.
- **Success condition**: what evidence would make the user say "yes, this addresses the actual problem"?

For a small question one or two sentences that cover the first and the last line are enough.

After the user confirms it, the statement does not change. It is copied word for word into every later record of the topic that proposes, checks or decides something, and into every task given to a subagent.

**Drift.** When a later remark, idea or result would change the problem being solved, mark it as drift. Push back, or show the user the old and the new wording side by side with what depends on it, and stop. Only the user changes the statement.

## Show and stop

Show the frame in one screen: the problem statement, constraints with sources, targets with current values, scope, acceptance (marked as a draft), and what remains uncertain.

**Stop: the user confirms or corrects it.** Silence is not approval.

## Record

- Inside a flow: write the frame record `<topic>-frame`, tag `rnd/frame`, status `live`, after the confirmation.
- Used on its own: keep the frame in the conversation. Write the record when the user asks for it, or when later work needs it: a hand-over, a repeat, a check by someone else, feedback that comes late or costs much, or a choice that is costly to reverse.
- Write it only when the affected object, the constraints, the open questions, the distinctions to preserve and the acceptance are stable enough to be reused. An early cue, a loose hypothesis or an ordinary local edit does not become a frame record.

```markdown
## Problem statement
Bottom-line problem:
Must-solve bottleneck:
Non-goals:
Constraints:
Success condition:

## Signal
Observed:
Assumed cause:
Proposed solution, kept as context:

## Object and context

## Terms
| Word used | What is meant | Unit |
|---|---|---|

## Constraints, targets, observations
| Kind | What | Current value | Source |
|---|---|---|---|

## Scope
In:
Out:
Accepted as given:

## Reach and way back

## Acceptance
Condition:
Confirmed by the user on:

## Open questions
```

A section that a small question does not need is left out.

## Done

- The observation is apart from the cause and the solution.
- Every constraint has a source; every target has a unit and a current value, or a stated unknown.
- The user has confirmed the frame, or the additions to it.

Return the frame and its uncertainties, and stop there. Do not start the next step on your own.
