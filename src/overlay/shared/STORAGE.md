# Records

A record is an Atlas note when the agent file of the project names an Atlas vault. Otherwise it is a Markdown file named after its title.

Place: `docs/rnd/<topic>`, in the vault or in the project. `<topic>` is a short name in kebab-case, one per topic.

| Record | Title | Tag | `status` |
|---|---|---|---|
| Frame | `<topic>-context` | `rnd/context` | `live` |
| Hypothesis | `<topic>-h-<id>` | `rnd/hypothesis` | `L0`, `L1`, `L2`, `invalid` |
| Evidence | `<topic>-ev-<type>-<id>-<date>` | `rnd/evidence` | `live`, `superseded` |
| Audit | `<topic>-audit-<id>-<date>` | `rnd/evidence` | `live` |
| Decision | `<topic>-DRR-<date>-<slug>` | `rnd/decision` | `pending_approval`, `accepted`, `superseded` |
| Waiver, deprecation, session | as the skill names it | `rnd/log` | `live` |

Any record may become `archived`, only by `rnd-reset`. Records are not deleted. When a title is taken, add -2, -3 to the title and to the id.

## Fields

The formats in the tasks show a block of fields between `---` lines. Store them so:

| Field in the format | Where it goes |
|---|---|
| `layer`, `status` | property `status` |
| `expires`, `waived_until`, Review Date | property `due`, `YYYY-MM-DDTHH:mm±HH:MM` |
| `title` | first heading of the body; the property `title` is the title of the record |
| everything else | the section `## Fields` at the start of the body, one `- name: value` per line |

Properties are only `title`, `tags`, `status`, `due` and `source` (one web address). Links are `[[uuid|title]]` in Atlas and relative links in files.

Write records in the language of the user. Leave keys, passwords and personal data out. Before changing a record read it again.

## Atlas calls

- Pass `workspace` with the address of the vault on every call, and `open: false` on every write.
- Titles are unique in the whole vault.
- While a result says that the index is being built, repeat the search later before saying "nothing found".

| Need | Call |
|---|---|
| All records of a topic | `find_notes` with `folder: "docs/rnd/<topic>"`, `fields: ["title", "tags", "status", "due"]`; go on with `offset` when the result is cut |
| Hypotheses in one status | `find_notes` with `folder: "docs/rnd/<topic>"`, `match: {"tags": "rnd/hypothesis", "status": "L1"}` |
| Evidence by date | `find_notes` with `folder: "docs/rnd/<topic>"`, `match: {"tags": "rnd/evidence"}`, `has: ["due"]`, `sort: "due"` |
| Search by words | `search_notes` with `folder: "docs/rnd"`, then without a folder, in several wordings |
| What rests on a record | `backlinks` |
| Create | `create_note` |
| Change the status or the date | `set_frontmatter` with only the changed properties |
| Rewrite one section | `update_note` with `mode: "replaceSection"` |
