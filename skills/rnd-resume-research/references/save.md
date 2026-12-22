# Save the state

## Build it

1. Write the current objective and the user's latest intent. When the user named a focus for the next session, put it first.
2. Inspect only what is needed to say what exists now.
3. Point to records, files, commits and data instead of repeating their contents.
4. Remove keys, tokens, passwords and unrelated personal data. Keep local paths only when the next agent needs them.
5. Write `<topic>-state` as the last write of the session, after every other record. When it exists, bring every section up to date; do not add a second state below the first.

Include only what a fresh agent cannot safely infer. Leave a section out when it is empty, except the first five.

```markdown
Saved: <date and time>
Place: <folder or repository; branch and commit when there is one; worktree when it matters>

## Objective

<what reaching the end of this topic looks like, and the user's latest intent, in one to three lines>

## Decided by the user

- <the decision in one line> - <link to its record> - <date; the user's own words when they are short>

## Assumed or chosen by the agent

- <the assumption or choice> - <what it stands on> - <what changes when it is wrong>

## Where it stands

| Piece of work | State | What remains |
|---|---|---|
| <name with link> | complete / in progress / not started | <what remains inside it> |

## Next step

<the one natural continuation; list several only when they exclude each other>

## Waits for the user

- <the question or approval, with the link and the options already shown>

## Dead ends

- <what was tried or considered> - <how it failed, with the link to the evidence> - <what would make it worth trying again>
- <a wrong path the next agent is likely to take>

## Not yet specified

- <a question that can be sensed but not yet stated precisely>

## Out of scope

- <what was ruled out, and by whom>

## Runs and spend

- <run> - <finished, running or stopped> - <where its output is> - <what it cost, and what is left of the approved limit>

## Fragile

- <uncommitted files, temporary folders, running processes, access that ends>

## What was checked

- <check and result; failures seen>

## Read first

- <record or file> - <what matters in it>
```

Rules for the sections:

- Wherever the next agent would otherwise take a statement of intent or a decision as the user's, say whether it was the user's, your inference, or your own call. When it is not certain that the user decided it, it goes under "Assumed or chosen by the agent".
- When pieces of work differ in maturity, say which are complete, in progress and not started.
- Default to what the next agent can verify: what exists, what is partial, what is missing, what depends on what. Write direct orders only when the user asked for them, and keep them apart from facts.
- Links are relative to the store. Absolute paths are only for local, uncommitted or temporary files, and are marked as local.
- A question goes under "Not yet specified" when it cannot be stated precisely now. When it can be stated, it is an open decision even if it is blocked.

## Report

Saving is complete only after the record was read back from its place. Then tell the user, together: the link, a short summary of what it holds so that it can be judged without opening it, and every warning about something fragile. Warn only: do not commit, stash, copy or delete anything for it.

When the user names another place or format for a handover, write it there as well, with the same content and with a note on who can open it.

End with one line that can be copied:

```text
Continue the research <topic> with rnd-resume-research
```
