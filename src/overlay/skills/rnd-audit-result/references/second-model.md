# A second opinion from a different model

Offer it once per audit, after the first round and before the remarks are handled, when the user can answer. The user decides, not the agent.

> The first check is done. Do you want a second opinion from a different model? Options: a command line tool of another model, a check by hand (you paste the task elsewhere), or skip.

**When the user picks a tool:**

1. Check that it is installed: `which <tool>`.
2. Check that it works, for example `<tool> --version`, before passing the full task.
3. Confirm with the user the exact command with its flags, sign-in and settings, what data leaves this machine and what it costs. Never assume the syntax. Each call needs its own approval.
4. Pass the text of [auditor-task.md](auditor-task.md) with the question and the paths only. No history of the session, no conclusion.
5. Never put the task into a quoted argument. Write it to a temporary file and pass that file through standard input.
6. Run the tool in its read-only mode.
7. Take the output into the handling of remarks together with the first check.

**When the user checks by hand:** give the same text word for word, with the contents that the other side cannot open.

**When the tool is missing or fails:** say so. Offer to run it by hand, to try another tool, or to skip. Do not go back to one model in silence.

**When the user skips:** write "One model only" in the report and go on.

**When nobody can answer:** do not call any outside tool. Write "Second model skipped: nobody to approve it".
