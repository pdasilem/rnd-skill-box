---
name: gather-evidence
description: "Test the open claims of the candidates, cheapest refuting check first, and record evidence with context, carrier and expiry."
disable-model-invocation: true
---

# Gather evidence

The unit of work is a claim of a candidate: a hypothesis, a developed solution, a known option or a found product. Only hypotheses change status, from `L1` to `L2` or `invalid`. Storage rules and scoring: `../knowledge-store/SKILL.md`.

## Plan

A claim without a threshold gets one now, before any result. How many candidates are checked is the Hypotheses row of `../rnd-flow/RUN-RULES.md`; the strongest are those with the largest expected effect on the first target. List every open required claim of theirs with its check (on a refresh, the claims the caller names are open whatever the status of the hypothesis), and order the checks: first those that can refute the most for the least. The cost ladder is read, web, run, build, paid.

Show the plan with the number of subagents. **Gate: the user approves the budget** when the plan has a build or a paid check, or more than three subagents. Every paid request needs approval that names the service and the number of requests.

## Run

1. Give one candidate to one fresh `rnd-worker`: references to the frame and the record that holds the candidate, its open claims, the path of `knowledge-store`, and the task to refute the claims and write the evidence records. Independent candidates may run in parallel; when one result can settle another candidate, run that one first.
2. Prefer a check in this project over an outside source. Outside sources are primary: official documentation, source code, papers, release notes.
3. A measurement states its command, input, number of runs and spread, and changes one variable against the baseline. A difference within the spread is no result.
4. Stop working on a candidate at the first refuted required claim.
5. Stop the round when the remaining checks cannot change which candidate leads.

Compare each result with the threshold written before the check. Moving a threshold means a new claim, shown to the user.

## Record

One evidence record per check, including checks that refuted or settled nothing. Link it from the record that holds the claim, recompute the score, and set the status of a hypothesis.

Done when every required claim of every live candidate is supported, refuted, disputed, or listed as open with the reason it was not checked.
