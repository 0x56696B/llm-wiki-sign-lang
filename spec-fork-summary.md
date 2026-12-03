# sign-lang — Fork Summary

Quick-reference view of `decisions.md`. That file is the authoritative, append-only ADR
log with full context/reasoning/consequences per entry — read it for the "why." This file
is a compact "what changed" index, rewritten freely as decisions accumulate.

## Sigil changes vs. upstream SIGN v1.0

| Sigil | Status | Note |
|---|---|---|
| `@reviewed` | removed | no process kept it current; `@cycle` alone remains |
| `@props` | removed | fits recurring concepts, not episodic docs (decisions, meetings) |
| `@rel` | removed | schema-level; belongs once per entity class, not per instance doc |
| `@xwalk` | removed | fits rarely outside recurring concepts with proliferating legacy names |
| `@attrs required` / `@attrs optional` | removed | went with `@rel`/`@xwalk` in the same pass |
| `@edges` | kept | carries relationship facts directly, no schema pre-declaration needed |
| `##` agent summary | renamed | now `@summary`, a real sigil instead of a Markdown heading |
| everything else | unchanged | `@doc`, `@links`, `@anchor`, `@cycle`, `@canon`, `@vocab`, `@def`, `@include`, `@exclude`, `@rules`, `@boundary`, `@constraints`, `@cluster`, `@infer`, `@disallowed`, `@phases`, `@status`, `@reserved` |

## Syntax changes vs. upstream SIGN v1.0

| Area | Upstream | This fork |
|---|---|---|
| `@links` targets | bare ID (`@links STARTER-001`) | Obsidian wikilink (`@links [[STARTER-001]]`) |
| `sha:` field | hash of a compiled artifact, produced by a build pipeline | `sha1:<hex>`, hashed directly over the document body, computed by `tools/compute-sha.mjs` before the file is considered committed |
| Authoring model | "SIGN is never authored directly" (§9.3) — compiled from Markdown | authored directly into the vault, no compile step |

## Open, not yet decided

- Page-type vocabulary for `ideas/`, `_handoffs/`, `tasks/`, and loose plan files — none of
  `ref\|std\|pol\|adr\|pln\|gls` was designed for them. Flagged in `ideas/llm-wiki-on-sign.md`,
  never revisited.
- No validator exists. Every compliance claim made so far is a manual read against the
  spec text, not a tool-checked pass.
- Token-efficiency claims (50-60% reduction) are upstream's, measured on their domain —
  not independently verified for this fork's actual documents.

## Current full sigil set

`@doc`, `@links`, `@anchor`, `@cycle`, `@canon`, `@summary`, `@vocab`, `@def`, `@include`,
`@exclude`, `@rules`, `@boundary`, `@constraints`, `@cluster`, `@infer`, `@edges`,
`@disallowed`, `@phases`, `@status`, `@reserved` — 20 sigils, down from upstream's 24.
