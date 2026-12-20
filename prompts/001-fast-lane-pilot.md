# 001 — Fast-lane pilot

| Field | Value |
| --- | --- |
| Date | 2026-12-19 |
| Purpose | Calibrate the fast-lane rubric before parallel reconnaissance |
| Status | Executed; exact prompt supplied by the operator |
| Inputs | [#38](https://github.com/swinton/shortcode/issues/38), [#25](https://github.com/swinton/shortcode/issues/25), methodology from [PR #62](https://github.com/swinton/shortcode/pull/62) |
| Base revision | [8fba196](https://github.com/swinton/shortcode/tree/8fba196a64dffb0a7ede3ff935bfd1eb175d1aad) (PR base) |
| Model and reasoning | Not recorded with certainty |
| Timebox | 10–15 minutes |
| Elapsed time / usage | Not independently recorded here |
| Output | [PR #63](https://github.com/swinton/shortcode/pull/63) |

## Prompt

Verbatim prompt recovered from the operator's notes on 2026-12-20.

```text
Conduct the fast-lane pilot assessment for issue #38 in swinton/shortcode.

Follow AGENTS.md and the research methodology in docs/research/, including the assessment template, rating anchors and safety boundaries.

Timebox the initial investigation to 10–15 minutes. Have an independent reviewer assess the same evidence and reconcile any differences in ratings or interpretation.

Use the additive database change in #25 as the representative release scenario.

Save the assessment, update the scorecard, and report any refinements needed to the methodology before the parallel research sprint.

Remain read-only with respect to live infrastructure. Open a documentation PR with [skip preview]. Do not merge, close #38, or launch the remaining investigations. Wait for my review of the pilot.
```

## Outcome

Both reviewers rated the four capabilities Partial with Medium confidence
at application scope. The potential loss of a note when new clients reach
an old writer was a hypothesis, not an observed production incident. The
pilot refined the template to name gate owners, distinguish inapplicable
branches from unknowns, and record calibration differences. See PR #63.
