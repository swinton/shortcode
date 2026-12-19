# The Application Release Thesis

## North Star

> A human or agent can take an incremental change to a stateful, multi-service
> application from proposal to validated production release in minutes,
> safely, repeatedly and without service interruption.
>
> Every step is discoverable, observable, repeatable and recoverable.
> Routine releases require no manual coordination.

## Hypothesis

We believe deployment platforms can make this workflow equally accessible
to humans and agents while preserving application state as services change
versions. We test that belief against the dimensions below.

## Assumptions

- Agents author a growing share of software changes.
- Trunk-based development is the default.
- Isolated preview environments are essential.
- Applications comprise multiple interdependent components.
- Stateful infrastructure and database migrations are commonplace.
- Teams want to release to production multiple times a day.

## Desired developer experience

1. Propose a change.
2. Preview the entire application in isolation.
3. Validate the change.
4. Merge to trunk.
5. Deploy a candidate build to staging and validate it.
6. Promote that exact artifact to production in dependency order.
7. Verify application continuity and data integrity throughout the release.

## Central distinction

Deploying a service is an infrastructure operation.

Releasing an application is a coordinated state transition.

Service-level zero-downtime guarantees alone cannot ensure application
continuity. A web service can stay healthy while a worker stops processing
requests from a newer producer. Users may only see the failure when the
application runs out of available codes.

## The experiment

Shortcode is a deliberately minimal, stateful, multi-service application.
It gives us a consistent workload for testing the release workflow across
deployment platforms. We can observe whether users keep receiving unique
codes while components change versions and the database evolves.

## Measures of success

These targets guide experiments. Each result needs evidence and a stated
scope before we can draw conclusions about a platform.

| Dimension | Aspirational outcome |
| --- | --- |
| Speed | Minutes from proposal to validated production release. Record merge-to-production time separately. |
| Availability | Zero user-visible service interruption. |
| Integrity | Zero violations of application invariants, including code uniqueness within a namespace. |
| Provenance | Production runs the exact artifact validated in staging. |
| Autonomy | Zero routine human interventions. |
| Simplicity | Minimal custom orchestration code. |
| Recoverability | Predictable recovery from partial failure. |
| Confidence | Machine-readable evidence supports release decisions. |

Report the observation window and any gaps. A probe can record zero
failures during a run and still miss an interruption. To establish
provenance, compare artifact identifiers or digests. Matching commit
SHAs alone cannot establish that the same build was deployed.

## Methodology

Start with each platform's native capabilities. Experience and document
friction before building workarounds. When a release requires application
changes, external tools or manual coordination, identify which requirements
come from the application and which come from the platform. Mark the cause
as uncertain when the evidence cannot distinguish them.

Record each run in [docs/experiments](docs/experiments/template.md),
keeping predictions separate from observations. Link [findings](docs/findings.md)
to the experiments that support them. The [setup guide](docs/setup.md)
and [release runbook](docs/release.md) describe the current implementation.
