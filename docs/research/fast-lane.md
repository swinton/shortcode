# Fast lane — timeboxed reconnaissance

Use the [research methodology](../methodology.md) to decide where a deeper
test would change a decision. Survey the native path for each capability.
Leave implementation, workaround design and empirical trials for later.

## Calibrate first

After methodology review, run one 10–15 minute pilot on [#38](https://github.com/swinton/shortcode/issues/38).
Use an additive change such as [#25](https://github.com/swinton/shortcode/issues/25)
to ask which steps must be ordered and which could safely overlap. Look for
evidence of dependency gates and stopping on failure. The ability to start
two deploys alone cannot establish safe parallelism. Trace the question to
availability, integrity, speed and autonomy.

Have the reviewer independently rate the same evidence. Resolve differences
by refining the [rubric and template](assessment-template.md). Ask the
operator to review calibration before expanding the survey. Reuse the pilot
unless the rubric, evidence or scenario changes. Record why if reassessed.

## One pass per capability

1. Start a timer. Read the issue and name the release decision, relevant
   [North Star dimensions](../../THESIS.md#measures-of-success) and scope
   (service, application or fleet). Link a related feature where useful.
2. Check existing repo evidence, current official docs, CLI help and API
   schemas. Record sources, versions and review dates. Separate what was
   documented, observed and predicted. Capture prerequisites and blockers.
3. Return one [assessment](assessment-template.md) with ratings, confidence,
   friction, unresolved questions and the smallest next test. Stop at the
   timebox. Mark unfinished work **Inconclusive** and unsupported ratings
   **Unknown**. Leave untouched rows unassessed.

**Safety boundary.** Follow [AGENTS.md](../../AGENTS.md). Use only authorized
read-only inspection. Check [workspace and ownership](../setup.md#workspace-check)
before hosted inspection. Stop on uncertainty or unexpected side effects.
No deploys, plans that create state, allocations, load tests, chargeable
resources or infrastructure changes. Avoid secret access and omit private
IDs, credentials and tokens from all evidence. Even a small live trial
requires separate approval and an isolated target or coordinated window.

## Interactive Codex kickoff

Use this prompt for the pilot or resume it after review. Time estimates
are planning targets. Reserve time for consolidation and stop at the
agreed deadline even if the [scorecard](scorecard.md) has gaps.

> Act as lead. Read AGENTS.md, docs/methodology.md and the protocols and
> scorecard in docs/research/. Run #38 once if missing. Wait for operator
> review of the calibrated pilot before delegating the scorecard's four
> independent assignments to four parallel investigator agents, one each
> for deployment/recovery, builds/artifacts, environment management and
> agent operability/fleet management. Reuse #38. Budget about 10–15 minutes
> per capability and two hours elapsed for the initial 22, including pilot
> work and synthesis. Record actual time and gaps. Apply the fast-lane safety
> rules to everyone. Investigators return structured assessments only.
> They must not edit shared documents or mutate environments. After they
> finish, have one reviewer challenge weak evidence, normalize ratings,
> identify recurring themes and recommend the top five slow-lane candidates
> with reasons. As sole writer, reconcile feedback, save assessments and
> update the scorecard. Open one documentation PR against main with
> [skip preview] in its title. Do not merge. The human operator reviews,
> prioritizes, approves consequential or paid actions and owns the merge.
