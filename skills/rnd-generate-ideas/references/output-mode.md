# Resolving the output mode

Required read at Phase 0.0, before anything writes or resumes an ideation artifact.

#### 0.0 Resolve Output Mode

Determine `OUTPUT_FORMAT` for the ideation artifact this run might persist. Output mode is **exclusive** — the run resolves to either HTML (`.html`) OR markdown (`.md`), never both. The record is always the Markdown file; when the mode is HTML, the same content is also rendered as an HTML copy beside the record. Precedence: in-prompt request > user-stated preference > default (`md`). There is no pipeline override: a headless or non-interactive run resolves the format by the same steps.

Resolution steps:

1. **In-prompt request.** Reason over the user's prompt for this run for a request about *this document's* output format, expressed either as the `output:` shorthand or in plain language ("give me this as markdown", "I want a webpage"). On an explicit format, match it case-insensitively to `md`/`html`, and ignore the `output:` shorthand token when reading the rest of the prompt as the focus hint. Distinguish a request about the document's format from a format named as subject matter: "ideate on an HTML export feature" is the work, not a doc-format request — do not switch on it.
   - `output:` alone (no value) → no-op, fall through to step 2.
   - `output:<unknown>` (e.g., `output:pdf`) → drop the token, fall through to step 2, and remember to emit a one-line note above the post-ideation menu after final resolution: `Ignored unknown output: value '<value>' — using <resolved_format> instead.` where `<resolved_format>` is the value `OUTPUT_FORMAT` actually resolved to after the remaining precedence steps. Do not hardcode a format in the note — that misleads users when the default differs from what you assume.
2. **User-stated preference.** If this prompt holds no format request, honor an output-format preference (markdown vs HTML) the user established earlier — earlier in this session, in your memory, or written into their active instructions — that is already in your context (match `md`/`html` case-insensitively). Do not open or search instruction files to find it — act only on a preference already present in your context; if none is, fall through to the default.
3. **Default.** Otherwise `OUTPUT_FORMAT=md`.

**Token-parsing convention:** only literal-prefix flag tokens (`output:`, `mode:` where applicable) are consumed and stripped. Other `<word>:<word>` tokens — including conventional commit prefixes like `feat:`, `fix:`, `chore:` that may appear inside a focus hint — pass through verbatim.

**Defer loading the format-rendering reference.** The deliverable is written at Phase 4 (after generation), so `references/ideation-sections.md` and the format-rendering references (`markdown-rendering.md` / `html-rendering.md`) are only needed then — loading them at Phase 0.0 would carry them through the entire grounding and ideation dispatch for no benefit. Resolve `OUTPUT_FORMAT` now, but load the section contract and the matching rendering reference at write time (see `references/post-ideation-workflow.md` §4.1). The `output:` preference does NOT auto-propagate to `rnd-develop-idea` on handoff — see §5.2 there.

#### 0.1 Check for Recent Ideation Work

Look in the record place, across all topics, for records tagged `rnd/ideas` created within the last 30 days. This is a repo-mode convenience: when there is no git repository or the record place is not present, skip the scan and continue — do not fail the run before 0.3 classifies mode, since elsewhere and no-repo runs may write to a temp area and never touch the record place.

A prior doc is relevant when its topic, path, or subsystem overlaps the requested focus, or the request is open-ended and one obvious recent open doc exists. Issue-grounded and non-issue ideations are distinct topics — never offer to resume across that line.

If a relevant doc exists, ask whether to continue from it or start fresh. If continuing: read it, summarize what has already been explored, preserve the previous ideas and rejection summary, and update that file rather than creating a duplicate.

**Write the update back into the existing record**, which stays Markdown. When an HTML copy sits beside it, or this run resolved to HTML, render the copy again from the updated record. An explicit `output:md` leaves an existing copy untouched; say in the summary that the copy is older than the record.
