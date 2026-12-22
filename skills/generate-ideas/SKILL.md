---
name: generate-ideas
description: "Generate a wide pool of grounded ideas through six lenses, then cut it with a fresh critic."
disable-model-invocation: true
---

# Generate ideas

Input: a confirmed frame. Storage rules: `../knowledge-store/SKILL.md`. Volume and subagents: the Ideas row of `../rnd-flow/RUN-RULES.md`.

## Ground

Write a digest of at most one page: what exists today with `path:line`, what was tried and refuted, what the outside world does now. The outside part comes from a live search, not from memory. Every author gets the same digest.

## Axes

Split the subject into three to five parts that do not overlap, named in its own words. Parts may be stages, people or time, not only components. Skip this for a subject too small to split.

## Lenses

A lens is a starting point, not a fence. Each covers several axes.

1. **Pain**: what is slow, broken or annoying, and for whom.
2. **Inversion**: do the opposite, remove the step, or make it happen by itself.
3. **Assumption**: what is treated as given but is a choice; the question one level up.
4. **Leverage**: what makes many later moves cheaper.
5. **Analogy**: how a distant field solves the same shape of problem. Go past the first analogy.
6. **Extremes**: zero budget or ten times more, one user or a million, no network, instant answers.

The first few ideas of a lens are the obvious ones: keep them only when they still stand after the others exist. An idea that would fit any project is sharpened with the digest or dropped.

Each idea has a title, two or three sentences on how it works, its axis, what it changes for the user, and a **basis**:

- `direct`: a line of this project, read in this run;
- `external`: a named example with its source;
- `reasoned`: the argument written out.

No basis, no idea. The user's own ideas enter the pool on equal terms.

## Join

Merge duplicates. Look for pairs from different lenses that are stronger together and add the combination as its own idea. Fill an axis that has no idea with one more pass.

## Cut

A fresh `rnd-worker` that has not seen how the ideas arose gets the frame, the digest and the list, and returns one line per idea: sound, weak or refuted, and why; it checks that each basis is real and supports the idea. In Quick depth the main session does it as a separate pass. Then reject what is vague, breaks a hard constraint, repeats a stronger idea, or leaves the subject. A bold idea is not rejected for its cost alone: mark the cost.

Keep five to seven, or the number the user asked for. When fewer hold, say so instead of lowering the bar. Every rejected idea keeps its one-line reason.

Done when every survivor has a verified basis, every axis has a survivor or a stated gap, and the ideas record is written.

Another round, on one axis or lens, adds to the same record and keeps the marks already there.
