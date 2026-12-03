# llm-wiki-sign-lang

A one-day experiment (2026-08-13): an LLM-native Obsidian wiki where every page is written in a forked, reduced subset of the SIGN spec (a sigil-based structured document format, for example `@doc`, `@links`, `@edges`).

**Status: abandoned.** The experiment stopped after one day. The real wiki now uses a plain YAML-frontmatter schema, not SIGN.

## The idea

An agent should read and write wiki pages the way it reads and writes code: through typed, addressable structure, not prose it must re-interpret each time. SIGN supplies the structure (sigils, typed relationships, inference rules, provenance). Obsidian supplies storage, the backlink graph, and a human view of the same files. OMP's `vault://` interface bridges the two.

The wiki is not the governed corpus the SIGN spec describes. It is a lighter variant. Pages are authored once, directly in SIGN, with no separate Markdown source and no build step. This departs from the spec's own rule (§9.3: "SIGN is never authored directly"). On that day the folder was the vault root for an OMP agent.

## What the fork changed vs upstream SIGN v1.0

Sigils: 20 remain, down from upstream's 24.

| Change | Item | Reason in short |
|---|---|---|
| removed | `@reviewed` | no process kept it current; `@cycle` stays |
| removed | `@props` | fits recurring concepts, not episodic docs |
| removed | `@rel` | schema-level, not per-instance |
| removed | `@xwalk` | rarely useful outside recurring concepts |
| removed | `@attrs required`, `@attrs optional` | went with `@rel` and `@xwalk` |
| kept | `@edges` | carries relationship facts with no schema pre-declaration |
| renamed | `##` agent summary to `@summary` | now a real sigil |

Syntax changes:

- `@links` targets are Obsidian wikilinks: `@links [[STARTER-001]]`, not `@links STARTER-001`.
- `sha:` becomes `sha1:<hex>`, hashed over the document body by `tools/compute-sha.mjs`.
- Documents are authored directly into the vault, with no compile step.

Full reasoning is in [decisions.md](decisions.md).

## Repo layout

- `spec-fork-summary.md`: compact "what changed" index of the fork. Rewritten freely.
- `decisions.md`: append-only ADR log with context, reasoning, and consequences.
- `ideas/llm-wiki-on-sign.md`: the concept note (status `draft`).
- `canon/`: Layer 2 documents plus two Layer 1 indexes.
  - `CONC-001`, `CONC-002`: concept standards on API versioning and backward compatibility.
  - `BEE-001`: beekeeping hive-colony standard (`@def`, `@rules`, `@constraints`, `@infer`, `@edges`).
  - `BEE-002`: apiary expansion plan (`@phases`, `@status`, `@reserved`).
  - `canon-index.md`, `apiary-index.md`: `@canon` index files listing documents with `@summary` lines.
- `walkthrough/`: one sourdough bread recipe document, `RECIPE-001`, grown one sigil at a time in labeled steps numbered 1 to 20 (steps 5 and 6 are absent from the file). `STARTER-001` (levain starter) is its link target. `walkthrough-index.md` is the index.
- `examples/`: standalone sigil fragments. `07` covers `@vocab`, `@def`, `@include`, `@exclude`. `08` covers `@edges` (software components). `09` covers `@disallowed`, `@phases`, `@status`, `@reserved` (incident record).
- `tools/compute-sha.mjs`: SHA-1 preprocessor for SIGN documents.
- `.obsidian/`: Obsidian vault settings.

The bee and sourdough documents are sample content used to exercise the sigils. They are not a real knowledge base.

## Tool usage

```
node tools/compute-sha.mjs <file> [<file> ...]
```

For each file, the script:

1. Finds the single `sha:pending`, `sha1:pending`, or `sha1:<40 hex>` token (on an `@doc` or `@canon` line). It throws if none exists.
2. Replaces the token with a fixed placeholder of 40 zeros.
3. Hashes the whole file with SHA-1.
4. Writes `sha1:<hex>` back into the file in place and prints `<file>: sha1:<hex>`.

The hash never covers its own output. Running with no arguments prints a usage line and exits 1. Per `decisions.md`, a document showing `sha1:pending` is not considered committed.

## Open questions and why it stopped

- Page-type vocabulary is undecided for `ideas/`, `_handoffs/`, `tasks/`, and loose plan files. The existing types (`ref|std|pol|adr|pln|gls`) were not designed for them.
- No validator exists. Every compliance claim is a manual read against the spec text.
- The 50-60% token reduction is upstream's claim, measured on their domain. It is not verified for this fork's documents.
