# The Application Release Thesis

## Hypothesis

Humans and agents should be able to preview, validate and release an
incremental change to a stateful, multi-service application quickly,
safely and repeatedly, without interrupting service. The entire workflow
should be equally accessible to both.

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
5. Release to staging.
6. Promote the validated revision to production.
7. Verify application continuity throughout the release.

Every step should be discoverable, repeatable, observable and recoverable.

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

- How long does it take from proposing a change to validating it in production?
- Does the application remain available and preserve data integrity throughout?
- How often must a human intervene, and why?
- How much custom orchestration code does the workflow require?
- What evidence supports confidence in the outcome? What remains uncertain?
- Can the operator recover from a partial failure, and how long does recovery take?
- Which steps can an agent complete independently?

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
