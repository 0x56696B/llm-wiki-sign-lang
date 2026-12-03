# sign-lang — Fork Decisions

<!-- ADR format: append-only, never rewrite -->

## 2026-08-13 — `sha:` is computed over the document body, before the file enters the vault
**Decision:** The `sha:` value on `@doc` (and `@canon`) is computed as a hash of the
document's own body content, and that hash is computed before the file is written into
the vault — not deferred to a later compile step.
**Context:** Step 1 of the spec walkthrough (`@doc`) used `sha:pending` as a placeholder.
Upstream SIGN treats `sha:` as the hash of the compiled artifact, produced by a separate
build pipeline after authoring (§9.3: "SIGN is never authored directly").
**Reasoning:** Our fork authors SIGN directly into the vault with no separate compile step.
Without a build pipeline to hash the artifact after the fact, the hash must be computed at
write-time, from the body being written, or `sha:pending` never resolves to a real value.
**Consequences:** Every future `@doc`/`@canon` line minted in this vault computes its `sha:`
from the document body immediately before the write, not from a downstream compiled bundle.

## 2026-08-13 — `@links` targets are written as Obsidian wikilinks
**Decision:** `@links` targets are written `[[ID]]` instead of a bare `ID` —
`@links [[STARTER-001]]` instead of `@links STARTER-001`.
**Context:** Step 2 of the spec walkthrough (`@links`). Upstream SIGN authored a plain
comma-separated ID list; our first draft bolted a separate `# Vault link: [[ID]]` comment
onto the header to get a real Obsidian backlink alongside it.
**Reasoning:** One relationship, one declaration. Wrapping the ID in `[[...]]` inside
`@links` itself gives the SIGN-level edge and the vault-level backlink from a single line,
instead of keeping two representations of the same fact in sync by hand.
**Consequences:** The separate `# Vault link: [[ID]]` comment convention is retired for
`@links` in every document authored from this point forward. Multi-target form becomes
`@links [[ID-A]], [[ID-B]]`. `canon/CONC-001`, `CONC-002`, `BEE-001`, `BEE-002` (authored
before this decision) still use the retired comment convention and are not migrated by
this entry — they stay as prior art until touched for another reason. Any other sigil
naming a document ID as a bare token (`@xwalk` targets, `@rel` schema declarations naming
entity types, not doc IDs) is unaffected — this decision is scoped to `@links`.

## 2026-08-13 — `canon/CONC-*` and `canon/BEE-*` migrated to wikilink `@links`
**Decision:** `canon/CONC-001`, `CONC-002`, `BEE-001`, `BEE-002`, `canon-index.md`, and
`apiary-index.md` are migrated to `@links [[ID]]`, removing their `# Vault link: [[ID]]`
comment lines and title-line link lists.
**Context:** The prior entry deliberately left these documents unmigrated as prior art.
**Reasoning:** A single retired convention still living in half the vault is worse than a
one-time migration — every document now speaks the current standard, with no reader having
to know which era a given file was authored in.
**Consequences:** No document in this vault uses the retired `# Vault link:` comment form
anymore. Any new document copies `@links [[ID]]` directly; there is no second pattern left
to accidentally imitate.

## 2026-08-13 — `@reviewed` removed from the fork
**Decision:** `@reviewed` is dropped. `@cycle` remains.
**Context:** Step 5 of the spec walkthrough. Upstream pairs `@cycle` (review cadence) with
`@reviewed` (last-reviewed date) so staleness can be computed from the two together.
**Reasoning:** Nothing in this fork's authoring model updates `@reviewed` on review — there
is no review workflow attached to it yet, so it was a date nobody was maintaining. A field
no process keeps current is worse than no field.
**Consequences:** `@doc` documents in this vault no longer carry `@reviewed`. Removed from
`RECIPE-001`, `STARTER-001`, `CONC-001`, `CONC-002`, `BEE-001`, `BEE-002`. If a review
workflow is added later, it comes back with a process that actually writes to it.

## 2026-08-13 — `sha:` becomes `sha1:<hex>`, computed by `tools/compute-sha.mjs`
**Decision:** The placeholder is `sha1:pending` at authoring time, formatted `sha1:<hex>`
once resolved (SHA-1, lowercase hex, 40 characters) — never the bare `sha:` field.
**Context:** Step 6 (`@canon`), building on the ADR1 decision that `sha:` is computed at
write-time. ADR1 established *when*; this establishes *how* and *with what algorithm*.
**Reasoning:** "Computed before entering the vault" needs an actual mechanism, not a
convention someone remembers to follow by hand. `tools/compute-sha.mjs` normalizes the
existing sha token to a fixed placeholder, hashes the resulting file body with SHA-1, and
writes the digest back — deterministic, and never hashes over its own output.
**Consequences:** Every `@doc`/`@canon` line in this vault now reads `sha1:<hex>`, applied
via `node tools/compute-sha.mjs <file>...`. Any document still showing `sha1:pending` has
not been run through the preprocessor and is not considered committed.

## 2026-08-13 — `@props` removed from the fork
**Decision:** `@props` is dropped. `@def` and `@rules` remain, alongside every other sigil.
**Context:** Reviewing whether `@def`/`@props`/`@rules` fit the vault's actual document
genres — decision records, meeting notes, work-in-progress status. `@def` fits (the
"Decision:" statement); `@rules` fits (follow-up action items); `@props` fits neither.
**Reasoning:** `@props` names static, enumerable facets of a *recurring concept* — useful
for `sourdough-bread` or `hive-colony`, where many future instances share the same facets.
Decisions and meetings are episodic, one-time events with no recurring instance to compare
facets against. A sigil built for concepts doesn't bend into a sigil for events; better to
drop it than keep a block every future `adr`/`pln`-style document would leave empty or fake.
**Consequences:** `@props` removed from `RECIPE-001`, `STARTER-001`, `CONC-001`, `CONC-002`,
`BEE-001`, and `examples/07-vocab-def-include-exclude.md` (renamed from
`07-vocab-def-props-include-exclude.md`). All six re-hashed via `tools/compute-sha.mjs`.
Any document needing per-instance facets going forward uses `@attrs` (typed, data-layer
fields) instead — `@props` never had a load-bearing purpose `@attrs` didn't already cover
for anything except the recurring-concept documents it was designed for.

## 2026-08-13 — `@rel`, `@xwalk`, `@attrs` removed from the fork
**Decision:** `@rel`, `@xwalk`, `@attrs required`, and `@attrs optional` are dropped.
`@edges` remains.
**Context:** Checking whether `@rel`/`@edges`/`@xwalk`/`@attrs` fit the vault's actual
document genres (decision records, meeting notes, work status). `@edges` and `@attrs`
fit; `@xwalk` fits rarely; `@rel` doesn't fit at the per-document level at all — it is
schema-level and belongs once per entity class, not repeated in every instance document,
and a decision/meeting record *is* its own instance with no separate class to schematize.
An advisory correctly flagged that relocating `@vocab`/`@rel` to one shared schema doc
would break §9.3 ("`@vocab` must define every predicate used in `@rel` or `@edges` within
the same document") unless the rule were explicitly relaxed. Removing `@rel` outright
avoids that relaxation entirely — there is no cross-document schema to keep in sync.
**Reasoning:** Keeping three sigils that either don't fit the genre (`@rel`) or only fit
occasionally (`@xwalk`) or duplicate what `@edges`/`@attrs` already cover, for the sake of
spec completeness, is the same mistake `@props` and `@reviewed` were. `@edges` alone can
carry every relationship fact `@rel` schematized, just without pre-declaring the schema;
`@vocab`'s prose description is where predicate symmetry now lives instead of a formal
`<=>` declaration.
**Consequences:** Removed from `RECIPE-001`, `STARTER-001` (also lost its only `@vocab`
entry, now orphaned), `CONC-001` (same), `CONC-002` (`@rel` only, `@vocab`/`@edges` kept),
`BEE-001` (`@rel`/`@attrs`; the `requires_care_from` `@vocab` entry also removed, orphaned
with no edge left using it), `BEE-002` (`@xwalk`). `examples/08-rel-edges-xwalk-attrs.md`
renamed to `examples/08-edges.md`, showing `@edges` alone. All six re-hashed. The
remaining full sigil set: `@doc`, `@links`, `@anchor`, `@cycle`, `@canon`, `@summary`,
`@vocab`, `@def`, `@include`, `@exclude`, `@rules`, `@boundary`, `@constraints`,
`@cluster`, `@infer`, `@edges`, `@disallowed`, `@phases`, `@status`, `@reserved`.
