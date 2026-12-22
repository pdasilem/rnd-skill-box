# Review records

Check each record against reality, then the set of records together. A contradiction outranks an old record.

## Scope

Take the topic, the kind or the record the user named. With a name that matches nothing, say so and ask; do not widen to everything. For nine or more records: read all properties first, group them by topic, spot-check whether the main carriers still exist, start with the group that most decisions rest on, and confirm the start with the user. Review evidence before the decisions and schemes that rest on it.

## Look into one record

- Read it and compare its claims with the present. These go stale independently: the paths and names it cites; the conclusion itself; code and commands; the linked records; the overlap with other records; the terms.
- Match the depth to how specific it is: exact paths and numbers need more checking than a general rule.
- When it has a `## Review when` section, check whether the condition came true, in the way the section says. Note the result and the date. When the source cannot be reached, note that it could not be checked. Never invent a condition for a record that has none.
- For evidence with the carrier `path@commit`: `git diff --quiet <commit> -- <path>` tells whether it changed. A change is a reason to read the diff, not a verdict.
- When a cited line number no longer points at what the record describes, cite the function, class or setting that defines it instead of a new number.
- Memory of the agent never decides. It confirms other evidence or prompts a deeper look.
- For three or more independent records, one fresh `rnd-worker` each may look in parallel, read-only. Records that overlap or share a cause go to one worker.

## Look at the set

- **Contradictions**: two live records that say the opposite; a claim with live evidence on both sides.
- **Overlap**: records that say the same. An older narrow one that a newer one covers.
- **Left alone**: records nothing links to and that link to nothing.
- **Never checked**: hypotheses still `open` with no check planned; ideas the user marked and nobody took further.
- **Missing links**: records on the same subject with no link between them.
- **Empty**: records with three or more empty sections.

## Give each record one outcome

| Outcome | Meaning | Action |
|---|---|---|
| Keep | still accurate and useful | no edit |
| Update | the conclusion holds; paths, names, links or details drifted | fix in place |
| Join | records overlap heavily and are both correct | merge what is unique into the broader, more current one; the other becomes `superseded` with a link |
| Replace | the conclusion is now misleading and a trustworthy one can be written | write the new record; the old one becomes `superseded` with a link |
| Unsettled | something is wrong and the evidence is not enough to say what is right | write at the top of the body what was found, what is missing and the date; keep the status |

Rules that are easy to get wrong:

- Claims about how things work now follow the present code. A decision does not become false because the code stopped following it: keep it, and report the conflict to the user as a possible mistake in the code.
- Changing what the record concludes is Replace, not Update.
- Replace needs real evidence: from this review, from a newer record or source, or from the user. Without it the outcome is Unsettled.
- Two accurate records about different questions stay separate, even when they cite the same file. The test: would someone who searches this topic in six months be helped by separate records?
- Split a record only when it holds several independent questions and each part is worth finding by itself. Length alone is never a reason. Ask the user before a split.
- Never remove, cut out or mark a claim only because nothing here confirms it.
- Never edit only for wording.
- When a mark of an earlier review is settled, remove the mark.
- Before a record becomes `superseded`, find what links to it. A link that relies on its content is pointed at the record that now holds that content.

Apply clear Keep, Update and Join outcomes directly. Ask the user before Replace, before a split, when it is not clear which record stays, and before any change of the status of a decision or a hypothesis. Show the record, two to four facts and the recommended action. One question at a time.

## Offer new ideas

Offer the user a new round of ideas, and do not start it, when since the last one: five or more new sources came in, three or more hypotheses were refuted or left undecided, a new contradiction was found, or a gap appeared that no idea covers.

## Report

Counts first: looked at, kept, updated, joined, replaced, unsettled. Then for every record: its name, the outcome, the evidence found, the action done or recommended, and what could not be checked. Kept records come in one list at the end. An action that failed to be written is listed as recommended.
