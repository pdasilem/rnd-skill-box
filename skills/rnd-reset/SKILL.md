---
name: rnd-reset
description: "Reset the FPF reasoning cycle to start fresh"
---

# Reset Cycle

Reset the FPF reasoning cycle to start fresh.

Records are described in `../rnd-propose-hypotheses/STORAGE.md`. Read it first.

## Action (Run-Time)

Nothing is deleted.

### Option 1: Soft Reset (Archive Current Session)

1. **Create Session Archive**: the record `<topic>-session-{YYYY-MM-DD}`

```markdown
# Session Archive: {date}

**Reset Reason**: {the user's words}

## State at Reset

| Hypothesis | Status at reset |
|---|---|
| {link} | {L0, L1, L2 or invalid} |

### Decision Status
{the decision, or "No decision was finalized."}

## Notes

{what may be useful later}
```

2. **Set Active Work Aside**: show the user the list, and after the yes set `status: archived` on the context, hypotheses, evidence, audits and decisions of the topic. The status they had stays in the session record.

3. **Report to User**: the link of the session record and how many records were set aside. A new cycle on the same subject starts with `/rndsb:rnd-propose-hypotheses` and takes the topic name `<topic>-2`.

### Option 2: Decision Reset (Keep Knowledge)

If user wants to re-evaluate existing hypotheses:

1. Set L2 hypotheses back to L1 (re-validate and re-audit)
2. Or set L1 hypotheses back to L0 (re-verify)
