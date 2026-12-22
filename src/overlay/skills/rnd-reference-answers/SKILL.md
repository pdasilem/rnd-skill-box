---
name: rnd-reference-answers
description: "Build the reference answers a check is measured against: question, answer, source, date, author, who confirmed it, a search for newer or contradicting sources, what filters dropped, and a part kept aside. Use before any measurement that compares results with a right answer, and when existing reference answers are doubted."
---

# Reference answers

Build the set of questions with known right answers that a check is measured against. The result is the record `<topic>-reference`, written by the rules of `rnd-knowledge-store`.

**An answer marked by an agent alone is not confirmed and does not decide anything.** It may be used to try the path out. Every number computed on it is shown as "on unconfirmed answers".

## Step 1: agree what is measured

With the user, write down:

- the end result the user needs, and the question the set has to answer about it;
- what counts as a right answer: exact, any of several, contains certain facts, or judged by a rule written down here;
- who can confirm answers: the user, or a person the user names;
- where the questions come from and for which period.

**Stop: the user confirms the rule for a right answer.**

When the project already has such a set, look at it first: where it came from, who marked it, when, and whether steps 3 to 6 hold for it. Do not take it as confirmed because it exists.

## Step 2: collect the questions

1. Take real cases first: real use, observed failures, support questions, history. Invented ones only fill named gaps and are marked as invented.
2. List the **kinds of failure** that matter: from observed failures, from the frame and from the user. For example: the answer is outdated, the source is missing, two sources contradict, the question is ambiguous, the answer is spread over several places, the wording differs from the source, the right answer is "there is none".
3. Collect cases for every kind and count them. A kind with no case is named as not covered.
4. Keep ordinary cases too, in a known proportion.
5. Choose cases before looking at how any variant answers them.

## Step 3: find each answer in its source

For each question:

1. Find the answer in the source, not in the output of the system under test and not in model memory.
2. Write the exact place, a short quote and the date of the source.
3. Look for a **newer** source and for one that **contradicts** it. Write what was searched and what was found. When there is a newer or contradicting one, show both to the person who confirms; do not choose.
4. When no source holds the answer, write "no source in the data". Do not write an answer from general knowledge.

| Case | Mark | How it is counted |
|---|---|---|
| the data holds no source for the answer | **no source in the data** | the right reaction is to say so; an answer made up here is an error of its own kind |
| the source is there and the result differs from it | **wrong answer** | an error of the system |
| the source is there and was not found | **source missed** | an error of the search, counted apart from a wrong answer |
| the reference itself is wrong or outdated | **bad reference** | not an error of the system; the pair returns to step 5 |

Never add these up into one number without showing each.

## Step 4: look at what the filters dropped

A filter is anything that removed sources, questions or answers: a date limit, a language, a length, a type, a deduplication, a similarity threshold, a limit on the number of results, a failed parse.

For each filter write:

- the rule and where it is applied;
- how many came in, how many were dropped;
- three to five dropped examples, taken at random;
- **the newest dropped ones**, always;
- whether a dropped item would have changed any reference answer.

Show the dropped examples to the user together with the first pairs. When a filter dropped something that belongs in the set, fix the filter and repeat steps 3 and 4 for what it touched.

## Step 5: confirm with the user

Show the pairs in the chat, **5 to 8 at a time**, starting with the disputed and the most important ones:

```text
<N>. Question: <in full>
   Answer: <in full>
   Source: <place, date>; "<short quote>"
   Newer or contradicting: <what was found, or "searched <where>, none">
   Kind: <ordinary, or the kind of failure>
   Marked by: <who proposed the answer>
```

Then stop and ask for a mark on each: right, wrong, corrected to ..., not sure.

- Go on to the next portion only after an answer.
- A pair with no mark stays unconfirmed. Silence is not approval, and "looks fine" about a portion covers only the pairs that were shown in it.
- When the user corrects a pair, look for the same mistake in the pairs already confirmed and in the ones to come. Name what was found.
- When two or more pairs of a portion are wrong, stop, find what produced them, fix it, and show the affected pairs again.
- When there are more pairs than the user will confirm, the user chooses how many. The rest stays unconfirmed.

| Status of an answer | When |
|---|---|
| confirmed | the user or the named person marked it right or corrected it |
| unconfirmed | marked by an agent only |
| disputed | sources or people disagree |
| no source | step 3, item 4 |

Only confirmed answers count towards a verdict. `no source` counts once the user confirmed that there is none.

A confirmed answer is not edited to fit a result. When a newer source changes it, show the old and the new one and ask again.

## Step 6: keep a part aside

1. Before any variant is tuned or compared, set a share of the confirmed answers aside for the final check: the **final part**. A holdout that a series of experiments uses to confirm its changes on the way is another part, set apart from it. Propose the share and agree it with the user.
2. Take it at random within each kind, so that every kind with enough cases is in both parts. Name the kinds that are too small for that.
3. Keep near copies of one question in the same part.
4. Write which cases are in it. Do not show them to whoever proposes changes, and do not look at results on them until the end.
5. Use it once, on the baseline and on the best variant. After it was used to choose something, it is no longer kept aside: say so and take new cases for the next final check.

## Step 7: record

```markdown
## Rule for a right answer

## Counts

| Kind | Cases | Confirmed | Unconfirmed | Disputed | No source | Kept aside |
|---|---|---|---|---|---|---|

## Answers

| N | Question | Answer | Source | Date of the source | Written by | Confirmed by, date | Newer or contradicting | Kind | Status |
|---|---|---|---|---|---|---|---|---|---|

## Filters

| Filter | In | Dropped | Examples | Newest dropped | Changes an answer |
|---|---|---|---|---|---|

## Kept aside

## Not covered
```

A set too long for a table stays in a data file with the same fields. The record then holds the counts, the filters, the path, and the commit or checksum of the file.

## When to come back

Check the set again when a source in it changed, when the data was rebuilt, when a result surprises, or when a wrong result turns out to be right. Check the pair before blaming the system or the reference.

## Done

- [ ] The user confirmed the rule for a right answer
- [ ] Every answer has a source with a date, or is marked as having none
- [ ] Every answer has the result of a search for something newer or contradicting
- [ ] Every filter has its count, its examples and the newest dropped ones, seen by the user
- [ ] Every confirmed answer names who confirmed it and when
- [ ] A part is kept aside and was not used
