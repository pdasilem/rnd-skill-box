---
name: flow-rnd-discover
description: "Flow from a topic to a developed idea, or to an approved scheme when the topic is large."
disable-model-invocation: true
---

# Flow: discover

Use when there is a topic: no ideas yet, only the obvious ones, or a large thing that has to be thought through as a whole. One idea that needs proof is `flow-rnd-hypothesis`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. `rnd-knowledge-store`, search. Earlier ideas, refuted hypotheses and decisions of the topic go into the digest.
2. `rnd-frame-problem`. Keep it open: name the area, what the user wants in the end and the hard constraints, not the kind of solution. **Stop: the frame.**
3. `rnd-search-sources`: what the project, the notes and the outside world already know about the topic. The findings go into the records before ideas are generated.
4. `rnd-generate-ideas` with `mode:return-to-caller`, the frame as its subject and the findings of step 3 as input: ideas, then critique of every idea.
5. Show the survivors best first, one line each: the idea, what it changes, its basis, its cost, its weak point. Below them: the boldest rejected idea with the reason, and what stayed unexplored. Open any idea in full when asked. **Stop: the user marks each idea pursue, keep or drop, or asks for another round on one side of the topic.** Write the marks into the ideas record at once.
6. `rnd-develop-idea` with `mode:return-to-caller` for each idea to pursue, one at a time: the dialogue, the approaches, the synthesis. A small idea may come back as a paragraph without a record: write it as the record `<topic>-idea-<slug>`. **Stop: the user confirms the developed idea.**
7. Look at what the developed idea leaves open.
   - Nothing, or one decision: resolve it with the user, record it with `rnd-record-decision`, and the flow is done.
   - Several linked decisions: say so and go on. The user may also stop here.
8. `rnd-map-decisions`: the destination taken from the frame of step 2, not narrowed to the developed idea; areas that were set aside while developing it enter as open decisions; the open decisions with 2 to 4 options and their price, what waits for what. **Stop: the map.** Research that decisions wait for starts only after it is approved.
9. Go through the decisions one by one in the order of the map. Each: options with their price, recommendation, **stop: the user's choice**, then `rnd-record-decision` and the map updated. A decision that hangs on an unproven claim, on missing options or on something ready goes through the flow that fits, with the user's yes, and returns with a link.
10. When no open decision and no fog remain: `rnd-check-whole`. Decisions that do not fit together return to step 9 as open.
11. Show the whole scheme in chat: what it is, how one real example goes through it, each decision with its reason, what was checked, what stays unclear, what is expected to change. **Stop: the scheme.** A correction changes the decisions it touches and what rests on them; then the whole scheme is shown again.

## Done

- A simple topic: the developed idea is confirmed and recorded.
- A large topic: `<topic>-scheme` is approved by the user, and every decision in it has its own record with who made it.
