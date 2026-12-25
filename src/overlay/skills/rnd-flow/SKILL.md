---
name: rnd-flow
description: "Router: reads the question and picks one of the eight R&D flows."
disable-model-invocation: true
---

# R&D router

1. When the topic already has records, follow `../rnd-status/SKILL.md` first and go on from there.
2. Pick one flow and say which and why in one line. When two fit, ask.
3. Read `../<name>/SKILL.md` and follow it.

| The user has | Flow |
|---|---|
| a topic, no solution | `flow-rnd-discover` |
| one idea | `flow-rnd-hypothesis` |
| a goal, no options | `flow-rnd-compare` |
| known options | `flow-rnd-select` |
| a job that something ready may do | `flow-rnd-scout` |
| another project to learn from | `flow-rnd-evolve` |
| something that works and has to work better | `flow-rnd-experiment` |
| a past decision in doubt | `flow-rnd-revisit` |
