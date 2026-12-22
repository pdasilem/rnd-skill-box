---
name: rnd-generate-ideas
description: "Generate and evaluate grounded ideas. Use when the user wants ideas, improvements, or surprising directions before choosing one to develop. Not for refining an idea they already have (rnd-develop-idea) or judging one already on the table (rnd-judge-proposal)."
argument-hint: "[feature, focus area, or constraint] [output:html] | [mode:return-to-caller <subject> for orchestrators]"

---

# Generate and Evaluate Ideas

`rnd-generate-ideas` runs before `rnd-develop-idea`. This skill answers "which ideas are worth exploring?" `rnd-develop-idea` then answers what one chosen idea should mean. How it gets built is decided outside this pack.

**Done:** a ranked ideation artifact is written to the record place when that place is present, else to a private temp path. Every idea generated has been critiqued, and the survivors are explained. The user is left holding the next-steps menu. No requirements, plans, or code.

**`mode:return-to-caller`** (a leading token a calling skill sets): strip it and read `references/return-to-caller.md` first; it replaces every question and the next-steps menu.

## Boundaries

1. **Ground before ideating.** No advice detached from the subject's own context.
2. **Generate many, critique all, explain survivors only.** Generate the full candidate list before critiquing any of it. Rejection is explicit and carries a reason; this is not optimistic ranking.
3. **Send the user to brainstorming for action.** Never skip from ideation output to planning.
4. **Never dispatch on an unidentified subject.** Ask instead, through the host's blocking question tool already in the current tool list (match by capability, not by a host-specific name). Presence in the current tool list is proof the tool exists; never call a user-facing question tool to discover whether it exists. If a matching tool is listed but unloaded, use the host's tool-discovery primitive to load that capability — do not search for another host's tool name. Where no such tool is in the list, or a real question call errors, offer numbered options on the user-visible surface. Never skip a question silently. Keep "Surprise me" a real option, alongside a Cancel that exits cleanly. Do not ask about solution direction, constraints, audience, tone, or success criteria; `rnd-develop-idea` asks those. If it takes more than 3 questions, ideation is the wrong workflow.
5. **Never print the internal taxonomy label.** The labels `repo-grounded`, `elsewhere-software`, and `elsewhere-non-software` only decide which agents to dispatch. Describe the mode to the user in the topic's own words.
6. **Warn and proceed when grounding fails.**
7. **Show the user the cost line before dispatching.**

The **focus hint** is any optional context this run was invoked with, from the user or from a calling skill. The rest of this skill calls it `{focus_hint}`.


## Artifact Root

The artifact goes to the record place, and learnings are read from `<records>/`. `<records>` is the vault folder `docs/rnd`, read with the Atlas tools, or `docs/rnd` of the project. Resolve the record place only when you are about to compose or read a path in it, and never before the mode is classified — an elsewhere or no-repo run writes to a temp directory and may never need it. Pass a subagent the resolved path, not this rule.

The artifact is a record of `rnd-knowledge-store`. Its place:

- **With an Atlas vault** named in the project's agent file (`CLAUDE.md` or `AGENTS.md`): a note in the vault folder `docs/rnd/<topic>`.
- **Otherwise:** a Markdown file in `docs/rnd/<topic>/` of the project.

`<topic>` is a short kebab-case slug. The title is `<topic>-ideas` and the tag is `rnd/ideas`. The place is present when the vault is named or the run is inside a project; create the folder if absent. Where a step asks for the path of a record that is a note, give the note's title and its path in the vault.

## Phase 0: Resume and Scope

Both reads this phase names are required, even when the subject, mode, and format look clear. Those two references define the resume check, the format decision, and the scope classification. Nothing here is resolved before reading them.

**Output mode is exclusive.** A run resolves to HTML (`.html`) or markdown (`.md`), never both. Precedence runs from a request in this prompt, through a stated user preference, down to the `md` default; a headless run resolves the format the same way, with no pipeline override. The record is always the Markdown file; an HTML run renders the same content as a copy beside it.

Read `references/output-mode.md` whenever a format is resolved. The read is required. It defines each step of the decision, and the 30-day recent-work check that decides whether this run updates an existing doc instead of writing a new one.

**Non-software routing.** A topic that is not about software runs elsewhere-mode grounding rather than the repo scan. It then follows `references/universal-ideation.md` in place of Phase 2's frames and the Phase 5 menu. The deliverable is still written automatically.

**The Phase 0 checks.** `references/scope-gates.md` defines every Phase 0 check, plus what changes in surprise-me and tactical runs. Ask when the subject is not identifiable. `go deep` beats a tactical signal.

## Phase 1: Mode-Aware Grounding

Read `references/grounding.md` before dispatching any grounding agent. The read is required. That reference defines every dispatch in this phase, including the routing test that runs *before* either dispatch block. Grounding runs in parallel, in the **foreground**.

A generic subagent is one whose whole brief is the prompt you send it. When the host's subagent tool makes you name an agent, use only a name you have seen the host list, and list its agents before the first dispatch if you have not. Pick the plain one that adds no role of its own, which still counts as a generic subagent. Never pick a specialist, such as a reviewer or worker agent, whose own role prompt, output format, or tool limits would replace or narrow your prompt.

Scratch lives beneath the effective user's private scratch root: `/tmp/rndsb-<uid>` when that is usable, else the validated `$TMPDIR` fallback, and never `.context/`. Generate one 8-hex `<run-id>` and reuse it for the cache and for every checkpoint.

## Phase 1.5: Topic-Surface Decomposition

Before frames are dispatched, decompose the topic into 3-5 orthogonal **axes** — what aspects of the subject to think about. Read `references/decomposition.md`. Only surprise-me mode and greenfield runs skip this phase. That file's own criteria decide whether a subject is too small to split, so make that judgment after the read. Append the axis list, or the skip reason, to the grounding summary under `Topic axes`.

## Phase 2: Divergent Ideation

Read `references/divergent-ideation.md` before generating or dispatching. The fleet, the frames, and the generation rules live there. When its merge, synthesis, and axis-coverage steps are complete, continue with `references/post-ideation-workflow.md`, which it names as the next required read.
