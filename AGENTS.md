Read the [application release thesis](THESIS.md) before planning experiments.
Follow the [research methodology](docs/methodology.md) for issue labels,
evidence standards and platform opportunity briefs.
Use the [experiment template](docs/experiments/template.md) for each run.
Keep local and hosted evidence distinct. Link [findings](docs/findings.md)
to the records that support them.

Aim for working local v1 within 40 minutes and initial setup within two hours.
Use native Render and GitHub operations. Record friction. Do not build deployment orchestration.
Before every Render mutation, follow the [workspace check](docs/setup.md#workspace-check).
Use direnv to load `SHORTCODE_RENDER_WORKSPACE_ID` from the ignored `.envrc`.
Stop if it is empty, the active workspace differs or ownership is uncertain.
Keep the ID out of commits, issues, PRs and logs.
Use the pinned Node version, npm ci and DATABASE_URL pointing at disposable local Postgres.
Run npm test. Use npm run migrate then npm run bootstrap before npm start,
npm run worker and one-shot npm run cron.
Preserve namespace uniqueness across all codes forever. Only allocate under lock.
Cron requests, worker refills transactionally. Only explicit migrations change schema.
Keep changes compatible with running replicas. Never commit secrets or provision paid resources without approval.
