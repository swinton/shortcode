# Release findings

The [application release thesis](../THESIS.md) asks whether humans and
agents can repeatedly release a stateful application without interruption.
No hosted release findings have been established yet.

## Local baseline

The [local test run](release.md#local-evidence-2026-12-19) showed that
scheduled replenishment restored capacity after 401 allocations while
the second database's counts stayed unchanged. No deployment occurred
during that run, so continuity across a revision change remains untested.

## Recording findings

For each conclusion, link the supporting [experiment records](experiments/),
identify the environments and revisions it applies to, and describe any
contradictory evidence or limits on what can be inferred.
