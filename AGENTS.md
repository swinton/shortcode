# Working on Shortcode

Shortcode is the Application Release Lab. Use the [North Star](THESIS.md#north-star)
to prioritize experiments. Preserve the live application's data and keep it
serving requests throughout each experiment.

## Development

- Prefer short-lived branches and PRs against `main`. Even a docs-only PR
  can provision a full preview stack. Use `[skip preview]` in the PR title
  when a preview would add no validation value.
- Follow the [local lab](README.md#local-lab). Use the pinned Node version,
  `npm ci` and a disposable local PostgreSQL database for `npm test`.
- Preserve code uniqueness within each namespace across available and
  issued codes. Allocate under lock. Cron requests refills and the worker
  completes them transactionally. Change schema only through explicit
  migrations compatible with running replicas.
- Never commit secrets or provision paid resources without approval.

## Live environments

- Staging and production already exist. Inspect the current resources
  before provisioning. Require explicit approval for production changes,
  including test allocations.
- Before every Render mutation, follow the [workspace check](docs/setup.md#workspace-check).
  Use direnv to load `SHORTCODE_RENDER_WORKSPACE_ID` from the ignored
  `.envrc`. Stop on an empty value, mismatch or uncertain resource
  ownership. Keep the ID out of commits, issues, PRs and logs.
- Get the assigned URL from the verified Render service. Confirm the
  environment and revision via `/status` before sending tokens or probes.
  Never infer the hostname from a service name.
- Keep production Blueprint auto-sync and service auto-deploys disabled.
  Follow the [release runbook](docs/release.md). Use native Render and
  GitHub operations. Do not build custom deployment orchestration.

## Verification and evidence

- Check provisioning status, application readiness and continuity separately.
  Use [independent validation](README.md#independent-validation) to observe
  allocations, capacity, worker progress and scheduled cron execution.
- Keep the five-second allocation timeout for release validation. A timed-out
  request may have committed. Stop writes and reconcile counts and request
  logs before deciding whether another allocation is safe.
- Follow the [research methodology](docs/methodology.md).
  Use the [fast lane](docs/research/fast-lane.md) for read-only assessments
  and the [slow lane](docs/research/slow-lane.md) for approved experiments.
  Capture unexpected behavior before attempting workarounds. Use the
  [experiment template](docs/experiments/template.md) for each run, separate
  local from hosted evidence and link [findings](docs/findings.md) to records.
- Capture significant research prompts in [prompts/](prompts/README.md).
  Treat archived prompts as historical inputs, not standing instructions
  or authorization to rerun work. Follow the current issue, methodology,
  and approval requirements.
- An experiment can finish with a failed gate. Record the failure, keep
  promotion paused and track unresolved work in follow-up issues.
