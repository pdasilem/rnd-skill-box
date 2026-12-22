# Records in an Atlas vault

- Pass `workspace` with the vault address from the agent file on every call. The vault open on screen is often another project. Pass `open: false` on every write.
- Create notes as the vault notes named in the agent file say, when there are any. Titles are unique in the whole vault, without regard to case.
- Atlas rejects unknown properties. Records use only `title`, `tags`, `status`, `due` (`YYYY-MM-DDTHH:mm±HH:MM`) and `source` (one `http` or `https` address). Everything else goes in the body.
- Links are `[[uuid|title]]`.
- While a result says the index is being built, repeat the search later before saying "nothing found".

| Need | Call |
|---|---|
| Search by words | `search_notes` with `folder: "docs/rnd"`, then again without a folder. "Folder not found" means the vault has no research records yet |
| Records near a known one | `related_notes` by text, `linked_notes` by links |
| All records of a topic | `find_notes` with `folder: "docs/rnd/<topic>"`, `fields: ["title", "tags", "status", "due"]` |
| Hypotheses in one status | `find_notes` with `match: {"tags": "rnd/hypothesis", "status": "open"}`; the same for `confirmed`, `refuted`, `undecided` |
| Failed hypotheses | the call above with `refuted`, then with `undecided` |
| Decisions in force | `find_notes` with `match: {"tags": "rnd/decision", "status": "accepted"}`; the same for `proposed`, `reopened`, `superseded` |
| Decisions whose date has come | `find_notes` with `match: {"tags": "rnd/decision", "status": "accepted"}`, `has: ["due"]`, `sort: "due"`, `fields: ["title", "status", "due"]`; take the ones up to today; then the same with `status: "proposed"` |
| Decisions that wait for an event | `find_notes` with `match: {"tags": "rnd/decision", "status": "accepted"}`, `fields: ["title", "due"]`, with and without a date; then `read_note` with `heading: "Did it work"` for each; then the same with `status: "proposed"` |
| Evidence to review by date | `find_notes` with `match: {"tags": "rnd/evidence", "status": "live"}`, `has: ["due"]`, `sort: "due"`, `fields: ["title", "status", "due"]`; then with `status: "waived"`; the same two calls for `rnd/survey` |
| The state of a topic | `find_notes` with `match: {"tags": "rnd/state", "status": "live"}`, `fields: ["title"]` |
| Everything that rests on a record | `backlinks` |
| One section of a note | `note_outline`, then `read_note` with `heading` |
| Change a status or a date | `set_frontmatter` with only the changed fields |
| Rewrite one section | `update_note` with `mode: "replaceSection"` |
| Add an entry to a log or a card to a plan | `update_note` with `mode: "append"` |

`find_notes` returns pages: when the result is cut by the limit, go on with `offset`.

`search_notes` matches words, not meaning, and skips properties: search with several wordings and in the vault's own languages.
