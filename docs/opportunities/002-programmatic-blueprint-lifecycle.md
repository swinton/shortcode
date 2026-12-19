# 002 — Programmatic Blueprint lifecycle management

| Field | Value |
| --- | --- |
| Platform and category | Render · Infrastructure provisioning |
| Status | Preliminary |
| Confidence and rationale | Medium. We reviewed the published interfaces. The staging run has no programmatic comparison yet. |
| Related thesis goal | [Make the release workflow equally accessible to humans and agents](../../THESIS.md#hypothesis) |

## Problem and developer impact

An agent can validate [Shortcode's staging Blueprint](../../render.yaml)
and report the four planned resources. To create the Blueprint and approve
its first sync, our documented workflow then sends the operator to the
Dashboard. Even after the operator authorizes the plan, the agent has no
documented command to apply it.

Creating services and PostgreSQL individually through the API would leave
us responsible for wiring them together and keeping that logic aligned
with the YAML. We have not built or measured that workaround.

## Desired experience

A developer or agent can use the CLI, SDK or API to connect a repository,
branch and Blueprint path to the intended workspace. The operator can
review the proposed resources, revisions and costs before approving the
first sync. The agent can then apply the approved plan, follow progress
and report failures without switching tools or duplicating the Blueprint.

## Possible improvements

- **First sync.** Expose Blueprint creation and initial approval through
  the public API, with corresponding CLI commands and SDK methods.
  Return a sync ID so callers can follow the operation.
- **Subsequent changes.** Support the same review and approval flow for
  later syncs. If the source revision changes after approval, require a
  fresh review. Let callers safely resume after a lost response.

## Open questions

- Is there an existing supported onboarding path we missed?
- Which steps require a person for Git provider consent or spending
  approval, and which require one solely to operate the Dashboard?
- With the same Blueprint and permissions, how do elapsed time, manual
  steps and recovery after partial failure compare across interfaces?

## Evidence

The [provisioning finding](../findings.md#render-blueprint-provisioning)
records the CLI, API and SDK review. [Experiment 001](https://github.com/swinton/shortcode/issues/12)
has [initial Dashboard observations](../experiments/2026-12-19-render-staging.md). A programmatic comparison remains open.
