# Design a check

## Is it worth running

Four questions. A "no" goes back to the user before a card is written.

1. **Does it matter?** Someone will act on the result, and there is a believable plan for when the unknown is settled.
2. **Is the problem clear?** It can be stated crisply. When it cannot, defining it comes first, through `rnd-frame-problem`.
3. **Can it do harm?** Could it put some group at a disadvantage; could a misread result or a prototype used beyond its purpose hurt someone; does it touch personal data, and how is that protected; will the people affected understand what is tested and how; who answers for the result?
4. **Are the next steps clear?** For a pass and for a fail.

Signs that it is not a check:

- a demonstration, built to impress and not to test a claim;
- a working prototype wanted before the assumptions under it are tested;
- a question already answered elsewhere;
- a small product under the name of an experiment;
- nobody depends on the answer, or nobody is able to act on it;
- a check of how people use something, without real or representative people;
- code of the check expected to go to production.

## What is tested

Data: is what we have enough. Architecture: does the design meet the needs. Model: can it do the task well enough. Speed, accuracy, scale: does it reach a threshold. Use: is the need real. People: can they do the task with it. The whole path: do the parts work together. Hardware: does it fit.

A good claim is testable, specific, has a stated reason, and names the outcome that would prove it wrong. To sharpen one, ask: what exactly is expected, for whom, by which change, how much, and why.

## Practices

- Test one thing at a time. One variable per claim.
- Start with the simplest approach that can answer.
- Choose the measures before the run.
- Set the criteria before seeing results.
- Control for bias: a baseline, a control group, or a judge who does not know which variant is which.
- Write the plan before the run.
- Build only what the claim needs. The code is thrown away afterwards.
- Look at some results by eye beside the numbers.
- Decide in advance what happens when the result is mixed.
- Keep the data and the way of measuring the same across everything that is compared. Write the name and the version of the data, the settings, the code and the environment.
- The people who rely on the measure agree on it before the run, and on how it is tied to the end result.
- Code that measures is tested on cases with a known answer.

## Mistakes during the run

- The check grows into a product.
- The claim is changed in the middle.
- A negative result is treated as a failure and not as an answer.
- An unclear result is read in favour of the preferred outcome.
- It is stopped too early, or on too few cases.
- An outside event or an anomaly is not looked for.
- The result has no next step.

## Choosing between options

Run a comparison only when the choice is genuinely open. When a clear answer exists, record the decision and move on.

1. Agree the requirements with the user before looking at options.
2. Turn them into criteria that can be measured or observed.
3. Gather the possible options, then narrow to a small number worth real investigation.
4. Give each option the same time.
5. Compare against the criteria and decide with the user. When it cannot be decided, name what evidence would settle it and who will get it.

Write the criteria next to the result. The comparison itself is done by `rnd-compare-options`.

## Read the result

- Check the main and the other measures against the criteria set in advance.
- Look for anomalies, groups that behave differently and other causes.
- Tell signal from noise. A difference within the spread of repeats is no result. Be careful with few cases, and say how many there were.
- Write: the claim and the method again; the numbers with the number of cases, the spread and the anomalies; what was seen by eye; what it means for the problem; the next step.
- Restate each threshold word for word and say whether it was changed after the start. Criteria changed after the start do not replace the ones that were agreed.
- Give each claim one outcome: `confirmed`, `refuted` or `undecided`. For `undecided` say whether the result was mixed, unclear, or could not be evaluated.
- Keep three things apart: whether the run went as planned, what it says about the claim, and what is decided next. A run that went well may refute the claim, and that is a success.

| Decision | When |
|---|---|
| Go | the claim met its criteria. Write the limits of what was tested; do not lower the outcome for them |
| No go | the claim failed its criteria. Drop, change direction or redesign from what was learned |
| Adjust | the result is mixed or unclear. Refine the claim, add cases or remove the other cause, and run again with a new card |

Repeat when the result is close to the threshold and not conclusive, when a new question came out of the data, or when the claim needs refining. Stop when the claim is clearly confirmed or refuted, when the question is answered, or when more spending would not change the decision.
