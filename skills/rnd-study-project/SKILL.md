---
name: rnd-study-project
description: "Study another project or product at an exact version: its mechanisms from the code, traced from an event to its result, what its authors reversed, and whether we have the same problem. Gives each finding a verdict: take, adapt, already have or reject. Use for a repository or product worth learning from."
---

# Study a project

Learn from another project's decisions without copying its circumstances. A paper goes to `rnd-read-paper`. A replacement for one job goes to `rnd-find-existing`.

## Step 1: subject, version, purpose

1. Agree with the user what to learn: all of it, or one side of it, and what the answer is for.
2. Fix the exact version: the commit for a repository, the version and date for a product, the date for a page. Every reference below is to that version. When the version the user means cannot be found, say so before studying another one.
3. Search the earlier records as `rnd-knowledge-store` says. When the subject was studied before, start from what changed since that version.
4. Study only the requested side. When there is more than the scope can hold, name what was left out. Never present a partial account as complete.

Outside code is read, not run.

## Step 2: list the mechanisms

List the subject's mechanisms from its source, not from its README. For each: the problem it solves, where it lives as `path:line`, and the sign that it works, such as a test, a measurement or a report of use.

The README, the site and the file names show where to look. They do not establish behaviour. A mechanism that is described and cannot be found in the code is listed as "claimed, not found".

When the source is closed, list what can be observed, from documentation, behaviour and published measurements, and mark each one as claimed by the author or observed.

## Step 3: trace each one from an event to its result

Read the source and the tests that cover it. Follow the trigger through its state changes and the components it passes between to its effect:

1. **Entry.** What starts this behaviour.
2. **Flow.** The chain of calls and the data that changes at each step, with the file and the symbol.
3. **Boundaries.** What is handed to or received from elsewhere.
4. **Failure paths** and the conditions that matter to the purpose.
5. **Gaps.** Anything easy to get wrong, and anything that could not be traced. Say so explicitly.

A call to a function does not establish what that function guarantees: open it, or write that it was not opened.

One pass is enough when the trace can name every boundary without hand-waving. When it cannot, split the question into one slice per boundary and give each slice to a fresh `rnd-worker`, all at once. Two slices is the smallest split. More than four means the question is too wide: narrow it and trace again. Each worker gets the question, its slice, the version, and this task:

```text
Trace one slice of how this code actually runs. Quote what the source and the
tests do. Do not recommend a change or pick a design. Stay inside your slice.
Do not run or modify the code.

Cover: entry; flow, with the file and the symbol at each step; boundaries;
failure paths that matter to the question; gaps, said explicitly.

Return at most 120 lines with file:line pointers. Begin with three to five
lines that name the entry, the boundaries and the open gaps.
```

Read every trace in full. Where two overlap or disagree, read the source. A summary is not a trace.

## Step 4: why it is so, and what was reversed

For the reasons look for the record of the decision: design documents, comments, the commits that introduced and later changed the mechanism, their review discussion, linked issues, the changelog.

- Cite what the authors wrote, with its commit, discussion or file.
- Look for what the authors **reversed**: features removed, approaches replaced, defaults changed back, releases withdrawn. For each: what was tried, what they say went wrong, what replaced it.
- Check that an old constraint still applies before presenting it as a present one.
- Code shows behaviour, not intent. A reason that was not found is "not recorded", not "there was none".

Mark every statement:

| Mark | Means |
|---|---|
| fact | seen in the code, a test or a measurement at this version, with the reference |
| stated by the authors | written by them, with the reference |
| guess | concluded here; say from what |
| unknown | looked for and not found; say where |

## Step 5: match with ours

For each mechanism:

1. **Do we have this problem?** Show it in our project: `path:line`, a measurement, a case or the user's words. When it cannot be shown, the answer is no or unknown.
2. Find the counterpart in our project, with `path:line`, or state there is none.
3. Name the circumstances it relies on: scale, team, data, platform, license. Say which of them we do not share.

## Step 6: verdict per finding

| Mechanism | Problem it solves | Do we have that problem | What we do now | Sign that it works | Cost here | Verdict |
|---|---|---|---|---|---|---|

- **take**: we have the problem and it fits as it is;
- **adapt**: the idea fits, its form does not; say what changes;
- **already have**: ours is as good or better; say by what sign;
- **reject**: we lack the problem, or it breaks a constraint; say which.

What the authors reversed gets a row of its own when we do the same thing or plan to.

Then turn around: name what they did not solve, and what our own design makes possible that theirs does not. These join the table as ideas.

## Step 7: independent check

A fresh `rnd-worker` gets the table without your reasons and checks every take and adapt row: is the mechanism really there at this version, does the trace hold, and does the problem really exist here. It returns one line per row with the reference. Correct the table from the sources, not from the wording of the answer. Before the table is shown, check every remaining factual claim against its source; remove what has no support or state its uncertainty in its place.

## Step 8: record and stop

Write `<topic>-survey`: the subject and its version, the scope and what was left out, the traces, the reversals, the full table with rejected rows, the open gaps, and the strength of evidence in the words of `rnd-knowledge-store`.

Show the user the table. **Stop: the user confirms or changes each verdict.** Record the changes and whose they are.

For each taken or adapted finding name the next step: `flow-rnd-hypothesis` when its effect here is uncertain, `rnd-record-decision` when it is not. Do not start it.
