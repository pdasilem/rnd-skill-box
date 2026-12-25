# rnd-skill-box

R&D skills for coding agents (plugin `rndsb`): from a topic or a question to a checked decision, which may be to change nothing. The method is one cycle, the First Principles Framework (FPF): frame, hypotheses, the user's own ideas, logic, evidence, trust, decision. The user decides.

## Flows

Start with `/rndsb:rnd-flow`, or start a flow directly. Every flow is an entry into the same cycle.

| You have | Flow | You get |
|---|---|---|
| a topic, no solution | `flow-rnd-discover` | a decision, or a scheme of several |
| one idea | `flow-rnd-hypothesis` | confirmed, refuted or refine |
| a goal, no options | `flow-rnd-compare` | the chosen option |
| known options | `flow-rnd-select` | the chosen option, or an honest tie |
| a job that something ready may do | `flow-rnd-scout` | take, adapt, build or nothing |
| another project to learn from | `flow-rnd-evolve` | take, rework, already have or refuse, per technique |
| something that works and has to work better | `flow-rnd-experiment` | the best measured version, or no gain |
| a past decision in doubt | `flow-rnd-revisit` | confirmed, refreshed, downgraded or risk accepted |

## Skills

| Skill | Does | Text |
|---|---|---|
| `rnd-flow` | picks the flow | Claude |
| `rnd-propose-hypotheses` | the cycle | author, changed; `RULES.md`, `STORAGE.md`, `MEASURING.md` by Claude |
| `rnd-status` | where the topic stands | author, changed |
| `rnd-query` | finds what is known | author, changed |
| `rnd-decay` | finds evidence out of date | author, changed |
| `rnd-actualize` | compares the records with changes in the code | author, changed |
| `rnd-reset` | sets a topic aside, deletes nothing | author, changed |

The eight flows are written by Claude. Agent: `rnd-fpf-agent`, author, changed.

Records are notes in the folder `docs/rnd` of an Atlas vault when the project names one, and Markdown files in `docs/rnd` of the project otherwise.

## Build

Edit `src/`, then run `npm run build`, `npm test` and `npm run check`. Updating the sources is described in [UPDATING.md](UPDATING.md).

## License

GPL-3.0, see [LICENSE](LICENSE). The source and its author are in [NOTICE](NOTICE).
