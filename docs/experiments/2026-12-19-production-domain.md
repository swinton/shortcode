# Experiment 002 — Attach a stable production hostname

**Render production and Cloudflare · 2026-12-19 · UTC** · [Issue #17](https://github.com/swinton/shortcode/issues/17) · [PR #18](https://github.com/swinton/shortcode/pull/18)

## Question and prediction

Could we add `shortcode.lobot.dev` to the existing production service
and keep the assigned Render origin available? We expected both HTTPS
origins to serve the same application revision and schema. We also wanted
to learn whether an operator could apply the Blueprint change from the CLI.

## Operator actions

The operator configured Cloudflare DNS first. [PR #18](https://github.com/swinton/shortcode/pull/18/files)
then added one domain to the [production Blueprint at a367c8d](https://github.com/swinton/shortcode/blob/a367c8dd3829c0e245bebb3a417559ffb83bcad1/render.production.yaml).
Validation reported one planned action without identifying it. Production
auto-sync stayed off. After merge, the operator ran these commands in order
on the existing Blueprint, as recorded in shell history.

```sh
render ea blueprints plan "$PRODUCTION_BLUEPRINT_ID" -o json
render ea blueprints approve "$PRODUCTION_BLUEPRINT_ID" -o json
```

This is a record of a production change. Future runs require separate
approval and the [workspace check](../setup.md#workspace-check). Review
the plan before approving. The installed CLI's help says approval targets
the newest sync for the Blueprint and does not wait for completion.

## Observations

| Time | Evidence | Result |
| --- | --- | --- |
| 21:24:33 | Public DNS and HTTPS | CNAME pointed to `shortcode-8zzi.onrender.com`. Custom health returned HTTP 403 with Cloudflare error 1000. Render health returned 200. |
| Before sync | Render service API | No custom domain was registered on the production web service. |
| 21:31:31.660854 | Render sync history | Sync started for `a367c8d`. |
| 21:31:31.815780 | Render domain record | Domain binding created. |
| 21:31:31.870427 | Render sync history | Sync succeeded. |
| 21:33:33–21:33:47 | Independent HTTPS checks | Both origins passed TLS verification and returned 200 for the dashboard, health, status and namespaces. |
| After sync | Render API | Domain verified. Web, worker and cron still had their original live deployments at `2f81470`. |

Both origins reported production, schema `002.sql`, and 500 available
codes in each pool, with 401 demo and 450 ticket codes issued. We did
not issue codes during this check.

## Outcome and limits

**Initial binding passed.** The recorded sync lasted about 210 ms.
The Blueprint revision advanced independently of all three service
deployments. The agent verified completion through Render's API and
checked both origins externally.

We did not time command execution, human review, DNS propagation or
certificate readiness. We did not continuously probe the original URL
during the change, so these snapshots cannot establish uninterrupted
availability. This run exercised an existing Blueprint. Initial creation,
unattended execution and SDK parity remain untested.

**Next checkpoint.** At the next approved application release, check both
origins against the new revision and record whether DNS changes were needed.
See the [revised finding](../findings.md#render-blueprint-provisioning).
