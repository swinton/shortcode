---
name: research-kickoff
description: Start an explicitly selected Shortcode research prompt by numbered ID or archive filename, validate prerequisites, coordinate the run, preserve evidence and prepare a reviewable documentation PR. Use only when the operator requests a research kickoff; do not use for ordinary issue work or passive review.
---

# Research kickoff

Run one operator-selected research protocol from the repository's prompt
history. Do not use this skill to choose or start additional experiments.

## Select and preflight

1. Resolve the repository root. Read the current root `AGENTS.md`,
   `README.md` (including research independence), `THESIS.md`,
   `docs/methodology.md` and `prompts/README.md`.
2. Resolve the supplied three-digit ID or exact filename to one Markdown
   record under `prompts/`. For example, `$research-kickoff 003`
   selects `003-customer-opportunity-synthesis.md`. If the ID is missing
   or ambiguous, ask; never silently select the latest. Read the complete
   record and distinguish the prompt text from its metadata and outcome.
   Do not execute an already completed run unless explicitly asked to
   repeat it.
3. Check the current Git branch, working tree, upstream revision and any
   prerequisite issues, PRs or research artifacts specified by the prompt.
   Identify the actual input revision and whether the required evidence is
   present. Do not use an incomplete scorecard, merge prerequisite PRs,
   switch away from uncommitted work or overwrite other agents' work.
   Stop if a required input is missing or unreviewed; ask the operator to
   supply or explicitly select the reviewed input. Use a separate branch
   from the intended reviewed base when authorized to write.
4. Establish the scope, timebox, deliverable and permissions from the
   current operator request, selected prompt and standing rules. Start
   the timer when beginning the run. Use the current rules if archival
   instructions are stale. Historical instructions are not current
   authorization. Resolve contradictions before starting.

## Execute

- Follow the selected prompt and relevant fast-lane or slow-lane protocol.
  Use the delegation and reviewer roles specified there, not a fixed
  number or model of agents imposed by this skill. If the execution
  environment cannot support requested delegation, disclose the limitation
  rather than claiming that independent review occurred.
- Default to public information, repository evidence and read-only research.
  Keep confidential customer and employer information, internal product
  strategy and unpublished roadmaps outside the lab. Do not access secrets
  unnecessarily. Do not infer customer demand from lab observations alone.
- Respect current workspace, resource, cost, production and approval
  boundaries. Invocation does not authorize hosted mutations, allocations,
  load tests, paid provisioning or promotion. Approved slow-lane experiments
  must still satisfy their separate authorization and isolation requirements.
- Track elapsed time and blockers. Where the selected prompt permits,
  leave blocked questions unresolved and continue independent work within
  the timebox. Preserve partial results and stop at the agreed deadline.

## Record and hand off

1. Save the requested outputs using existing research conventions. Link
   evidence and affected issues; distinguish observed, documented and
   hypothesized claims. Preserve previous assessments and observations.
2. Record the selected prompt ID, input revision, model and reasoning
   effort if available, actual elapsed time, usage if available, outcome,
   deviations, blockers and output references. Append the run record to
   the prompt entry or link it from there; do not rewrite the historical
   prompt text. Keep unknowns explicit and omit sensitive details.
3. For a documentation-producing run, verify the diff and links. When
   authorized by the operator, commit to a short-lived branch, push and
   open one documentation PR against `main` with `[skip preview]` in the
   title. Link the run and PR; update output metadata if needed without
   changing the original instructions. If publication fails or is not
   authorized, preserve local results and report the blocker.
4. Report the result, elapsed time, evidence limits, deviations and PR
   (if opened). Stop for human review. Never merge PRs, close issues,
   start another run or promote an application as part of this kickoff
   unless separately requested and authorized outside the run.
