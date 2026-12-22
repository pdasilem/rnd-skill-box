---
name: rnd-flow
description: "Router for the R&D flows: reads the question, picks one flow, agrees the depth and runs it."
disable-model-invocation: true
---

# R&D router

1. An unfinished research on this topic: continue it with `rnd-resume-research` instead of starting anew.
2. Read the question. When it is unclear what the user wants to end up with, run `rnd-clarify-goal` first.
3. One claim that is easy to undo and can be answered by reading or by one short free check: follow [SMALL.md](SMALL.md) and read nothing else of the pack.
4. Otherwise pick one flow below and say which and why in one line. When two fit, ask.
5. Run the flow by reading `../<name>/SKILL.md`, with the rules of [RUN-RULES.md](RUN-RULES.md).

| The user has | Flow | Ends with |
|---|---|---|
| a topic: no ideas yet, only the obvious ones, or a large thing to think through | `flow-rnd-discover` | a developed idea, or an approved scheme for a large topic |
| one idea, or a question with an uncertain answer | `flow-rnd-hypothesis` | confirmed, refuted or undecided |
| a clear goal and no developed solution | `flow-rnd-compare` | one developed solution, or undecided |
| a job that someone may have solved already | `flow-rnd-scout` | adopt, adapt, combine, build, defer or nothing |
| another project, product or paper to learn from | `flow-rnd-evolve` | take, adapt, already have or reject, per finding |
| known options and no choice | `flow-rnd-select` | the choice, or an honest tie |
| something that works, and it is unknown which change helps | `flow-rnd-experiment` | the best measured variant, or proof of no gain |
| a decision that is due, doubted or touched by a large change | `flow-rnd-revisit` | each decision confirmed, refreshed, downgraded, accepted with risk or reopened |

Every flow works on its own and may be started directly.

## Between flows

- A developed idea or a decision hangs on an unproven claim: `flow-rnd-hypothesis`, then back to the record that waits for it.
- A decision has no developed options: `flow-rnd-compare`. Something ready may exist: `flow-rnd-scout`. The options are ready: `flow-rnd-select`.
- A finding worth taking has an uncertain effect here: `flow-rnd-hypothesis`.
- A chosen variant can be tuned by measuring: `flow-rnd-experiment`.

## Outside the pack

- A failure or slowness whose cause a profile or a debugger can find: find the cause and fix it. `flow-rnd-experiment` is for the case when the cause is known or absent and it is unknown which change helps.
- Building the chosen thing starts from the record, in whatever process the user has.
