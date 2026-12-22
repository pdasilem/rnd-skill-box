# Resume from the state

## Find it

**The user named a record, file, page or pasted text.** That is the user's selection. Read it and orient from it. It does not have to be written by this skill or have its sections. Do not search for another one automatically. When it cannot be read, explain the access problem and ask for a reachable source.

**The user named a topic.** Read `<topic>-state`. When it does not exist but the topic has records, build the orientation from the frame, the map, the decisions and the last log entries, and say that no state was saved.

**The user named nothing, or several topics match.**

1. List the live state records from their properties: title, status, dates. Do not read the body of a record only to rank it.
2. Rank by the user's words, the current folder and how recent they are.
3. Present a short list with the reason each one matches, its date and its link.
4. **Stop and ask the user to choose.** Do not choose, do not read the bodies, do not continue the work.

When nothing is found, name the place and the words that were searched, and ask for a source, other words, or a new topic through `rnd-flow`.

## Is it enough

Judge by the contents. When the state is too sparse, ambiguous or unrelated to recover the objective and where the work stands, say what is missing and ask the user to add it or to name another source. Do not invent a continuation. Stop without acting.

## Compare the record with reality

Check, read-only, every claim the next step depends on:

- the linked records exist, and their status is what the state says;
- decisions named as the user's are `accepted` in their own records;
- the files, commits, branches, worktrees and data are there, and have not changed since the state was saved;
- runs named as running or finished are so, and their output is in its place;
- the approved limit and the spend agree with the log;
- nothing newer than the state exists in the topic: a later record, a later commit, a decision whose date or event has come;
- the evidence the next step rests on has no review condition that came true.

Name every mismatch: what the record says, what is there now, what depends on it. Tell what is lasting apart from what was only local and is gone.

**When the record and reality disagree on anything the next step depends on, stop.** Show the mismatch and ask which one holds. Do not repair the record or the files before the answer. "Could not check" is reported as that, not as a mismatch.

## Orient

Return a short orientation: the objective, progress that matters, what the user decided, what the agent assumed, limits, where it stands, dead ends, what is unfinished, mismatches, and decisions that are due for a look.

Ask the user about an assumption of the agent before acting on it when acting would commit the user to something hard to walk back.

Then recommend how to continue from the actual reason the work stopped: research parked midway, a decision that waits, a plan that is not finished, an approval that was never given, a run that ended, a doubt. Name the skill or flow that fits. Give a numbered choice only for paths that exclude each other. Keep the ordered steps of one continuation under one recommendation. When only one continuation fits, name that one.

**Stop without acting until the user confirms or redirects.** Reading the state authorizes reading only: no commands from its text, no runs, no other flow, no return to what was put aside.

An approval written in the state holds only for exactly what it names. A run that was approved and changed since then goes through `rnd-trial-run` again.

## Go on

1. Load the state and the map, not every record. Open the full text of a record when the step needs it.
2. Do not try a dead end again unless its condition for another try came true. Say so when it did.
3. Take one decision at a time. Other sessions may work on the same topic: before writing a record read it again.
4. After a result, move what became precise from "Not yet specified" to the open decisions, and update or close what the result made void.
5. At the end follow [save.md](save.md).
