# 003 — Customer opportunity synthesis

| Field | Value |
| --- | --- |
| Date | 2026-12-20 |
| Purpose | Reassess existing research through customer value and develop a provisional opportunity landscape |
| Status | Proposed; execution not yet confirmed |
| Inputs | [PR #64](https://github.com/swinton/shortcode/pull/64), [PR #66](https://github.com/swinton/shortcode/pull/66), #23 and #37 |
| Input revision | Pending run |
| Model and reasoning | Not yet recorded |
| Timebox | 30 minutes elapsed |
| Elapsed time / usage | Not yet recorded |
| Output | Pending |

## Prompt

The following proposed prompt was revised on December 20, before confirmed
execution, to distinguish independent research from an employer's product
strategy. Before running, ensure that the completed survey is available.
At archival time PR #64 was still open, so either merge it following
operator review or explicitly read its reviewed head
([1ae3573](https://github.com/swinton/shortcode/tree/1ae35738d9cf6b983fd1139fa4a1bc3b53c201b6))
as an input. The main-branch scorecard alone contains only the pilot.
PR #66 has merged; use its customer opportunity lens. These are archival
notes; the revised prompt is below.

```text
Act as the lead research coordinator for the Shortcode Application Release Lab.

## Objective

Develop a provisional, customer-oriented opportunity landscape for improving the application release experience on deployment platforms, using Render as the initial subject of investigation.

The objective is not to make Shortcode successful. Shortcode is an independent experimental instrument through which we understand the needs of developers and agents operating real applications. Its research may inform product strategy, but it does not represent Render's official strategy, product roadmap, investment decisions or commitments.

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
3. Customer opportunity: Which potential improvements might deliver the greatest customer value, and what evidence supports that hypothesis?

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
- Standalone customer value
- Strategic leverage towards the North Star
- Observable dependencies and complexity considerations, where supported by public evidence; do not estimate a provider's internal engineering effort or delivery schedule

Consider agents as an emerging platform customer persona. Treat firsthand agent experience as a meaningful signal of operational friction, while distinguishing it from evidence of widespread customer demand.

Identify opportunities that could deliver meaningful customer value independently of a comprehensive application-release orchestration solution.

Do not assume that foundational importance implies greater immediate customer value. Equally, do not assume that standalone customer value justifies an architecturally incoherent solution. Keep priority hypotheses distinct from research order and any provider's internal investment decisions.

## Synthesis

As coordinator, consolidate the investigators' recommendations into:

1. A provisional customer opportunity ranking covering all 22 capabilities.
2. An explanation of material differences from the original research ranking.
3. A shortlist of candidate high-value standalone improvements, without shipping commitments or dates.
4. Broader application-release foundations and dependencies.
5. A revised slow-lane shortlist driven by the uncertainties most likely to change our understanding of customer value.
6. Explicit demand hypotheses and open questions that independent customer research, public evidence or future experiments might validate or challenge.
7. A coherent provisional opportunity landscape, including its evidence, scope, uncertainties and rationale. Treat it as a research artifact that could inform, but is not itself, a provider's product roadmap.

Commission an independent reviewer to challenge the proposed priorities, demand assumptions and sequencing rationale before finalising the synthesis.

## Evidence and constraints

Distinguish documented functionality, observed friction, inferred customer needs and unvalidated demand hypotheses.

Do not fabricate customer evidence, market sizing, implementation estimates or confidence. Mark unknowns explicitly. Use only public information, existing lab observations and other evidence suitable for publication in this repository. Do not access or include confidential customer or employer information, internal telemetry, unpublished roadmaps, internal priorities or stakeholder deliberations. Do not contact customers or employees as part of this run. Do not attribute proposed opportunities or timelines to Render.

Keep the exercise read-only with respect to live infrastructure. Do not provision resources, deploy changes or perform new experiments.

Preserve the original fast-lane assessments and scorecard. Record the customer-oriented synthesis separately, using existing repository conventions where appropriate.

Prepare a single documentation PR using [skip preview]. Do not merge without human review.

## Definition of success

A coherent, defensible provisional opportunity landscape suitable for public sharing and refinement through further evidence and engagement.

The objective is not to eliminate uncertainty before articulating potential customer value. It is to make opportunity hypotheses explicit, evidence-informed and open to challenge.

Research may inform product strategy; it must remain independent of it.
```

## Outcome

Pending. Record the PR, actual input revision, elapsed time, usage if
available, deviations and reflections after the run.
