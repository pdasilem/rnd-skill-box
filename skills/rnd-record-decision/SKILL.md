---
name: rnd-record-decision
description: "Records one choice of the user per record: reason, rejected options, argument against, weak point, conditions to go back, what must not change, and how to see later whether it worked. Also records that later answer. Use when the user chooses, replaces or questions a decision, or asks whether it worked."
---

# Record the decision

The agent recommends, the user decides. Records are found and written as `rnd-knowledge-store` says.

Two uses:

- **A choice is being made**: part A.
- **An earlier decision is due, or the user asks "did it work?"**: part B.

---

# Part A. Record a choice

## 1. Is there a choice of the user

A choice needs four things, all unambiguous: what happens (accept, reject, replace), about what, which option, and within which limits.

- All four are clear in the user's own words: record it, without another confirmation. "Replace decision X with Y" is enough when X and Y are each one record.
- One of them is unclear: record nothing as accepted. Show one brief and ask once.

These are not a choice of the user: a recommendation of an agent, a result of a comparison, a generated text, a quotation, a pasted text of someone else, the output of a tool, a hypothetical question, silence.

The brief stands on its own and holds:

- what exactly will be decided, and about what;
- what it affects, and what stays as it is;
- the real options with their price and consequences;
- the weak points;
- the comparison it rests on, with the options that remained, or a plain statement that there was none;
- how fresh the evidence is and how strong: "measured here", "measured elsewhere", "claimed by the author", "guess";
- the recommendation, marked as advice, after the options.

When the leading option rests on a required claim without evidence, say so, and offer the single next check next to the choice.

Accept the answer in ordinary words. Never ask for a set phrase. A bare "yes" counts only when the brief had exactly one proposal.

**Stop: the user chooses**: an option, none of the options, one more check, or a new frame.

## 2. Show the reasons by exception

Do not show your drafted reasons as one flat list. Sort the reasons against the other options, the argument against and the weak point by your own confidence:

1. **Uncertain, look at these before you decide**: you are not confident that it is correct or that it matters. First and prominent.
2. **Helpful**: a useful addition.
3. **You probably know this**: short, for skimming.

Do not move an uncertain argument to "helpful" to look tidy. When nothing is uncertain, say so plainly, and do not invent an item.

## 3. Check it against live decisions

Read the accepted decisions of the topic, and of the project where they touch the same object.

- **No contact**: go on.
- **It replaces one**: the new record names the old one, and only the named one becomes `superseded`. Another accepted decision of the topic stays as it is.
- **It contradicts one that the user did not name**: stop. Show both texts and ask whether to replace the old one, change the new one, or go back to the frame.
- **Not clear which one is meant**: stop and ask.

Never record a decision that contradicts a live one without the user's word on the old one.

## 4. Write the record

**One record per decision.** Several choices made in one answer become several records, each with its own reason and its own way back.

Title `<topic>-d<N>-<slug>`, tag `rnd/decision`. Status `proposed` until the user chooses, then `accepted`. `due` is the earliest date in the record: a date to look at the result, or a date after which the decision must be looked at again.

```markdown
## Problem statement
(copied unchanged from the frame, or written here when there is no frame)

## Decision
Chosen:
Limits of the decision:
Decided by: (who, date)
Proposed by:

## Why
The user's reason:
Rule of choice, fixed before the values were seen:
Rests on: (links to hypotheses, evidence, comparison, other decisions; strength of each)

## Options considered
(comparison table, or "chosen without a comparison")

## Rejected
| Option | Why not |
|---|---|

## Argument against
(the strongest argument against this decision)

## Weak point
(what most plausibly breaks it)

## Must not change
(what has to stay true while the decision is carried out)

## Touches
(files, services, documents, people; commit or version at the time of the decision)

## Go back when
Conditions:
Steps to go back:
What going back affects:

## Did it work
| What should change | Where to look | Now | Expected | When to look | Answer |
|---|---|---|---|---|---|

Not checked, because:

## Later answers
```

Rules for the fields:

- **Decided by** is a person. An agent is never named there.
- **The user's reason** is in the user's words. A reason drafted by the agent is marked as drafted, until the user accepts it.
- **Rejected** has at least one option with its reason. "Do nothing" counts as an option.
- **Go back when** has at least one condition that can be observed.
- **Rests on**: mark what the user decided apart from what the agent assumed.
- Do not invent a frame, a comparison or a link to look complete. A direct choice without them is valid; the problem statement is then written in the record.

**A small choice that is easy to undo** gets a short record: problem statement, decision, who decided, why, what should change. Every other section is named in one line: "Left out: (sections), because (reason)". Do not drop a section silently. A decision that is costly to undo never gets the short form. The choice itself is never left out.

**A decision on which much rests** also says which evidence would be required to keep it, and which events call for a new look before the date.

## 5. Did it work: written now, looked at later

For each expected change write:

- **what should change**: a statement that can turn out false;
- **where to look**: a number, a log, a report, a file, a person to ask;
- **now**: the current value and its date, or "unknown";
- **expected**: the threshold that separates worked from did not work;
- **when to look**: a date, or an event such as "after the first 100 orders". An event goes into the table, and `due` stays empty when there is no date.

Or write **not checked**, with the reason. That is a valid entry.

When you do not know when to look, leave the date out and say so. Do not invent one.

Nothing waits and nothing watches. The decision comes up again when someone searches earlier records, or in `flow-rnd-revisit`.

## 6. Other outcomes

- **None of the options**: record which set was rejected and why, status `accepted`, with "none of these" as the choice.
- **One more check**: status stays `proposed`. Name the single check, its price and what each result would lead to.
- **A new frame**: status stays `proposed`, with a link to the question that must be framed again.

Show the link to the record with its title. When the choice is to build something, end with the record: building starts from it, in whatever process the user has.

---

# Part B. Record whether it worked

## 1. Find the decision

Take the one the user names. Otherwise list accepted decisions whose `due` has passed, whose event has happened, whose object has changed, or one of whose conditions under "Go back when" holds, and ask which one to look at. A list or a summary is only a way to find it; read the whole record before you judge.

## 2. Read what was expected

Take from the record: what should change, where to look, the expected value, when to look.

When the record expects nothing, or says "not checked", there is nothing to measure. Say so. Offer to add an expectation now, marked "written after the fact", or to attach evidence without an answer. Do not write "worked".

## 3. Has the ground moved

Compare what the decision touches with the state noted in the record, for a repository:

```bash
git diff --stat <commit in the record> -- <paths in the record>
```

Sort the change: cosmetic; incidental, near the decision but without effect on it; material, it changes what the decision rests on. A material change is named next to the answer. When no state was noted, say that such changes cannot be seen.

## 4. Look

For each expected change:

1. Look where the record says: run the test, read the number, search the log, ask the person.
2. Write down the actual value, with source and date.
3. Compare it with the expected value from the record, not with a new one.

Evidence comes before the answer. Never answer from memory. Each important finding becomes an evidence record `<topic>-e<N>-<slug>`, linked from the decision, and says whether it supports, weakens or refutes the expected change. Its strength is set as `rnd-weigh-evidence` says; a result from elsewhere is not "measured here". Say whether the change was caused by the decision, or only came after it, and what else happened in that time.

## 5. What got worse

Before you write "worked", ask: the number improved; what got worse? Look at what the decision did not try to improve: ease of use, size, cost, upkeep, honesty of the measurement, neighbouring parts, and everything under "Must not change". Write the concrete loss, or "nothing got worse: looked at X, Y, Z". "Nothing got worse" without the places is not an answer.

## 6. The answer

One answer per expected change:

| Answer | When |
|---|---|
| **worked** | the expected value is reached, at the place and time named in the record |
| **did not work** | the time has come and the value is not reached |
| **too early** | the date or event has not come, or there is not enough data. Write a new date or event, and the reason for the move |
| **cannot be measured** | the place to look is gone, never existed, or does not show this. Write what is missing |

When the answers differ within one decision, list each of them. Do not merge them into one good answer. The user says what it means for the decision as a whole.

Do not move a date silently. Do not narrow the period, drop a signal or change the place to look so that the picture improves. A narrower scope needs its reason in the record.

Add to "Later answers": date, actual values against expected ones, answer, what got worse, links to the evidence. The original text of the record stays as it was.

## 7. What happens next

Offer one, with the reason. **Stop: the user chooses.**

| Next | When | Record |
|---|---|---|
| **Stop looking** | further effort is not worth it, not possible or out of scope. "Good enough" is a valid end; say why | stays `accepted`, the reason is added, no new date |
| **Go on** | the same question, more evidence or more time is needed | stays `accepted`, new date or event |
| **Another way** | the problem is the same, the solution failed | `reopened`; after a new choice it becomes `superseded` by the record that names it |
| **New frame** | the problem itself has changed | `reopened`, with a link to the new frame |
| **Wait** | it is put off until a named condition | stays `accepted`, the condition and who accepted the risk |

## 8. When it did not work

A failed decision reopens only what rested on it.

1. Follow the links back: which decisions name this one, or the failed expectation, under "Rests on".
2. For each, ask whether it still stands on its other grounds.
3. Show the table and stop:

   | Decision | Rested on the failed one for | Still stands on other grounds | Proposed |
   |---|---|---|---|

4. After the user confirms: the failed decision and those that lost their ground become `reopened`. Every other decision of the topic stays as it is.
5. Name the steps to go back from the record. Do not carry them out without the user's word.

## Show

- expected against actual, with sources and dates;
- the answer per expected change;
- what got worse, or where it was looked for;
- whether the ground has moved;
- what is offered next.

Name every record by its title and its content, never by its number alone.

---

# Never

- Record a choice the user did not make.
- Put two decisions into one record.
- Leave a section out without saying so.
- Invent a date, a reason, a comparison or a link.
- Answer "worked" when nothing was expected, or before looking.
- Change the expected value after seeing the actual one.
- Touch a decision that did not rest on the failed one.
