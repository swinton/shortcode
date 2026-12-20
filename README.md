# Shortcode

*The Application Release Lab.*

## North Star

> A human or agent can take an incremental change to a stateful, multi-service
> application from proposal to validated production release in minutes,
> safely, repeatedly and without service interruption.
>
> Every step is discoverable, observable, repeatable and recoverable.
> Routine releases require no manual coordination.

## Purpose

We study how well deployment platforms support this goal, starting with
Render. Shortcode is our experimental instrument, a deliberately minimal
reference application that lets us test the release experience across
platforms.

The [application release thesis](THESIS.md#north-star) defines the goal and
[how we measure progress](THESIS.md#measures-of-success). Our
[research methodology](docs/methodology.md) explains how we connect
[experiments](docs/experiments/) to [findings](docs/findings.md) and
[platform opportunities](docs/opportunities/README.md).

## Research independence

Shortcode is an independent research project exploring the application
release experience across deployment platforms. Its findings and proposals
reflect publicly available information, firsthand experimentation and
explicitly identified hypotheses.

The lab's opportunity assessments may inform product strategy, but they
are not an official product strategy, investment roadmap or commitment
of Render or any other platform provider. Confidential customer and
employer information, internal priorities and stakeholder deliberations
belong outside this repository.

## Desired release experience

This is the workflow we're investigating. We have yet to verify it end to end.

1. **Propose** — A human or agent authors a change.
2. **Preview** — Provision an isolated copy of the entire application.
3. **Validate** — Gather evidence that the change works.
4. **Merge** — Integrate the change into trunk.
5. **Release** — Deploy a candidate build to staging and validate it.
6. **Promote** — Deploy that same artifact to production in dependency order.
7. **Verify** — Check continuity and data integrity across the application throughout the release.

Artifact reuse is a goal. Two deployments of the same Git commit can
produce different builds.

## Architecture

Shortcode issues opaque codes that are unique within a namespace. Each
allocation gives us a way to check availability and data integrity while
services change versions.

```mermaid
flowchart TB
    Client["Browser or API client"] -->|HTTP| Web
    Probe["External probe.js"] -->|HTTP| Web
    subgraph Stack["One environment"]
        Web["Express web service<br/>Dashboard and API"]
        Cron["Cron job<br/>Every minute"]
        Worker["Background worker<br/>Polls when idle"]
        DB[("PostgreSQL")]
        Web -->|Read status and issue codes| DB
        Cron -->|Flag pools below 100| DB
        Worker -->|Claim requests and refill to 500| DB
    end
```

Only the web service handles client requests. It issues a code from a
pre-generated pool in a single atomic update. PostgreSQL also holds the
refill requests, so the worker can recover pending work after a restart.
If replenishment stops, allocations continue until the pool runs out.

See [architecture diagrams](docs/architecture.md) for the allocation and
refill sequence, database schema and Render environment boundaries.
The [local test results](docs/release.md#local-evidence-2026-12-19) cover
the application. [Render staging observations](docs/experiments/2026-12-19-render-staging.md)
cover initial provisioning and [PR preview creation](docs/experiments/2026-12-19-render-staging.md#pr-14-preview).

## Continuous integration

On pull requests targeting `main` and pushes to `main`, [CI](.github/workflows/ci.yml)
runs the **PostgreSQL integration** check against a disposable PostgreSQL 17
database. A failed test fails the check. CI has no deployment steps.
To reproduce it locally, follow the [local lab](#local-lab) through `npm test`.

## Local lab

Use the Node version in [.node-version](.node-version) and Docker. Run from the repo root.

```sh
docker run -d --name shortcode -p 127.0.0.1:5432:5432 -e POSTGRES_PASSWORD=local postgres:17
export DATABASE_URL=postgres://postgres:local@127.0.0.1:5432/postgres
npm ci
until docker exec shortcode pg_isready -U postgres; do sleep 1; done
npm test
npm run migrate
npm run bootstrap
npm run worker &
npm start &
curl http://localhost:3000/healthz
curl -X POST http://localhost:3000/namespaces/demo/codes
curl http://localhost:3000/namespaces
npm run cron
```

Wait for Listening before curl. Open http://localhost:3000/ to allocate or
inspect counts. PORT defaults to 3000. Set APP_ENV to label the environment.
Use a disposable local DB for tests (creates and drops a temporary schema).
Add numbered SQL files under migrations and rerun migrate. Bootstrap drains
pending requests on a fresh DB. Run cron again after crossing the threshold.

Set LAB_TOKEN on web to require an Authorization header on POST
(`curl -H "Authorization: Bearer $LAB_TOKEN" ...`). Without it anyone
can drain pools. Use HTTPS and a distinct token per hosted environment.
Read endpoints remain public. Never put credentials in source control.

## Independent validation

Run from a separate machine with Node and an explicit origin (no trailing
slash). Export LAB_TOKEN privately for the target. Run web and worker and
schedule npm run cron once a minute. Locally use a separate terminal with
the same DATABASE_URL and `while true; do npm run cron; sleep 60; done`.
GET /status and the dashboard show APP_ENV, RENDER_GIT_COMMIT (fallback
REVISION then local), schema and last DB observations. A worker heartbeat
means a poll committed. Cron records a successful check even if no work was
needed. Missing observations mean no evidence yet.

```sh
export BASE_URL=http://localhost:3000
NS=ticket node probe.js smoke > smoke.jsonl
tail -1 smoke.jsonl
NS=demo RATE=0.5 CONCURRENCY=1 SECONDS_TO_RUN=600 TIMEOUT_MS=5000 node probe.js traffic > traffic.jsonl
tail -1 traffic.jsonl
```

Smoke requires exclusive use of a seeded, replenished namespace. Budget
401 real allocations on a full pool at 3/s (10-minute allocation limit), then up to 140 seconds for
scheduled refill, exact counts and fresh observations. Reserve ticket for
smoke and demo for continuous traffic. Avoid concurrent smoke tests or
running against an unapproved target. Traffic defaults to 300 seconds at
0.5/s. RATE is a ceiling (0.01–5/s), concurrency 1–10, timeout 1–60000 ms.
Each invocation keeps its own set of observed codes. JSONL includes UTC
timestamps, request latency, failures and final percentiles in ms.
Exit 0 means PASS, 1 means failed checks including timeouts, 2 means
invalid runner configuration. A missing summary is inconclusive. Force
a failure using a wrong token against a protected local instance.

A timeout may follow a committed allocation. Never assume retry is safe.
Only duplicates among responses in this run can be detected. The primary
key is the durable guarantee. Inspect observations during releases too.

See [Render setup and costs](docs/setup.md) and [release runbook](docs/release.md).
