# Resolving the output mode (Phase 0.0)

#### 0.0 Resolve Output Mode

`SKILL.md` states the two rules that must hold even when this file is not read: the mode is exclusive, and markdown is written unless HTML was requested. The record is always the Markdown file; HTML is a copy beside it. This file states the precedence that decides the rest — in-prompt request > user-stated preference > default (`md`) — and the token-parsing convention.

Resolution steps:

1. **In-prompt request.** Reason over the user's prompt for this run for a request about *this document's* output format, expressed either as the `output:` shorthand or in plain language ("make this a webpage", "I want this in HTML"). On an explicit format, match it case-insensitively to `md`/`html`, and ignore the `output:` shorthand token when reading the rest of the prompt as the feature description. Distinguish a request about the document's format from a format named as subject matter: "explore an HTML export feature" is the work, not a doc-format request — do not switch on it.
   - `output:` alone (no value) → no-op, fall through to step 2.
   - `output:<unknown>` (e.g., `output:pdf`) → drop the token, fall through to step 2, and remember to emit a one-line note above the post-generation menu after final resolution: `Ignored unknown output: value '<value>' — using <resolved_format> instead.` where `<resolved_format>` is the value `OUTPUT_FORMAT` actually resolved to after the remaining precedence steps. Do not hardcode `md` in the note — that misleads users when their stated preference is HTML.
2. **User-stated preference.** If this prompt holds no format request, honor an output-format preference (markdown vs HTML) the user established earlier — earlier in this session, in your memory, or written into their active instructions — that is already in your context (match `md`/`html` case-insensitively). Do not open or search instruction files to find it — act only on a preference already present in your context; if none is, fall through to the default.
3. **Default.** Otherwise `OUTPUT_FORMAT=md`.

There is no pipeline override. A headless or non-interactive run resolves the format by the same three steps; if it asked for HTML, or its project instructions say HTML, it gets the HTML copy too. Downstream skills read the record.

**Token-parsing convention:** only literal-prefix flag tokens (`output:`, `mode:`, `brainstorm_model:<alias>`, `delegate:` where applicable) are consumed and stripped. Other `<word>:<word>` tokens — including conventional commit prefixes like `feat:`, `fix:`, `chore:` that may appear inside a feature description — pass through verbatim. A stripped `brainstorm_model:<alias>` token (passed by an orchestrator) is kept for the model-elevation step before approach generation; it is not woven into the feature description.

**Model-elevation visibility.** Treat a stripped `brainstorm_model:<alias>` token as a pending input to Phase 2 (Explore Approaches), not a resolved choice. Phase 2 resolves the choice from the current conversation and the token immediately before generating approaches, so later user intent cannot be lost. A headless or non-interactive run still evaluates the token.

**Resolve the format here; load the rendering reference at Phase 3, not now.** The format-rendering reference (`references/markdown-rendering.md` for the record, and `references/html-rendering.md` for an HTML copy) is consumed only when the doc is composed — loading it during Phase 0 would carry 200+ lines through the entire dialogue. Phase 3 (write the record) says when to load it. Section content is the same in either format; presentation differs.

The `output:` preference does NOT auto-propagate to the next skill on handoff.
