# Options and hazards

Every item must end in something the user will decide, delegate, or explicitly defer. An item that feeds no decision is trivia: cut it.

## Ground first

- **Inside the project**: read the relevant area; do not map it from model knowledge alone.
- **Outside**: research with whatever web tools are reachable. When none are, model knowledge is allowed, but label each such item **Unverified: from model knowledge, not checked against current sources**.

While grounding, hunt hazards specifically: things that bite silently (wrong-by-default data, filters that pass bad rows, escaping that corrupts output), unwritten conventions the project enforces that no document states, and half-built or reverted prior attempts at the same job. The reason a prior attempt died is usually the landmine.

## A decision holds

- what it is, in the user's vocabulary; when a term of art is unavoidable, define it and name what knowing it unlocks the user to decide;
- why it matters for this topic: tie it to something the user said, not to the domain in general;
- the realistic options, 2 to 4, each with what it gives and its price: money, time, complexity, what it excludes later. List only options you would defend if the user picked them. An option you ruled out belongs in why-it-matters as one clause, never in the menu;
- the recommended default, stated plainly, after the options.

Two options are different only when choosing one changes what is built, what it costs or what it can do. Different names for one way are one option.

## A hazard

A hazard is not a vote: it gets no options and no default. It states what it changes about the task. When it forces a choice among viable ways around it, that choice is its own decision and the hazard is its why-it-matters.

## Order

Order items by how much the user's answer would change the result: the ones that change the architecture first, hazards and reversible choices last. The highest-stakes item goes first, not longer. Do not pad: a topic with three real decisions gets three.

## Unselected items

An item the user chose not to walk through takes the recommended default and is recorded as an explicit assumption, not as a decision.
