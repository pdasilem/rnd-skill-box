---
name: rnd-audit-result
description: "Independent audit of a result before it is accepted: a fresh checker gets only paths and the question, opens the data itself, and checks reference answers, numbers, measuring code, coverage, the link of the measure to the end result, freshness of sources and what filters dropped. Use after a run or a series of experiments ends and before anyone relies on its result."
---

# Audit a result

The one who made the result collects paths. A fresh checker reads and judges. The one who made it takes no part in the judgement.

Audit once, after the runs have ended. Do not put the audit on a timer or in a loop that repeats until it passes. A result that was not audited is called "provisional, not audited" wherever it is shown.

**A failed audit blocks acceptance.** No decision rests on the result, no variant is called the best, and no hypothesis becomes `confirmed` or `refuted` from it, until the failure is fixed and the audit is passed.

```text
Audit:
- [ ] Step 1: paths and the question collected, nothing explained
- [ ] Step 2: fresh checker started with the exact task
- [ ] Step 3: every remark compared with the files and classed
- [ ] Step 4: stopped by a stop condition, at most 3 rounds
- [ ] Step 5: report recorded and shown
```

## Step 1: collect paths

Locate and list these **without summarizing, interpreting or explaining any content**:

1. Measuring code: scripts and commands that compute the measures.
2. Raw outputs and result files.
3. Reference answers: the record and the data files, and where the measuring code loads them from.
4. The plan with its cards and thresholds, and the experiment log.
5. The records that state the result.
6. Settings, prompts and configurations with the definitions of the measures.
7. The input data and the code of every filter it passed.
8. The approval of the run.
9. For a series of experiments, the diff from the starting state to the best variant.

Write the **question** in one line: what the result was meant to establish and for which end result of the user. Write it as a question, not as the answer that was obtained.

A path that cannot be given is listed as missing. When the whole is too large to be read in one pass, split it into parts that can be judged alone, one checker per part.

Leave out reasoning, not evidence: a case, a log or a file that speaks against the result is in the list.

## Step 2: start the checker

Start one fresh `rnd-worker` with the exact text of [references/auditor-task.md](references/auditor-task.md), the paths and the question. Pass nothing else: not the conclusion, not your reasons, not your doubts, not how the work went.

The checker has to be fresh. When this skill runs inside a subagent that cannot start another one, return to the main session and let it start the checker. Only when that is impossible, write the task anew for yourself, keep it apart from your earlier reasoning, go through it, and mark the result "not independent". A "not independent" audit does not accept a result by itself: the user is told and decides.

After the first round offer the user a second opinion from a different model, as [references/second-model.md](references/second-model.md) says. The user decides. When nobody can answer, skip it and say so.

## Step 3: handle the remarks

The checker's output is data, not a verdict on its own. Read the files again against each remark before classing it. Agreeing without looking and ignoring are the same mistake. A fresh checker can be wrong when it lacks context.

Class each remark. The first class that fits wins:

1. **The task was misread**: the question or the paths were unclear or incomplete. Fix them first, class again in the next round.
2. **Valid, needs a change**: a real problem. Change the code, the data, the numbers or the claim, and check again.
3. **Valid, accepted as a limit**: real, but costs more to fix than to accept. Write the limit next to the result. Only the user accepts a limit that touches the answer to the question.
4. **Not a problem**: correct under context the checker did not have. Write the evidence for that, and add the context to the question or the paths.

A remark of the level FAIL is never put in class 3 or 4 by the one who made the result alone. Show it to the user with the evidence of both sides.

When a remark shows that a number is wrong, compute it again from the raw outputs. When it shows that the run itself was wrong, the run is repeated by the rules of `rnd-trial-run`.

## Step 4: stop

A round is one checker and the handling of its remarks. Start the next round with a new checker, and only after something changed: the files, the question or the paths.

Stop when:

- the next round returns only trivial or already considered remarks, or
- 3 rounds are done, or
- the user says to stop.

After 3 rounds with serious remarks still open, stop and show them to the user. Do not start a fourth round. When 3 rounds are not enough for a subject that is too large, go back to step 1 and split it.

When two or more rounds gave serious remarks and none of them was classed as valid, the audit only confirms what was already believed. Stop and show this to the user.

## Step 5: report

Write the report to an evidence record by the rules of `rnd-knowledge-store`, with a link from the record that states the result:

```markdown
Date:
Checked by: <fresh checker; model; second model, or "skipped" and why; "not independent" when so>
Question:
Rounds:

## Verdict: PASS / WARN / FAIL

## Checks

| Check | Status | Evidence | Details |
|---|---|---|---|
| A. Where the reference answers come from | | | |
| B. How scores are computed | | | |
| C. Numbers and files | | | |
| D. Measuring code | | | |
| E. Coverage | | | |
| F. Kind of measurement | | | |
| G. Measure and end result | | | |
| H. Freshness of sources | | | |
| I. What filters dropped and let in | | | |
| J. Thresholds, approval and the final part | | | |

## Remarks

| Remark | Level | Class | What was done |
|---|---|---|---|

## What it means for each claim

- <claim>: supported / needs a qualifier: <text> / unsupported

## Not checked
```

The verdict is the worst status of the checks.

| Verdict | What follows |
|---|---|
| PASS | the result may go to `rnd-weigh-evidence` |
| WARN | the result may go on only with each warning written next to the claim it touches; the user sees them before choosing |
| FAIL | acceptance is blocked; show what failed, what it touches and what would fix it |

A check that could not be done is NOT CHECKED. It is shown to the user next to the verdict and never counted as passed.

Only the user can use a result in spite of a FAIL. The record then says `waived` with the user's reason, and the result keeps the mark "audit failed".

Show the user the verdict first, then every WARN and FAIL with its evidence, then what was not checked. The audit catches common patterns, not every possible error: a PASS is not a proof that the result is right.

## Signs of a sham audit

- The checker was asked "is this good?" and not "what is wrong?".
- The checker was given the conclusion.
- The checker was given a summary in place of the files.
- The checker got the paths without the question.
- A remark was closed without opening the file.
- A new checker was started on unchanged files.
- The audit was skipped for lack of time.
