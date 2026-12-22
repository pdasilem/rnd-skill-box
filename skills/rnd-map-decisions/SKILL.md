---
name: rnd-map-decisions
description: Break a topic too big for one decision into a shared map of linked decisions, each with its options and their price, and resolve them one at a time with the user until the way to the destination is clear.
disable-model-invocation: true
---

# Map decisions

A loose idea has arrived, too big for one decision, and wrapped in fog: the way from here to the **destination** isn't visible yet. This skill finds that way, it does not charge at the destination. It charts the way as a **shared map** in the research records, then works its **decisions** (questions whose resolution is a choice, not slices of a build to execute) one at a time until the route is clear.

The destination varies per effort, and naming it is the first act of charting: it shapes every decision. It might be a scheme to hand over, a choice to lock before planning starts, or a change made in place. The map is domain-agnostic: engineering work, a process, a product, whatever fits the shape.

## Plan, don't do

Each item resolves a decision, and the map is done when the way is clear, with nothing left to decide before someone goes and does the thing. The pull to just do the work is usually the signal you've reached the edge of the map and it's time to stop. Produce decisions, not deliverables.

## Refer by name

Every map and decision has a **name**: its title. In everything the user reads, refer to it by that name, never by a bare id, number, or slug. The link rides inside the name, never stands in for it.

## The map

The map is one record, `<topic>-map`, kept by the rules of `rnd-knowledge-store`. Each decision is a record of its own, `<topic>-d<N>-<slug>`, linked from the map.

The map is an **index**, not a store. A decision lives in exactly one place, its record, so the map never restates it, only gists it and links.

### The map body

The whole map at low resolution, loaded once per session.

```markdown
## Destination

<what reaching the end of this map looks like: the scheme, decision, or change this effort is finding its way to. One or two lines; every session orients to it before choosing a decision.>

## Notes

<domain; standing preferences of the user for this effort; the spending limit and what is spent>

## Decisions so far

- [<decision title>](link): <one-line gist of the answer>, decided by the user on <date>

## Open decisions

- [<decision title>](link): waits for <titles, or nothing>

## Work a decision waits for

- <research, trial or task>: <the fact to find or the thing to do>, for [<decision title>](link)

## Settled by the facts

- <question>: <answer found>, <source>

## Not yet specified

<see "Fog of war": in-scope fog you can't phrase as a decision yet; graduates as the frontier advances>

## Out of scope

<see "Out of scope": work ruled beyond the destination; never graduates>
```

### A decision

Its record starts as `proposed` and holds the question and its options. The form of an option and of a hazard is in [OPTIONS.md](OPTIONS.md).

```markdown
## Question

<the choice this record resolves, in the user's words>

## Why it matters here

<what it changes about this topic; hazards that constrain it>

## Options

| Option | What it gives | Its price | Excludes or requires |
|---|---|---|---|

## Waits for

<links to the decisions and work it depends on, or nothing>
```

A decision is **unblocked** when everything it waits for is closed. The **frontier** is the open, unblocked decisions, the edge of the known.

## Kinds of work

Every item is either worked **with the user**, who speaks for themselves, or driven by the agent alone. An item worked with the user only resolves through that live exchange; the agent never stands in for the user's side of it.

- **Decision** (with the user): the default case. `rnd-interview` for the conversation, `rnd-agree-terms` when words are unclear.
- **Research** (agent alone): a fact a decision waits on. Resolved by a fresh `rnd-worker` with `rnd-search-sources`. It always blocks a decision where the findings are discussed.
- **Trial** (with the user): `rnd-trial-run`, when "how should it look" or "how does it behave" is the key question.
- **Check** (agent, after the user agreed to its cost): `rnd-plan-checks` and the check itself, when a decision hangs on an unproven claim.
- **Task** (either): manual work that must happen before a decision can be made: getting access, moving data so its shape can be seen. It earns its place by unblocking a decision, not by delivering the destination. The agent does it alone where it can; otherwise it hands the user a precise checklist. The answer records what was done and any resulting facts.

## Fog of war

The map is deliberately incomplete: don't chart what you can't yet see. Beyond the live decisions lies the **fog of war**: the dim view of decisions you can tell are coming but can't yet pin down, because they hang on questions still open. Resolving a decision clears the fog ahead of it, graduating whatever is now specifiable into fresh decisions, until the way to the destination is clear and none remain.

**Fog or decision?** The test is whether you can state the question precisely now, not whether you can answer it now.

- **A decision when** the question is already sharp, even if it's blocked and you can't act on it yet.
- **Not yet specified when** you can't yet phrase it that sharply. Don't pre-slice the fog: one patch may graduate into several decisions, or none.

**Not yet specified** excludes what's already decided, what's already open, and what's out of scope.

## Out of scope

The destination fixes the scope, so work beyond it is **out of scope**: it isn't fog. It gets one line in its own section: the gist plus why it's out of scope. It returns only if the destination is redrawn.

When an open decision turns out to sit past the destination, close it and leave its line in **Out of scope**, not in **Decisions so far**.

## Chart the map

1. **Name the destination.** Take it from the frame and the developed idea when they exist; otherwise `rnd-interview` and `rnd-agree-terms` pin it down. The destination fixes the scope, so it's settled first.
2. **Map the frontier, breadth-first.** Fan out across the whole space rather than deep on any one thread, surfacing the open decisions and the first steps takeable now. Look for the **axes** along which real solutions of this topic differ; each axis on which they differ is a decision. **If this surfaces no fog and no linked decisions**, you don't need a map: say so and stop.
3. **Close what the facts already answer.** Before an item goes on the map, check whether the project or the records already answer it. If so, it goes to **Settled by the facts** with its source, and is shown, never silently resolved.
4. **Write the options** of every decision you can specify now, as [OPTIONS.md](OPTIONS.md) says, then wire what waits for what in a second pass.
5. **Show the map and stop.** The user sees every decision with its options, the order, the work each waits for with its cost, and the fog. Independent questions about the map itself go in one batch. Nothing is researched, built or measured before the user approved the map.
6. After the approval, run the research items, each in a fresh `rnd-worker`, in parallel, within the approved cost.

## Work through the map

1. Load the **map**: the low-res view, not every record. Read the user's marks from it.
2. Choose the decision. If the user named one, use it. Otherwise take the first of the frontier in order; if none remain, ask the user how to turn **Not yet specified** into decisions: the map isn't done until it's empty.
3. Resolve it with the user, one decision at a time. Show the options with their price first, then your recommendation. Read related records on demand.
4. Apply [SETTLED.md](SETTLED.md): only what the user chose with the price in view is settled. Record it with `rnd-record-decision` and move its line to **Decisions so far** before anything else.
5. Add newly surfaced decisions; graduate any fog the answer has made specifiable, clearing each graduated patch from **Not yet specified**. If the answer puts another item beyond the destination, rule it out of scope. If it invalidates other parts of the map, name them to the user and update them.
6. Stop, or go on to the next decision when the user says so. A new session continues from the map.

When a decision hangs on an uncertain claim, offer `flow-rnd-hypothesis`; when its options are undeveloped, `flow-rnd-compare`; when something ready may exist, `flow-rnd-scout`; when the options are ready and only the choice is hard, `flow-rnd-select`. The result comes back to the decision by its link.

## A correction

When the user corrects a decision, an option or the destination: say what the correction changes, list the decisions and work that rested on it, mark them open again, leave the rest as it is, and stop. Do not start on another variant.

## Done

No open decision and no fog remain, every decision names who made it and what it was chosen over, and the map is ready for `rnd-check-whole`.
