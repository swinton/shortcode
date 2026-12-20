# Slow lane — controlled experiments

## Selection

The reviewer compares [assessments](assessments/README.md) and recommends
up to five candidates in the [scorecard](scorecard.md). For each, explain:

- **Impact:** Which [North Star outcome](../../THESIS.md#measures-of-success)
  or release decision could change?
- **Frequency:** How often might the scenario recur in this workload?
  Label estimates. Claims about customers require independent customer evidence.
- **Urgency:** What upcoming change or current risk makes this timely?
- **Foundational importance:** Which other investigations depend on it?
- **Uncertainty:** What conflicting evidence or unknown could a test resolve?

Prefer consequential decisions a test can change. Break close ties by
which test unlocks more work, then by the safer, cheaper test. Record the
trade-off. A weak rating alone does not imply high priority. The operator
selects the next investigation. The rest can stay on the roadmap.

This order prioritizes lab investigations, not platform investments.
A candidate can have high standalone customer value without being the
first experiment to run. Record distinct product hypotheses using the
[customer opportunity lens](../methodology.md#research-priority-is-not-product-priority);
do not infer customer demand from lab frequency.

## Investigate one question

1. Link the assessment, capability issue and relevant application change.
   Use the [experiment template](../experiments/template.md) to specify
   a falsifiable hypothesis, alternative explanation, scenario, target,
   starting revisions and artifacts, workload, success and stop gates,
   evidence, and recovery plan.
2. Obtain approval for the target, costs and actions. Follow [AGENTS.md](../../AGENTS.md),
   the [workspace check](../setup.md#workspace-check) and [release runbook](../release.md).
   Use an isolated environment and coordinate exclusive access. Production
   changes and test allocations require explicit approval.
3. Reproduce the observation or record why it could not be reproduced.
   Compare native alternatives under equivalent conditions. For releases,
   check mixed-version and migration compatibility. Run the external probe
   before, during and after. Preserve the five-second gate, namespace
   uniqueness and data isolation. Stop on a failed or unknown gate.
   Reconcile timed-out writes before retrying. Test failure and recovery
   only where appropriate in an approved isolated environment.
4. Record timing, coordination, human intervention, friction, recovery and
   observation gaps. Seek counterexamples. Distinguish application constraints
   from platform behavior and leave uncertain causes open.
5. Link the run back to its assessment. Revise [findings](../findings.md)
   and [opportunities](../opportunities/README.md) as evidence warrants,
   preserving prior observations. Return new questions to the
   [fast lane](fast-lane.md) for another bounded pass.
