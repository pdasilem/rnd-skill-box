---
name: rnd-develop-idea
description: "Explore vague or ambitious ideas into a right-sized developed-idea record. Use when the user wants to brainstorm or scope what to build. Not for executing already-specified work. Use rnd-judge-proposal for a verdict on adopting a named external technology."
argument-hint: "[feature idea or problem to explore] [output:html]"
---

# Brainstorm a Feature or Improvement

Brainstorming answers **WHAT** to build through dialogue; **HOW** is decided afterwards, starting from the record this skill writes. This skill does not implement code.

**Outcome:** a result sized to the work that planning can build on without inventing product behavior, scope boundaries, or success criteria: a chat paragraph for Lightweight work, or a developed-idea record in the record place when a file is earned.

**Done, on the brainstorm path:** that artifact is written and passes the Ready for Planning Check — or no file was written because the dialogue produced no decision that a later reader (the planner, a reviewer, or a future reader) needs recorded under a stable ID and the user asked for none — and Phase 4's handoff has been presented.

**Lightweight work ends in chat.** Phase 0.3 classifies the tier from the request and bounded inline reads before anything is dispatched; when the tier is uncertain, take the heavier one. Lightweight work — small, well-bounded, low ambiguity — ends in a chat paragraph with no file, no grounding scout, no approach generation, and no claim verifier. A file is earned only by a decision that a later reader needs recorded under a stable ID, or by the user asking for one.

**Stop and route instead** in three cases, decided by `references/phase-0.md`, not from memory. Each ends the run its own way, so the done condition above does not apply: non-software work, where `references/universal-brainstorming.md` replaces Phases 0.2–4; a verdict question about a named external candidate, where you offer the `rnd-judge-proposal` handoff; and neither — quick help, a factual question, a single-step task — answered directly.

The feature description is what the invocation carries, whether the user wrote it or a calling skill passed it. If none came, ask the user what they want to explore and do not proceed until you have one.

**`mode:return-to-caller`** (a leading token a calling skill sets): strip it, run the dialogue unchanged, and replace Phase 4 with the structured return `references/handoff.md` defines: no menu, no invocation of another skill.


## Artifact Root

Resolve the record place the first time you compose or read a path in it, never earlier; a scratch-only or no-repo run that touches none skips this entirely.

The artifact is a record of `rnd-knowledge-store`. Its place:

- **With an Atlas vault** named in the project's agent file (`CLAUDE.md` or `AGENTS.md`): a note in the vault folder `docs/rnd/<topic>`.
- **Otherwise:** a Markdown file in `docs/rnd/<topic>/` of the project. Create the folder if absent.

`<topic>` is a short kebab-case slug of the research topic, and `<slug>` names this idea; when the idea came from another record, reuse that record's topic. The title is `<topic>-idea-<slug>` and the tag is `rnd/idea`. `GLOSSARY.md` is the glossary of `rnd-agree-terms`: the note `GLOSSARY` in the vault root when the project names an Atlas vault. Where a step asks for the path of a record that is a note, give the note's title and its path in the vault.

## Execution Flow

Phases run in this order. Each names the files it cannot run correctly without: read them when you reach it, and never do its work from this table alone.

| Phase | Read first | What only those files carry |
|---|---|---|
| before the first question, and for the whole run — non-software route included | Read `references/interaction-rules.md` | the Core Principles, and the Interaction Rules: one question per turn, ask only decisions the environment cannot settle, the blocking-question-tool default and the visual-probe gate that overrides it, when a question is genuinely open-ended, and the one `rnd-trial-run` routing test this skill states in full there |
| before treating a decision the conversation carries as settled | Read `references/settled-decisions.md` | the settlement test; skipping it re-asks a decided question or promotes an unexamined assertion |
| 0.0 output mode | `references/output-mode.md` | the `OUTPUT_FORMAT` precedence; the token-parsing convention |
| 0.1–0.4 resume, classify, route, scope | `references/phase-0.md` | resume scan; the stop-and-route classification; scope tiers; the coherent-work gate (is this one piece of work?); the tripwires (visual or spatial features; unfamiliar territory; unnamed domain vocabulary); the task list |
| 1 understand the idea | `references/dialogue.md` | context scan and grounding scout; opt-in Slack researcher; pressure test; blindspot and visual-probe gates; the vocabulary lens; the conflict gate against existing `GLOSSARY.md` and verified code; Phase 1.3 exit condition |
| 2–2.6 approaches, synthesis, verification | `references/approaches.md`, plus `references/synthesis-summary.md` before composing the synthesis | approach generation; model elevation; the scoping synthesis; the claim verifier |
| 3 write the record | `references/plan-write.md`, then `references/brainstorm-sections.md`, `references/markdown-rendering.md`, and `references/html-rendering.md` for an HTML copy | whether a doc is warranted; the section contract; the Ready for Planning Check |
| 4 handoff | `references/handoff.md` | the option set and its visibility conditions; per-selection dispatch, including what the next skill is passed; closing summaries |

These rules hold without any read:

**`OUTPUT_FORMAT` is exclusive** — markdown OR HTML, never both. The format is the first that applies: a request in this prompt, a preference the user stated earlier, then markdown, in every run including headless ones. The record is always the Markdown file; an HTML run renders the same content as a copy beside it.

**When a file is written on the brainstorm path the artifact contract does not change**: write to the record place under the title `<topic>-idea-<slug>`; frontmatter carries `title`, `tags: [rnd/idea]`, and `status: live`; the body is a Goal Capsule plus the Product Contract. The non-software route writes none of this body.

**When a file is written, do not declare it written or enter Phase 4 while any check fails** in the Ready for Planning Check; a chat result enters Phase 4 (the handoff) with no check to run. An improvised handoff menu is the other silent failure: it shows options that should be hidden and passes the wrong input to the next skill.

The Phase 1.1 grounding scout, the Phase 2.6 claim verifier, and the opt-in Slack researcher are tiered by task shape, never hardcoded to a model name; read `references/model-tiers.md` before dispatching one. Model elevation is a separate mechanism (`references/reasoning-elevation.md`).
