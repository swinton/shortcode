# 001 — Fast-lane pilot

| Field | Value |
| --- | --- |
| Date | 2026-12-19 |
| Purpose | Calibrate the fast-lane rubric before parallel reconnaissance |
| Status | Executed; exact submitted prompt unavailable |
| Inputs | [#38](https://github.com/swinton/shortcode/issues/38), [#25](https://github.com/swinton/shortcode/issues/25), methodology from [PR #62](https://github.com/swinton/shortcode/pull/62) |
| Base revision | [8fba196](https://github.com/swinton/shortcode/tree/8fba196a64dffb0a7ede3ff935bfd1eb175d1aad) (PR base) |
| Model and reasoning | Not recorded with certainty |
| Timebox | 10–15 minutes |
| Elapsed time / usage | Not independently recorded here |
| Output | [PR #63](https://github.com/swinton/shortcode/pull/63) |

## Prompt (reconstructed, not a verbatim transcript)

The original interactive pilot prompt has not been recovered. The
following reconstruction is based on the
[calibrate-first and kickoff protocols at the pilot base revision](https://github.com/swinton/shortcode/blob/8fba196a64dffb0a7ede3ff935bfd1eb175d1aad/docs/research/fast-lane.md)
and the recorded pilot scope. It should not be treated as the exact
instructions submitted to Codex.

```text
Act as the lead research coordinator for the Shortcode Application Release Lab.

Read AGENTS.md, THESIS.md, docs/methodology.md and the fast-lane protocols,
assessment template, and scorecard in docs/research/.

Conduct a single timeboxed fast-lane pilot assessment of issue #38
(sequential and parallel deployment), using the additive notes feature
in #25 as the scenario. Target 10–15 minutes. Assess the native path,
dependency ordering and safe overlap, including what happens when a gate
fails. Rate achievability, simplicity, agent operability and safety,
with evidence and confidence. Distinguish documented behavior,
observations and predictions. Mark unresolved questions explicitly.

Use current official Render documentation, repository evidence, CLI help
and API schemas as appropriate. Apply the fast-lane read-only safety
rules. Do not deploy, provision, allocate codes or change infrastructure.

Have an independent reviewer assess the same evidence. Reconcile
differences in ratings, scope or confidence and propose improvements to
the assessment template if necessary.

Record the pilot and update only its scorecard row. Open a single
documentation PR against main with [skip preview] in the title.
Do not merge or begin the broader survey until the operator reviews
the pilot and calibration.
```

## Outcome

Both reviewers rated the four capabilities Partial with Medium confidence
at application scope. The potential loss of a note when new clients reach
an old writer was a hypothesis, not an observed production incident. The
pilot refined the template to name gate owners, distinguish inapplicable
branches from unknowns, and record calibration differences. See PR #63.
