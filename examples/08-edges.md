# Examples — @edges
# Standalone fragment, in the style of upstream examples/*.sign, this fork's conventions.
# Subject: a software component, not a recipe — showing the sigil holds up identically
# over a programming domain as it did over sourdough-bread.
#
# @rel, @xwalk, and @attrs are removed from this fork (see decisions.md). Symmetry that
# @rel used to declare formally now lives only in @vocab's prose description below.

# --- @vocab ---
# Prerequisite for @edges: every predicate used below must be declared here first.

@vocab
  depends_on     | component cannot function without the target present
  protects       | component enforces access control in front of the target
  conflicts_with | components cannot both be active in the same request pipeline; symmetric


# --- @edges ---
# Instance-level: actual edges between named objects. Both directions of the symmetric
# conflicts_with predicate are present, matching its "symmetric" note in @vocab above —
# with @rel gone, @vocab's prose is now the only place that symmetry is recorded at all.

@edges component:auth-middleware
  component:auth-middleware depends_on component:token-verifier
    [str:0.95, conf:high, status:validated, type:asserted, src:sme]
  component:auth-middleware protects route:api-admin-panel
    [str:0.9, conf:high, status:validated, type:asserted, src:sme]
  component:auth-middleware conflicts_with component:legacy-basic-auth
    [str:0.8, conf:medium, status:proposed, type:inferred, rule:pipeline-conflict-miner-v1]
  component:legacy-basic-auth conflicts_with component:auth-middleware
    [str:0.8, conf:medium, status:proposed, type:inferred, rule:pipeline-conflict-miner-v1]
