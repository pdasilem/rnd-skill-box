---
name: rnd-check-whole
description: "Check all decisions of a topic together: every pair, then the whole; contradictions, shared limits, order, unproven places; one real example walked from start to end; a fresh checker; then the whole scheme is shown and waits for an explicit yes. Use when the linked decisions of a map are made, and after any correction to an approved scheme."
---

# Check the whole

Decisions that are right one by one are checked here as one scheme. The scheme is the record `<topic>-scheme`, written by the rules of `rnd-knowledge-store`.

## Step 1: put everything on the table

1. Read the frame, `<topic>-map` and the full text of every decision it links to, not the one-line gists.
2. List them:

   | Decision | Status | What it fixes | What it needs from the others | What it gives them | Resources and limits it uses | Strength of its evidence |
   |---|---|---|---|---|---|---|

3. Name what is missing: a decision of the map that is still open, a decision that was made in passing and has no record, a question left under "not yet specified".
4. Name every assumption the scheme rests on that nobody decided or checked.

A decision that is not `accepted` is shown as such. When a missing one changes the scheme, stop and return it to the user, through `rnd-map-decisions`. Do not fill the gap yourself.

## Step 2: check the pairs

Go through every pair. For more than about ten decisions check every pair that shares data, a part, a resource, a limit, a term or a moment in time, and list the pairs that were skipped as sharing nothing.

For each pair ask:

- Can both be true at the same time? Does one forbid, undo or make needless the other?
- Does one assume something that the other changed?
- Is what one gives exactly what the other takes: format, unit, amount, moment, meaning of the terms?
- Does one have to come before the other?
- When one fails, what happens to the other?

Write a row only for pairs with a finding: the pair, what clashes, the place in each record, how serious it is.

## Step 3: check the whole

Clean pairs do not make a clean whole. Look at all decisions together:

- **Goal**: does the whole reach the acceptance of the frame? Which line of the acceptance does no decision cover? Which decision serves no line?
- **Circles**: A needs B, B needs C, C needs A.
- **Sums**: add up across all decisions everything that is limited: money, time, memory, requests, calls to a model, delay on the path to the user, people's attention. Compare each sum with its limit. A decision that fits alone may not fit in the sum.
- **Shared resources**: what is used by several at once, at the same moment, and who yields.
- **Order**: what has to exist first; whether the scheme can start at all; what works while the next part is not there.
- **Failure**: when one part is slow, empty, wrong or missing, how far does it spread? Where is it noticed?
- **Same words**: one term with two meanings, or two terms for one thing.
- **Unproven places**: decisions that rest on a guess or on a claim of an author; one unproven assumption shared by several decisions; the place where being wrong costs the most.
- **Simpler whole**: is there a decision whose removal changes nothing for the goal?

Give the sums as numbers with where each comes from. A number that is not known is written as unknown, and the scheme does not count as fitting that limit.

## Step 4: walk one real example through

1. Take one real case of the user, from the frame, the evidence or real use, not an invented one. When there is none, ask for one.
2. Walk it from the first input to the end result through every decision, with concrete values:

   | Step | What comes in | Decision that applies | What happens | What goes out | Known or assumed |
   |---|---|---|---|---|---|

3. Stop at every place where the scheme does not say what happens. That place is a finding.
4. Then walk one case that is likely to break it: a rare, large, empty or contradictory input, or a part that fails.
5. Compare the end with what the user needs.

The walk is done on paper. Where it depends on something that can only be seen by running, name the check for `rnd-plan-checks`.

## Step 5: a fresh checker

Start one fresh `rnd-worker`. Give it the links of the frame, the map and the decisions, the real example, and this task. Do not give it your findings, your opinion or the summary of the scheme.

```text
Find what is wrong with these decisions taken together. Assume the author is
overconfident. Read every linked record in full. Look for:
- decisions that contradict each other, in pairs and in larger groups
- an assumption one of them makes and another one breaks
- shared resources and limits that do not hold when added up
- an order in which the scheme cannot start or cannot go on
- a requirement of the frame that nothing covers
- places that rest on a guess, and what falls when the guess is wrong
- what happens when one part fails
Walk the given real example from the first input to the end result and name
every step where the decisions do not say what happens.

Do NOT validate. Do NOT summarize. Do NOT propose another scheme. For each
finding: the decisions it touches, the quote from each, what follows from it,
how serious it is. Or state explicitly that you found none after a thorough
examination, and list what you read.
```

Compare each finding with the text of the records and class it: the task was unclear; valid and needs a change; valid and accepted as a limit, by the user; not a problem, with the evidence.

A round is one checker and the handling of its findings. Start another round with a new checker only after something changed, at most three rounds. What is still open after the third goes to the user.

## Step 6: findings that need a decision

Fix what is only a slip in the text. Everything that changes what was decided goes to the user:

- what clashes and where;
- two to four ways out, each with its price and with the decisions it changes;
- then the recommendation.

Dependent questions one at a time, independent ones in one batch. **Stop and wait for the answer.** The changed decision gets a new record that names the one it supersedes, or its status changes by the user's word, through `rnd-record-decision`. After the change repeat steps 2 to 4 for everything it touches.

## Step 7: write the scheme

```markdown
Approval: waiting | approved by the user on <date>: "<the user's words>"

## The scheme in short

<how the whole works from the input to the end result, in plain words; a drawing when it helps>

## Decisions

| Decision | What was decided | Why | What was checked and how | Strength | What stays unclear |
|---|---|---|---|---|---|

## How they fit

<what passes between the parts; the order; what comes first>

## Resources and limits

| Resource | Used by | Sum | Limit | Where the numbers come from |
|---|---|---|---|---|

## One example from start to end

<the walk of step 4>

## Unproven places

| Place | What it rests on | What falls when it is wrong | How and when to check it |
|---|---|---|---|

## Accepted limits

<what the user accepted, and the reason>

## What is expected

<what should change when the scheme works, where to look, an event or a date>

## Left out

<what is out of scope; rejected ways with the reason>

## Check of the whole

<pairs checked and skipped, rounds, findings and what was done with each>
```

## Step 8: show the whole and stop

Show the user the whole scheme in the chat, not a link and not only what changed: the scheme in short, the table of decisions, the example, the resources, the unproven places, what is expected. Every decision is in it with its reason.

Say first what is still weak. When a contradiction or a broken limit remains, say that the scheme is not ready and what is missing.

**Stop: wait for an explicit yes to the whole scheme.** Approval of single decisions is not approval of the whole. Silence, a question or a remark on one part is not a yes.

After the yes write the approval into the record and update `<topic>-state`. The research ends here. Building starts from this record in whatever process the user has.

## When the user corrects something

1. Say in one or two sentences **what the correction changes**: which decision, from what to what.
2. Show **what depends on it**: the decisions, numbers, checks and steps of the example that rest on what changed, each with "stays", "changes to ..." or "has to be decided again". Name evidence that does not hold after the change.
3. **Stop** and wait for the user to confirm it, and to decide what has to be decided again. Do not start a new variant and do not redo what was not touched.
4. Apply the correction to the records, repeat steps 2 to 4 for what it touches, and start a fresh checker when more than one decision changed.
5. **Show the whole scheme again**, with the changes marked, and wait for a new yes. An earlier yes does not cover a changed scheme.

## Done

- [ ] Every decision of the map was read in full
- [ ] Pairs and the whole were checked; the skipped pairs are named
- [ ] Every limited resource is added up and compared with its limit
- [ ] One real example went from the first input to the end result
- [ ] A fresh checker looked without knowing the findings
- [ ] Unproven places and accepted limits are named
- [ ] The user saw the whole scheme and said yes to it, in words that are in the record
