# Layer 2 — Full Document: CONC-002 Backward Compatibility
# Retrieved on demand via get_canon_doc("CONC-002")

@doc CONC-002 [std, active, agents] v1 sha1:9a9ff01197cf9f42b041f6b33372c00ffca5b114
@links [[CONC-001]]
@cycle 180d

@vocab
  depends_on | subject cannot be upheld as a guarantee without target present

@def backward-compatibility
  A guarantee that a new revision of a contract continues to satisfy every consumer built
  against an earlier revision, without requiring consumer-side changes. Upheld only when the
  contract exposes a mechanism consumers can use to distinguish revisions.

@include
  ? an old client continues to function against a new server without modification
  ? the guarantee is scoped to a stated deprecation window

@exclude
  ! a client that must be updated to keep working
  ! an internal refactor with no externally observable contract

@edges concept:backward-compatibility
  concept:backward-compatibility depends_on concept:api-versioning
    [str:0.9, conf:high, status:validated, type:asserted, src:sme]
