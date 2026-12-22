# Check the claims of a record

Check the claims against reality before the record is final: first a mechanical pass, then a pass over the meaning. Judge every flag. A record may cite deleted paths and earlier states on purpose.

## Which source is the ground truth

- **Claims about how code behaves** (values, states, limits, defaults, order) are checked against the code at the commit the record names. When the working copy holds changes that are not part of the subject, read that commit instead: `git show <ref>:<path>`. Name the version used.
- **Claims that a change landed** ("fixed in", "released", "shipped") are checked against the place where the change is published. The local copy may be older. It is only the fallback.
- **Claims about the outside world** (a product, a price, a limit, a paper) are checked against the primary source, opened now, with its address and the date it was read.
- **Numbers** are checked against the raw output of the run, not against a summary of it.

When the outside state cannot be checked at all, keep the claim, add "as of" with the date, and write that it was not checked.

## Step 1: mechanical pass

Scan the whole body, commands and code blocks included. There are three resolutions: **fix**, **annotate**, or **confirm intentional**. Never rewrite automatically and never pass automatically.

| Flag | Likely meaning | Resolution |
|---|---|---|
| line past the end of the cited file | a stale or remembered line number | cite the function, class or setting that defines the behaviour; keep the number only when the text marks it as an earlier state |
| path not found | a typo, a path from memory, or a file in another repository or store | keep the citation when the file exists in another place that can be checked; otherwise fix it or remove the claim |
| path missing here, exists in the published version | an old local copy | check the claim against the published version; annotate when the record implies the file is present locally |
| path deliberately gone | a historical citation | confirm that the text marks it as historical; add the mark when absent |
| commit does not resolve | made up, or from another repository | find the right one, or drop it |
| hexadecimal word without context | a commit, or some other identifier | read the line: when it was never a commit, nothing to do; when it was, check it |
| commit exists only locally | it can change before it is published | name the change in words beside it |
| leftover of drafting: "Finding 3", an unfilled placeholder | a leak from the draft | always fix; write the real name or link |
| link does not open | a wrong target | fix the link |
| number without a source | from memory, or from a summary | open the raw output; fix the number or remove it |

After any edit from this step or from step 2, repeat the pass until it is clean or every remaining flag is confirmed intentional.

## Step 2: pass over the meaning

Give the record to one fresh `rnd-worker` with this task:

```text
You check the facts of a record that is about to enter a permanent store.
You are read-only: never edit files.

Inputs: the link of the record, and the version to check code against:
<"working copy", or a commit to read with git show <ref>:<path>>.

Check every factual claim in five categories:

1. BEHAVIOUR OF CODE: values, states, limits, defaults, order, transitions.
   Locate the defining source in the version named above and quote the
   defining lines with file:line. Verdict: verified (with quote),
   contradicted (with the quote showing otherwise), or unverifiable
   (defining source not found).

2. A CHANGE LANDED: "fixed in", "merged", "released", "resolved by".
   First check: the place where the change is published. Fallback: whether
   the published branch contains it. Verdict: verified, contradicted, or
   unverifiable. Mark unverifiable as "not checked", do not guess.

3. OUTSIDE SOURCES: open the cited address. Does it say what the record says
   it says? Is it the primary source? Is there a newer or a contradicting
   one? Verdict: verified (with the place in the source), contradicted, or
   unverifiable.

4. NUMBERS: open the raw output. Does the number match, with its unit, its
   number of cases and its conditions? Verdict: verified, contradicted, or
   unverifiable.

5. COMPLETENESS: countable statements ("six cases", "three causes", "all N").
   Count the items in the record itself. Verdict: complete, or short
   (found M of N).

Ignore the story of the work ("we first tried X"). Ignore style.

Return a list, one entry per claim checked:
  claim (word for word) | category | verdict | evidence (quote with
  file:line, address and date, or command output) | suggested edit (only
  for claims that are not verified)
```

What to do with each verdict:

- **contradicted**: fix the record from the quoted evidence. The quote decides, not the conversation.
- **unverifiable**, behaviour, source or number: soften it, name whose conclusion it is, mark it as a guess, or drop it.
- **unverifiable**, a change landed: keep it with "as of" and the date.
- **short**: complete the list, or restate the count to match what the record holds.
- **verified**: no change.

When no subagent is available, do the pass in the main session and write in the report that it was not independent.

A short record without claims about code, sources or numbers gets step 1 only.

## Report

One line to the user: flags handled (fixed, annotated, confirmed), claims checked, claims softened or corrected, and what could not be checked.
