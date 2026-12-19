# Shortcode architecture

[Component overview](../README.md#architecture) · [Render setup](setup.md) · [Release runbook](release.md)

## From allocation to refill

A fresh `demo` pool has 500 codes. After 400 allocations, 100 remain and
cron leaves the pool alone. The next allocation crosses the threshold.
This example assumes no other traffic during the refill.

```mermaid
sequenceDiagram
    actor Client
    participant Web as Express
    participant DB as PostgreSQL
    participant Cron
    participant Worker
    Client->>Web: POST /namespaces/demo/codes
    Web->>DB: Look up demo
    DB-->>Web: Namespace ID
    Web->>DB: Lock one available code and set issued_at
    DB-->>Web: Return code (99 available)
    Web-->>Client: 201 with namespace and code
    Note over Cron,DB: Next scheduled check
    Cron->>DB: Set requested = true and record successful check
    Note over DB,Worker: Next worker poll
    Worker->>DB: Begin transaction and lock requested namespace
    DB-->>Worker: Pool settings and available count
    Worker->>Worker: Generate 401 random codes
    Worker->>DB: Insert codes, clear request, record heartbeat
    Worker->>DB: Commit
    Note over DB: 500 available, 401 issued
```

- [Web](../web.js) uses `FOR UPDATE SKIP LOCKED` inside the update.
  Two callers cannot issue the same row. An unknown namespace returns
  404. If every remaining row is locked or issued, the caller gets 503.
  A lost response can leave a code issued without the caller knowing it.
- [Cron](../cron.js) sets one durable flag per namespace. Repeated checks
  cannot stack up duplicate requests. A pool can still empty between
  checks. At two allocations per second, 99 codes last under 50 seconds.
- [Worker](../worker.js) sleeps two seconds between idle polls. It locks
  one requested namespace, counts available rows and fills the gap using
  `crypto.randomInt`. Conflicts are skipped. After five unsuccessful
  rounds, the transaction rolls back and the request remains pending.
  Concurrent allocations can reduce capacity while the worker refills.

## What PostgreSQL remembers

```mermaid
erDiagram
    namespaces ||--o{ codes : contains
    namespaces {
        int id PK
        text name UK
        text alphabet
        int size
        int low
        int high
        boolean requested
    }
    codes {
        int namespace_id PK, FK
        text code PK
        timestamptz issued_at "NULL while available"
    }
    observations {
        text component PK
        text revision
        timestamptz observed_at
    }
    migrations {
        text version PK
    }
```

[001.sql](../migrations/001.sql) seeds `demo` (11 URL-safe characters)
and `ticket` (8 uppercase letters or digits). Both start with a refill
request. The composite primary key covers available and issued rows.
Issuing a code changes only its timestamp, so the same code can never
be inserted again in that namespace while the row is retained.

[002.sql](../migrations/002.sql) stores the latest successful worker poll
and cron check per component. `GET /status` combines those observations
with the serving web process's revision, environment, latest migration
and pool counts. A timestamp can go stale. Earlier ticks are overwritten,
so investigate missed schedules in service logs.

[The migration runner](../migrate.js) records applied filenames under a
transactional advisory lock. Add new migrations instead of editing applied
files. On Render, the web pre-deploy command runs migrations followed by
bootstrap, which uses the worker's refill logic without writing a heartbeat.
The worker retries and cron has bounded retries during initialization.
`GET /healthz` checks the schema and seed data, including at least one
code row per seeded namespace. A fully issued pool can still pass health.

## Render environment boundaries

This is the intended topology from the validated Blueprints. The arrows
show which configuration defines each stack. Each stack has its own
web service, worker, cron job and PostgreSQL database.

```mermaid
flowchart TB
    Main["GitHub main"] --> StageConfig["render.yaml"]
    Main --> ProdConfig["render.production.yaml"]
    PR["PR targeting main"] -->|PR revision| Preview
    StageConfig -.->|Automatic previews| Preview["Per-PR services"]
    StageConfig --> Stage["Staging services"]
    ProdConfig --> Prod["Production services"]
    Preview --> PDB[("Fresh preview DB")]
    Stage --> SDB[("Staging DB")]
    Prod --> LDB[("Production DB")]
```

[Staging](../render.yaml) is the only preview source. Separate
[production configuration](../render.production.yaml) keeps production
out of the preview stack. Each service resolves `DATABASE_URL` through
its own Blueprint database reference. `APP_ENV` labels the stack and
has no role in selecting the database.

Persistent services have automatic code deploys disabled. Operators
validate a merged SHA in staging before deploying that SHA to production.
The database stays in place during a release, so old and new revisions
must both work with the current schema. See the [isolation gate](setup.md#isolation-gate)
and [release gates](release.md) for how to verify these assumptions.
