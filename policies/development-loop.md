# Component development and CI

Approved by Matthew on 2026-10-09. Ordinary development is qualified by each
repository's own CI. There is no project-wide integration workflow, cohort or
scheduled reconciliation. Unreleased legacy lines are not kept; artifacts
released with OpenBindings 0.1 remain at their tags and published packages,
unmaintained.

## Ordinary development

1. Read `repositories.json` for the declared integration ref. Use a clean
   isolated branch; preserve other local work.
2. Run the component's build/type checks, existing formatting/lint checks,
   ordinary tests and supported-host/package checks. Dependencies and authority
   inputs use compatible fixed revisions, not moving sibling branches.
3. Open a PR to that integration ref. Require its applicable component checks;
   squash-merge and verify the resulting commit. Passing an upstream library
   does not qualify a consumer that has not adopted it.
4. A consumer dependency-update PR runs that consumer's real integration tests.

Each maintained repository exposes an ordinary `ci` result. A single job can
provide it directly; a multi-job result must reject failed, cancelled or
unexpectedly skipped mandatory jobs. Keep the existing useful native/browser
coverage.

Workflow changes are verified before replacing required-check names. Preserve
branch history protections and actual behavioral tests. An obsolete obligation
can be removed under this policy; a still-applicable failure cannot be skipped
to obtain green. Missing required fixtures/dependencies are failures.

Publishing, signing, tags, package releases, live deployment and repository
visibility remain separate decisions under existing release policies. This
policy neither adds release automation nor changes integration branches.

## Cross-repository qualification

A new project-wide coordinator or cohort requires a concrete need and a
separate design decision. Never infer release readiness from ordinary
component CI; the [end-to-end adoption loop](adoption-loop.md) tests a
release claim across the components together.
