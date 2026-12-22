# rnd-skill-box

R&D skills for coding agents (plugin `rndsb`): from a topic or a question to a checked decision, which may be to change nothing. The pack works on its own. It decides and proves; building the chosen thing starts from its record, in whatever process you use.

## Flows

Start with `/rndsb:rnd-flow`, or start a flow directly.

| You have | Flow | You get |
|---|---|---|
| a topic, small or large | `flow-rnd-discover` | a developed idea, or an approved scheme for a large topic |
| one idea or question | `flow-rnd-hypothesis` | confirmed, refuted or undecided |
| a goal and no solution | `flow-rnd-compare` | one developed solution, or undecided |
| a job someone may have solved | `flow-rnd-scout` | adopt, adapt, combine, build, defer or nothing |
| another project, product or paper | `flow-rnd-evolve` | take, adapt, already have or reject, per finding |
| known options | `flow-rnd-select` | the choice, or an honest tie |
| something that works, and it is unknown which change helps | `flow-rnd-experiment` | the best measured variant, or proof of no gain |
| a decision that is due, doubted or touched by a change | `flow-rnd-revisit` | each decision confirmed, refreshed, downgraded, accepted with risk or reopened |

## Skills

| Skill | Does |
|---|---|
| `rnd-flow` | picks the flow and holds the run rules |
| `rnd-interview` | questions a plan or decision until nothing is assumed silently |
| `rnd-clarify-goal` | finds out what is really wanted |
| `rnd-agree-terms` | agrees the words and keeps the glossary |
| `rnd-frame-problem` | states the problem, constraints and acceptance |
| `rnd-generate-ideas` | generates grounded ideas and criticises every one |
| `rnd-develop-idea` | develops one idea in a dialogue |
| `rnd-map-decisions` | breaks a large topic into linked decisions with options and their price |
| `rnd-propose-hypotheses` | turns an idea into a claim that can fail |
| `rnd-check-logic` | disproves by reasoning before anything is spent |
| `rnd-search-sources` | finds facts with a primary source per claim |
| `rnd-find-existing` | compares ready solutions with building |
| `rnd-judge-proposal` | gives an independent verdict on a proposal |
| `rnd-study-project` | reads the mechanisms of another project |
| `rnd-read-paper` | reads a paper and asks whether it holds here |
| `rnd-develop-rivals` | has independent authors develop competing solutions |
| `rnd-compare-options` | compares known options by fixed criteria |
| `rnd-plan-checks` | orders the checks, the deciding one first |
| `rnd-reference-answers` | builds confirmed right answers |
| `rnd-trial-run` | shows a few real results before a long or paid run |
| `rnd-run-experiments` | runs the measured loop with a log |
| `rnd-audit-result` | audits a result before it is accepted |
| `rnd-weigh-evidence` | says what the evidence allows to conclude |
| `rnd-check-whole` | checks all decisions together |
| `rnd-record-decision` | records a decision and later whether it worked |
| `rnd-knowledge-store` | rules of the records |
| `rnd-resume-research` | saves and restores the state of a research |

Agents: `rnd-worker` checks and runs approved trials, `rnd-author` develops ideas and competing solutions.

Records are notes in the folder `docs/rnd` of an Atlas vault when the project names one, and Markdown files in `docs/rnd` of the project otherwise.

## Build

Edit `src/`, then run `npm run build`, `npm test` and `npm run check`. Updating the sources is described in [UPDATING.md](UPDATING.md).

## License

MIT, see [LICENSE](LICENSE). Sources and their licenses are in [NOTICE](NOTICE).
