# 002 — Fast-lane survey

| Field | Value |
| --- | --- |
| Date | 2026-12-19 |
| Purpose | Broad reconnaissance across infrastructure capabilities |
| Status | Executed; exact prompt supplied by the operator |
| Inputs | [#23](https://github.com/swinton/shortcode/issues/23), [#37](https://github.com/swinton/shortcode/issues/37), calibrated pilot ([PR #63](https://github.com/swinton/shortcode/pull/63)) |
| Input revision | [2f8acf1](https://github.com/swinton/shortcode/tree/2f8acf1fb4846ae98e32490a9f9e54a4438da340) |
| Model and reasoning | GPT-6.3-Astra (low) shown in pre-run session status; actual per-agent settings unverified |
| Timebox | Two hours elapsed |
| Elapsed time | About eight minutes through synthesis; about ten minutes including publication (reported in PR) |
| Usage | Not recorded |
| Output | [PR #64](https://github.com/swinton/shortcode/pull/64) |

## Prompt

Verbatim prompt recovered from the operator's notes on 2026-12-20,
including autonomous execution instructions. It supersedes the earlier
suggested draft preserved in this branch's history.

```text
Act as the lead research coordinator for the Shortcode Application Release Lab.

Read THESIS.md, AGENTS.md, docs/methodology.md, the protocols and scorecard in docs/research/, the completed #38 pilot assessment, existing findings and experiments, and GitHub roadmap issues #23 and #37.

Conduct the fast-lane assessment of the remaining 21 infrastructure experiments. Reuse the calibrated #38 assessment unless new evidence materially changes its conclusions.

Spawn four parallel investigator subagents following the assignments in the research scorecard:
1. Deployment and recovery
2. Builds and artifacts
3. Environment management
4. Agent operability and fleet management

Each investigator should consult current official Render documentation, inspect the repository and existing evidence, and follow the established assessment template, rating anchors and evidence classification.

Budget up to 10–15 minutes per capability, with a maximum target of two hours elapsed for the entire sprint, including review and synthesis. Complete sooner if sufficient evidence is available. Mark unresolved questions explicitly rather than exceeding the timebox.

Keep all investigations read-only with respect to live infrastructure. Follow the workspace checks and safety boundaries in AGENTS.md and the fast-lane protocol. Do not create paid resources, deploy application changes, modify production, access secrets unnecessarily or perform load tests.

Investigators return structured assessments to the coordinator. They must not edit shared documents or mutate environments.

After the investigations, delegate an independent reviewer to challenge weak evidence, inconsistent ratings, scope ambiguities and unsupported conclusions.

The coordinator, as sole writer, should:
1. Reconcile reviewer feedback and save the individual assessments.
2. Complete the research scorecard.
3. Identify recurring themes and foundational gaps.
4. Recommend revised backlog priorities without modifying existing issues.
5. Recommend up to five slow-lane investigations with supporting evidence and rationale.
6. Record elapsed time, remaining uncertainties and lessons about the research methodology itself.

Distinguish documented functionality, experimentally observed behavior and hypotheses. Identify who enforces each release gate: platform, application, operator or agent. Do not infer missing functionality solely from absent documentation. Do not present reconnaissance as completed empirical experiments.

Prepare a single documentation PR containing the results, using [skip preview]. Do not merge, close infrastructure experiment issues, or initiate slow-lane experiments without operator review.

The objective is breadth of understanding, not exhaustive investigation. Prioritize directional evidence over premature solutions.

I will be away from the computer during this research sprint. Proceed autonomously within the existing research methodology and permission boundaries.

Make reasonable decisions about research scope, delegation, evidence collection and documentation without seeking routine clarification.

If an investigation encounters a permission blocker, uncertainty or a decision requiring human approval, record it and continue with other investigations rather than waiting indefinitely.

You are authorized to create the research documentation, commit it to a feature branch, push that branch and open a documentation PR with [skip preview].

You are not authorized to modify live infrastructure, incur additional infrastructure costs, change production, merge PRs or close experiment issues.

Stop when the consolidated assessment PR is ready for my review, or when the two-hour research timebox is reached. Preserve partial results if the sprint cannot finish.
```

## Outcome

The coordinator reused the calibrated #38 pilot and assessed the other
21 capabilities. Four investigators and a separate reviewer contributed
to a ranked slow-lane shortlist. No new live experiments were performed.
The reviewer challenged uniform ratings; the coordinator recorded
changes, scope limitations and unresolved questions. Unattended commit
signing failed and was disclosed in PR #64.

The survey prioritised experimental dependencies rather than customer
shipping value. That distinction motivated [PR #66](https://github.com/swinton/shortcode/pull/66)
and [the next synthesis prompt](003-customer-opportunity-synthesis.md).
