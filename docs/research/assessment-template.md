# Fast-lane assessment — capability

Use one [record](assessments/README.md) per scoped question. Keep the
rubric here and copy only the assessment fields into the record.

## Rating anchors

| Dimension | Good | Partial | None or Poor |
| --- | --- | --- | --- |
| Achievability | Native path covers the scenario | Native path covers only part | **None** — evidence rules out a native path for this scope |
| Simplicity | Direct steps, little coordination | Repeated handoffs or modest glue | **Poor** — substantial custom coordination |
| Agent operability | Discoverable commands, machine-readable outcomes | Manual steps or interpretation required | **Poor** — depends on human-only controls or opaque outcomes |
| Safety | Clear scope, safeguards and recovery | Operator must supply some safeguards | **Poor** — demonstrated exposure to unintended changes or unrecoverable state |

Use **Unknown** for any dimension without enough evidence. Missing docs,
permissions or time alone cannot support None or Poor. Rate the specified
scenario and version. Keep a known limitation separate from a prediction.

Label each claim **Documented** (official reference), **Observed** (direct
inspection or linked run, with scope) or **Predicted** (untested inference).
For each rating, give confidence in the evidence for that dimension. **High** means direct,
repeatable evidence in scope, **Medium** means a clear current source or
one relevant observation, **Low** means indirect, conflicting or missing
evidence. Predictions alone leave the rating Unknown.

## Assessment fields

- Capability issue, related feature if any, question and decision at stake
- Platform, version, scope, date, investigator, elapsed time, assessed or inconclusive
- [North Star dimensions](../../THESIS.md#measures-of-success) and expected impact
- Native path, prerequisites, access limits and blockers

| Dimension | Rating | Confidence and reason | Evidence type, dated source link and claim |
| --- | --- | --- | --- |
| Achievability | | | |
| Simplicity | | | |
| Agent operability | | | |
| Safety | | | |

- Observed friction, predicted friction and competing explanations
- Unresolved questions and smallest discriminating test, including approvals
- [Priority rationale](slow-lane.md#selection) and link to any later experiment
