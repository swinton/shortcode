# Infrastructure reconnaissance scorecard

[Roadmap #37](https://github.com/swinton/shortcode/issues/37) · [Pilot and kickoff](fast-lane.md) · [Rating anchors](assessment-template.md#rating-anchors)

**Start with [#44](assessments/2026-12-19-44.md), then [#40](assessments/2026-12-19-40.md).** Establish what is running before deciding whether evidence can stop promotion. [Recommendations](#slow-lane-shortlist) await operator review.

Each section is one investigator’s assignment. Read the linked scope and confidence before comparing ratings. Unknown means insufficient evidence. Partial can cover very different handoffs. No ordinal averages.

## Deployment and recovery

| Capability | Achievability | Simplicity | Agent operability | Safety | Assessment |
| --- | --- | --- | --- | --- | --- |
| [#38](https://github.com/swinton/shortcode/issues/38) Sequential and parallel deployment (pilot) | Partial | Partial | Partial | Partial | [#25 case · Medium confidence throughout](assessments/2026-12-19-38.md) |
| [#39](https://github.com/swinton/shortcode/issues/39) Independent migrations | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-39.md) |
| [#40](https://github.com/swinton/shortcode/issues/40) Readiness and promotion gates | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-40.md) |
| [#41](https://github.com/swinton/shortcode/issues/41) Selective deployment | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-41.md) |
| [#42](https://github.com/swinton/shortcode/issues/42) Partial failure and recovery | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-42.md) |
| [#43](https://github.com/swinton/shortcode/issues/43) Concurrency and resumability | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-43.md) |

## Builds and artifacts

| Capability | Achievability | Simplicity | Agent operability | Safety | Assessment |
| --- | --- | --- | --- | --- | --- |
| [#44](https://github.com/swinton/shortcode/issues/44) Release manifests and provenance | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-44.md) |
| [#45](https://github.com/swinton/shortcode/issues/45) Build and artifact selection | Good | Partial | Good | Partial | [Assessed · eligible targets](assessments/2026-12-19-45.md) |
| [#55](https://github.com/swinton/shortcode/issues/55) Blue-green deployment | Partial | Partial | Partial | Partial | [Inconclusive · routing unknown](assessments/2026-12-19-55.md) |
| [#56](https://github.com/swinton/shortcode/issues/56) Canary and traffic splitting | Unknown | Unknown | Unknown | Unknown | [Inconclusive](assessments/2026-12-19-56.md) |
| [#59](https://github.com/swinton/shortcode/issues/59) Runtime upgrades and scaling | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-59.md) |

## Environment management

| Capability | Achievability | Simplicity | Agent operability | Safety | Assessment |
| --- | --- | --- | --- | --- | --- |
| [#46](https://github.com/swinton/shortcode/issues/46) Templates and inheritance | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-46.md) |
| [#47](https://github.com/swinton/shortcode/issues/47) Preview scope | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-47.md) |
| [#48](https://github.com/swinton/shortcode/issues/48) Environment lifecycle | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-48.md) |
| [#49](https://github.com/swinton/shortcode/issues/49) Seeded preview data | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-49.md) |
| [#54](https://github.com/swinton/shortcode/issues/54) Preview domains | Partial | Partial | Partial | Unknown | [Inconclusive](assessments/2026-12-19-54.md) |
| [#57](https://github.com/swinton/shortcode/issues/57) Stateful maintenance and recovery | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-57.md) |

## Agent operability and fleet management

| Capability | Achievability | Simplicity | Agent operability | Safety | Assessment |
| --- | --- | --- | --- | --- | --- |
| [#50](https://github.com/swinton/shortcode/issues/50) Provisioning, approval and diagnostics | Partial | Partial | Partial | Partial | [Assessed · binding unknown](assessments/2026-12-19-50.md) |
| [#51](https://github.com/swinton/shortcode/issues/51) Configuration drift | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-51.md) |
| [#52](https://github.com/swinton/shortcode/issues/52) Customer instance lifecycle | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-52.md) |
| [#53](https://github.com/swinton/shortcode/issues/53) Fleet rollout and pinning | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-53.md) |
| [#58](https://github.com/swinton/shortcode/issues/58) Credential and configuration rollout | Partial | Partial | Partial | Partial | [Assessed](assessments/2026-12-19-58.md) |

## Survey boundaries

**2026-12-19 · Render · [Shortcode 2f8acf1](https://github.com/swinton/shortcode/tree/2f8acf1).**
Four parallel Codex investigators surveyed 21 questions. The fourth used
a separate Codex task because the coordinator occupied one agent slot.
A separate reviewer challenged the drafts. The coordinator reconciled
the records. Track times cover shared evidence gathering, overlap and
are approximate. They exclude drafting and are not per-question timings.
The sprint took about eight minutes including review and synthesis (23:39 UTC start,
two-hour ceiling). The existing #38 calibration is unchanged. None of
the new material establishes a dependency gate or an independent service
pair for the [notes case](assessments/2026-12-19-38.md).

**Scope.** Read-only repository, CLI help, public documentation, API schema
and GitHub issue review. No hosted inspection or new empirical runs.
Observed claims refer to local inspection or the cited historical run.
Gate assignments describe the inspected path. Proposed checks, risks and
frequency estimates are predictions. Unknown leaves the question open.
No entitlement, deployed policy, cost or live recovery guarantee was verified.

Any follow-up needs [operator selection and approval](slow-lane.md),
[workspace and ownership checks](../setup.md#workspace-check), isolated
targets, cost and action approval, and the [release gates](../release.md).
Verify the assigned URL, environment and revision before probes. Observe
allocations, unique codes, inventory, worker and scheduled cron before,
during and after a change. Stop on failure or uncertainty. On a five-second
timeout stop writes and reconcile counts and logs before any retry.
Production remains paused and requires separate explicit approval.

## What changes the release decision?

- **Readiness has several owners.** [Experiment 001](../experiments/2026-12-19-render-staging.md)
  observed a running sync at least 45 minutes after web deployed. A client
  timed out despite two logged 201s and two issuances. The later 15-second
  run demonstrated refill without clearing the five-second gate. The cause
  remains open. [#40](assessments/2026-12-19-40.md) separates platform
  traffic checks, application observations, agent verification and operator
  promotion. [#50](assessments/2026-12-19-50.md) adds approval identity.
- **Record intent before deciding to resume.** [Experiment 002](../experiments/2026-12-19-production-domain.md)
  changed a domain while service revisions stayed fixed. For [#44](assessments/2026-12-19-44.md)
  record intended changes and holds, actual build IDs or digests, configuration
  sync, schema, fresh component observations and the validation window.
  This gives [#43](assessments/2026-12-19-43.md) a basis for distinguishing
  unfinished work from deliberate differences. [#45](assessments/2026-12-19-45.md)
  offers a conditional selection path. Equal SHAs alone leave provenance open.
- **Recovery depends on what already committed.** [#39](assessments/2026-12-19-39.md)
  separates job execution from migration identity. [#49](assessments/2026-12-19-49.md)
  shows why initial seed timing matters. [#42](assessments/2026-12-19-42.md)
  and [#57](assessments/2026-12-19-57.md) require comparing durable effects
  with acknowledged writes, even when the old service can start.
- **Provisioning and isolation need separate evidence.** [#47](assessments/2026-12-19-47.md)
  distinguishes when a preview starts from what it copies. [#52](assessments/2026-12-19-52.md)
  adds network reachability and retirement checks before any [fleet rollout](assessments/2026-12-19-53.md).
  [#56](assessments/2026-12-19-56.md) remains inconclusive. An external
  routing example establishes neither native weighting nor its absence.

## Slow-lane shortlist

Reviewer order adopted. These are estimated frequencies for this lab.
Run one question at a time. The first is cheapest and informs every
subsequent check. Keep the failed smoke gate open throughout.

| Rank | Assessment | Why now and key uncertainty | Next test | Operator decision |
| --- | --- | --- | --- | --- |
| 1 | [#44](assessments/2026-12-19-44.md) | Every release needs provenance. Configuration already diverged intentionally. Can recovery and promotion distinguish builds today? | Reconstruct one approved environment read-only against intent, including validation times and missing identities. | Pending |
| 2 | [#40](assessments/2026-12-19-40.md) | Every promotion risks confusing healthy web with availability. The failed smoke check makes enforcement urgent before #42. | Give the checker an incorrect expected worker revision. Observe downstream blocking and who stopped it. | Pending |
| 3 | [#45](assessments/2026-12-19-45.md) | Every promotion if eligible. Explicit selection could settle the prerequisite for #20 and fleet pinning before more SHA-only releases. | Confirm access first. If available, build without deploying, advance HEAD and select the retained candidate by ID. Otherwise skip this slot. | Pending |
| 4 | [#42](assessments/2026-12-19-42.md) | Occasional failure, high integrity risk before multi-service #26. Does a partial release preserve pending work? | After compatible worker success, fail web readiness, inspect later steps and time recovery with schema and refill checks. | Pending |
| 5 | [#39](assessments/2026-12-19-39.md) | Recurring schema changes starting with #25. Can the job use the intended migration without moving web? | Inspect candidate identity first. Only on a match test additive expansion and retry with old writers. | Pending |

## Proposed backlog changes

Against [#37](https://github.com/swinton/shortcode/issues/37), move #44
from P1 to P0. Move #45 forward within P1 only if eligible. Its value
across promotions breaks the tie with less frequent recovery work.
Keep #38–42 at P0. [#41](assessments/2026-12-19-41.md) fits the next
[#24 UI change](https://github.com/swinton/shortcode/issues/24) as a
selective-release check. It offers less new information as a standalone
drill. Bring #39 ahead of #42 if notes from [#23](https://github.com/swinton/shortcode/issues/23)
are selected first. Pair migration preparation with synthetic fixtures.

Within P1, put preview scope and approval identity ahead of customer
provisioning. The reviewer favored #47 as a fallback if #45 is blocked.
Keep it first in reserve until actual preview frequency and costs are
known. Establish drift and retirement checks before expanding to rings.
Keep advanced routing at P2 pending a verified control. Move #57 up
from P2 before any planned DB maintenance because restoring older state
could invalidate acknowledged issuance. No issue edits or operator decisions.

## Review and method

The independent reviewer challenged the initial uniform Partial ratings.
We raised #45 achievability from Partial to Good for eligible retained
builds after checking the current guide and schema. The announcement
link returned 404 during verification. We lowered #54 safety from Partial
to Unknown because stable TLS cannot establish dynamic isolation.
For #55 the table rates only service and background handoffs. Reversible
routing remains unknown. For #50 the approval workflow is partial and
conditional binding to a reviewed plan remains unknown. For #39 a replay
tests retry safety. Only a separate overlap test could establish lock behavior.

Shared passes saved time but obscure marginal effort. Record separate
review and evidence times next pass. Split compound questions when one
control has strong evidence and another remains unknown. Check early-access
CLI groups, current guides and the schema together. Reusing historical
observations helps identify useful tests but cannot increase confidence
in an unobserved branch. No new experiment or finding was recorded.
