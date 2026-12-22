---
name: flow-rnd-scout
description: "Flow that searches for existing solutions, technologies and papers and weighs them against building your own."
disable-model-invocation: true
---

# Flow: scout

Purpose: find out what already exists before inventing it.

Use when a library, tool, service, model or published method may already do the job. A finished list of options is `flow-rnd-select`.

Run rules, depth and budget: `../rnd-flow/RUN-RULES.md`.

## Steps

1. `knowledge-store`, Recall first.
2. `frame-problem`. Gate 1: the job and the hard constraints, in words that name no product.
3. **Inside first.** Look for the capability in the project's own code, the dependencies it already has, and its language, framework and platform.
4. **Outside.** Search live, never from memory, with at least three wordings: the job, the mechanism, and the name a specialist would use. Classes to cover where they make sense: standard or platform feature, library, whole application, service, model, published method. A worker returns a table: candidate, version, date, source, what it does, first reason against. For a paper read [PAPERS.md](PAPERS.md).
5. **Hard constraints.** Mark each candidate pass, fail or unknown with its source. Unknown is not pass.
6. **Finalists.** Usually two or three, beside two baselines: build it ourselves, and do nothing. For each record the exact version and its date, last release, maintenance, licence, what must be written around it, how to leave it, and the strongest reason against it. Stars and downloads find candidates; they do not choose one. Write the survey record now, with every candidate found.
7. When one unknown decides the outcome, offer the smallest trial that settles it, through `gather-evidence`. Installing or running outside code needs approval, and runs isolated from project files and secrets.
8. `decide-on-evidence`. Gate 2: adopt, adapt, combine, build, defer or do nothing.

## Done

The survey record lists every candidate with version, date, source and the reason it stayed or fell, and the decision record links to it.
