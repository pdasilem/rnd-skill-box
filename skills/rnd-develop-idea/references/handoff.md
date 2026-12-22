# Handoff

This content is loaded when Phase 4 begins — after the developed-idea
record is written, or after a Lightweight run's chat paragraph is
delivered with no file warranted. Options that need an artifact hide themselves
below; the handoff itself is presented on both paths.

---

#### 4.0 Return to the caller instead of presenting options

When the invocation carried `mode:return-to-caller`, a calling skill is
waiting for the result and owns what happens next, so none of 4.1 through 4.3
runs: no menu, no closing summary, and never an invocation of another
skill from here. The dialogue that produced the result is unchanged; the
caller is present precisely because a human was there to answer. Emit this
return as the last thing this skill writes, with these exact field names. The
return ends this skill, not the turn. The caller runs in this same session,
and its next step follows the return.

- `status`: `complete`, or `blocked` when `Resolve Before Planning` still
  holds items the user chose not to resolve.
- `result_kind`: `artifact` when a developed-idea record was written
  and passed the Ready for Planning Check; `brief` when Lightweight work ended
  in chat with no file.
- `artifact_path`: the absolute path returned by the write step, including
  any collision suffix, or `null` for a brief.
- `brief`: the chat paragraph, or `null` for an artifact.
- `resolve_before_planning`: the remaining items, or an empty list.
- `key_decisions`: every decision the dialogue settled that meets
  `references/settled-decisions.md`, each with its provenance class,
  whether the result is an artifact or a brief.

A `brief` is a feature description for the caller, not a plan and
not a work source. When the grounding scout produced a dossier that still
exists, include its path as `grounding_path` so the caller can start from it.

The rest of this file is the interactive path.

#### 4.1 Present Next-Step Options

When the user asked for HTML and a record was written, first open the local HTML copy in the browser where the host can, and print its absolute path either way. The Markdown record stays the record.

If a remaining question meets Interaction Rule 7, make that rule's `rnd-trial-run` offer before this menu.

The Phase 4 menu's visible option count varies by state: without several linked open decisions the map option is hidden, and without an uncertain assumption the test option is hidden. When only `Finish` is left, skip the menu and display the closing summary (see 4.3).

Use the host's blocking question tool already in the current tool list (match by capability, not by a host-specific name). Presence in the current tool list is proof the tool exists; never call a user-facing question tool to discover whether it exists. If a matching tool is listed but unloaded, use the host's tool-discovery primitive to load that capability — do not search for another host's tool name. Only when no such tool is in the list or a real question call errors, render the options as a numbered list in chat, with a hint that free-form input is accepted ("Pick a number or describe what you want.").

Never silently skip the question.

If `Resolve Before Planning` contains any items:
- Ask the blocking questions now, one at a time, by default
- If the user explicitly wants to proceed anyway, first convert each remaining item into an explicit decision, assumption, or `Deferred to Planning` question
- If the user chooses to pause instead, present the handoff as paused or blocked rather than complete
- Do not call the record ready to build from while `Resolve Before Planning` remains non-empty

In both preambles below, the "Pick a number or describe what you want." hint applies only in numbered-list mode. When using the blocking tool, omit that line and pass the remaining stem as the question.

**Path format:** Use absolute paths for chat-output file references — relative paths are not auto-linked as clickable in most terminals.

**Preamble when no blocking questions remain:**

```
Brainstorm complete.

Record: <absolute path to the developed-idea record>  # omit line if no artifact was created

Building will use this record as the definition of what to build.  # omit line if no artifact was created

What would you like to do next? (Pick a number or describe what you want.)
```

**Preamble when blocking questions remain and user wants to pause:**

```
Brainstorm paused. I'm holding the record as blocked until the remaining questions are resolved — say the word and I'll close it anyway, recording each open item as an explicit assumption or a question deferred to planning.

Record: <absolute path to the developed-idea record>  # omit line if no artifact was created

What would you like to do next? (Pick a number or describe what you want.)
```

The override sentence is required, not padding: without it the user is told the record is blocked and is never told the block is theirs to lift. `Resolve Before Planning` is your own judgment call — an over-cautious read of it must not silently strand the user with no visible way forward.

Present only the options that apply. Renumber so visible options stay contiguous starting at 1.

1. **Map the linked decisions** - Hand off to `rnd-map-decisions` to lay out the decisions that depend on each other, with their options and prices. Shown only when several linked decisions remain open.
2. **Test an uncertain assumption** - Hand off to `flow-rnd-hypothesis` on a named assumption the idea rests on. Shown only when such an assumption is recorded and unproven. The option description names the assumption.
3. **Finish** - Keep the result and stop. Always shown.

When a file was written, the record is already saved; on the chat path there is no file and nothing to save.

#### 4.2 Handle the Selected Option

Selections may be the literal option label (when the user types the label or a close paraphrase) or the option number. Match numbers against the currently-rendered (post-trim) list. Free-form input that doesn't match an option or describe an alternative action should be treated as clarification — ask a follow-up rather than guessing.

**If user selects "Map the linked decisions":**

Immediately load the `rnd-map-decisions` skill in the current session. Pass the
record's path when one exists; otherwise pass a concise summary of the
finalized brainstorm decisions. Name the linked decisions that remain open. When
the Phase 1.1 grounding scout produced a dossier and the file still exists, also
pass its path (`<scratch-root>/rnd-develop-idea/<run-id>/grounding.md`) — it
gives the next skill verified quotes with `file:line` pointers to start from
instead of re-scanning the repo. Do not print the closing summary first.

**If user selects "Test an uncertain assumption":**

Immediately load the `flow-rnd-hypothesis` skill in the current session, passing
the assumption, the decision it serves, and the same record path or summary and
dossier path as above. Do not print the closing summary first.

Where the host does not let this skill start the selected one, print its
invocation with the record's path for the user to run.

**If the user asks for more clarifying questions to sharpen the scope:** Return to Phase 1.3 (Collaborative Dialogue) and continue asking the user clarifying questions one at a time to further refine scope, edge cases, constraints, and preferences. Continue until the user is satisfied, then return to Phase 4. Do not show the closing summary yet.

**If user selects "Finish" or indicates they're finished** (says "done"/"that's all", or dismisses the menu without picking an option): display the closing summary (see 4.3) and end the turn.

#### 4.3 Closing Summary

Use the closing summary only when this run of the workflow is ending or handing off, not when returning to the Phase 4 options.

In both templates below, substitute `<absolute path to the developed-idea record>` with the
actual path written this run, and add the HTML copy's path on its own line when
one was rendered.

When complete and ready for planning, display:

```text
Brainstorm complete!

Record: <absolute path to the developed-idea record>  # omit line if no artifact was created

Key decisions:
- [Decision 1]
- [Decision 2]

Building starts from this record, in whatever process you use.  # with no artifact: from the key decisions above
```

If the user pauses with `Resolve Before Planning` still populated, display:

```text
Brainstorm paused.

Record: <absolute path to the developed-idea record>  # omit line if no artifact was created

The record is held on:
- [Blocking question 1]
- [Blocking question 2]

Resume with `rnd-develop-idea` to resolve these — or say to close it anyway, and I'll record each open item as an explicit assumption or a question deferred to planning.
```
