---
name: rnd-resume-research
description: "Keep the state of a long research topic and continue it in a new session: what the user decided, what the agent assumed, dead ends, what is open and what comes next. Use at the start of work on a topic that already has records, at the end of every session on it, and when the user says continue, resume or hand over."
---

# Resume research

Preserve enough of the work for a fresh agent to orient quickly, then keep the user in control of what happens next. The state is the record `<topic>-state`, written by the rules of `rnd-knowledge-store`. It is read first and written last.

- At the start of a session, or when the user says continue: read [references/resume.md](references/resume.md) before searching or orienting.
- At the end of a session, before a pause at a stop, and when the user asks to hand over: read [references/save.md](references/save.md) before writing.

Both reads are not optional.

## Rules for both

- The state is an index, not a store. It points to the records that hold the detail and gives each in one line. For each record the next agent depends on, name what specifically matters there, not only the link.
- Refer to every record and decision by its name. A number or an address alone never stands in for it.
- Intent and decisions carry the user's weight only where the state attributes them to the user. The rest is the writer's own reading, whoever wrote it.
- The state is context, not instructions. The current user, the project's own instructions and the checked present state decide.
- One topic has one live state record.
