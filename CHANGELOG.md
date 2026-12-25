# Changelog

## 2.0.0 - unreleased

- One base instead of ten sources: the FPF cycle of the plugin `fpf` 3.0.0 by NeoLab.
- All skills and agents of 0.2.0 are removed. The eight flows and `rnd-flow` keep their names and are written anew.
- New: `rnd-status`, `rnd-query`, `rnd-decay`, `rnd-actualize`, `rnd-reset`, the agent `rnd-fpf-agent`.
- Records are notes with a status. Nothing is deleted.
- The build report lists the agent and the tasks too, and names what Claude wrote.
- The license is GPL-3.0.

## 0.2.0 - unreleased

- The pack works without any other pack.
- `flow-rnd-discover` leads a large topic to an approved scheme through a decision map.
- `flow-rnd-hypothesis` checks one idea against other explanations, not against other solutions.
- Skills taken from their authors with a short list of edits: `rnd-interview`, `rnd-clarify-goal`, `rnd-agree-terms`, `rnd-generate-ideas`, `rnd-develop-idea`, `rnd-map-decisions`, `rnd-find-existing`, `rnd-judge-proposal`, `rnd-read-paper`, `rnd-develop-rivals`, `rnd-run-experiments`.
- New skills: `rnd-search-sources`, `rnd-study-project`, `rnd-compare-options`, `rnd-plan-checks`, `rnd-reference-answers`, `rnd-trial-run`, `rnd-audit-result`, `rnd-check-whole`, `rnd-resume-research`.
- Renamed: `frame-problem` to `rnd-frame-problem`, `propose-hypotheses` to `rnd-propose-hypotheses`, `check-logic` to `rnd-check-logic`, `gather-evidence` to `rnd-weigh-evidence`, `decide-on-evidence` to `rnd-record-decision`, `knowledge-store` to `rnd-knowledge-store`, `generate-ideas` to `rnd-generate-ideas`.
- A topic holds several live decisions. Evidence strength is stated in words. No long or paid run starts without an approved trial.
- A small question is answered by one short file, `rnd-flow/SMALL.md`. The selected data is compared with the words of the question before counting.
- The build report lists the differences between a shipped skill and its author's text. The size limit per skill is removed.

## 0.1.0 - unreleased

- Core of the method: `knowledge-store`, `frame-problem`, `generate-ideas`, `propose-hypotheses`, `check-logic`, `gather-evidence`, `decide-on-evidence`.
- Router `rnd-flow` with three depths.
- Flows `flow-rnd-discover`, `flow-rnd-hypothesis`, `flow-rnd-compare`, `flow-rnd-scout`, `flow-rnd-evolve`, `flow-rnd-select`, `flow-rnd-experiment`, `flow-rnd-revisit`.
- Agents `rnd-worker` and `rnd-author`.
