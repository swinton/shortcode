# 002 — Make Blueprint operations discoverable and safe to approve

| Field | Value |
| --- | --- |
| Platform and category | Render · CLI and agent workflows |
| Status | Revised after Experiment 002 |
| Confidence and rationale | An operator completed one CLI sync. First-time provisioning and competing plans remain untested. |
| Related thesis goal | [Make releases equally accessible to humans and agents](../../THESIS.md#hypothesis) |

## Problem and developer impact

Our original proposal asked for a programmatic way to apply Blueprint
changes. We missed an existing CLI path. On v2.36.0, the ordinary
Blueprint help listed only validation. The early-access group exposed
creation, planning, approval and updates. An operator successfully used
planning and approval to attach a production domain.

That changes the question for an agent. Can it discover the supported
commands for its installed version, identify what a human authorized,
and verify completion? The CLI we inspected accepts a Blueprint ID and
approves its **newest** sync. If someone creates a second plan during
review, the agent needs a way to ensure it applies the reviewed change.
We observed no competing plan in this run.

## Desired experience

From the standard help, a human or agent can discover which operations
are available and what permissions they need. Both can inspect the same
plan, approve that exact revision and follow the sync to a terminal state.

## Possible improvements

- **Discovery.** [CLI v2.45.0](https://github.com/render-oss/cli/blob/v2.45.0/cmd/root.go)
  already registers these commands in the ordinary Blueprint group.
  Check whether help also makes prerequisites and workspace eligibility clear.
- **Approval.** Let callers supply the reviewed sync ID or expected revision
  and reject approval if the plan has changed. Include the affected resources
  in a machine-readable diff.
- **Verification.** Make it easy to follow the approved sync from the CLI
  and distinguish accepted, completed and failed operations.

## Open questions

- Can a new project complete its first sync using only the CLI after Git
  provider consent? What permissions or manual steps are required?
- What happens if a newer plan appears before approval?
- Can SDK clients perform and observe the same operations?

## Evidence

The [revised finding](../findings.md#render-blueprint-provisioning) compares
the original interface review with [Experiment 002](../experiments/2026-12-19-production-domain.md).
[Opportunity 003](003-blueprint-sync-status.md) covers cases where a sync
continues to report that work is pending.
