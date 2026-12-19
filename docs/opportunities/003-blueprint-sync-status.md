# 003 — Make Blueprint sync status explainable and recoverable

| Field | Value |
| --- | --- |
| Platform and category | Render · Provisioning status |
| Status | Preliminary |
| Confidence and rationale | One observed discrepancy. Cause and recurrence remain unknown. |
| Related thesis goal | [Observable and recoverable release steps for humans and agents](../../THESIS.md#desired-developer-experience) |

## Problem and developer impact

The Dashboard showed web service creation in progress while the deploy
was live and clients were receiving codes. An operator had to compare the
sync step with service logs. An agent polling sync history alone could
keep waiting or attempt unnecessary recovery.

A live web process establishes that it can serve requests. The Blueprint
might still have a legitimate outstanding condition. Neither view told us
which condition remained unsatisfied.

Render also provisioned a full preview for [PR #14](https://github.com/swinton/shortcode/pull/14)
while the original staging sync still reported `running`. All three preview
processes reported the PR revision and the preview had its own database.
The pending step did not block this preview. Whether another sync of
staging itself could proceed remains unknown.

## Desired experience

A human or agent inspecting a running sync can answer three questions.
What is still pending and when was it last checked? Which operations can
proceed independently? Is it safe to wait, retry or escalate?

## Possible improvements

- Expose the pending condition, affected resource, last observation and
  next check in both the Dashboard and API. Flag unusually long waits.
- Recheck outstanding operations against current resource state. If all
  completion conditions hold, finalize the operation. Otherwise explain
  what is blocking it and provide a safe way to resume without duplicating
  resources or replaying completed steps.

## Open questions

- Did a prerequisite remain unresolved, or did the displayed state lag?
- Can a later sync proceed while the first is still running?
- Does production exhibit the same delay? Even if it never recurs, could
  an operator diagnose this case from the sync record alone?

## Evidence

[Experiment 001](../experiments/2026-12-19-render-staging.md) and the
[staging finding](../findings.md#render-sync-and-service-status) cover
the initial provisioning run. [Opportunity 002](002-programmatic-blueprint-lifecycle.md)
addresses initiating a sync. This brief concerns how to tell when it ends.
