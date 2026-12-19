# Shortcode release drill

Use [setup](setup.md) first. Require approval for costs, publication,
merge and production writes. Use a single operator and freeze unrelated
deploys, config syncs and traffic. Stop at the first failed or unknown
gate. Keep the baseline on main and use short-lived PR branches only.
Repeat the [workspace check](setup.md#workspace-check) before every Render
change, including recovery actions. Use only verified service IDs.

## 1. Preview a UI change

Start clean on current main with the local test DATABASE_URL.

```sh
git switch main
git pull --ff-only
git switch -c ui/allocate-label
node --input-type=module -e "import fs from 'node:fs'; const f='public/index.html'; fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(\"'Allocate'\",\"'Allocate code'\"))"
git diff
npm test
git add public/index.html
git commit -m "Clarify the allocation button"
git push -u origin HEAD
gh pr create --base main --title "Clarify the allocation button" --body "UI only. Verify the preview and deploy web selectively."
PR=$(gh pr view --json number --jq .number)
HEAD_SHA=$(gh pr view --json headRefOid --jq .headRefOid)
render services --include-previews -o json
```

Require only that label diff. Open View deployment on GitHub and match
all four preview resources to this PR in Render. Check new DB ID, seed
counts before use, and HEAD_SHA on all three code services. Wait for
worker and scheduled cron. Verify the button in browser. Use the
[isolation check](setup.md#isolation-gate) and gates below. Push a second
small label edit to verify automatic refresh and recapture HEAD_SHA.
Require green checks and review before merging.

## 2. Gates for each environment

Set BASE_URL to its HTTPS origin and LAB_TOKEN privately from that web
service. Map WEB, WORKER and CRON to service IDs from the list above,
checking project and environment each time. Save the previous live SHAs
and deploy IDs per service before changing anything.

```sh
render deploys list "$WEB" -o json
render deploys list "$WORKER" -o json
render deploys list "$CRON" -o json
curl -fsS "$BASE_URL/healthz"
curl -fsS "$BASE_URL/status"
NS=ticket node probe.js smoke > "smoke-$(date +%s).jsonl"
```

Require healthy JSON, correct environment, expected schema (baseline
002.sql), no unexplained count changes and smoke exit 0 with PASS.
Compare live deploy commit IDs with web and last observed worker and
cron revisions. Require new observations after each respective deploy,
worker within 15 seconds and cron within 90 seconds. Check Events and Logs
for skipped ticks, failures and gaps that last-seen data can hide.
After each individual deploy recheck health, status, logs and live SHA
before continuing. Run full smoke at environment boundaries.

## 3. Merge, stage, promote

```sh
gh pr merge "$PR" --squash --match-head-commit "$HEAD_SHA"
SHA=$(gh pr view "$PR" --json mergeCommit --jq .mergeCommit.oid)
git fetch origin main
git merge-base --is-ancestor "$SHA" origin/main
echo "$SHA"
render services --include-previews -o json
```

Require a full 40-character merged SHA on main and preview removal.
Check the actual merged diff. In staging, for UI only, deploy web alone.
Verify migrations are already current (web always runs pre-deploy).
Require the new button, web at SHA, worker and cron at their recorded
previous revisions and all gates above. Record the validated SHA.

```sh
render deploys create "$WEB" --commit "$SHA" --wait --confirm
render deploys list "$WEB" -o json
```

Before production, repeat discovery and baseline checks with production
IDs and token. In another terminal outside Render start one continuous
run sized to outlast the window. Wait for successful allocations before
deploying. Keep it running through post-deploy checks.

```sh
NS=demo RATE=0.5 SECONDS_TO_RUN=1200 node probe.js traffic > "production-$SHA.jsonl"
echo $?
tail -1 "production-$SHA.jsonl"
```

Repeat the staging deploy command using production WEB and the exact
validated SHA. Never use latest. Repeat gates including smoke on ticket.
Render Git deploys can rebuild from the same source. No cross-service
artifact identity is established. See [specific commit deploys](https://render.com/docs/deploys).

## 4. Later experiments in separate PRs, unexecuted

1. Expand with a nullable field. Web pre-deploy couples migration and
   bootstrap to web rollout. For migration-first ordering ship a schema-only
   commit with old behavior through both environments first. Verify old
   replicas and rollback compatibility. Then deploy compatible reader
   worker, web writer and cron as needed at the next validated SHA.
2. Add versioned refill requests. Worker must accept both formats before
   cron produces the new one. Verify pending old requests drain and both
   versions replenish. Keep old formats and columns through rollback.
3. Staging only, use a disposable branch commit with a failing pre-deploy
   migration via specific commit deploy. Check failure logs, unchanged
   live revisions, schema and continued allocations. Restore the known
   good SHA, recheck gates and discard the failed change. Never promote it.

For each changed service choose the order based on actual dependencies.
Use these commands separately with gates between them, substituting the
web command above when needed. Never rely on Blueprint order.

```sh
render deploys create "$WORKER" --commit "$SHA" --wait --confirm
```

```sh
render deploys create "$CRON" --commit "$SHA" --wait --confirm
```

## Stop and record

On any failure stop further deploys, save logs, status, live revisions and
probe output. Keep observing unless traffic worsens the incident. Disable
new producers first if necessary. If compatible with current schema and
queued data, use Dashboard rollback for each changed service in reverse
dependency order or redeploy its saved good SHA. Otherwise roll forward
with a reviewed compatible fix. Code rollback leaves DB changes intact.
Recheck all gates. Defer destructive schema cleanup to a later release.

For every run record PR, SHA, environment and IDs, UTC start/end, ordered
actions, elapsed time per gate, before/after revisions, schema, manual
steps, tool switches, platform friction, missed ticks, capacity and issued
deltas, JSONL path, errors, duplicates, timeouts, p50/p95/p99 and recovery.
Require uninterrupted sampling across the window, zero observed failures
or duplicates, explained counts and no prolonged component gaps. Mark
gaps and unverified invariants inconclusive. Keep predictions separate
from observations. [Initial staging provisioning](experiments/2026-12-19-render-staging.md)
is separate from this release drill.

### Local evidence, 2026-12-19

Working tree baseline, Node 26.13.0 and temporary PostgreSQL 19 on macOS.
From 15:26:53 to 15:28:59 UTC, two local web processes used separate DBs.
With a 60-second local cron loop and one worker on A, smoke at 5/s issued
401 demo codes, observed 99 available, then 500 available and 401 issued.
B's namespace response matched its original snapshot byte for byte.
Zero observed duplicates, errors or timeouts. Allocation p50/p95/p99
were 4/5/5 ms. A short traffic run passed and an invalid token produced
401 and exit 1. Separate integration test exhausted the pool under
concurrency and verified recovery. No deployment occurred in this window.

Local friction included absent Docker and PostgreSQL, sandbox restrictions
on shared memory and loopback, and an initially expired Render token.
Validation later succeeded. Our initial CLI review missed the early-access
commands later used in [Experiment 002](experiments/2026-12-19-production-domain.md).
Paid provisioning was not approved during the drill. Preview creation,
updates, cleanup, hosted isolation, selective release and rollback remain
unverified. No claim of deployment continuity.
