---
name: rnd-knowledge-store
description: "Find, write, check and update research records: frames, ideas, hypotheses, evidence, decisions, schemes and the state of a topic, in an Atlas vault or in docs/rnd. Use before any research work to see what is already known and which decisions are due for a look, and whenever a result has to be written down."
---

# Knowledge store

The single contract for research records. Every other skill of this pack reads and writes through it.

## Where

- The project's agent file (CLAUDE.md or AGENTS.md) names an Atlas vault: records are notes in the vault folder `docs/rnd/<topic>`. Read [ATLAS.md](ATLAS.md) before the first call.
- Otherwise: Markdown files in `docs/rnd/<topic>/` of the project, named `<title>.md`, with the same properties as frontmatter and relative links.

`<topic>` is a short kebab-case slug, one per problem. Look at the existing topics before making a new one.

## Search before work

Before new work, look for what is already known and reuse it:

1. Search titles and text for the problem's own words, then for its synonyms, then for the names of the parts involved. Search all topics, not only the one at hand.
2. Rank the hits by title, tags, status and the first lines. Open only the matching sections of the best few, never whole folders.
3. Report each reused record with its status, the strength of its evidence, the date it was gathered, its source, and whether something newer was looked for.
4. Always report the failed ones of the topic: `refuted` and `undecided` hypotheses, rejected ideas and rejected options, each with its reason. Never leave them out to shorten the report. A repeated idea needs a reason why the earlier result no longer holds.
5. Show the decisions that are due for a look. A decision is due when its date has come, or when the event named in its `## Did it work` section has happened. Check the events as well as the dates. For each one name the decision, what was expected, where to look and the date or event, and offer `flow-rnd-revisit`. Do not start it.
6. Read `<topic>-state` when it exists, through `rnd-resume-research`.

Done when the query words, the hits, the reused records, the failed ones and the due decisions are named, or "nothing found" is stated with the words that were searched.

## Records

| Kind | Tag | Title | Body |
|---|---|---|---|
| Frame | `rnd/frame` | `<topic>-frame` | the problem, terms, constraints, scope, acceptance |
| Ideas | `rnd/ideas` | `<topic>-ideas` | what the ideas stand on, survivors with basis and the user's mark, rejected with reasons |
| Developed idea | `rnd/idea` | `<topic>-idea-<slug>` | the idea as confirmed by the user, what it includes and leaves out, open questions |
| Decision map | `rnd/map` | `<topic>-map` | the destination, the decisions with links, what is not yet specified, what is out of scope |
| Hypothesis | `rnd/hypothesis` | `<topic>-h<N>-<slug>` | mechanism, required claims with thresholds, dependencies, verdict |
| Check plan | `rnd/checks` | `<topic>-checks` | a card per check, the order, what changed after each result |
| Reference answers | `rnd/reference` | `<topic>-reference` | the answers with source, date, author and confirmation, what the filters dropped, the part kept aside |
| Evidence | `rnd/evidence` | `<topic>-e<N>-<slug>` | claim, method, result, strength, `## Carrier`, conditions, date gathered, `## Review when` |
| Survey | `rnd/survey` | `<topic>-survey` | subject and version, table of candidates or mechanisms with sources and verdicts, `## Solutions` with each developed solution in full |
| Experiment log | `rnd/log` | `<topic>-log` | measure, noise, guards, stop rules, then one entry per experiment: change, result, kept or not, lesson |
| Decision | `rnd/decision` | `<topic>-d<N>-<slug>` | choice, comparison, rejected options, `## Go back when`, `## Did it work` |
| Whole scheme | `rnd/scheme` | `<topic>-scheme` | what was decided, why, what was checked, what stays unclear, what is expected |
| State of the research | `rnd/state` | `<topic>-state` | where the work stands and how to go on |

- Properties of a record are `title`, `tags`, `status`, `due` and `source` (one URL). Everything else goes in the body.
- `<N>` is the next free number of that kind in the topic. A number is never reused.
- Records link to each other: evidence to the record that holds its claim, a hypothesis to its frame, a decision to its candidates and to the evidence it rests on, a scheme to its decisions, any other record to its frame.
- Another round of the same work continues its record. A kind without a number that has to be replaced as a whole takes the suffix `-2`, `-3`, and the earlier one becomes `superseded` with a link to the new one.
- One fact lives in one record. Others give its gist in one line and link to it.

## Status

| Kind | Words |
|---|---|
| Hypothesis | `open`: not settled. `confirmed`: every required claim has live evidence that met its threshold. `refuted`: a required claim is refuted or a constraint is broken. `undecided`: the checks ended without settling it |
| Decision | `proposed`, `accepted`, `reopened`, `superseded` |
| Everything else | `live`, `superseded`, `waived` |

- A decision becomes `accepted` only by the user's explicit word. The same holds for the verdict of a hypothesis. Silence is not approval.
- One decision is one record. Several accepted decisions live in one topic at the same time. A new decision supersedes only the decision it names in its body; every other one keeps its status.
- `refuted`, `undecided` and `superseded` records stay, with the reason in the body. Nothing is deleted.
- `waived` is the user's choice to keep using a record in spite of a known gap. Write the user's reason, what is known to be wrong or unchecked, the state of the carrier on that day, and when to look again.

## Strength of evidence

Write the word, never a number:

| Word | Means |
|---|---|
| measured here | a run, a measurement or the code of this project |
| measured elsewhere | someone else's measurement whose method and data can be read |
| claimed by the author | a statement of documentation, a vendor, a paper or a person without a measurement that can be read |
| guess | an inference of the agent or of the user, with nothing measured behind it |

- With every piece of evidence write what it stands on, where it stops holding, and when to review it.
- A hypothesis is no stronger than its weakest required claim, and no stronger than any hypothesis it depends on. Name the weakest claim.
- Live evidence on both sides makes a claim disputed. The hypothesis stays `open` until a check settles it, and becomes `undecided` when no affordable check can.
- The carrier is what a later reader re-checks: `path@commit` for code, a URL and date for a source, a command with its input for a measurement.

## Write

1. Keep out what is not knowledge:

   | Do not write | Write instead |
   |---|---|
   | a failure of the environment: a missing module, a command not found | the fix, the missing dependency or the correct setting |
   | a passing error: a rate limit, out of memory, a refused connection | nothing, or the retry that worked |
   | "tool X cannot do Y" about the agent's own tools | the workaround, or the setting it needs |
   | a story of one run: "in run 47 the loss jumped at step 300" | the general rule it shows, when there is one |

   A finding about the subject of the research stays, failures above all: "the method fails on long inputs" is a record.
2. Write what the user decided apart from what the agent concluded or assumed.
3. Check the claims before the record is final. Read [references/check-claims.md](references/check-claims.md) and follow it for every record with claims about code, sources, numbers or counts.
4. Remove keys, tokens, passwords and personal data that the record does not need.
5. In a file, keep the frontmatter safe to parse: the opening and closing lines are exactly `---`, and a value that contains `: ` or ` #` is quoted as a whole.
6. Read the record back from where it was written. Done when it is there, its links open, and its place is told to the user.

A failed write is reported, with the text shown in chat. It is never skipped in silence.

## Review

- Age alone does not make a record false. Use age only as a prompt to look harder.
- "Could not check" is not "wrong". Keep the claim, write what could not be checked and the date.
- Act only on contradiction: the code, the source or a new measurement shows otherwise.
- Under `## Review when` write what would make the record worth checking again: a change of the carrier, a new version, a new price, an event. Set `due` only when a date is meant. On a decision `due` is the earliest date in it: the date to look at its result, or an earlier one after which it has to be looked at again.
- A review condition that came true is a reason to check the record, not proof that it is wrong. One that did not come true decides nothing.
- A decision that rests on changed evidence is named to the user together with that evidence. Its status changes only by the user's word.

To review one record or a whole topic, read [references/review-records.md](references/review-records.md).
