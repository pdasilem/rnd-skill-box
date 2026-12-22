# Measurement and risks

Used by [SKILL.md](SKILL.md), steps 3, 7 and 8.

## For every notion that is measured

Record:

- its role: what is changed, what is measured, what is held fixed, what may disturb the result, what lies between the change and the result, what makes the effect stronger or weaker;
- its working definition;
- the system or users, the unit, the timing and the conditions;
- the tool or method, how it was checked, and whether the one who judges knows which variant it is;
- how repeatable it is: the spread of repeated runs with no change;
- what shows that the number stands for the notion here, and not only elsewhere;
- missing data, limits of detection, transformations and cut-off points, with reasons;
- whether it means the same across the groups, devices, sites or periods compared;
- foreseeable bias, and whether the change itself, the result or the selection can affect the measurement.

| Notion | Role | Working definition | Unit | Source of the value |
|---|---|---|---|---|

## Does the change act at all

1. Define an observable sign that the mechanism acts: a count or a rate per run, such as cache hits per request.
2. Look for real cases of it in existing records.
3. State a floor: the lowest rate at which the check still makes sense.
4. When a pilot is needed, size it so that the floor implies at least 5 expected cases: at least 5/f runs for a floor of f cases per run, or 5/p opportunities for a floor of p per opportunity. A pilot goes through `rnd-trial-run`.
5. Confirm that the sign exceeds the floor before the predictions are fixed. When the change acts through a visible step, confirm that the step happens where the change is on.
6. Keep pilot runs out of the runs that decide.
7. When the floor is not met or the step does not happen, write at the top of the record that this check cannot test the hypothesis. Do not count an empty result as a refutation.

| Sign of the mechanism | Floor | Pilot result | Step seen |
|---|---|---|---|

## Does the scorer work

Before the plan is fixed, run every parser, script or rubric that turns outputs into results on at least 5 real outputs, awkward formats included: several answers in one output, fenced blocks, trailing text. Fix a tie-break rule in advance, such as "the last well-formed answer wins". When the scorer changes after data was seen, report both scores.

| Outputs it was tried on | Tie-break rule | Later change, with both scores |
|---|---|---|

## Risks for a causal claim

Write each as assessed, unresolved or not applicable. "Assessed" does not mean absent.

| Risk | Look for | Ways to reduce it |
|---|---|---|
| **Common cause** | something that drives both the change and the result: a release, a season, a type of user; also one that shifts over time | random assignment, comparing like with like, holding it fixed, a negative control |
| **Selection** | who was eligible, who took part, who left, what was excluded, which records are complete | the same entry rule for all variants, a count of those who left per variant |
| **A filter that creates the link** | looking only at finished, reported or surviving cases; correcting for a value that the change itself affects | keep the whole set; do not correct for a later value |
| **Reverse direction** | the result, or its early signs, may cause the supposed cause | an order in time, a measurement before the change, making the change on purpose |
| **Measurement** | an error that differs between variants or depends on the result | the same tool and rule for all variants, a judge who does not know the variant |

More corrections are not automatically better. Do not write "corrected for" as if it proved that the groups are equal.

A value on the way from the change to the result is not a disturbing factor: correcting for it changes the question. A measured effect of a change does not by itself verify the proposed path.

## Negative controls

A negative control cannot work through the proposed mechanism, nor through any other path from the change, and shares the likely sources of bias. Write why the mechanism cannot act there, which biases are shared, the expected result, what a failed control would mean, and which other reasons it could have. A failed control does not measure the size of the bias. A clean control does not prove that there is none.

## What the check must fix in advance

`rnd-plan-checks` turns this into a card per check.

- what one unit is, how units are assigned to variants, whether order is random, who knows the variant;
- what is included and excluded, and the rule for stopping;
- how many runs or cases, and from which assumption that number comes;
- results, comparisons, summary values and their uncertainty;
- what happens with missing data;
- how many results, variants, subgroups and early looks are compared, and what that does to a chance finding;
- assumptions and how they are tested, and whether the answer holds with other reasonable settings;
- how the result will be repeated independently;
- what decides and what is only exploratory.

There is no minimum number of runs that suits every check. A small p-value is neither the chance that the hypothesis is true nor the size of the effect.

Choose the design for the claim: random assignment for a cause when it is possible; a comparison before and after with an untouched group when it is not; observation of existing data for a pattern.
