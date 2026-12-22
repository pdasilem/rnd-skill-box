---
name: rnd-compare-options
description: "Compares two or more known options fairly: criteria and the rule of choice before any value, hard conditions first, one measure across all options at a time, trade-offs instead of a total score, an honest tie, and what would flip the choice. Use when the options are on the table and nobody has chosen."
---

# Compare options

Input: two or more options that already exist, and the question they answer. An option is a hypothesis, a developed solution, a product or a way of doing something. A list in the conversation is enough. Options still to be found belong to `rnd-find-existing`; options still to be developed belong to `rnd-develop-rivals`.

Records are found and written as `rnd-knowledge-store` says. Look for an earlier comparison first. Do not invent a history that does not exist.

## 1. Name the options and the question

- Copy the problem statement from the frame, or write in one sentence what the choice must achieve, for how long, and how hard it is to undo.
- List the options. Add "do nothing" when it is possible.
- **Same result.** Write for each option what it delivers when it works. Options that deliver different results are not compared with each other:
  - an option that covers only a part is completed with what it lacks, and compared as a whole with its full price;
  - options that work together are not rivals: say so and take them out of the comparison;
  - options that answer different questions are split into separate comparisons.
- Describe every option at the same level of detail and in its strongest reasonable form.

## 2. Fix the criteria before any value

Keep three lists apart:

- **hard conditions**: limits that an option must meet, each with its source;
- **targets**: one to three values to improve;
- **observations**: values to watch, without improving them on purpose.

For each target write what it stands for and its unit. Keep incompatible scales apart.

| Criterion | Kind | Stands for | Unit | How it is measured | Decisive |
|---|---|---|---|---|---|

Mark a criterion as decisive when the choice cannot be made without its value.

## 3. Fix equal conditions

Before any result, write:

- the set of options compared;
- the period of the evidence and the version date;
- the equal conditions: the same load, input, effort, budget and time to tune;
- what a missing value means: unknown, never zero and never the average;
- the assumptions that matter.

## 4. Fix the rule of choice

Write how the choice will follow from the values: which target comes first, what is good enough, what may be given up for what. Write how a tie is broken: by default, the option that is easier to undo.

**Stop: the user approves the options, the criteria, the equal conditions and the rule.** No value is looked up or estimated before that. When values are already known to you or the user, say which.

A later change of a criterion or of the rule is shown to the user as a change, with the old text, and all values are assessed again.

## 5. Hard conditions first

Check every option against the hard conditions before any target. Remove an option that breaks one, and quote the condition, the fact and its source. An option whose fact is unknown is not removed: it is marked "not known whether it passes", with the cheapest way to find out.

## 6. One measure at a time

Take one criterion and assess it across all remaining options before you go to the next.

- Give every value with its unit, source, date and strength: "measured here", "measured elsewhere", "claimed by the author" or "guess". Strength is set as `rnd-weigh-evidence` says.
- Use separate `rnd-worker` subagents, one per criterion, when seeing the earlier values would pull the judgement. Give them the criterion and the options, not your favourite and not the other values.
- Keep units. No points, no weights, no sum across criteria.
- A difference within the spread of the measurement is no difference.
- When the conditions were not equal for some option, say so in the cell. Do not compare that criterion where the conditions are too different.

| Criterion | Option A | Option B | Do nothing |
|---|---|---|---|

## 7. What remains

Remove an option only when another one is at least as good on every target and better on at least one, on known values. The options that remain are the real choice. A set of remaining options is not a winner.

For each remaining option write what it gives and what is given up by taking it.

## 8. What would flip it

- Take the least certain value of each remaining option to its other plausible end. Does the answer change?
- Put the targets in another order. Does the answer change?
- Drop each assumption that matters. Does the answer change?

Name each thing that flips the choice, and the cheapest check that would settle it. When nothing flips it, write what was tried.

## 9. Result

Exactly one of:

- **A choice follows**: the rule fixed in step 4 points to one option, and no decisive fact is missing.
- **An honest tie**: the options differ only within the spread, or each is better on something the rule does not order. Say that it is a tie. Name what remains to be valued by the user. The tie-break rule gives a suggestion, marked as such.
- **Not decided**: a decisive fact is missing, or the conditions were too unequal. Name the fact, the check that gives it and its price. Do not name a favourite instead.

Do not fill a gap with confidence. Do not change the rule to break a tie.

## Show and stop

Show in this order:

1. the limits of the evidence: what is a guess, what is missing, where conditions were unequal;
2. removed options, each with its reason;
3. the remaining options with the table, and what each gives up;
4. what would flip the choice;
5. the result, the recommendation marked as advice, and the exact choice that is left to the user.

**Stop: the user chooses**: an option, "do nothing", one more check, or a new frame.

## Record

The approved criteria, equal conditions and rule go into the frame record `<topic>-frame`, as fixed, with the date. The options, the table, what was removed, what flips the choice and the result go into a decision record through `rnd-record-decision`: status `proposed` until the user chooses, and also when the result is a tie or not decided.

Used on its own for a small choice, the comparison stays in the conversation. Write it down when the user asks, or when later work needs it.

## Done

- The criteria and the rule were approved before the first value.
- All options deliver the same result.
- Every value has a source and a strength, or is marked unknown.
- What flips the choice is named.
- The result is a choice, a tie or "not decided", and the user has seen it.
