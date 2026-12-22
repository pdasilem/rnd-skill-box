---
name: rnd-weigh-evidence
description: "Judges in words what the evidence allows to be said: basis, how strong it is, the limit of the claim, which kind of check permits which conclusion, and when to look again. Use after a check, before a hypothesis gets its status, and when old evidence is about to be relied on again."
---

# Weigh the evidence

The result is a statement in words, never a score. Records are found and written as `rnd-knowledge-store` says.

The one who ran the check does not judge whether it was honest. For an experiment or a measurement that a decision hard to undo will rest on, `rnd-audit-result` runs first. Weighing starts when it has not failed.

## 1. One claim, one use

Write three lines before you look at the evidence:

- **Claim**: the exact sentence that is to be supported, copied from the record.
- **Use**: what will be done on the strength of it.
- **Needed**: what would have to be shown for this use, and what would refute it. Take the threshold that was fixed before the check.

A claim about one case, about every case, and about a comparison are three different claims. Weigh them separately. When a decision needs several claims, weigh each, then see step 6.

## 2. The basis

List everything that bears on the claim, including what speaks against it, empty results and failed runs.

| Evidence | What it directly shows | For what: version, conditions, users, period | Source and date | Strength | Supports, weakens, refutes, or decides nothing |
|---|---|---|---|---|---|

- Every number leads to an existing output, file, page or record. Open it. A number without one is not evidence.
- Write what was shown, not what was hoped. A signature, a badge, a green panel, a number of stars or a well-known name shows only itself.
- A clear or formal account is easier to check. It is not thereby true.
- A note or an earlier record is not proof by itself. Go to its source, look at its date, and look for something newer.
- Two sources that repeat a third are one source.

**Strength**, in these words only:

| Word | Meaning |
|---|---|
| **measured here** | run, measured or read in this project, on the version and conditions in question, with an output that can be opened |
| **measured elsewhere** | measured by someone, in another project, version or environment, and the method and result can be read |
| **claimed by the author** | stated by the maker, seller or author, without a measurement that can be examined |
| **guess** | reasoning, analogy, experience or the output of a language model, without an observation |

A measurement in this project under other conditions than the claim needs is "measured here" for those conditions only. Write the difference. Strength says where the evidence comes from. It does not say that the claim is true, and it does not replace the next steps.

## 3. Does it apply

For each piece ask separately:

1. **Does it apply** to this subject: the same version, configuration, scale, users, period?
2. **Does it suffice** for this claim and this use?
3. **May it be used now**, or does a rule, a licence or a permission stand in the way?

Then:

- Look for a difference that would change the answer. Keep the result fixed, and change the surroundings in which it will be used. When the conclusion could now fail, that difference must be covered by evidence, or named as a limit.
- Keep the design and the real run apart. An argument about a design holds when its assumptions hold. One good run shows that the result is attainable, not that it is usual.
- Keep "came after" apart from "was caused by". A cause needs a check that could show a cause.

## 4. What the kind of check allows

Name the kind for every check. The conclusion is never stronger than its row.

| Kind of check | What it means | Strongest conclusion |
|---|---|---|
| **Against real reference answers** | answers from the data's own source, or confirmed by a person who knows, as `rnd-reference-answers` says | full statement about performance on that kind of data |
| **Against answers made by a model** | the reference was generated, or marked by an agent alone | "agrees with the model's answers" only |
| **Without reference answers** | nothing to compare with, by design | better or worse relative to another variant only |
| **Simulation or a stand** | an artificial environment, load or data | the same statement with "in simulation" or "on the stand" |
| **Judgement of people** | people rated or chose | what these people preferred, with their number and how far they agreed |
| **Measurement in real use** | observed on the working system | what happened there and then; a cause only when there was a comparison |
| **One run or a trial** | a few cases | "it can work" or "it can fail", with the exact number of cases |
| **Reading code or documents** | the text says so | how it is written, not how it behaves |
| **Statement of the author** | nothing was examined | "the author says" |

State the exact scope: how many cases, runs, configurations, on what. Do not use "robust", "extensive", "always", "in all settings" or "proven" for a small check. Call it what it is: a trial of two cases, a first look, a limited evaluation.

When one counterexample is enough to refute the claim, a small check can refute it. A small check cannot establish that a claim holds everywhere.

## 5. Signs that a result is not what it seems

Look for these before you use a result. When you find one, the result does not support the claim until it is corrected.

**The reference is not real**
- the reference was made from the model's own outputs, and the result was compared with it;
- the output of the previous version was taken as the truth;
- the generated reference resembles the outputs by construction.

Use the reference that comes with the data and the official scoring script when there is one. A substitute is allowed only when it is labelled as a substitute.

**The number was made to look better**
- it was divided by the largest or smallest value of the same variant's own output;
- it was rescaled so that a poor result is hidden.

Scale over all variants, the current one included, and give the raw number next to the scaled one.

**The result is not there**
- the file it is taken from does not exist;
- the function that should have produced it is never called;
- a check is marked done and was not run.

**The scope is overstated**
- a trial is presented as a full evaluation;
- cases that failed or were left out are not mentioned.

### A failed run is not a negative result

| What happened | What it is | What to write |
|---|---|---|
| the run crashed, timed out, had no access, or was stopped | no result | "did not run", the reason; the claim stays as it was |
| the change was not really applied, or the mechanism never acted | no test of the claim | "did not test the claim", what was missing |
| the measurement could not have seen the effect: too few cases, too much noise, a wrong tool | decides nothing | "decides nothing", what would be needed |
| the change was applied, the measurement could see the effect, and the effect is not there | a negative result | "refuted for these conditions" |
| the difference is within the spread of repeated runs | no difference shown | "no difference seen", with the spread |

"Could not check" is not "wrong". "Not found" is not "does not exist".

## 6. Put it together

- Do not add, average, multiply or weigh strengths. Do not give the whole one label that hides its parts.
- A quantity is calculated from others only by a rule that fits the subject, with the assumptions of the rule written, such as that the causes of failure are independent. When another plausible rule would change the answer, show both.
- **All claims are required**: each is judged by itself. When one is refuted, the whole falls. When one is open, the whole is open. Check also that the claims hold together in one and the same configuration, and not each in its own.
- **Several ways lead to the same conclusion**: when one falls, look at the others by themselves. Count two pieces as independent only when they do not share data, a source or an assumption. Name what they share.
- **Evidence on both sides**: do not average and do not count votes. Find the difference in conditions that explains it, or write that it is disputed and name the check that would settle it.
- Unlike properties stay separate: each is compared with its own requirement.

## 7. What may be said

Choose one per claim:

| Conclusion | When | Proposed hypothesis status |
|---|---|---|
| **supported for this use** | the evidence applies and suffices, the threshold is met, and the rivals that matter are ruled out | `confirmed`, with its limits |
| **supported more narrowly** | it holds for fewer cases or for a weaker statement. Write that statement | `undecided` for the original claim; the narrower claim is shown to the user as a new one |
| **refuted** | evidence that applies contradicts a required claim | `refuted` |
| **not enough** | what is missing is known | `open` while a check is still planned, `undecided` when the checks have ended; name the cheapest check that would settle it |
| **could not check** | access, data or a tool was missing | `open` while access can still be obtained, otherwise `undecided`; name what was missing |

- The status is a proposal. **Stop: the user confirms the verdict**, or asks for one more check.
- A required claim that rests only on "claimed by the author" or on a guess is not confirmed.
- Evidence supports or challenges a claim. A good conclusion does not permit an action: the decision remains with the user.
- Stop when the use is settled. Do not collect more evidence that cannot change it.

Write the conclusion in this form, short and complete:

```markdown
Claim:
Use:
Basis: (links, each with its strength)
Kind of check, and the strongest conclusion it allows:
Conclusion:
Why the basis carries it:
Assumptions:
Speaks against it:
Limit: what it does not show, including the stronger claim a reader might take from it
```

The condition to look again (step 8) goes under `## Review when`.

## 8. When to look again

Every conclusion names what would reopen it.

1. Find the condition that carries the conclusion: a version, a configuration, a load, a price, a model, a dependency, a rule. Name an observable change of it, and where it would be seen.
2. Choose the kind of trigger:
   - **an event or a condition**, when the conclusion rests on something that changes in steps: a new version, a new price list, a load above the tested one;
   - **a date**, when it wears out with time, or when a rule sets a review.
3. Say what the date bounds: a review, the end of a permission, the end of an offer. Different dates stay apart. The earliest one goes into `due`.
4. No date is a valid answer when no date matters. Then the event is named.
5. Ask whether the change would be noticed in time to act on it. When not, use a narrower conclusion or an earlier review.

## 9. Relying on old evidence

Age alone does not make a record false. An unchanged file does not make it true.

1. Which part of the old argument does the new use still need?
2. What has changed since: the subject, its surroundings, its dependencies, the way it is used, the measuring tool, the rule? Look for a newer source.
3. Follow the change: which conclusions used the changed part? Those are looked at again. Those that did not use it stay.
4. Choose:

| Answer | When | What to do |
|---|---|---|
| **Keep** | it still applies and suffices | use it, no new check. Add that it was looked at, and when |
| **Narrow** | it holds for a smaller use | write the new limit |
| **Refresh** | a check can settle something that matters to the decision, or a rule demands it | plan the check through `rnd-plan-checks`; compare its worth with its price and with the work it displaces |
| **Stop relying on it** | the support is gone and nothing replaces it | mark the record `superseded` when a newer one replaces it; name every conclusion and decision that loses its ground |
| **Accept with risk** | the user accepts the use without the support | status `waived`, with who accepted it, the reason, the limits, and until when |

A fresh result on a different question does not refresh the old one. When only the rule of judgement has changed, judge the old observation by the new rule before you repeat the check.

For the question "was it right to rely on it then", keep apart what was true at that time and what was known at that time.

## Record

One evidence record per check, including those that refuted or decided nothing: `<topic>-e<N>-<slug>`, tag `rnd/evidence`, status `live`. The body holds the conclusion form of step 7, the method, the raw result with its spread, the conditions and the date gathered; under `## Carrier` what a later reader re-checks: `path@commit`, an address with its date, or a command with its input; under `## Review when` the condition of step 8. `source` holds one address; the others go into the body.

Link it from the record that holds the claim, and set the status of the hypothesis there after the user has confirmed the verdict. A reversed or changed conclusion is a new entry with its date; the earlier one stays readable.

## Done

- Every piece of evidence has a source that was opened, a date and one of the four words.
- The kind of check is named, and the conclusion is not stronger than it allows.
- Failed runs are apart from negative results.
- What speaks against the claim is listed.
- The limit and the condition to look again are written.
- No score, percentage of confidence or sum appears as the strength of evidence.
