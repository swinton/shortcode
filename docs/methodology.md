# Research methodology

**GitHub issues track work. Prompts delegate work. Repository documents preserve knowledge.**

Shortcode is the application we change to study how humans and agents
release software. A feature can make a useful experiment possible without
being a research finding itself.

Prioritize research by how much it could advance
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

## Research priority is not product priority

The lab exists to understand how deployment platforms can make their
customers successful. Shortcode is an instrument, not the customer base.
A scenario can be important to the lab without being common among
customers, and a useful platform improvement can be worth shipping before
the broader application-release vision is realised.

Keep three questions distinct:

1. **Capability:** Can the platform support the desired outcome simply,
   safely and in an agent-operable way?
2. **Research priority:** What should we investigate next to reduce
   consequential uncertainty? Use the [slow-lane selection criteria](research/slow-lane.md#selection).
3. **Product opportunity:** What customer problem could we solve, how
   valuable might solving it be, and what evidence supports that judgment?

When proposing a platform investment, consider these dimensions separately
from the capability ratings and experiment order:

| Dimension | Question |
| --- | --- |
| Reach | Which customer segments encounter this problem, and how broadly? |
| Frequency | How often does it recur for those customers? |
| Pain | What are the consequences in time, coordination, risk or blocked outcomes? |
| Demand evidence | What customer feedback, observed behavior or other evidence supports the claim? |
| Standalone value | Would a narrow improvement deliver meaningful value before the full release vision is realised? |
| Strategic leverage | Does the improvement advance the North Star and provide a foundation for future capabilities? |

Lab evidence can establish friction for a specified workload, demonstrate
consequences and test potential solutions. It cannot establish population
reach, customer frequency or willingness to adopt a solution on its own.
Use independently sourced customer evidence where available; state the
segment, scope, date and limitations. Customer conversations, support
patterns, feature requests and usage data can help when appropriately
authorised. This repository must not contain confidential customer or
employer information. Use only evidence suitable for sharing here.

Label unsupported demand claims as hypotheses, not findings. Unknown
demand is neither evidence of low demand nor grounds for an unconditional
shipping recommendation. Do not combine preliminary ratings into a
numerical investment score. A product decision also needs expected effort,
trade-offs and the relevant product team's judgment.

For example, the first fast-lane survey ranked
[#39 — Independent database migrations](https://github.com/swinton/shortcode/issues/39)
fifth among its recommended experiments, behind provenance, promotion
gates, artifact selection and partial failure recovery. That is a research
sequence, not a ranking of customer value. Independent migrations may be
a high-impact, standalone product improvement for teams evolving stateful
applications, while also advancing the North Star. Reach, frequency,
severity and demand remain hypotheses requiring customer evidence.
An earlier product investment could be justified even if another
experiment is cheaper or unlocks more lab investigations.

Record these distinctions in [opportunity briefs](opportunities/template.md).
Preserve the original research scorecard and its rationale; changes in
product priority need not rewrite the historical experiment ranking.

## Where to write things down

| Question | Record |
| --- | --- |
| What do we believe about application releases across platforms? | [Thesis](../THESIS.md) |
| What work needs doing, and how is completion verified? | [GitHub issues](https://github.com/swinton/shortcode/issues) |
| How were agents instructed for a particular research run? | [Prompt history](../prompts/README.md) |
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

## Delegating work to agents

An issue specifies a durable outcome and verification criteria. A prompt
selects one or more issues or research questions and gives the agent
run-specific instructions: context, roles, scope, timebox, inputs,
constraints and expected outputs. The methodology and AGENTS.md govern
the work across runs; prompts should reference them rather than duplicate
standing instructions.

Preserve significant or reusable prompts in the [prompt history](../prompts/README.md).
Record the exact supplied text, run metadata and resulting PR where known.
Label drafts and reconstructions honestly. Prompt records are historical
inputs, not evidence of results or approval to repeat a run. The operator
must select a new run and approve consequential actions under the current
rules.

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
