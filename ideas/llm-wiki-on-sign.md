# Idea — LLM Wiki on Obsidian + SIGN

An LLM-native wiki, built on Obsidian, addressed through OMP's `vault://` interface. Every
document in it is structured with a modified subset of the SIGN spec, instead of plain prose.

## Concept

An agent reads and writes wiki pages the way it reads and writes code: through typed,
addressable structure, not through prose it has to re-interpret each time. SIGN already
supplies that structure — sigils, typed relationships, inference rules, provenance — for a
governed knowledge graph. Obsidian already supplies the storage, the backlink graph, and a
human-friendly view onto the same files. `vault://` is the bridge: it lets an agent read a
page, follow its links, and write a new one, all inside the vault an editor also renders.

Neither half is sufficient alone. SIGN with no vault is a spec with no place to live.
A vault with no SIGN is prose an agent has to guess the shape of.

## Shape

The wiki is not the SIGN corpus described in the spec (a governed skills ontology with a
compile pipeline and SHA-pinned bundles). It's a lighter-weight, directly-authored variant:
pages are written once, in SIGN, straight into the vault — no separate Markdown source, no
build step, no canon-index/canon-bundle split. That's the deliberate departure from the
spec's own authoring model (§9.3: "SIGN is never authored directly"), and the first thing
the fork needs to state as a decision, not inherit as a given.

## Status

`draft` — concept fixed. Fork of the spec, and the page-type vocabulary the wiki actually
needs, not yet written.
