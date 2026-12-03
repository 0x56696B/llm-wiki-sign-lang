# Layer 2 — Full Document: CONC-001 API Versioning
# Retrieved on demand via get_canon_doc("CONC-001")

@doc CONC-001 [std, active, agents] v1 sha1:19c32122708c43291d0de92d14d2ed147f357ca0
@links [[CONC-002]]
@cycle 180d

@def api-versioning
  Explicit identification of a distinct, non-breaking-compatible revision of an API contract,
  communicated to consumers through a version identifier. Enables producers to evolve a
  contract while consumers continue operating against a known, stable revision.

@include
  ? a version token is part of the request or response contract
  ? producers can run multiple versions concurrently
  ? consumers can pin to a specific version

@exclude
  ! internal build or commit identifiers not exposed to consumers
  ! a single mutable contract with no version discrimination

