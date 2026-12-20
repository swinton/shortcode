# 003 — Customer opportunity synthesis

| Field | Value |
| --- | --- |
| Date | 2026-12-20 |
| Purpose | Reassess existing research through customer value and develop a provisional roadmap |
| Status | Proposed; execution not yet confirmed |
| Inputs | [PR #64](https://github.com/swinton/shortcode/pull/64), [PR #66](https://github.com/swinton/shortcode/pull/66), #23 and #37 |
| Input revision | Pending run |
| Model and reasoning | Not yet recorded |
| Timebox | 30 minutes elapsed |
| Elapsed time / usage | Not yet recorded |
| Output | Pending |

## Prompt

The following is the prompt supplied in the human–ChatGPT conversation on
December 20. Before running, ensure that the completed survey is available.
At archival time PR #64 was still open, so either merge it following
operator review or explicitly read its reviewed head
([1ae3573](https://github.com/swinton/shortcode/tree/1ae35738d9cf6b983fd1139fa4a1bc3b53c201b6))
as an input. The main-branch scorecard alone contains only the pilot.
PR #66 has merged; use its customer opportunity lens. These are archival
notes, not additional instructions in the originally supplied prompt.

```text
Act as the lead research coordinator for the Shortcode Application Release Lab.

## Objective

Develop a provisional, customer-oriented product roadmap for improving the application release experience on Render.

The objective is not to make Shortcode successful. Shortcode is an experimental instrument through which we understand the needs of developers and agents operating real applications.

## Context

Read:

- THESIS.md
- AGENTS.md
- docs/methodology.md, including the changes introduced by PR #66
- The existing fast-lane assessments and consolidated scorecard from PR #64
- Existing experiments, findings and opportunity briefs
- GitHub roadmap issues #23 and #37

Distinguish three questions:

1. Capability: How well does the platform support the desired outcome today?
2. Research priority: What should we investigate next to reduce uncertainty?
3. Product priority: What investments could deliver the greatest customer value?

The existing fast-lane survey primarily addresses the first two. This exercise introduces the third.

## Approach

Conduct a timeboxed second-pass synthesis of all 22 infrastructure capabilities. Target 30 minutes of elapsed time.

Spawn four parallel investigators using the previous research groupings:

1. Deployment and recovery
2. Build and artifact management
3. Environment management
4. Agent operability and fleet management

Reuse the existing assessments rather than repeating the original reconnaissance.

Evaluate each opportunity against:

- Customer reach and applicability
- Frequency of the problem
- Severity of customer friction
- Demand evidence and confidence
- Standalone shipping value
- Strategic leverage towards the North Star
- Dependencies and estimated implementation complexity, where reasonably inferable

Consider agents as an emerging platform customer persona. Treat firsthand agent experience as a meaningful signal of operational friction, while distinguishing it from evidence of widespread customer demand.

Identify opportunities that could deliver meaningful customer value independently of a comprehensive application-release orchestration solution.

Do not assume that foundational importance implies shipping priority. Equally, do not assume that standalone customer value justifies an architecturally incoherent solution.

## Synthesis

As coordinator, consolidate the investigators' recommendations into:

1. A provisional customer opportunity ranking covering all 22 capabilities.
2. An explanation of material differences from the original research ranking.
3. A shortlist of high-value near-term shipping opportunities.
4. Longer-term strategic foundations and dependencies.
5. A revised slow-lane shortlist driven by the uncertainties most likely to change product investment decisions.
6. Explicit hypotheses and questions to validate through customer, stakeholder and engineering engagement.
7. A coherent first draft of a provisional product roadmap.

Commission an independent reviewer to challenge the proposed priorities, demand assumptions and sequencing rationale before finalising the synthesis.

## Evidence and constraints

Distinguish documented functionality, observed friction, inferred customer needs and unvalidated demand hypotheses.

Do not fabricate customer evidence, market sizing, implementation estimates or confidence. Mark unknowns explicitly. Do not access or include confidential customer or employer information.

Keep the exercise read-only with respect to live infrastructure. Do not provision resources, deploy changes or perform new experiments.

Preserve the original fast-lane assessments and scorecard. Record the customer-oriented synthesis separately, using existing repository conventions where appropriate.

Prepare a single documentation PR using [skip preview]. Do not merge without human review.

## Definition of success

A coherent, defensible provisional roadmap that can be shared with stakeholders and refined through further evidence and engagement.

The objective is not to eliminate uncertainty before proposing a strategy. It is to make our emerging strategy explicit, evidence-informed and open to challenge.

Research serves the roadmap, not the other way around.
```

## Outcome

Pending. Record the PR, actual input revision, elapsed time, usage if
available, deviations and reflections after the run.
