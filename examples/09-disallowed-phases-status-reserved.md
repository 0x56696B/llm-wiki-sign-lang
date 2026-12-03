# Examples — @disallowed, @phases, @status, @reserved
# Standalone fragments, in the style of upstream examples/*.sign, this fork's conventions.
# New subject: an incident-response record. None of these four sigils need a predicate
# vocabulary, so no @vocab prerequisite this time.

# --- @disallowed ---
# Prohibited patterns for a valid instance — distinct from @exclude, which says what isn't
# this concept at all. An incident record is still a valid incident even if someone violates
# these; it's just a governance failure when they do.

@disallowed
  ! paging the on-call engineer for informational-only alerts
  ! closing an incident before the postmortem action items are filed


# --- @phases ---
# Lifecycle plan with [done]/[next]/[later] tokens — the incident's own progress, distinct
# from any operational @rules a runbook might carry.

@phases
  detection   [done]  | alert fired and acknowledged within SLA
  mitigation  [done]  | traffic rerouted away from the failing region
  root-cause  [next]  | identify the triggering deploy or config change
  postmortem  [later] | publish the writeup and file action items


# --- @status ---
# Current-state key:value snapshot. Not history, not a rule — just where things stand now.

@status
  severity           | SEV2
  incidentCommander   | on-call:jordan
  lastUpdate           | 2026-08-13T14:00:00Z
  nextUpdateDue        | 2026-08-13T16:00:00Z


# --- @reserved ---
# Forward roadmap sigils, named but not specified. Never auto-generated — a human decision
# about what's coming, not yet how it works.

@reserved
  @escalation # automatic severity-escalation rule block (v2)
  @runbook    # linked runbook execution trace (v2)
