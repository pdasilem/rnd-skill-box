# rnd-skill-box

R&D skills for coding agents (plugin `rndsb`): from a question to an evidence-backed decision, which may be to change nothing. Building the chosen option is the job of [sdlc-skill-box](https://github.com/pdasilem/sdlc-skill-box), which this pack expects to be installed.

## Flows

Start with `/rndsb:rnd-flow`: it picks the flow and agrees the depth (quick, deep or unlimited) with an estimate of the spend.

| Flow | Use for |
|---|---|
| `flow-rnd-discover` | a topic without ideas, or with only the obvious ones |
| `flow-rnd-hypothesis` | an idea or a question with an uncertain answer |
| `flow-rnd-compare` | a clear goal and no developed solution |
| `flow-rnd-scout` | a job that something existing may already do |
| `flow-rnd-evolve` | another project or article to learn from |
| `flow-rnd-select` | known options and no choice |
| `flow-rnd-experiment` | a measured number to improve |
| `flow-rnd-revisit` | expired or outdated evidence and decisions |

## Skills

| Skill | Does |
|---|---|
| `frame-problem` | bounds the problem: terms, constraints, scope, acceptance |
| `generate-ideas` | builds a wide pool of ideas through six lenses and cuts it with a fresh critic |
| `propose-hypotheses` | turns the pool into competing hypotheses with refutable claims |
| `check-logic` | drops hypotheses that fail before any evidence is paid for |
| `gather-evidence` | tests claims, cheapest refuting check first |
| `decide-on-evidence` | compares, recommends, records the user's choice |
| `knowledge-store` | the record format, scoring and expiry, in an Atlas vault or `docs/rnd` |

All skills are started by the user, so they take no context until called.

## Build

Edit `src/`, then run `npm run build`, `npm test` and `npm run check`. A `SKILL.md` is at most 6144 bytes. `RNDSB_SRC_FPF`, `RNDSB_SRC_CE`, `RNDSB_SRC_CITYPAUL` and `RNDSB_SRC_PAPERS` point the build at local clones of the sources.

## License

MIT, see [LICENSE](LICENSE). Sources of the method are in [NOTICE](NOTICE).
