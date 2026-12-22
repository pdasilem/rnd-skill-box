---
name: flow-rnd-revisit
description: "Flow that returns to past decisions that are due, doubted or touched by a change and settles what to do with each."
disable-model-invocation: true
---

# Flow: revisit

Use when a date or an event has come, after a large change, or when a past decision is doubted. A new question is `flow-rnd-hypothesis`.

Run rules: `../rnd-flow/RUN-RULES.md`. Read them before the first step.

## Steps

1. Collect through `rnd-knowledge-store`, properties first and bodies only of the hits:
   - **due**: decisions whose event happened or whose date to look at the result has come, and records with a review condition that now holds;
   - **changed**: records whose carrier moved: the file, the version, the page or the data they rest on;
   - **doubted**: what the user named.
2. Follow the links from each hit to the decisions that rest on it. Age alone does not make a record false, and what could not be checked is not wrong.
3. For a decision that is due, look where its record says to look: did what was expected happen. Do it by part B of `rnd-record-decision` and write the answer there: worked, did not work, too early, or cannot be measured.
4. Show one table: decision, what changed or came due, what rests on it, the answer of step 3, the proposed action and its cost. **Stop: the user picks an action per row.**
   - **Confirm**: it still holds; write what was looked at and the next date or event.
   - **Refresh**: check again only what became stale, with `rnd-search-sources` or `rnd-plan-checks`.
   - **Downgrade**: the decision returns to proposed, a hypothesis under it to open, each with a date or an event to look again.
   - **Accept with risk**: it stays, with the user's reason and the next date or event.
   - **Reopen**: the old decision becomes the input of the flow that fits: `flow-rnd-hypothesis`, `flow-rnd-select`, `flow-rnd-compare` or `flow-rnd-scout`.
5. New evidence is recorded by the rules of `rnd-weigh-evidence` and linked to what it replaces. When it goes against the decision, show it with the options. **Stop: the new choice.** Then `rnd-record-decision`, which supersedes only the decision it names and reopens only what rested on it.

## Done

Every row has the action the user picked, recorded, with its next date or event, or not checked with the reason.
