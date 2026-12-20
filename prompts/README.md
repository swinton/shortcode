# Prompt history

A version-controlled record of the instructions used (or proposed) for
significant agent-led research runs. Prompts are part of the research
protocol: they help explain how a result was produced and make it possible
to compare different approaches over time.

## Distinct inputs and outputs

| Artifact | Role |
| --- | --- |
| [Thesis](../THESIS.md) | Why the lab exists and what outcome we seek |
| [GitHub issues](https://github.com/swinton/shortcode/issues) | What work needs doing, why, and how to verify completion |
| [Methodology](../docs/methodology.md) | How research should be conducted across runs |
| [AGENTS.md](../AGENTS.md) and runbooks | Standing operating instructions, safety boundaries and approval requirements |
| Prompt history | How a particular task or batch of work was delegated to an agent, with roles, scope, inputs, timebox, constraints and expected deliverables |
| Assessments, experiments, findings and opportunities | Research outputs, their evidence and interpretation |
| [Field notes](../field-notes/README.md) | Reflections on how the lab and our thinking evolved |

An issue is a durable unit of work; a prompt is a task-specific delegation
instruction. One prompt can coordinate many issues, and one issue can be
investigated through multiple prompts. Reference issue numbers and the
applicable methodology rather than duplicating acceptance criteria or
standing instructions. Routine issue handoffs need not each become a
prompt record; capture significant or reusable research tasks.

Archived prompts are historical data, not standing instructions, current
authorizations or evidence of execution. Do not execute an archived prompt
unless the operator explicitly selects it for a new run. Apply the current
`AGENTS.md`, methodology, issue scope, resource checks and approval
requirements; stop and clarify any conflict. A prompt never grants
additional production access, permission to incur costs or permission
to bypass review.

## Recording a prompt

- Use sequential, stable filenames: `NNN-short-title.md`.
- Record the date, purpose, status and exact prompt text where available,
  separately from commentary and run metadata. Explicitly label a
  reconstruction, proposed prompt or unverified submission.
- Where known, record the input repository revision, model and reasoning
  effort, elapsed time, consumption, and resulting issue or PR. Mark
  unknown fields rather than guessing. An elapsed time is not token usage.
- Distinguish a supplied prompt from the text actually submitted if
  different. Record substantive follow-up instructions and deviations
  when known.
- Preserve historical text. Add a new entry for a substantially revised
  prompt or link a new run; append dated metadata or transparent
  corrections rather than silently rewriting history.
- Never include secrets, tokens, private IDs or confidential customer or
  employer information. Note any redactions.

## Index

| Prompt | Date | Status / output |
| --- | --- | --- |
| [001 — Fast-lane pilot](001-fast-lane-pilot.md) | 2026-12-19 | Executed; exact prompt preserved, [PR #63](https://github.com/swinton/shortcode/pull/63) |
| [002 — Fast-lane survey](002-fast-lane-survey.md) | 2026-12-19 | Executed; proposed text preserved, [PR #64](https://github.com/swinton/shortcode/pull/64) |
| [003 — Customer opportunity synthesis](003-customer-opportunity-synthesis.md) | 2026-12-20 | Proposed; execution not yet confirmed |
