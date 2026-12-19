# Release findings

The [application release thesis](../THESIS.md) asks whether humans and
agents can repeatedly release a stateful application without interruption.
No hosted release findings have been established yet.

## Local baseline

The [local test run](release.md#local-evidence-2026-12-19) showed that
scheduled replenishment restored capacity after 401 allocations while
the second database's counts stayed unchanged. No deployment occurred
during that run, so continuity across a revision change remains untested.

## Render preview scope

**Preliminary configuration review, 2026-12-19.** The
[staging Blueprint](../render.yaml) enables automatic previews and the
[production Blueprint](../render.production.yaml) disables them. Both
declare the same four component types and repeat the build, migration
and startup commands.

Render's [Blueprint reference](https://render.com/docs/blueprint-spec)
describes project environments and a top-level `previews.generation`
setting. We found no documented selector for one project environment
in the [full-stack preview guide](https://render.com/docs/preview-environments).
Separate files give us explicit preview boundaries at the cost of
maintaining shared settings twice. We have not tested whether a single
Blueprint could meet the same requirement. See [opportunity 001](opportunities/001-preview-environment-scope.md).

## Recording findings

For each conclusion, link the supporting [experiment records](experiments/) or reviewed sources,
identify the environments and revisions it applies to, and describe any
contradictory evidence or limits on what can be inferred.
