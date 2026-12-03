# Layer 2 — Full Document: RECIPE-001
# SIGN spec walkthrough — subject: a sourdough bread recipe.
# One real document, grown one sigil at a time, in canonical block order.
# Per §10.1, only line-initial "#" is a comment — every marker below is its own line.

# step 1: @doc
@doc RECIPE-001 [std, active, agents] v1 sha1:10e95f079ea45f97acfe26846524f8d34c487762
# step 2: @links
@links [[STARTER-001]]
# step 3: @anchor
@anchor [src:bake-log]
  + walkthrough/bake-photos/**
# step 4: @cycle
@cycle 180d

# step 7: @vocab
@vocab
  depends_on | recipe cannot be executed without the target present
  produces   | recipe yields the target as its finished output
  pairs_with | recipe and dish are commonly served together; symmetric

# step 8: @def
@def sourdough-bread
  A bread leavened solely by a wild-yeast and lactobacillus starter, given a long bulk
  fermentation and proof, and baked at high heat to develop an open crumb and a thick,
  blistered crust. Identity is independent of any single baker's exact formula.

# step 9: @include
@include
  ? leavened solely by a wild-yeast and lactobacillus starter
  ? bulk fermentation and proof measured in hours, not minutes
  ? crumb and crust characteristic of naturally leavened bread

# step 10: @exclude
@exclude
  ! commercial-yeast quick breads
  ! breads using commercial yeast and starter together as primary leavening
  ! non-bread baked goods such as crackers or cakes

# step 11: @rules
@rules
  1. Feed the starter 4-12 hours before mixing until it doubles and passes the float test.
  2. Autolyse flour and water 30-60 minutes before adding starter and salt.
  3. Bulk ferment at 24-27C until the dough has risen 50-75% with visible aeration.
  4. Cold-retard the shaped loaf 12-18 hours before baking.

# step 12: @boundary
@boundary
  RECIPE-001 governs the dough and bake process only. Starter husbandry is owned by
  STARTER-001; packaging and storage guidance are out of scope for either document.

# step 13: @constraints
@constraints
  sourdough-bread
  mutex: leavening=wild-starter AND leavening=commercial-yeast
  requires: starterFloatTest=Pass when bulkFermentStart=true
  forbids: bulk-ferment temperature > 30C
  enforced-by: bake-process-governance

# step 14: @cluster
@cluster technique:crust-development [type:capability, threshold:all]
  behavior:steam-injection + behavior:high-heat-initial-bake + behavior:scoring
  [str:0.85, status:validated, src:baker-sme]

# step 15: @infer
@infer crumb-outcome-prediction
  applies-to: bake
  when: bake.hydrationRatio > 0.75
  and: bake.bulkFermentTime = Extended
  then: bake.crumbOpenness = High
  confidence: derived
  src: bake-model-v1

# step 16: @edges
@edges recipe:sourdough-bread
  recipe:sourdough-bread depends_on starter:levain-primary
    [str:0.95, conf:high, status:validated, type:asserted, src:sme]
  recipe:sourdough-bread produces loaf:sourdough-boule
    [str:0.9, conf:high, status:validated, type:asserted, src:sme]
  recipe:sourdough-bread pairs_with dish:soup-stew
    [str:0.6, conf:medium, status:proposed, type:inferred, rule:pairing-miner-v1]
  dish:soup-stew pairs_with recipe:sourdough-bread
    [str:0.6, conf:medium, status:proposed, type:inferred, rule:pairing-miner-v1]

# step 17: @disallowed
@disallowed
  ! substituting commercial yeast while still labeling the loaf sourdough
  ! skipping the float test and proceeding to bulk ferment

# step 18: @phases
@phases
  starter-qualification  [done]  | confirm starter passes float test across 3 consecutive feeds
  recipe-baseline        [done]  | bake and document the baseline 75% hydration boule
  high-hydration-trial   [next]  | trial 85% hydration with extended bulk ferment
  seasonal-flour-variant [later] | adapt recipe for winter ambient-temperature bulk ferment

# step 19: @status
@status
  lastBakeDate      | 2026-08-10
  lastCrumbOpenness | High
  starterHealth     | Active
  nextScheduledBake | 2026-08-20

# step 20: @reserved
@reserved
  @pairing
  # structured dish-pairing recommendation block (v2)
  @nutrition
  # per-slice nutritional estimate attach point (v2)
