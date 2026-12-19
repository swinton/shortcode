# 001 — Choose which environment a Blueprint previews

| Field | Value |
| --- | --- |
| Platform and category | Render · Application modeling |
| Status | Preliminary |
| Confidence and rationale | Medium. Our configuration repeats the stack. We have yet to test a single Blueprint on Render. |
| Related thesis goal | [Preview the entire application in isolation](../../THESIS.md#desired-developer-experience) |

## Problem and developer impact

We want one isolated copy of Shortcode per PR, with staging as the
preview source. We chose separate Blueprints to keep production outside
that scope. Both files define the web service, worker, cron job and database.

A change to a shared setting such as the web pre-deploy command now
requires a human or agent to check both files. Updating just one could
leave staging and production running different migration procedures.
We have observed duplication. We have no evidence of drift or excess
preview charges.

## Desired experience

Define the four components once, choose staging as the preview source
and review exactly which resources a PR will create. Keep production
settings and credentials separate.

## Possible improvements

- **Preview scope.** Let a Blueprint select a project environment for
  full-stack previews. This would make the preview boundary explicit.
- **Reusable application definition.** Let environments share a component
  definition and override settings such as sizing, secrets and release
  policy. This would address duplication even outside preview creation.

## Open questions

- Can an existing Render feature already express this configuration?
- In an approved sandbox, which resources does a PR actually create from
  one Blueprint containing staging and production?
- Can an agent identify the preview resources before provisioning them?
  How does that task change as the number of services grows?

## Evidence

The [configuration finding](../findings.md#render-preview-scope) links the
reviewed Blueprints and platform references. [Issue #2](https://github.com/swinton/shortcode/issues/2)
records the original isolation requirement. No hosted comparison has run.
