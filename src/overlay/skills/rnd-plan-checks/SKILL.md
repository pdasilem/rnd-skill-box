---
name: rnd-plan-checks
description: "Plan the checks of open claims: existing data first, the check that can change the decision before the others, a card with threshold, cost and meaning of failure for each, and the plan revised after every result. Use when hypotheses, options or a scheme have unproven claims and before anything is run."
---

# Plan checks

Turn open claims into a short ordered list: claim, evidence, order of runs. Plan evidence; do not claim it. The plan is the record `<topic>-checks`, written by the rules of `rnd-knowledge-store`.

Limits: at most 2 main claims, at most 5 checks that must run, at most 3 kinds of things to compare against, 3 repeats when results vary by chance and the budget allows. Go beyond them only when the claims cannot be separated, and say so.

## Step 1: load the context

Read the frame, the hypotheses or options, the earlier evidence, the refuted ones and the state of the topic. Extract the problem, the decision that waits, the limits on data, cost and time, and the doubts already raised. When there are no records, take the same from the user's words.

A decision must be waiting. When the user has not stated one, ask for it: what will be done differently, by whom. Without it, stop here.

## Step 2: collect what can be wrong

Do this when the candidates for a check are not given, or when all of them came from one favourite idea.

1. Ask the user, and imagine yourself: the effort has already failed; what caused it? Ask it in the past tense, not as "what could go wrong". Include people who hold concerns that nobody here can see, when the user can reach them.
2. Collect the named causes without debating them. Technical and business causes both count.
3. Discard causes that are already decided, already measured, or outside our control. Name them.
4. For each remaining cause ask what could be learned that would make the failure less likely. That is a candidate check.
5. Keep the cause attached to the candidate.

## Step 3: fix the claims

Before proposing checks write down:

- **Main claim**, and one supporting claim when it is needed.
- **Rival explanation to rule out**: for example "the gain comes only from more context" or "the new part is decoration".
- **Smallest convincing evidence**: what would make each claim believable to someone who doubts it.

State each as: "We believe <assumption>. We will test this by <method>. We will know we are right or wrong when <measurable outcome>."

Every check must defend or refute a claim. A check whose results all lead to the same next step is cut.

## Step 4: use what exists first

For each claim go down this ladder and stop at the first step that can settle it:

1. Records and evidence of this project.
2. Data that already exists: logs, past runs, history, saved outputs, tables. Look for it before planning to collect new data, and name what was looked at.
3. Reading: code, documentation, papers, other projects, through `rnd-search-sources`.
4. A small run on a few real cases.
5. A build or a long run.
6. A paid run.

Before relying on existing data check where it came from, for which period, what is missing from it and what filtered it. Then compare the selection with the words of the question: list the kinds of cases that got in, with their numbers, and take out the kinds the question does not cover.

## Step 5: choose the kinds of checks

Start from these and delete any that are not needed:

1. **Main result**: does the approach solve the actual problem?
2. **What carries the gain**: does the main part itself matter when the rest stays the same?
3. **Simplicity**: can a larger or more fragmented version be avoided? Compare against an overbuilt variant or a tempting extra part.
4. **Is the modern part needed**: when a model or another new technique is central, compare it with the strongest plausible simpler or older alternative. When none is central, say so and skip this.
5. **What it still misses**: failures looked at one by one.

Compare against one strong baseline rather than many weak ones. Doing nothing, or what works today, is always one of them.

Mark each check **must run**, **nice to have** or **cut**, with the reason. Do not let nice-to-have checks delay the ones that must run.

When the unknown is "which of these should we use" and not "does this work", see "Choosing between options" in [references/design-checks.md](references/design-checks.md).

## Step 6: write a card for each check

Read [references/design-checks.md](references/design-checks.md) and write one card per kept check:

```markdown
### Check <N>: <name>

- Claim tested: <link>
- Risk it comes from:
- Decision it can change: <if it passes, we do ...; if it fails, we do ...>
- Data and cases: <where from, how many, what the filter lets in and leaves out and why it matches the question, which part is kept aside>
- Reference answers: <link, or why none are needed>
- Compared: <baseline, variants, doing nothing>
- Measure: <the deciding one first, then the others; how it is tied to the end result the user needs>
- Set-up: <version, model, settings, what stays fixed, the one thing that changes, repeats>
- Passes when: <threshold and where it comes from>
- Fails when: <threshold>
- If it fails, it means:
- If it is unclear, we:
- What this check cannot show:
- Cost: <money, time, requests, people>
- Risk and how to reduce it:
- Priority: must run / nice to have
- Status: planned / trial / approved / running / done / stopped / dropped
- Result: <link to the evidence>
```

Thresholds are written before any result. A threshold changed later is a new check with a new card, shown to the user.

## Step 7: order them

**The check that can change the decision goes first.** Rank by how much a result would change what is done next:

| Signal | Favors running it sooner |
|---|---|
| Consequence of being wrong | a wrong assumption here breaks work already done or planned |
| Decision blocked | a concrete decision cannot be made until this is settled |
| Cost of finding out late | later it means redoing work, not changing a plan |
| Cheapness of learning | a usable answer is close and cheap |

Prefer the unknown whose answer changes the most of what follows. Between two equal ones the cheaper goes first. A check that confirms something that would be done anyway is not run.

Inside one check run in this order, with a decision to go on or stop after each:

1. **Sanity**: the data path, the correctness of the measure, one tiny case.
2. **Baseline**: reproduce the strongest one.
3. **Main**: the approach on the main cases.
4. **Deciding**: the variants that tell the claim from its rivals.
5. **The rest**: robustness and extras.

```markdown
| Order | Check | Goal | Go on when / stop when | Cost | Risk |
|---|---|---|---|---|---|
```

Add the total cost, what data or people have to be prepared, and the biggest bottleneck.

## Step 8: show the plan and stop

Show: the checks that must run, the riskiest assumption, the first three checks in order, the total cost, what was cut and what stays unchecked.

**Stop: the user approves the plan.** Approval of the plan is not approval of a long or paid run. Each of those goes through `rnd-trial-run` first.

## Step 9: revise after each result

The plan is not a list to be executed in order. After every result:

1. Write the result to its evidence record at once and tell the user, whether or not the other checks are done. A partial finding counts.
2. Compare it with the threshold on the card.
3. Choose again:
   - promote a check whose risk the finding made more likely;
   - drop a check whose risk the finding removed;
   - stop a running check whose criteria the finding made void, and say so;
   - add a check for a new unknown.
4. Write in the plan what changed and why.
5. When the remaining checks cannot change the decision, stop checking and go to `rnd-weigh-evidence`.

A change that adds cost, a build or a paid run stops for the user again.

## Done

- [ ] Every claim that must hold has a check, or is named as unchecked with the reason
- [ ] Existing data was looked at before new data was planned
- [ ] The rival explanation is separated from the claim
- [ ] Simplicity is checked, or named as not in question
- [ ] The modern part is justified, or named as not claimed
- [ ] Must run is separated from nice to have
- [ ] Every card has thresholds written before the result and a meaning for failure
