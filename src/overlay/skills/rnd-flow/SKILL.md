---
name: rnd-flow
description: "Router for the R&D flows: reads the question, picks one flow, agrees the depth and runs it."
disable-model-invocation: true
---

# R&D router

1. Read the question. Pick exactly one flow below and say which and why in one line. When two fit, ask.
2. Agree the depth as [RUN-RULES.md](RUN-RULES.md) says.
3. Run the flow by reading `../<name>/SKILL.md`.

| The user has | Flow | Ends with |
|---|---|---|
| a topic and no ideas yet, or only the obvious ones | `flow-rnd-discover` | a ranked list of ideas |
| an idea, or a question with an uncertain answer | `flow-rnd-hypothesis` | an evidence-backed decision |
| a clear goal and no developed solution | `flow-rnd-compare` | one approach, chosen from competing ones |
| a job that something existing may already do | `flow-rnd-scout` | adopt, adapt, combine, build, defer or nothing |
| someone else's project or article to learn from | `flow-rnd-evolve` | what to take, adapt or reject |
| a list of known options and no choice | `flow-rnd-select` | the chosen option |
| something that works and a number to improve | `flow-rnd-experiment` | the best measured variant |
| past decisions that may be outdated | `flow-rnd-revisit` | each one refreshed, downgraded, waived or reopened |

## Chains

One flow ends at its record; the next starts from it and only when the user says so.

- A new direction: `flow-rnd-discover`, then `flow-rnd-hypothesis` on the chosen ideas.
- A technology: `flow-rnd-scout`, then `flow-rnd-select` when several finalists remain, then `flow-rnd-experiment` to tune the chosen one.
- A strong competitor: `flow-rnd-evolve`, then `flow-rnd-hypothesis` on what is worth taking.

Not for this pack: a failure with an unknown cause is `diagnosing-bugs`, and building the chosen option is `to-spec`, both from `sdlcsb`.
