# Release findings

The [application release thesis](../THESIS.md) asks whether humans and
agents can repeatedly release a stateful application without interruption.
The records below distinguish initial provisioning from changes to a live service.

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

## Render Blueprint provisioning

**Preliminary interface review, 2026-12-19.** Both Shortcode Blueprints
passed [validation](setup.md). In Render CLI v2.36.0, `render blueprints
--help` listed only `validate`. The [public API specification](https://api-docs.render.com/openapi/render-public-api-1.json)
and [Python SDK at the reviewed revision](https://github.com/render-oss/sdk/tree/a0d8b7980271a88a9c979fda7acad4f534b6be7d/python/render/public_api/api/blueprints)
also exposed listing, retrieval, updates, disconnection and sync history.
We found no published operation to create a Blueprint from a repository
or approve its first sync in those interfaces.

**Correction after [Experiment 002](experiments/2026-12-19-production-domain.md).**
We overlooked the early-access command group in the same CLI installation.
`render ea blueprints --help` listed create, plan, approve and update.
The operator successfully planned and approved a sync on an existing
production Blueprint. We verified its terminal status through the API.
This corrects our CLI assessment. First-time creation and equivalent
SDK operations remain untested.

The domain change took effect without a new web, worker or cron deploy.
The Blueprint and service revisions therefore differed by design.
Check sync history for configuration and live deploys for running code.
[Opportunity 002](opportunities/002-programmatic-blueprint-lifecycle.md)
now focuses on discovery and approval of the intended plan.

## Render sync and service status

In [Experiment 001 on Render staging](experiments/2026-12-19-render-staging.md),
the initial sync still reported `running` after Render provisioned a
full preview for PR #14. The Dashboard identified web service creation
as the pending step. Independently, the application
issued codes and replenished inventory. Sync status alone could not
tell the operator whether the application was usable. Application checks
alone could not confirm completion of all provisioning work.

We have no evidence that the controller missed an event or stopped
observing resources. The diagnostic gap is that we could not tell what
the operation was waiting for. [Opportunity 003](opportunities/003-blueprint-sync-status.md)
addresses that gap even if this proves to be an isolated anomaly.

## Preview value for documentation changes

[PR #14](experiments/2026-12-19-render-staging.md#pr-14-preview)
changed only Markdown outside the deployed application. A four-resource
preview gave us useful evidence about provisioning during a pending sync,
but it could not validate the edited prose or links.

**Hypothesis.** For similar PRs, reviewing the rendered Markdown and
checking links could provide sufficient coverage while avoiding a full
stack. We measured neither incremental cost nor review time.

[Render’s preview controls](https://render.com/docs/preview-environments)
(reviewed 2026-12-19) include `[skip preview]` in a PR title and build
filters on each service. Our [staging Blueprint](../render.yaml) enables
automatic previews without filters. Before changing that default, compare
a docs-only PR with a mixed docs and application PR. Check that only the
latter creates a preview and record any missed checks or manual steps.

## Recording findings

For each conclusion, link the supporting [experiment records](experiments/) or reviewed sources,
identify the environments and revisions it applies to, and describe any
contradictory evidence or limits on what can be inferred.
