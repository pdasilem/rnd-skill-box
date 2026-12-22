# Boundaries and Routing

Read this when it is unclear whether the input fits `rnd-judge-proposal`, or to route a Hold to the right skill (SKILL.md Phase 0, Frame and Classify).

## The discriminator

`rnd-judge-proposal` takes a **supplied subject** and judges it **against this project**, producing a **decisive position** — not options, not requirements, not implementation, not a diagnosis. If the answer should be a *verdict about your project*, it is `rnd-judge-proposal`. If the answer is options, requirements, implementation, a diagnosis, or a neutral explainer, send the request to the skill that produces that.

## Where the lines fall

| If the user wants... | Route to | The line |
|---|---|---|
| A neutral explainer ("tell me about X") | `rnd-study-project` | `rnd-judge-proposal` only returns a project-grounded verdict; with no project angle, invoke `rnd-study-project` with the question and intended use rather than forcing a verdict |
| A holistic take on a supplied document ("what do you think of this doc?") | `rnd-judge-proposal` | A take judges the document's direction, strengths, risks, and bottom line; "review this doc" or "find the issues" asks for findings and routes to `rnd-check-logic`. When the wording is ambiguous, resolve it under the skill body's interaction rule |
| A judgment among approaches the user already supplied | `rnd-judge-proposal` | Options developed → judge against the project; rough options needing development for a defined brief → `rnd-develop-rivals` |
| Options invented from an open field | `rnd-generate-ideas` | Invented vs. discovered: ideate invents; `rnd-judge-proposal` judges/selects from a discoverable field |
| To scope an idea already chosen | `rnd-develop-idea` | `rnd-judge-proposal` decides *whether*; brainstorm scopes *what* once it's a yes |
| To know how to build something decided | Outside the pack: building starts from the record in whatever process the user has | Perform a requested handoff only when the Phase 4 (Deliver and return) authority check passes; `rnd-judge-proposal` does no task breakdown |
| To fix observed broken behavior | Outside the pack: finding the cause of a failure | `rnd-judge-proposal` assesses *exposure and priority* of a CVE; debug investigates an *actual failure* |
| Product thesis / company direction | Outside the pack | `rnd-judge-proposal` is bounded to a specific external input |

## The selection escape hatch

The selection escape hatch is the rule that stops `rnd-judge-proposal` from judging a field it would have to invent. A *selection* question ("what should we use for auth?") is a `rnd-judge-proposal` verdict only when the realistic candidate field is **bounded** (roughly five or fewer real options) and the **criteria are knowable** enough to judge — the candidates are *discovered* from a real market, not *invented*.

When the field cannot be bounded without inventing options, or the criteria are unclear, **return a Hold and name the skill that can resolve it**:

- Defined solution brief, but candidates need concrete development → `rnd-develop-rivals`.
- Field too open to enumerate → Hold → `rnd-generate-ideas` to enumerate the candidates → return the shortlist requirement to the caller.
- Criteria unclear / unstated requirements → Hold → `rnd-develop-idea` to bring them out → return the missing criteria to the caller.

Running a verdict on an unbounded field turns `rnd-judge-proposal` into disguised requirements discovery — the escape hatch is what keeps it a judgment skill.

## Universal grounding (designed-in, deferred)

`rnd-judge-proposal` grounds against the project's available context, and "project" includes a non-code folder (docs, decks, markdown, data), not only a git repo. The only case out of scope is *no local material at all* — a pure user-described situation with nothing to ground against. Treat that as out of scope: return the missing project context under the skill body's interaction rule, rather than dispensing generic advice dressed as a POV.
