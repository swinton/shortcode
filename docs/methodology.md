# Research methodology

**GitHub issues track work. Repository documents preserve knowledge.**

Shortcode is the application we change to study how humans and agents
release software. A feature can make a useful experiment possible without
being a research finding itself.

Prioritize work and platform opportunities by how much they could advance
the [North Star](../THESIS.md#north-star). Identify the
[dimension](../THESIS.md#measures-of-success) at stake and what evidence
would change a release decision. For example, a faster promotion is worth
testing alongside provenance. Can we show that production received the
same artifact we validated in staging?

## Breadth first, depth selectively

**The fast lane establishes where to look. The slow lane establishes what
to believe.** Use the [application roadmap](https://github.com/swinton/shortcode/issues/23)
for realistic changes and the [infrastructure roadmap](https://github.com/swinton/shortcode/issues/37)
for capabilities to investigate.

1. [Fast lane](research/fast-lane.md) — calibrate on #38 before the
   [parallel kickoff](research/fast-lane.md#interactive-codex-kickoff).
   Compare preliminary assessments in the [scorecard](research/scorecard.md).
2. [Slow lane](research/slow-lane.md) — select consequential uncertainties,
   test them under controlled conditions and feed new questions back into
   reconnaissance. A rating alone cannot establish an experimental result.

## Where to write things down

| Question | Record |
| --- | --- |
| What do we believe about application releases across platforms? | [Thesis](../THESIS.md) |
| What warrants a closer look? | [Assessment](research/assessment-template.md) |
| What happened during a particular run? | [Experiment record](experiments/template.md) |
| What does the evidence support, and where does it apply? | [Findings](findings.md) |
| How could a platform improve the release experience? | [Opportunity brief](opportunities/README.md) |

Keep the thesis platform-agnostic. Name the platform and environment in
records where they affect the conclusion. Keep operating instructions in
the [setup guide](setup.md) and [release runbook](release.md).

## Tracking work

Open an issue when someone can make a change, run a test or answer a
specific question. State the outcome and how to verify it. Choose a label
by the work involved. Combine labels when useful.

| Label | Example issue |
| --- | --- |
| `application` | Add multi-user support to Shortcode |
| `experiment` | Test whether an older worker can process requests after a migration |
| `research` | Investigate whether a single Blueprint can preview only staging |
| `documentation` | Explain how to interpret worker and cron observations |
| `infrastructure` | Provision an isolated staging environment |

For example, track multi-user support as an application change. If it
introduces a migration worth testing during a release, link a separate
experiment issue to the feature. Keep the experiment results in the repo
so they remain discoverable after both issues close.

## Evidence and traceability

- **Observation.** Link the experiment to its issue, PR, tested commit and
  evidence. Separate local runs from hosted runs. Record gaps and failures.
- **Documented behavior.** Cite the platform reference and review date.
  A configuration review can support a preliminary finding. A missing
  documentation entry alone cannot prove a capability is absent.
- **Hypothesis.** State what you expect and what test could change your mind.
  Keep predictions separate from measurements.
- **Proposal.** Link an opportunity to the findings behind it. Describe the
  desired experience, possible improvements and unresolved questions.

Link findings back to the relevant runs or reviewed sources. When new
evidence changes a conclusion, update the finding and related briefs,
preserving the original observations. One finding can support several
proposals, and several findings can inform one brief.
