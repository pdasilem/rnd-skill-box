---
name: rnd-propose-hypotheses
description: "Turns an idea, a guess or an observation into a hypothesis that can fail: rival explanations, what refutes it, predictions that differ, a threshold with its origin, and which result leads to which decision. Use before any check of an idea, for one idea or for several already chosen."
---

# Propose hypotheses

A hypothesis is a proposal to be challenged, not a finding, a fact or a recommendation.

Input: a confirmed frame (`rnd-frame-problem`), and one idea or question of the user, or the ideas the user marked. Records are found and written as `rnd-knowledge-store` says.

## Boundaries

- Keep sensitive, personal or unpublished material local unless the user approves a named outside destination and what goes there. Do not put it in web searches.
- Do not present a hypothesis, a mechanism, a causal effect, a source or an apparent pattern as established.
- Do not claim that something is new because a quick search found nothing.
- Do not infer a cause from a correlation, from order in time alone, from a model that predicts well, or from the output of a language model.
- Do not invent sources, data, results, search coverage or approvals.
- Do not score, rank or pick hypotheses automatically. The user picks.

## Keep these apart

| Object | Meaning |
|---|---|
| **Observation** | What was measured, noticed or reported, with its source and uncertainty |
| **Question** | The answerable question that sets the scope |
| **Hypothesis** | A candidate explanation, or a candidate relation between a change and a result |
| **Mechanism** | The proposed process that connects the conditions to the result |
| **Compared change** | Exactly what is changed, against what, for whom, over what time |
| **Prediction** | An observable consequence written down before the result is looked at |
| **Rival explanation** | Another account of the same result, including an error of measurement or a selection effect |
| **Do nothing** | What is expected when nothing is changed |
| **Negative control** | A case where the proposed mechanism cannot act |
| **Measurement** | How a notion becomes a number, a category or a yes/no |
| **Evidence** | Observations or sources that bear on a claim; never the claim itself |

A mechanism is not a prediction. A prediction is not evidence. When "nothing changed" is ruled out, the mechanism is not thereby proven. Support for one candidate does not remove rivals nobody has thought of.

## Steps

### 1. Write the idea in the user's words

Quote it. Below the quote put your own reading in one or two sentences, marked as yours. Name the decision it serves: what will be done differently when it is true, and what when it is false.

One idea stays one idea. Do not invent competing solutions for it. A rival here is another explanation of the same result, or doing nothing. Other ways to reach the goal belong to `rnd-generate-ideas` and `rnd-develop-rivals`; offer them, do not add them.

When the user marked several ideas: take the ones marked to pursue, never the dropped ones. Join ideas that need each other into one. Keep apart those that differ in mechanism; ideas that differ only in degree are one hypothesis. Run the steps for each.

### 2. Freeze the observation

Write it before interpreting it:

- the measurement or source;
- which system, users, version, place and time;
- what one counted unit is (a request, a user, a session, a document) and what is compared;
- uncertainty, missing data, exclusions and preprocessing;
- whether the pattern was expected, or was picked after looking at the results.

Use "reported", "observed" or "goes together with" until a design that can show a cause justifies more. When there is no observation yet, say so: the idea rests on a guess.

### 3. State the question and the kind of claim

Define who it is for, the context, the limits, and which answer would change the decision. Name the kind:

- **descriptive**: what is the pattern?
- **associational**: which values move together?
- **predictive**: how well does one thing foretell another in this setting?
- **causal**: what would differ if the change were made?
- **mechanistic**: through which process does the change act?

For a causal claim write down before any check: the system or users, the change and what it is compared with, the result and the time horizon, how the result is summed up (mean, share, percentile), what counts as the change having been applied, and what must be assumed. Go through the risks in [MEASUREMENT.md](MEASUREMENT.md).

### 4. Set the evidence boundary

Before a statement that depends on outside knowledge, search with `rnd-search-sources`, or `rnd-find-existing` for ready solutions. Record the date, where and with what queries the search was made, what was left out, and which sources support, challenge or only give context to each claim. Say "not found within what was searched", never "nobody has done this".

### 5. Name the rivals before choosing a check

Write a first set of rivals yourself before you ask a subagent or a source for more. Take genuinely different classes, when plausible:

- the proposed mechanism;
- an error of measurement or processing;
- a common cause of both things;
- selection: who or what got into the data, and who left;
- a filter that itself creates the link, such as looking only at finished sessions;
- the reverse direction;
- a difference of time, context or conditions;
- chance variation;
- another mechanism at a different level;
- **nothing changed**: the result would be the same with no change at all.

Do not force a fixed number or a false balance. When no serious rival was found, write that as a limit. Rivals that failed do not make the survivor true.

### 6. Write the mechanism and the claims

State the mechanism in two or three sentences, apart from the hypothesis: which parts act, in what order, under which conditions. A more detailed story is not stronger evidence.

A claim is required when the hypothesis falls without it. Keep only the required ones.

| # | Claim | Observable | Threshold and its origin | Cheapest refuting check | Cost |
|---|---|---|---|---|---|

Cost is a class: read, web, run, build, paid. Mark the weakest claim. Name dependencies on other hypotheses.

### 7. Derive predictions that differ

For each candidate explanation:

1. State the conditions and the limits within which it holds.
2. Name the observable and how it is measured.
3. State the expected pattern and its uncertainty.
4. State a result incompatible with it under the declared assumptions.
5. Contrast the expected result with at least one rival.
6. Define the results that decide nothing, and what would be learned from them.

| Observation | If the idea is right | If rival A is right | If nothing changed | Decides nothing when |
|---|---|---|---|---|

Prefer checks where the rivals predict clearly different results, and where the difference is larger than the expected error of measurement. A check on which all rivals agree is not a check of the idea. Add a control when it helps: a case that must work, a case that goes through the same procedure without the change, a case where the mechanism cannot act.

### 8. Define the measurement

Work through [MEASUREMENT.md](MEASUREMENT.md) for every notion the predictions use. Do not treat a convenient substitute as the thing itself.

### 9. Fix the threshold and its origin

The threshold is fixed here, before any result is seen. Every threshold names where it comes from:

- **a requirement**: quote it and link it;
- **the current value**: the measured value, its date and its spread;
- **the price of an error**: what a wrong yes and a wrong no cost, and which of them is worse.

A threshold without an origin is not fixed: ask the user. Do not invent an effect size to look specific. When the size is unknown, fix the direction, the smallest effect worth acting on, or a range with its reason.

After the results are seen, a moved threshold is a new claim, shown to the user as such.

### 10. Connect results to decisions

| Result | Decision |
|---|---|
| the threshold is met and the rivals are ruled out | |
| the threshold is met and a rival also explains it | |
| the threshold is missed | |
| the result decides nothing | |

Each row leads to an action. **When no possible result changes the decision, do not make the check.** Say so, name the decision that already stands, and stop.

### 11. Review the draft

Go through [QUALITY-QUESTIONS.md](QUALITY-QUESTIONS.md). Fix what can be fixed. A hypothesis that could explain every possible result, or that no observation can refute, is rewritten or dropped with the reason. A useful check that is only unavailable now does not make a hypothesis untestable: write what is missing.

## Show and stop

Show for each hypothesis: the user's words, the decision it serves, the rivals, the weakest claim, what refutes it, the threshold with its origin, what each result leads to, and the cost class of the first check.

End the review with one of: revise before the check; ready for the logic check; blocked by data or permission; blocked by measurement or feasibility; kept as an exploratory idea; needs a person who knows the field.

**Stop: the user corrects, adds, drops or approves.** Then `rnd-check-logic` runs, and `rnd-plan-checks` orders the checks.

## Record

One record per hypothesis: `<topic>-h<N>-<slug>`, tag `rnd/hypothesis`, status `open`. Write it before anyone looks at the results. When the data exists already, write exactly what has been seen of it, and name the untouched part or the new measurement that will test the prediction.

```markdown
## Problem statement
(copied unchanged from the frame)

## Idea
In the user's words:
Our reading:
Decision it serves:

## Observation

## Hypothesis
Kind of claim:
Mechanism:
Holds when:
Assumptions, and which of them can be checked:

## Claims
(table)

## Rivals and predictions
(table)

## Refuted by

## Decides nothing when

## Results and decisions
(table)

## Depends on

## Already seen

## Changes after the check started
(date, what changed, why, who decided, expected effect)

## Verdict
```

Afterwards:

- an idea or an analysis that came from looking at the data is labelled exploratory;
- the planned analysis is kept and reported, whatever it showed;
- an observed pattern is never rewritten as a prediction made in advance;
- contrary results, empty results and repeats update the status, and none of them is hidden.

The status becomes `confirmed`, `refuted` or `undecided` only after `rnd-weigh-evidence` and the word of the user.

## Example

The user: "I think if we cache the profile, the dashboard will stop being slow."

- **Decision it serves**: build the cache in this release, or not.
- **Observation**: the dashboard opens in 2.4 s at the 95th percentile, server log, last 7 days, version 5.2. The first open after login only was not separated.
- **Mechanism**: every open reads the profile from the database several times; the reads wait in line; a cached copy removes the wait.
- **Threshold**: under 1.0 s at the 95th percentile. Origin: a requirement in the product document.

| Observation | Cache idea is right | Rival: the time goes to the chart query | Rival: slow only on the first open | If nothing changed | Decides nothing when |
|---|---|---|---|---|---|
| time per step in the trace of slow opens | profile reads take most of it | the chart query takes most of it | slow traces are first opens only | not applicable | the trace does not split the steps |
| the same opens with the profile answered from memory | drops below 1.0 s | stays near 2.4 s | later opens stay as fast as before | 2.4 s within the daily spread | the drop is within the daily spread |

- **Cheapest refuting check**: read the traces of slow opens. Cost: read.
- **Results and decisions**: profile reads take most of the time and the memory run is under 1.0 s: build the cache. The chart query takes most of it: no cache, a new question about the query. Traces do not split the steps: add the split, then repeat; no cache yet.

The user: "People drop out of sign-up because we ask for a phone number."

- **Rivals**: those who drop out had no intent to sign up; the confirmation message arrives late; the step fails in one browser.
- **Observation that tells them apart**: where people stop. Before typing the number supports the idea; after sending it supports the late message; in one browser only supports the failure.
