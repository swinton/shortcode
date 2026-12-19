# Experiment 001 — Initial provisioning on Render staging

**Partial result · 2026-12-19 · UTC** · [Issue #12](https://github.com/swinton/shortcode/issues/12) · [Staging Blueprint at the deployed revision](https://github.com/swinton/shortcode/blob/9e603933cddf5cc6ac0c9ed8629ff3de214960f9/render.yaml)

Could a human and an agent verify that all four resources were ready after
the first Blueprint sync? We expected the sync to finish and the application
to issue unique codes and replenish stock. We reconstructed this record
from the operator's Dashboard inspection, Render events and API responses,
and local probe output. Production remains a separate checkpoint.

## Observations

| Time | Source | Observation |
| --- | --- | --- |
| 19:30:42 | Blueprint sync history | Initial staging sync started. |
| 19:32:34 | Web pre-deploy logs | Migrations 001 and 002 applied. Bootstrap filled both pools. |
| 19:32:49 | Deploy history | Web finished deploying 2 min 7 s after sync start. Worker and cron had already deployed. All three reported `9e60393`. |
| 19:40:04 | External HTTP checks | Health passed. Both pools had 500 available and zero issued. Worker and cron observations were fresh. |
| 19:42:40–19:42:45 | Ticket probe and Render HTTP logs | The client timed out once and received one valid response. Render logged two HTTP 201s (10 and 24 ms). The issued count rose to two. |
| 19:57:15–19:59:11 | Separate demo run | Starting at 476 available and 24 issued, the client received 400 distinct valid codes. Stock fell to 76 and issued count rose to 424. |
| 19:59:11–19:59:16 | Status snapshots | Cron recorded a check. The next snapshot showed 500 available and 424 issued without manual intervention. |
| 20:13:48 | Render API and public status | The original sync still reported `running`, the Blueprint `syncing` and the web deploy `live`. Worker and cron were still reporting the web revision. |

The operator saw **Create web service shortcode-staging** still running in
the Dashboard. The web logs reported the service live on port 10000.
The Blueprint listed exactly the four expected resources. Its sync record
gave no reason for the wait. The agent checked individual deployments,
events and application state separately. A broad log query returned 503,
but narrower queries succeeded. No one forced a resync during this check.

## PR 14 preview

At 20:18 UTC, [PR #14](https://github.com/swinton/shortcode/pull/14)
changed eight Markdown files at [ade591a](https://github.com/swinton/shortcode/commit/ade591a).
Render listed four distinct preview resources, including a separate
PostgreSQL database. The preview passed its health check. Its status
reported the PR revision for web, worker and cron, schema `002.sql`,
and 500 available and zero issued in both pools. Staging remained on
`9e60393` with 424 demo and two ticket codes issued.

The original staging sync still reported `running` when rechecked after
the preview was live. We made no preview allocations. These read-only
checks did not test write isolation, cleanup or a second staging sync.
See the [preview scope finding](../findings.md#preview-value-for-documentation-changes).

## Outcome

- **Provisioning completion unresolved.** The sync was still running at the
  preview follow-up, at least 45 minutes after the web deploy finished. That is a
  lower bound on the observed delay. We did not measure a final sync time.
- **Standard smoke gate failed.** The ticket probe exited 1. The separate
  demo run used a 15-second timeout and up to four requests per second.
  Median latency was 97 ms, p95 181 ms and maximum 5,172 ms. One response
  exceeded the standard five-second budget. The refill demonstrates
  application behavior without clearing the original gate.
- We cannot infer the cause of either timeout or sync delay, a connection
  between them, or uninterrupted service during a release. See the
  [finding](../findings.md#render-sync-and-service-status).

## Prediction for production

After observing staging, the operator predicted an isolated anomaly. On
the first approved production sync, record the sync start, web deploy end,
Dashboard step and terminal sync result. If still running, compare again
41 minutes after the web deploy. Record any intervention and difference
in revision or configuration. One normal run would show non-recurrence
in that run alone. This comparison does not authorize production changes.
