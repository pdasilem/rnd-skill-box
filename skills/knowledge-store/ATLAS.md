# Records in an Atlas vault

- Pass `workspace` with the vault address from the agent file on every call. The vault open on screen is often another project.
- Create notes as the project's `docs/agents/issue-tracker` and `domain` notes say. Titles are unique in the vault.
- Atlas rejects unknown properties. Records use only `title`, `tags`, `status`, `due` (`YYYY-MM-DDTHH:mm±HH:MM`) and `source` (one URL). Everything else goes in the body.
- Links are `[[uuid|title]]`.

| Need | Call |
|---|---|
| Recall by words | `search_notes` with `folder: "docs/rnd"`, then again without a folder. "Folder not found" means the vault has no R&D records yet |
| Records near a known one | `related_notes` by text, `linked_notes` by links |
| All hypotheses in one status | `find_notes` with `match: {"tags": "rnd/hypothesis", "status": "L1"}` |
| What expires next | `find_notes` with `match: {"tags": "rnd/evidence"}`, `has: ["due"]`, `sort: "due"`, `fields: ["title", "status", "due"]`; the same for `rnd/decision` |
| Everything that rests on a record | `backlinks` |
| One section of a note | `note_outline`, then `read_note` with `heading` |
| Change a status | `set_frontmatter` with `status` only |
| Add evidence to a claim | `update_note` with `mode: "replaceSection"` |

`search_notes` matches words, not meaning, and skips frontmatter: search with several wordings and in the vault's own languages.
