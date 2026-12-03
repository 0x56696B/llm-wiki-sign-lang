# Examples — @vocab, @def, @include, @exclude
# Standalone fragments, in the style of upstream examples/*.sign, updated for this fork's
# conventions (wikilink @links, sha1: hashes, no @reviewed, @summary instead of ##).
# Subject stays the sourdough-bread recipe from walkthrough/RECIPE-001.md for continuity.

# --- @vocab ---
# Every predicate later used in @rel / @edges must be declared here, in the same document.

@vocab
  depends_on | recipe cannot be executed without the target present
  produces   | recipe yields the target as its finished output
  pairs_with | recipe and dish are commonly served together; symmetric


# --- @def ---
# One canonical definition, written as continuous prose, not bullets.

@def sourdough-bread
  A bread leavened solely by a wild-yeast and lactobacillus starter, given a long bulk
  fermentation and proof, and baked at high heat to develop an open crumb and a thick,
  blistered crust. Identity is independent of any single baker's exact formula.


# --- @include / @exclude ---
# A matched pair: @include admits, @exclude fences out near-misses. Neither is sufficient
# alone — @include admits too broadly without @exclude closing the specific look-alikes.

@include
  ? leavened solely by a wild-yeast and lactobacillus starter
  ? bulk fermentation and proof measured in hours, not minutes
  ? crumb and crust characteristic of naturally leavened bread

@exclude
  ! commercial-yeast quick breads
  ! breads using commercial yeast and starter together as primary leavening
  ! non-bread baked goods such as crackers or cakes
