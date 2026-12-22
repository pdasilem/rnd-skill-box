---
name: knowledge-store
description: "How R&D records are found, written, scored and dated, in an Atlas vault or in docs/rnd."
disable-model-invocation: true
---

# Knowledge store

The single contract for R&D records. Every other skill of this pack reads and writes through it.

## Where

- The project's agent file (CLAUDE.md or AGENTS.md) names an Atlas vault in its Agent skills block: records are notes in the vault folder `docs/rnd/<topic>`. Read [ATLAS.md](ATLAS.md) before the first call.
- Otherwise: Markdown files in `docs/rnd/<topic>/` with the same fields as frontmatter and relative links.

`<topic>` is a short kebab-case slug, one per problem.

## Recall first

Before new work, look for what is already known and reuse it:

1. Search titles and text for the problem's own words, then for its synonyms.
2. Open only the matching sections of the best few hits, never whole folders.
3. Report each reused record with its status and expiry. An `invalid` record counts as knowledge: a repeated idea needs a reason why the refutation no longer holds.

Done when the query words, the hits and the reused records are named, or "nothing found" is stated.

## Records

| Kind | Tag | Title | Body |
|---|---|---|---|
| Frame | `rnd/frame` | `<topic>-frame` | signal, terms, constraints, scope, acceptance |
| Hypothesis | `rnd/hypothesis` | `<topic>-h<N>-<slug>` | mechanism, claims table, dependencies, verdict |
| Evidence | `rnd/evidence` | `<topic>-e<N>-<slug>` | claim, method, result, `## Carrier`, context, date gathered |
| Ideas | `rnd/ideas` | `<topic>-ideas` | digest, axes, survivors with basis and the user's mark, rejected with reasons |
| Survey | `rnd/survey` | `<topic>-survey` | subject and version, table of candidates or mechanisms with sources and verdicts, `## Solutions` with each developed solution in full |
| Experiment log | `rnd/log` | `<topic>-log` | measure, noise, guards, stop rules, then one entry per experiment: change, result, kept or not, lesson |
| Decision | `rnd/decision` | `<topic>-decision` | choice, comparison, rejected options, `## Reopen when` |

Every record has `status`, and surveys, evidence and decisions have `due`, the date they expire. Records link to each other: evidence to the record that holds its claim, a hypothesis to its frame, a decision to its candidates, any other record to its frame. A later record of a kind that has no number, such as a frame or a decision, takes the suffix `-2`, `-3`, and the earlier one becomes `superseded`. Another round of the same flow continues its record instead.

## Status of a hypothesis

- `L0` conjecture: written down, unchecked.
- `L1` substantiated: consistent and within every constraint.
- `L2` corroborated: every required claim has live supporting evidence that met its threshold.
- `invalid`: a constraint is broken or a required claim is refuted. The record stays, with the reason.

All other records use `live`, `superseded` or `waived`; a decision starts as `proposed`.

## Reliability

Evidence is live while its status is `live` or `waived`, its `due` has not passed and its carrier has not changed. A waiver also records the current state of the carrier, and changes are counted from there. Only live evidence supports or refutes a claim.

Score each live record: context × age since it was gathered.

| Context | Score | | Age | Factor |
|---|---|---|---|---|
| this project: a run, a measurement, its code | 1.00 | | under 30 days | 1.00 |
| a similar project | 0.90 | | 30 to 90 days | 0.95 |
| elsewhere: docs, papers, outside benchmarks | 0.70 | | 91 to 180 days | 0.85 |
| | | | over 180 days | 0.70 |

- Claim: the strongest live evidence that supports it. No evidence is 0. Live evidence on both sides makes the claim `disputed`, and the hypothesis stays `L1` until a probe settles it.
- Hypothesis: the weakest required claim, capped by every hypothesis it depends on.

Show the arithmetic and name the weakest claim. The score ranks how well a hypothesis is supported, not how good the idea is.

## Expiry

Evidence and surveys expire 180 days after they were gathered, or sooner when the source moves faster (prices, model versions, service limits: 90 days). A decision expires with the earliest evidence it rests on, or 180 days after it was made when it rests on none; whenever that evidence is refreshed or waived, set the decision's `due` again. The carrier is what a later reader re-checks: `path@commit` for code, a URL and date for a source, a command for a measurement.
